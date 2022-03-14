import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            const fundtakers = await db.collection("funds").where("role", "==", "fundtaker").get();
            const fundtakersData = fundtakers.docs.map(fundtaker => {
                const fundtakerData = fundtaker.data();
                fundtakerData.id = fundtaker.id;
                return fundtakerData;
            });
            res.status(200).json({
                success: true,
                message: "fundtakers fetched successfully",
                data: fundtakersData
            });
        } else {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access"
            });
        }
    })
    .post(async (req, res) => {
        try {
            const fundtaker = await db.collection("funds").add({
                name: req.body.name,
                email: req.body.email,
                amount: req.body.amount,
                message: req.body.message,
                phone: req.body.phone,
                role: "fundtaker",
                mode: "pending",
                timestamp: new Date()
            });

            const fundtakerData = await db.collection("funds").doc(fundtaker.id).get();
            const fundtakerDataObj = fundtakerData.data();
            fundtakerDataObj.id = fundtaker.id;

            res.status(200).json({
                success: true,
                message: "Fundtaker added successfully",
                data: fundtakerDataObj
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    });

export default access_token(handler);
import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            const fundraisers = await db.collection("funds").where("role", "==", "fundraiser").get();
            const fundraisersData = fundraisers.docs.map(fundraiser => {
                const fundraiserData = fundraiser.data();
                fundraiserData.id = fundraiser.id;
                return fundraiserData;
            });
            res.status(200).json({
                success: true,
                message: "Fundraisers fetched successfully",
                data: fundraisersData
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
            const fundraiser = await db.collection("funds").add({
                name: req.body.name,
                email: req.body.email,
                amount: req.body.amount,
                message: req.body.message,
                phone: req.body.phone,
                role: "fundraiser",
                mode: "pending",
                timestamp: new Date()
            });

            const fundraiserData = await db.collection("funds").doc(fundraiser.id).get();
            const fundraiserDataObj = fundraiserData.data();
            fundraiserDataObj.id = fundraiser.id;

            res.status(200).json({
                success: true,
                message: "Fundraiser added successfully",
                data: fundraiserDataObj
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    });

export default access_token(handler);
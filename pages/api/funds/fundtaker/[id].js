import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            let fundtakers = await db.collection("funds").doc(req.query.id).get();
            fundtakers = fundtakers.data()

            res.status(200).json({
                success: true,
                message: "fundtaker fetched successfully",
                data: fundtakers
            });
        } else {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access"
            });
        }
    })
    .put(async (req, res) => {
        try {
            const user = await db.collection("users").doc(req.user.id).get();
            if (user.data().role === "admin") {
                const fundtaker = await db.collection("funds").doc(req.query.id).get();
                if (fundtaker.exists) {

                    const newfundtaker = {};
                    newfundtaker.mode = "accepted";

                    await db.collection("funds").doc(req.query.id).update(newfundtaker);

                    let fundtakers = await db.collection("funds").doc(req.query.id).get();
                    fundtakers = fundtakers.data();

                    res.status(200).json({
                        success: true,
                        message: "fundtaker updated successfully",
                        data: fundtakers
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "fundtaker not found"
                    });
                }
            } else {
                return res.status(403).json({
                    success: false,
                    message: "Unauthorized Access"
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    });

export default access_token(handler);
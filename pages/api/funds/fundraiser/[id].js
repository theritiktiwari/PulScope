import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            let fundraisers = await db.collection("funds").doc(req.query.id).get();
            fundraisers = fundraisers.data()

            res.status(200).json({
                success: true,
                message: "Fundraiser fetched successfully",
                data: fundraisers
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
                const fundraiser = await db.collection("funds").doc(req.query.id).get();
                if (fundraiser.exists) {

                    const newfundraiser = {};
                    newfundraiser.mode = "accepted";

                    await db.collection("funds").doc(req.query.id).update(newfundraiser);

                    let fundraisers = await db.collection("funds").doc(req.query.id).get();
                    fundraisers = fundraisers.data();

                    res.status(200).json({
                        success: true,
                        message: "Fundraiser updated successfully",
                        data: fundraisers
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "Fundraiser not found"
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
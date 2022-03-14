import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            let queries = await db.collection("contact").doc(req.query.id).get();
            queries = queries.data()

            res.status(200).json({
                success: true,
                message: "Query fetched successfully",
                data: queries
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
                const query = await db.collection("contact").doc(req.query.id).get();
                if (query.exists) {
                    const newquery = {};
                    newquery.mode = "accepted";

                    await db.collection("contact").doc(req.query.id).update(newquery);

                    let queries = await db.collection("contact").doc(req.query.id).get();
                    queries = queries.data();

                    res.status(200).json({
                        success: true,
                        message: "query updated successfully",
                        data: queries
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "query not found"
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
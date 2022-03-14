import access_token from "../../../src/middleware/access_token";
import admin from 'firebase-admin';

const get = async (req, res) => {
    if (req.method === 'GET') {
        try {
            const db = admin.firestore();

            let userID = req.user.id;
            let user = await db.collection("users").doc(userID).get();
            if (user.data().role === "admin") {
                const data = [];
                let users = await db.collection("users").get();
                users.forEach(doc => {
                    data.push({
                        id: doc.id,
                        ...doc.data()
                    });
                });

                res.status(200).json({
                    success: true,
                    message: "Users fetched successfully",
                    data: data
                });
            } else {
                res.status(403).json({
                    success: false,
                    message: "Unauthorized Access"
                });
            }
        } catch (err) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    } else {
        res.status(405).json({
            success: false,
            message: "Method Not Allowed"
        })
    }
}

export default access_token(get);
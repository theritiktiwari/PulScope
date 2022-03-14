import jwt from "jsonwebtoken";

import admin from 'firebase-admin';
const serviceAccount = require("../../../serviceAccount.json");

if (!admin.apps.length)
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

const check = async (req, res) => {
    if (req.method === 'POST') {
        try {

            const token = req.body.token;

            if (!token)
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized Access"
                });

            try {
                const verified = jwt.verify(token, process.env.JWT_SECRET_KEY);
                req.user = verified;

                const db = admin.firestore();
                let userID = req.user.id;
                let user = await db.collection("users").doc(userID).get();
                user = user.data();
                delete user.password;
                res.status(200).json({
                    success: true,
                    message: "User Authenticated",
                    data: user
                });

            } catch (error) {
                return res.status(401).json({
                    success: false,
                    message: "User Not Authenticated"
                });
            }
        } catch (err) {
            console.log(err);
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

export default check;
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
require("dotenv").config();

import admin from 'firebase-admin';
const serviceAccount = require("../../../serviceAccount.json");

if (!admin.apps.length) 
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });

async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const db = admin.firestore();
            const query = await db.collection("users").where("email", "==", req.body.email).get();
            if (!query.empty) {
                // Check the password
                const id = query.docs[0].id;
                const user = query.docs[0].data();
                const isMatch = await bcrypt.compare(req.body.password, user.password);
                if (isMatch) {
                    const data = { id: id }
                    const authUser = jwt.sign(data, process.env.JWT_SECRET_KEY);
                    res.status(200).json({
                        success: true,
                        message: "Login Successful",
                        token: authUser
                    });
                } else {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid Credentials"
                    });
                }
            } else {
                return res.status(400).json({
                    success: false,
                    message: "Invalid Credentials"
                });
            }
        } catch (err) {
            console.log(err);
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            })
        }
    } else {
        res.status(405).json({
            success: false,
            message: "Method Not Allowed"
        })
    }
}

export default handler;
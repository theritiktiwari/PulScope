import admin from 'firebase-admin';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const db = admin.firestore();

async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const query = await db.collection("hospitals").where("email", "==", req.body.email).get();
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
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            })
        }
    }
    else {
        res.status(405).json({
            success: false,
            message: "Method Not Allowed"
        })
    }
}

export default handler;
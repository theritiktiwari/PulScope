import bcrypt from 'bcryptjs';
import admin from 'firebase-admin';

async function handler(req, res) {
    if (req.method === 'POST') {
        const db = admin.firestore();
        try {
            const query = await db.collection("users").where("email", "==", req.body.email).get();
            if (query.empty) {
                // Hash the password
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(req.body.password, salt);

                // Create a new user
                const user = await db.collection("users").add({
                    name: req.body.name,
                    email: req.body.email,
                    password: hashedPassword,
                    role: "user",
                    timestamp: new Date()
                });

                const userData = await db.collection("users").doc(user.id).get();
                const userDataObj = userData.data();
                userDataObj.id = user.id;

                res.status(200).json({
                    success: true,
                    message: "User created successfully",
                    data: userDataObj
                });
            } else {
                return res.status(400).json({
                    success: false,
                    message: "User Already Exists"
                });
            }
        } catch (error) {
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

export default handler;
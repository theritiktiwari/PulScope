import nc from "next-connect";
import access_token from "../../../src/middleware/access_token";
import admin from "firebase-admin";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        try {
            let id = req.query.id;
            const userType = await db.collection("users").doc(req.user.id).get();
            if ((userType.data().role === "admin") || (id === req.user.id)) {
                let user = await db.collection("users").doc(id).get();
                user = user.data();
                delete user.password;
                res.status(200).json({
                    success: true,
                    message: "User fetched successfully",
                    data: user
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
    })

    .put(async (req, res) => {
        try {
            const { name, email, role } = req.body;
            const user = await db.collection("users").doc(req.query.id).get();
            if (user.exists) {

                const userType = await db.collection("users").doc(req.user.id).get();

                const newUser = {};
                if (name) { newUser.name = name }
                if (email) { newUser.email = email }
                if (userType.data().role === "admin") {
                    if (role) { newUser.role = role }
                } else {
                    if (role) { newUser.role = "user" }
                }

                await db.collection("users").doc(req.query.id).update(newUser);

                res.status(200).json({
                    success: true,
                    message: "User updated successfully"
                });
            } else {
                res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }
        } catch (err) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    })

    .delete(async (req, res) => {
        try {
            const userType = await db.collection("users").doc(req.user.id).get();
            if (userType.data().role === "admin") {
                const user = await db.collection("users").doc(req.query.id).get();
                if (user.exists) {
                    await db.collection("users").doc(req.query.id).delete();
                    res.status(200).json({
                        success: true,
                        message: "User deleted successfully"
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "User not found"
                    });
                }
            }
            else {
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
    });


export default access_token(handler);
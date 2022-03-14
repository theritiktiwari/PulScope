import nc from "next-connect";
import access_token from "../../../src/middleware/access_token";
import admin from "firebase-admin";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        try {
            const userType = await db.collection("users").doc(req.user.id).get();
            if ((userType.data() && userType.data().role === "admin") || (req.query.id === req.user.id)) {
                let hospital = await db.collection("hospitals").doc(req.query.id).get();
                hospital = hospital.data();
                delete hospital.password;
                res.status(200).json({
                    success: true,
                    message: "Hospital fetched successfully",
                    data: hospital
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
            const userType = await db.collection("users").doc(req.user.id).get();
            if (userType.data() && userType.data().role === "admin") {

                const { name, email, location, role } = req.body;
                const hospital = await db.collection("hospitals").doc(req.query.id).get();
                if (hospital.exists) {

                    const newHospital = {};
                    if (name) { newHospital.name = name }
                    if (email) { newHospital.email = email }
                    if (location) { newHospital.location = location }
                    if (role) { newHospital.role = "hospital" }

                    await db.collection("hospitals").doc(req.query.id).update(newHospital);

                    res.status(200).json({
                        success: true,
                        message: "Hospital updated successfully"
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "Hospital not found"
                    });
                }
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

    .delete(async (req, res) => {
        try {
            const userType = await db.collection("users").doc(req.user.id).get();
            if (userType.data() && userType.data().role === "admin") {
                const hospital = await db.collection("hospitals").doc(req.query.id).get();
                if (hospital.exists) {
                    await db.collection("hospitals").doc(req.query.id).delete();
                    res.status(200).json({
                        success: true,
                        message: "Hospital deleted successfully"
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "Hospital not found"
                    });
                }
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
    });


export default access_token(handler);
import bcrypt from 'bcryptjs';
import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            const hospitals = await db.collection("hospitals").get();
            const hospitalsData = hospitals.docs.map(hospital => {
                const hospitalData = hospital.data();
                hospitalData.id = hospital.id;
                return hospitalData;
            });
            res.status(200).json({
                success: true,
                message: "Hospitals fetched successfully",
                data: hospitalsData
            });
        } else {
            return res.status(403).json({
                success: false,
                message: "Unauthorized Access"
            });
        }
    })
    .post(async (req, res) => {
        try {
            const user = await db.collection("users").doc(req.user.id).get();
            if (user.data().role === "admin") {
                const query = await db.collection("hospitals").where("email", "==", req.body.email).get();
                if (query.empty) {

                    const salt = await bcrypt.genSalt(10);
                    const hashedPassword = await bcrypt.hash(req.body.password, salt);

                    const hospital = await db.collection("hospitals").add({
                        name: req.body.name,
                        email: req.body.email,
                        password: hashedPassword,
                        location: req.body.location,
                        role: "hospital",
                        timestamp: new Date()
                    });

                    const hospitalData = await db.collection("hospitals").doc(hospital.id).get();
                    const hospitalDataObj = hospitalData.data();
                    hospitalDataObj.id = hospital.id;

                    res.status(200).json({
                        success: true,
                        message: "Hospital created successfully",
                        data: hospitalDataObj
                    });
                } else {
                    return res.status(400).json({
                        success: false,
                        message: "Hospital Already Exists"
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
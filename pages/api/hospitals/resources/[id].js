import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";
import admin from "firebase-admin";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        try {
            let hospital_resource = await db.collection("hospitals_resource").where("hospital_id", "==", req.query.id).get();
            if (!hospital_resource.empty) {
                let id = hospital_resource.docs[0].id;
                hospital_resource = hospital_resource.docs[0].data();
                hospital_resource.id = id;
                res.status(200).json({
                    success: true,
                    message: "Hospital Resources fetched successfully",
                    data: hospital_resource
                });
            } else {
                res.status(400).json({
                    success: false,
                    message: "Hospital Resources Not Found"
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
            const hospital = await db.collection("hospitals").doc(req.user.id).get();
            const userType = await db.collection("users").doc(req.user.id).get();
            if ((userType.data() && userType.data().role === "admin") || (hospital.data() && hospital.data().role === "hospital")) {
                const {
                    available_beds,
                    total_beds,
                    available_doctors,
                    total_doctors,
                    available_other_facilities,
                    total_other_facilities
                } = req.body;

                const hospital_resource = await db.collection("hospitals_resource").where("hospital_id", "==", req.query.id).get();
                let id = hospital_resource.docs[0].id;
                if (!hospital_resource.empty) {
                    const new_hospital_resource = {};
                    if (available_beds) { new_hospital_resource.available_beds = available_beds }
                    if (total_beds) { new_hospital_resource.total_beds = total_beds }
                    if (available_doctors) { new_hospital_resource.available_doctors = available_doctors }
                    if (total_doctors) { new_hospital_resource.total_doctors = total_doctors }
                    if (available_other_facilities) { new_hospital_resource.available_other_facilities = available_other_facilities }
                    if (total_other_facilities) { new_hospital_resource.total_other_facilities = total_other_facilities }
                    
                    await db.collection("hospitals_resource").doc(id).update(new_hospital_resource);

                    res.status(200).json({
                        success: true,
                        message: "Hospital Resources updated successfully"
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "Hospital Resources not found"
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
                const hospital_resource = await db.collection("hospitals_resource").where("hospital_id", "==", req.query.id).get();
                let id = hospital_resource.docs[0].id;
                if (!hospital_resource.empty) {
                    await db.collection("hospitals_resource").doc(id).delete();
                    res.status(200).json({
                        success: true,
                        message: "Hospital Resources deleted successfully"
                    });
                } else {
                    res.status(404).json({
                        success: false,
                        message: "Hospital Resources not found"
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
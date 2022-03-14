import admin from 'firebase-admin';
import nc from "next-connect";
import access_token from "../../../../src/middleware/access_token";

const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data() && user.data().role === "admin") {
            const hospitals_resource = await db.collection("hospitals_resource").get();
            const hospitals_resourceData = hospitals_resource.docs.map(hospital => {
                const hospitalData = hospital.data();
                hospitalData.id = hospital.id;
                return hospitalData;
            });
            res.status(200).json({
                success: true,
                message: "Hospitals Resources fetched successfully",
                data: hospitals_resourceData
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
            const user = await db.collection("hospitals").doc(req.user.id).get();
            if (user.data().role === "hospital") {
                const query = await db.collection("hospitals_resource").where("hospital_id", "==", req.user.id).get();
                if (query.empty) {
                    const hospital_resources = await db.collection("hospitals_resource").add({
                        available_beds: req.body.available_beds,
                        total_beds: req.body.total_beds,
                        available_doctors: req.body.available_doctors,
                        total_doctors: req.body.total_doctors,
                        available_other_facilities: req.body.available_other_facilities,
                        total_other_facilities: req.body.total_other_facilities,
                        hospital_id: req.user.id,
                        timestamp: new Date()
                    });

                    const hospital_resourcesData = await db.collection("hospitals_resource").doc(hospital_resources.id).get();
                    const hospital_resourcesDataObj = hospital_resourcesData.data();
                    hospital_resourcesDataObj.id = hospital_resources.id;

                    res.status(200).json({
                        success: true,
                        message: "Hospital Resources created successfully",
                        data: hospital_resourcesDataObj
                    });
                } else {
                    return res.status(400).json({
                        success: false,
                        message: "Hospital Resources Already Exists"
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
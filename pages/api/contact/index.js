import nc from "next-connect";
import access_token from "../../../src/middleware/access_token";

import admin from 'firebase-admin';
const serviceAccount = require("../../../serviceAccount.json");

if (!admin.apps.length) 
    admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();

const handler = nc()
    .get(async (req, res) => {
        const user = await db.collection("users").doc(req.user.id).get();
        if (user.data().role === "admin") {
            const queries = await db.collection("contact").get();
            const queriesData = queries.docs.map(query => {
                const queryData = query.data();
                queryData.id = query.id;
                return queryData;
            });
            res.status(200).json({
                success: true,
                message: "Queries fetched successfully",
                data: queriesData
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
            const query = await db.collection("contact").add({
                name: req.body.name,
                email: req.body.email,
                message: req.body.message,
                mode: "pending",
                timestamp: new Date()
            });

            const queryData = await db.collection("contact").doc(query.id).get();
            const queryDataObj = queryData.data();
            queryDataObj.id = query.id;

            res.status(200).json({
                success: true,
                message: "Query added successfully",
                data: queryDataObj
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Some Internal Error"
            });
        }
    });

export default access_token(handler);
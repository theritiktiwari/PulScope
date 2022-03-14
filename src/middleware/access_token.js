import jwt from "jsonwebtoken";

const access_token = (handler) => {
    return (req, res) => {
        let token = req.headers;
        token = token["auth-token"];

        if (!token)
            return res.status(401).json({
                success: false,
                message: "Unauthorized Access"
            });

        try {
            const verified = jwt.verify(token, process.env.JWT_SECRET_KEY);
            req.user = verified;

            return handler(req, res);
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized Access"
            });
        }
    };
}

export default access_token;

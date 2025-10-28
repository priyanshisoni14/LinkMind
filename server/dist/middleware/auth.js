import jwt from 'jsonwebtoken';
const authprotect = (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) {
            return res.status(403).json({ message: 'Not Authorized' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded) {
            //@ts-ignore
            req.userId = decoded.id;
        }
        next();
    }
    catch (error) {
        console.error("Auth Middleware Error");
        res.status(403).json({ message: "Invalid Token" });
    }
};
export default authprotect;
//# sourceMappingURL=auth.js.map
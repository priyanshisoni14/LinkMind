import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'


const authprotect = (req: Request, res: Response, next: NextFunction)=>{
    try {
       
        const token = req.headers.token;
        if(!token){ return res.status(403).json({message: 'Not Authorized'})}

        const decoded = jwt.verify(token as string, process.env.JWT_SECRET as string)
        if(decoded){
            //@ts-ignore
            req.userId=decoded.id
        }

        next();

    } catch (error) {
        console.error("Auth Middleware Error");
       
        res.status(403).json({ message: "Invalid Token" });
    }
}

export default authprotect
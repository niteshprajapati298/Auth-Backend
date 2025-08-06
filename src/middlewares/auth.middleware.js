const jwt = require('jsonwebtoken')
module.exports.AuthUser = async (req,res,next) => {
    try {
        const token = req.cookies.token;
        
        if(!token) return res.status(401).json("Tum Login nahi kar sakte tum authorize nahi ho");
        const decoded =  jwt.verify(token,process.env.JWT_SECRET);
        req.user  = decoded;
        next();

    } catch (error) {
         return res.status(401).json({ message: "Unauthorized: Invalid or expired token" });
    }
}
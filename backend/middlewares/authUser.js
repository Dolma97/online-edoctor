import jwt from 'jsonwebtoken'



//middleware for user authentication
const authUser = async (req,res,next) =>{
    try {
        const {token} = req.headers
        if (!token){
            return res.status(401).json({success:false,message:'it is not authorized'})
        }
        //decode the token
        const decode_token = jwt.verify(token,process.env.JWT_SECRET) 

        req.body.userId = decode_token.id
        
        next();
    } catch (error) {
        
        console.log(error);
        res.status(500).json({success:false,message:"error.message"})
        
    }

}
export default authUser
import jwt from 'jsonwebtoken'



//middleware for admin authentication
const authAdmin = async (req,res,next) =>{
    try {
        const {adtoken} = req.headers
        if (!adtoken){
            return res.status(401).json({success:false,message:'it is not authorized'})
        }
        //decode the token
        const decode_token = jwt.verify(adtoken,process.env.JWT_SECRET) 

        if (decode_token !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.status(401).json({success:false,message:'it is not authorized'})

        }
        next();
    } catch (error) {
        
        console.log(error);
        res.status(500).json({success:false,message:"error.message"})
        
    }

}
export default authAdmin
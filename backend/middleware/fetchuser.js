const jwt = require('jsonwebtoken');
const JWT_SECRET="Subhaisagoodb$0y";

const fetchuser=(req, res, next)=>{
    //Get the user from JWT token and add id to request object
    const token=req.header('auth-token');
    if(!token){
        return res.status(401).send({error: 'Please authenticate by using a valid token'});
    }
    try{
        const data=jwt.verify(token, JWT_SECRET);
        req.user=data.user;
         next();
    }catch(error){
         return res.status(401).send({error: 'Please authenticate by using a valid token'});
    }
   
}
module.exports=fetchuser;
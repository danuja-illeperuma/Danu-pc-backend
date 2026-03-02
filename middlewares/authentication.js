import jwt from "jsonwebtoken"
function authenticationUser(req,res,next){

    const header = req.header("Authorization")
    
    if(header != null){

        const token = header.replace("Bearer ","")
      

        jwt.verify(token, "IComputer10thbatch",
             (error,decoded)=>{
                if(decoded == null){
                    res.json({
                        message: "Inavlid token please login again"
                    })
                }
                else{
                    req.user = decoded
                    next()
                }

        })

    }
    else{
        next()
    }
     

}
export default authenticationUser





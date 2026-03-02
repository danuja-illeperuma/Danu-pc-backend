import User from "../models/User.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"



export async function CreatenewUser(req, res) {
 try{
    const passhash = bcrypt.hashSync(req.body.password, 10)

    const newUser = new User({
        firstName : req.body.firstName,
        lastName : req.body.lastName,
        email : req.body.email,
        password: passhash
    })

    await newUser.save()
    res.json({
        message: "user created done"
    })

}
catch(error){
  res.json ({
    message : "error of creating user"
  })
}





}

export async function userLogin(req,res){
    try{
        const user = await User.findOne({
            email:req.body.email
        })
       
        if(user == null){
            res.json({
                message:"User not found"
            })
            
            
        }
       

        else{
             console.log(user)
            const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password)

            if(isPasswordCorrect){
               const payload = {
                  email : user.email,
                  firstName : user.firstName,
                  lastName : user.lastName,
                  isAdmin : user.isAdmin,
                  isBlocked : user.isBlocked,
                  isEmailVerified : user.isEmailVerified,
                  image : user.image


               }
               const token = jwt.sign(payload,"IComputer10thbatch", {
                expiresIn : "48h"
               })
               res.json({
                token : token
               })
 
            }
            else {
                res.json({
                    message: "Invalid Password"
                })
            }

        }
    }
    catch(error){
        res.json({
            message: "Error Login in"
        })
    }
}

export function isAdmin(req){
    if(req.user == null){
        return false
    }
    if(!req.user.isAdmin){
        return false
    }
    return true
}

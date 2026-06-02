
// passing web token
const jwt = require("jsonwebtoken")


// authentication
// nextilki povan
const AuthMiddileware = async(req, res, next)=>{

    // heeader portioniln sanm indeghil mathre varolu
    // ath verify aayiriknm
const header=req.header('authorization')
if(!header){
    return res.status(400).json({msg:"no token"})
}
try{
// token sent chyumbo bearer token aayt aan pova 
// bearer 0
// token 1
// split chyumbo bearer povm
const token =header.split(" ")[1]

// kittya token validano allen check chyth verify token
// portile seecret keyil token verify aanon nokm

const decodedtoken=jwt.verify(token,process.env.SECRET_KEY)

// nextilki ponenm munne userine pass chynm user name thanne varan 
req.user=decodedtoken

// nextilki povan vndit
next()



}catch(err){

    // token valid alleghil error
return res.status(400).json({msg:"invalid token"})

}
}

module.exports=AuthMiddileware
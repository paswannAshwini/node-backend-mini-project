const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


async function registerUser(req, res) {

const { username, email, password , role="user" } = req.body;



//  yha pe email or name ko check kr karke dekhna hai ki user already exist krta hai ya nhi, agr krta hai to usko register nhi krna hai, usko login krne ke liye bolna hai, agr nhi krta hai to usko register krna hai
const isUserAlreadyExists = await userModel.findOne({
    $or: [
        { username },
        { email }
    ]   
});

if(isUserAlreadyExists){
    return res.status(401).json({
        message: "user already exists"
    })
}

// end of email or name check


// yha pe password ko hash krna hai, taki database me password plain text me store na ho, security ke liye, bcryptjs library ka use krke password ko hash krna hai, bcrypt.hash() function ka use krke password ko hash krna hai, is function me do arguments pass krne hote hai, pehla argument me password dena hota hai, aur dusra argument me salt rounds dena hota hai, salt rounds ka matlab hota hai ki password ko hash krne ke process ko kitni baar repeat karna hai, jitna zyada salt rounds hoga, utna zyada secure hoga password, lekin utna hi zyada time bhi lagega password ko hash krne me, generally 10-12 salt rounds sufficient hote hai, to yaha pe hum 10 salt rounds use karenge.

const hashedPassword = await bcrypt.hash(password, 10);

const user = await userModel.create({
    username,
    email,
    password : hashedPassword,
    role    
});


const token = jwt.sign({
     id: user._id,
     role: user.role
}, process.env.JWT_SECRET);


res.cookie("token", token)

res.status(201).json({
    message: "user registered successfully",
    user:{
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    }
})
    
}



async function loginUser(req, res) {

    const { username, email, password } = req.body;

   const user =  await userModel.findOne({

        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message: "invalid credentials"
        })
    }

     const isPasswordValid = await bcrypt.compare(password, user.password)

     if(!isPasswordValid){
        
        return res.status(401).json({
            message: "invalid credentials"
        })
     }

     const token = jwt.sign({
        id: user._id,
        role: user.role
   }, process.env.JWT_SECRET);

   res.cookie("token", token)
     
   res.status(200).json({
    message: "user logged in successfully",
    user:{
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role

    }
   })

}

async function logoutUser(req, res){

    res.clearCookie("token")

    res.status(200).json({
        message:"user logged out successfully"
    })
}


module.exports = { registerUser, loginUser , logoutUser}
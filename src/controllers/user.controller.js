const UserModel = require("../models/user.model");
const { signup } = require("../services/user.service");

module.exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(401).json({ message: 'All fields are required' });
    }

    const isUserAlreadyExist = await UserModel.findOne({ email });
    if (isUserAlreadyExist) {
      return res.status(401).json({ message: 'Email is registered with an account' });
    }
    const hashedPassword = await UserModel.hashPassword(password);
    const user = await signup(name, email, hashedPassword);
    const token =await user.getJwt();
    res.cookie('token',token)
    return res.status(201).json({ message: "Account Created Successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
module.exports.loginUser = async (req,res,next) => {
    try {
        const {email,password} = req.body;
        if(!email||!password){
            return res.status(400).json({message:"All Fields are required"});
        }
        const user = await UserModel.findOne({email}).select('+password');
        if(!user) {
            return res.status(400).json({message:"Invalid Credentials"});
        }
        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            res.status(401).json({message:"Invalid Credentials"});
        } 
        const token = await user.getJwt();
        res.cookie('token',token);
        return res.status(201).json({message:'User Logged in Successfully'});

    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", error: error.message });

    }
}
module.exports.getProfile = async (req,res,next) => {
  try {
    const userId = req.user._id;
    if(!userId){
      return res.status(401).json("You are UnAuthorized")
    }
    const user = await UserModel.findById(userId);
    if(!user){
      res.status(401).json("Please Create An Account");
    }
    return res.status(200).json(user)

  } catch (error) {
    return res.status(401).json(error.message);
  }
}
// module.exports.logoutUser = async (req,res,next) => {
//   try {
//     const token = res.cookies.token;

//   } catch (error) {
    
//   }
// }

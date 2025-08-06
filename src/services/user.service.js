const UserModel = require("../models/user.model");

module.exports.signup = async (name,email,password) => {
     const {firstName,lastName} = name;
    if(!firstName||!email||!password){
        throw new Error("All Field are Required")
    }
    const user = await UserModel.create({
        name:{
            firstName,
            lastName,
        },
        email,
        password,
    })
    return user;
}


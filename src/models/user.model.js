const mongoose = require('mongoose');
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userSchema = new mongoose.Schema({
  name: {
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      minLength: [3, 'First name should be at least 3 characters long'],
      maxLength: [20, 'First name should not be more than 20 characters long'],
    },
    lastName: {
      type: String,
      maxLength: [20, 'Last name should not be more than 20 characters long'],
    },
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function (value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      },
      message: 'Please enter a valid email address',
    },
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    select:false,
  },
}, {
  timestamps: true
});
userSchema.statics.hashPassword = async function (password) {
  return await bcrypt.hash(password,10);
}
userSchema.methods.getJwt = async function () {
  const token = jwt.sign({_id:this._id},process.env.JWT_SECRET)
  return token;
}
userSchema.methods.comparePassword= async function (password) {
 return await bcrypt.compare(password,this.password);
}

 

const UserModel = mongoose.model('User-Auth', userSchema);
module.exports = UserModel;

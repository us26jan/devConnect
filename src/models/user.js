const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50
    },
    lastName: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    age: {
        type: Number,
        min: 18
    },
    gender: {
        type: String,
        validate: (value) =>{
            if(!['male', 'female', 'other'].includes(value)) {
                throw new Error('Gender must be either male, female, or other');
            }
        }
    },
    password: {
        type: String,
        required: true
    }
});

userSchema.methods.validatePassword = async function(password) {
    let user = this;
    return await bcrypt.compare(password, user.password);
}

userSchema.methods.getJWT = async function() {
    const user = this;

    let token = jwt.sign({ userIdToken: user._id }, "Dev@Connect");
    return token;
}
module.exports = mongoose.model('User', userSchema);
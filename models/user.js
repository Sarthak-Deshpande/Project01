const mongoose = require("mongoose");
const Schema = mongoose.Schema;
//const passportLocalMongoose = require("passport-local-mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});


userSchema.plugin(passportLocalMongoose); // Auto adds username, hashing, salting, and h-pass

module.exports = mongoose.model('User', userSchema);
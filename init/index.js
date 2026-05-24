const mongoose = require("mongoose");
const iniData = require("./data.js");
const Listing = require("../models/listings.js");

// to coonect with mongo
main().then(() => {
    console.log("connected to DB");
}).catch(err => {
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wander");
}

const initDB = async () => {
    await Listing.deleteMany({});
    iniData.data = iniData.data.map((obj) => ({...obj, owner: "6a12809c0dc3ec361e861a13"}));
    await Listing.insertMany(iniData.data);
    console.log("data was initialized");
}

initDB();
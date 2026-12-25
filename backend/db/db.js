const mongoose = require('mongoose');

function connnectToDb(){
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("connected to DB");
    }).catch((err)=>{
        console.log("error connecting to DB", err);
    });
}

module.exports = connnectToDb;
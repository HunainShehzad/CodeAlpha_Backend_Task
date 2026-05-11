const mongoose = require("mongoose");

const connectMongo = async () =>{
    try{
        await mongoose.connect(process.env.mongoURI);
        console.log("MongoDB Connected Sucessfully..")
    }catch(error){
        console.error(error)
        process.exit(1)
    }
}

module.exports = connectMongo;
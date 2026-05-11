const mongoose = require("mongoose");

const URISchame = new mongoose.Schema({
    originalUrl:{
        type: String,
        require: true
    },
    shortCode:{
        type: String,
        require: true,
        unique: true
    }
});

module.exports = mongoose.model("Url", URISchame);
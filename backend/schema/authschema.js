const mongoose = require("mongoose");
const  authschema= new mongoose.Schema({
    Name: {
    type: String,
    required: true,
  },
     Email: {
    type: String, 
    required: true,
  },
    Password: {
    type: String,
    required: true,

  },
Number: {
    type: Number,
    required: true,

  },
  Address: {
    type: String,
    required: true,

  },


});
module.exports = mongoose.model("auths", authschema);

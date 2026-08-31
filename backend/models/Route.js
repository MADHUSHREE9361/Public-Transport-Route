const mongoose = require("mongoose");

const routeSchema = new mongoose.Schema({

    busNumber:{
        type:String,
        required:true
    },

    source:{
        type:String,
        required:true
    },

    destination:{
        type:String,
        required:true
    },

    fare:{
        type:Number,
        required:true
    },

    travelTime:{
        type:String,
        required:true
    },

    distance:{
        type:Number,
        required:true
    },

    startLat:{
        type:Number,
        required:true
    },

    startLng:{
        type:Number,
        required:true
    },

    endLat:{
        type:Number,
        required:true
    },

    endLng:{
        type:Number,
        required:true
    }

});

module.exports = mongoose.model("Route",routeSchema);
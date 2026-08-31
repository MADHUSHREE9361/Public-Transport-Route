const Route = require("../models/Route");

exports.getRoutes = async(req,res)=>{

    try{

        const routes = await Route.find();

        res.json(routes);

    }

    catch(error){

        res.status(500).json(error);

    }

};

exports.addRoute = async(req,res)=>{

    try{

        const newRoute = new Route(req.body);

        await newRoute.save();

        res.json({

            message:"Route Added Successfully"

        });

    }

    catch(error){

        res.status(500).json(error);

    }

};

exports.deleteRoute = async(req,res)=>{

    try{

        await Route.findByIdAndDelete(req.params.id);

        res.json({

            message:"Route Deleted"

        });

    }

    catch(error){

        res.status(500).json(error);

    }

};
exports.updateRoute = async(req,res)=>{

    try{

        await Route.findByIdAndUpdate(

            req.params.id,

            req.body

        );

        res.json({

            message:"Updated"

        });

    }

    catch(err){

        res.status(500).json(err);

    }

}
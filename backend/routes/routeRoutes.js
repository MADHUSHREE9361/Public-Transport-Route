const express = require("express");

const router = express.Router();

const {

getRoutes,

addRoute,

deleteRoute,

updateRoute

} = require("../controllers/routeController");

router.get("/",getRoutes);

router.post("/",addRoute);

router.delete("/:id",deleteRoute);

router.put("/:id",updateRoute);

module.exports = router;
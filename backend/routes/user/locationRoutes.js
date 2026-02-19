const locationController = require("../../controllers/user/locationController");



const locationRouter = require("express").Router();

locationRouter.post("/addLocation",locationController.createLocation);
locationRouter.post("/updateLocation",locationController.updateLocation);
locationRouter.post("/updateLocationByUserId/:id",locationController.updateLocationByUserId);




module.exports = locationRouter

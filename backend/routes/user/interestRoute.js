const { updateUserInterest } = require("../../controllers/user/interestController");



const interestRouter = require("express").Router();

interestRouter.post("/updateInterest/:id",updateUserInterest);


module.exports = interestRouter

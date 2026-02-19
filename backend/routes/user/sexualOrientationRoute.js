const { updateUserSexualOrientation, getUserSexualOrientations } = require("../../controllers/user/sexualOrientationController");

const orientationRouter = require("express").Router();

orientationRouter.get("/getUserSexualOrientations/:id", getUserSexualOrientations);
orientationRouter.post("/updateUserSexualOrientation/:id", updateUserSexualOrientation);

module.exports = orientationRouter

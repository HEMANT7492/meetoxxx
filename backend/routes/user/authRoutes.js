const { createUser, findUserByEmail } = require("../../controllers/user/authenticationController");
const { googleOAuth2Callback } = require("../../controllers/user/googleAuthController");

const authRouter = require("express").Router();

authRouter.post("/createUser", createUser);
authRouter.get("/getUserByEmail/:email", findUserByEmail);
authRouter.post("/oauth2callback", googleOAuth2Callback);

module.exports = authRouter

const { readMessages } = require("../../controllers/user/messageController");




const messageRouter = require("express").Router();

messageRouter.get("/getMessages",readMessages);


module.exports = messageRouter

const { findAllOnlineUsers } = require("../../controllers/user/userStatusController");

const statusRouter = require("express").Router();


statusRouter.post("/getOnlineUsers",findAllOnlineUsers)

module.exports = statusRouter
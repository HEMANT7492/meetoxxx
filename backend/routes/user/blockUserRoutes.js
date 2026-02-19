const { blockUnBlockUser } = require("../../controllers/user/blockUserController");



const blockeUserRouter = require("express").Router();

blockeUserRouter.post("/blockUnBlockUser",blockUnBlockUser);


module.exports = blockeUserRouter

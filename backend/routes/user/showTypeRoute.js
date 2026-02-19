const { updateUserShowType, getUserShowType } = require("../../controllers/user/showUserTypeController");

const showTypeRouter = require("express").Router();

showTypeRouter.get("/getShowType/:id", getUserShowType);
showTypeRouter.post("/updateShowType", updateUserShowType);

module.exports = showTypeRouter;

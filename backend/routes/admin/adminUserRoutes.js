
const adminUserController = require("../../controllers/admin/adminUserController");

const adminRouter = require("express").Router();


adminRouter.post("/createUser",adminUserController.createUser);
adminRouter.post("/updateUser",adminUserController.updateUser);
adminRouter.get("/deleteUser/:id",adminUserController.deleteUser);
adminRouter.get("/getUserById/:id",adminUserController.findUserById);
adminRouter.get("/getUserByEmail/:email",adminUserController.findUserByEmail);
adminRouter.get("/getUsers",adminUserController.findUsers);
adminRouter.get("/restoreUsers/:id",adminUserController.restoreUser);


module.exports = adminRouter

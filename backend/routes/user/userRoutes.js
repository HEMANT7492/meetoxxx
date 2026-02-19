const userController = require("../../controllers/user/userController");

const router = require("express").Router();

router.post("/createUser", userController.createUser);
router.post("/updateUser", userController.updateUser);
router.get("/getUserSettings/:id", userController.getUserSettings);
router.post("/updateUserSettings", userController.updateUserSettings);
router.get("/softDeleteUser/:id", userController.softDeleteUser);
router.get("/fullDeleteUser/:id", userController.fullDeleteUser);
router.get("/getUserById/:id", userController.findUserById);
router.get("/getUserByEmail/:email", userController.findUserByEmail);
router.get("/getUsers/:id", userController.findRandomUsers);
router.get("/getRandomUsersOnly/:id", userController.findRandomUsersOnly);
router.get("/getAllMatched/:id", userController.findAllMatchedUsers);
router.get("/getAllVisited/:id", userController.findAllVisitedUsers);
router.get("/getAllLiked/:id", userController.findAllLikedUser);
router.get("/getAllSuperLiked/:id", userController.findAllSuperLikedUser);
router.get("/findUsersByKeyword", userController.findSearchUsers);

// router.get("/findUsersByKeyword", userController.findSearchUsers);
router.get("/findUsers/:page", userController.findUsers);
router.get("/softDeleteUserByadmin/:id", userController.softDeleteUser);

module.exports = router;

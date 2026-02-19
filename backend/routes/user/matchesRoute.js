const { createMatch, deleteMatch, getMatch, getMatchCounts, makeMatches } = require("../../controllers/user/userMatchesController");

const matchRouter = require("express").Router();


matchRouter.post("/createMatch",createMatch);
matchRouter.get("/deleteMatch/:id",deleteMatch);
matchRouter.get("/getMatch",getMatch);
matchRouter.get("/getMatchCounts/:id",getMatchCounts);
matchRouter.post("/makeMatches",makeMatches);


module.exports = matchRouter

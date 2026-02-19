const { Op } = require("sequelize");
const db = require("../../models");
const response = require("../../models/response");
const { sendMessageToTopic } = require("../../src/firebase");




/**
 * recieving data for creating match eg. (Like,Visit,SuerLike).
 */


const createMatch = async (req, res) => {
    const message = req.body.superLike ? "SuperLiked..." : req.body.like ? "Liked..." : "Visited..."

    try {
        const isExist = await db.AllMatches.findOne({
            where: {
                userId: req.body.userId,
                matcherId: req.body.matcherId
            }
        })
        if (!isExist) {
            const match = await db.AllMatches.create(req.body);
            response.status = 1
            response.message = message
            response.data = match.id
        } else {
            const superLike = isExist.superLike;
            const like = isExist.like;

            if (superLike && like) {
                req.body.like = true
                req.body.superLike = true
                req.body.visit = true
            }
            if (like) {
                req.body.like = true
                req.body.visit = true
            }
            await db.AllMatches.update(req.body, {
                where: {
                    userId: req.body.userId,
                    matcherId: req.body.matcherId
                }
            });
            response.status = 1
            response.message = message
            response.data = isExist.id

        }
        const user = await db.User.findOne({
            where: {
                id: req.body.userId
            }
        })
        const messages = {
            data: {
                type:"Simple",
                title: `You are just ${message} by ${user.name}`,
                body: `${user.name} is just swiped you, Congratulations. You have probability now to match with ${user.name}.`,
                id: `${req.body.userId}`
            }
        };
        sendMessageToTopic(`${req.body.matcherId}`, messages)
        res.status(200).json(response);
    } catch (e) {
        response.status = 0
        response.data = null
        response.message = "Failed to like..."
        res.status(500).json(response);
    }
}


/**
 * deleting match or undo of created match eg. (Like,Visit,SuerLike).
 */

const deleteMatch = async (req, res) => {

    try {
        const d = await db.AllMatches.destroy({
            where: {
                id: req.params['id']
            }
        });
        response.status = 1
        response.message = "Undo..."
        response.data = null
        res.status(200).json(response);
    } catch (e) {
        response.status = 0
        response.data = null
        response.message = "Failed to undo..."
        res.status(500).json(response);
    }

}


/**
 * recieving data for creating match eg. (Like,Visit,SuerLike).
 */
const getMatch = async (req, res) => {
    try {
        console.log(req.query.userId);
        console.log(req.query.matcherId);
        const isExist = await db.AllMatches.findOne({
            where: {
                userId: req.query.userId,
                matcherId: req.query.matcherId
            }
        })
        if (isExist) {
            response.status = 1
            response.message = "Found..."
            response.data = isExist
            return res.status(200).json(response);
        }
        response.status = 0
        response.message = "Not found..."
        response.data = null
        res.status(200).json(response);

    } catch (e) {
        response.status = 0
        response.data = null
        response.message = "Failed to like..."
        res.status(500).json(response);
    }
}


const getMatchCounts = async (req, res) => {

    try {

        const likesSuperLikes = await db.AllMatches.findOne({
            where: {
                matcherId: req.params.id
            },
            attributes: [[db.sequelize.fn('COUNT', db.sequelize.col('like')), 'likes'], [db.sequelize.fn('COUNT', db.sequelize.col('superLike')), 'superLikes']]
        })

        response.status = 1
        response.message = "Found..."
        response.data = likesSuperLikes
        res.status(200).json(response);

    } catch (e) {
        response.status = 0
        response.data = null
        response.message = "Failed to like..."
        res.status(500).json(response);
    }
}


const makeMatches = async (req, res) => {
    try {
        const userId = req.query.userId;
        const matcherId = req.query.matcherId;
        console.log(userId, matcherId);

        const match = await db.AllMatches.update(
            {
                isMatched: true
            },
            {
                where: {
                    [Op.or]: [
                        {
                            matcherId: matcherId,
                            userId: userId,
                        },
                        {
                            matcherId: userId,
                            userId: matcherId,
                        }
                    ]

                },
            }
        )
        if (match[0] == 1) {
            const user = await db.User.findOne({
                where: {
                    id: userId
                }
            })
            const message = {
                data: {
                    type:"Simple",
                    title: `You are matched with ${user.name}`,
                    body: `${user.name} is just swiped you right, you got your match congratulations. You can now chat with ${user.name}.`,
                    id: `${userId}`
                }
            };
            sendMessageToTopic(`${matcherId}`, message)
        }
        response.status = match[0] ? 1 : 0;
        response.message = match[0] ? "Updated..." : "Failed";
        response.data = null
        res.status(200).json(response);

    } catch (e) {
        response.status = 0
        response.data = null
        response.message = "Failed to update..."
        res.status(500).json(response);
    }
}


module.exports = {
    createMatch,
    deleteMatch,
    getMatch,
    getMatchCounts,
    makeMatches
}
const { Op } = require("sequelize");
const db = require("../../models");
const response = require("../../models/response");

const userStatusOnline = async (id) => {
    try {
        const status = {
            uId: id,
            status: true,
        }
        await db.Status.create(status)
    } catch (error) {
        console.log(error);
    }
}

const userStatusOffline = async (id) => {
    try {
        await db.Status.destroy(
            {
                where: {
                    uId: id
                }
            }
        )
    } catch (error) {
        console.log(error);
    }
}


const findAllOnlineUsers = async (req, res) => {
    try {
        const users = await db.Status.findAll({
            where: {
                uId: {
                    [Op.ne]: req.query.id,
                    [Op.in]: req.body.list
                },
                status: true
            },
            attributes: ['uId']
        });
        response.status = 1,
        response.data = users
        response.message = "Found..."
        res.status(200).json(response)
    } catch (error) {
        response.status = 1,
        response.data = users
        response.message = "Something went wrong..."
        res.status(500).json(response)
    }
}

module.exports = {
    userStatusOnline,
    userStatusOffline,
    findAllOnlineUsers
}
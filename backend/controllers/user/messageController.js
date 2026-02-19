const { Op } = require("sequelize");
const db = require("../../models");
const response = require("../../models/response");
const { sendMessageToTopic } = require("../../src/firebase");




const insertMessage = async (data) => {

    try {
        const status = await db.Status.findOne({
            where: {
                uId: data.receiverId,
                status: true
            }
        })
        const user = await db.User.findOne({
            where: {
                id: data.senderId,
            }
        })

        if(!status){
            const messages = {
                data: {
                    type:"Chat",
                    name: user.name,
                    msg:data.msg,
                    id:`${data.senderId}`
                }
            };
            sendMessageToTopic(`${data.receiverId}`, messages)
        }      

        const message = {
            senderId: data.senderId,
            receiverId: data.receiverId,
            msg: data.msg,
        }
        db.Chat.create(message)
    } catch (error) {
        console.log(error);
    }

}

const readMessages = async (req, res) => {


    try {

        const id = req.query.id;
        const rid = req.query.rid;
        const page = parseInt(req.query.page);
        const message = await db.Chat.findAll({
            offset: ((page - 1) * 20),
            limit: 20,
            order: [['id', 'DESC']],
            where: {
                [Op.or]: [
                    {
                        senderId: id,
                        receiverId: rid
                    },
                    {
                        senderId: rid,
                        receiverId: id
                    }
                ]
            },
            attributes: { exclude: ['deletedAt', 'updatedAt'] }
        });
        response.data = message;
        response.message = "All chats";
        response.status = 1
        res.status(200).json(response)
    } catch (error) {
        console.log(error);
        response.data = null;
        response.message = "Not found";
        response.status = 0
        res.status(200).json(response)
    }

}

module.exports = {
    insertMessage,
    readMessages
}
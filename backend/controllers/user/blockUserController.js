const db = require("../../models");
const response = require("../../models/response");


const blockUnBlockUser = async (req,res) => {


    try {

        const BLOCK = "Block";
        const isExist = await db.BlockedUser.findOne({
            where:{
                userId:req.body.userId,
                blockedByUserId:req.body.blockedByUserId,
                type:req.body.type
            }
        });
        if (!isExist) {
            const blockedDate = await db.BlockedUser.create(req.body);
            response.status = 1
            response.message = req.body.type == BLOCK ? "User blocked..." : "Complaint reported..."
            response.data = blockedDate.id
            res.status(201).json(response);
        } else {
            await db.BlockedUser.destroy({
                where:{
                    userId:req.body.userId,
                    blockedByUserId:req.body.blockedByUserId,
                    type:req.body.type
                }
            });
            response.status = 0
            response.message = req.body.type == BLOCK ? "User unblocked..." : "Complaint reporting closed..."
            response.data = isExist.id
            res.status(200).json(response);
        }
    } catch (e) {
        console.log(e);
        response.status = 0
        response.data = null
        response.message = "Failed to block..."
        res.status(500).json(response);
    }
}


module.exports = {
    blockUnBlockUser
}
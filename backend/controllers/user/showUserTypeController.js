const db = require("../../models");
const response = require("../../models/response");



const updateUserShowType = async (req, res) => {
    try {
        const { userId, type } = req.body;
        if (!userId) {
            response.status = 0;
            response.message = 'userId is required';
            response.data = null;
            return res.status(400).json(response);
        }

        const existing = await db.ShowUserType.findOne({ where: { userId } });
        if (existing) {
            await db.ShowUserType.update({ type }, { where: { userId } });
        } else {
            await db.ShowUserType.create({ userId, type });
        }

        response.status = 1;
        response.message = 'Show type saved';
        response.data = { userId, type };
        return res.status(200).json(response);
    } catch (e) {
        console.log(e);
        response.status = 0;
        response.message = 'Something went wrong...';
        response.data = null;
        return res.status(500).json(response);
    }
};

const getUserShowType = async (req, res) => {
    try {
        const showType = await db.ShowUserType.findOne({
            where: { userId: req.params.id },
            attributes: ['id', 'userId', 'type'],
            raw: true
        });
        response.status = showType ? 1 : 0;
        response.message = showType ? 'Show type fetched...' : 'Show type not set...';
        response.data = showType;
        res.status(showType ? 200 : 404).json(response);
    } catch (e) {
        console.log(e);
        response.status = 0;
        response.message = 'Something went wrong...';
        response.data = null;
        res.status(500).json(response);
    }
};

module.exports = {
    updateUserShowType,
    getUserShowType
};
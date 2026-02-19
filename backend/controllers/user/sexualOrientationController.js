const db = require("../../models");
const response = require("../../models/response");


/**
 * Get user sexual orientations by userId
 */
const getUserSexualOrientations = async (req, res) => {
    try {
        const orientations = await db.SexualOrientation.findAll({
            where: {
                userId: req.params.id
            },
            attributes: ['id', 'userId', 'orientation'],
            raw: true
        });
        response.status = orientations ? 1 : 0
        response.message = orientations ? "Orientations fetched..." : "No orientations found..."
        response.data = orientations
        res.status(orientations ? 200 : 404).json(response);
    } catch (e) {
        console.log(e);
        response.status = 0
        response.message = "Something went wrong..."
        response.data = null
        res.status(500).json(response);
    }
}

/**
 * Update user sexual orientations by userId
 */
const updateUserSexualOrientation = async (req, res) => {

    try {
        await db.SexualOrientation.destroy({
            where: {
                userId: req.params.id
            },
            force: true
        });
        const SexualOrientation = await db.SexualOrientation.bulkCreate(req.body)
        response.status = SexualOrientation ? 1 : 0
        response.message = SexualOrientation ? "Successfully updated..." : "Failed..." 
        response.data = null
        res.status(200).json(response);
    } catch (e) {
        response.status = 0
        response.message = "Something went wrong..."
        response.data = null
        // e.errors.forEach(error => {
        //     response.message = error.message
        // });
        res.status(500).json(response);
    }
}

module.exports = {
    getUserSexualOrientations,
    updateUserSexualOrientation
}
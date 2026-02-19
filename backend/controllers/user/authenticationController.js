const db = require("../../models");
const response = require("../../models/response");
const {getAge} = require("../../utils/calculateAge")




/**
 * data taken here for registration.
 * validating internaly.
 * if all good reqistered and returning jwt token.
 */


const createUser = async (req, res) => {
    const t = await db.sequelize.transaction();
    try {
        // Check if this is a social login
        const isSocialLogin = req.body.provider && req.body.providerId;
        
        // For social login, DOB is optional and defaults to making user 18+
        // For regular registration, DOB is required
        if (req.body.dob) {
            const age = getAge(req.body.dob);
            if(parseInt(age) < 18){
                await t.rollback();
                response.status = 0
                response.data = null
                response.message = "Only 18+ people allowed..."
                return res.status(400).json(response);  
            }
        } else if (!isSocialLogin) {
            // Regular registration requires DOB
            await t.rollback();
            response.status = 0
            response.data = null
            response.message = "Date of birth is required..."
            return res.status(400).json(response);
        }
        
        const newUser = await db.User.create(req.body, {
            include: [
                db.Vip,
                db.ShowUserType,
                db.SexualOrientation,
                db.Image,
                db.Authorization,
                db.Location
            ],
            transaction: t
        });
        await t.commit();
        
        // Return full user object for social login
        response.status = 1
        response.message = "Successfully registered..."
        response.data = newUser
        res.status(200).json(response);
    } catch (e) {
        await t.rollback();
        response.status = 0
        response.data = null
        if (e.errors && e.errors.length > 0) {
            e.errors.forEach(error => {
                response.message = error.message
            });
        } else {
            response.message = e.message || "Error creating user"
        }
        res.status(400).json(response);
    }
}



/**
 * email taken here from google and facebook auth.
 * checking eamil before registration here.
 * if email returning jwt token.
 */

const findUserByEmail = async (req, res) => {

    try {
        const user = await db.User.findOne({
            where: {
                email: req.params['email']
            },
            attributes: { exclude: ['deletedAt'] }
        });
        response.status = user ? 1 : 0,
        response.message = user ? "User found..." : "User not found..."
        // Return full user object instead of just ID for better frontend integration
        response.data = user || null
        res.status(user ? 200 : 404).json(response);
    } catch (e) {
        console.log("Error in findUserByEmail:", e.message);
        response.status = 0;
        response.message = "Something went wrong...";
        response.data = null;
        res.status(500).json(response);
    }

}




module.exports = {
    createUser,
    findUserByEmail
}
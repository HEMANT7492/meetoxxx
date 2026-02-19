const { User } = require("../models");
const response = require("../models/response");

const validateUserForRegistration = async (req, res, next) => {
 

    if(!req.body.email){
        response.status = 0;
        response.message = "Email can't be empty...";
        response.data = null;
        return res.status(400).json(response);
    }

    try {
        const existingEmail = await User.findOne({
            where:{email:req.body.email},
            attributes: ['email'],
        });

        if(existingEmail){
            response.status = 0;
            response.message = "Email already taken...";
            response.data = null;
            return res.status(400).json(response);
        }

        next();
    } catch (e) {
        console.log(e.message);
    }

}


const validateUserForUpdation = async (req, res, next) => {
 

    try {
        const existingUser = await User.findOne({
            where:{email:req.body.email},
            attributes: ['email'],
        });

        if(!existingUser){
            response.status = 0;
            response.message = `${req.body.email} email not found...`;
            response.data = null;
            return res.status(400).json(response);
        }

        next();
    } catch (e) {
        console.log(e.message);
    }

}


module.exports = {
    validateUserForRegistration,
    validateUserForUpdation
}
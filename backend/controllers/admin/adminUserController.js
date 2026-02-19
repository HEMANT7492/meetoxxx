const db = require("../../models");
const response = require("../../models/response");
const allTypesOfIncludedFiels = require("../../utils/allTypesOfIncludedFiels");


const createUser = async (req, res) => {

    const t = await sequelize.transaction();

    let user = {
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        level: req.body.level,
        dob: req.body.dob,
        description: req.body.description,
        height: req.body.height,
        weight: req.body.weight,
        relation: req.body.relation,
        lookingFor: req.body.lookingFor,
        vip:req.body.vip,
        showUserType:req.body.showUserType,
        sexualOrientations:req.body.sexualOrientations
    }


    try {
        const newUser = await db.User.create(user,{
            include:[
                db.Vip,
                db.ShowUserType,
                db.SexualOrientation
            ] ,
            transaction: t
        });
        await t.commit();
        response.status = 1
        response.message = "Successfully registered..."
        response.data = newUser
        res.status(200).json(response);
    } catch (e) {
        await t.rollback();
        response.status = 0
        response.data = null
        e.errors.forEach(error => {
            response.message = error.message
        });
        res.status(400).json(response);
    }
}




const updateUser = async (req, res) => {

    const t = await sequelize.transaction();

    let user = {
        id:req.body.id,
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        level: req.body.level,
        dob: req.body.dob,
        description: req.body.description,
        height: req.body.height,
        weight: req.body.weight,
        relation: req.body.relation,
        lookingFor: req.body.lookingFor
    }

    try {
        const newUser = await db.User.update(user,{
            where: {
                id: req.body.id
            }
        });
        response.status = 1,
        response.message = "Successfully updated...",
        response.data = newUser[0]
        res.status(200).json(response);
    } catch (e) {
        await t.rollback();
        response.status = 0
        response.data = null
        e.errors.forEach(error => {
            response.message = error.message
        });
        res.status(400).json(response);
    }  

}



const deleteUser = async (req, res) => {

    try {
        const d = await db.User.destroy({
            where: {
              id: req.params['id']
            },
            paranoid: false
          });
        response.status = 1,
        response.message = "Successfully deleted...",
        response.data = d
        res.status(200).json(response);
    } catch (e) {
        console.log("Failed to insert",e.message);
    }

}

const restoreUser = async (req, res) => {

    try {
        const d = await db.User.restore({
            where: {
              id: req.params['id']
            }
          });
        response.status = 1,
        response.message = "Successfully restored...",
        response.data = d
        res.status(200).json(response);
    } catch (e) {
        console.log("Failed to insert",e.message);
    }

}



const findUserById = async (req, res) => {

    try {
        const user = await db.User.findByPk(
            req.params['id'],
            {
                attributes: { exclude: ['deletedAt'] },
                include:allTypesOfIncludedFiels(db)
            }
        );
        response.status = user ? 1 : 0,
        response.message = user ? "User found..." : "User not found..."
        response.data = user
        res.status(user ? 200 : 404).json(response);
    } catch (e) {
        console.log("Failed to insert",e.message);
    }

}



const findUserByEmail = async (req, res) => {

    try {
        const user = await db.User.findOne({
            where: {
              email: req.params['email']
            },
            attributes: { exclude: ['deletedAt'] },
            include:allTypesOfIncludedFiels(db)
        });
        response.status = user ? 1 : 0,
        response.message = user ? "User found..." : "User not found..."
        response.data = user
        res.status(user ? 200 : 404).json(response);
    } catch (e) {
        console.log(e.message);
    }

}


const findUsers = async (req, res) => {

    try {
        const user = await db.User.findAll({
            where: {
              isActive: true
            },
            limit:10,
            attributes: { exclude: ['deletedAt'] },
            include:allTypesOfIncludedFiels(db)
        });
        if(!user){
            response.status = 0,
            response.message = "Users not found..."
            response.data = null
            return res.status(404).json(response);
        }
        response.status = 1,
        response.message = "Users found..."
        response.data = user
        res.status(200).json(response);
    } catch (e) {
        console.log(e);
    }

}














module.exports = {
    createUser,
    updateUser,
    deleteUser,
    findUserByEmail,
    findUserById,
    findUsers,
    restoreUser
}
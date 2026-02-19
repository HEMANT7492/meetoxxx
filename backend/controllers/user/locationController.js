const db = require("../../models");
const response = require("../../models/response");



/*
* geting Location and creating in database
*/

const createLocation = async (req,res) => {

    try{
    const location = await db.Location.create(req.body)

    response.status = location ? 1 : 4000;
    response.message = location ? "Your location added..." : "Failed to add location";
    response.data = null;
    res.status(location ? 201 : 400).json(response)
    }catch(e){
        response.status = 0
        response.data = null
        e.errors.forEach(error => {
            response.message = error.message
        });
        res.status(400).json(response);
    }
}




/*
* geting Location and updating in database
*/

const updateLocation = async (req,res) => {

    try{
    const location = await db.Location.update(req.body,{
        where:{
            id:req.body.id
        }
    })

    response.status = location[0] == 1 ? 1 : 0;
    response.message = location[0] == 1 ? "Your location updated..." : "Failed to update location";
    response.data = null;
    res.status(location[0] == 1 ? 201 : 400).json(response)
    }catch(e){
        response.status = 0;
        response.message = "Something went wrong...";
        response.data = null;
        res.status(500).json(response)
    }
}


/*
* geting Location and updating in database
*/

const updateLocationByUserId = async (req,res) => {

    try{
    const location = await db.Location.update(req.body,{
        where:{
            userId:req.params.id
        }
    })

    response.status = location[0] == 1 ? 1 : 0;
    response.message = location[0] == 1 ? "Your location updated..." : "Failed to update location";
    response.data = null;
    res.status(location[0] == 1 ? 201 : 400).json(response)
    }catch(e){
        response.status = 0;
        response.message = "Something went wrong...";
        response.data = null;
        res.status(500).json(response)
    }
}






module.exports = {
    createLocation,
    updateLocation,
    updateLocationByUserId
}
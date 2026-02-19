const response = require("../../models/response")
const fs = require("fs")
const { join } = require('path');
const db = require("../../models");
const { Op } = require("sequelize");


const uploadSingleImage = (req, res) => {

    
    console.log(req.body);

    if (req.body.oldImage) {
        const imageName = req.body.oldImage.split("/").pop()
        console.log(imageName);
        const oldImageUrl = join('uploads', imageName);
        fs.unlinkSync(oldImageUrl, (err) => {
            // console.log(err);
        })
    }

    if (!req.file) {
        response.status = 0
        response.message = "Failed to upload image..."
        response.data = null
        return res.send(response)
    }

    const fullUrl = req.protocol + '://' + req.get('host') + "/uploads" + "/" + req.file.filename;
    response.status = 1
    response.message = "Image successfully uploaded..."
    response.data = fullUrl
    res.send(response)
}


const updateSingleImage = async (req, res) => {

    const uploadImage = await db.Image.update(
        {
            image: req.body.image
        },
        {
            where: {
                id: req.params.id
            }
        }
    )
    console.log(uploadImage[0]);
    response.status = uploadImage[0] ? 1 : 0;
    response.message = uploadImage[0] ? "Image successfully uploaded..." : "Failed to update...";
    response.data = null
    res.send(response)
}


const getImagesByUserId = async (req, res) => {

    try {
        const images = await db.Image.findAll(
            {
                where: {
                    userId: {
                        [Op.in]: req.body.ids
                    },
                    image: {
                        [Op.ne]: "" && null
                    }
                },
                attributes: { exclude: ['deletedAt'] }
            }
        )
        if (images.length == 0) {
            response.status = 0
            response.message = "Not found"
            response.data = null
            return res.status(404).send(response)
        }
        response.status = 1
        response.message = "Images found"
        response.data = images
        res.status(200).send(response)
    } catch (e) {
        response.status = 0
        response.message = "Something went wrong"
        response.data = null
        res.status(500).send(response)
    }
}


module.exports = {
    uploadSingleImage,
    getImagesByUserId,
    updateSingleImage
}
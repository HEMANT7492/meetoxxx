const { uploadSingleImage, getImagesByUserId, updateSingleImage } = require("../../controllers/user/imageAndVideoController");
const multer = require("multer");
const imageRouter = require("express").Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './uploads')
    },
    filename: (req, file, cb) => {
        const extension = file.originalname.split(".").pop()
        cb(null, 'Img' + Date.now() + '.' + extension)
    }
})



const upload = multer({ storage: storage })

imageRouter.post("/upload", upload.single("singleFile"),uploadSingleImage);
imageRouter.post("/updateImage/:id",updateSingleImage);
imageRouter.post("/getImagesByUserId",getImagesByUserId);

module.exports = imageRouter;





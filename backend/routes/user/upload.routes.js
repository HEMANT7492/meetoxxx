const express = require("express");
const multer = require("multer");

const uploadController = require("../../controllers/upload.controller");
const router = express.Router();

const upload = multer({
    dest: "uploads/temp",
    limits: {
        fileSize: 50 * 1024 * 1024
    }
    
})

router.get('/chunky', function (req, res) {
    res.json({
        "test" : "test"
    });
});
router.post('/chunk', upload.single('chunk'), uploadController.uploadChunk);
router.get('/media/:id', uploadController.getMediaById);

module.exports = router;
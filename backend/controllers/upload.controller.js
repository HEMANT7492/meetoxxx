const { response } = require("express");
const uploadService = require("../services/upload.service");


exports.uploadChunk = async (req, res) => {
    try {
        const { fileId, chunkIndex, totalChunks, fileName, userId } = req.body;

        const result = await uploadService.handleChunk({
            userId: req.body.userId,
            fileId: req.body.fileId,
            chunkIndex: Number(req.body.chunkIndex),
            totalChunks: Number(req.body.totalChunks),
            fileName: req.body.fileName,
            fileType: req.body.fileType, // "image" | "video"
            chunkPath: req.file.path
        });
        const response = {
            status : 1,
            message : "Chunk uploaded successfully",
            data : result.response
        }
         // Only respond when upload is complete
        if (result?.completed) {
            return res.json(response);
        }


        res.json({ success: true, message: 'Chunk uploaded' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};

exports.getMediaById = async (req, res) => {
    try {
        const { id } = req.params;
        
        const media = await uploadService.getMediaById(id);
        
        if (!media) {
            return res.status(404).json({ error: 'Media not found' });
        }
        const response = {status : 1,
            message : "Media fetched successfully",
            data : media
        }
        res.json(response);
        
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
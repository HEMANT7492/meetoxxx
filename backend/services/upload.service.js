const fs = require('fs-extra');
const path = require('path');
const { Image } = require("../models");

const TEMP_DIR = path.join(__dirname, '../uploads/temp');
const FINAL_DIR = path.join(__dirname, '../uploads/final');

/**
 * Handle chunk upload
 */
async function handleChunk({
    userId,
    fileId,
    chunkIndex,
    totalChunks,
    fileName,
    fileType,
    chunkPath
}) {
    try {
        const fileTempDir = path.join(TEMP_DIR, fileId);

        // Ensure temp directory exists
        await fs.ensureDir(fileTempDir);

        // Move chunk to temp folder
        await fs.move(
            chunkPath,
            path.join(fileTempDir, String(chunkIndex)),
            { overwrite: true }
        );

        const uploadedChunks = await fs.readdir(fileTempDir);

        // If all chunks uploaded → merge
        if (uploadedChunks.length === Number(totalChunks)) {
            const finalFilePath = await mergeChunks(
                fileTempDir,
                fileName,
                totalChunks
            );

            // Remove temp folder
            await fs.remove(fileTempDir);

            const isImageType = fileType === 'image';

            const saved = await Image.create({
                userId,
                image: isImageType ? finalFilePath : null,
                video: !isImageType ? finalFilePath : null,
                isImage: isImageType
            });

            return {
                completed: true,
                response: {
                    id: saved.id,
                    image_url: isImageType
                        ? `${process.env.DOMAIN_URL}/${finalFilePath}`
                        : null,
                    video_url: !isImageType
                        ? `${process.env.DOMAIN_URL}/${finalFilePath}`
                        : null,
                    isImage: isImageType,
                    isVideo: !isImageType
                }
            };
        }

        return { completed: false };

    } catch (error) {
        console.error("Chunk Upload Error:", error);
        throw error;
    }
}

/**
 * Merge all chunks into one file
 */
async function mergeChunks(chunkDir, fileName, totalChunks) {
    await fs.ensureDir(FINAL_DIR);

    const uniqueName = `${Date.now()}-${fileName}`;
    const finalPath = path.join(FINAL_DIR, uniqueName);

    const writeStream = fs.createWriteStream(finalPath);

    for (let i = 0; i < Number(totalChunks); i++) {
        const chunkPath = path.join(chunkDir, String(i));

        if (!(await fs.pathExists(chunkPath))) {
            throw new Error(`Missing chunk ${i}`);
        }

        const chunk = await fs.readFile(chunkPath);
        writeStream.write(chunk);
    }

    writeStream.end();

    // Wait until stream finishes
    await new Promise((resolve, reject) => {
        writeStream.on("finish", resolve);
        writeStream.on("error", reject);
    });

    return finalPath.replace(/\\/g, "/"); // Fix Windows path
}

/**
 * Get media by ID
 */
async function getMediaById(id) {
    const media = await Image.findByPk(id);

    if (!media) return null;

    const isImageType = media.isImage;

    return {
        id: media.id,
        image_url: isImageType
            ? `${process.env.DOMAIN_URL}/${media.image}`
            : null,
        video_url: !isImageType
            ? `${process.env.DOMAIN_URL}/${media.video}`
            : null,
        isImage: isImageType,
        isVideo: !isImageType
    };
}

module.exports = {
    handleChunk,
    getMediaById
};

const { ImageKit } = require("@imagekit/nodejs");

const imageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
    const result = await imageKitClient.files.upload({
        file,
        fileName: "nusic_" + Date.now(),
        folder: "yt-complete-backend/music"
    })

    return result;
}

module.exports = { uploadFile };
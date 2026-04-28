const imagekit = require("@imagekit/nodejs");


const imagekitClient = new imagekit({

    private_key: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(file){

 const result  =  await imagekitClient.files.upload({
    file,
    fileName:"music_"+ Date.now(),
    folder:"firstMiniProject/music"

    })

    return result;

}


module.exports = {uploadFile};
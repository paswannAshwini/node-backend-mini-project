const musicModel = require("../models/music.model");
const jwt = require("jsonwebtoken");
// const {uplaodFile} = require("../services/storage.service");
const albumModel = require("../models/album.model");
const {uploadFile} = require("../services/storage.service")


async function createMusic(req,res){

    //  const token = req.cookies.token;

    //  if(!token){

    //     return res.status(401).json({
    //         message: "unauthorized"
    //     })
    //  }

    // try{

    //         const decoded = jwt.verify(token,process.env.JWT_SECRET)

    //         if(decoded.role !== "artist"){

    //         return  res.status(403).json({

    //             message: "you are not allowed to create music, only artists can create music"
    //         })

    //         }


        const { title} = req.body;
        const file = req.file;

      const result =  await uploadFile(file.buffer.toString("base64"))

     const music = await musicModel.create({
        uri:result.url,
        title,
        // artist: decoded.id
        artist: req.user.id

      })

      res.status(201).json({

        message: "music created successfully",
        music:{
            id: music._id,
            title:music.title,
            uri:music.uri,
            artist:music.artist
        }

      })

    //         }catch(err){

    //             console.log(err)

    //     return res.status(401).json({
    //         message: "invalid token"
    //     })
    // }

}


 async function createAlbum(req,res){


    // const token = req.cookies.token;

    // if(!token){
    //     return res.status(401).json({
    //         message: "unauthorized"
    //     })
    // }

    // try{

    //    const decoded= jwt.verify(token, process.env.JWT_SECRET)

    //    if(decoded.role !== "artist"){

    //     return res.status(403).json({
    //         message: "you are not allowed to create album, only artists can create album"
    //     })

    // }

        const{ title,musics} = req.body;

     const album =   await albumModel.create({
            title,
            musics: musics,
            // artist: decoded.id
            artist: req.user.id

        })

        res.status(201).json({
            message: "album created successfully",
            album:{
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics:album.musics
            }
        })


    // }catch(err){

    //     console.log(err)

    //     res.status(401).json({
    //         message: "invalid token"
    //     })
    // }

 }


  async function getAllMusics(req, res){

  const musics =   await musicModel.find().populate("artist", "username email")

     res.status(200).json({
        message: "Musics fetched successsfully",
        musics :musics

     })
  }


async function getAllAlbums(req,res){

    const albums = await albumModel.find().select("title artist").populate("artist", "username email")


    res.status(200).json({

        message: "Albums fetched successfuly",
        albums : albums,
    })
}  


async function getAlbumById(req, res){

       const albumId = req.params.albumId;
      const album = await albumModel.findById(albumId).populate("artist", " username email").populate("musics")

      return res.status(201).json({
        message:"album fetched successfully",
        album: album
      })
}

module.exports = {createMusic , createAlbum, getAllMusics, getAllAlbums, getAlbumById};


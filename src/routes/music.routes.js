const express = require("express");
const musicController = require("../controllers/music.controller");
const authMiddleware = require("../middlewares/auth.middleware")
const multer = require("multer");


const upload = multer({storage:multer.memoryStorage()})



const router = express.Router();

// *******************  FOR ARTIST WHO CREATE MUSIC AND ALBUM   *******************//

router.post("/upload", authMiddleware.authArtist , upload.single('music'),musicController.createMusic)
router.post("/album",authMiddleware.authArtist,musicController.createAlbum)


// *******************  FOR NORMAL USER WHO ONLY LISTEN MUSIC AND ALBUM   *******************//

router.get("/", authMiddleware.authUser, musicController.getAllMusics)
router.get("/albums", authMiddleware.authUser,musicController.getAllAlbums )


router.get("/albums/:albumId",authMiddleware.authUser,musicController.getAlbumById)

module.exports = router;


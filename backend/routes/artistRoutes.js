const express = require('express');
const router = express.Router();
const artistController = require('../controllers/artistController');
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });

// GET all artists
router.get('/', artistController.getAllArtists);

// GET artist's data
router.get("/:id", artistController.getArtistById);

// PUT /api/v1/artists/:id
router.put('/:id', artistController.updateArtistProfile);

router.patch('/:id/unavailable/add', artistController.addUnavailableDates);
router.patch('/:id/unavailable/remove', artistController.removeUnavailableDates);

// POST /api/v1/artists/:id/upload-image
router.post('/:id/upload-image', upload.single('image'), artistController.uploadArtistImage);
// PUT /api/v1/artists/:id/remove-image
router.put('/:id/remove-image', artistController.removeArtistImage);

// POST /api/v1/artists/upload-image
router.post('/upload-image', upload.single('image'), artistController.uploadProfileImage);

// Route to upload video
router.post(
  '/:id/upload-video',
  upload.single('video'),
  artistController.uploadArtistVideo
);

// DELETE video route
router.put('/:id/remove-video', artistController.removeArtistVideo);

module.exports = router;

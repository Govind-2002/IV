const express = require('express');
const router = express.Router();
const artistController = require('../controllers/artistController');

// GET all artists
router.get('/', artistController.getAllArtists);

// GET artist's data
router.get("/:id", artistController.getArtistById);

// PUT /api/v1/artists/:id
router.put('/:id', artistController.updateArtistProfile);

router.patch('/:id/unavailable/add', artistController.addUnavailableDates);
router.patch('/:id/unavailable/remove', artistController.removeUnavailableDates);

module.exports = router;

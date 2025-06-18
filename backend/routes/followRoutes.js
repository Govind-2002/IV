const express = require('express');
const router = express.Router();
const followController = require('../controllers/followController');

router.post('/', followController.followArtist);
router.delete('/', followController.unfollowArtist);
router.get('/followers/:id', followController.getFollowers);
router.get('/following/:id', followController.getFollowing);
router.post('/is-following', followController.checkFollowStatus);

module.exports = router;

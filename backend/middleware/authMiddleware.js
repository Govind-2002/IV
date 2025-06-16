const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ 
      success: false,
      message: 'No token, authorization denied' 
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.artist = decoded.artist;
    next();
  } catch (err) {
    res.status(401).json({ 
      success: false,
      message: 'Token is not valid' 
    });
  }
};

const isArtist = (req, res, next) => {
  if (req.artist.role !== 'artist') {
    return res.status(403).json({
      success: false,
      message: 'Artist privileges required'
    });
  }
  next();
};

module.exports = { protect, isArtist };

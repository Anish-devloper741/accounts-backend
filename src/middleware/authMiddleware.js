// middleware/authMiddleware.js
// ✅ Add this file to your backend — protects routes that need a logged-in user

const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Header must exist and be in format: "Bearer <token>"
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    // Verify and decode the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user's ID to the request so controllers can use it
    // ⚠️  Make sure this matches how you SIGN the token in your login/register.
    //     If you used { id: user._id } when signing, use decoded.id here.
    //     If you used { _id: user._id }, change this to decoded._id
    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = authMiddleware;
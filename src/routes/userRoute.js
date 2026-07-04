const express        = require("express");
const router         = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  getUsers,
  register,
  login,
  updateUser,
  deleteUserData,
} = require("../controllers/userController");

// Public routes (no token needed)
router.get("/",          getUsers);    // GET  /api/users
router.post("/register", register);   // POST /api/users/register
router.post("/login",    login);      // POST /api/users/login

// Protected routes (token required)
router.put("/update",  authMiddleware, updateUser);     // PUT    /api/users/update
router.delete("/data", authMiddleware, deleteUserData); // DELETE /api/users/data

module.exports = router;
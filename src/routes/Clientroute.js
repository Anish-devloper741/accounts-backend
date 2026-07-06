const express = require("express");
const router  = express.Router();
const { addClient, getClients, updateClient, deleteClient } = require("../controllers/Clientcontroller"); // capital C
const authMiddleware = require("../middleware/authMiddleware");

// All client routes require a valid JWT token
router.use(authMiddleware);

router.post("/",      addClient);
router.get("/",       getClients);
router.put("/:id",    updateClient);
router.delete("/:id", deleteClient);

module.exports = router;

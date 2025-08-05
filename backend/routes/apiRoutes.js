const express = require("express");
const router = express.Router();
// const { createServer } = require("../controllers/serverController.js");
const authMiddleware  = require("../middleware/authMiddleware");
const serverController = require('../controllers/serverController'); // ← chemin correct

// router.post("/servers", authMiddleware, createServer);
router.post('/servers', authMiddleware, serverController.createServer);
router.get('/servers', authMiddleware, serverController.getServers);

module.exports = router;

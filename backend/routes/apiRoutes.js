const express = require("express");
const multer =require("multer");
const router = express.Router();
const upload = multer({ dest: "uploads/" });

// const { createServer } = require("../controllers/serverController.js");
const authMiddleware  = require("../middleware/authMiddleware");
const serverController = require('../controllers/serverController'); // ← chemin correct
const clientController = require('../controllers/clientController');

// router.post("/servers", authMiddleware, createServer);
router.post('/servers', authMiddleware, serverController.createServer);
router.get('/servers', authMiddleware, serverController.getServers);
router.delete('/servers/:id', authMiddleware, serverController.deleteServer);
router.put('/servers/:id', authMiddleware, serverController.updateServer);

router.get('/servers/updates/latest', authMiddleware, serverController.getUpdates);
router.post('/servers/updates', authMiddleware, serverController.createUpdate);
router.get('/servers/upgrades/latest', authMiddleware, serverController.getUpgrades);
router.post('/servers/upgrades', authMiddleware, serverController.createUpgrade);
router.get('/servers/licences/latest', authMiddleware, serverController.getLicences);

router.post('/upload/unmanaged', authMiddleware, upload.single("file"), clientController.uploadClient);

module.exports = router;

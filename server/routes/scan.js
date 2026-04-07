const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Scan = require('../models/Scan');
const { detectDisease } = require('../utils/plantApi');
const { getTreatments } = require('../utils/treatments');

const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `crop-${Date.now()}${ext}`);
    },
});

const fileFilter = (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPEG, PNG, and WebP image files are allowed'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// POST /api/scan – Upload image and detect disease
router.post('/scan', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No image file provided' });
        }

        const imagePath = req.file.path;
        const imageName = req.file.filename;

        // Detect disease via API (or mock)
        const detection = await detectDisease(imagePath, null);

        // Get treatment suggestions
        const treatments = getTreatments(detection.diseaseName);

        // Save to MongoDB
        const scan = new Scan({
            imageName,
            diseaseName: detection.diseaseName,
            confidence: detection.confidence,
            isHealthy: detection.isHealthy,
            treatments,
        });
        await scan.save();

        res.status(200).json({
            success: true,
            isMock: detection.isMock || false,
            data: {
                id: scan._id,
                imageName: scan.imageName,
                diseaseName: scan.diseaseName,
                confidence: scan.confidence,
                isHealthy: scan.isHealthy,
                treatments: scan.treatments,
                createdAt: scan.createdAt,
            },
        });
    } catch (err) {
        console.error('[ScanRoute] Error:', err.message);
        res.status(500).json({ success: false, message: err.message || 'Server error' });
    }
});

// GET /api/scans – Fetch scan history
router.get('/scans', async (req, res) => {
    try {
        const scans = await Scan.find().sort({ createdAt: -1 }).limit(50);
        res.status(200).json({ success: true, data: scans });
    } catch (err) {
        console.error('[ScansRoute] Error:', err.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// DELETE /api/scans/:id – Delete a scan
router.delete('/scans/:id', async (req, res) => {
    try {
        await Scan.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: 'Scan deleted' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;

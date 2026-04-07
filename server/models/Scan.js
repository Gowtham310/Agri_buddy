const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema(
    {
        imageName: { type: String, required: true },
        diseaseName: { type: String, required: true },
        confidence: { type: Number, default: 0 },
        isHealthy: { type: Boolean, default: false },
        treatments: {
            organic: [{ type: String }],
            chemical: [{ type: String }],
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Scan', scanSchema);

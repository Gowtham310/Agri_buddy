const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

/**
 * Call Plant.id API for disease detection
 * Falls back to realistic mock if API key is not configured
 */
async function detectDisease(imagePath, imageBuffer) {
    const apiKey = process.env.PLANT_API_KEY;

    if (!apiKey || apiKey === 'your_plant_id_api_key_here') {
        console.log('[PlantAPI] No API key set – using demo mock response');
        return getMockResponse();
    }

    try {
        const formData = new FormData();
        if (imageBuffer) {
            formData.append('images', imageBuffer, { filename: 'crop.jpg', contentType: 'image/jpeg' });
        } else if (imagePath) {
            formData.append('images', fs.createReadStream(imagePath));
        }
        formData.append('disease_details', 'cause,treatment,classification,common_names');

        const response = await axios.post(
            'https://plant.id/api/v3/health_assessment',
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                    'Api-Key': apiKey,
                },
                timeout: 20000,
            }
        );

        const data = response.data;
        const isHealthy = data.result?.is_healthy?.binary ?? true;

        if (isHealthy) {
            return {
                diseaseName: 'Healthy Plant',
                confidence: Math.round((data.result?.is_healthy?.probability || 0.95) * 100),
                isHealthy: true,
            };
        }

        const topDisease = data.result?.disease?.suggestions?.[0];
        if (!topDisease) {
            return getMockResponse();
        }

        return {
            diseaseName: topDisease.name || 'Unknown Disease',
            confidence: Math.round((topDisease.probability || 0.6) * 100),
            isHealthy: false,
        };
    } catch (err) {
        console.error('[PlantAPI] API call failed:', err.message);
        // Fallback to mock on error
        return getMockResponse();
    }
}

/**
 * Realistic mock responses simulating common crop diseases
 */
function getMockResponse() {
    const mockDiseases = [
        { diseaseName: 'Late Blight (Phytophthora infestans)', confidence: 87, isHealthy: false },
        { diseaseName: 'Early Blight (Alternaria solani)', confidence: 79, isHealthy: false },
        { diseaseName: 'Powdery Mildew', confidence: 91, isHealthy: false },
        { diseaseName: 'Leaf Rust (Puccinia triticina)', confidence: 82, isHealthy: false },
        { diseaseName: 'Bacterial Leaf Spot (Xanthomonas)', confidence: 74, isHealthy: false },
        { diseaseName: 'Fusarium Wilt', confidence: 68, isHealthy: false },
        { diseaseName: 'Septoria Leaf Spot', confidence: 85, isHealthy: false },
        { diseaseName: 'Healthy Plant', confidence: 96, isHealthy: true },
    ];

    const random = mockDiseases[Math.floor(Math.random() * mockDiseases.length)];
    return { ...random, isMock: true };
}

module.exports = { detectDisease };

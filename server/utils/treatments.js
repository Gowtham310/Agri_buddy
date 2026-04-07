/**
 * Treatment suggestions database
 * Maps disease names (lowercase, partial match) to organic and chemical treatments
 */
const treatmentDatabase = [
    {
        keywords: ['late blight', 'phytophthora'],
        disease: 'Late Blight',
        treatments: {
            organic: [
                'Remove and destroy infected plant parts immediately',
                'Apply copper-based fungicide spray (Bordeaux mixture)',
                'Improve air circulation by proper plant spacing',
                'Avoid overhead irrigation; use drip irrigation',
                'Use resistant potato/tomato varieties next season',
            ],
            chemical: [
                'Apply Mancozeb 75% WP @ 2.5g/L water',
                'Use Metalaxyl + Mancozeb (Ridomil Gold) @ 2g/L',
                'Spray Chlorothalonil 75% WP @ 2g/L every 7 days',
                'Apply Cymoxanil 8% + Mancozeb 64% WP @ 3g/L',
            ],
        },
    },
    {
        keywords: ['early blight', 'alternaria'],
        disease: 'Early Blight',
        treatments: {
            organic: [
                'Remove infected leaves and destroy them',
                'Apply neem oil spray (5ml/L water) every 7-10 days',
                'Use compost tea as foliar spray',
                'Mulch around plants to prevent soil splash',
                'Ensure proper plant nutrition with balanced fertilizer',
            ],
            chemical: [
                'Apply Mancozeb 75% WP @ 2g/L water',
                'Use Azoxystrobin 23% SC @ 1ml/L water',
                'Spray Difenoconazole 25% EC @ 0.5ml/L water',
                'Apply Chlorothalonil 75% WP @ 2g/L if severe',
            ],
        },
    },
    {
        keywords: ['powdery mildew'],
        disease: 'Powdery Mildew',
        treatments: {
            organic: [
                'Spray diluted milk solution (1:9 milk to water ratio)',
                'Apply baking soda spray (1 tsp per liter water)',
                'Use neem oil 0.5% solution as preventive spray',
                'Improve air circulation; avoid overcrowding',
                'Remove severely infected leaves and dispose safely',
            ],
            chemical: [
                'Apply Sulfur 80% WP @ 2g/L water',
                'Use Triadimefon 25% WP @ 1g/L water',
                'Spray Hexaconazole 5% EC @ 2ml/L water',
                'Apply Propiconazole 25% EC @ 1ml/L water',
            ],
        },
    },
    {
        keywords: ['rust', 'puccinia'],
        disease: 'Rust Disease',
        treatments: {
            organic: [
                'Remove and burn infected plant material',
                'Apply garlic extract spray as natural fungicide',
                'Use copper sulfate solution (5g/L) early in season',
                'Maintain proper plant spacing for air circulation',
                'Plant rust-resistant varieties next season',
            ],
            chemical: [
                'Apply Propiconazole 25% EC @ 1ml/L water',
                'Spray Tebuconazole 25.9% EC @ 1ml/L water',
                'Use Mancozeb 75% WP @ 2.5g/L water',
                'Apply Myclobutanil 10% WP @ 1g/L water',
            ],
        },
    },
    {
        keywords: ['leaf spot', 'cercospora', 'septoria'],
        disease: 'Leaf Spot',
        treatments: {
            organic: [
                'Remove and destroy infected leaves immediately',
                'Apply neem oil 0.5% solution every 7-14 days',
                'Use copper-based fungicide (Bordeaux mixture)',
                'Avoid working with plants when wet',
                'Provide balanced nutrition; avoid excess nitrogen',
            ],
            chemical: [
                'Apply Carbendazim 50% WP @ 1g/L water',
                'Use Mancozeb 75% WP @ 2g/L water',
                'Spray Chlorothalonil 75% WP @ 2g/L water',
                'Apply Difenoconazole 25% EC @ 0.5ml/L water',
            ],
        },
    },
    {
        keywords: ['bacterial', 'xanthomonas', 'pseudomonas'],
        disease: 'Bacterial Disease',
        treatments: {
            organic: [
                'Remove and destroy infected plant material',
                'Apply copper hydroxide-based bactericide',
                'Avoid overhead irrigation and leaf wetness',
                'Disinfect tools with 10% bleach solution',
                'Use pathogen-free certified seeds',
            ],
            chemical: [
                'Spray Copper oxychloride 50% WP @ 3g/L water',
                'Apply Streptomycin sulfate 90% SP @ 0.5g/L',
                'Use Kasugamycin 3% SL @ 2ml/L water',
                'Apply Bactericide + Fungicide combination sprays',
            ],
        },
    },
    {
        keywords: ['wilt', 'fusarium', 'verticillium'],
        disease: 'Wilt Disease',
        treatments: {
            organic: [
                'Remove and destroy wilted plants immediately',
                'Solarize soil during summer for 4-6 weeks',
                'Apply Trichoderma-based biofungicide to soil',
                'Practice crop rotation (avoid same family for 3+ yrs)',
                'Use resistant rootstock or varieties',
            ],
            chemical: [
                'Drench soil with Carbendazim 50% WP @ 2g/L water',
                'Apply Thiophanate methyl 70% WP @ 1.5g/L',
                'Use Metalaxyl 35% WS @ 6g/kg seed (seed treatment)',
                'Soil application of Fludioxonil 2.5% FS',
            ],
        },
    },
    {
        keywords: ['mosaic', 'virus', 'viral'],
        disease: 'Viral Disease (Mosaic)',
        treatments: {
            organic: [
                'Remove and destroy virus-infected plants',
                'Control aphids/whiteflies with neem oil spray',
                'Use reflective mulch to deter insect vectors',
                'Plant virus-resistant or tolerant varieties',
                'Disinfect hands and tools frequently',
            ],
            chemical: [
                'Control vectors with Imidacloprid 70% WG @ 0.3g/L',
                'Spray mineral oil (1.5%) to reduce virus spread',
                'Apply Thiamethoxam 25% WG @ 0.3g/L for vector control',
                'No direct chemical cure; focus on vector management',
            ],
        },
    },
    {
        keywords: ['healthy', 'no disease'],
        disease: 'Healthy Plant',
        treatments: {
            organic: [
                'Continue regular watering and balanced fertilization',
                'Apply compost or organic matter to enrich soil',
                'Practice integrated pest management (IPM)',
                'Monitor regularly for early signs of disease',
                'Encourage beneficial insects in your field',
            ],
            chemical: [
                'No chemical treatment needed for healthy plants',
                'Preventive spray of micronutrient foliar feeding',
                'Maintain soil pH with lime if needed',
                'Use preventive biofungicide for disease-prone seasons',
            ],
        },
    },
];

/**
 * Get treatments for a given disease name
 * @param {string} diseaseName
 * @returns {{ organic: string[], chemical: string[] }}
 */
function getTreatments(diseaseName) {
    const lower = diseaseName.toLowerCase();

    for (const entry of treatmentDatabase) {
        if (entry.keywords.some((kw) => lower.includes(kw))) {
            return entry.treatments;
        }
    }

    // Default generic treatments
    return {
        organic: [
            'Remove and isolate infected plants',
            'Apply neem oil spray (5ml/L) every 7 days',
            'Improve drainage and reduce humidity',
            'Use compost to improve soil health',
            'Consult local agricultural extension officer',
        ],
        chemical: [
            'Apply broad-spectrum fungicide as per label directions',
            'Rotate chemical classes to prevent resistance',
            'Follow local agricultural department recommendations',
            'Consult a certified agronomist for specific advice',
        ],
    };
}

module.exports = { getTreatments };

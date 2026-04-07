import axios from 'axios';

const API_BASE = '/api';

/**
 * Send image to backend for disease detection
 * @param {FormData} formData  – must contain 'image' file field
 */
export async function scanCrop(formData) {
    const response = await axios.post(`${API_BASE}/scan`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 30000,
    });
    return response.data;
}

/**
 * Fetch scan history
 */
export async function getScanHistory() {
    const response = await axios.get(`${API_BASE}/scans`);
    return response.data;
}

/**
 * Delete a scan by ID
 */
export async function deleteScan(id) {
    const response = await axios.delete(`${API_BASE}/scans/${id}`);
    return response.data;
}

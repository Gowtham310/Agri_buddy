import { useState, useRef, useCallback } from 'react';
import ResultCard from '../components/ResultCard';
import TreatmentCard from '../components/TreatmentCard';
import Loader from '../components/Loader';
import { scanCrop } from '../services/api';
import './UploadPage.css';

export default function UploadPage() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleFile = useCallback((file) => {
        if (!file) return;
        const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.type)) {
            setError('Please upload a JPEG, PNG, or WebP image.');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setError('Image must be under 10MB.');
            return;
        }
        setImage(file);
        setPreview(URL.createObjectURL(file));
        setResult(null);
        setError(null);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        handleFile(file);
    }, [handleFile]);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleInputChange = (e) => {
        handleFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const formData = new FormData();
            formData.append('image', image);
            const response = await scanCrop(formData);
            if (response.success) {
                setResult(response.data);
                setResult({ ...response.data, isMock: response.isMock });
            } else {
                setError(response.message || 'Detection failed. Please try again.');
            }
        } catch (err) {
            const msg = err?.response?.data?.message || err.message || 'Server error. Is the backend running?';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setImage(null);
        setPreview(null);
        setResult(null);
        setError(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="upload-page page">
            {loading && <Loader />}

            <div className="bg-animated">
                <div className="bg-orb"></div>
                <div className="bg-orb"></div>
                <div className="bg-orb"></div>
            </div>

            <div className="container">
                {/* Page Header */}
                <div className="page-header fade-in">
                    <div className="section-tag">🔬 Disease Scanner</div>
                    <h1 className="page-title">Scan Your Crop</h1>
                    <p className="page-desc">
                        Upload a clear photo of your crop leaf or plant to detect diseases instantly.
                    </p>
                </div>

                <div className="scan-layout">
                    {/* Upload Form */}
                    <div className="upload-panel fade-in-1">
                        <div className="card upload-card">
                            <form onSubmit={handleSubmit}>
                                {/* Drop Zone */}
                                <div
                                    className={`drop-zone ${isDragging ? 'dragging' : ''} ${preview ? 'has-preview' : ''}`}
                                    onDrop={handleDrop}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    {preview ? (
                                        <div className="preview-wrapper">
                                            <img src={preview} alt="Crop preview" className="preview-img" />
                                            <div className="preview-overlay">
                                                <span>Click to change image</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="drop-placeholder">
                                            <div className="drop-icon">📷</div>
                                            <p className="drop-title">Drop your crop photo here</p>
                                            <p className="drop-sub">or click to browse files</p>
                                            <p className="drop-hint">Supports JPG, PNG, WebP • Max 10MB</p>
                                        </div>
                                    )}
                                </div>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/jpg,image/png,image/webp"
                                    onChange={handleInputChange}
                                    className="file-input-hidden"
                                    id="crop-image-input"
                                />

                                {/* Error */}
                                {error && (
                                    <div className="alert alert-error">
                                        <span>❌</span>
                                        <span>{error}</span>
                                    </div>
                                )}

                                {/* Buttons */}
                                <div className="upload-actions">
                                    <button
                                        type="submit"
                                        className="btn btn-primary upload-btn"
                                        disabled={!image || loading}
                                        id="scan-submit-btn"
                                    >
                                        <span>🔬</span>
                                        {loading ? 'Analyzing...' : 'Detect Disease'}
                                    </button>
                                    {(image || result) && (
                                        <button
                                            type="button"
                                            className="btn btn-outline"
                                            onClick={handleReset}
                                            id="scan-reset-btn"
                                        >
                                            🔄 Reset
                                        </button>
                                    )}
                                </div>
                            </form>

                            {/* Tips */}
                            <div className="upload-tips">
                                <h4 className="tips-title">📌 Tips for best results</h4>
                                <ul className="tips-list">
                                    <li>Use a clear, well-lit photo of the affected leaf</li>
                                    <li>Focus on the diseased part of the plant</li>
                                    <li>Avoid blurry or dark images</li>
                                    <li>Single leaf works better than whole plant</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Results Panel */}
                    {result && (
                        <div className="results-panel fade-in">
                            <ResultCard result={result} imagePreview={preview} />
                            <TreatmentCard treatments={result.treatments} />
                            <div className="result-meta card fade-in-2">
                                <p>🕒 Scanned just now • Saved to <strong>History</strong></p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

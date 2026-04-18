import React, { useState } from 'react';
import apiClient from '../services/apiClient';

const Chat = ({ onVerdict, onLoading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setError('');
    onLoading(true);

    try {
      const response = await apiClient.analyzeLink(url);
      onVerdict(response);
    } catch (err) {
      setError(err.message || 'Analysis failed');
      onLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <form onSubmit={handleSubmit} className="chat-form">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste suspicious link here..."
          className="url-input"
          required
        />
        <button type="submit" className="analyze-btn">Analyze Link</button>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default Chat;
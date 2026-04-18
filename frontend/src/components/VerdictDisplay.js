import React from 'react';

const VerdictDisplay = ({ verdict }) => {
  const getVerdictColor = (classification) => {
    switch (classification) {
      case 'Safe': return 'green';
      case 'Suspicious': return 'yellow';
      case 'High Risk': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="verdict-container">
      <div className={`verdict-header verdict-${getVerdictColor(verdict.verdict.classification)}`}>
        <h2>{verdict.verdict.classification}</h2>
        {verdict.verdict.confidenceScore && (
          <span>Confidence: {verdict.verdict.confidenceScore}%</span>
        )}
      </div>
      <ul className="explanation-bullets">
        {verdict.verdict.explanationBullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
      {verdict.domainInfo && (
        <div className="domain-info">
          <h3>Domain Analysis</h3>
          <p><strong>Domain:</strong> {verdict.domainInfo.domain}</p>
          {verdict.domainInfo.ageDays && (
            <p><strong>Age:</strong> {Math.floor(verdict.domainInfo.ageDays / 365)} years ({verdict.domainInfo.ageDays} days)</p>
          )}
          {verdict.domainInfo.isImpersonation && (
            <p><strong>Warning:</strong> May impersonate {verdict.domainInfo.impersonatedBrand}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default VerdictDisplay;
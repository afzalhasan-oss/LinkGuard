class Verdict {
  constructor(classification, explanationBullets, confidenceScore = null) {
    this.classification = classification; // 'Safe', 'Suspicious', 'High Risk'
    this.explanationBullets = explanationBullets; // Array of strings
    this.confidenceScore = confidenceScore; // 0-100
  }

  // Validation
  static validateClassification(classification) {
    return ['Safe', 'Suspicious', 'High Risk'].includes(classification);
  }

  static validateBullets(bullets) {
    return Array.isArray(bullets) &&
           bullets.length >= 3 &&
           bullets.length <= 6 &&
           bullets.every(bullet => typeof bullet === 'string' && bullet.length >= 10 && bullet.length <= 200);
  }

  isValid() {
    return Verdict.validateClassification(this.classification) &&
           Verdict.validateBullets(this.explanationBullets) &&
           (this.confidenceScore === null || (typeof this.confidenceScore === 'number' && this.confidenceScore >= 0 && this.confidenceScore <= 100));
  }
}

module.exports = Verdict;
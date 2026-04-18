const levenshtein = require('fast-levenshtein');

class BrandDetector {
  constructor() {
    this.knownBrands = [
      'paypal', 'amazon', 'google', 'facebook', 'apple', 'microsoft',
      'netflix', 'twitter', 'instagram', 'linkedin', 'ebay', 'walmart'
    ];
    this.similarityThreshold = 2; // Max edit distance for similarity
  }

  detectImpersonation(domain) {
    const domainName = domain.toLowerCase().replace(/^www\./, '');

    for (const brand of this.knownBrands) {
      // Exact match
      if (domainName === brand || domainName === `www.${brand}`) {
        return { isImpersonation: false, brand: null };
      }

      // Check for typosquatting (e.g., paypa1.com, amaz0n.com)
      const distance = levenshtein.get(domainName, brand);
      if (distance <= this.similarityThreshold) {
        return { isImpersonation: true, brand: brand.charAt(0).toUpperCase() + brand.slice(1) };
      }

      // Check for subdomain impersonation (e.g., paypal.secure-login.com)
      const parts = domainName.split('.');
      for (let i = 0; i < parts.length - 1; i++) {
        const subdomainDistance = levenshtein.get(parts[i], brand);
        if (subdomainDistance <= this.similarityThreshold) {
          return { isImpersonation: true, brand: brand.charAt(0).toUpperCase() + brand.slice(1) };
        }
      }
    }

    return { isImpersonation: false, brand: null };
  }

  addKnownBrand(brand) {
    this.knownBrands.push(brand.toLowerCase());
  }
}

module.exports = BrandDetector;
const axios = require('axios');

class DomainChecker {
  constructor() {
    this.whoisApiKey = process.env.WHOIS_API_KEY;
    this.baseUrl = 'https://www.whoisxmlapi.com/whoisserver/WhoisService';
  }

  async getDomainAge(domain) {
    try {
      // For demo purposes, return mock data if no API key
      if (!this.whoisApiKey) {
        console.warn('WHOIS_API_KEY not set, returning mock domain age');
        return Math.floor(Math.random() * 3650); // Random age up to 10 years
      }

      const response = await axios.get(this.baseUrl, {
        params: {
          apiKey: this.whoisApiKey,
          domainName: domain,
          outputFormat: 'JSON'
        }
      });

      const createdDate = new Date(response.data.WhoisRecord.createdDate);
      const now = new Date();
      const ageMs = now - createdDate;
      return Math.floor(ageMs / (1000 * 60 * 60 * 24)); // Convert to days
    } catch (error) {
      console.error('Error checking domain age:', error.message);
      return null; // Unable to determine
    }
  }

  async checkDomainReputation(domain) {
    // Placeholder for reputation checking
    // Could integrate with Google Safe Browsing or similar
    // For now, return mock score
    return Math.floor(Math.random() * 100);
  }
}

module.exports = DomainChecker;
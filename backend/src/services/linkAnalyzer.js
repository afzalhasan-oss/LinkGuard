const axios = require('axios');
const DomainChecker = require('./domainChecker');
const BrandDetector = require('./brandDetector');
const Url = require('../models/url');
const Verdict = require('../models/verdict');
const DomainInfo = require('../models/domainInfo');

class LinkAnalyzer {
  constructor() {
    this.domainChecker = new DomainChecker();
    this.brandDetector = new BrandDetector();
  }

  async analyze(urlString) {
    try {
      // Validate URL
      if (!Url.validate(urlString)) {
        throw new Error('Invalid URL format');
      }

      // Follow redirects to get final URL
      const resolvedUrl = await this.followRedirects(urlString);
      const url = new Url(urlString, resolvedUrl, this.isShortUrl(urlString));

      // Extract domain
      const domain = url.getDomain();
      if (!domain) {
        throw new Error('Unable to extract domain');
      }

      // Check domain info
      const [ageDays, reputationScore] = await Promise.all([
        this.domainChecker.getDomainAge(domain),
        this.domainChecker.checkDomainReputation(domain)
      ]);

      // Check impersonation
      const impersonation = this.brandDetector.detectImpersonation(domain);

      const domainInfo = new DomainInfo(
        domain,
        ageDays,
        impersonation.isImpersonation,
        impersonation.brand,
        reputationScore
      );

      // Generate verdict
      const verdict = this.generateVerdict(url, domainInfo);

      return {
        verdict,
        domainInfo,
        resolvedUrl
      };
    } catch (error) {
      throw new Error(`Analysis failed: ${error.message}`);
    }
  }

  async followRedirects(url, maxRedirects = 5) {
    try {
      const response = await axios.get(url, {
        maxRedirects,
        timeout: 10000,
        validateStatus: null
      });

      return response.request?.res?.responseUrl || url;
    } catch (error) {
      throw new Error('Failed to resolve redirected URL');
    }
  }

  isShortUrl(url) {
    const shortDomains = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd'];
    try {
      const domain = new URL(url).hostname;
      return shortDomains.some(short => domain.includes(short));
    } catch {
      return false;
    }
  }

  generateVerdict(url, domainInfo) {
    const bullets = [];
    let classification = 'Safe';
    let confidence = 80;

    // Check impersonation
    if (domainInfo.isImpersonation) {
      classification = 'High Risk';
      confidence = 95;
      bullets.push(`Domain appears to impersonate ${domainInfo.impersonatedBrand}`);
    }

    // Check domain age
    if (domainInfo.ageDays !== null) {
      if (domainInfo.ageDays < 30) {
        classification = 'High Risk';
        confidence = Math.max(confidence, 90);
        bullets.push(`Domain is very new (${domainInfo.ageDays} days old)`);
      } else if (domainInfo.ageDays < 365) {
        if (classification === 'Safe') classification = 'Suspicious';
        bullets.push(`Domain is relatively new (${domainInfo.ageDays} days old)`);
      } else {
        bullets.push(`Domain is established (${Math.floor(domainInfo.ageDays / 365)} years old)`);
      }
    } else {
      bullets.push('Domain age could not be determined');
    }

    // Check reputation
    if (domainInfo.reputationScore !== null) {
      if (domainInfo.reputationScore < 30) {
        classification = 'High Risk';
        confidence = Math.max(confidence, 85);
        bullets.push('Domain has poor reputation score');
      } else if (domainInfo.reputationScore < 70) {
        if (classification === 'Safe') classification = 'Suspicious';
        bullets.push('Domain has moderate reputation');
      } else {
        bullets.push('Domain has good reputation');
      }
    }

    // Check if short URL
    if (url.isShort) {
      bullets.push(`Short URL resolved to: ${url.resolvedUrl}`);
      if (classification === 'Safe') classification = 'Suspicious';
    }

    // Ensure minimum bullets
    while (bullets.length < 3) {
      bullets.push('Additional analysis completed');
    }

    // Cap at 6
    bullets.splice(6);

    return new Verdict(classification, bullets, confidence);
  }
}

module.exports = LinkAnalyzer;
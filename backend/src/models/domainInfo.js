class DomainInfo {
  constructor(domain, ageDays = null, isImpersonation = false, impersonatedBrand = null, reputationScore = null) {
    this.domain = domain;
    this.ageDays = ageDays; // Number of days since registration
    this.isImpersonation = isImpersonation;
    this.impersonatedBrand = impersonatedBrand; // e.g., 'PayPal'
    this.reputationScore = reputationScore; // 0-100
  }

  // Validation
  static validateDomain(domain) {
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return domainRegex.test(domain) && domain.length <= 253;
  }

  isValid() {
    return DomainInfo.validateDomain(this.domain) &&
           (this.ageDays === null || (typeof this.ageDays === 'number' && this.ageDays >= 0)) &&
           typeof this.isImpersonation === 'boolean' &&
           (this.impersonatedBrand === null || (this.isImpersonation && typeof this.impersonatedBrand === 'string')) &&
           (this.reputationScore === null || (typeof this.reputationScore === 'number' && this.reputationScore >= 0 && this.reputationScore <= 100));
  }
}

module.exports = DomainInfo;
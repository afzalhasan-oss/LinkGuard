class Url {
  constructor(originalUrl, resolvedUrl = null, isShort = false) {
    this.originalUrl = originalUrl;
    this.resolvedUrl = resolvedUrl;
    this.isShort = isShort;
    this.submittedAt = new Date();
  }

  // Validation
  static validate(url) {
    try {
      new URL(url);
      return url.length <= 2048;
    } catch {
      return false;
    }
  }

  // Extract domain
  getDomain() {
    try {
      return new URL(this.resolvedUrl || this.originalUrl).hostname;
    } catch {
      return null;
    }
  }
}

module.exports = Url;
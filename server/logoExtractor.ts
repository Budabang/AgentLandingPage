import { URL } from 'url';

/**
 * Logo Extraction Service
 * Tries multiple methods to extract company logos from website URLs
 */

interface LogoResult {
  logoUrl: string | null;
  source: 'favicon' | 'google' | 'fallback';
}

export class LogoExtractor {
  /**
   * Extract logo URL from company website
   * Uses multiple fallback strategies for best coverage
   */
  static async extractLogo(websiteUrl: string): Promise<LogoResult> {
    if (!websiteUrl) {
      return { logoUrl: null, source: 'fallback' };
    }

    // Normalize URL
    const cleanUrl = this.normalizeUrl(websiteUrl);
    if (!cleanUrl) {
      return { logoUrl: null, source: 'fallback' };
    }

    // Try Google Favicon API first (free and reliable)
    const googleFavicon = this.getGoogleFavicon(cleanUrl);
    if (googleFavicon) {
      return { logoUrl: googleFavicon, source: 'google' };
    }

    // Fallback to standard favicon
    const standardFavicon = this.getStandardFavicon(cleanUrl);
    return { logoUrl: standardFavicon, source: 'favicon' };
  }

  /**
   * Normalize website URL to domain format
   */
  private static normalizeUrl(input: string): string | null {
    try {
      // Add protocol if missing
      let urlString = input.trim();
      if (!/^https?:\/\//i.test(urlString)) {
        urlString = 'https://' + urlString;
      }

      const url = new URL(urlString);
      return url.hostname;
    } catch (error) {
      console.error('Invalid URL provided:', input);
      return null;
    }
  }

  /**
   * Get logo using Google's Favicon API
   * Free service, good quality icons
   */
  private static getGoogleFavicon(domain: string): string {
    // Google's favicon service with 128px size for better quality
    return `https://www.google.com/s2/favicons?sz=128&domain=${domain}`;
  }

  /**
   * Get standard favicon from domain
   */
  private static getStandardFavicon(domain: string): string {
    return `https://${domain}/favicon.ico`;
  }

  /**
   * Validate if a logo URL is accessible
   * Can be used to verify extracted logos
   */
  static async validateLogoUrl(logoUrl: string): Promise<boolean> {
    try {
      const response = await fetch(logoUrl, { 
        method: 'HEAD',
        signal: AbortSignal.timeout(5000) // 5 second timeout
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}
import { URL } from 'url';

/**
 * Logo Extraction Service
 * Tries multiple methods to extract company logos from website URLs
 */

interface LogoResult {
  logoUrl: string | null;
  source: 'wikipedia' | 'favicon' | 'google' | 'fallback';
}

export class LogoExtractor {
  /**
   * Extract logo URL from company website
   * Uses multiple fallback strategies for best coverage
   * Priority: Wikipedia > Google Favicon > Standard Favicon
   */
  static async extractLogo(websiteUrl: string, companyName?: string): Promise<LogoResult> {
    if (!websiteUrl) {
      return { logoUrl: null, source: 'fallback' };
    }

    // Normalize URL
    const cleanUrl = this.normalizeUrl(websiteUrl);
    if (!cleanUrl) {
      return { logoUrl: null, source: 'fallback' };
    }

    // Try Wikipedia first if company name is provided
    if (companyName) {
      const wikipediaLogo = await this.getWikipediaLogo(companyName);
      if (wikipediaLogo) {
        return { logoUrl: wikipediaLogo, source: 'wikipedia' };
      }
    }

    // Try Google Favicon API as fallback
    const googleFavicon = this.getGoogleFavicon(cleanUrl);
    if (googleFavicon) {
      return { logoUrl: googleFavicon, source: 'google' };
    }

    // Final fallback to standard favicon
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
   * Search for company logo on Wikipedia
   * Returns high-quality SVG logos when available
   */
  private static async getWikipediaLogo(companyName: string): Promise<string | null> {
    try {
      // Clean company name for search
      const searchTerm = companyName
        .replace(/\b(GmbH|AG|Inc|LLC|Ltd|Corporation|Corp|Company|Co\.)\b/gi, '')
        .trim();
      
      // Search Wikipedia API for the company page
      const searchUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchTerm)}`;
      const searchResponse = await fetch(searchUrl, {
        headers: {
          'User-Agent': 'LogoExtractor/1.0 (https://simpleshow.com)'
        },
        signal: AbortSignal.timeout(5000)
      });
      
      if (!searchResponse.ok) {
        // Try with German Wikipedia if English fails
        const deSearchUrl = `https://de.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(searchTerm)}`;
        const deSearchResponse = await fetch(deSearchUrl, {
          headers: {
            'User-Agent': 'LogoExtractor/1.0 (https://simpleshow.com)'
          },
          signal: AbortSignal.timeout(5000)
        });
        
        if (!deSearchResponse.ok) {
          return null;
        }
        
        const deData = await deSearchResponse.json();
        if (deData.originalimage?.source) {
          // Check if it's a logo-like image
          const imageUrl = deData.originalimage.source;
          if (this.isLikelyLogo(imageUrl)) {
            return imageUrl;
          }
        }
        return null;
      }
      
      const data = await searchResponse.json();
      
      // Check if the page has an image that could be a logo
      if (data.originalimage?.source) {
        const imageUrl = data.originalimage.source;
        if (this.isLikelyLogo(imageUrl)) {
          return imageUrl;
        }
      }
      
      return null;
    } catch (error) {
      console.error('Wikipedia logo search failed:', error);
      return null;
    }
  }

  /**
   * Check if an image URL is likely to be a company logo
   */
  private static isLikelyLogo(imageUrl: string): boolean {
    const url = imageUrl.toLowerCase();
    
    // Check for logo indicators in filename/path
    const logoIndicators = [
      'logo', 'brand', 'symbol', 'icon', 'mark', 'emblem'
    ];
    
    const hasLogoIndicator = logoIndicators.some(indicator => 
      url.includes(indicator)
    );
    
    // Prefer SVG format for logos
    const isSvg = url.includes('.svg');
    
    // Check reasonable dimensions (logos are usually smaller than photos)
    const hasReasonableSize = !url.includes('px-') || 
      (url.match(/\d+px/) && parseInt(url.match(/\d+/)?.[0] || '0') < 2000);
    
    return Boolean(hasLogoIndicator || isSvg || hasReasonableSize);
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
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
      console.log(`Starting Wikipedia logo search for: ${companyName}`);
      try {
        const wikipediaLogo = await this.getWikipediaLogo(companyName);
        if (wikipediaLogo) {
          console.log(`Wikipedia logo found: ${wikipediaLogo}`);
          return { logoUrl: wikipediaLogo, source: 'wikipedia' };
        } else {
          console.log(`No Wikipedia logo found for: ${companyName}`);
        }
      } catch (error) {
        console.error(`Wikipedia search error for ${companyName}:`, error);
      }
    } else {
      console.log('No company name provided for Wikipedia search');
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
   * Search for company logo on Wikipedia using proper search API
   * Returns high-quality SVG logos when available
   */
  private static async getWikipediaLogo(companyName: string): Promise<string | null> {
    try {
      // Search terms to try (prioritize most specific)
      const searchTerms = [
        `${companyName} company`,
        `${companyName} corporation`,
        `${companyName} Inc`,
        `${companyName} GmbH`,
        companyName
      ];

      for (const searchTerm of searchTerms) {
        console.log(`Searching Wikipedia for: ${searchTerm}`);
        
        // Try English Wikipedia first
        const logoUrl = await this.searchWikipediaWithAPI(searchTerm, 'en');
        if (logoUrl) {
          console.log(`Found Wikipedia logo for ${companyName}: ${logoUrl}`);
          return logoUrl;
        }
        
        // Try German Wikipedia as fallback
        const deLogo = await this.searchWikipediaWithAPI(searchTerm, 'de');
        if (deLogo) {
          console.log(`Found German Wikipedia logo for ${companyName}: ${deLogo}`);
          return deLogo;
        }
      }
      
      console.log(`No Wikipedia logo found for ${companyName}`);
      return null;
    } catch (error) {
      console.error('Wikipedia logo search failed:', error);
      return null;
    }
  }

  /**
   * Search Wikipedia using proper search API then get page summary
   */
  private static async searchWikipediaWithAPI(searchTerm: string, lang: string): Promise<string | null> {
    try {
      // Step 1: Use Wikipedia search API to find the correct page title
      const searchApiUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&srlimit=3`;
      
      const searchResponse = await fetch(searchApiUrl, {
        headers: {
          'User-Agent': 'LogoExtractor/1.0 (https://simpleshow.com)'
        },
        signal: AbortSignal.timeout(2000)
      });
      
      if (!searchResponse.ok) {
        return null;
      }
      
      const searchData = await searchResponse.json();
      const searchResults = searchData.query?.search || [];
      
      // Try each search result
      for (const result of searchResults) {
        const pageTitle = result.title;
        console.log(`Checking Wikipedia page: ${pageTitle}`);
        
        // Step 2: Get page summary for the found page
        const summaryUrl = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(pageTitle)}`;
        
        const summaryResponse = await fetch(summaryUrl, {
          headers: {
            'User-Agent': 'LogoExtractor/1.0 (https://simpleshow.com)'
          },
          signal: AbortSignal.timeout(2000)
        });
        
        if (!summaryResponse.ok) {
          continue;
        }
        
        const summaryData = await summaryResponse.json();
        
        // Skip disambiguation pages
        if (summaryData.type === 'disambiguation') {
          continue;
        }
        
        // Check original image first (usually higher quality)
        if (summaryData.originalimage?.source) {
          const imageUrl = summaryData.originalimage.source;
          if (this.isLikelyLogo(imageUrl)) {
            console.log(`Found logo in originalimage: ${imageUrl}`);
            return imageUrl;
          }
        }
        
        // Check thumbnail as fallback
        if (summaryData.thumbnail?.source) {
          const imageUrl = summaryData.thumbnail.source;
          if (this.isLikelyLogo(imageUrl)) {
            console.log(`Found logo in thumbnail: ${imageUrl}`);
            return imageUrl;
          }
        }
      }
      
      return null;
    } catch (error) {
      console.error(`Wikipedia API search error for ${searchTerm}:`, error);
      return null;
    }
  }

  /**
   * Check if an image URL is likely to be a company logo
   */
  private static isLikelyLogo(imageUrl: string): boolean {
    const url = imageUrl.toLowerCase();
    
    // Strongly prefer SVG format for logos (Wikipedia has many company logos in SVG)
    const isSvg = url.includes('.svg');
    
    // Check for logo indicators in filename/path
    const logoIndicators = [
      'logo', 'brand', 'symbol', 'icon', 'mark', 'emblem', '_logo', '-logo', 'logotype'
    ];
    
    const hasLogoIndicator = logoIndicators.some(indicator => 
      url.includes(indicator)
    );
    
    // Exclude obvious non-logo images
    const excludeTerms = [
      'building', 'headquarters', 'office', 'factory', 'plant', 'store', 
      'founder', 'ceo', 'person', 'people', 'photo', 'portrait',
      'map', 'location', 'street', 'interior', 'exterior'
    ];
    
    const hasExcludeTerm = excludeTerms.some(term => url.includes(term));
    
    if (hasExcludeTerm) {
      return false;
    }
    
    // Company logos on Wikipedia are often SVG files or contain the word "logo"
    if (isSvg || hasLogoIndicator) {
      return true;
    }
    
    // For PNG/JPG, be more restrictive - only if it clearly indicates logo
    const isPngJpg = url.includes('.png') || url.includes('.jpg') || url.includes('.jpeg');
    if (isPngJpg && hasLogoIndicator) {
      return true;
    }
    
    return false;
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
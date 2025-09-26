import OpenAI from 'openai';

export class LogoGenerator {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  /**
   * Generate a professional logo using DALL-E 3
   * @param companyName - The name of the company
   * @param industry - Optional industry context for better styling
   * @param style - Optional style preference (e.g., 'modern', 'minimalist', 'corporate')
   * @returns Promise with the generated logo URL
   */
  async generateLogo(
    companyName: string, 
    industry?: string, 
    style: string = 'modern'
  ): Promise<{ logoUrl: string; prompt: string }> {
    try {
      // Construct a professional logo prompt
      const basePrompt = `A professional logo for "${companyName}"`;
      const styleKeywords = this.getStyleKeywords(style);
      const industryContext = industry ? `, ${industry} company` : '';
      
      const prompt = `${basePrompt}${industryContext}, ${styleKeywords}, clean vector design, simple geometric shapes, scalable, high contrast, professional branding, flat design, minimalist, corporate identity`;

      console.log(`Generating logo with prompt: ${prompt}`);

      const response = await this.client.images.generate({
        model: "dall-e-3",
        prompt: prompt,
        size: "1024x1024",
        quality: "hd",
        style: "natural", // Better for logos than "vivid"
        n: 1
      });

      const logoUrl = response.data?.[0]?.url;
      
      if (!logoUrl) {
        throw new Error('No logo URL returned from DALL-E 3');
      }

      console.log(`Logo generated successfully: ${logoUrl}`);
      
      return {
        logoUrl,
        prompt
      };

    } catch (error) {
      console.error('Logo generation failed:', error);
      const message = error instanceof Error ? error.message : 'Unknown error';
      throw new Error(`Failed to generate logo: ${message}`);
    }
  }

  /**
   * Generate multiple logo variations
   */
  async generateVariations(
    companyName: string, 
    count: number = 3,
    industry?: string
  ): Promise<Array<{ logoUrl: string; prompt: string; style: string }>> {
    const styles = ['modern', 'minimalist', 'corporate', 'tech', 'elegant'];
    const results = [];

    for (let i = 0; i < Math.min(count, styles.length); i++) {
      try {
        const style = styles[i];
        const result = await this.generateLogo(companyName, industry, style);
        results.push({
          ...result,
          style
        });
        
        // Add delay to respect rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error(`Failed to generate logo variation ${i + 1}:`, error);
        // Continue with other variations even if one fails
      }
    }

    return results;
  }

  /**
   * Get style-specific keywords for logo generation
   */
  private getStyleKeywords(style: string): string {
    const styleMap: Record<string, string> = {
      'modern': 'modern, sleek, contemporary, gradient colors, sans-serif typography',
      'minimalist': 'minimalist, clean lines, simple shapes, monochrome, negative space',
      'corporate': 'corporate, professional, business, blue and gray colors, serif typography, trust',
      'tech': 'technology, digital, futuristic, geometric patterns, blue and orange colors',
      'elegant': 'elegant, sophisticated, luxury, gold accents, serif fonts, premium',
      'startup': 'startup, innovative, dynamic, vibrant colors, bold typography',
      'creative': 'creative, artistic, colorful, hand-drawn elements, unique shapes',
      'industrial': 'industrial, strong, metallic colors, bold lines, engineering'
    };

    return styleMap[style] || styleMap['modern'];
  }

  /**
   * Generate industry-specific logo
   */
  async generateIndustryLogo(companyName: string, industry: string): Promise<{ logoUrl: string; prompt: string }> {
    const industryStyles: Record<string, string> = {
      'technology': 'tech',
      'consulting': 'corporate', 
      'finance': 'corporate',
      'healthcare': 'minimalist',
      'education': 'modern',
      'retail': 'modern',
      'manufacturing': 'industrial',
      'creative': 'creative',
      'startup': 'startup'
    };

    const style = industryStyles[industry.toLowerCase()] || 'modern';
    return this.generateLogo(companyName, industry, style);
  }
}
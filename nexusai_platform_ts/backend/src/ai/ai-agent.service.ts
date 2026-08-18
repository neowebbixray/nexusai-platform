import { Injectable } from '@nestjs/common';
import { AICacheService } from './cache.service';

@Injectable()
export class AIAgentService {
  constructor(private readonly cacheService: AICacheService) {}

  /**
   * Generate content using AI, with caching
   * @param templateId - ID of the template to use
   * @param inputVariables - Variables to pass to the template
   * @param modelVersion - Version of the AI model to use
   * @param generateFunction - Function that actually generates the content (e.g., calls OpenAI API)
   * @returns Generated content
   */
  async generate<T>(
    templateId: string,
    inputVariables: Record<string, any>,
    modelVersion: string,
    generateFunction: () => Promise<T>,
  ): Promise<T> {
    // Generate a cache key
    const cacheKey = this.cacheService.generateCacheKey(
      templateId,
      inputVariables,
      modelVersion,
    );

    // Try to get from cache
    const cached = await this.cacheService.get<T>(cacheKey);
    if (cached !== null) {
      console.log(`[AI Cache] Hit for key: ${cacheKey}`);
      return cached;
    }

    // If not in cache, generate
    console.log(`[AI Cache] Miss for key: ${cacheKey}, generating...`);
    const result = await generateFunction();

    // Store in cache
    await this.cacheService.set<T>(cacheKey, result);
    console.log(`[AI Cache] Stored for key: ${cacheKey}`);

    return result;
  }

  /**
   * Invalidate cache for a specific template and model version
   * @param templateId - ID of the template
   * @param modelVersion - Version of the AI model
   */
  async invalidateTemplate(
    templateId: string,
    modelVersion: string,
  ): Promise<void> {
    await this.cacheService.invalidateTemplate(templateId, modelVersion);
    console.log(`[AI Cache] Invalidated for template: ${templateId}, model: ${modelVersion}`);
  }

  /**
   * Get cache statistics
   */
  async getCacheStats() {
    return this.cacheService.stats();
  }
}
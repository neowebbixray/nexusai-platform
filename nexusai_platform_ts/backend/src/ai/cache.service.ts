import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class AICacheService {
  private readonly redis: Redis;
  private readonly defaultTTL = 3600; // 1 hour in seconds

  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD || undefined,
      db: parseInt(process.env.REDIS_DB || '0'),
    });
  }

  /**
   * Generate a cache key for AI generation
   * @param templateId - ID of the template being used
   * @param inputVariables - Variables passed to the template
   * @param modelVersion - Version of the AI model being used
   * @returns Cache key string
   */
  generateCacheKey(templateId: string, inputVariables: Record<string, any>, modelVersion: string): string {
    // Create a stable string representation of input variables
    const variablesString = JSON.stringify(inputVariables);
    return `ai_gen:${templateId}:${modelVersion}:${Buffer.from(variablesString).toString('base64')}`;
  }

  /**
   * Get cached AI generation result
   * @param key - Cache key
   * @returns Cached result or null if not found
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const cached = await this.redis.get(key);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      // If Redis is unavailable, return null (cache miss)
      console.warn('Redis cache get error:', error);
      return null;
    }
  }

  /**
   * Store AI generation result in cache
   * @param key - Cache key
   * @param value - Value to cache
   * @param ttl - Time to live in seconds (optional, defaults to 1 hour)
   */
  async set<T>(key: string, value: T, ttl: number = this.defaultTTL): Promise<void> {
    try {
      await this.redis.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      // If Redis is unavailable, silently fail (cache miss on next request)
      console.warn('Redis cache set error:', error);
    }
  }

  /**
   * Delete a cached value
   * @param key - Cache key
   */
  async del(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      console.warn('Redis cache delete error:', error);
    }
  }

  /**
   * Invalidate all cache entries for a specific template
   * @param templateId - ID of the template
   * @param modelVersion - Version of the AI model
   */
  async invalidateTemplate(templateId: string, modelVersion: string): Promise<void> {
    try {
      const pattern = `ai_gen:${templateId}:${modelVersion}:*`;
      const keys = await this.redis.keys(pattern);
      if (keys.length > 0) {
        await this.redis.del(...keys);
      }
    } catch (error) {
      console.warn('Redis cache invalidate error:', error);
    }
  }

  /**
   * Get cache statistics
   * @returns Object with cache stats
   */
  async stats(): Promise<{ connected: boolean; usedMemory: string; totalKeys: number }> {
    try {
      if (!this.redis.status || this.redis.status !== 'ready') {
        return { connected: false, usedMemory: '0B', totalKeys: 0 };
      }
      
      const info = await this.redis.info();
      const usedMemoryLine = info.find(line => line.startsWith('used_memory:'));
      const usedMemory = usedMemoryLine ? usedMemoryLine.split(':')[1].trim() : '0B';
      
      const dbSize = await this.redis.dbsize();
      
      return {
        connected: true,
        usedMemory,
        totalKeys: dbSize,
      };
    } catch (error) {
      console.warn('Redis cache stats error:', error);
      return { connected: false, usedMemory: '0B', totalKeys: 0 };
    }
  }

  /**
   * Close Redis connection
   */
  async close(): Promise<void> {
    try {
      await this.redis.quit();
    } catch (error) {
      console.warn('Error closing Redis connection:', error);
    }
  }
}
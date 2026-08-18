import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class InstagramService {
  private readonly baseUrl = 'https://graph.facebook.com/v18.0';

  constructor(private configService: ConfigService) {}

  async getUserMedia(accessToken: string, limit = 10) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/me/media`,
        {
          params: {
            access_token: accessToken,
            limit,
            fields: 'id,caption,media_type,media_url,permalink,thumbnail_url,timestamp',
          },
        },
      );
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new InternalServerErrorException(
          `Instagram API error: ${error.response.data.error?.message || error.response.statusText}`,
        );
      }
      throw new InternalServerErrorException('Failed to fetch Instagram media');
    }
  }

  async publishMedia(accessToken: string, mediaUrl: string, caption: string) {
    try {
      // Step 1: Create container
      const containerResponse = await axios.post(
        `${this.baseUrl}/me/media`,
        {
          image_url: mediaUrl,
          caption: caption,
          access_token: accessToken,
        },
      );
      const creationId = containerResponse.data.id;

      // Step 2: Publish container
      const publishResponse = await axios.post(
        `${this.baseUrl}/me/media_publish`,
        {
          creation_id: creationId,
          access_token: accessToken,
        },
      );
      return publishResponse.data;
    } catch (error) {
      if (error.response) {
        throw new InternalServerErrorException(
          `Instagram Publish error: ${error.response.data.error?.message || error.response.statusText}`,
        );
      }
      throw new InternalServerErrorException('Failed to publish to Instagram');
    }
  }

  async getInsights(accessToken: string, mediaId: string) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/${mediaId}/insights`,
        {
          params: {
            access_token: accessToken,
            metric: 'engagement,impressions,reach,saved,video_views',
          },
        },
      );
      return response.data;
    } catch (error) {
      if (error.response) {
        throw new InternalServerErrorException(
          `Instagram Insights error: ${error.response.data.error?.message || error.response.statusText}`,
        );
      }
      throw new InternalServerErrorException('Failed to fetch Instagram insights');
    }
  }
}
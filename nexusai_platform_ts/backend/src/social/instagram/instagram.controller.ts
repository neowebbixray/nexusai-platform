import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InstagramService } from './instagram.service';

@Controller('instagram')
export class InstagramController {
  constructor(private readonly instagramService: InstagramService) {}

  @Get('auth')
  @UseGuards(AuthGuard('instagram'))
  async auth() {
    // This route is used for initiating the Instagram OAuth flow
    return { message: 'Instagram authentication initiated' };
  }

  @Get('auth/callback')
  @UseGuards(AuthGuard('instagram'))
  async callback(@Request() req) {
    // This route is called by Instagram after successful authentication
    // req.user contains the validated user from the strategy
    return { message: 'Instagram authentication successful', user: req.user };
  }

  @Post('publish')
  @UseGuards(AuthGuard('instagram'))
  async publish(@Body() publishDto: PublishMediaDto, @Request() req) {
    const { mediaUrl, caption } = publishDto;
    const accessToken = req.user.accessToken;
    return this.instagramService.publishMedia(accessToken, mediaUrl, caption);
  }

  @Get('media')
  @UseGuards(AuthGuard('instagram'))
  async getMedia(@Request() req) {
    const accessToken = req.user.accessToken;
    return this.instagramService.getUserMedia(accessToken);
  }

  @Get('insights/:mediaId')
  @UseGuards(AuthGuard('instagram'))
  async getInsights(@Request() req, @Body('mediaId') mediaId: string) {
    const accessToken = req.user.accessToken;
    return this.instagramService.getInsights(accessToken, mediaId);
  }
}

export class PublishMediaDto {
  mediaUrl: string;
  caption: string;
}
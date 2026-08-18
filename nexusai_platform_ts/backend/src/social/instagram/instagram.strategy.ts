import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-instagram';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class InstagramStrategy extends PassportStrategy(Strategy, 'instagram') {
  constructor(private configService: ConfigService) {
    super({
      clientID: configService.get<string>('INSTAGRAM_CLIENT_ID'),
      clientSecret: configService.get<string>('INSTAGRAM_CLIENT_SECRET'),
      callbackURL: configService.get<string>('INSTAGRAM_CALLBACK_URL'),
      scope: ['user_profile', 'user_media'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile, done: any) {
    const { id, username, displayName, photos } = profile;
    const user = {
      instagramId: id,
      username: username,
      displayName: displayName,
      profilePicture: photos?.[0]?.value,
      accessToken,
      refreshToken,
    };
    done(null, user);
  }
}
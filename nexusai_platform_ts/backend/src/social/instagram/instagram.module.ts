import { Module } from '@nestjs/common';
import { InstagramController } from './instagram.controller';
import { InstagramService } from './instagram.service';
import { InstagramStrategy } from './instagram.strategy';
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [PassportModule.register({ defaultStrategy: 'instagram' })],
  controllers: [InstagramController],
  providers: [InstagramService, InstagramStrategy],
  exports: [InstagramService],
})
export class InstagramModule {}
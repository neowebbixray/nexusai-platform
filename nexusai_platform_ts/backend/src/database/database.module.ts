import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DatabaseMonitoringService } from './database-monitoring.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DATABASE_HOST'),
        port: configService.get<number>('DATABASE_PORT'),
        username: configService.get<string>('DATABASE_USERNAME'),
        password: configService.get<string>('DATABASE_PASSWORD'),
        database: configService.get<string>('DATABASE_NAME'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: true, // only for development, use migrations in production
        // Connection pool settings
        maxConnections: 20, // maximum number of connections in the pool
        minConnections: 5, // minimum number of connections in the pool
        // Connection timeout settings
        connectTimeoutMS: 10000, // 10 seconds to establish a connection
        acquireTimeoutMS: 30000, // 30 seconds to acquire a connection from the pool
        idleTimeoutMS: 600000, // 10 minutes idle before closing a connection
        // Enable logging for connection events
        logger: 'advanced-console',
        // Additional options
        extra: {
          // Connection leak detection
          // Note: TypeORM doesn't have built-in leak detection, we'll rely on monitoring
        },
      }),
    }),
  ],
  providers: [DatabaseMonitoringService],
  exports: [DatabaseMonitoringService],
})
export class DatabaseModule {}
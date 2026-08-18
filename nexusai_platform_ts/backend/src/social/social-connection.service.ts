import { Injectable } from '@nestjs/common';

export interface InstagramConnection {
  userId: string;
  instagramId: string;
  username: string;
  accessToken: string;
  refreshToken: string;
  expiresAt: number; // Timestamp in seconds
}

@Injectable()
export class SocialConnectionService {
  // In-memory store. In production, use a database.
  private readonly connections = new Map<string, InstagramConnection>();

  saveConnection(connection: InstagramConnection) {
    this.connections.set(connection.userId, connection);
  }

  getConnection(userId: string): InstagramConnection | undefined {
    return this.connections.get(userId);
  }

  removeConnection(userId: string) {
    this.connections.delete(userId);
  }
}
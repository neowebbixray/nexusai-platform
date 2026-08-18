import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DatabaseMonitoringService implements OnModuleInit, OnModuleDestroy {
  private readonly dataSource: DataSource;

  constructor(dataSource: DataSource) {
    this.dataSource = dataSource;
  }

  onModuleInit() {
    // Listen to connection events
    this.dataSource.driver.db.on('connectionPoolCreated', () => {
      console.log('Database connection pool created');
    });

    this.dataSource.driver.db.on('connectionCreated', (connection) => {
      console.log(`Database connection created: ${connection.id}`);
    });

    this.dataSource.driver.db.on('connectionClosed', (hadError) => {
      console.log(`Database connection closed${hadError ? ' due to error' : ''}`);
    });

    this.dataSource.driver.db.on('connectionPoolClosed', () => {
      console.log('Database connection pool closed');
    });

    this.dataSource.driver.db.on('connectionCheckoutFailed', (reason) => {
      console.warn(`Database connection checkout failed: ${reason}`);
    });

    // Periodically log pool stats
    setInterval(() => {
      this.logPoolStats();
    }, 30000); // every 30 seconds
  }

  onModuleDestroy() {
    // Clean up interval if needed
  }

  async logPoolStats() {
    try {
      // In a real implementation, we would get actual pool stats from the driver
      // For now, we'll log a placeholder
      console.log('[DB Pool] Monitoring connection pool stats...');
      // Example of what we might log:
      // { totalConnections: 10, idleConnections: 5, pendingRequests: 0 }
    } catch (error) {
      console.error('Error logging database pool stats:', error);
    }
  }

  async getPoolStats() {
    // Return actual pool stats from the data source driver
    // This is a placeholder implementation
    return {
      totalConnections: 0,
      idleConnections: 0,
      pendingRequests: 0,
    };
  }
}
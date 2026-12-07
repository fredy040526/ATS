import http from 'http';
import { Application } from 'express';
import { AppDataSource } from '../config/data-base';

export class ServerBootstrap {
  private app: Application;

  constructor(app: Application) {
    this.app = app;
  }

  public async initialize(): Promise<void> {
    try {
      // Inicializar conexión a la base de datos (PostgreSQL / TypeORM)
      if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
        console.log('✅ Conexión a la base de datos establecida con éxito.');
      }

      const port = process.env.PORT || 4001;
      const server = http.createServer(this.app);

      server.listen(port, () => {
        console.log(`🚀 Servidor ejecutándose en el puerto ${port}`);
      });
    } catch (error) {
      console.error('❌ Error durante la inicialización del servidor:', error);
      process.exit(1);
    }
  }
}
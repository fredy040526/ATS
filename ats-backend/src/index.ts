import "reflect-metadata";
import dotenv from 'dotenv';

// Cargar las variables de entorno ANTES de importar app o cualquier servicio
dotenv.config();

import app from "./app";
import { ServerBootstrap } from "./infraestructure/bootstrap/serverbootstrap";

const serverBootstrap = new ServerBootstrap(app);

(async () => {
  try {
    await serverBootstrap.initialize();
  } catch (error) {
    console.log(error);
  }
})();
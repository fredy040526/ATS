import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { Usuario } from "../entities/Usuarios";
import { envs } from "../config/environment-vars";
import { Empresa } from "../entities/Empresas";
import { Entrevista } from "../entities/Entrevista";
import { Postulacion } from "../entities/Postulaciones";
import { EtapaProceso } from "../entities/Etapas_proceso";
import { Vacante } from "../entities/Vacantes";
import { Habilidad } from "../entities/Habilidades";
import { CvArchivo } from "../entities/Cv_archivos";
import { HojaDeVida } from "../entities/Hojas_de_vida";
import { HvHabilidad } from "../entities/Hv_habilidades";
import { VacanteHabilidadRequerida } from "../entities/Vacante_habilidades_requeridas";
import { PostulacionEtapa } from "../entities/Postulacion_etapas";
import { ExperienciaLaboral } from "../entities/Experiencia_laboral";
import { FormacionAcademica } from "../entities/Formacion_academica";
import { EvaluacionIa } from "../entities/Evaluaciones_ia";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: envs.DB_HOST || "localhost",
  port: Number(envs.DB_PORT) || 5432,
  username: envs.DB_USER || "postgres",
  password: envs.DB_PASSWORD ,
  database: envs.DB_NAME || "ats",
  synchronize: true,
  dropSchema: false,
  logging: true,
  entities: [
    Usuario,
    Empresa,
    Habilidad,
    Vacante,
    EtapaProceso,
    Postulacion,
    Entrevista,
    HojaDeVida,
    CvArchivo,
    HvHabilidad,
    VacanteHabilidadRequerida,
    PostulacionEtapa,
    FormacionAcademica,
    ExperienciaLaboral,
    EvaluacionIa,
  ],
});

export const connectDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Conexión a la base de datos establecida correctamente.");
  } catch (error) {
    console.error("Error al conectar a la base de datos:", error);
    process.exit(1);
  }
};
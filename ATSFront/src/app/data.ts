// Importa los tipos Candidate y Job (solo tipos — se eliminan en la compilación a JS)
import type { Candidate, Job } from './models';

// Array con los 6 valores válidos de estado de candidato (usado para filtros y selects)
export const CANDIDATE_STATUSES: Candidate['status'][] = [
  'nuevo',        // Candidato recién registrado
  'en_revision',  // Siendo revisado
  'entrevista',   // En entrevista
  'ofrecido',     // Con oferta
  'contratado',   // Contratado
  'rechazado',    // Descartado
];

// Array con los 3 valores válidos de estado de vacante
export const JOB_STATUSES: Job['status'][] = ['abierta', 'cerrada', 'pausada'];

// Lista de candidatos hardcodeada con datos de ejemplo para la demostración
export const CANDIDATES: Candidate[] = [
  {
    id: 1,                          // Identificador único
    name: 'María González',         // Nombre completo
    email: 'maria.gonzalez@email.com', // Correo de contacto
    jobTitle: 'Auxiliar de producción', // Puesto al que aplicó
    appliedDate: '2026-09-01',      // Fecha de aplicación (ISO)
    status: 'entrevista',           // Estado actual en el proceso
  },
  {
    // Candidato 2: Carlos Ruiz, aplicó a Operario de planta, en revisión
    id: 2,
    name: 'Carlos Ruiz',
    email: 'carlos.ruiz@email.com',
    jobTitle: 'Operario de planta',
    appliedDate: '2026-09-03',
    status: 'en_revision',
  },
  {
    // Candidata 3: Lucía Fernández, aplicó a Empaque y despacho, recién registrada
    id: 3,
    name: 'Lucía Fernández',
    email: 'lucia.fernandez@email.com',
    jobTitle: 'Empaque y despacho',
    appliedDate: '2026-09-05',
    status: 'nuevo',
  },
  {
    // Candidato 4: Pedro Martínez, aplicó a Coordinación de producción, ya contratado
    id: 4,
    name: 'Pedro Martínez',
    email: 'pedro.martinez@email.com',
    jobTitle: 'Coordinación de producción',
    appliedDate: '2026-09-07',
    status: 'contratado',
  },
  {
    // Candidata 5: Ana Torres, aplicó a Auxiliar de cocina, en entrevista
    id: 5,
    name: 'Ana Torres',
    email: 'ana.torres@email.com',
    jobTitle: 'Auxiliar de cocina',
    appliedDate: '2026-09-09',
    status: 'entrevista',
  },
  {
    // Candidato 6: Jorge López, aplicó a Conductor de reparto, fue rechazado
    id: 6,
    name: 'Jorge López',
    email: 'jorge.lopez@email.com',
    jobTitle: 'Conductor de reparto',
    appliedDate: '2026-09-11',
    status: 'rechazado',
  },
  {
    // Candidata 7: Sofía Ramírez, aplicó a Control de calidad, recibió oferta
    id: 7,
    name: 'Sofía Ramírez',
    email: 'sofia.ramirez@email.com',
    jobTitle: 'Control de calidad',
    appliedDate: '2026-09-12',
    status: 'ofrecido',
  },
  {
    // Candidato 8: Diego Castro, aplicó a Mantenimiento de equipos, recién registrado
    id: 8,
    name: 'Diego Castro',
    email: 'diego.castro@email.com',
    jobTitle: 'Mantenimiento de equipos',
    appliedDate: '2026-09-14',
    status: 'nuevo',
  },
];

// Lista de vacantes hardcodeada con datos de ejemplo para la demostración
export const JOBS: Job[] = [
  {
    id: 1,                           // Identificador único
    title: 'Auxiliar de producción', // Título del puesto
    department: 'Producción',        // Departamento responsable
    location: 'Planta central',      // Ubicación de trabajo
    type: 'Turnos rotativos',        // Tipo de jornada
    status: 'abierta',               // Estado de la vacante
  },
  {
    // Vacante 2: Operario de planta, abierta
    id: 2,
    title: 'Operario de planta',
    department: 'Producción',
    location: 'Planta central',
    type: 'Turnos rotativos',
    status: 'abierta',
  },
  {
    // Vacante 3: Empaque y despacho, abierta
    id: 3,
    title: 'Empaque y despacho',
    department: 'Logística',
    location: 'Planta central',
    type: 'Tiempo completo',
    status: 'abierta',
  },
  {
    // Vacante 4: Coordinación de producción, pausada
    id: 4,
    title: 'Coordinación de producción',
    department: 'Producción',
    location: 'Planta central',
    type: 'Tiempo completo',
    status: 'pausada',
  },
  {
    // Vacante 5: Auxiliar de cocina, abierta
    id: 5,
    title: 'Auxiliar de cocina',
    department: 'Cocina',
    location: 'Planta central',
    type: 'Tiempo completo',
    status: 'abierta',
  },
  {
    // Vacante 6: Control de calidad, cerrada
    id: 6,
    title: 'Control de calidad',
    department: 'Calidad',
    location: 'Planta central',
    type: 'Tiempo completo',
    status: 'cerrada',
  },
];
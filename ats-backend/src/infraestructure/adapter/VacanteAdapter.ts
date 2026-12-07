import { Repository } from "typeorm";
import { Vacante as VacanteDomain } from "../../domain/Vacante";
import { VacantePort } from "../../domain/VacantePort";
import { Vacante as VacanteEntity } from "../entities/Vacantes";

export class VacanteAdapter implements VacantePort {
  constructor(private readonly vacanteRepository: Repository<VacanteEntity>) {}

  private toDomain(entity: VacanteEntity): VacanteDomain {
    return {
      id: entity.id,
      empresaId: entity.empresa_id,
      creadoPor: entity.creado_por,
      titulo: entity.titulo,
      departamento: entity.departamento,
      descripcion: entity.descripcion,
      requisitos: entity.requisitos,
      ubicacion: entity.ubicacion,
      tipoJornada: entity.tipo_jornada,
      modalidad: entity.modalidad,
      salarioMin: entity.salario_min === undefined ? undefined : Number(entity.salario_min),
      salarioMax: entity.salario_max === undefined ? undefined : Number(entity.salario_max),
      estado: entity.estado,
      fechaPublicacion: entity.fecha_publicacion,
      fechaCierre: entity.fecha_cierre,
    };
  }

  private toEntity(data: Omit<VacanteDomain, "id" | "fechaPublicacion">): VacanteEntity {
    const entity = new VacanteEntity();
    entity.empresa_id = data.empresaId;
    entity.creado_por = data.creadoPor;
    entity.titulo = data.titulo;
    entity.departamento = data.departamento;
    entity.descripcion = data.descripcion;
    entity.requisitos = data.requisitos;
    entity.ubicacion = data.ubicacion;
    entity.tipo_jornada = data.tipoJornada;
    entity.modalidad = data.modalidad;
    entity.salario_min = data.salarioMin;
    entity.salario_max = data.salarioMax;
    entity.estado = data.estado;
    entity.fecha_cierre = data.fechaCierre;
    return entity;
  }

  async findAll(): Promise<VacanteDomain[]> {
    const entities = await this.vacanteRepository.find();
    return entities.map((entity) => this.toDomain(entity));
  }

  async findById(id: number): Promise<VacanteDomain | null> {
    const entity = await this.vacanteRepository.findOneBy({ id });
    return entity ? this.toDomain(entity) : null;
  }

  async findByEmpresa(empresaId: number): Promise<VacanteDomain[]> {
    const entities = await this.vacanteRepository.find({
      where: { empresa_id: empresaId },
      order: { fecha_publicacion: "DESC" },
    });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByEstado(estado: string): Promise<VacanteDomain[]> {
    const entities = await this.vacanteRepository.find({ where: { estado } });
    return entities.map((entity) => this.toDomain(entity));
  }

  async findByIdAndEmpresa(id: number, empresaId: number): Promise<VacanteDomain | null> {
    const entity = await this.vacanteRepository.findOneBy({ id, empresa_id: empresaId });
    return entity ? this.toDomain(entity) : null;
  }

  async create(data: Omit<VacanteDomain, "id" | "fechaPublicacion">): Promise<VacanteDomain> {
    const saved = await this.vacanteRepository.save(this.toEntity(data));
    return this.toDomain(saved);
  }

  async update(id: number, data: Partial<VacanteDomain>): Promise<VacanteDomain> {
    const entity = await this.vacanteRepository.findOneBy({ id });
    if (!entity) {
      throw new Error("Vacante no encontrada");
    }

    if (data.titulo !== undefined) entity.titulo = data.titulo;
    if (data.departamento !== undefined) entity.departamento = data.departamento;
    if (data.descripcion !== undefined) entity.descripcion = data.descripcion;
    if (data.requisitos !== undefined) entity.requisitos = data.requisitos;
    if (data.ubicacion !== undefined) entity.ubicacion = data.ubicacion;
    if (data.tipoJornada !== undefined) entity.tipo_jornada = data.tipoJornada;
    if (data.modalidad !== undefined) entity.modalidad = data.modalidad;
    if (data.salarioMin !== undefined) entity.salario_min = data.salarioMin;
    if (data.salarioMax !== undefined) entity.salario_max = data.salarioMax;
    if (data.estado !== undefined) entity.estado = data.estado;
    if (data.fechaCierre !== undefined) entity.fecha_cierre = data.fechaCierre;

    return this.toDomain(await this.vacanteRepository.save(entity));
  }

  async delete(id: number): Promise<void> {
    await this.vacanteRepository.delete(id);
  }
}

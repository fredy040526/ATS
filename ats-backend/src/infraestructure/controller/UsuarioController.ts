import { Request, Response } from "express";
import { Usuario } from "../../domain/Usuario";
import { UsuarioApplication } from "../../application/UsuarioApplication";
import { toPublicUsuario } from "../utils/usuario.utils";

type NuevoUsuario = Omit<Usuario, "id" | "fechaCreacion">;

export class UsuarioController {
  constructor(private readonly usuarioApplication: UsuarioApplication) {}

  listar = async (_req: Request, res: Response): Promise<void> => {
    const usuarios = await this.usuarioApplication.listUsuarios();
    res.json(usuarios.map(toPublicUsuario));
  };

  obtenerPorId = async (req: Request, res: Response): Promise<void> => {
    const usuario = await this.usuarioApplication.findUsuario(Number(req.params.id));
    res.json(toPublicUsuario(usuario));
  };

  listarPorEmpresa = async (req: Request, res: Response): Promise<void> => {
    const usuarios = await this.usuarioApplication.listUsuariosPorEmpresa(Number(req.params.empresaId));
    res.json(usuarios.map(toPublicUsuario));
  };

  crear = async (req: Request, res: Response): Promise<void> => {
    const nuevoUsuario = await this.usuarioApplication.createUsuario(req.body as NuevoUsuario);
    res.status(201).json(toPublicUsuario(nuevoUsuario));
  };

  actualizar = async (req: Request, res: Response): Promise<void> => {
    const usuario = await this.usuarioApplication.updateUsuario(
      Number(req.params.id),
      req.body as Partial<Usuario>,
    );
    res.json(toPublicUsuario(usuario));
  };

  eliminar = async (req: Request, res: Response): Promise<void> => {
    await this.usuarioApplication.deleteUsuario(Number(req.params.id));
    res.status(204).end();
  };
}
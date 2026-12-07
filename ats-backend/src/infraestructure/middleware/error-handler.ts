import { ErrorRequestHandler, RequestHandler } from "express";
import { ApplicationError } from "../../application/ApplicationError";
import { ApiError } from "./ApiError";

export const notFoundHandler: RequestHandler = (req, _res, next) => {
    next(new ApiError(404, `Ruta no encontrada: ${req.method} ${req.path}`, "NOT_FOUND"));
};

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next): void => {
    if (error instanceof ApiError) {
        res.status(error.statusCode).json({
            error: { code: error.code, message: error.message },
        });
        return;
    }

    if (error instanceof ApplicationError) {
        const statusCode = error.code === "USER_NOT_FOUND" || error.code === "VACANTE_NOT_FOUND" ? 404 : 409;
        res.status(statusCode).json({
            error: { code: error.code, message: error.message },
        });
        return;
    }

    if (error instanceof SyntaxError && "status" in error && error.status === 400) {
        res.status(400).json({
            error: { code: "INVALID_JSON", message: "El cuerpo de la solicitud no es JSON válido" },
        });
        return;
    }

    console.error(error);
    res.status(500).json({
        error: { code: "INTERNAL_SERVER_ERROR", message: "Error interno del servidor" },
    });
};
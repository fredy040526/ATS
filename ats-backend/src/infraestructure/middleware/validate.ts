import { NextFunction, Request, RequestHandler, Response } from "express";
import { ObjectSchema } from "joi";
import { ApiError } from "./ApiError";

export const validateBody = (schema: ObjectSchema): RequestHandler => (req, _res, next) => {
    const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) {
        next(new ApiError(400, "El cuerpo de la solicitud no es válido", "VALIDATION_ERROR"));
        return;
    }

    req.body = value;
    next();
};

export const validateParams = (schema: ObjectSchema): RequestHandler => (
    req: Request,
    _res: Response,
    next: NextFunction,
) => {
    const { error, value } = schema.validate(req.params, {
        abortEarly: false,
        convert: true,
    });

    if (error) {
        next(new ApiError(400, "Los parámetros de la ruta no son válidos", "VALIDATION_ERROR"));
        return;
    }

    Object.assign(req.params, value);
    next();
};
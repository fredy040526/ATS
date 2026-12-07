export type ApplicationErrorCode = "USER_NOT_FOUND" | "VACANTE_NOT_FOUND" | "EMAIL_ALREADY_EXISTS";

export class ApplicationError extends Error {
    constructor(public readonly code: ApplicationErrorCode, message: string) {
        super(message);
        this.name = "ApplicationError";
    }
}

import joi from "joi";
import "dotenv/config";

type ReturnEnvironmentVars = {
    PORT: number;
    DB_HOST: string;
    DB_PORT: number;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_NAME: string;
    GEMINI_API_KEY: string;
    JWT_SECRET: string;
    ROLE_CODE_ADMIN: string;
    ROLE_CODE_RECLUTADOR: string;
};

type ValidationEnvironmentVars = {
    error: joi.ValidationError | undefined;
    value: ReturnEnvironmentVars;
};

function validateEnvVars(vars: NodeJS.ProcessEnv): ValidationEnvironmentVars {
    const schema = joi
        .object({
            PORT: joi.number().port().required(),
            DB_HOST: joi.string().required(),
            DB_PORT: joi.number().port().required(),
            DB_USER: joi.string().required(),
            DB_PASSWORD: joi.string().required(),
            DB_NAME: joi.string().required(),
            GEMINI_API_KEY: joi.string().required(),
            JWT_SECRET: joi.string().min(32).required(),
            ROLE_CODE_ADMIN: joi.string().min(6).required(),
            ROLE_CODE_RECLUTADOR: joi.string().min(6).required(),
        })
        .unknown(true);

    const { error, value } = schema.validate(vars, { abortEarly: false });

    return { error, value: value as ReturnEnvironmentVars };
}
const loadEnvVars = (): ReturnEnvironmentVars => {
    const result = validateEnvVars(process.env);
    if (result.error) {
        throw new Error(result.error.message);
    }

    const value = result.value;

    return {
        PORT: value.PORT,
        DB_HOST: value.DB_HOST,
        DB_PORT: value.DB_PORT,
        DB_USER: value.DB_USER,
        DB_PASSWORD: value.DB_PASSWORD,
        DB_NAME: value.DB_NAME,
        GEMINI_API_KEY: value.GEMINI_API_KEY,
        JWT_SECRET: value.JWT_SECRET,
        ROLE_CODE_ADMIN: value.ROLE_CODE_ADMIN,
        ROLE_CODE_RECLUTADOR: value.ROLE_CODE_RECLUTADOR,
    };
};

export const envs = loadEnvVars();
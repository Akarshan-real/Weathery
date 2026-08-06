import { isAxiosError } from "axios";
import response from "./response";

const errorResponse = (error: unknown) => {
    const isThisAxiosError = isAxiosError(error);

    const errorMessage =
        isAxiosError(error)
            ? error.message
            : error instanceof Error
                ? error.message
                : "Internal Server Error";
    const statusCode: number = isThisAxiosError ? error.response?.status ?? 500 : 500;

    return response({
        message: errorMessage,
        success: false,
        status: statusCode
    });
};

export default errorResponse;
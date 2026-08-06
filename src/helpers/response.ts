import { NextResponse } from "next/server";
import z from "zod";

const responseSchema = z.object({
    success: z.boolean(),

    message: z
        .string()
        .trim()
        .min(1, "Message cannot be empty")
        .optional(),

    status: z
        .number()
        .int()
        .min(100, 'Status code must be a valid HTTP status && > 100')
        .max(599, 'Status code must be a valid HTTP status && < 600'),

    data: z.unknown().optional(),
})

const response = ({
    message,
    success,
    status,
    data
}: {
    message?: string,
    success: boolean,
    status: number,
    data?: unknown
}) => {
    responseSchema.parse({ success, message, status, data });

    return NextResponse.json({
        success: success,
        message: message,
        data: data
    }, { status: status })
};

export default response;
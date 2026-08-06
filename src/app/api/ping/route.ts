import response from "@/helpers/response";

export async function GET() {
    return response({
        status: 200,
        success: true,
        message: "pong"
    });
}

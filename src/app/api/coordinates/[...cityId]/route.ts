import { getCoordinates } from "@/services/getCoordinates";
import response from "@/helpers/response";
import errorResponse from "@/helpers/errorResponse";
import generateSessionToken from "@/lib/uuid";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ cityId: string[] }> }
) {
    const { cityId } = await params;
    const singleCityId = Array.isArray(cityId) ? cityId[0] : cityId;

    if (!singleCityId) {
        return response({
            success: false,
            status: 400,
            message: "City id name was sent wrong."
        });
    }

    try {
        const body = await getCoordinates(generateSessionToken(), singleCityId);

        return response({
            success: true,
            status: 200,
            data: body
        });
    } catch (err) {
        return errorResponse(err);
    }
}
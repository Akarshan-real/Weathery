import { fetchWeather } from "@/services/getWeather";
import response from "@/helpers/response";
import errorResponse from "@/helpers/errorResponse";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ city: string[] | string }> }
) {
    try {
        const resolvedParams = await params;
        const rawCity = Array.isArray(resolvedParams.city)
            ? resolvedParams.city.join(" ")
            : resolvedParams.city;

        if (!rawCity) {
            return response({
                success: false,
                status: 400,
                message: "City name parameter is required."
            });
        }

        const city = decodeURIComponent(rawCity).toLowerCase();
        const weather = await fetchWeather(city);

        return response({
            success: true,
            status: 200,
            data: weather
        });
    } catch (err) {
        return errorResponse(err);
    }
}
import axios, { AxiosError } from "axios";
import { LocationSuggestionsResponse } from "@/types/suggestion.type";

const MAPBOX_URL = "https://api.mapbox.com/search/searchbox/v1/suggest";

export const getSuggestions = async (
    query: string,
    sessionToken: string
): Promise<LocationSuggestionsResponse> => {
    try {
        if (!query.trim()) {
            return { suggestions: [] } as unknown as LocationSuggestionsResponse;
        }

        const { data } = await axios.get<LocationSuggestionsResponse>(
            MAPBOX_URL,
            {
                params: {
                    q: query,
                    types: "place",
                    limit: 5,
                    session_token: sessionToken,
                    access_token: process.env.NEXT_PUBLIC_MAPBOX_API_KEY,
                },
            }
        );

        return data;
    } catch (error) {
        if (error instanceof AxiosError) {
            console.error(error.response?.data);
        } else {
            console.error(error);
        }

        return { suggestions: [] } as unknown as LocationSuggestionsResponse;
    }
};
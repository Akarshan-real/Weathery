import { LocationFeatureCollection } from "@/types/coordinates.type";
import axios from "axios";

const url: string = "https://api.mapbox.com/search/searchbox/v1/retrieve/";

export const getCoordinates = async (
  sessionToken: string,
  mapboxID: string
): Promise<[longitude: number, latitude: number]> => {
  try {
    const { data } = await axios.get<LocationFeatureCollection>(
      url + mapboxID,
      {
        params: {
          session_token: sessionToken,
          access_token: process.env.NEXT_PUBLIC_MAPBOX_API_KEY,
        },
      }
    );

    return data.features[0].geometry.coordinates;
  } catch (error) {
    console.error("Failed to fetch coordinates:", error);
    throw error;
  }
};
/**
 * TypeScript interfaces for GeoJSON FeatureCollection with Mapbox location data
 */

interface Point {
    type: "Point";
    coordinates: [longitude: number, latitude: number];
}

interface Coordinates {
    latitude: number;
    longitude: number;
}

/**
 * Bounding box in the format [minLon, minLat, maxLon, maxLat]
 */
export type BoundingBox = [minLon: number, minLat: number, maxLon: number, maxLat: number];

// Location context hierarchy
interface CountryInfo {
    id: string;
    name: string;
    country_code: string;
    country_code_alpha_3: string;
}

interface RegionInfo {
    id: string;
    name: string;
    region_code: string;
    region_code_full: string;
}

interface DistrictInfo {
    id: string;
    name: string;
}

interface PlaceInfo {
    id: string;
    name: string;
}

interface LocationContext {
    country: CountryInfo;
    region?: RegionInfo;
    district?: DistrictInfo;
    place?: PlaceInfo;
}

// Feature properties
interface LocationProperties {
    name: string;
    name_preferred?: string;
    mapbox_id: string;
    feature_type: string;
    full_address: string;
    place_formatted: string;
    context: LocationContext;
    coordinates: Coordinates;
    bbox: BoundingBox;
    language: string;
    maki: string;
    metadata: Record<string, unknown>;
}

// GeoJSON Feature
export interface LocationFeature {
    type: "Feature";
    geometry: Point;
    properties: LocationProperties;
}

// GeoJSON FeatureCollection
export interface LocationFeatureCollection {
    type: "FeatureCollection";
    features: LocationFeature[];
    attribution: string;
}
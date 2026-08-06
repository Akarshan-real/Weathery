/**
 * TypeScript interfaces for location suggestions
 * Based on Mapbox Geocoding API response structure
 */

export interface LocationSuggestion {
  name: string;
  mapbox_id: string;
  feature_type: string;
  place_formatted: string;
  context: LocationContext;
  language: string;
  maki: string;
  metadata: Record<string, unknown>;
}

interface LocationContext {
  country: CountryInfo;
  region?: RegionInfo;
  district?: DistrictInfo;
}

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

export interface LocationSuggestionsResponse {
  suggestions: LocationSuggestion[];
  attribution: string;
  response_id: string;
}
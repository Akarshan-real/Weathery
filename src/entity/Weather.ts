import WeatherApiResponse from "@/types/weather.type";

export class Weather {
    // Location
    readonly locationName: string;
    readonly region: string;
    readonly country: string;
    readonly latitude: number;
    readonly longitude: number;
    readonly localTime: string;

    // Conditions
    readonly lastUpdated: string;
    readonly temperatureCelsius: number;
    readonly temperatureFahrenheit: number;
    readonly isDay: boolean;
    readonly conditionText: string;
    readonly conditionIcon: string;

    // Wind / atmosphere
    readonly windSpeedKph: number;
    readonly windDirection: string;
    readonly gustKph: number;
    readonly pressureMb: number;
    readonly precipitationMm: number;
    readonly humidity: number;
    readonly cloudCoverage: number;
    readonly feelsLikeCelsius: number;
    readonly dewPointCelsius: number;
    readonly visibilityKm: number;
    readonly uvIndex: number;

    // Rain & snow
    readonly willItRain: boolean;
    readonly chanceOfRain: number;
    readonly willItSnow: boolean;
    readonly chanceOfSnow: number;

    // Air quality
    readonly pm2_5: number;
    readonly pm10: number;
    readonly gbDefraIndex: number;

    constructor(data: WeatherApiResponse) {
        const { location, current } = data;

        const formatTimeAMPM = (dateString: string) => {
            if (!dateString) return "";
            const parts = dateString.split(" ");
            if (parts.length !== 2) return dateString;
            const datePart = parts[0];
            const timePart = parts[1];
            const timeParts = timePart.split(":");
            if (timeParts.length !== 2) return dateString;
            let hour = parseInt(timeParts[0], 10);
            const min = timeParts[1];
            const ampm = hour >= 12 ? "PM" : "AM";
            hour = hour % 12;
            hour = hour ? hour : 12; 
            const hourStr = hour.toString().padStart(2, "0");
            return `${datePart} ${hourStr}:${min} ${ampm}`;
        };

        this.locationName = location.name;
        this.region = location.region;
        this.country = location.country;
        this.latitude = location.lat;
        this.longitude = location.lon;
        this.localTime = formatTimeAMPM(location.localtime);

        this.lastUpdated = formatTimeAMPM(current.last_updated);
        this.temperatureCelsius = current.temp_c;
        this.temperatureFahrenheit = current.temp_f;
        this.isDay = current.is_day === 1;
        this.conditionText = current.condition.text;
        this.conditionIcon = current.condition.icon;

        this.windSpeedKph = current.wind_kph;
        this.windDirection = current.wind_dir;
        this.gustKph = current.gust_kph;
        this.pressureMb = current.pressure_mb;
        this.precipitationMm = current.precip_mm;
        this.humidity = current.humidity;
        this.cloudCoverage = current.cloud;
        this.feelsLikeCelsius = current.feelslike_c;
        this.dewPointCelsius = current.dewpoint_c;
        this.visibilityKm = current.vis_km;
        this.uvIndex = current.uv;

        this.willItRain = current.will_it_rain === 1;
        this.chanceOfRain = current.chance_of_rain;
        this.willItSnow = current.will_it_snow === 1;
        this.chanceOfSnow = current.chance_of_snow;

        this.pm2_5 = current.air_quality.pm2_5;
        this.pm10 = current.air_quality.pm10;
        this.gbDefraIndex = current.air_quality["gb-defra-index"];
    }

    get location(): string {
        return `${this.locationName}, ${this.region}, ${this.country}`;
    }

    get windCategory(): string {
        if (this.windSpeedKph < 12) return "Calm";
        if (this.windSpeedKph < 20) return "Light";
        if (this.windSpeedKph < 32) return "Moderate";
        if (this.windSpeedKph < 50) return "Fresh";
        if (this.windSpeedKph < 62) return "Strong";
        return "Severe";
    }

    get uvRisk(): string {
        if (this.uvIndex < 3) return "Low";
        if (this.uvIndex < 6) return "Moderate";
        if (this.uvIndex < 8) return "High";
        if (this.uvIndex < 11) return "Very High";
        return "Extreme";
    }

    get airQualityLevel(): string {
        const levels: Record<number, string> = {
            1: "Good",
            2: "Fair",
            3: "Moderate",
            4: "Poor",
            5: "Very Poor",
            6: "Severe",
        };
        return levels[this.gbDefraIndex] ?? "Unknown";
    }

    isRainyDay(): boolean {
        return this.willItRain || this.chanceOfRain > 50;
    }

    isSnowy(): boolean {
        return this.willItSnow || this.chanceOfSnow > 50;
    }

    toJSON() {
        return {
            ...this,
            location: this.location,
            windCategory: this.windCategory,
            uvRisk: this.uvRisk,
            airQualityLevel: this.airQualityLevel,
        };
    }
}
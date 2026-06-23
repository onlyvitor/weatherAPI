export class CityNotFoundException extends Error {
    public readonly code:number;
    constructor(city: string) {
        super(`City ${city} not found`);
        this.code = 404;
        Error.captureStackTrace(this, CityNotFoundException);
    }
}
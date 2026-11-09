const AirplaneRepository = require("./airplane-repository");
const CityRepository = require("./city-repository");

module.exports = {
    AirplaneRepository,
    CityRepository,
    AirportRepository : require("./airport-repository"),
    FlightRepository : require("./flight-repository"),
}
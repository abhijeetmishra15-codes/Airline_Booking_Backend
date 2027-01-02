
const { StatusCodes } = require('http-status-codes')
const {FlightRepository} = require('../repositories')
const AppError = require('../utils/errors/app-error')
const {compareTime} = require('../utils/helpers/datetime-helpers')

const flightRepository = new FlightRepository()

async function createFlight(data){
    try {
        const flight = await flightRepository.create(data)
        if(!compareTime(flight.arrivalTime , flight.departureTime)){{
            throw new AppError('Arrival time cannot be less than departure time' , StatusCodes.BAD_REQUEST)
        }
        return flight
    }
    } catch (error) {
        if(error.name == 'SequelizeValidationError'){
            const explanations = []
            error.errors.forEach((err) => {
                explanations.push(err.message)
            })
            throw new AppError(explanations, StatusCodes.BAD_REQUEST)
        }
        throw new AppError('Cannot create a new flight object', StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

async function getAllFlights(query , ){
    // trips = MUM-DEL
    let customFilter = {};
    const sortFilter = []

    if(query.trips){
        const [departureAirportId , arrivalAirportId] = query.trips.split('-')
        customFilter.departureAirportId = departureAirportId;
        customFilter.arrivalAirportId = arrivalAirportId;
        
        //arrival and departure time cannot be same
        if(customFilter.departureAirportId == customFilter.arrivalAirportId){
            throw new AppError('Departure and Arrival airports cannot be the same' , StatusCodes.BAD_REQUEST)
        }
    }

    if(query.price){
        const [minPrice , maxPrice] = query.price.split('-')
        customFilter.price = {
            [Op.between] : [minPrice , (maxPrice == undefined) ? 20000 : maxPrice]
        }
    }

    if(query.travellers){
        customFilter.totalSeats = {
            [Op.gte] : query.travellers
        }
    }

    if(query.sort){
        const params = query.split(',')
        const sortFilters = params.map((param) => param.split('_'))
        sortFilter = sortFilters
    }

    if(query.tripdate){
        const endingdate = ' 23:59:59'
        customFilter.departureTime = {
            [Op.between] : [query.tripdate , query.tripdate + endingdate]
        }
    }

    try{
        const flights = await flightRepository.getAllFlights(customFilter)
        return flights
    }catch(error){
        throw new AppError('Cannot fetch data of all flights', StatusCodes.INTERNAL_SERVER_ERROR)
    }

}

async function getFlight(id){
    try {
        const flight = FlightRepository.get(id)
        return flight
    } catch (error) {
        if(error.StatusCodes == StatusCodes.NOT_FOUND){
            throw new AppError('the flight you requestes is not present' , StatusCodes.NOT_FOUND)
        }
        throw new AppError('Cannot fetch the data of all the flights' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}


async function updateSeats(data){
    try {
        const response = await FlightRepository.updateRemainingSeats(data.flightId , data.seats , data.dec)
        return response
    } catch (error) {
        throw new AppError('cannot Update the data of the flight' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}


module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateSeats
}
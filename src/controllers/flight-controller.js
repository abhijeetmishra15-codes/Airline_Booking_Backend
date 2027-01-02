const { StatusCodes } = require('http-status-codes');
const {FlightService} = require('../services');
const { error } = require('winston');
const ErrorResponse = require('../utils/common/error-response');
const { SuccessResponse } = require('../utils/common');

    
async function createFlight(req , res){  
    try {
        const flight = await FlightService.createFlight({
            flightNumber : req.body.flightNumber,
            airplaneId : req.body.airplaneId,
            departureAirportId : req.body.departureAirportId,
            arrivalAirportId : req.body.arrivalAirportId,
            arrivalTime : req.body.arrivalTime,
            departureTime : req.body.departureTime,
            price : req.body.price,
            totalSeats : req.body.totalSeats,
            boardingGate : req.body.boardingGate,
        });

        return res.status(StatusCodes.CREATED)
                  .json({
                    success : true,
                    message : 'successfully created a flight',
                    data : flight,
                    error : {}
                  })
    } catch (error) {
         return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
         .json({
            success : false,
            message  : 'Something went wrong while creating flight',
            data : {},
            error : error
         })
    }
}

async function getAllFlights(req , res){
    try {
        const flights = await FlightService.getAllFlights(req.query)
        SuccessResponse.data = flights
        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode)
        .json(ErrorResponse)
    }
}
async function getFlight(req , res){
    try {
        const flight = await FlightService.getFlight(req.params.id)
        SuccessResponse.data = flight
        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode).json(ErrorResponse)
    }
}

async function updateSeats(req , res){
    try {
        const response = await FlightService.updateSeats({
            flightId : req.body.flight,
            seats : req.body.seats,
            dec : req.body.dec
        })

        SuccessResponse.data = response

        return res.status(StatusCodes.OK).json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode).json(ErrorResponse)
    }
}

module.exports = {
    createFlight,
    getAllFlights,
    getFlight,
    updateSeats
}

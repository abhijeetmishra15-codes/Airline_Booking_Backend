const { StatusCodes } = require("http-status-codes");
const { error } = require("winston");

const {ErrorResponse} = require('../utils/common');
const AppError = require("../utils/errors/app-error");


function validateCreateRequest(req , res , next){
    if(!req.body.flightNumber || !req.body.airplaneId || !req.body.departureAirportId || !req.body.arrivalAirportId || !req.body.arrivalTime || !req.body.departureTime || !req.body.price || !req.body.totalSeats || !req.body.boardingGate){
        ErrorResponse.message = "something went wrong while creating the Flight";
        ErrorResponse.error =  {explanation : 'required fields are not found in the oncoming request in the correct format'};
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }

    next();
}

function validateUpdateSeatsRequest(req , res , next){
    if(!req.body.flightId){
        ErrorResponse.message = 'Something went wrong while updating flight'
        ErrorResponse.error = new AppError('flightId is not found in correct format in request')
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }

    if(!req.body.seats){
        ErrorResponse.message = 'Something went wrong while updating flight'
        ErrorResponse.error = new AppError('seats not found in correct format in request')
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }
    next()
}

module.exports = {
    validateCreateRequest,
    validateUpdateSeatsRequest
}
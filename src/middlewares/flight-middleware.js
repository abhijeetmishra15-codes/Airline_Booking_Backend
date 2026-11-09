const { StatusCodes } = require("http-status-codes");
const { error } = require("winston");

const {ErrorResponse} = require('../utils/common')


function validateCreateRequest(req , res , next){
    if(!req.body.flightNumber || !req.body.airplaneId || !req.body.departureAirportId || !req.body.arrivalAirportId || !req.body.arrivalTime || !req.body.departureTime || !req.body.price || !req.body.totalSeats || !req.body.boardingGate){
        ErrorResponse.message = "something went wrong while creating the Flight";
        ErrorResponse.error =  {explanation : 'required fields are not found in the oncoming request in the correct format'};
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }

    next();
}

module.exports = {
    validateCreateRequest
}
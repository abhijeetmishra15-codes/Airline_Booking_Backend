const { StatusCodes } = require("http-status-codes");
const { error } = require("winston");

const {ErrorResponse} = require('../utils/common')


function validateCreateRequest(req , res , next){
    if(!req.body.name || !req.body.code || !req.body.cityId || !req.body.address){
        ErrorResponse.message = "something went wrong while creating the airport";
        ErrorResponse.error =  {explanation : 'required fields are not found in the oncoming request in the correct format'};
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }

    next();
}

module.exports = {
    validateCreateRequest
}
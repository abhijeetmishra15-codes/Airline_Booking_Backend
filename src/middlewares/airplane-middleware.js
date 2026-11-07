const { StatusCodes } = require("http-status-codes");
const { error } = require("winston");

const {ErrorResponse} = require('../utils/common')


function validateCreateRequest(req , res , next){
    if(!req.body.modelNumber){
        ErrorResponse.message = "something went wrong while creating the airplane";
        ErrorResponse.error =  {explanation : 'model number is not found in the oncoming request in the correct format'};
        return res.status(StatusCodes.BAD_REQUEST)
        .json(ErrorResponse)
    }

    next();
}

module.exports = {
    validateCreateRequest
}
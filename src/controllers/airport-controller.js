const { StatusCodes } = require('http-status-codes');
const {AirportService} = require('../services');
const { error } = require('winston');
const ErrorResponse = require('../utils/common/error-response');
const { SuccessResponse } = require('../utils/common');

    
async function createAirport(req , res){  
    try {
        const airport = await AirportService.createAirport({
            name : req.body.name,
            code : req.body.code,
            cityId : req.body.cityId,
            address : req.body.address
        });

        return res.status(StatusCodes.CREATED)
                  .json({
                    success : true,
                    message : 'successfully created an airport',
                    data : airport,
                    error : {}
                  })
    } catch (error) {
         return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
         .json({
            success : false,
            message  : 'Something went wrong while creating airport',
            data : {},
            error : error
         })
    }
}

async function getAirports(req , res){
    try {

        const airports = await AirportService.getAirports();
        return res.status(StatusCodes.OK)
        .json({
            ...SuccessResponse,
            data: airports
        })

    } catch (error) {
        return res.status(error.statusCode)
        .json({
            ...ErrorResponse,
            error: error
        })
    }
}

async function getAirport(req , res){
    try {
        const airport = await AirportService.getAirport(req.params.id);
        return res.status(StatusCodes.OK)
        .json({
            ...SuccessResponse,
            data: airport 
        })

    } catch (error) {
        return res.status(error.statusCode)
        .json({
            ...ErrorResponse,
            error: error
        })
    }
}

async function destroyAirport(req, res) {
    try {
        const response = await AirportService.destroyAirport(req.params.id)
        SuccessResponse.data = response
        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode)
        .json(ErrorResponse)
    }
}

async function updateAirport(req , res){
    try {
        const response = await AirportService.updateAirport(req.params.id , req.body);
        SuccessResponse.data = response
        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode)
        .json(ErrorResponse)
    }
}

module.exports = {
    createAirport,
    getAirports,
    getAirport,
    destroyAirport,
    updateAirport
}

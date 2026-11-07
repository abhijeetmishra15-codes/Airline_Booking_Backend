const { StatusCodes } = require('http-status-codes');
const {AirplaneService} = require('../services');
const { error } = require('winston');
const ErrorResponse = require('../utils/common/error-response');
const { SuccessResponse } = require('../utils/common');


/**
 * 
 *POST : /airplanes
 *req-body {modelNumber : 'airbus320' , capacity : 200}
 */
async function createAirplane(req , res){  
    try {
        const airplane = await AirplaneService.createAirplane(req.body);

        return res.status(StatusCodes.CREATED)
                  .json({
                    success : true,
                    message : 'successfully created an airplane',
                    data : airplane,
                    error : {}
                  })
    } catch (error) {
         return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
         .json({
            success : false,
            message  : 'Something went wrong while creating airplane',
            data : {},
            error : error
         })
    }
}

async function getAirplanes(req , res){
    try {

        const airplanes = await AirplaneService.getAirplanes();
        return res.status(StatusCodes.OK)
        .json({
            ...SuccessResponse,
            data: airplanes
        })

    } catch (error) {
        return res.status(error.statusCode)
        .json({
            ...ErrorResponse,
            error: error
        })
    }
}

async function getAirplane(req , res){
    try {

        const airplane = await AirplaneService.getAirplane(req.params.id);
        return res.status(StatusCodes.OK)
        .json({
            ...SuccessResponse,
            data: airplane
        })

    } catch (error) {
        return res.status(error.statusCode)
        .json({
            ...ErrorResponse,
            error: error
        })
    }
}

async function destroyAirplane(req, res) {
    try {
        const response = await AirplaneService.destroyAirplane(req.params.id)
        SuccessResponse.data = response
        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(error.statusCode)
        .json(ErrorResponse)
    }
}

async function updateAirplane(req , res){
    try {
        const response = await AirplaneService.updateAirplane(req.params.id , req.body);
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
    createAirplane,
    getAirplanes,
    getAirplane,
    destroyAirplane,
    updateAirplane
}

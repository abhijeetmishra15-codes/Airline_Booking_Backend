const {StatusCodes} = require('http-status-codes')

const {CityService} = require('../services')
const {ErrorResponse , SuccessResponse} = require('../utils/common')


async function createCity(req , res){  
    try {
        const city = await CityService.createCity(req.body);

        return res.status(StatusCodes.CREATED)
                  .json({
                    success : true,
                    message : 'successfully created a city',
                    data : city,
                    error : {}
                  })
    } catch (error) {
         return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
         .json({
            success : false,
            message  : 'Something went wrong while creating city',
            data : {},
            error : error
         })
    }
}

async function deleteCity(req , res){
    try {
        const response = await CityService.deleteCity(req.params.id)
         SuccessResponse.data = response

         return res.status(StatusCodes.OK)
         .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(ErrorResponse)
    }
}

async function updateCity(req , res){
    try {
        const response = await CityService.updateCity(req.params.id , req.body)
        SuccessResponse.data = response

        return res.status(StatusCodes.OK)
        .json(SuccessResponse)
    } catch (error) {
        ErrorResponse.error = error
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(ErrorResponse)
    }
}


module.exports = {
    createCity,
    deleteCity,
    updateCity
}
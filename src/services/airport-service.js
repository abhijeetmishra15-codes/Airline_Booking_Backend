
const { StatusCodes } = require('http-status-codes')
const {AirportRepository} = require('../repositories')
const AppError = require('../utils/errors/app-error')

const airportRepository = new AirportRepository()

async function createAirport(data){
    try {
        const airport = await airportRepository.create(data)
        return airport
    } catch (error) {
        if(error.name == 'SequelizeValidationError'){
            const explanations = []
            error.errors.forEach((err) => {
                explanations.push(err.message)
            })
            throw new AppError(explanations, StatusCodes.BAD_REQUEST)
        }
    }
}

async function getAirports(){
    try {
        const airports = await airportRepository.getAll();
        return airports;
    } catch (error) {
        throw new AppError('Cannot fetch data of all the airports :' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

async function getAirport(id){
    try {
        const airport = await airportRepository.get(id);
        return airport;
    } catch (error) {
        if(error.statusCode == StatusCodes.NOT_FOUND ){
            throw new AppError('The airport that you have requested is not present:' , StatusCodes.NOT_FOUND)
        }
        throw new AppError('Cannot fetch data of given Airport ID :' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}
async function destroyAirport(id){
    try {
        const response = await airportRepository.destroy(id)
        return response
    } catch (error) {
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The airport that you have requested is not present :' , error.statusCode)
        }
        throw new AppError('Cannot able to delete the airport that you have requested :', StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

async function updateAirport(id , data) {
    try {
        const response = await airportRepository.update(id , data)
        return response
    } catch (error) {
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The airport that you have requested is not present :' , error.statusCode)
        }
        throw new AppError('cannot able to update the airport details that you have requested :' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

module.exports = {
    createAirport,
    getAirports,
    getAirport,
    destroyAirport,
    updateAirport
}
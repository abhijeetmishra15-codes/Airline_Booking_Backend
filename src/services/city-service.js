const {StatusCodes} = require('http-status-codes')

const {CityRepository} = require('../repositories')
const AppError = require('../utils/errors/app-error')

const cityRepository = new CityRepository()

async function createCity(data){
    try {
        const city = await cityRepository.create(data);
        return city
    } catch (error) {
        if(error.name == "SequelizeValidationError"){
            const explanations = []

            error.errors.forEach((err) => {
                explanations.push(err.message)
            })

            throw new AppError(explanations , StatusCodes.BAD_REQUEST)
        }

        throw new AppError('Cannot create a new city Object' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

async function deleteCity(id){
    try {
        const response = await cityRepository.destroy(id)
        return response
    } catch (error) {
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The city That you have requested is not present' , StatusCodes.NOT_FOUND)

        }
        throw new AppError('Cannot able to delete the city that you have requested :' , StatusCodes.INTERNAL_SERVER_ERROR)
    }
}

async function updateCity(id , data){
    try {
        const response = await cityRepository.update(id , data)
        return response
    } catch (error) {
        if(error.statusCode == StatusCodes.NOT_FOUND){
            throw new AppError('The city that you have requested is not present')
        }
        throw new AppError('Cannot able to update the city that you have requested')
    }
}

module.exports = {
createCity,
deleteCity,
updateCity
}
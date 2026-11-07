const { where } = require("sequelize");
const { logger } = require("sequelize/lib/utils/logger");
const AppError = require("../utils/errors/app-error");
const { StatusCodes } = require("http-status-codes");

class CrudRepository{
    constructor(model){
        this.model = model;
    }

    async create(data){
        try {
        const response = await this.model.create(data)
        return response;
        } catch (error) {
            logger.error('Something went wrong in the crud repository: create')
            throw error;
        }
    }

    async destroy(data){
        try {
            const response = await this.model.destroy({
                where: {
                    id : data
                }
            })

            if(!response){
                throw new AppError('Not able to find the resource that you have requested to delete :' , StatusCodes.NOT_FOUND)
            }
        } catch (error) {
            logger.error('Something went wrong in the crud repository : destroy')
        }
    }


    async get(data){
        try {
            const response = await this.model.findByPk(data);
            if(!response){
            throw new AppError('Not able to find the resource' , StatusCodes.NOT_FOUND)
        }
            return response
        } catch (error) {
            logger.error('Something went wrong in the crud repository : get')
            throw error;
        }
    }

    async getAll(){
        try {
            const response = await this.model.findAll();
            return response
        } catch (error) {
            logger.error('Something went wrong in the crud repository : get')
            throw error;
        }
    }

    async update(id , data){
        try {
            const response = await this.model.update(data , {
                where:{
                    id : id
                }
            })

            if(!response){
                throw new AppError('Not able to find the resource that you have requested :' , StatusCodes.NOT_FOUND)
            }
        } catch (error) {
            logger.error('Something went wrong in the crud repository : update')
            throw error
        }
    }
}

module.exports = CrudRepository
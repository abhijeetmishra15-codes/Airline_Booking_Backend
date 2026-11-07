const { where } = require("sequelize");
const { logger } = require("sequelize/lib/utils/logger");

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
        } catch (error) {
            logger.error('Something went wrong in the crud repository : destroy')
        }
    }


    async get(data){
        try {
            const response = await this.model.findByPk(data);
            return response
        } catch (error) {
            logger.error('Something went wrong in the crud repository : get')
        }
    }

    async getAll(){
        try {
            const response = await this.model.findAll();
            return response
        } catch (error) {
            logger.error('Something went wrong in the crud repository : get')
        }
    }

    async update(id , data){
        try {
            const response = await this.model.update(data , {
                where:{
                    id : id
                }
            })
        } catch (error) {
            logger.error('Something went wrong in the crud repository : update')
        }
    }
}

module.exports = CrudRepository
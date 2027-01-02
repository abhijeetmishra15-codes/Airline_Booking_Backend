const CrudRepository = require('./crud-repository')
const {Flight , Airplane , Airport, Sequelize} = require('../models')
const {Sequelize} = require('sequelize')

class FlightRepository extends CrudRepository{
    constructor(){
        super(Flight)
    }

    async getAllFlights(filter , sort){
        const response = await Flight.findAll({
            where : filter,
            order : sort,
            include : [{
                model : Airplane,
                required : true
            },
            {
                model : Airport,
                required : true,
                as : 'departureAirport',
                on : {
                    col1 : Sequelize.where(Sequelize.col("Flight.departureAirportId"), "=" , Sequelize.col("Airport.code"))
                },
                
            }]
        });
        return response;
    }
}

async function updateRemainingSeats(flightId , seats , dec = true){
    if(dec){
            const response = await Flight.decrement('totalSeats' , {by : seats})
            return response
        }
        else{
             const response = await Flight.increment('totalSeats' , {by : seats})
            return response
        }
}

module.exports = FlightRepository
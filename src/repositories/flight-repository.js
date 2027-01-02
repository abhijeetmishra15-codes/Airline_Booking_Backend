const CrudRepository = require('./crud-repository')
const {Flight , Airplane , Airport, Sequelize} = require('../models')
const {Sequelize} = require('sequelize')
const db = require('../models')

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
    await db.sequelize.query(`select * from Flights where Flights.id = ${flightId} for update`)
    const flight = await Flight.findByPk(flightId)
    if(dec){
            const response = await flight.decrement('totalSeats' , {by : seats})
        }
        else{
             const response = await flight.increment('totalSeats' , {by : seats})
        }
        await flight.save()

        return flight
}




module.exports = FlightRepository
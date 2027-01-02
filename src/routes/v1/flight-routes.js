const express = require('express')
const { FlightController } = require('../../controllers')
const {FlightMiddleware} = require('../../middlewares')
const { FlightRepository } = require('../../repositories')

const router = express.Router()

router.post('/' ,FlightMiddleware.validateCreateRequest ,  FlightController.createFlight)
router.get('/' , FlightController.getAllFlights)
router.get('/:id' , FlightController.getFlight)
router.patch('/seats' , FlightMiddleware.validateUpdateSeatsRequest , FlightController.updateSeats)

module.exports = router
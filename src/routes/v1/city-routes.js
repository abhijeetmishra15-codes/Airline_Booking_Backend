const express = require('express')
const { CityController } = require('../../controllers')
const {CItyMiddleware, CityMiddleware} = require('../../middlewares')
const { CityRepository } = require('../../repositories')

const router = express.Router()

router.post('/' , CityMiddleware.validateCreateRequest ,  CityController.createCity)
router.delete('/:id' , CityController.deleteCity)
router.patch('/:id' , CityController.updateCity)

module.exports = router
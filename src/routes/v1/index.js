const express = require('express')
const {InfoController} = require('../../controllers/index')

const router = express.Router()

const airplaneRoutes = require('./airplane-routes')
const cityRoutes = require('./city-routes')

router.use('/airplanes'  , airplaneRoutes)
router.use('/cities' , cityRoutes)
router.use('/airports' , require('./airport-routes'))
router.use('/flights' , require('./flight-routes'))
router.get('/info' , InfoController.info)

module.exports = router
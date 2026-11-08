const express = require('express')
const {PORT} = require('./config')
const {logger} = require('./config')


const apiRoutes = require('./routes')
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use('/api' , apiRoutes)

app.listen(PORT , async () => {
  console.log(`Backend Server Started Successfully on PORT : ${PORT}`)
  logger.info("successfully started the server" , "root" , {})
})
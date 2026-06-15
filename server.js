const express = require('express')
const cors = require('cors')
require ('dotenv').config()

const dashboardRoute = require('./routes/dashboardRoute')
const app = express()

const port = process.env.PORT || 5003  //instance

app.get('/',(req,res)=>{
    res.send('Server is Starting')
})

app.use(cors({
    origin: "http://localhost:5173"
}))
//middleware
app.use(express.json())

app.use('/dashboard',dashboardRoute)


app.listen(port,()=>{
    console.log(`server running on http:localhost:${port}`)
})
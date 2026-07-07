const dotenv = require('dotenv')
dotenv.config()
const express = require('express')         //instead of import we use require which create backend server
const app = express()                      //express app initialized
require('./config/db')                     //tell server about that connection of mangoose is made up in config/db
const AuthRoute = require('./routes/AuthRoute')   //create an end point
const AdminRoute = require('./routes/AdminRoute')
const ProductRoute = require('./routes/ProductRoute')
const UserRoute = require('./routes/UserRoute')
const ContactRoute = require('./routes/ContactRoute')
const OrderRoute = require('./routes/OrderRoute')
const PaymentRoute = require('./routes/PaymentRoute')

const fileUpload = require('express-fileupload')  //image upload
app.use(fileUpload())
app.use(express.static('assets'))

const path = require('path')
app.use('/assets', express.static(path.join(__dirname, 'assets')))  //get image in frontend

const cors = require('cors')
const corsOption = {
    origin: 'http://localhost:3000', 
    methods: 'GET, POST, PUT, DELETE',
    credentials: true
}

app.use(cors(corsOption))
app.use(express.json())
app.use('/api/auth', AuthRoute)  //got a method called use from express where we call authroute

app.use('/api/admin', AdminRoute) //after creating end point we call use method here
app.use('/api/product', ProductRoute)
app.use('/api/user', UserRoute)
app.use('/api/contact', ContactRoute)
app.use('/api/order', OrderRoute)
app.use('/api/payment', PaymentRoute)




// app.get('/', (req, res) => {
//     res.send('This is first API')
// })
// app.get('/about', (req, res) => {
//     res.send('This is API in about section')
// })
// app.post('/register', (req, res) => {
//     res.json('This is post API')
// })


app.listen(5000, () => {
    console.log('Server is running on port 5000')
})
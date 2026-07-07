const mongoose = require('mongoose')

const URL = process.env.MONGO_URL

mongoose.connect(URL)
.then(() => {
    console.log('Connection is done to db')
})
.catch((error) => {
    console.log('Error in connection', error)
})
const express = require('express')
const app = express()
const userRoutes = require('./routes/userRoutes')
const baseRoute = require('./routes/baseRoute')
const mongose = require('mongoose')

app.use(express.json())
app.use('/', baseRoute)
app.use('/user', userRoutes)

connect()
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err))

mongose.connection.on('connected', () => {
  console.log('Connected to MongoDB at', mongose.connection.host, mongose.connection.port, mongose.connection.name);
});


app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

async function connect() {
    await mongose.connect('mongodb://127.0.0.1:27017/movie_db')
}
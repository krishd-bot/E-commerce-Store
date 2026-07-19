const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const dotenv = require("dotenv")
const authRoutes = require('./routes/authRoutes')
const productRoutes = require('./routes/productRoutes')
dotenv.config();

connectDB();

const app = express();

// middleware
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({extended : true}))

// routes
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
// app.use('/api/orders', orderRoutes)
// app.use('/api/payment', paymentRoutes)
// app.use('/api/analytices', analyticesRoutes)

const PORT = process.env.PORT || 5001

app.get('/', (req, res) => {
    res.send("Hello man")
})

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`)
})
const express = require("express")
const app = express()
const connectDB = require('./db')
const dotenv = require('dotenv')
const cors = require("cors");

const { createTask,
    getTasks,
    getOne,
    updatetask,
    deleteTask
} = require('./routes/routesTask')

// load dotenv
dotenv.config()

port = process.env.Port;

//body parser
app.use(express.json());
app.use(cors());
// router Call
app.get('/', getTasks)
app.get('/tasks/:id', getOne)
app.post('/tasks', createTask)
app.put('/tasks/:id', updatetask)
app.delete('/tasks/:id', deleteTask)
//connect to database
connectDB()

app.get('/', (req, res) => {
    res.send("get req success")
})

app.listen(port, () => {
    console.log("Server Running..")
}) 
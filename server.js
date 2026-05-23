const express = require('express');

require('dotenv').config();
const connectDB = require('./src/config/db');
const notesRoutes = require('./src/routes/notesRoutes');






const app = express();
app.use(express.json());
app.use(require('cors')());
app.use('/api/notes', notesRoutes); 


connectDB();



app.listen(3000,(req,res)=>{
    console.log("Server is running on port 3000")
})
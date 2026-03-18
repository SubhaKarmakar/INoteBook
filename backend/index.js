const connectToMongo=require('./db');

const express = require('express')
var cors = require('cors')

connectToMongo();
const app = express();
const port = 5000  //Have changes port number from 3000 to 5000 as the 

app.use(cors())

// Middleware (if needed to parse JSON)
app.use(express.json()); //This is to used when we don't want undefined as a respodns

//Available Routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/notes', require('./routes/notes'))
 
/*app.get('/', (req, res)=>{
  res.send("Hello Subha")
})*/
app.listen(port, () => {
  console.log(`iNoteBook Backend listening at port http://localhost:${port}`)
})


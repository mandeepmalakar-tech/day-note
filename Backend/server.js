// To start the Server and Connect to DB 
require('dotenv').config(); //ENVIRONMENT VARIABLE ACCESS
const app = require('./src/app')
const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Server is runnning on http://localhost:${PORT}`);
})


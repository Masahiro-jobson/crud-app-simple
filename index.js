const express = require ('express')
const app = express()

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})


// whatever client sends the request is 'req'
// whatever server gets the response is 'res'
// '/' means default server
app.get('/', (req, res) => {
    res.send("Hello from Node API");

});
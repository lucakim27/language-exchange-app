console.log('Server-side code running');

const { response } = require('express')
const express = require('express')
const app = express()
const port = 8080

app.get('/', (request, respond) => {
    respond.sendFile('home.html', {root: __dirname })
})

app.get('/room', (request, respond) => {
  respond.sendFile('room.html', {root: __dirname })
})

app.listen(port, error => {
    if (error) {
      return console.error(error);
    }
    return console.log(`server is listening on ${port}`);
});

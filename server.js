const express = require('express')
const path = require('path')
const http = require('http')
const { Server } = require("socket.io");

const app = express()
const server = http.createServer(app)
const io = new Server(server);


// Set static folder
app.use(express.static(path.join(__dirname, 'public')))

// Run when client connec†s
io.on('connection', socket => {
  console.log("New WS Connections...")

  // Welcome current user
  socket.emit('message', 'Welcome to ChatCord!')

  // Boreadcast when a user connects
  socket.broadcast.emit('message', 'A user has joined the chat')

  // Runs when client disconnects
  socket.on('disconnect', () => {
    io.emit('message', 'A user has left the chat')
  })

  // Listen for chatMessage
  socket.on('chatMessage', msg => {
    io.emit('message', msg)
  })
})

const port = 3000 || process.env.PORT


server.listen(port, () => console.log(`Server running on port ${port}`));

const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, userLeave, getRoomUsers } = require('./utils/users')
// ./utils/lists.js
const listUpdate = require('./utils/lists')


const app = express()
const server = http.createServer(app);
const io = socketio(server)


// Set static folder
app.use(express.static(path.join(__dirname, 'public')))

const botName = 'Bot'

// Run when client connects
io.on('connection', socket => {

  socket.on('joinRoom', ({ username, room, roomname }) => {

    const user = userJoin(socket.id, username, room)

    // Joining a room by the language selection
    socket.join(user.room)

    // Welcome current user
    socket.emit('message', formatMessage(botName, `Welcome to ${room} room!`))

    // Broadcast when a user connects
    socket.broadcast
      .to(user.room)
      .emit(
        'message',
        formatMessage(botName, `${user.username} has joined the room`)
      );

    // Update live users and room info
    io.to(user.room).emit('roomUsers', {
      room: user.room,
      users: getRoomUsers(user.room),
      roomname: roomname
    })
  })

  // Listen for chatMessage
  socket.on('chatMessage', msg => {
    const user = getCurrentUser(socket.id)
    io.to(user.room).emit('message', formatMessage(user.username, msg))
  })
  
  // Runs when client disconnects
  socket.on('disconnect', () => {
    const user = userLeave(socket.id)
    
    if (user) {
      io.to(user.room).emit(
        'message',
        formatMessage(botName, `${user.username} has left the room`)
      )
      
      // Update live users and room info
      io.to(user.room).emit('roomUsers', {
        room: user.room,
        users: getRoomUsers(user.room)
      })
    }
  })
  
  // Listen for roomList
  socket.on('roomList', ({roomTitle, username, room}) => {
    const user = userJoin(socket.id, username, room);
    socket.join(user.room)
    io.to(user.room).emit('roomList', listUpdate(roomTitle, user.username, user.room))
  })

})


const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, userLeave, getRoomUsers } = require('./utils/users')

const app = express()
const server = http.createServer(app);
const io = socketio(server)

// Set static folder
app.use(express.static(path.join(__dirname, 'public')))


// Run when client connects
io.on('connection', socket => {

  // Runs when user joins a chat room
  socket.on('joinRoom', ({ username, room, roomname }) => {

    const user = userJoin(socket.id, username, room)

    // Joining a room by the language selection
    socket.join(user.room)

    // Welcome current user
    socket.emit('message', formatMessage('Bot', `Welcome to ${room} main square.`))
    socket.emit('message', formatMessage('Bot', `Click the username to start chatting!`))

    // Broadcast when a user connects
    socket.broadcast
      .to(user.room)
      .emit(
        'message',
        formatMessage('Bot', `${user.username} has joined.`)
      )

    // Update live users and room info
    io.to(user.room).emit('roomUsers', {
      room: user.room,
      users: getRoomUsers(user.room),
      roomname: roomname
    })

    // Update live users DOM inside
    io.to(user.room).emit('DomLiveUsers', getRoomUsers(user.room))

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
        formatMessage('Bot', `${user.username} has left.`)
      )
      
      // Update live users and room info
      io.to(user.room).emit('roomUsers', {
        room: user.room,
        users: getRoomUsers(user.room)
      })
    }

    // Update live users DOM inside
    io.to(user.room).emit('DomLiveUsers', getRoomUsers(user.room))

  })

  // when user clicks Live users radio button
  socket.on('onLiveUsers', () => {
    const user = getCurrentUser(socket.id)

    console.log(getRoomUsers(user.room))

    io.to(user.room).emit('DomLiveUsers', getRoomUsers(user.room))

  })

  socket.on('username_click', clickedUsername => {

    // radio button change to 'Your chat'


    // Don't forget to change to emiting on each room
    socket.emit('username_click_bot', formatMessage('Bot', `Chat with ${clickedUsername} !`))

  })


})


const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

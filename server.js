const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, userLeave, getRoomUsers } = require('./utils/users')
// ./utils/lists.js
const { listUpdate, roomCreated, getRoomList } = require('./utils/lists')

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
    socket.emit('message', formatMessage('Bot', `Welcome to ${room} room!`))

    // Broadcast when a user connects
    socket.broadcast
      .to(user.room)
      .emit(
        'message',
        formatMessage('Bot', `${user.username} has joined the room`)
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
  

  // Runs when user joins a list page
  socket.on('joinList', ({ username, room }) => {

    const user = userJoin(socket.id, username, room);
    socket.join(user.room)
    

    // error that last one copied at the end!
    console.log("joinList!! " + getRoomList() + " " + socket.id)

    // socket.emit('receiveDOM', getRoomList())
    io.to(socket.id).emit('receiveDOM', getRoomList())


  })


  // Runs when user creates a room
  socket.on('createRoom', ({roomTitle, username, room}) => {

    const user = userJoin(socket.id, username, room);
    socket.join(user.room)

    console.log("CreateRoom!! " + socket.id)


    io.to(user.room).emit('joinRoomList', listUpdate(roomTitle, user.username, user.room, socket.id))

  })


  // the room list HTML DOM from client
  socket.on('listDOM', ({ div, username, room, id }) => {


    const user = userJoin(socket.id, username, room);
    socket.join(user.room)

    // save a room in lists.js
    // this error adds room as much as there user is


    // problem here because all the users page adding the new user creating room

    console.log("socket.id: " + socket.id)
    console.log("id: " + id)


    if (socket.id == id) {
      roomCreated(div)
      console.log("roomAdded!! " + getRoomList() + " " + socket.id)
    }


    

    // Error solved
    console.log("listDOM!! " + div + " " + socket.id)


    // emit to client side
    io.to(socket.id).emit('receiveDOM', div)


  })
  

  // Runs when client disconnects
  socket.on('disconnect', () => {
    const user = userLeave(socket.id)
    
    if (user) {
      io.to(user.room).emit(
        'message',
        formatMessage('Bot', `${user.username} has left the room`)
      )
      
      // Update live users and room info
      io.to(user.room).emit('roomUsers', {
        room: user.room,
        users: getRoomUsers(user.room)
      })
    }
  })


})


const PORT = process.env.PORT || 3000;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

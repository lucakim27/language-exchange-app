const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, userLeave, getRoomUsers } = require('./utils/users')
// ./utils/lists.js
const { joinListUser, listUpdate, roomCreated, getRoomList, deleteRoomList, getDictVal } = require('./utils/lists')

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
    

    joinListUser(username)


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

    console.log("socket.id: " + socket.id)
    console.log("id: " + id)

    if (socket.id == id) {
      console.log(getDictVal(username))
      if (getDictVal(username) > 0) {

        io.to(id).emit('overAlert')
        
        return 0
      }
      else {
        console.log("roomAdded!! " + getRoomList() + " " + socket.id)
        console.log(roomCreated(div, username))
      }
    }

    // Error solved
    console.log("listDOM!! " + div + " " + socket.id)

    // emit to client side
    io.to(socket.id).emit('receiveDOM', div)

  })


  socket.on('removeRooms', username => {
    console.log("removeRooms!! " + username)

    console.log(getRoomList())

    console.log(deleteRoomList(username))

    
    // // find elements that contains username inside
    // for (var i=0; i < getRoomList().length; i++) {
    //   console.log(getRoomList()[i])
    //   console.log(getRoomList()[i].length)
    //   // if getRoomList()[i] contains username then store "i" in new array
    //   for (var j=0; j < getRoomList()[i].length; j++) {
    //     console.log(getRoomList()[i][j] + getRoomList()[i][j+1] + getRoomList()[i][j+2] + getRoomList()[i][j+3] + getRoomList()[i][j+4])
    //   }


    // }

    // remove index of elements that are in the new array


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

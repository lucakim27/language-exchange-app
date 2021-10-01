const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, findUser, userLeave, getRoomUsers, addUsers_pair, returnUsers_pair  } = require('./utils/users')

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
      
      // myself
      const user1 = getCurrentUser(socket.id)
      
      // clicked user by myself (user1)
      const user2 = findUser(clickedUsername)
      
      // sending a bot message "Chat with clickedUsername !"
      io.to(user1.id).emit('username_click_bot', formatMessage('Bot', `Chat with ${clickedUsername} !`))
      
      // io.to(user2.id).emit('username_click_bot', formatMessage('Bot', `${user1.username} has sent you a message!`))

      // Save the log that user1 has clicked user2
      addUsers_pair([user1.username, user2.username])

      console.log(returnUsers_pair())
      
    })
    
    
    // detect if i sent clickeduser a message
    socket.on('chatMessage', msg => {

      // we just wanna emit to user1 and user2 by their ID.

      const user1 = getCurrentUser(socket.id)

      console.log(user.username)

      // find a paired username using array checking function


      // Emit message to user1.id which is myself
      io.to(user1.id).emit('message', formatMessage(user.username, msg))

      // Emit message to user2.id which is the paired one with myself
      // io.to(user2.id).emit('message', formatMessage(user.username, msg))

    })
    
    
    
  })
  
  
  const PORT = process.env.PORT || 3000;
  
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

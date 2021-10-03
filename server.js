const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, findUser, userLeave, getRoomUsers, addUsers_pair, returnUsers_pair, check_adundant  } = require('./utils/users')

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
            
      io.to(user.room).emit('DomLiveUsers', getRoomUsers(user.room))
      
    })

    socket.on('onYourChat', () => {

    })
    
    socket.on('username_click', clickedUsername => {
      
      // yourself
      const user1 = getCurrentUser(socket.id)
      
      // clicked user by yourself (user1)
      const user2 = findUser(clickedUsername)
      
      // sending a bot message "Chat with clickedUsername !"
      io.to(user1.id).emit('username_click_bot', formatMessage('Bot', `Chat with ${clickedUsername} !`))
    

      var adundant = false

      for (var i=0; i < returnUsers_pair().length; i++) {
        if (returnUsers_pair()[i].includes(user1.username) == true) {
          adundant = true
        }
        if (returnUsers_pair()[i].includes(user2.username) == true) {
          adundant = true
        }
      }


      console.log(adundant)

      if (adundant == false) {
        addUsers_pair([user1.username, user2.username])
      }


      
      

      

      console.log(returnUsers_pair())
      

    })
    
    
    // detect if you sent clicked user a message
    socket.on('chatMessage', msg => {

      console.log(socket.id)
      
      for (var i=0; i < returnUsers_pair().length; i++) {

        const user1 = getCurrentUser(socket.id)


        console.log(returnUsers_pair())
        console.log(returnUsers_pair()[i].includes(user1.username))
        
        if (returnUsers_pair()[i].includes(user1.username) == true) {

          // make it clear between user1 and user2
          if (returnUsers_pair()[i][0] == user1.username) {
            const user2 = findUser(returnUsers_pair()[i][1])
            io.to(user1.id).emit('message', formatMessage(user1.username, msg))
            io.to(user2.id).emit('message', formatMessage('Bot', `${user1.username} has sent you a message.`))
          }
          else {
            const user2 = findUser(returnUsers_pair()[i][0])
            io.to(user1.id).emit('message', formatMessage('Bot', `${user2.username} has sent you a message.`))
            io.to(user2.id).emit('message', formatMessage(user2.username, msg))
          }

        }

      }
    
    })
    
    
    
  })
  
  
  const PORT = process.env.PORT || 3000;
  
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

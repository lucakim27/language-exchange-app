const path = require('path')
const http = require('http')
const express = require('express')
const socketio = require('socket.io')
// ./utils/messages.js
const formatMessage = require('./utils/messages')
// ./utils/users.js
const { userJoin, getCurrentUser, findUser, userLeave, getRoomUsers  } = require('./utils/users')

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
            
      io.to(user.id).emit('DomLiveUsers', getRoomUsers(user.room))
      
    })

    
    socket.on('username_click', clickedUsername => {
      
      // yourself
      const user1 = getCurrentUser(socket.id)
      
      // clicked user by yourself (user1)
      const user2 = findUser(clickedUsername)
      
      // sending a bot message "Chat with clickedUsername !"
      io.to(user1.id).emit('username_click_bot', formatMessage('Bot', `Chat with ${clickedUsername} !`))
    

    })
    
    
    // detect if you sent clicked user a message, Msg from the input box and username from the URL
    socket.on('chatMessage', ({ msg, username, recent_clicked_user }) => {
      console.log(msg)
      console.log(username)
      console.log(recent_clicked_user)

      const user = findUser(username)
      const clicked_user = findUser(recent_clicked_user)

      console.log(user.id)
      console.log(clicked_user.id)

      io.to(user.id).emit('Yourchat_users_list', recent_clicked_user)
      io.to(clicked_user.id).emit('Yourchat_users_list', username)

      
    })


    socket.on('sendMessagetoBoth', value => {

      console.log("YAY")
      
      console.log(value)

      // heesu - aa
      // 0123456789
      // ban to use "-" in their usernames
      // find out the index of - then value[0:index-1], value[index+1:value.length]
      console.log(value.indexOf("-"))
      console.log(value.substring(0, value.indexOf("-")-1))
      console.log(value.substring(value.indexOf("-")+2, value.length))

      const user1 = findUser(value.substring(0, value.indexOf("-")-1))
      const user2 = findUser(value.substring(value.indexOf("-")+2, value.length))

      const user = getCurrentUser(socket.id)

      if(user.username !== user1) {
        io.to(user.id).emit('username_click_bot', formatMessage('Bot', `Chat with ${user2.username} !`))
      }
      else {
        io.to(user.id).emit('username_click_bot', formatMessage('Bot', `Chat with ${user1.username} !`))
      }




    })
    
    
    
  })
  
  
  const PORT = process.env.PORT || 3000;
  
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))

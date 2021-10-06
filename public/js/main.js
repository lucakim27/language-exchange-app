const { username, room, roomname } = Qs.parse(location.search, { ignoreQueryPrefix: true })
var radios = document.querySelectorAll('input[type=radio][name="select"]')
const chatMessages = document.querySelector('.chat-messages')
const chatForm = document.getElementById('chat-form')
const roomName = document.getElementById('room-name')
const userList = document.getElementById('users')
const inputChat = document.getElementById('msg')
const socket = io()


// -------------------------------------------------------------------------------------------------------------------------------------------------




// Hide input
inputChat.style.visibility = 'hidden'










// -------------------------------------------------------------------------------------------------------------------------------------------------







// Join chatroom
socket.emit('joinRoom', { username, room, roomname })






// Get room and users
socket.on('roomUsers', ({ room, roomname }) => {
  outputRoomName(room, username)
})  





// Message from server
socket.on('message', (message) => {
  outputMessage(message)

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})  






Array.prototype.forEach.call(radios, function(radio) {
  radio.addEventListener('change', changeHandler)
})



socket.on('DomLiveUsers', value => {
  outputLiveUsers(value)
})





// Your chat DOM!!
socket.on("YourchatRadioButton", value => {
  
  // check Your chat in radio button
  document.getElementById("yourchat").checked = true
  
  // clear userlist DOM
  userList.innerHTML = ""
  
  for (var i=0; i < value.length; i++) {
    
    const a = document.createElement('a')
    const br = document.createElement('br')
    
    a.innerText = value[i][0] + " - " + value[i][1]
    
    // a tag sets href attribute
    a.setAttribute('href', '#')
    
    userList.appendChild(a)
    userList.appendChild(br)
    
    
    // when user clicks username in Yourchat Radiobutton
    if(a.addEventListener){
      a.addEventListener('click', function(){
        
        // clear Chat box DOM
        chatMessages.innerHTML = ""
        
        // enable input
        document.getElementById("msg").style.visibility = 'visible'
        
        // emit for sending messages to both
        socket.emit('sendMessagetoBoth', a.innerText)
        
      })
    }
    
  }
  
})





// Message from server when user clicks the username
socket.on('username_click_bot', (message) => {
  outputMessage(message)
  
  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})















// -------------------------------------------------------------------------------------------------------------------------------------------------














// Reloading directs to the home page
window.onbeforeunload = function() { 
  window.setTimeout(function () { 
    window.location = 'http://localhost:3000'
  }, 0)
  
  // necessary to prevent infinite loop, that kills your browser 
  window.onbeforeunload = null
}

























// Detect message from input box DOM then emit to the server
chatForm.addEventListener('submit', (e) => {
  
  // Prevent enter without content
  e.preventDefault()
  
  // Get message text
  let msg = e.target.elements.msg.value;
  
  // Clear input
  document.getElementById("msg").value = ""
  
  // ?
  msg = msg.trim();
  
  // empty msg does nothing
  if (!msg) {
    return false
  }
  
  // Emit message to server
  socket.emit('chatMessage', ({ msg, username }) )
  
})



















function outputMessage(message) {

  // div
  const div = document.createElement('div')
  div.classList.add('message')

  // p(consisted of username, time, text) appended to div
  const p = document.createElement('p')
  p.classList.add('username&time&text')
  p.innerText = message.username
  p.innerHTML += `<span> (${message.time})</span>`
  p.innerHTML += `<span>: ${message.text}</span>`
  div.appendChild(p)

  // send to DOM
  document.querySelector('.chat-messages').appendChild(div);
}





function outputRoomName(room, username) {
  roomName.innerText = username + " in " + room
}






function changeHandler(event, users) {

  // when user clicks 'Live users' radio button
  if ( this.value === 'Liveusers' ) {
    
    // hidden input
    document.getElementById("msg").style.visibility = 'hidden'
    
    socket.emit('onLiveUsers')
    
  }

  // when user clicks 'Your chat' radio button
  else if ( this.value === 'Yourchat' ) {
          
    // clear userlist DOM
    userList.innerHTML = ""

    // hidden input
    document.getElementById("msg").style.visibility = 'visible'

    socket.emit('onYourChat', username)

    


  }  
}








function outputLiveUsers(value) {
  // clear userlist DOM
  userList.innerHTML = ""

  // value looping by user inside
  value.forEach((user) => {

    // creating a tag and br tag as a variable
    const a = document.createElement('a')
    const br = document.createElement('br')

    // a tag innerText is username
    a.innerText = user.username

    // a tag sets href attribute
    a.setAttribute('href', '#')

    
    // shows userlist without myself
    if (username !== user.username) {
      userList.appendChild(a)
      userList.appendChild(br)
    }
    
    // when user clicks username
    if(a.addEventListener){
      a.addEventListener('click', function(){
  
        // clear Chat box DOM
        chatMessages.innerHTML = ""
    
        // enable input
        document.getElementById("msg").style.visibility = 'visible'
  
        // emit to the server with username
        socket.emit('username_click', a.innerText)
  
      })
    }
    
  })
}
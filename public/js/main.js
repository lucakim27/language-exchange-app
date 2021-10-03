const chatForm = document.getElementById('chat-form')
const chatMessages = document.querySelector('.chat-messages')
const roomName = document.getElementById('room-name')
const userList = document.getElementById('users')

// disable input
// document.getElementById("msg").disabled = true
document.getElementById("msg").style.visibility = 'hidden'

// Get username and room from URL
const { username, room, roomname } = Qs.parse(location.search, {
  ignoreQueryPrefix: true,
})

// socket.io variable
const socket = io()

// Join chatroom
socket.emit('joinRoom', { username, room, roomname })

// Get room and users
socket.on('roomUsers', ({ room, roomname }) => {
  console.log(roomname)
  outputRoomName(room, username)
  // outputUsers(users)
})

// Message from server
socket.on('message', (message) => {
  outputMessage(message)

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})

// Detect message from input box DOM then emit to the server
chatForm.addEventListener('submit', (e) => {

  // ?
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
  socket.emit('chatMessage', msg)
})

// Output message to DOM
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

// Footer in DOM
function outputRoomName(room, username) {
  roomName.innerText = username + " in " + room
}

// // Add users to DOM
// function outputUsers(users) {
//   // users.forEach((user) => {
//   //   const a = document.createElement('a')
//   //   a.innerText = user.username
//   //   userList.appendChild(a)
//   // })
// }


// Reloading directs to the home page
window.onbeforeunload = function() { 

  window.setTimeout(function () { 
      window.location = 'http://localhost:3000'
  }, 0)

  // necessary to prevent infinite loop, that kills your browser 
  window.onbeforeunload = null
}


// radio value change detection
var radios = document.querySelectorAll('input[type=radio][name="select"]')

function changeHandler(event, users) {

  // when user clicks Live users radio button
   if ( this.value === 'Liveusers' ) {

    // hidden input
    document.getElementById("msg").style.visibility = 'hidden'

    socket.emit('onLiveUsers')

   }

   // when user clicks Your chat radio button
   else if ( this.value === 'Yourchat' ) {

      alert("We don't support this yet sorry.")

      document.getElementById("users").innerHTML = ""

      socket.emit('onYourChat')


   }  
}


Array.prototype.forEach.call(radios, function(radio) {
   radio.addEventListener('change', changeHandler)
})

socket.on('DomLiveUsers', value => {

  // clear userlist DOM
  document.getElementById("users").innerHTML = ""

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
    if (username != user.username) {
      userList.appendChild(a)
      userList.appendChild(br)
    }
    
    // when user clicks username
    if(a.addEventListener){
      a.addEventListener('click', function(){
  
        // clear Chat box DOM
        chatMessages.innerHTML = ""
  
        // // check "yourchat" in radio button
        // $("input[name=select][value=Yourchat]").prop('checked', true)
  
        // enable input
        // document.getElementById("msg").disabled = false
        document.getElementById("msg").style.visibility = 'visible'
  
        // // clear userlist DOM
        // document.getElementById("users").innerHTML = ""
  
        // emit to the server with a.innerText
        socket.emit('username_click', a.innerText)
  
      })
    }
    
  })


})

// Message from server when user clicks the username
socket.on('username_click_bot', (message) => {
  outputMessage(message)

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})

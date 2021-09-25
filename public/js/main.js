const chatForm = document.getElementById('chat-form')
const chatMessages = document.querySelector('.chat-messages')
const roomName = document.getElementById('room-name')
const userList = document.getElementById('users')

// Get username and room from URL
const { username, room, roomname } = Qs.parse(location.search, {
  ignoreQueryPrefix: true,
})

const socket = io()

// Join chatroom
socket.emit('joinRoom', { username, room, roomname })

// Get room and users
socket.on('roomUsers', ({ room, users, roomname }) => {
  console.log(roomname)
  outputRoomName(room, username)
  outputUsers(users)
})

// Message from server
socket.on('message', (message) => {
  outputMessage(message)

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})

// Message submit
chatForm.addEventListener('submit', (e) => {
  e.preventDefault()

  // Get message text
  let msg = e.target.elements.msg.value;

  // Clear input
  document.getElementById("msg").value = ""

  msg = msg.trim();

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

// Add users to DOM
function outputUsers(users) {
  // userList.innerHTML = 'Live Users\n'
  users.forEach((user) => {
    const li = document.createElement('li')
    li.innerText = user.username
    userList.appendChild(li)
  })
}


// Reloading directs to the home page
window.onbeforeunload = function() { 

  window.setTimeout(function () { 
      window.location = 'http://localhost:3000';
  }, 0)

  // necessary to prevent infinite loop, that kills your browser 
  window.onbeforeunload = null
}

$(document).keydown(function(event) {
  if (event.ctrlKey==true && (event.which == '61' || event.which == '107' || event.which == '173' || event.which == '109'  || event.which == '187'  || event.which == '189'  ) ) {
          event.preventDefault();
       }
      // 107 Num Key  +
      // 109 Num Key  -
      // 173 Min Key  hyphen/underscor Hey
      // 61 Plus key  +/= key
  });
  
  $(window).bind('mousewheel DOMMouseScroll', function (event) {
         if (event.ctrlKey == true) {
         event.preventDefault();
         }
  });
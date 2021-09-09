const chatForm = document.getElementById('chat-form');
const chatMessages = document.querySelector('.chat-messages');
const roomName = document.getElementById('room-name');
const userList = document.getElementById('users');

// Get username and room from URL
const { username, room } = Qs.parse(location.search, {
  ignoreQueryPrefix: true,
});

const socket = io();

// Join chatroom
socket.emit('joinRoom', { username, room });

// Get room and users
socket.on('roomUsers', ({ room, users }) => {
  outputRoomName(room);
  outputUsers(users);
});

// Message from server
socket.on('message', (message) => {
  outputMessage(message);

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

// Message submit
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Get message text
  let msg = e.target.elements.msg.value;

  // Clear input
  document.getElementById("msg").value = ""

  msg = msg.trim();

  if (!msg) {
    return false;
  }

  // Emit message to server
  socket.emit('chatMessage', msg);
});

// Output message to DOM
function outputMessage(message) {
  
  // div
  const div = document.createElement('div');
  div.classList.add('message');

  // p(consisted of username, time, text) appended to div
  const p = document.createElement('p');
  p.classList.add('username&time&text');
  p.innerText = message.username;
  p.innerHTML += `<span> (${message.time})</span>`;
  p.innerHTML += `<span>: ${message.text}</span>`;
  div.appendChild(p);

  // send to DOM
  document.querySelector('.chat-messages').appendChild(div);
}

// Add a room name to DOM
function outputRoomName(room) { 
  roomName.innerText = room + " Room";
}

// Add users to DOM
function outputUsers(users) {
  userList.innerHTML = 'Live Users\n';
  users.forEach((user) => {
    const li = document.createElement('li');
    li.innerText = user.username;
    userList.appendChild(li);
  });
}

// http://localhost:3000/list.html?room=English&username=Heesu
function leave(room, username) {
  console.log(room)
  console.log(username)
  window.location = 'http://localhost:3000/list.html?room=' + room + "&username=" + username
}
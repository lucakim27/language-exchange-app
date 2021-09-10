const roomList = document.querySelector('#rooms')

// getting username and room by url
const { username, room } = Qs.parse(location.search, {
  ignoreQueryPrefix: true,
})

// go back button onClick function
function goback() {
  window.location = '../index.html'
}

// footer
document.querySelector('footer').innerHTML = username + " in " + room

const socket = io();


// create a room with a button onClick function through popup window

function createRooms() {
  var form = document.getElementById("list")
  var div = document.createElement("div")
  var br = document.createElement("br")
  
  // popup window for the room title
  var roomTitle = prompt("Please enter room title", "Room Title")
  
  // cancel then exit on popup window
  if (roomTitle == null) {
    return 0;
  }
  
  // append the room to list.html
  div.appendChild(document.createTextNode(roomTitle))
  div.setAttribute("id", roomTitle)
  form.appendChild(div)
  form.appendChild(br)
  document.getElementById(roomTitle).style.border = "thick solid #0000FF"
  
  // send to server.js
  socket.emit('roomList', roomTitle)
}


// roomList from server
socket.on('roomList', (roomList) => {
    outputRoomList(roomList)
})

// roomList to DOM
function outputRoomList(roomList) {
  console.log(roomList)
}


// // Output message to DOM EXAMPLE!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// function outputMessage(message) {
  
//   // div
//   const div = document.createElement('div');
//   div.classList.add('message');

//   // p(consisted of username, time, text) appended to div
//   const p = document.createElement('p');
//   p.classList.add('username&time&text');
//   p.innerText = message.username;
//   p.innerHTML += `<span> (${message.time})</span>`;
//   p.innerHTML += `<span>: ${message.text}</span>`;
//   div.appendChild(p);

//   // send to DOM
//   document.querySelector('.chat-messages').appendChild(div);
// }

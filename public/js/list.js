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

  // popup window for the room title
  var roomTitle = prompt("Please enter room title", "Room Title")
  
  // cancel then exit on popup window
  if (roomTitle == null) {
    return 0;
  }
 
  // send to server.js
  socket.emit('roomList', ({roomTitle, username, room}))
}

// roomList from server to DOM
socket.on('roomList', ({roomTitle, username, room}) => {
  var form = document.getElementById("list")
  var div = document.createElement("div")
  var br = document.createElement("br")

  div.appendChild(document.createTextNode(roomTitle + " by " + username))
  div.setAttribute("id", roomTitle)
  form.appendChild(div)
  form.appendChild(br)
  document.getElementById(roomTitle).style.border = "thick solid #0000FF"
})

var roomAmount = 0
const socket = io();
const roomList = document.querySelector('#rooms')
var form = document.getElementById("list")

// getting username and room by url
const { username, room } = Qs.parse(location.search, {
  ignoreQueryPrefix: true,
})

// footer
document.querySelector('footer').innerHTML = username + " in " + room

// Remove the room button onClick function
function removeRooms() {
  alert("The room has removed.")
  roomAmount--
  // extract except the room the user made, how?

  // remove all the things inside in form
  console.log(form.innerHTML)
  form.innerHTML = "<br>"

  // then put the extracted one inside

}

// create a room with a button onClick function through popup window
function createRooms() {

  if (roomAmount === 1) {
    alert("You've already created a room.")
    return 0
  }

  // popup window for the room title
  var roomTitle = prompt("Please enter room title", "Room Title")
  
  // cancel then exit on popup window
  if (roomTitle == null) {
    return 0
  }

  // send to server.js
  socket.emit('roomList', ({roomTitle, username, room}))

  // creating room limitation
  roomAmount++
}

// roomList from server to DOM
socket.on('roomList', ({roomTitle, username, room}) => {
  var div = document.createElement("div")
  var br = document.createElement("br")

  div.appendChild(document.createTextNode("'" + roomTitle + "' by '" + username + "'"))
  div.setAttribute("id", roomTitle)
  div.addEventListener('click', function (event) {
    window.location = 'http://localhost:3000/room.html?room=' + room + "&username=" + username + "&roomname=" + roomTitle
  })

  form.appendChild(div)
  form.appendChild(br)
  document.getElementById(roomTitle).style.border = "thick solid #0000FF"
})

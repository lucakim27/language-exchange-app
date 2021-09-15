var roomAmount = 0
const socket = io()
const roomList = document.querySelector('#rooms')
var form = document.getElementById("list")
var local_roomTitle = ""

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
  console.log(local_roomTitle)
  // remove all the things inside in form
  console.log(form.innerHTML)
  var elem = document.getElementById(local_roomTitle);
  elem.parentNode.removeChild(elem);
  // then put the extracted one inside
  console.log(form.innerHTML)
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
  socket.emit('joinRoomList', ({roomTitle, username, room}))

  // creating room limitation
  roomAmount++
}

// roomList from server to DOM
socket.on('joinRoomList', ({roomTitle, username, room}) => {

  local_roomTitle = roomTitle

  // create a div tag which will be a child appending to the form
  var div = document.createElement("div")
  div.appendChild(document.createTextNode("'" + roomTitle + "' by '" + username + "'"))
  div.setAttribute("id", roomTitle)
  div.addEventListener('click', function (event) { window.location = 'http://localhost:3000/room.html?room=' + room + "&username=" + username + "&roomname=" + roomTitle })
  form.appendChild(div)
  document.getElementById(roomTitle).style.border = "thick solid #0000FF"

  // send the form HTML DOM to server


  // reset the form HTML DOM
  form.innerHTML = ""

  // get the form HTML DOM from server


})

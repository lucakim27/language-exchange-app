const roomList = document.querySelector('#rooms');

// getting username and room by url
const { username, room } = Qs.parse(location.search, {
    ignoreQueryPrefix: true,
});

// footer
document.querySelector('footer').innerHTML = username + " in " + room

const socket = io();

// // roomList from server
// socket.on('roomList', (roomList) => {
//     outputRoomList(roomList)

//   // Automatically room list scrolls down
//   roomList.scrollTop = roomList.scrollHeight;
// })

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
  socket.emit('roomList', roomTitle);
}

// go back button onClick function
function goback() {
  window.location = '../index.html'
}

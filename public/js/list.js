const roomList = document.querySelector('#rooms');

// getting username and room by url
const { username, room } = Qs.parse(location.search, {
    ignoreQueryPrefix: true,
});

// footer
document.querySelector('footer').innerHTML = username + " in " + room + " room"

const socket = io();

// roomList from server
socket.on('roomList', (roomList) => {
    outputRoomList(roomList)

  // Automatically room list scrolls down
  roomList.scrollTop = roomList.scrollHeight;
})

// roomList submit
roomList.addEventListener('submit', (e) => {
    e.preventDefault();
  
    // Get roomList
    let msg = e.target.elements.msg.value;
  
    msg = msg.trim();
  
    if (!msg) {
      return false;
    }
  
    // Emit roomList to server
    socket.emit('chatMessage', msg);
  });


// needs to be connected to the server.js
function createRooms() {
    var form = document.getElementById("rooms")
    var div = document.createElement("div")
    var br = document.createElement("br")

    // popup window
    var roomTitle = prompt("Please enter room title", "Room Title")

    // cancel then exit on popup window
    if (roomTitle == null) {
        return 0;
    }

    // address to the room
    window.location = 'http://localhost:3000/room.html'

    // append the room to the list.html
    div.appendChild(document.createTextNode(roomTitle))
    div.setAttribute("id", roomTitle)
    form.appendChild(div)
    form.appendChild(br)
    document.getElementById(roomTitle).style.border = "thick solid #0000FF"
}

function goback() {
    window.location = '../index.html'
}

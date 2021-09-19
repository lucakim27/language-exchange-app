const socket = io()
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

}

// Join List
socket.emit('joinList', ({ username, room }))



// create a room with a button onClick function through popup window
function createRooms() {

  // popup window for the room title
  var roomTitle = prompt("Please enter room title", "Room Title")
  
  // cancel then exit on popup window
  if (roomTitle == null) {
    return 0
  }

  // send to server.js
  socket.emit('createRoom', ({roomTitle, username, room}))

}

// roomList from server to DOM
socket.on('joinRoomList', ({roomTitle, username, room, id}) => {

  // create a div tag which will be a child appending to the form
  const div = roomTitle + " by " + username
  console.log(div)
  console.log(id)
  // var div = document.createElement("div")
  // div.appendChild(document.createTextNode(roomTitle + " by " + username))
  // div.setAttribute("id", roomTitle)
  // div.addEventListener('click', function (event) { window.location = 'http://localhost:3000/room.html?room=' + room + "&username=" + username + "&roomname=" + roomTitle })

  // send the form HTML DOM to server
  socket.emit('listDOM', ({ div, username, room, id }))
    
})

// The form HTML DOM from server
socket.on('receiveDOM', div => {

  // array
  if (typeof div == 'object') {

    for (var i=0; i < div.length; i++) {

      var div1 = document.createElement("div")
      var br1 = document.createElement("br")
      var br2 = document.createElement("br")

      div1.appendChild(document.createTextNode(div[i]))
      form.appendChild(div1)
      form.appendChild(br1)
      form.appendChild(br2)

    }

  }

  // string
  else if (typeof div == 'string') {
    
      var div1 = document.createElement("div")
      var br1 = document.createElement("br")
      var br2 = document.createElement("br")
    
      div1.appendChild(document.createTextNode(div))
      form.appendChild(div1)
      form.appendChild(br1)
      form.appendChild(br2)

  }

})

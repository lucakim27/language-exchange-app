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
  
  // emit the username to the server
  socket.emit('removeRooms', username)

  alert("The room has removed.")

}

















// Join List
socket.emit('joinList', ({ username, room }))


// create a room with a button onClick function through popup window
function createRooms() {

  // popup window for the room title
  var roomTitle = prompt("Please enter room title", "Room Title")
  
  console.log(username)

  // cancel then exit on popup window
  if (roomTitle == null) {
    return 0
  }
  // if the room title exactly matches with username then alert and exit
  else if (roomTitle == username) {
    alert("The room title should'nt be same with your username.")
    return 0
  }

  // send to server.js
  socket.emit('createRoom', ({roomTitle, username, room}))
}

// roomList from server to DOM
socket.on('joinRoomList', ({roomTitle, username, room, id}) => {

  // create a div tag which will be a child appending to the form
  const div = roomTitle + " / " + username
  console.log(div)
  console.log(id)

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


// Room Limit
socket.on('overAlert', () => {
  alert("You can only create one.")
})


// Reloading directs to the home page
window.onbeforeunload = function() { 

  window.setTimeout(function () { 
      window.location = 'http://localhost:3000';
  }, 0)

  // necessary to prevent infinite loop, that kills your browser 
  window.onbeforeunload = null
}

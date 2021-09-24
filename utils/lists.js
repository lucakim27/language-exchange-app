// contains "roomTitle / username"
var rooms = []


// contains "username: roomNumber"
var dictOfroomCapability = []


function joinListUser(username) {
  dictOfroomCapability[username] = 0
}
  
function listUpdate(roomTitle, username, room, id) {
  return { roomTitle, username, room, id }
}

function roomCreated(htmlElement, username) {

  dictOfroomCapability[username] = (dictOfroomCapability[username] + 1) || 1

  rooms.push(htmlElement)
  
  return dictOfroomCapability
}

function getRoomList() {
  return rooms
}

function setRoomList(list) {
  rooms = list
}

function deleteRoomList(username) {

  for (var i=0; i < rooms.length; i++) {
    console.log(rooms[i])

    if (rooms[i].includes(username) == true) {
      return i
    }

  }

  // decreament by the delete button
  dictOfroomCapability[username] = (dictOfroomCapability[username]-1)

}

function getDictVal(username) {
  return dictOfroomCapability[username]
}
  
module.exports = { joinListUser, listUpdate, roomCreated, getRoomList, setRoomList, deleteRoomList, getDictVal }
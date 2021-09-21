
const rooms = []


var dictOfroomCapability = [
  // FirstName: "Chris",
  // "one": 1,
  // 1: "some value"
]


function joinListUser(username) {
  dictOfroomCapability[username] = 0
}
  
function listUpdate(roomTitle, username, room, id) {
  return { roomTitle, username, room, id }
}

function roomCreated(htmlElement, username) {

  dictOfroomCapability[username] = (dictOfroomCapability[username]+1) || 1

  rooms.push(htmlElement)
  
  return dictOfroomCapability
}

function getRoomList() {
  return rooms
}

function deleteRoomList(username) {

  dictOfroomCapability[username] = (dictOfroomCapability[username]-1)

  return dictOfroomCapability
}

function getDictVal(username) {
  return dictOfroomCapability[username]
}
  
module.exports = { joinListUser, listUpdate, roomCreated, getRoomList, deleteRoomList, getDictVal }
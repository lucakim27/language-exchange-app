function listUpdate(roomTitle, username, room, id) {
  return {
    roomTitle,
    username,
    room,
    id
  }
}

const rooms = []

function roomCreated(htmlElement) {
  rooms.push(htmlElement)
}

function getRoomList() {
  return rooms
}

function deleteRoomList(username) {
  return username
}
  
module.exports = { listUpdate, roomCreated, getRoomList, deleteRoomList }
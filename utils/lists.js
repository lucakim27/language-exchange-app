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
  
module.exports = { listUpdate, roomCreated, getRoomList }
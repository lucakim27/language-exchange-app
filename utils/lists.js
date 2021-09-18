function listUpdate(roomTitle, username, room) {
  return {
    roomTitle,
    username,
    room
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
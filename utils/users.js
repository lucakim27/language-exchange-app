const users = []


// Join user to chat
function userJoin(id, username, room) {
  const user = { id, username, room }
  
  users.push(user)
  
  return user
}

// Get current user
function getCurrentUser(id) {
  return users.find(user => user.id === id)
}

// Find user by username
function findUser(username) {
  return users.find(user => user.username === username)
}

// User leaves chat
function userLeave(id) {
  const index = users.findIndex(user => user.id === id)
  
  if (index !== -1) {
    return users.splice(index, 1)[0];
  }
}

// Get room users
function getRoomUsers(room) {
  return users.filter(user => user.room === room);
}


const users_pair = []


function addUsers_pair(array) {
  users_pair.push(array)
}


function returnUsers_pair() {
  return users_pair
}

function check_adundant(users) {
    return users_pair[0]
}




module.exports = {
  userJoin,
  getCurrentUser,
  findUser,
  userLeave,
  getRoomUsers,
  addUsers_pair,
  returnUsers_pair,
  check_adundant
}

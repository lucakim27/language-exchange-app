const { username, room, roomname } = Qs.parse(location.search, { ignoreQueryPrefix: true })
var radios = document.querySelectorAll('input[type=radio][name="select"]')
const chatMessages = document.querySelector('.chat-messages')
const chatForm = document.getElementById('chat-form')
const roomName = document.getElementById('room-name')
const userList = document.getElementById('users')
const inputChat = document.getElementById('msg')
const socket = io()

// recent clicked user in live users
var recent_clicked_user = ""

// your chat, user list
var yourchat_list = []

// your chat, chat content
var yourchat_array = []


// -------------------------------------------------------------------------------------------------------------------------------------------------


// Hide input at first
inputChat.style.visibility = 'hidden'


// -------------------------------------------------------------------------------------------------------------------------------------------------



// Join chatroom
socket.emit('joinRoom', { username, room, roomname })






// Get room and users
socket.on('roomUsers', ({ room, roomname }) => {
  outputRoomName(room, username)
})  


socket.on('popupSlide', (name) => {
  console.log(name)
})



// Message from server
socket.on('message', (msg, userName, recent_clicked_user) => {
  
  console.log(yourchat_array.length)

  if (yourchat_array.length == 0) {
    yourchat_array.push({[userName]: [msg][0], [recent_clicked_user]: ""})
  }
  else {

    var check = false
    var index = 0

    // check if its redundant
    for(var i=0; i < yourchat_array.length; i++) {
      console.log(yourchat_array[i][userName])
      console.log(yourchat_array[i][recent_clicked_user])
      if (yourchat_array[i][userName] == undefined && yourchat_array[i][recent_clicked_user] == undefined) {
        console.log("Both are undefined!")
        check = true
        index = i
        break
      }
    }

    if (check == true) {
      console.log("ADUNDANT!")
      yourchat_array.push({[userName]: [msg][0], [recent_clicked_user]: ""})
    }
    else {
      console.log("YOU SHOULD JUST APPEND VALUES IN IT")
      // yourchat_array.push({[userName]: [msg][0], [recent_clicked_user]: ""})
      yourchat_array[index][userName] += "/" + msg
    }


  }


  

  
  console.log(yourchat_array)

  // Display DOM!!



  // outputMessage(msg, username)

  // Automatically Chatmsg scrolls down
  chatMessages.scrollTop = chatMessages.scrollHeight;
})  






Array.prototype.forEach.call(radios, function(radio) {
  radio.addEventListener('change', changeHandler)
})



socket.on('DomLiveUsers', value => {
  outputLiveUsers(value)
})



// Update your chat user list when user disconnected
socket.on('Yourchat_users_list_disconnected', name => {
  if (yourchat_list.includes(name) == true) {
    const index = yourchat_list.indexOf(name)
    if (index > -1) {
      yourchat_list.splice(index, 1)
    }
  }
}) 



// Your chat DOM!!
socket.on("Yourchat_users_list", name => {

  // adundant check
  if (yourchat_list.includes(name) == false) {
    yourchat_list.push(name)
  }

  
  // check Your chat in radio button
  document.getElementById("yourchat").checked = true
  
  // clear userlist DOM
  userList.innerHTML = ""

  for(var i=0; i < yourchat_list.length; i++) {

    // creating a tag and br tag as a variable
    const a = document.createElement('a')
    const br = document.createElement('br')
  
    // a tag innerText is username
    a.innerText = yourchat_list[i]
  
    // a tag sets href attribute
    a.setAttribute('href', '#')
  
    userList.appendChild(a)
    userList.appendChild(br)
  }
    
  
})





// Highlight a name of the user that youre talking to
socket.on('username_click_highlight', (username) => {



})















// -------------------------------------------------------------------------------------------------------------------------------------------------














// Reloading directs to the home page
window.onbeforeunload = function() { 
  window.setTimeout(function () { 
    window.location = 'http://localhost:3000'
  }, 0)
  
  // necessary to prevent infinite loop, that kills your browser 
  window.onbeforeunload = null
}

























// Detect message from input box DOM then emit to the server
chatForm.addEventListener('submit', (e) => {
  
  // Prevent enter without content
  e.preventDefault()
  
  // Get message text
  let msg = e.target.elements.msg.value;
  
  // Clear input
  document.getElementById("msg").value = ""
  
  // ?
  msg = msg.trim();
  
  // empty msg does nothing
  if (!msg) {
    return false
  }
  
  // Emit message to server
  socket.emit('chatMessage', ({ msg, username, recent_clicked_user }) )
  
})



















function outputMessage(msg, username) {

  // div
  const div = document.createElement('div')
  // div.classList.add('message')

  // p(consisted of username, time, text) appended to div
  const p = document.createElement('p')
  // p.classList.add('username&time&text')
  // p.innerText = message.username
  // p.innerHTML += `<span> (${message.time})</span>`
  // p.innerHTML += `<span>: ${message.text}</span>`

  p.innerText = username + ": " + msg


  div.appendChild(p)

  // send to DOM
  document.querySelector('.chat-messages').appendChild(div);
}





function outputRoomName(room, username) {
  roomName.innerText = username + " in " + room
}






function changeHandler(event, users) {

  // when user clicks 'Live users' radio button
  if ( this.value === 'Liveusers' ) {
    
    // hidden input
    document.getElementById("msg").style.visibility = 'hidden'
    
    socket.emit('onLiveUsers')
    
  }

  // when user clicks 'Your chat' radio button
  else if ( this.value === 'Yourchat' ) {

    // clear userlist DOM
    userList.innerHTML = ""

    for(var i=0; i < yourchat_list.length; i++) {

      // creating a tag and br tag as a variable
      const a = document.createElement('a')
      const br = document.createElement('br')
    
      // a tag innerText is username
      a.innerText = yourchat_list[i]
    
      // a tag sets href attribute
      a.setAttribute('href', '#')
      a.setAttribute('class', 'yourchat_a_tag')
    
      userList.appendChild(a)
      userList.appendChild(br)
    }


  }  
}








function outputLiveUsers(value) {

  // clear userlist DOM
  userList.innerHTML = ""

  // check Your chat in radio button
  document.getElementById("liveusers").checked = true

  // value looping by user inside
  value.forEach((user) => {

    // creating a tag and br tag as a variable
    const a = document.createElement('a')
    const br = document.createElement('br')

    // a tag innerText is username
    a.innerText = user.username

    // a tag sets href attribute
    a.setAttribute('href', '#')
    a.setAttribute('class', 'liveusers_a_tag')

    
    // shows userlist without myself
    if (username !== user.username) {
      userList.appendChild(a)
      userList.appendChild(br)
    }
    
    // when user clicks username
    if(a.addEventListener){
      a.addEventListener('click', function(){
  
        // clear Chat box DOM
        chatMessages.innerHTML = ""
    
        // enable input
        document.getElementById("msg").style.visibility = 'visible'
  
        // emit to the server with username
        socket.emit('username_click', a.innerText)

        recent_clicked_user = a.innerText
  
      })
    }
    
  })
}
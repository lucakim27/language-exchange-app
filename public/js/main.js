const chatForm = document.getElementById('chat-form');

const socket = io();

socket.on('message', message => {
    console.log(message)
    outputMessage(message)
})

// Message submit
chatForm.addEventListener('submit', e => {
    e.preventDefault()

    // Get message text
    const msg = e.target.elements.msg.value

    // Emit message to server
    socket.emit('chatMessage', msg)

    // Message Test
    console.log(msg)
})

// Output message to DOM
function outputMessage(message) {
    const div = document.createElement('div')
    div.classList.add('message')
    div.innerHTML = `Text: ${message}`
    document.querySelector('.chat-messages').appendChild(div)
}
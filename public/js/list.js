const { username, room } = Qs.parse(location.search, {
    ignoreQueryPrefix: true,
});

document.querySelector('footer').innerHTML = username + " in " + room + " room"

// needs to be connected to the server.js
function createRooms() {
    var form = document.getElementById("rooms");
    var div = document.createElement("div");
    var br = document.createElement("br");

    // pop up for room title. http://localhost:3000/room.html?room=English&username=asdfdsag
    var roomTitle = prompt("Please enter room title", "Room Title");

    // address to the room
    var address = "window.location.href = " + 'localhost:3000/room.html?room=' + room + "&username=" + username;  

    div.appendChild(document.createTextNode(roomTitle));
    div.setAttribute("onclick", address);
    form.appendChild(div);
    form.appendChild(br)
}

function goback() {
    window.location = '../index.html';
}

// your chatting users list
const yourchat_list = []

// chat content
const yourchat_array = []

function joinYourchatList(name) {
    yourchat_list.push(name)
}

function joinYourchatArray(array) {
    yourchat_array.push(array)
}

function getYourchatList() {
    return yourchat_list
}

function getYourchatArray() {
    return yourchat_array
}

function disconnectUser(name) {
    if (yourchat_list.includes(name) == true) {
        const index = yourchat_list.indexOf(name)
        if (index > -1) {
            yourchat_list.splice(index, 1)
        }
    }
}

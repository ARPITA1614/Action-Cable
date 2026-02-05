import consumer from "channels/consumer"

const chatChannel = consumer.subscriptions.create("ChatChannel", {
  connected() {
    console.log("Connected")
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
  },

  received(data) {
    const messages= document.getElementById("messages")
    messages.insertAdjacentHTML("beforeend",`<p>${data.message}</p>`)
  },
  speak(message){
    this.perform("speak", {message: message})
  }
});
export default chatChannel
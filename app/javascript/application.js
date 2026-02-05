// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"
import "channels"

import chatChannel from "channels/chat_channel" 
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("chat-input")
  const button = document.getElementById("send-btn")

  button.addEventListener("click", () => {
    if (input.value.trim() === "") return
    chatChannel.speak(input.value)
    input.value = ""
  })
})

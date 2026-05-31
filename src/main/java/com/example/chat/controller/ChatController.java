package com.example.chat.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import com.example.chat.model.ChatMessage;

@Controller
public class ChatController {

	@MessageMapping("/chat.sendMessage")//url for function
	@SendTo("/topic/public")//to which topic to send this one
	public ChatMessage sentMessage(@Payload ChatMessage chatMessage) {
		return chatMessage;
	}
	
	@MessageMapping("/chat.addUser")//when a user added
	@SendTo("/topic/public")//sent the message to all
	public ChatMessage addUser(@Payload ChatMessage chatMessage,
									SimpMessageHeaderAccessor headerAccessor){
		//add username in web socket session
		headerAccessor.getSessionAttributes().put("username", chatMessage.getSender());
		return chatMessage;
		
	}
}



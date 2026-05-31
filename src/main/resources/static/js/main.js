let currentUser = "";
let stompClient=null;
const joinPage = document.getElementById("joinPage");
const chatPage = document.getElementById("chatPage");
const chatBox = document.getElementById("chatBox");

function receiveMessage(payload){
	const message=JSON.parse(payload.body);
	
	const div =
	    document.createElement("div");

	    if(message.type === "JOIN"){

	        div.classList.add("system");

	        div.innerText =
	        message.sender + " joined the chat 🚀";
	    }

	    else if(message.type === "CHAT"){

	        div.classList.add("message");
			div.classList.add("message","sent");
	        div.innerHTML = `
	            <strong>${message.sender}</strong><br>
	            ${message.content}
	        `;
	    }
		
		else if(message.type === "LEAVE"){

		        div.classList.add("system");

		        div.innerText =
		        message.sender + " leaved the chat 🚀";
		    }

	    chatBox.appendChild(div);

	    chatBox.scrollTop =
	    chatBox.scrollHeight;
	}
	
	

function onConnect(){
	const username = document
	  .getElementById("username")
	  .value
	  .trim();
	//subscribe to the public topic for receive
	stompClient.subscribe("/topic/public",receiveMessage);
	
	//tell my username to server
	stompClient.send("/app/chat.addUser",
		{},JSON.stringify({sender:username,type:'JOIN'})
	)}
// JOIN CHAT

function joinChat(){

  const username = document
  .getElementById("username")
  .value
  .trim();

  if(username === ""){
    alert("Please enter your name");
    return;
  }

  
  currentUser = username;

  if(username){
	var socket=new SockJS("/ws");
	stompClient=Stomp.over(socket);
	stompClient.connect({},onConnect);
  }
  joinPage.style.display = "none";
  chatPage.style.display = "flex";

  addSystemMessage(currentUser + " joined the chat 🚀");
}

// SEND MESSAGE

function sendMessage(){

  const input = document.getElementById("messageInput");

  const text = input.value.trim();
  const username = document
  	  .getElementById("username")
  	  .value
  	  .trim();
  
  if(text && stompClient){
  		var chatMessage={
  			sender:username,
  			content:text,
  			type:"CHAT"
  		};
  		stompClient.send(
  			'/app/chat.sendMessage',
  			{},
  			JSON.stringify(chatMessage)
  			
  		);
  		document.querySelector("#messageInput").value="";
  	}


  if(text === ""){
    return;
  }

 
 

  input.value = "";
}

// SYSTEM MESSAGE

function addSystemMessage(text){

  const div = document.createElement("div");

  div.classList.add("system");

  
  div.innerText = text;

  chatBox.appendChild(div);

  chatBox.scrollTop = chatBox.scrollHeight;
}

// LEAVE CHAT

function leaveChat(){

  addSystemMessage(currentUser + " left the chat ❌");

  stompClient.send(
      "/app/chat.addUser",
      {},
      JSON.stringify({
          sender: currentUser,
          type: "LEAVE"
      }))
	  
  setTimeout(()=>{

    chatPage.style.display = "none";
    joinPage.style.display = "flex";
	
	
    document.getElementById("username").value = "";
    document.getElementById("messageInput").value = "";

    chatBox.innerHTML = "";

  },1000);

}

// ENTER KEY SUPPORT

document.addEventListener("keydown",(e)=>{

  if(e.key === "Enter"){

    if(chatPage.style.display === "flex"){
      sendMessage();
    }

  }

});
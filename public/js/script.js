const socket = io();

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const outBtn = document.getElementById("botao");

form.addEventListener("submit", (e) => {
	e.preventDefault();
	if (input.value) {
		socket.emit("chat message", input.value);
		input.value = "";
	}
});

socket.on("chat message", (msg) => {
	loadMessage(msg);
});

socket.on("user connected", (userName) => {
	loadUserStatus(userName, true);
});

socket.on("user disconnected", (userName) => {
	loadUserStatus(userName, false);
});

const disconnecting = () => {
	socket.emit("logout");
	window.location.href = "/login";
};

socket.on("chat load", (msgs) => {
	msgs.reverse().forEach((msg) => loadMessage(msg));
});

outBtn.addEventListener("click", () => {
	if (confirm("Tem certeza que deseja sair?")) {
		disconnecting();
	}
});

const userColors = [
	"user-color-1",
	"user-color-2",
	"user-color-3",
	"user-color-4",
];

const assignedColors = {};
let availableColors = [...userColors];

const getUserColor = (userId) => {
	if (assignedColors[userId]) {
		return assignedColors[userId];
	}

	if (availableColors.length === 0) {
		availableColors = [...userColors];
	}

	const color = availableColors.shift();
	assignedColors[userId] = color;
	return color;
};

loadMessage = (msg) => {
	const item = document.createElement("li");
	const userId = document.getElementById("user_id").value;

	const colorClass = getUserColor(msg.user_id);
	item.classList.add(colorClass);

	if (msg.user_id === userId) {
		item.classList.add("sent-by-user");
	}

	const msgTimestamp = new Date(msg.createdAt).toLocaleString("pt-BR", {
		timeZone: "America/Sao_Paulo",
	});

	item.innerHTML = `<span class="msg-header"><strong>${msg.user_name}</strong></span><span class="msg-time">${msgTimestamp}</span><br>${msg.text}`;
	messages.appendChild(item);
	window.scrollTo(0, document.body.scrollHeight);
};

loadUserStatus = (userName, isConnected) => {
	const statusStr = isConnected ? "entrou" : "saiu";
	const item = document.createElement("li");
	item.classList.add("user-status");
	item.style.textAlign = "center";
	item.style.fontStyle = "italic";
	item.textContent = `${userName} ${statusStr} na conversa`;
	messages.appendChild(item);
	window.scrollTo(0, document.body.scrollHeight);
};

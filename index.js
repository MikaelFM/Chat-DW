import express from "express";
import connectDB from "./config/database.js";
import session from "express-session";
import router from "./routes/routes.js";
import { Server } from "socket.io";
import { createServer } from "node:http";
import { saveMessage, getMessages } from "./controllers/messageController.js";
import sharedSession from "express-socket.io-session";

const app = express();
const server = createServer(app);
const PORT = 3000;
const io = new Server(server);

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const sessionObj = session({
	secret: "secret",
	resave: false,
	saveUninitialized: false,
});

app.use(sessionObj);
app.use(router);

io.on("connection", async (socket) => {
	const sesion = socket.handshake.session;

	if (!sesion || !sesion?.user?._id) {
		return;
	}

	const userId = socket.handshake.session.user._id;
	const userName = socket.handshake.session.user.name;

	socket.on("chat message", async (msg) => {
		const message = await saveMessage(msg, userId, userName);
		io.emit("chat message", message);
	});

	socket.on("logout", () => {
		socket.disconnect(true);
	});

	socket.on("disconnect", () => {
		io.emit("user disconnected", userName);
	});

	if (!socket.recovered) {
		try {
			const messages = await getMessages();
			socket.emit("chat load", messages);
		} catch (e) {
			console.log("Erro ao recuperar mensagens: " + e);
		}
	}

	io.emit("user connected", userName);
});

io.use(
	sharedSession(sessionObj, {
		autoSave: true,
	})
);

connectDB();

server.listen(PORT, "0.0.0.0", () => {
	console.log(`Servidor rodando em http://localhost:${PORT}`);
});

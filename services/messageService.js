import { Message } from "../models/messageModel.js";

export const getMessages = async () => {
	return Message.find().sort({ createdAt: -1 }).limit(20);
};

export const saveMessage = async (text, user_id, user_name) => {
	const message = new Message({ text, user_id, user_name });
	return await message.save();
};

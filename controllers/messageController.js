import * as messagesService from "../services/messageService.js"

export const getMessages = async () => {
    try {
        return await messagesService.getMessages();
    } catch(err) {
       console.log("Não foi possível carregar as mensagens desta conversa");
    }
}

export const saveMessage = async (message, userId, userName) => {
    try {
        return await messagesService.saveMessage(message, userId, userName);
    } catch (err) {
        console.log("erro ao salvar mensagem no BD: " + err);
    }
}
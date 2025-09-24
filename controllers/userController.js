import * as userService from "../services/userService.js"

export const saveUser = async (req, res) => {
    try {
        req.session.user = await userService.saveUser(req.body.username);
        res.redirect("/");
    } catch(err) {
        if (err.code === 11000) {
            req.session.user = await userService.findByName(req.body.username);
            return res.redirect("/");
        }
        res.render('login', { error: `Erro ao salvar usuário no banco: ${err}` });
    }
}
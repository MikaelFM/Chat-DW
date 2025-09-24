export const index = async (req, res) => {
    res.render('index', { user_id: req.session.user._id });
}

export const login = async (req, res) => {
    res.render('login');
}
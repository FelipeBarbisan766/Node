const {Router} = require("express");
const { users } = require("../database/users");
const router = Router();

router.get("/auth/login", (req,res)=>{
    const { login, password } = req.body;
    console.log( login, password);

    userData = users.filter( data => (data.login == login && data.password == password) );
    userData[0].online = true ;
    const id = userData[0].id;
    console.log (userData, id)
    users = users.map(user => {
        if (user.id === id) {
            return { ...user, online: userData[0].online };
        }
        return user;
    });
    
    res.status(200).json(userData);

});

router.get("/auth/logout", (req,res)=>{
    const { login, password } = req.body;
    console.log( login, password);

    userData = users.filter( data => (data.login == login && data.password == password) );
    userData[0].online = false ;
    const id = userData[0].id;
    console.log (userData, id)
    users = users.map(user => {
        if (user.id === id) {
            return { ...user, online: userData[0].online };
        }
        return user;
    });
    
    res.status(200).json(userData);

});

module.exports = router;
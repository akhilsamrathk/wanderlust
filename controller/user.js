const user = require("../models/user.js");

module.exports.signup=async (req, res) => {
    try {
        let { username, email, password } = req.body;
        const newuser = new user({ email, username });
        const reguser = await user.register(newuser, password);
        console.log(reguser);
        req.login(reguser,(err)=>{
            if(err){
                return next(err);
            }
              req.flash("success", "Welcome to Wanderlust!");
              let redirecturl=res.locals.redirectUrl || "/listings";
              res.redirect(redirecturl);
              
        })
      
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
}

module.exports.rendersignupform=(req, res) => {
    res.render("users/signup.ejs");
}

module.exports.renderloginform= (req, res) => {
    res.render("users/login.ejs");
}

module.exports.login=async (req, res) => {
        req.flash("success", "Welcome Back to Wanderlust!");
        const redirectUrl = res.locals.redirectUrl || "/listings";  // fallback if none
        res.redirect(redirectUrl);
}

module.exports.logout=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Your Logged Out");
        res.redirect("/listings");
    })
}

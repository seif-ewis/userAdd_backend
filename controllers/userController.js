var moment = require('moment');
const Info = require("../models/infoSchema");

const user_index_get = (req, res) => {

    Info.find()
    .then((result)=>{
        res.render("index" , {InfoArray: result   , moment:moment});
    })
    .catch((err)=>{
        console.log("error getting the customers info from DB")
    })

    
}

const user_add_get = (req, res) => {
    res.render('user/add');
}

const user_view_get = (req , res) => {
   
    Info.findById(req.params.id)
    .then((result) => {
        res.render("user/view" , {person: result , moment : moment})

    }).catch ((err) => {
        console.log(err);
    });

}

const user_index_post = (req, res) => {
    Info.create(req.body)
    .then(()=>{
        res.redirect("/")
    })
    .catch((err) => {
        console.log(err);
    });    
    
    }

const user_search_post = (req, res) => {
    Info.find({
        $or: [
            {firstName: req.body.searchName},
            {lastName: req.body.searchName}
        ]
    })
    .then((result)=>{
        res.render("user/search", {searchCustomers: result, moment: moment})
    })
    .catch((err) => {
        console.log(err);
    });    
}

const userEdit_edit_get = (req,res) => {
    Info.findById(req.params.id)
    .then((result) => {
        res.render("user/edit" , {person: result })

    }).catch ((err) => {
        console.log(err);
    });
}

const userEdit_index_put = (req,res) => {
    Info.updateOne({_id: req.params.id } , req.body)
    .then(() => {
        res.redirect("/")

    }).catch ((err) => {
        console.log(err);
    });
}

const userDelete_index_delete = (req,res) => {
    Info.deleteOne({ _id: req.params.id }).then(()=>{
        res.redirect("/")
    }).catch((err) => {
        console.log(err)
    })
}

module.exports = {
    user_index_get,
    user_add_get,
    user_view_get,
    user_index_post,
    user_search_post,
    userEdit_edit_get,
    userEdit_index_put,
    userDelete_index_delete
    
}

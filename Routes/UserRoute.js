const express = require("express");
const router = express.Router();
var moment = require('moment');
const Info = require("../models/infoSchema");
const controller = require("../controllers/userController")




// Get Request

router.get('/user/add', controller.user_add_get);



router.get('/', controller.user_index_get);




router.get('/user/:id' , controller.user_view_get);



// Post Request 

router.post('/user/add-user', controller.user_index_post);




router.post('/search', controller.user_search_post);



router.get('/edit-user/:id' , controller.userEdit_edit_get);




// put request 

router.put('/edit-user/:id' , controller.userEdit_index_put);





router.delete('/delete/:id' , controller.userDelete_index_delete)




module.exports = router
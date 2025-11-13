const express = require('express');
const dotenv = require('dotenv');
const mongo = require('mongoose');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
var methooOverride = require('method-override');
app.use(methooOverride('_method'))
const route = require('./Routes/UserRoute')






mongo.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(port, () => {
            console.log(`http://localhost:${port}`)
        });
    })
    .catch((err) => {
        console.log(err);
    });




app.use('/', route)

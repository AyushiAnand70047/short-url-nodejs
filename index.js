require('dotenv').config();
const express = require("express");
const path = require('path');
const urlRoute = require('./routes/url');
const staticRouter = require('./routes/staticRouter.js');
const URL = require('./models/url.js');
const connectToMongoDB = require('./connection.js');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({extended: false}))

connectToMongoDB(process.env.MONGODB_URI)
.then(() => console.log("MongoDb connected"));
app.use('/url', urlRoute);
app.use('/', staticRouter);

app.get('/:id', async (req,res) => {
    const shortId = req.params.id;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, { $push: {
        visitHistory: {
            timestamp: Date.now()
        }
    }})
    res.redirect(entry.redirectURL);
})

app.listen(process.env.PORT, () => console.log("Server started"))
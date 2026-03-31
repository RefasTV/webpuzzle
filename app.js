const express = require('express')
const path = require('path')

// Routers
const gameRouter = require('./routes/game')
const secretRouter = require('./routes/secret')
const obviousRouter = require('./routes/obvious')
const animeiscoolRouter = require('./routes/animeiscool')

// Initialize an app
const app = express()
const PORT = 3000

// Use static folder
// Gives client everything from public folder. 
// Needed for handling and using images and other stuff
app.use(express.static(path.join(__dirname, 'public')))

// Main page -> binding to /
app.get('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, 'private', 'pages', 'index.html'));
});

// Routers
// /game
app.use('/game', gameRouter)

// /secret
app.use('/secret', secretRouter)

// /obvious
app.use('/obvious', obviousRouter)

// /animeiscool
app.use('/animeiscool', animeiscoolRouter)

// If not any of above - 404
app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname, 'private', 'pages', '404.html'));
});

// Init server at port 3000
app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`);
})
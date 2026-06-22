import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.send("you are requesting ")
});

app.get('/srk', (req, res) => {
    res.send ("your are getting info for srk")
})

const port = 3000
app.listen(port, () => console.log(`Server is running on port ${port}`))
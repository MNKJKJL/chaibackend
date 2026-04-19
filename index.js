
require('dotenv').config()
const express =require('express')

const app=express()

const port =4000

app.get('/',(req, res)=>{
    res.send('Hello Worls!')
})

app.get('/twitter',(req,res)=>{
    res.send('achaldotcom')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on a port ${port}`)
})
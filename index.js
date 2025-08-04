const express = require('express') 
const app = express()
const port = 3000

app.use(express.json())



app.get('/',(req,res) =>{
  res.status(200).json({
    status:'Sucesso',
    messagem:'Sejam bem vindos a nossa API!'
  })  
})

app.get('/tarefas',(req,res)=>{})
app.get('/tarefas/:id',(req,res)=>{})
app.post('tarefas',(req,res)=>{})

app.listen(port,()=>{
    console.log(`O servidor está funcionando em http://localhost:${port}`)

})
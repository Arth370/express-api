const express = require('express') 
const app = express()
const port = 3000

const joi = require('joi')

const tarefaSchema = joi.object({
  titulo:joi.string().required().min(3).max(100).messages({
    'string.base':'O título deve ser uma string',
    'string.min':'O título deve ter pelomenos 3 caracteres',
    'string.max':'O título deve ter no máximo 100 caracteres',
    'string.any':'O título é obrigatório'
  }),
  descricao:joi.string().allow("").max(500).messages({
    'string.base':'A descrição deve ser uma string',
    'string.max':'A descrição deve ter no máximo 500 caracteres'
  }),
  concluida:joi.boolean().optional().messages({
    'boolean.base':'O campo concluida deve ser um booleano'
  })
})

app.use(express.json())

app.get('/',(req,res) =>{
  res.status(200).json({
    status:'Sucesso',
    messagem:'Sejam bem vindos a nossa API!'
  })  
})

let tarefa = []
let proximoID = 1

app.get('/tarefas',(req,res)=>{
  res.status(200).json({
    status: 'Sucesso',
    dados: tarefa
  })
})

app.get('/tarefas/:id',(req,res)=>{
  const tarefa = tarefa.find( t => t.id === parseInt(req.params.id));
  if(!titulo){
    return res.status(404).json({
      status:'erro',
      mensagem:'ID não encontrado!'
    })
  }
})

app.post('tarefas',(req,res, next)=>{
  const {error} = tarefaSchema.validate(req.body,{abortEarly:false})
  if(error){
    const erro = new Error(error.details.map((detail) => detail.message).join('; '))
    error.status(400)
    return next(erro)
  }
  const {titulo, descricao} = req.body
  if(!titulo){
    return res.status(400).json({
      status:'erro',
      mensagem:'Titulo é obrigatório!'
    })
  }
  const novaTarefa = {
    id:proximoID++,
    titulo,
    descricao,
    concluida:false,
    criadaEM: new Date()
  }
  tarefa.push(novaTarefa)
  res.status(201).json({
    status:'Criado',
    dados:novaTarefa
  })
})
app.put('/tarefas/:id',(req,res)=>{})
  const tarefaID = tarefa.find( t => t.id === parseInt
    (req.params.id))
    if(!tarefa){
      res.status(404).json({
        status:'erro',
        mensagem:'Tarefa não encontrada!'
      })
      const {titulo,descricao, concluida} = req.body
      if (titulo) tarefaID.titulo = titulo
      if (descricao) tarefaID.descricao = descricao
      if (typeof concluida === 'boolean') tarefaID.concluida = concluida
    }
app.delete('/tarefas/:id',(req,res)=>{
  const tarefaID = tarefa.find(t => t.id === parseInt(req.params.id))
  if(!tarefa){
    return res.status(404).json({
      status:'erro',
      mensagem:'Tarefa não encontrada!'
    })
  }
})

app.use((err,req,res,next)=>{
  console.error(err.stack)
  res.status(err.status || 500).json({
    status:"Erro",
    mensagem: err.message || "Erro interno no serviço"
  })
})

app.listen(port,()=>{
    console.log(`O servidor está funcionando em http://localhost:${port}`)

})
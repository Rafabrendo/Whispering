import bodyParser from 'body-parser'
import express from 'express'

const app = express()

app.use(bodyParser.json())

//all
app.get('/api/v1/whisper', (req, res)=>{
    res.json([])
})

//id
app.get('/api/v1/whisper:id', (req, res)=>{
    const id = parseInt(req.params.id)
    res.json({ id })
})

app.post('/api/v1/whisper', (req, res)=>{
    res.status(201).json(req.body)
})

app.put('/api/v1/whisper:id', (req, res)=>{
    const id = parseInt(req.params.id) //id para fazer o findById
    const dados = req.body.whisper //atualização da blog
    res.sendStatus(200)
})

app.delete('/api/v1/whisper:id', (req, res)=>{
    const id = parseInt(req.params.id)
    //Procura o id e o deleta //Criar função findById
    res.sendStatus(200)
})

export {app}

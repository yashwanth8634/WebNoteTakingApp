import express from 'express';
import path from 'path';
const app = express();
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import fs from 'fs';

app.set('view engine','ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'/public')));

app.get('/',(req,res)=>{
    fs.readdir(`./files`,(err,files)=>{  
        res.render("index",{files:files});
    })  
})

app.post('/create',(req,res)=>{
    fs.writeFile(`./files/${req.body.title.split(' ').map((val)=>{ return val.charAt(0).toUpperCase()+ val.slice(1).toLowerCase()}).join('')}.txt`,req.body.details,(err)=>{
        res.redirect('/')
    });
    
})

app.get('/files/:filename',(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,"utf-8",(err,filedata)=>{
        res.render("show",{filename:req.params.filename,filedata:filedata});
    })
    
})

app.get('/delete/:filename',(req,res)=>{
    fs.unlink(`./files/${req.params.filename}`,(err)=>{
        res.redirect('/')
    })
})








app.listen(3000,()=>{
    console.log("sever running at port 3000")
})



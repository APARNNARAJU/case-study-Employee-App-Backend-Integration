const express= require('express');
const app=new express();
const ejs=require('ejs');
require('dotenv').config();
app.set('view engine','ejs');
const nav=[{
    name:'Home', link:'/api/home'
},{ name:'AddEmployee', link:'/api/form'}]
require('./db/empconnection');
const empapproutes=require('./routes/empapproutes')(nav);
app.use('/api',empapproutes); 
app.set('views',__dirname+'/views')

app.use(express.static('public'))

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on PORT number ${process.env.PORT}`)
})

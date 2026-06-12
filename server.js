
const express = require('express');  // importa la librelia express, que sirve para crear servidores web en node.js 
const app = express(); // crea una aplicacion usasndo express. esa variable app sera el servidor 

app.use(express.json()); // permite que el servidor pueda leer datos en forma JSON enviado desde el cliente 


/**
 GET es como preguntar: ¿Qué hay aquí?     

 POST es como entregar algo:Aquí están mis datos.


  */



//crea una ruta tipo POST llamada /registro 
app.post('/registro', (req, res) => {

  const nombre = req.body.nombre; //toma los datos enviado por el usuario
  const mensaje = req.body.mensaje; //toma los datos enviado por el usuario 
   
  //despues responde con un JSON

  res.json({
    estado: "Datos recibidos",
    nombre: nombre,
    mensaje: mensaje
  });

});
//O sea: /incidencia no está hecha para abrirse en el navegador, sino para enviar datos.
app.post('/incidencia',(req, res)=> {
 
  const tipo = req.body.tipo;
  const descripcion = req.body.descripcion;

  res.json({
    mensaje: "incidencia registrada",
    tipo: tipo,
    descripcion: descripcion
  })



});


app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});
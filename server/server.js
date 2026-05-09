import express from ('express');

const app =express();
app.get('/',(req, res) => {
    res.send({message: "helloworld"});

}) 
app.listen(8000, () => console.log(`server is runnning on port 8000`))
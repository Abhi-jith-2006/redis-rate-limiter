const express = require ('express');
const rateLimiter = require('./src/middlewares/rateLimiter');

const app = express();


app.use(
  rateLimiter({
    limit: 3, windowMs: 10000
  })
);

app.get('/' , (req , res) => {
  return res.json({message: "ok"})
})

app.listen(3000 , () => {
  console.log('listening at port 3000')
})
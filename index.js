import express from 'express';

// ES modulでパスを利用する
import path from 'path';

const app = express();

// ES modulでディレクトリ情報を取得 __dirname
const __dirname = import.meta.dirname;
console.log(__dirname);

app.use(express.urlencoded({ extended: false}));
app.use(express.static(path.join(__dirname, "public")));


// app.get('/', (req, res) => {
//     // console.log(req);
//   res.send('<h1>トップページ!!</h1>')
// })

app.post('/api/v1/quiz', (req, res) => {
  const answer = req.body.answer;
  if (answer === "2") {
    // res.send("正解");
    res.redirect("/correct.html");
  }else{
    // res.send("不正解");
    res.redirect("/wrong.html");
  }
  res.send(answer);
})

app.get('/api/v1/users', (req, res) => {
  res.send({
    name: "Mike",
    age: 30,
  })
})

app.listen(3000, function(){
    console.log("I'm running!");
})


// console.log("最終行");
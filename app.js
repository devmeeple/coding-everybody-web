const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// 미들웨어를 사용하여 index.html 파일을 오픈
// template engine을 적용하면 app.get으로 변경
app.use(express.static(path.join(__dirname, 'public')));

// JSON 형식의 요청 본문을 파싱하기 위해 사용
app.use(express.json());

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});

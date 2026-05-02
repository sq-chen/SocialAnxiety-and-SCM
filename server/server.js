const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const app = express();

/** 与服务器上真实文件夹一致；其下为 main_data（上传的 CSV）。默认与推荐部署路径一致。 */
const EXPERIMENT_DATA_ROOT = 'C:/SocialAnxiety';
const port = 3000;

const cors = require('cors');
app.use(cors());

const mainDataDir = path.join(EXPERIMENT_DATA_ROOT, 'main_data');
if (!fs.existsSync(mainDataDir)) {
  fs.mkdirSync(mainDataDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, mainDataDir);
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

app.post('/uploadCSV', upload.single('csvFile'), (req, res) => {
  console.log('File received:', req.file && req.file.path);
  res.send('文件上传成功!');
});

// 静态文件：与 server.js 同级的上一级目录下的 public（解压后勿拆散 server 与 public）
const staticPath = path.join(__dirname, '..', 'public');
app.use(express.static(staticPath));

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
  console.log(`数据目录: ${mainDataDir}`);
});

// const express = require('express');
// const app = express();
// require('dotenv').config();

// const usersRouter = require('./routers/users.js');

// app.use(express.json());

// app.use('/api/user', usersRouter);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
// const cors = require('cors');
// app.use(cors()); // Cho phép mọi domain, hoặc cấu hình cụ thể nếu cần

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const usersRouter = require("./routers/users.js");

const app = express();

// Middleware
app.use(cors()); // bật CORS trước
app.use(express.json()); // parse JSON

// Route chính
app.use("/api/user", usersRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

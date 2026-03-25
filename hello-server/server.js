// server.js
const express = require("express");
const app = express();
const PORT = 5000;

// Home route
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>🌟 Hello Server 🌟</title>
        <style>
          body {
            margin: 0;
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #f6d365, #fda085);
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            flex-direction: column;
            text-align: center;
          }
          h1 {
            font-size: 60px;
            margin: 20px 0;
            text-shadow: 2px 2px 8px #333;
          }
          p {
            font-size: 24px;
            margin: 10px 0;
            text-shadow: 1px 1px 4px #222;
          }
          a {
            display: inline-block;
            margin-top: 20px;
            padding: 15px 30px;
            background: #ff6f61;
            color: white;
            text-decoration: none;
            font-size: 20px;
            border-radius: 12px;
            transition: 0.3s;
          }
          a:hover {
            background: #ff3b2f;
            transform: scale(1.1);
          }
        </style>
      </head>
      <body>
        <h1>🌟 Welcome to Hello Server! 🌟</h1>
        <p>Click below to explore routes</p>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/hello">Say Hello</a>
      </body>
    </html>
  `);
});

// About route
app.get("/about", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>About</title>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #89f7fe, #66a6ff);
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            flex-direction: column;
            text-align: center;
          }
          h1 {
            font-size: 50px;
            text-shadow: 2px 2px 8px #000;
          }
          p {
            font-size: 22px;
            margin-top: 15px;
          }
          a {
            margin-top: 25px;
            padding: 12px 25px;
            background: #ff6f61;
            color: white;
            text-decoration: none;
            border-radius: 10px;
            font-size: 18px;
          }
          a:hover {
            background: #ff3b2f;
          }
        </style>
      </head>
      <body>
        <h1>📚 About This Server</h1>
        <p>Created by Divya – FullStack Enthusiast 💻</p>
        <a href="/">🏠 Home</a>
      </body>
    </html>
  `);
});

// Contact route
app.get("/contact", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Contact</title>
        <style>
          body {
            font-family: 'Verdana', sans-serif;
            background: linear-gradient(to right, #fbc2eb, #a6c1ee);
            color: #333;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            flex-direction: column;
            text-align: center;
          }
          h1 {
            font-size: 55px;
            color: #ff4d6d;
            text-shadow: 2px 2px 5px #000;
          }
          p {
            font-size: 22px;
            margin: 10px 0;
          }
          a {
            margin-top: 20px;
            padding: 12px 30px;
            background: #4caf50;
            color: white;
            text-decoration: none;
            font-size: 18px;
            border-radius: 12px;
          }
          a:hover {
            background: #3e8e41;
          }
        </style>
      </head>
      <body>
        <h1>📞 Contact Me</h1>
        <p>Email: divya.mahi077.com</p>
        <p>Phone: +916789563865</p>
        <a href="/">🏠 Home</a>
      </body>
    </html>
  `);
});

// Hello route
app.get("/hello", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>Hello</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            background: linear-gradient(to right, #ff9a9e, #fad0c4);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            text-align: center;
          }
          h1 {
            font-size: 70px;
            color: #fff;
            text-shadow: 3px 3px 8px #000;
          }
          a {
            display: inline-block;
            margin-top: 30px;
            padding: 15px 25px;
            background: #2196f3;
            color: white;
            text-decoration: none;
            border-radius: 10px;
            font-size: 20px;
          }
          a:hover {
            background: #0b7dda;
          }
        </style>
      </head>
      <body>
        <h1>👋 Hello, Visitor!</h1>
        <a href="/">🏠 Home</a>
      </body>
    </html>
  `);
});

// 404 fallback route
app.use((req, res) => {
  res.status(404).send(`
    <html>
      <head>
        <title>404 Not Found</title>
        <style>
          body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(to bottom, #ff758c, #ff7eb3);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            color: white;
            text-align: center;
          }
          h1 {
            font-size: 70px;
            text-shadow: 3px 3px 6px #000;
          }
          a {
            display: inline-block;
            margin-top: 20px;
            padding: 15px 25px;
            background: #333;
            color: white;
            text-decoration: none;
            border-radius: 10px;
          }
        </style>
      </head>
      <body>
        <h1>⚠️ 404 Page Not Found!</h1>
        <a href="/">🏠 Go Home</a>
      </body>
    </html>
  `);
});

// Start server
app.listen(PORT, () => {
  console.log(`🌈 Server running on http://localhost:${PORT}`);
});
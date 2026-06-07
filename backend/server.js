const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());


// DATABASE

const db = mysql.createConnection({

  host:"localhost",
  user:"root",
  password:"",
  database:"task_manager",

});



// ======================
// REGISTER
// ======================

app.post("/register", async (req,res)=>{

  const {name,email,password} =
    req.body;

  const hashedPassword =
    await bcrypt.hash(password,10);

  const sql =
    "INSERT INTO users(name,email,password) VALUES(?,?,?)";

  db.query(
    sql,
    [name,email,hashedPassword],
    (err,result)=>{

      if(err){

        res.send(err);

      }else{

        res.send("User Registered");

      }

    }
  );

});



// ======================
// LOGIN
// ======================

app.post("/login",(req,res)=>{

  const {email,password} = req.body;

  console.log("Email:", email);
  console.log("Password:", password);

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(sql,[email],async(err,result)=>{

    console.log("Result:", result);

    if(result.length === 0){
      return res.send({
        message:"User not found",
      });
    }

    const user = result[0];

    console.log("DB Password:", user.password);

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    console.log("Password Match:", validPassword);

    if(!validPassword){
      return res.send({
        message:"Wrong Password",
      });
    }

    res.send({
      user
    });

  });

});
// ======================
// GET USER TASKS
// ======================

app.get("/tasks/:userId", (req, res) => {

  const sql =
    "SELECT * FROM tasks WHERE user_id=?";

  db.query(
    sql,
    [req.params.userId],
    (err, result) => {

      if (err) {

        res.send(err);

      } else {

        res.send(result);

      }

    }
  );

});

// ======================
// ADD TASK
// ======================

app.post("/tasks",(req,res)=>{

  const {
    title,
    status,
    user_id
  } = req.body;

  const sql =
    "INSERT INTO tasks(title,status,user_id) VALUES (?,?,?)";

  db.query(
    sql,
    [
      title,
      status,
      user_id
    ],
    (err,result)=>{

      if(err){

        res.send(err);

      }else{

        res.send("Task Added");

      }

    }
  );

});



// ======================
// DELETE TASK
// ======================

app.delete("/tasks/:id",(req,res)=>{

  const sql =
    "DELETE FROM tasks WHERE id=?";

  db.query(
    sql,
    [req.params.id],
    (err,result)=>{

      if(err){

        res.send(err);

      }else{

        res.send("Deleted");

      }

    }
  );

});



// ======================
// UPDATE TASK
// ======================

// UPDATE TASK
app.put("/tasks/:id",(req,res)=>{

  const { title, status } =
    req.body;

  const sql =
    "UPDATE tasks SET title=?, status=? WHERE id=?";

  db.query(
    sql,
    [
      title,
      status,
      req.params.id
    ],
    (err,result)=>{

      if(err){

        res.send(err);

      }else{

        res.send("Task Updated");

      }

    }
  );

});


app.listen(5000,()=>{

  console.log("Server Running");

});
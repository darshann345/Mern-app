const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const UserModel = require("./models/Users")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://darshann679596_db_user:563101@cluster0.cxhvh0e.mongodb.net/Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err))

// GET ALL USERS
app.get("/", (req, res) => {
  UserModel.find()
    .then(users => res.json(users))
    .catch(err => res.json(err))
})

// GET SINGLE USER
app.get("/getUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findById(id)   
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.get("/searchUser/:name", (req,res) => {
  const name = req.params.name;
  UserModel.find({name:name})
  .then(user => res.json(user))
  .catch(err => res.json(err))
})

app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndUpdate({_id:id}, {
    name:req.body.name, 
    email:req.body.email, 
    age:req.body.age})
  .then(user => res.json(user))
  .catch(err => res.json(err))


})

// CREATE USER
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})

app.delete("/deleteUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndDelete(id)
    .then(user => res.json(user))
    .catch(err => res.json(err))
})


app.listen(3001, () => {
  console.log("Server is Running on port 3001")
})
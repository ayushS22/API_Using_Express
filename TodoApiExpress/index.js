const express = require('express')
const users = require('./MOCK_DATA.json')//require /import dummy json data
const fs = require('fs')
const app = express()
const PORT = 8000

//middleware
app.use(express.urlencoded({extended:false}));//jab bhi koi data ayega/add karoge toh usko mere liye body me dalne ka kaam karega

// Route - If a user makes a GET request to /users, respond with HTML Page (render karo)
app.get('/users',(req,res)=>{//listens for GET requests at /users.
  const html = `
    <ul>
    ${users.map((user)=>`<li>${user.first_name}</li>`

    ).join("")}
    </u>
  `;
  res.send(html);
});


//REST API
// Route - If a user makes a GET request to /api/users, respond with JSON data
app.get('/api/users',(req , res)=>{
    return res.json(users);
})

app.get('/api/users/:id',(req,res)=>{
    //pahlay es id ko get karo jo user dalega get karne ke time
    const id = Number(req.params.id); //yaha pe const id hay ye ek string hay toh number me convert karlo
    //ab es id ko find karo JSON wali file me
    const user = users.find((user)=> user.id === id);
    return res.json(user);
});



app
.route("/api/users/:id")
.get((req,res)=>{
     const id = Number(req.params.id); 
    const user = users.find((user)=> user.id === id);
    return res.json(user);
})
.patch((req,res)=>{
    //Edit user with id
    //return res.json({status: "Pending"});
    const id = Number(req.params.id);
  const body = req.body;

  // find user by id
  const user = users.find(user => user.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  // update only provided fields
  Object.assign(user, body);

  // save updated users array
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
    if (err) {
      return res.status(500).json({ error: "Error updating user" });
    }
    return res.json({ status: "Success", user });
  });
})
.delete((req,res)=>{
    //delete user with id
    //return res.json({status:"Pending"});
    const id = Number(req.params.id);

  // find the user object
  const user = users.find(u => u.id === id);

  // if user not found
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  // remove that user from array using its index
  users.splice(users.indexOf(user), 1);

  // save updated users array
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
    if (err) {
      return res.status(500).json({ error: "Error deleting user" });
    }
    return res.json({ status: "Success", message: `User ${id} deleted` });
  });
});

app.post('/api/users',(req,res)=>{
    //create new user
    const body = req.body;//It takes the data sent by the client (frontend) in the request body(body object hay) and stores it in a variable called body
    //console.log("Body",body);
    users.push({...body, id: users.length+1});
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{//fs.writeFile → saves data into a file.

// users is an array (JavaScript object).

// But files cannot directly store objects — they store text.

// JSON.stringify(users) → converts your JavaScript array/object into a JSON string (text format).
       return res.json({status:"Success",id: users.length}); 
    });
    
});




app.listen(PORT,(req,res)=>{
    console.log(`Server started at port ${PORT}`)
});

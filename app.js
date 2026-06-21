const express  = require("express");
const app = express();
const port = 8000;
app.use(express.json());


let users = [];
let nextId = 1

app.get("/users",(req,res)=>{
    res.json(users)
})

 // add single user at once
app.post("/users",(req,res)=>{
    const {name, email, age, city} = req.body;
    if(!name || !email || !age || !city){
        return res.status(400).json({
            "msg"  : "All fields are required"
        })
    }

    const user = {
        id : nextId++,
        name,
        email,
        age,
        city
    }
    users.push(user);    

    res.status(201).json({
        "msg" : "new user created",
        user
    });
})

 // add multiple users at once
app.post("/users/bulk", (req,res)=>{
    const newUsers = req.body;
    
  if(!Array.isArray(newUsers)){
    return res.status(400).json({
        msg : "Please send an array of users"
    });
}

    newUsers.forEach(user => {
        users.push(
            {
                id : nextId++,
            ...user
            }
        )
        
    });

    res.status(201).json({
        "msg" : "users created successfully",
        users : newUsers
    })

})

//get single user by id

app.get("/users/:id",(req,res)=>{
    const id = Number(req.params.id);    
    const user = users.find(user => user.id === id);
    
    if(!user){
       return res.status(404).json({
            "msg" : "user not found"
        })
    }

    res.json(user);

})

// update user

app.put("/users/:id", (req,res)=>{
    const id = Number(req.params.id);    
    const user = users.find(user => user.id === id);
    
    if(!user){
       return res.status(404).json({
            "msg" : "user not found"
        })
    }

    const {name,email,age,city} = req.body;
    if(!name || !email || !age || !city ){
        return res.status(400).json({
            "msg"  : " all fields are required"
        });
    }    
      user.name = name ;
      user.age= age;
      user.email = email;
      user.city = city   

    res.json({
        "msg" : "user updated successfully",
        user
    })
})

app.patch("/users/:id",(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find(user => user.id === id);

    if(!user){
        return res.status(404).json({
            msg : "user not found"
        });
    }   

    const {name, age, email, city} = req.body;

    if(name) user.name = name;
    if(age) user.age = age;
    if(email) user.email = email;
    if(city) user.city = city;

    res.json({
        msg : "user updated successfully",
        user
    })
})


//delete user
app.delete("/users/:id",(req,res)=>{

     const id = Number(req.params.id);    
    const user = users.find(user => user.id === id);
    
    if(!user){
       return res.status(404).json({
            "msg" : "user not found"
        })
    }

    users = users.filter((user)=> user.id !== id)
    res.json({
        msg : "user deleted"
    })

})

app.listen(port,()=>{
    console.log(`server is listening to port ${port}`);
});



const express = require("express");

const app= express();

app.use(express.json());

let tasks =[];

app.get("/tasks", (req,res) =>{
    res.json(tasks);
});

app.get("/tasks/:id", (req,res) => {
 
    const id= Number(req.params.id);

    const task = tasks.find((task) => task.id  === id);  

    if(!task){
        return res.status(404).json({ message:"Task not found"});
    }
    res.json(task);
});

app.post("/tasks", (req,res) =>{
    const title= req.body.title;  
     if (!title) {
        return res.status(400).json({
            message: "Task title is required"
        });
    }
    const newTask= {
        id: Date.now(),
        title: title,
        completed: false 

    }

    tasks.push(newTask);
    res.status(201).json(newTask); 
})


app.put("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, completed } = req.body;

    if (typeof title !== "string" || typeof completed !== "boolean") {
        return res.status(400).json({
            message: "Title and completed are required"
        });
    }

    task.title = title;
    task.completed = completed;

    res.json(task);
});    


app.patch("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, completed } = req.body;

    if (title !== undefined) {
        task.title = title;
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    res.json(task);
});


app.delete("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(taskIndex, 1);

    res.json({
        message: "Task deleted successfully"
    });
});

app.listen(3000, () => {
     console.log("Todo API running on port 3000");
})


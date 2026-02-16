import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from 'uuid';
import methodOverride from "method-override"
import dotenv from "dotenv";

dotenv.config();

console.log("PORT from .env file: ", process.env.PORT);

const app = express();
const port = process.env.PORT || 8080;



let posts = [
    {
        id: 1,
        title: "Node.js Beginner Guide",
        author: "Subhash",
        content: "Node.js ek JavaScript runtime hai jo server-side applications ke liye use hota hai.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
        createdAt: "2026-02-10"
    },
    {
        id: 2,
        title: "Express.js Routing Explained",
        author: "Subhash",
        content: "Express.js me routing ka use URLs aur APIs handle karne ke liye hota hai.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
        createdAt: "2026-02-12"
    },
    {
        id: 3,
        title: "HTML & CSS for Beginners",
        author: "Subhash",
        content: "HTML website ka structure banata hai aur CSS usko design deta hai.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
        createdAt: "2026-02-14"
    },
    {
        id: 4,
        title: "JavaScript ES6 Features",
        author: "Subhash",
        content: "ES6 ne JavaScript ko aur powerful bana diya hai with arrow functions, let & const.",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
        createdAt: "2026-02-15"
    }
];


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// app.use(express.static(path.join(__dirname, "public"))); //public dir path
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'))
app.use(express.json());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));  //view dir path 


const createdAt = ()=>{
    const date = new Date("2026-02-15");
    const formattedDate =
   date.getFullYear()+ "." +
  (date.getMonth() + 1).toString().padStart(2, "0") + "." +
  date.getDate().toString().padStart(2, "0");

  return formattedDate
} 

app.get("/", (req, res) => {
    res.render("posts.ejs", { posts });

});

app.get("/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/post", (req, res) => {
    const { title, imageUrl, content, author } = req.body;
    const newPost = {
        id: uuidv4(),
        title,
        imageUrl,
        content,
        author,
        createdAt:createdAt()

    }
    posts.push(newPost);
    res.redirect("/");
});

app.get("/post/:id", (req, res)=>{
    const { id } = req.params;
  const post =  posts.find(post=>post.id == id);
  if (!post) {
        return res.status(404).send("Post not found");
    }
  res.render("show.ejs", {post});
});

app.get("/post/:id/edit", (req, res)=>{
    const { id } = req.params;
  const post =  posts.find(post=>post.id == id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    res.render("edit.ejs", {post});
});


app.put("/post/:id", (req, res)=>{
    const { id } = req.params;
    const { title, imageUrl, content } = req.body;
    const post = posts.find(post=>post.id == id);
    if (!post) {
        return res.status(404).send("Post not found");
    }
    post.title = title;
    post.imageUrl = imageUrl;
    post.content = content;
    res.redirect("/");  
});

app.delete("/post/:id", (req, res)=>{
    const { id } = req.params;
    console.log(id);
     posts = posts.filter(post=>post.id != id);
     console.log(posts);
   res.redirect("/");
});





app.listen(port, () => {
    console.log("Server Up and running this port ", port);
})
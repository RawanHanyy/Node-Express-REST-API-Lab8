const express = require("express");
const app = express();
app.use(express.json());

const posts = [];

app.get('/posts', (req, res) => {
    res.send(posts);
});

app.get('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    if (!post) return res.status(404).send({ message: "Post not found" });
    res.send(post);
});

app.post("/posts", (req, res) => {
    const post = {
        id: posts.length + 1,
        title: req.body["title"],
        content: req.body["content"],
        comments: []
    };

    posts.push(post);
    res.status(201).send(post);
});

app.put('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    if (!post) return res.status(404).send({ message: "Post not found" });

    post.title = req.body["title"] || post.title;
    post.content = req.body["content"] || post.content;
    res.send(post);
});

app.delete('/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).send({ message: "Post not found" });

    posts.splice(index, 1);
    res.status(204).send();
});

app.post('/posts/:id/comments', (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);

    if (!post) return res.status(404).send({ message: "Post not found" });

    const newComment = {
        commentId: post.comments.length + 1,
        text: req.body.text
    };

    post.comments.push(newComment);
    res.status(201).send(post);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});


























































































































































































































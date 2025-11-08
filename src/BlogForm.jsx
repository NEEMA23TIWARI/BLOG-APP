import { useEffect, useState } from "react";

export default function BlogForm({ addPost, updatePost, editingPost }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
    if (editingPost) {
        setTitle(editingPost.title);
        setContent(editingPost.content);
    } else {
        setTitle("");
        setContent("");
    }
    }, [editingPost]);

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    if (editingPost) updatePost({ ...editingPost, title, content });
    else addPost({ title, content });

    setTitle("");
    setContent("");
    };

return (
    <div className="blog-form">
        <h2>{editingPost ? "Edit Post" : "Create a New Post"}</h2>
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Post Title"
            className="form-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
            placeholder="Post Content"
            className="form-textarea"
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <button type="submit" className="form-button">
            {editingPost ? "Update" : "Publish"}
        </button>
        </form>
    </div>
);
}
import { useEffect, useState } from "react";
import "./App.css";
import BlogForm from "./BlogForm";
import BlogPost from "./BlogPost";
import Header from "./Header";

export default function App() {
  const initialPosts = [
    {
      id: 1,
      title: "Getting Started with React",
      content:
        "React is a powerful JavaScript library for building user interfaces...",
    },
    {
      id: 2,
      title: "Understanding useState",
      content:
        "useState is a hook that lets you add state to functional components...",
    },
    {
      id: 3,
      title: "JavaScript Closures",
      content:
        "Closures allow functions to access variables from an outer function...",
    },
    {
      id: 4,
      title: "Async vs Sync in JS",
      content:
        "Synchronous code runs line by line, while asynchronous code doesn't block execution...",
    },
    {
      id: 5,
      title: "Why Learn Web Development?",
      content:
        "Web development is one of the most in-demand skills in the IT industry today...",
    },
  ];

  const [posts, setPosts] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("blogPosts");
      const savedPosts = raw ? JSON.parse(raw) : null;
      if (Array.isArray(savedPosts)) {
        setPosts(savedPosts);
      } else {
        setPosts(initialPosts);
        try {
          localStorage.setItem("blogPosts", JSON.stringify(initialPosts));
        } catch (e) {}
      }
    } catch (e) {
      setPosts(initialPosts);
      try {
        localStorage.setItem("blogPosts", JSON.stringify(initialPosts));
      } catch (e) {}
    }

    const savedMode = localStorage.getItem("darkMode");
    if (savedMode === "true") {
      setDarkMode(true);
      document.body.classList.add("dark-mode");
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("blogPosts", JSON.stringify(posts));
    } catch (e) {}
  }, [posts, hydrated]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "false");
    }
  };

  const addPost = (post) => {
    const newPost = { id: Date.now(), ...post };
    setPosts((prev) => {
      const next = [newPost, ...prev];
      try {
        localStorage.setItem("blogPosts", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    setShowForm(false);
  };

  const updatePost = (updatedPost) => {
    setPosts((prev) => {
      const next = prev.map((post) =>
        post.id === updatedPost.id ? updatedPost : post
      );
      try {
        localStorage.setItem("blogPosts", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
    setEditingPost(null);
    setShowForm(false);
  };

  const deletePost = (id) => {
    const postCard = document.getElementById(`post-${id}`);
    if (!postCard) return;
    postCard.classList.add("fade-out");
    setTimeout(() => {
      setPosts((prev) => {
        const next = prev.filter((post) => post.id !== id);
        try {
          localStorage.setItem("blogPosts", JSON.stringify(next));
        } catch (e) {}
        return next;
      });
    }, 300);
  };

  const editPost = (postToEdit) => {
    setEditingPost(postToEdit);
    setShowForm(true);
  };

  return (
    <div className="app-container">
      <Header
        onToggleForm={() => {
          setShowForm(!showForm);
          setEditingPost(null);
        }}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      <main className="main-container">
        {showForm && (
          <BlogForm
            addPost={addPost}
            updatePost={updatePost}
            editingPost={editingPost}
          />
        )}
        <div className="posts-container">
          {posts.length === 0 ? (
            <p className="no-posts">No posts yet. Add one above!</p>
          ) : (
            posts.map((post) => (
              <BlogPost
                key={post.id}
                id={post.id}
                post={post}
                deletePost={deletePost}
                editPost={editPost}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
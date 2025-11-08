export default function BlogPost({ id, post, deletePost, editPost }) {
    return (
    <div id={`post-${id}`} className="blog-post-card">
        <div className="post-content">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
        </div>
        <div className="post-actions">
        <button onClick={() => editPost(post)} className="edit-button">
            Edit
        </button>
        <button onClick={() => deletePost(post.id)} className="delete-button">
            Delete
        </button>
        </div>
    </div>
    );
}
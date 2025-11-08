export default function Header({ onToggleForm, darkMode, toggleDarkMode }) {
    return (
    <header className="header">
        <h1>Blog App</h1>
        <div style={{ display: "flex", gap: "1rem" }}>
        <button
            type="button"
            className="add-blog-button"
            onClick={onToggleForm}
        >
            Add Blog
        </button>
        <button
            type="button"
            className="add-blog-button"
            onClick={toggleDarkMode}
        >
            {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        </div>
    </header>
    );
}
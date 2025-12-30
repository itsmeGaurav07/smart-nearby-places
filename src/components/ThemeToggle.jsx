function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      style={{
        padding: "8px 14px",
        borderRadius: "20px",
        border: "none",
        cursor: "pointer",
        background: dark ? "#fff" : "#111",
        color: dark ? "#111" : "#fff",
      }}
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;

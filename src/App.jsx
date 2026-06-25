import { useState } from "react";

const styles = {
  app: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    backgroundColor: "#fff",
    width: "360px",
    minHeight: "600px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    padding: "40px 28px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
};

function Landing({ goTo }) {
  return (
    <div style={{ ...styles.card, backgroundColor: "#6c63ff" }}>
      <div style={{ marginTop: "auto", paddingTop: "160px" }}>
        <h1 style={{ color: "#fff", fontSize: "28px", fontWeight: "700", marginBottom: "12px" }}>
          Welcome to PopX
        </h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", lineHeight: "1.6", marginBottom: "40px" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
        <button
          onClick={() => goTo("register")}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#fff",
            color: "#6c63ff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            marginBottom: "12px",
          }}
        >
          Create Account
        </button>
        <button
          onClick={() => goTo("login")}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "rgba(255,255,255,0.2)",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

function Login({ goTo }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const inputStyle = {
    width: "100%",
    padding: "12px 0 8px",
    border: "none",
    borderBottom: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "20px",
  };
  const labelStyle = {
    fontSize: "12px",
    color: "#6c63ff",
    fontWeight: "500",
  };

  return (
    <div style={styles.card}>
      <div>
        <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "8px", lineHeight: "1.3" }}>
          Signin to your<br />PopX account
        </h2>
        <p style={{ fontSize: "13px", color: "#999", marginBottom: "32px", lineHeight: "1.6" }}>
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit.
        </p>

        <div>
          <div style={labelStyle}>Email Address</div>
          <input
            style={inputStyle}
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div>
          <div style={labelStyle}>Password</div>
          <input
            style={inputStyle}
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
      </div>

      <div>
        <button
          onClick={() => goTo("profile")}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: email && password ? "#6c63ff" : "#ccc",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            marginBottom: "16px",
          }}
        >
          Login
        </button>
        <p style={{ textAlign: "center", fontSize: "13px", color: "#999" }}>
          Don't have an account?{' '}
          <span
            onClick={() => goTo("register")}
            style={{ color: "#6c63ff", cursor: "pointer", fontWeight: "600" }}
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
}

function Register({ goTo }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const inputStyle = {
    width: "100%",
    padding: "10px 0 6px",
    border: "none",
    borderBottom: "1px solid #ddd",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: "16px",
  };
  const labelStyle = {
    fontSize: "11px",
    color: "#6c63ff",
    fontWeight: "500",
  };

  const fields = [
    { key: "name", label: "Full Name*", placeholder: "Marry Doe" },
    { key: "phone", label: "Phone number*", placeholder: "Marry Doe" },
    { key: "email", label: "Email address*", placeholder: "Marry Doe" },
    { key: "password", label: "Password*", placeholder: "Marry Doe", type: "password" },
    { key: "company", label: "Company name", placeholder: "Marry Doe" },
  ];

  return (
    <div style={{ ...styles.card, padding: "32px 28px" }}>
      <div>
        <h2 style={{ fontSize: "22px", fontWeight: "700", marginBottom: "24px", lineHeight: "1.3" }}>
          Create your<br />PopX account
        </h2>

        {fields.map(f => (
          <div key={f.key}>
            <div style={labelStyle}>{f.label}</div>
            <input
              style={inputStyle}
              type={f.type || "text"}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={e => setForm({ ...form, [f.key]: e.target.value })}
            />
          </div>
        ))}

        <div style={{ marginBottom: "24px" }}>
          <div style={labelStyle}>Are you an Agency?*</div>
          <div style={{ display: "flex", gap: "24px", marginTop: "10px" }}>
            {['yes', 'no'].map(opt => (
              <label key={opt} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "14px" }}>
                <input
                  type="radio"
                  name="agency"
                  value={opt}
                  checked={form.agency === opt}
                  onChange={() => setForm({ ...form, agency: opt })}
                  style={{ accentColor: "#6c63ff" }}
                />
                {opt.charAt(0).toUpperCase() + opt.slice(1)}
              </label>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => goTo("profile")}
        style={{
          width: "100%",
          padding: "14px",
          backgroundColor: "#6c63ff",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        Create Account
      </button>
    </div>
  );
}

function Profile({ goTo }) {
  return (
    <div style={{ ...styles.card, padding: "0" }}>
      <div style={{ padding: "24px 28px 16px", borderBottom: "1px solid #f0f0f0" }}>
        <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#333", margin: 0 }}>
          Account Settings
        </h3>
      </div>

      <div style={{ padding: "20px 28px", borderBottom: "1px solid #f0f0f0", display: "flex", alignItems: "center", gap: "14px" }}>
        <div style={{ position: "relative" }}>
          <div style={{
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            backgroundColor: "#ddd",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
          }}>
            👤
          </div>
          <div style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            backgroundColor: "#6c63ff",
            borderRadius: "50%",
            width: "18px",
            height: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "10px",
            color: "#fff",
          }}>
            ✎
          </div>
        </div>
        <div>
          <div style={{ fontWeight: "600", fontSize: "15px", color: "#222" }}>Marry Doe</div>
          <div style={{ fontSize: "13px", color: "#888", marginTop: "2px" }}>Marry@Gmail.Com</div>
        </div>
      </div>

      <div style={{ padding: "20px 28px" }}>
        <p style={{ fontSize: "13px", color: "#666", lineHeight: "1.7", margin: 0 }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>

      <div style={{ padding: "16px 28px", marginTop: "auto" }}>
        <button
          onClick={() => goTo("landing")}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#fff",
            color: "#6c63ff",
            border: "1px solid #6c63ff",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");

  const screens = { landing: Landing, login: Login, register: Register, profile: Profile };
  const Screen = screens[screen];

  return (
    <div style={styles.app}>
      <Screen goTo={setScreen} />
    </div>
  );
}

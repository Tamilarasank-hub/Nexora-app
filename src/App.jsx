
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const isRegister = mode === "register";

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (isRegister && !name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Login or Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const endpoint = isRegister
        ? "http://localhost:5000/api/register"
        : "http://localhost:5000/api/login";

      const payload = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await axios.post(endpoint, payload);

      if (isRegister) {
        // After registration, switch to login
        setMode("login");
        setName("");
        setPassword("");
        setErrors({});
        setServerError("Account created successfully! Please sign in.");
      } else {
        // Login success
        setUser(response.data.user);
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Dashboard
  if (user) {
    return (
      <div className="dashboard">
        <div className="dashboard-card">
          <div className="success-icon">✓</div>
          <h1>Welcome, {user.name}!</h1>
          <p>You have successfully logged in to Nexora.</p>

          <div className="user-info">
            <span>Logged in as</span>
            <strong>{user.email}</strong>
          </div>

          <button
            className="logout-btn"
            onClick={() => {
              setUser(null);
              setEmail("");
              setPassword("");
              setErrors({});
              setServerError("");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="login-container">

        {/* Left branding section */}
        <div className="brand-section">
          <div className="brand-logo">
            <div className="logo-symbol">N</div>
            <span>NEXORA</span>
          </div>

          <div className="brand-content">
            <span className="brand-tag">YOUR NEXT CHAPTER</span>
            <h1>
              Everything starts
              <br />
              with a <span>login.</span>
            </h1>
            <p>
              A smarter, simpler space designed to help
              you move forward. Welcome to something new.
            </p>
          </div>

          <div className="brand-footer">
            <span>© 2026 NEXORA</span>
            <span>Designed for what's next.</span>
          </div>
        </div>

        {/* Form section */}
        <div className="form-section">
          <div className="form-wrapper">
            <div className="mobile-logo">
              <div className="logo-symbol">N</div>
              <span>NEXORA</span>
            </div>

            <div className="welcome-text">
              <span className="small-heading">
                {isRegister ? "GET STARTED" : "WELCOME BACK"}
              </span>

              <h2>
                {isRegister
                  ? "Create your account"
                  : "Sign in to your account"}
              </h2>

              <p>
                {isRegister
                  ? "Join Nexora today. It only takes a minute."
                  : "Enter your details to continue."}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Name - Register only */}
              {isRegister && (
                <div className="form-group">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors({ ...errors, name: "" });
                      setServerError("");
                    }}
                  />
                  {errors.name && (
                    <span className="error">{errors.name}</span>
                  )}
                </div>
              )}

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({ ...errors, email: "" });
                    setServerError("");
                  }}
                />
                {errors.email && (
                  <span className="error">{errors.email}</span>
                )}
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-box">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder={
                      isRegister
                        ? "Create a password (8+ characters)"
                        : "Enter your password"
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors({ ...errors, password: "" });
                      setServerError("");
                    }}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <span className="error">{errors.password}</span>
                )}
              </div>

              {/* API messages */}
              {serverError && (
                <div
                  className={
                    serverError.includes("successfully")
                      ? "success-message"
                      : "server-error"
                  }
                >
                  {serverError}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="login-btn"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                  ? "Create account"
                  : "Sign in"}
                {!loading && <span>→</span>}
              </button>
            </form>

            {/* Switch login/register */}
            <div className="auth-switch">
              {isRegister
                ? "Already have an account?"
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => {
                  setMode(isRegister ? "login" : "register");
                  setName("");
                  setEmail("");
                  setPassword("");
                  setErrors({});
                  setServerError("");
                }}
              >
                {isRegister ? "Sign in" : "Create account"}
              </button>
            </div>

            {!isRegister && (
              <div className="demo-credentials">
                <span>DEMO ACCESS</span>
                <p>Email: admin@nexora.com</p>
                <p>Password: Nexora123</p>
              </div>
            )}

            <div className="form-footer">
              Secure access · Demo environment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

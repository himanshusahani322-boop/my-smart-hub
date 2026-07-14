function AuthPanel({ authMode, authForm, authError, onSetAuthMode, onAuthFormChange, onSubmit }) {
  return (
    <div className="auth-card" aria-label="Authentication panel">
      <form className="auth-form" onSubmit={onSubmit}>
        <div className="auth-toggle" role="tablist" aria-label="Authentication mode">
          <button type="button" className={authMode === "login" ? "active" : ""} onClick={() => onSetAuthMode("login")}>
            Login
          </button>
          <button type="button" className={authMode === "register" ? "active" : ""} onClick={() => onSetAuthMode("register")}>
            Register
          </button>
        </div>

        {authMode === "register" && (
          <input
            value={authForm.name}
            onChange={(event) => onAuthFormChange({ ...authForm, name: event.target.value })}
            placeholder="Full name"
            aria-label="Full name"
          />
        )}
        <input
          type="email"
          value={authForm.email}
          onChange={(event) => onAuthFormChange({ ...authForm, email: event.target.value })}
          placeholder="Email"
          aria-label="Email"
        />
        <input
          type="password"
          value={authForm.password}
          onChange={(event) => onAuthFormChange({ ...authForm, password: event.target.value })}
          placeholder="Password"
          aria-label="Password"
        />
        <label className="remember-row">
          <input
            type="checkbox"
            checked={authForm.remember}
            onChange={(event) => onAuthFormChange({ ...authForm, remember: event.target.checked })}
          />
          Remember me
        </label>
        {authError && <div className="form-error">{authError}</div>}
        <button type="submit" className="hero-cta">
          {authMode === "login" ? "Sign in" : "Create account"}
        </button>
      </form>
    </div>
  );
}

export default AuthPanel;

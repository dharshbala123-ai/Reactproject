import "./Login.css";

import { useState } from "react";

function Login() {

  const [role, setRole] = useState("");

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // ADMIN
    if (
      role === "admin" &&
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "role",
        "admin"
      );

      alert("Login Successful ✅");

      window.location.href = "/home";
    }

    // USER
    else if (role === "user") {

      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      localStorage.setItem(
        "role",
        "user"
      );

      alert("Login Successful ✅");

      window.location.href = "/home";
    }

    else {

      alert("Invalid Credentials ❌");
    }
  };

  return (

    <div className="login-page">

      <form
        className="login-form"
        onSubmit={handleLogin}
      >

        <h1>Login</h1>

        <select
          onChange={(e) =>
            setRole(e.target.value)
          }
          required
        >

          <option value="">
            Select Role
          </option>

          <option value="admin">
            Admin
          </option>

          <option value="user">
            User
          </option>

        </select>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) =>
            setUsername(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;
import { supabase } from "../supabaseClient.js";
import { navigate } from "../app.js";

export function renderLogin() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>Login</h2>
    <input id="email" placeholder="Email">
    <input id="password" type="password" placeholder="Password">
    <button id="loginBtn">Login</button>
    <div class="link" id="goRegister">Create account</div>
    <div id="msg"></div>
  `;

  const msg = document.getElementById("msg");

  document.getElementById("loginBtn").onclick = async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    msg.innerHTML = "Loading...";

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      msg.innerHTML = `<div class="error">${error.message}</div>`;
    } else {
      navigate("/dashboard");
    }
  };

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  document.getElementById("goRegister").onclick = () => navigate("/register");
}
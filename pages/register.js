import { supabase } from "../supabaseClient.js";
import { navigate } from "../app.js";

export function renderRegister() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>Register</h2>
    <input id="email" placeholder="Email">
    <input id="password" type="password" placeholder="Password">
    <button id="registerBtn">Register</button>
    <div class="link" id="goLogin">Back to login</div>
    <div id="msg"></div>
  `;

  const msg = document.getElementById("msg");

  document.getElementById("registerBtn").onclick = async () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    msg.innerHTML = "Creating account...";

    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      msg.innerHTML = `<div class="error">${error.message}</div>`;
    } else {
      msg.innerHTML = `<div class="success">Account created!</div>`;
      setTimeout(() => navigate("/"), 1000);
    }
  };

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  document.getElementById("goLogin").onclick = () => navigate("/");
}
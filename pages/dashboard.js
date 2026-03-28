import { supabase } from "../supabaseClient.js";
import { navigate } from "../app.js";

export async function renderDashboard() {
  const app = document.getElementById("app");

  const { data } = await supabase.auth.getUser();

  app.innerHTML = `
    <h2>Dashboard</h2>
    <p>Welcome: ${data.user.email}</p>
    <button id="logoutBtn">Logout</button>
  `;

  document.getElementById("logoutBtn").onclick = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };
}
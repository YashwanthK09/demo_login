import { renderLogin } from "./pages/login.js";
import { renderRegister } from "./pages/register.js";
import { renderDashboard } from "./pages/dashboard.js";
import { supabase } from "./supabaseClient.js";

const routes = {
  "/": renderLogin,
  "/register": renderRegister,
  "/dashboard": renderDashboard,
};

export function navigate(path) {
  window.location.hash = path;
}

async function router() {
  const path = window.location.hash.slice(1) || "/";

  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;

  // protect dashboard
  if (path === "/dashboard" && !user) {
    navigate("/");
    return;
  }

  document.getElementById("app").innerHTML = "";
  (routes[path] || renderLogin)();
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
/* ===== CONFIG ===== */
const ESP32_IP = "http://10.72.201.1";   // your ESP32 IP
;   // change if IP changes
const API_KEY  = "shibi_lock_2025";

/* Admin credentials (front-end only) */
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

/* ===== LOGIN ===== */
function login() {
  if (u.value === ADMIN_USER && p.value === ADMIN_PASS) {
    loginBox.classList.add("hidden");
    panel.classList.remove("hidden");
    checkStatus();
  } else {
    loginMsg.innerText = "Wrong credentials";
  }
}

function logout() {
  panel.classList.add("hidden");
  loginBox.classList.remove("hidden");
}

/* ===== UNLOCK ===== */
function unlock() {
  fetch(`${ESP32_IP}/api/unlock?key=${API_KEY}`, {
    method: "POST"
  })
  .then(r => r.text())
  .then(t => {
    lastAction.innerText = "Unlocked from Admin";
    status.innerText = t === "OK" ? "Unlocked" : t;
  })
  .catch(() => {
    status.innerText = "ESP32 Offline";
  });
}

/* ===== CHANGE PASSWORD ===== */
function changePassword() {
  const pwd = newPwd.value;

  if (!/^[0-9]{4}$/.test(pwd)) {
    alert("Password must be exactly 4 digits");
    return;
  }

  fetch(`${ESP32_IP}/api/setPassword?key=${API_KEY}&password=${pwd}`)
    .then(r => r.text())
    .then(t => {
      alert(t);
      newPwd.value = "";
    })
    .catch(() => {
      alert("ESP32 not reachable");
    });
}

/* ===== STATUS CHECK ===== */
function checkStatus() {
  fetch(`${ESP32_IP}/api/status`)
    .then(() => status.innerText = "Online")
    .catch(() => status.innerText = "Offline");
}

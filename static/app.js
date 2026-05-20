// const API = "http://127.0.0.1:5001";

// function register() {
//   fetch(API + "/api/auth/register", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       fullName: document.getElementById("regName").value,
//       phone: document.getElementById("regPhone").value,
//       email: document.getElementById("regEmail").value,
//       password: document.getElementById("regPassword").value,
//       address: document.getElementById("regAddress").value
//     })
//   })
//   .then(res => res.json())
//   .then(data => {
//     alert(data.message || data.error || "Registered");
//   })
//   .catch(err => alert("Error: " + err));
// }

// function login() {
//   fetch(API + "/api/auth/login", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       phone: document.getElementById("loginPhone").value,
//       password: document.getElementById("loginPassword").value
//     })
//   })
//   .then(res => res.json())
//   .then(data => {
//     if (data.token) {
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("role", data.user.role);

//       if (data.user.role === "ADMIN") {
//         window.location.href = "/admin";
//       } else if (data.user.role === "TECHNICIAN") {
//         window.location.href = "/technician";
//       } else {
//         window.location.href = "/dashboard";
//       }
//     } else {
//       alert(data.error || "Login failed");
//     }
//   })
//   .catch(err => alert("Error: " + err));
// }
function register() {
  const fullName = document.getElementById("regName").value;
  const phone = document.getElementById("regPhone").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const address = document.getElementById("regAddress").value;

  fetch("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      fullName,
      phone,
      email,
      password,
      address
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert(data.error);
    } else {
      alert("Registration successful! Please login.");
    }
  })
  .catch(err => {
    alert("Server error");
    console.error(err);
  });
}

function login() {
  const phone = document.getElementById("loginPhone").value;
  const password = document.getElementById("loginPassword").value;

  fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      phone,
      password
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.error) {
      alert(data.error);
      return;
    }

    localStorage.setItem("token", data.token);

    if (data.user.role === "ADMIN") {
      window.location.href = "/admin";
    } else if (data.user.role === "TECHNICIAN") {
      window.location.href = "/technician";
    } else {
      window.location.href = "/dashboard";
    }
  })
  .catch(err => {
    alert("Server error");
    console.error(err);
  });
}

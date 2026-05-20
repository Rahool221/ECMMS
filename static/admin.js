// console.log("admin.js loaded");
// alert("ADMIN JS LOADED");
// console.log("ADMIN JS LOADED");


// const token = localStorage.getItem("token");

// if (!token) {
//   alert("Unauthorized");
//   window.location.href = "/";
// }

// /* ✅ Decode JWT payload */
// const payload = JSON.parse(atob(token.split(".")[1]));

// if (payload.role !== "ADMIN") {
//   alert("Access denied: Admins only");
//   window.location.href = "/";
// }



// fetch("/api/complaints/all", {
//   headers: { "Authorization": "Bearer " + token }
// })
// .then(r => {
//   if (!r.ok) throw new Error("Failed to load complaints");
//   return r.json();
// })
// .then(data => {
//   const box = document.getElementById("complaints");

//   if (data.length === 0) {
//     box.innerHTML = "<p>No complaints found</p>";
//     return;
//   }

//   data.forEach(c => {
//     box.innerHTML += `
//       <div style="border:1px solid #ccc; padding:10px; margin:10px">
//         <b>Description:</b> ${c.description}<br>
//         <b>Status:</b> ${c.status}<br>
//         <input placeholder="Technician ID" id="t${c._id}">
//         <button onclick="assign('${c._id}')">Assign</button>
//       </div>
//     `;
//   });
// })
// .catch(err => {
//   alert(err.message);
// });


// function assign(id) {
//   fetch("/api/complaints/" + id + "/assign", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": "Bearer " + token
//     },
//     body: JSON.stringify({
//       technicianId: document.getElementById("t" + id).value
//     })
//   }).then(() => location.reload());
// }

console.log("ADMIN JS LOADED");

console.log("ADMIN JS STARTED");
console.log("ADMIN JS LOADED");

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/";
}

const token = localStorage.getItem("token");
console.log("Token:", token);

if (!token) {
  alert("Unauthorized: No token found");
  window.location.href = "/";
}

fetch("/api/complaints/", {
  headers: {
    Authorization: "Bearer " + token
  }
})
.then(res => {
  console.log("Fetch status:", res.status);
  return res.json();
})
.then(data => {
  console.log("Complaints data:", data);

  const box = document.getElementById("complaints");

  if (!Array.isArray(data)) {
    box.innerHTML = "<p style='color:red'>Invalid data format</p>";
    return;
  }

  if (data.length === 0) {
    box.innerHTML = "<p>No complaints found</p>";
    return;
  }

  data.forEach(c => {
box.innerHTML += `
  <div class="card">
    <strong>Issue:</strong> ${c.description}<br>
    <strong>Priority:</strong> ${c.priority}<br><br>

    <input placeholder="Technician ID" id="t${c._id}">
    <button class="primary" onclick="assign('${c._id}')">Assign</button>
  </div>
`;

  });
})
.catch(err => {
  console.error("ERROR:", err);
});
function logout() {
  localStorage.removeItem("token");
  alert("Logged out successfully");
  window.location.href = "/";
}


function assign(id) {
  const techId = document.getElementById("t" + id).value;

  if (!techId) {
    alert("Enter technician ID");
    return;
  }

  fetch("/api/complaints/" + id + "/assign", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({ technicianId: techId })
  })
  .then(res => {
    console.log("Assign status:", res.status);
    if (res.ok) {
      alert("Assigned successfully");
      location.reload();
    } else {
      alert("Assign failed");
    }
  });
}


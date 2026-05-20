// console.log("ADMIN JS LOADED");
// console.log("TECHNICIAN JS LOADED");

// function logout() {
//   localStorage.removeItem("token");
//   window.location.href = "/";
// }

// const token = localStorage.getItem("token");

// fetch("/api/complaints/assigned", {
//   headers: { "Authorization": "Bearer " + token }
// })
// .then(r => r.json())
// .then(data => {
//   const box = document.getElementById("jobs");
//   data.forEach(c => {
// jobs.innerHTML += `
//   <div class="card">
//     <strong>Issue:</strong> ${c.description}<br>
//     <strong>Location:</strong> ${c.locationText}<br>
//     <strong>Status:</strong> ${c.status}<br><br>
//     <button class="primary" onclick="resolve('${c._id}')">Mark Resolved</button>
//   </div>
// `;

//   });
// });



// function update(id) {
//   const workDone = prompt("Work done:");
//   const materialsUsed = prompt("Materials used:");
//   const cost = prompt("Cost:");

//   fetch("/api/complaints/" + id + "/status", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//       "Authorization": "Bearer " + token
//     },
//     body: JSON.stringify({
//       status: "RESOLVED",
//       workDone,
//       materialsUsed,
//       cost
//     })
//   })
//   .then(r => r.json())
//   .then(data => alert(data.message || data.error));
// }

// console.log("TECHNICIAN JS LOADED");

// const token = localStorage.getItem("token");

// if (!token) {
//   alert("Unauthorized");
//   window.location.href = "/";
// }

// // LOGOUT
// function logout() {
//   localStorage.removeItem("token");
//   window.location.href = "/";
// }

// // LOAD ASSIGNED COMPLAINTS
// fetch("/api/complaints/assigned", {
//   headers: {
//     Authorization: "Bearer " + token
//   }
// })
// .then(res => res.json())
// .then(data => {
//   const jobs = document.getElementById("jobs");
//   jobs.innerHTML = "";

//   if (!Array.isArray(data) || data.length === 0) {
//     jobs.innerHTML = "<p>No assigned complaints.</p>";
//     return;
//   }

// data.forEach(c => {
//   const isAssigned = c.status === "ASSIGNED";
//   const isResolved = c.status === "RESOLVED";

//   jobs.innerHTML += `
//     <div class="card">
//       <p><strong>Issue:</strong> ${c.description}</p>
//       <p><strong>Location:</strong> ${c.locationText}</p>
//       <p>
//         <strong>Status:</strong>
//         <span class="${
//           isResolved ? 'resolved' : isAssigned ? 'assigned' : 'pending'
//         }">
//           ${c.status}
//         </span>
//       </p>

//       ${
//         isAssigned
//           ? `<button class="primary-btn" onclick="markResolved('${c._id}')">
//               Mark Resolved
//              </button>`
//           : isResolved
//           ? `<button class="resolved-btn" disabled>Resolved</button>`
//           : `<span style="color:gray;font-style:italic">
//                Waiting for admin assignment
//              </span>`
//       }
//     </div>
//   `;
// });

// });

// // MARK RESOLVED
// function markResolved(id) {
//   fetch("/api/complaints/" + id + "/status", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: "Bearer " + token
//     },
//     body: JSON.stringify({
//       status: "RESOLVED",
//       workDone: "Issue fixed successfully",
//       materialsUsed: "Standard tools",
//       cost: 0
//     })
//   })
//   .then(res => res.json())
//   .then(() => location.reload());
// }


// console.log("TECHNICIAN JS LOADED");

// const token = localStorage.getItem("token");

// if (!token) {
//   alert("Unauthorized");
//   window.location.href = "/";
// }

// function logout() {
//   localStorage.removeItem("token");
//   window.location.href = "/";
// }
// fetch("/api/complaints/assigned", {
//   headers: {
//     Authorization: "Bearer " + token
//   }
// })
// .then(res => res.json())
// .then(data => {
//   const box = document.getElementById("jobs");
//   box.innerHTML = "";

//   if (data.length === 0) {
//     box.innerHTML = "<p>No assigned complaints</p>";
//     return;
//   }

//   data.forEach(c => {
//     box.innerHTML += `
//       <div class="card">
//         <b>Category:</b> ${c.category}<br>
//         <b>Description:</b> ${c.description}<br>
//         <b>Priority:</b> ${c.priority}<br>
//         <b>Status:</b> ${c.status}<br><br>

//         ${
//           c.status !== "RESOLVED"
//             ? `<button onclick="markResolved('${c._id}')">Mark Resolved</button>`
//             : `<span style="color:green">Resolved</span>`
//         }
//       </div>
//     `;
//   });
// });


// function resolve(id) {
//   const workDone = document.getElementById("work_" + id).value;
//   const materialsUsed = document.getElementById("material_" + id).value;
//   const cost = document.getElementById("cost_" + id).value;

//   if (!workDone || !materialsUsed || !cost) {
//     alert("Please fill all maintenance details");
//     return;
//   }

//   fetch("/api/complaints/" + id + "/status", {
//     method: "PATCH",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: "Bearer " + token
//     },
//     body: JSON.stringify({
//       status: "RESOLVED",
//       workDone,
//       materialsUsed,
//       cost
//     })
//   })
//   .then(res => {
//     if (!res.ok) throw new Error("Failed");
//     alert("Complaint resolved & maintenance logged");
//     location.reload();
//   })
//   .catch(() => alert("Error resolving complaint"));
// }


console.log("TECHNICIAN JS LOADED");

const token = localStorage.getItem("token");
if (!token) {
  alert("Unauthorized");
  window.location.href = "/";
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "/";
}

/* LOAD ASSIGNED COMPLAINTS */
fetch("/api/complaints/assigned", {
  headers: {
    Authorization: "Bearer " + token
  }
})
.then(res => res.json())
.then(data => {
  const box = document.getElementById("jobs");
  box.innerHTML = "";

  if (data.length === 0) {
    box.innerHTML = "<p>No assigned complaints</p>";
    return;
  }

  data.forEach(c => {
    box.innerHTML += `
      <div class="card">
        <b>Category:</b> ${c.category}<br>
        <b>Description:</b> ${c.description}<br>
        <b>Priority:</b> ${c.priority}<br>
        <b>Status:</b> ${c.status}<br><br>

        ${
          c.status !== "RESOLVED"
            ? `<button onclick="markResolved('${c._id}')">Mark Resolved</button>`
            : `<span style="color:green">Resolved</span>`
        }
      </div>
    `;
  });
})
.catch(err => {
  console.error("Error loading complaints", err);
});


function markResolved(complaintId) {
  const workDone = prompt("Work done:");
  const materialsUsed = prompt("Materials used:");
  const cost = prompt("Cost:");

  if (!workDone || !materialsUsed || cost === null) {
    alert("All fields are required");
    return;
  }

  fetch(`/api/complaints/${complaintId}/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token
    },
    body: JSON.stringify({
      status: "RESOLVED",
      workDone,
      materialsUsed,
      cost
    })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message || "Complaint resolved");
    location.reload();
  })
  .catch(err => {
    console.error("Resolve failed", err);
    alert("Failed to resolve complaint");
  });
}

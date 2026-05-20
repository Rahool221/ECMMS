// console.log("dashboard.js loaded");

// document.addEventListener("DOMContentLoaded", () => {

//   // LOGOUT
//   const logoutBtn = document.getElementById("logoutBtn");
//   if (logoutBtn) {
//     logoutBtn.addEventListener("click", () => {
//       console.log("Logout clicked");
//       localStorage.removeItem("token");
//       window.location.href = "/";
//     });
//   }

//   // CREATE COMPLAINT
//   const submitBtn = document.getElementById("submitComplaintBtn");
//   if (submitBtn) {
//     submitBtn.addEventListener("click", async () => {
//       console.log("Create complaint clicked");

//       const category = document.getElementById("category").value;
//       const description = document.getElementById("description").value;
//       const priority = document.getElementById("priority").value;
//       const locationText = document.getElementById("location").value;

//       const res = await fetch("/api/complaints", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: "Bearer " + localStorage.getItem("token")
//         },
//         body: JSON.stringify({
//           category,
//           description,
//           priority,
//           locationText
//         })
//       });

//       const data = await res.json();
//       alert(data.message || "Complaint submitted");
//       location.reload();
//     });
//   }

// });



console.log("dashboard.js loaded");

document.addEventListener("DOMContentLoaded", () => {

  // LOGOUT
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      console.log("Logout clicked");
      localStorage.removeItem("token");
      window.location.href = "/";
    });
  }

  // CREATE COMPLAINT
  const submitBtn = document.getElementById("submitComplaintBtn");
  if (submitBtn) {
    submitBtn.addEventListener("click", async () => {
      console.log("Create complaint clicked");

      const category = document.getElementById("category").value;
      const description = document.getElementById("description").value;
      const priority = document.getElementById("priority").value;
      const locationText = document.getElementById("location").value;

      const res = await fetch("/api/complaints", {   
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token")
        },
        body: JSON.stringify({
          category,
          description,
          priority,
          locationText
        })
      });

      const data = await res.json();
      alert(data.message || "Complaint submitted");
      location.reload();
    });
  }

});

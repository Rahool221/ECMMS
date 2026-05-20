const token = localStorage.getItem("token");

function saveMaintenance() {
  fetch("/api/maintenance", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      complaintId: document.getElementById("complaintId").value,
      workDone: document.getElementById("workDone").value,
      materialsUsed: document.getElementById("materials").value,
      cost: document.getElementById("cost").value
    })
  })
  .then(r => r.json())
  .then(data => {
    alert(data.message || data.error);
  });
}

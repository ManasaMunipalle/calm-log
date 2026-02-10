document.getElementById("date").innerText =
  new Date().toDateString();

function saveEntry() {
  const entry = {
  date: new Date().toISOString(),
  feeling: document.getElementById("feeling").value,
  heavy: document.getElementById("heavy").value,
  okay: document.getElementById("okay").value,
  tasks: document.getElementById("tasks").value
};

  localStorage.setItem("calmLog-" + entry.date, JSON.stringify(entry));

  document.getElementById("status").innerText =
    "Saved gently 🌱";
}
function loadEntries() {
  const container = document.getElementById("entries");
  container.innerHTML = "";

  const keys = Object.keys(localStorage)
    .filter(key => key.startsWith("calmLog-"))
    .sort()
    .reverse();

  if (keys.length === 0) {
    container.innerHTML = "<p style='color:#6b8ba4;'>No past entries yet 🌱</p>";
    return;
  }

  keys.forEach(key => {
    const entry = JSON.parse(localStorage.getItem(key));

    const card = document.createElement("div");
    card.style.background = "#ffffff";
    card.style.borderRadius = "16px";
    card.style.padding = "18px";
    card.style.marginBottom = "16px";
    card.style.boxShadow = "0 8px 20px rgba(31,58,74,0.08)";

    card.innerHTML = `
  <div style="font-size:13px;color:#6b8ba4;margin-bottom:10px;">
    ${new Date(entry.date).toDateString()}
  </div>

  <p><strong>Feeling:</strong><br>${entry.feeling || "-"}</p>
  <p><strong>Heavy:</strong><br>${entry.heavy || "-"}</p>
  <p><strong>Okay:</strong><br>${entry.okay || "-"}</p>
  <p><strong>Notes:</strong><br>${entry.tasks || "-"}</p>

  <button 
    onclick="deleteEntry('${key}')" 
    style="
      margin-top:12px;
      background:#f3f7fb;
      color:#1f3a4a;
      border:1px solid #c9dbea;
      padding:6px 12px;
      border-radius:10px;
      cursor:pointer;
      font-size:13px;
    ">
    Delete
  </button>
`;


    container.appendChild(card);
  });
}

function filterByDate() {
  const selectedDate = document.getElementById("filterDate").value;
  const container = document.getElementById("entries");
  container.innerHTML = "";

  if (!selectedDate) {
    container.innerHTML =
      "<p style='color:#6b8ba4;'>Please select a date 🌱</p>";
    return;
  }

  const keys = Object.keys(localStorage).filter(key =>
    key.startsWith("calmLog-")
  );

  const match = keys.find(key => {
    const entry = JSON.parse(localStorage.getItem(key));
    return entry.date.startsWith(selectedDate);
  });

  if (!match) {
    container.innerHTML =
      "<p style='color:#6b8ba4;'>No entry found for this date 💙</p>";
    return;
  }

  const entry = JSON.parse(localStorage.getItem(match));

  const card = document.createElement("div");
  card.style.background = "#ffffff";
  card.style.borderRadius = "16px";
  card.style.padding = "18px";
  card.style.boxShadow = "8px 20px rgba(31,58,74,0.08)";

  card.innerHTML = `
    <div style="font-size:13px;color:#6b8ba4;margin-bottom:10px;">
      ${new Date(entry.date).toDateString()}
    </div>

    <p><strong>Feeling:</strong><br>${entry.feeling || "-"}</p>
    <p><strong>Heavy:</strong><br>${entry.heavy || "-"}</p>
    <p><strong>Okay:</strong><br>${entry.okay || "-"}</p>
    <p><strong>Notes:</strong><br>${entry.tasks || "-"}</p>
  `;

  container.appendChild(card);
}

function clearForm() {
  document.getElementById("feeling").value = "";
  document.getElementById("heavy").value = "";
  document.getElementById("okay").value = "";
  document.getElementById("tasks").value = "";

  document.getElementById("status").innerText =
    "Cleared ✨ ready for a new entry";
}

function deleteEntry(key) {
  const confirmDelete = confirm(
    "Delete this entry? This cannot be undone."
  );

  if (!confirmDelete) return;

  localStorage.removeItem(key);
  loadEntries();

  document.getElementById("status").innerText =
    "Entry deleted 🌱";
}

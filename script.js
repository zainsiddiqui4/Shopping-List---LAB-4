// Simple beginner-friendly DOM code

// Elements
const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const heightRange = document.getElementById("heightRange");
const panel = document.getElementById("panel");

// Initialize panel height from slider
function updatePanelHeight(value) {
  // set CSS variable so layout updates cleanly
  panel.style.height = value + "px";
  // also keep the root variable in sync (optional)
  document.documentElement.style.setProperty(
    "--container-height",
    value + "px"
  );
}
updatePanelHeight(heightRange.value);

// slider event
heightRange.addEventListener("input", function () {
  updatePanelHeight(this.value);
});

// add item function (simple DOM methods)
function addItem() {
  const text = input.value.trim();
  if (text === "") {
    // beginner-friendly feedback
    alert("Please enter an item.");
    return;
  }

  // create li and children
  const li = document.createElement("li");
  li.className = "item";

  const span = document.createElement("span");
  span.className = "text";
  span.textContent = text;

  const btn = document.createElement("button");
  btn.className = "removeBtn";
  btn.type = "button";
  btn.textContent = "Remove";

  // remove handler using simple DOM traversal
  btn.addEventListener("click", function () {
    // remove the li element
    list.removeChild(li);
  });

  // append children
  li.appendChild(span);
  li.appendChild(btn);
  list.appendChild(li);

  // clear and focus
  input.value = "";
  input.focus();

  // keep most recent items visible (scroll to bottom)
  list.scrollTop = list.scrollHeight;
}

// wire up add button
addBtn.addEventListener("click", addItem);

// Enter key to submit
input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    addItem();
  }
});

// Example: pre-fill a couple of items to show layout
(function seed() {
  const starter = ["Milk", "Eggs", "Bananas"];
  starter.forEach((s) => {
    input.value = s;
    addItem();
  });
  input.value = "";
})();

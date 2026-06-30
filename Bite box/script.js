const items = [
    {
        id: 1,
        name: "Surplus Lunch Boxes",
        type: "Donate",
        category: "Food",
        location: "Campus Canteen",
        price: "",
        description: "Fresh packed meals available before 6 PM."
    },
    {
        id: 2,
        name: "Used Programming Books",
        type: "Exchange",
        category: "Books",
        location: "Library Block",
        price: "",
        description: "Exchange for notebooks or old magazines."
    },
    {
        id: 3,
        name: "Study Table",
        type: "Sell",
        category: "Furniture",
        location: "Hostel Gate",
        price: "900",
        description: "Good condition wooden table."
    }
];

const centers = [
    { name: "Green Hands Center", area: "Andheri", accepts: "Clothes, books, food" },
    { name: "Reuse India Desk", area: "Dadar", accepts: "Electronics, furniture" },
    { name: "Community Food Bank", area: "Thane", accepts: "Packed food" }
];

const events = [
    { date: "28 Jun", title: "Campus Clean-Up Drive", text: "Meet near main gate at 8 AM." },
    { date: "02 Jul", title: "E-Waste Collection", text: "Submit old chargers, wires, and devices." },
    { date: "10 Jul", title: "Book Exchange Day", text: "Bring old books and collect useful reads." }
];

let wishlist = [];
let reports = [];
let users = 1;

const itemList = document.getElementById("itemList");
const itemCount = document.getElementById("itemCount");
const adminUsers = document.getElementById("adminUsers");
const adminItems = document.getElementById("adminItems");
const adminReports = document.getElementById("adminReports");
const notifications = document.getElementById("notifications");

function notify(message) {
    const li = document.createElement("li");
    li.textContent = message;
    notifications.prepend(li);
}

function renderItems() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const type = document.getElementById("typeFilter").value;
    const category = document.getElementById("categoryFilter").value;

    const filtered = items.filter((item) => {
        const searchable = `${item.name} ${item.category} ${item.location} ${item.description}`.toLowerCase();
        const matchesSearch = searchable.includes(search);
        const matchesType = type === "all" || item.type === type;
        const matchesCategory = category === "all" || item.category === category;
        return matchesSearch && matchesType && matchesCategory;
    });

    itemList.innerHTML = filtered.map((item) => `
        <article class="item-card">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="meta-row">
                <span class="badge">${item.type}</span>
                <span class="badge">${item.category}</span>
                <span class="badge">${item.location}</span>
                ${item.type === "Sell" && item.price ? `<span class="badge">Rs. ${item.price}</span>` : ""}
            </div>
            <div class="card-actions">
                <button class="small-btn" onclick="addToWishlist(${item.id})">Wishlist</button>
                <button class="small-btn" onclick="editItem(${item.id})">Edit</button>
                <button class="danger-btn" onclick="deleteItem(${item.id})">Delete</button>
            </div>
        </article>
    `).join("");

    itemCount.textContent = items.length;
    adminItems.textContent = items.length;
}

function addToWishlist(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item || wishlist.includes(item.name)) return;
    wishlist.push(item.name);
    renderWishlist();
    notify(`${item.name} added to wishlist.`);
}

function renderWishlist() {
    const wishlistList = document.getElementById("wishlistList");
    wishlistList.innerHTML = wishlist.length
        ? wishlist.map((name) => `<li>${name}</li>`).join("")
        : "<li>No saved items yet.</li>";
}

function editItem(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    document.getElementById("editItemId").value = item.id;
    document.getElementById("itemName").value = item.name;
    document.getElementById("itemType").value = item.type;
    document.getElementById("itemCategory").value = item.category;
    document.getElementById("itemLocation").value = item.location;
    document.getElementById("itemPrice").value = item.price;
    document.getElementById("itemDescription").value = item.description;
    document.getElementById("itemFormTitle").textContent = "Edit Item";
    document.getElementById("itemForm").scrollIntoView({ behavior: "smooth" });
}

function deleteItem(id) {
    const index = items.findIndex((entry) => entry.id === id);
    if (index === -1) return;
    const [deleted] = items.splice(index, 1);
    renderItems();
    notify(`${deleted.name} deleted by admin/user.`);
}

function renderCenters() {
    document.getElementById("centerList").innerHTML = centers.map((center) => `
        <article class="mini-card">
            <h3>${center.name}</h3>
            <p><strong>Area:</strong> ${center.area}</p>
            <p><strong>Accepts:</strong> ${center.accepts}</p>
        </article>
    `).join("");
}

function renderEvents() {
    document.getElementById("eventList").innerHTML = events.map((event) => `
        <div class="event">
            <strong>${event.date} - ${event.title}</strong>
            <span>${event.text}</span>
        </div>
    `).join("");
}

function renderReports() {
    adminReports.textContent = reports.length;
    document.getElementById("reportList").innerHTML = reports.length
        ? reports.map((report, index) => `
            <div class="report">
                <strong>${report.type}: ${report.name}</strong>
                <p>${report.place}</p>
                <button class="small-btn" onclick="resolveReport(${index})">Mark Resolved</button>
            </div>
        `).join("")
        : "<div class='report'>No active reports.</div>";
}

function resolveReport(index) {
    reports.splice(index, 1);
    renderReports();
    notify("Admin resolved one report.");
}

document.getElementById("itemForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const id = document.getElementById("editItemId").value;
    const itemData = {
        id: id ? Number(id) : Date.now(),
        name: document.getElementById("itemName").value,
        type: document.getElementById("itemType").value,
        category: document.getElementById("itemCategory").value,
        location: document.getElementById("itemLocation").value,
        price: document.getElementById("itemPrice").value,
        description: document.getElementById("itemDescription").value
    };

    if (id) {
        const index = items.findIndex((item) => item.id === Number(id));
        items[index] = itemData;
        notify(`${itemData.name} updated.`);
    } else {
        items.push(itemData);
        notify(`${itemData.name} added.`);
    }

    event.target.reset();
    document.getElementById("editItemId").value = "";
    document.getElementById("itemFormTitle").textContent = "Add Item";
    renderItems();
});

document.getElementById("registerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    users += 1;
    adminUsers.textContent = users;
    notify(`${document.getElementById("regName").value} registered successfully.`);
    event.target.reset();
});

document.getElementById("profileForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("profileName").value || "User";
    document.getElementById("profileStatus").textContent = `${name}'s profile updated.`;
    notify("Profile details saved.");
});

document.getElementById("chatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const message = document.getElementById("chatInput").value;
    const chatBox = document.getElementById("chatBox");
    chatBox.insertAdjacentHTML("beforeend", `<p><strong>You:</strong> ${message}</p>`);
    chatBox.scrollTop = chatBox.scrollHeight;
    notify("New chat message sent.");
    event.target.reset();
});

document.getElementById("reviewForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("reviewName").value;
    const text = document.getElementById("reviewText").value;
    document.getElementById("reviewList").insertAdjacentHTML("afterbegin", `
        <div class="review">
            <strong>${name}</strong>
            <p>${text}</p>
        </div>
    `);
    notify(`Review added for ${name}.`);
    event.target.reset();
});

document.getElementById("lostFoundForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const report = {
        type: document.getElementById("lostFoundType").value,
        name: document.getElementById("lostFoundName").value,
        place: document.getElementById("lostFoundPlace").value
    };
    reports.push(report);
    document.getElementById("lostFoundList").insertAdjacentHTML("afterbegin", `
        <li><strong>${report.type}:</strong> ${report.name} - ${report.place}</li>
    `);
    renderReports();
    notify(`${report.type} report posted.`);
    event.target.reset();
});

document.getElementById("pickupForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const item = document.getElementById("pickupItem").value;
    const date = document.getElementById("pickupDate").value;
    document.getElementById("pickupStatus").textContent = `Pickup requested for ${item} on ${date}.`;
    notify("Pickup request submitted.");
    event.target.reset();
});

document.getElementById("noticeForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const notice = document.getElementById("noticeInput").value;
    document.getElementById("noticeList").insertAdjacentHTML("afterbegin", `<li>${notice}</li>`);
    notify("New notice posted.");
    event.target.reset();
});

document.getElementById("loginOpenBtn").addEventListener("click", () => {
    document.getElementById("loginModal").classList.add("is-open");
});

document.getElementById("loginCloseBtn").addEventListener("click", () => {
    document.getElementById("loginModal").classList.remove("is-open");
});

document.getElementById("loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("loginModal").classList.remove("is-open");
    notify("Login successful.");
});

document.getElementById("searchInput").addEventListener("input", renderItems);
document.getElementById("typeFilter").addEventListener("change", renderItems);
document.getElementById("categoryFilter").addEventListener("change", renderItems);

renderItems();
renderWishlist();
renderCenters();
renderEvents();
renderReports();
notify("Dashboard ready.");

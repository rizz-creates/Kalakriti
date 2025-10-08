// --------------------
// Sample Products
// --------------------
let products = [
  { id: 1, title: "Handmade Madhubani Painting", subcategory: "Paintings", priceINR: 500, region: "Bihar", material: "Paper", sellerType: "Artisan", madeInIndia: true },
  { id: 2, title: "Terracotta Vase", subcategory: "Pottery", priceINR: 750, region: "West Bengal", material: "Clay", sellerType: "Handicraft", madeInIndia: true },
  { id: 3, title: "Silver Earrings", subcategory: "Jewelry", priceINR: 1200, region: "Rajasthan", material: "Silver", sellerType: "Artisan", madeInIndia: true },
  { id: 4, title: "Embroidered Kurta", subcategory: "Clothing", priceINR: 1500, region: "Gujarat", material: "Cotton", sellerType: "Tailor", madeInIndia: true }
];

// --------------------
// Reverse Shopping Requests (Buyer)
// --------------------
let buyerRequests = [];
let offers = [];

// Display Products
function displayProducts(productList) {
  const div = document.getElementById("products");
  if (!div) return;
  div.innerHTML = "";
  productList.forEach(p => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-md rounded-lg p-4 m-2 hover:shadow-xl transition-shadow";
    card.innerHTML = `
      <h3 class="font-bold text-lg mb-2">${p.title}</h3>
      <p class="text-sm">Category: ${p.subcategory}</p>
      <p class="text-sm">Price: ₹${p.priceINR}</p>
      <p class="text-sm">Region: ${p.region}</p>
      <p class="text-sm">Material: ${p.material}</p>
      <p class="text-sm">Seller: ${p.sellerType}</p>
      <p class="text-sm">Made in India: ${p.madeInIndia ? "Yes" : "No"}</p>
      <button class="mt-2 bg-indigo-500 text-white px-3 py-1 rounded hover:bg-indigo-600">Buy Now</button>
    `;
    div.appendChild(card);
  });
}

// Initial load
displayProducts(products);

// --------------------
// Search Function
// --------------------
function searchProducts() {
  const query = document.getElementById("searchInput")?.value.toLowerCase();
  const filtered = products.filter(p => 
    p.title.toLowerCase().includes(query) ||
    p.subcategory.toLowerCase().includes(query) ||
    p.region.toLowerCase().includes(query)
  );
  displayProducts(filtered);
}

// --------------------
// Buyer Reverse Request Submission
// --------------------
function submitRequest() {
  const name = document.getElementById("buyerName")?.value;
  const desc = document.getElementById("productDesc")?.value;

  if (!name || !desc) { alert("Enter name and product description"); return; }

  const newRequest = {
    id: buyerRequests.length + 1,
    buyerName: name,
    productDesc: desc,
    date: new Date().toLocaleString()
  };
  buyerRequests.push(newRequest);

  document.getElementById("requestMessage").innerText = "Request submitted successfully!";
  document.getElementById("buyerName").value = "";
  document.getElementById("productDesc").value = "";

  // Generate AI suggestion
  generateAISuggestion(desc, newRequest.id);
}

// Mock AI suggestion (replace with real API later)
function generateAISuggestion(desc, requestId) {
  let suggestedCategory = "Others";
  let suggestedSubcategory = "Others";

  if (desc.toLowerCase().includes("painting")) { suggestedCategory = "Art"; suggestedSubcategory = "Paintings"; }
  else if (desc.toLowerCase().includes("vase") || desc.toLowerCase().includes("pottery")) { suggestedCategory = "Home Decor"; suggestedSubcategory = "Pottery"; }
  else if (desc.toLowerCase().includes("earring") || desc.toLowerCase().includes("jewelry")) { suggestedCategory = "Accessories"; suggestedSubcategory = "Jewelry"; }
  else if (desc.toLowerCase().includes("kurta") || desc.toLowerCase().includes("clothing")) { suggestedCategory = "Apparel"; suggestedSubcategory = "Clothing"; }

  const div = document.getElementById("aiSuggestion");
  div.innerHTML = `<p><strong>Suggested Category:</strong> ${suggestedCategory}</p>
                   <p><strong>Suggested Subcategory:</strong> ${suggestedSubcategory}</p>`;

  // Add suggestion to request
  const req = buyerRequests.find(r => r.id === requestId);
  if (req) {
    req.suggestedCategory = suggestedCategory;
    req.suggestedSubcategory = suggestedSubcategory;
  }
}

// --------------------
// Seller Dashboard Functions
// --------------------
function loadBuyerRequests() {
  const div = document.getElementById("buyerRequests");
  if (!div) return;
  div.innerHTML = "";

  buyerRequests.forEach(r => {
    const reqDiv = document.createElement("div");
    reqDiv.className = "bg-white shadow-md rounded-lg p-4 m-2";
    reqDiv.innerHTML = `
      <p><strong>Request ID:</strong> ${r.id}</p>
      <p><strong>Buyer Name:</strong> ${r.buyerName}</p>
      <p><strong>Product Description:</strong> ${r.productDesc}</p>
      <p><strong>Suggested Category:</strong> ${r.suggestedCategory || "Others"}</p>
      <p><strong>Suggested Subcategory:</strong> ${r.suggestedSubcategory || "Others"}</p>
      <p><strong>Date:</strong> ${r.date}</p>
    `;
    div.appendChild(reqDiv);
  });
}

// Submit Offer from Seller
function submitOffer() {
  const requestId = Number(document.getElementById("offerRequestId")?.value);
  const sellerName = document.getElementById("offerSellerName")?.value;
  const priceINR = Number(document.getElementById("offerPrice")?.value);
  const deliveryDays = Number(document.getElementById("offerDelivery")?.value);
  const message = document.getElementById("offerMessage")?.value;

  if (!requestId || !sellerName || !priceINR || !deliveryDays) { alert("Fill all fields"); return; }

  offers.push({ requestId, sellerName, priceINR, deliveryDays, message });
  document.getElementById("offerMessageStatus").innerText = "Offer submitted successfully!";

  document.getElementById("offerRequestId").value = "";
  document.getElementById("offerSellerName").value = "";
  document.getElementById("offerPrice").value = "";
  document.getElementById("offerDelivery").value = "";
  document.getElementById("offerMessage").value = "";

  loadBuyerRequests();
}

// Initial load for seller dashboard
loadBuyerRequests();

// --------------------
// Mock Cart/Profile/My Orders
// --------------------
document.querySelectorAll("button").forEach(btn => {
  if (btn.innerText === "Cart") btn.onclick = () => alert("Cart page coming soon!");
  if (btn.innerText === "My Profile") btn.onclick = () => alert("Profile page coming soon!");
  if (btn.innerText === "My Orders") btn.onclick = () => alert("Orders page coming soon!");
});

// 1️⃣ Import Express
const express = require("express");
const path = require("path");

// 2️⃣ Create the app
const app = express();
const port = 3000;

// 3️⃣ Middleware to parse JSON
app.use(express.json());

// 4️⃣ Serve frontend files from /web
app.use(express.static(path.join(__dirname, "../web")));

// 5️⃣ Load data
const categories = require("../data/categories.json");
const products = require("../data/sample_products.json");

// 6️⃣ Store reverse shopping requests in memory
let reverseRequests = [];

// 7️⃣ API endpoints

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Kalakriti is healthy!" });
});

// Get categories
app.get("/api/categories", (req, res) => {
  res.json(categories);
});

// Get products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Submit reverse shopping request
app.post("/api/requests", (req, res) => {
  const { buyerName, productDesc } = req.body;
  if (!buyerName || !productDesc) {
    return res.status(400).json({ error: "Name and product description required" });
  }

  const newRequest = {
    id: reverseRequests.length + 1,
    buyerName,
    productDesc,
    date: new Date().toISOString()
  };

  reverseRequests.push(newRequest);
  console.log("New Reverse Request:", newRequest);
  res.json({ message: "Request received" });
});

// View all requests
app.get("/api/requests", (req, res) => {
  res.json(reverseRequests);
});
// AI Suggestion Endpoint (Basic version)
app.post("/api/suggest", (req, res) => {
  const { productDesc } = req.body;
  if (!productDesc) {
    return res.status(400).json({ error: "Product description required" });
  }

  // Simple keyword-based AI suggestion (can be upgraded later)
  let suggestedCategory = "Others";
  let suggestedSubcategory = "Others";

  const desc = productDesc.toLowerCase();

  // Loop through categories and subcategories to find matches
  categories.forEach(cat => {
    cat.subcategories.forEach(sub => {
      if (desc.includes(sub.toLowerCase()) || desc.includes(cat.name.toLowerCase())) {
        suggestedCategory = cat.name;
        suggestedSubcategory = sub;
      }
    });
  });

  res.json({
    suggestedCategory,
    suggestedSubcategory
  });
});
// 8️⃣ Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
// In-memory array to store offers
let offers = [];

// Sellers submit an offer for a buyer request
app.post("/api/offers", (req, res) => {
  const { requestId, sellerName, priceINR, deliveryDays, message } = req.body;

  if (!requestId || !sellerName || !priceINR || !deliveryDays) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newOffer = {
    id: offers.length + 1,
    requestId,
    sellerName,
    priceINR,
    deliveryDays,
    message: message || "",
    date: new Date().toISOString()
  };

  offers.push(newOffer);
  console.log("New Offer Submitted:", newOffer);
  res.json({ message: "Offer submitted successfully" });
});

// Get all offers (optional: filter by requestId)
app.get("/api/offers", (req, res) => {
  const { requestId } = req.query;
  if (requestId) {
    const filteredOffers = offers.filter(o => o.requestId == requestId);
    return res.json(filteredOffers);
  }
  res.json(offers);
});
// Accept an offer
app.post("/api/offers/accept", (req, res) => {
  const { offerId } = req.body;
  if (!offerId) return res.status(400).json({ error: "Offer ID required" });

  const offer = offers.find(o => o.id == offerId);
  if (!offer) return res.status(404).json({ error: "Offer not found" });

  offer.accepted = true; // mark as accepted
  res.json({ message: `Offer ID ${offerId} accepted` });
});

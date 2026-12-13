const sareesData = [
    { name: "Yeola Paithani Saree", state: "Maharashtra", price: 12500, img: "paithani.jpg", desc: "Handwoven pure silk saree famous for peacock motifs and rich zari pallu." },
    { name: "Royal Banarasi Brocade", state: "Uttar Pradesh", price: 15000, img: "banarasi.jpg", desc: "Crafted in Varanasi, known worldwide for intricate gold and silver zari weaving." },
    { name: "Kanchipuram Temple Silk", state: "Tamil Nadu", price: 18000, img: "kanjeevaram.jpg", desc: "Pure mulberry silk with contrasting borders inspired by South Indian temples." },
    { name: "Traditional Bengali Tant", state: "West Bengal", price: 2800, img: "tant.jpg", desc: "Crisp, lightweight, and breathable handloom cotton saree ideal for pujas." },
    { name: "Double Ikat Patola", state: "Gujarat", price: 25000, img: "patola.jpg", desc: "Masterpiece handwoven silk from Patan featuring vibrant geometric patterns." },
    { name: "Jaipuri Bandhani Silk", state: "Rajasthan", price: 6500, img: "bandhani.jpg", desc: "Vibrant tie-and-dye heritage saree featuring intricate dots and wave patterns." },
    { name: "Traditional Kasavu Handloom", state: "Kerala", price: 3500, img: "kasavu.jpg", desc: "Elegant cream pure cotton saree adorned with rich golden zari borders." },
    { name: "Royal Mysore Crepe Silk", state: "Karnataka", price: 16500, img: "mysore.jpg", desc: "Luxurious, smooth-draping pure silk saree woven with 100% pure gold zari." },
    { name: "Sambalpuri Handloom Ikat", state: "Odisha", price: 7200, img: "sambalpuri.jpg", desc: "Famous for traditional motifs like shankha (shell), chakra, and phula." },
    { name: "Golden Muga Silk Saree", state: "Assam", price: 19500, img: "muga.jpg", desc: "Rare, naturally golden-hued silk exclusive to Assam known for durability." },
    { name: "Chanderi Silk Cotton", state: "Madhya Pradesh", price: 5400, img: "chanderi.jpg", desc: "Sheer texture, light weight, and glossy transparency fit for royalty." },
    { name: "Pochampally Ikat Silk", state: "Telangana", price: 8900, img: "pochampally.jpg", desc: "Intricate geometric tie-and-dye patterns woven in Bhoodan Pochampally." },
    { name: "Bhagalpuri Tussar Silk", state: "Bihar", price: 4800, img: "bhagalpuri.jpg", desc: "Known as the Queen of all fabrics for its rich natural texture and comfort." },
    { name: "Kosa Tribal Silk Saree", state: "Chhattisgarh", price: 7800, img: "kosa.jpg", desc: "Handcrafted sturdy silk famous for its earthy tones and natural sheen." },
    { name: "Kashmiri Sozni Embroidered", state: "Jammu & Kashmir", price: 14000, img: "kashmiri.jpg", desc: "Fine silk saree adorned with delicate needlework inspired by Chinar leaves." }
];

let cart = [];

function displaySarees(list) {
    const grid = document.getElementById('sareeGrid');
    grid.innerHTML = "";
    list.forEach(s => {
        grid.innerHTML += `
            <div class="card">
                <div>
                    <img src="${s.img}" alt="${s.name}" class="card-img" onerror="this.src='https://placehold.co{encodeURIComponent(s.name)}'">
                    <div class="card-body">
                        <span class="state-tag">${s.state}</span>
                        <h3>${s.name}</h3>
                        <p>${s.desc}</p>
                    </div>
                </div>
                <div class="card-footer">
                    <span class="price">₹${s.price.toLocaleString()}</span>
                    <button class="add-btn" onclick="addToCart('${s.name}', ${s.price})">+ Add to Cart</button>
                </div>
            </div>
        `;
    });
}

function filterCatalog() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const selectedState = document.getElementById('stateDropdown').value;

    const filtered = sareesData.filter(s => {
        const matchesState = (selectedState === "All" || s.state === selectedState);
        const matchesSearch = (s.name.toLowerCase().includes(query) || s.state.toLowerCase().includes(query));
        return matchesState && matchesSearch;
    });
    displaySarees(filtered);
}

function askAIStylist() {
    const occasion = document.getElementById('occasionSelect').value;
    const budget = document.getElementById('budgetSelect').value;
    const resultBox = document.getElementById('aiResult');

    if (!occasion || !budget) {
        alert("Please select both an Occasion and a Budget first!");
        return;
    }

    let rec = "", targetState = "All";
    if (budget === "low") {
        rec = "<strong>🌿 AI Suggestion: Bhagalpuri Tussar (Bihar) or Kerala Kasavu (Kerala)</strong><br>Elegant, lightweight handlooms under ₹5,000 ideal for office or pujas.";
        targetState = "Bihar";
    } else if (occasion === "wedding" && budget === "high") {
        rec = "<strong>👑 AI Suggestion: Golden Muga Silk (Assam) or Kanchipuram (Tamil Nadu)</strong><br>Regal, heirloom-quality pure silks designed for grand weddings.";
        targetState = "Assam";
    } else if (occasion === "festival" || budget === "medium") {
        rec = "<strong>🦚 AI Suggestion: Yeola Paithani (Maharashtra) or Chanderi Silk (Madhya Pradesh)</strong><br>Vibrant festive weaves with traditional zari craftsmanship!";
        targetState = "Maharashtra";
    } else {
        rec = "<strong>💫 AI Suggestion: Royal Banarasi Brocade (Uttar Pradesh)</strong><br>Timeless elegance suitable for any special celebration.";
        targetState = "Uttar Pradesh";
    }

    resultBox.innerHTML = rec;
    resultBox.style.display = "block";
    document.getElementById('stateDropdown').value = targetState;
    filterCatalog();
}

function addToCart(name, price) {
    cart.push({ name, price });
    document.getElementById('cartCount').textContent = cart.length;
    alert(`✅ "${name}" added to your cart!`);
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    const itemsDiv = document.getElementById('cartItems');
    const totalSpan = document.getElementById('cartTotal');

    if (modal.style.display === "flex") {
        modal.style.display = "none";
        return;
    }

    if (cart.length === 0) {
        itemsDiv.innerHTML = "Your cart is empty.";
        totalSpan.textContent = "0";
    } else {
        let total = 0;
        itemsDiv.innerHTML = cart.map((item, idx) => {
            total += item.price;
            return `<div>${idx + 1}. ${item.name} - <strong>₹${item.price.toLocaleString()}</strong></div>`;
        }).join("");
        totalSpan.textContent = total.toLocaleString();
    }
    modal.style.display = "flex";
}

function checkoutOrder() {
    if (cart.length === 0) return alert("Your cart is empty!");
    alert("🎉 Thank you for shopping with VastraSetu! Your traditional handloom order has been placed.");
    cart = [];
    document.getElementById('cartCount').textContent = "0";
    toggleCart();
}

// Initial load
displaySarees(sareesData);

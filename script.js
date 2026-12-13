function filterSarees(state, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if (state === 'All' || card.getAttribute('data-state') === state) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function askAIStylist() {
    const occasion = document.getElementById('occasionSelect').value;
    const budget = document.getElementById('budgetSelect').value;
    const resultBox = document.getElementById('aiResult');

    if (!occasion || !budget) {
        alert("Please select both an Occasion and a Budget first!");
        return;
    }

    let recommendation = "";
    let recommendedState = "All";

    if (budget === "low") {
        recommendation = "<strong>✨ AI Suggestion: Traditional Bengali Tant (West Bengal)</strong><br>For a budget under ₹5,000, breathable handloom cotton Tant sarees offer unmatched elegance and comfort.";
        recommendedState = "West Bengal";
    } else if (occasion === "wedding" && budget === "high") {
        recommendation = "<strong>👑 AI Suggestion: Kanchipuram Temple Silk (Tamil Nadu)</strong><br>For grand weddings in a luxury budget, pure mulberry Kanjeevaram gives a regal, timeless look.";
        recommendedState = "Tamil Nadu";
    } else if (occasion === "festival" || budget === "medium") {
        recommendation = "<strong>🦚 AI Suggestion: Yeola Paithani (Maharashtra)</strong><br>Rich gold zari work and vibrant peacock motifs make Paithani the top pick for festivals!";
        recommendedState = "Maharashtra";
    } else {
        recommendation = "<strong>💫 AI Suggestion: Royal Banarasi Brocade (Uttar Pradesh)</strong><br>A classic silk choice that suits almost every special celebration with grace.";
        recommendedState = "Uttar Pradesh";
    }

    resultBox.innerHTML = recommendation;
    resultBox.style.display = "block";

    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.textContent === recommendedState) {
            filterSarees(recommendedState, btn);
        }
    });
}

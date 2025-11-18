// Popup script for Tab Trade

async function updateStats() {
  try {
    const response = await browser.runtime.sendMessage({ action: "getStats" });

    document.getElementById("tabCount").textContent = response.tabCount;
    document.getElementById("credits").textContent = response.credits;

    // Update credit bar
    const percentage = Math.min((response.credits / response.creditsRequired) * 100, 100);
    const creditBar = document.getElementById("creditBar");
    const creditText = document.getElementById("creditText");

    creditBar.style.width = percentage + "%";
    creditText.textContent = `${response.credits}/${response.creditsRequired}`;

    // Change color based on credits
    if (response.credits >= response.creditsRequired) {
      creditBar.style.background = "linear-gradient(90deg, #48c774, #3ec46d)";
    } else if (response.credits > 0) {
      creditBar.style.background = "linear-gradient(90deg, #ffdd57, #ffc83d)";
    } else {
      creditBar.style.background = "linear-gradient(90deg, #f14668, #e03856)";
    }
  } catch (error) {
    console.error("Error getting stats:", error);
  }
}

// Update stats when popup opens
updateStats();

// Update stats every second while popup is open
setInterval(updateStats, 1000);

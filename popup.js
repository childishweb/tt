async function updateStats() {
  try {
    const response = await browser.runtime.sendMessage({ action: "getStats" });

    const bar = response.credits >= response.creditsRequired ? "[##]" :
                response.credits > 0 ? "[# ]" : "[  ]";

    const output = `tab-trade
---------
tabs:    ${response.tabCount}
credits: ${response.credits}/${response.creditsRequired} ${bar}

rule: close 2, open 1`;

    document.getElementById("output").textContent = output;
  } catch (error) {
    document.getElementById("output").textContent = "error: " + error.message;
  }
}

updateStats();
setInterval(updateStats, 1000);

function parseNumber(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

function formatCurrency(value) {
  return value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function calculate() {
  const transferAmount = parseNumber(
    document.getElementById("transfer-amount").value
  );
  const fxSpreadPercent = parseNumber(
    document.getElementById("fx-spread").value
  );
  const networkFee = parseNumber(
    document.getElementById("network-fee").value
  );
  const payoutFee = parseNumber(
    document.getElementById("payout-fee").value
  );

  if (transferAmount <= 0) {
    document.getElementById("total-cost").textContent = "Enter transfer amount";
    document.getElementById("final-payout").textContent = "—";
    document.getElementById("platform-margin").textContent = "—";
    return;
  }

  const fxSpreadValue = (transferAmount * fxSpreadPercent) / 100;

  const totalCostToSender = transferAmount + networkFee;
  const finalPayoutToRecipient = Math.max(
    transferAmount - fxSpreadValue - payoutFee,
    0
  );
  const platformMargin = fxSpreadValue + payoutFee;

  document.getElementById("total-cost").textContent =
    "$" + formatCurrency(totalCostToSender);
  document.getElementById("final-payout").textContent =
    "$" + formatCurrency(finalPayoutToRecipient);
  document.getElementById("platform-margin").textContent =
    "$" + formatCurrency(platformMargin);
}

function calculateRouteMetrics(routeLabel, fxSpreadPercent, networkFee, payoutFee, transferAmount) {
  const fxSpreadValue = (transferAmount * fxSpreadPercent) / 100;
  const totalCostToSender = transferAmount + networkFee;
  const finalPayoutToRecipient = Math.max(
    transferAmount - fxSpreadValue - payoutFee,
    0
  );
  const platformMargin = fxSpreadValue + payoutFee;

  return {
    label: routeLabel,
    totalCostToSender,
    finalPayoutToRecipient,
    platformMargin,
  };
}

function optimizeRoutes() {
  const transferAmount = parseNumber(
    document.getElementById("transfer-amount").value
  );

  if (transferAmount <= 0) {
    document.getElementById("best-route-name").textContent =
      "Enter transfer amount first";
    document.getElementById("best-route-payout").textContent = "—";
    document.getElementById("best-route-cost").textContent = "—";
    document.getElementById("best-route-margin").textContent = "—";
    return;
  }

  const routes = [
    {
      label: "Route A",
      fx: parseNumber(document.getElementById("route-a-fx").value),
      network: parseNumber(document.getElementById("route-a-network").value),
      payout: parseNumber(document.getElementById("route-a-payout").value),
    },
    {
      label: "Route B",
      fx: parseNumber(document.getElementById("route-b-fx").value),
      network: parseNumber(document.getElementById("route-b-network").value),
      payout: parseNumber(document.getElementById("route-b-payout").value),
    },
    {
      label: "Route C",
      fx: parseNumber(document.getElementById("route-c-fx").value),
      network: parseNumber(document.getElementById("route-c-network").value),
      payout: parseNumber(document.getElementById("route-c-payout").value),
    },
  ];

  const activeRoutes = routes.filter(
    (r) => r.fx > 0 || r.network > 0 || r.payout > 0
  );

  if (activeRoutes.length === 0) {
    document.getElementById("best-route-name").textContent =
      "Enter at least one route";
    document.getElementById("best-route-payout").textContent = "—";
    document.getElementById("best-route-cost").textContent = "—";
    document.getElementById("best-route-margin").textContent = "—";
    return;
  }

  const metrics = activeRoutes.map((r) =>
    calculateRouteMetrics(r.label, r.fx, r.network, r.payout, transferAmount)
  );

  const best = metrics.reduce((bestSoFar, current) =>
    current.finalPayoutToRecipient > bestSoFar.finalPayoutToRecipient
      ? current
      : bestSoFar
  );

  // Clear previous best highlight
  ["route-a-group", "route-b-group", "route-c-group"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove("route-group--best");
    }
  });

  // Highlight best route card
  const bestGroupId =
    best.label === "Route A"
      ? "route-a-group"
      : best.label === "Route B"
      ? "route-b-group"
      : best.label === "Route C"
      ? "route-c-group"
      : null;
  if (bestGroupId) {
    const bestEl = document.getElementById(bestGroupId);
    if (bestEl) {
      bestEl.classList.add("route-group--best");
    }
  }

  document.getElementById("best-route-name").textContent = best.label;
  document.getElementById("best-route-payout").textContent =
    "$" + formatCurrency(best.finalPayoutToRecipient);
  document.getElementById("best-route-cost").textContent =
    "$" + formatCurrency(best.totalCostToSender);
  document.getElementById("best-route-margin").textContent =
    "$" + formatCurrency(best.platformMargin);
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("calculate-btn");
  button.addEventListener("click", calculate);

  ["transfer-amount", "fx-spread", "network-fee", "payout-fee"].forEach((id) =>
    document.getElementById(id).addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        calculate();
      }
    })
  );

  const optimizeButton = document.getElementById("optimize-btn");
  if (optimizeButton) {
    optimizeButton.addEventListener("click", optimizeRoutes);
  }
});


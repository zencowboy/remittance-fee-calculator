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
});


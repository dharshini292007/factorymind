export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || amount === "" || isNaN(amount)) {
    return "$0.00";
  }
  if (typeof amount === "string" && (amount.includes("$") || amount.includes("€") || amount.includes("₹"))) {
    return amount;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(Number(amount));
};

export const formatValue = (val, fallback = "Not Available") => {
  if (val === undefined || val === null || val === "" || val === "undefined" || val === "null") {
    return fallback;
  }
  if (Array.isArray(val)) {
    return val.length > 0 ? val.join(", ") : fallback;
  }
  if (typeof val === "object") {
    return JSON.stringify(val);
  }
  return String(val);
};

export const formatDate = (dateString) => {
  if (!dateString) return new Date().toLocaleString();
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch (e) {
    return dateString;
  }
};

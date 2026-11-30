/**
 * StockFlow Financial Number & Date Formatters
 * Ensures consistent tabular currency rendering with Indian Rupee (\u20B9) symbol
 * and eliminates character encoding artifacts.
 */

const RUPEE = '\u20B9';

export const formatCurrency = (val) => {
  if (val === null || val === undefined || isNaN(val)) return `${RUPEE}0.00`;
  return `${RUPEE}${Number(val).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

export const formatSignedCurrency = (val) => {
  if (val === null || val === undefined || isNaN(val)) return `${RUPEE}0.00`;
  const num = Number(val);
  const sign = num > 0 ? '+' : num < 0 ? '-' : '';
  const abs = Math.abs(num);
  return `${sign}${RUPEE}${abs.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
};

export const formatPercent = (val) => {
  if (val === null || val === undefined || isNaN(val)) return '0.00%';
  const num = Number(val);
  const sign = num > 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
};

export const formatDateTime = (timestamp) => {
  if (!timestamp) return 'Just now';
  try {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch {
    return String(timestamp);
  }
};
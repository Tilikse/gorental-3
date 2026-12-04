export function calculateRentalPrice(price, startDate, endDate, pricingType = 'Per Day') {
  if (!startDate || !endDate) return 0;
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diffDays = Math.max(1, Math.ceil((end - start) / 86400000));
  const unit = pricingType === 'Per Year'
    ? Math.max(1, diffDays / 365)
    : pricingType === 'Per Month'
      ? Math.max(1, diffDays / 30)
      : pricingType === 'Per Week'
        ? Math.max(1, diffDays / 7)
        : diffDays;
  return Math.ceil(Number(price) * unit);
}

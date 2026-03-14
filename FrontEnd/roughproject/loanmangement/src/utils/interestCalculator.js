// utils/interestCalculator.js

/**
 * Calculate simple interest
 * @param {number} principal - Loan amount
 * @param {number} annualRate - Annual interest rate (e.g., 10 for 10%)
 * @param {number} durationMonths - Duration in months
 * @returns {number} total interest
 */
export const calculateSimpleInterest = (
  principal,
  annualRate,
  durationMonths
) => {
  if (!principal || !annualRate || !durationMonths) return 0;

  const interest =
    (principal * annualRate * durationMonths) / (12 * 100);

  return Number(interest.toFixed(2));
};

/**
 * Calculate total repayment (principal + interest)
 */
export const calculateTotalRepayment = (
  principal,
  annualRate,
  durationMonths
) => {
  const interest = calculateSimpleInterest(
    principal,
    annualRate,
    durationMonths
  );

  return Number((principal + interest).toFixed(2));
};

/**
 * Calculate EMI (Equated Monthly Installment)
 */
export const calculateEMI = (
  principal,
  annualRate,
  durationMonths
) => {
  if (!principal || !annualRate || !durationMonths) return 0;

  const monthlyRate = annualRate / 12 / 100;

  const emi =
    (principal *
      monthlyRate *
      Math.pow(1 + monthlyRate, durationMonths)) /
    (Math.pow(1 + monthlyRate, durationMonths) - 1);

  return Number(emi.toFixed(2));
};
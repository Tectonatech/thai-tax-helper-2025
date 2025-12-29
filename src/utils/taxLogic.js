export const TAX_BRACKETS = [
    { limit: 150000, rate: 0 },
    { limit: 300000, rate: 0.05 },
    { limit: 500000, rate: 0.10 },
    { limit: 750000, rate: 0.15 },
    { limit: 1000000, rate: 0.20 },
    { limit: 2000000, rate: 0.25 },
    { limit: 5000000, rate: 0.30 },
    { limit: Infinity, rate: 0.35 },
];

export const MAX_STANDARD_DEDUCTION = 100000;
export const MAX_SSO = 9000; // Social Security

export const calculateTax = (income, deductions) => {
    // 1. Total Income
    const totalIncome = (income.salary || 0) + (income.bonus || 0) + (income.other || 0);

    // 2. Expenses (Standard Deduction)
    // 50% of income but not exceeding 100,000
    const expenses = Math.min(totalIncome * 0.5, MAX_STANDARD_DEDUCTION);

    // 3. Total Deductions
    let totalDeductions = expenses;

    // 3.1 Personal & Family
    totalDeductions += 60000; // Personal Care
    if (deductions.spouse) totalDeductions += 60000;
    if (deductions.children) totalDeductions += (deductions.children * 30000); // Simplified, ignores 2nd child 60k rule for now unless detailed
    if (deductions.parents) totalDeductions += (deductions.parents * 30000);
    if (deductions.disabledCare) totalDeductions += (deductions.disabledCare * 60000);

    // 3.2 Insurance & Savings
    totalDeductions += Math.min(deductions.socialSecurity || 0, MAX_SSO);

    const lifeInsurance = Math.min(deductions.lifeInsurance || 0, 100000);
    const healthInsurance = Math.min(deductions.healthInsurance || 0, 25000);
    // Life + Health (self) max 100,000
    const generalInsurance = Math.min(lifeInsurance + healthInsurance, 100000);
    totalDeductions += generalInsurance;

    if (deductions.parentHealthInsurance) {
        totalDeductions += Math.min(deductions.parentHealthInsurance, 15000);
    }

    // Retirement Funds (RMF + SSF + PF + Pension Life Ins + etc <= 500k)
    // 1. Provident Fund (PVD): Max 15% of income, capped at 500k
    const pfLimit = Math.min(totalIncome * 0.15, 500000);
    const pf = Math.min(deductions.providentFund || 0, pfLimit);

    // 2. RMF: Max 30% of income, capped at 500k
    const rmfLimit = Math.min(totalIncome * 0.30, 500000);
    const rmf = Math.min(deductions.rmf || 0, rmfLimit);

    // 3. SSF: Max 30% of income, capped at 200k
    const ssfLimit = Math.min(totalIncome * 0.30, 200000);
    const ssf = Math.min(deductions.ssf || 0, ssfLimit);

    // 4. Pension Life Insurance: Max 15% of income, capped at 200k
    const pensionLifeLimit = Math.min(totalIncome * 0.15, 200000);
    const pensionLife = Math.min(deductions.pensionLifeInsurance || 0, pensionLifeLimit);

    // Thai ESG (Separate 300k limit): Max 30% of income
    const thaiEsgLimit = Math.min(totalIncome * 0.30, 300000);
    const thaiEsg = Math.min(deductions.thaiEsg || 0, thaiEsgLimit);
    totalDeductions += thaiEsg;

    // Calculate Retirement Cap (500k group)
    // Logic: RMF + SSF + PF + PensionLife + NationalSavingsFund <= 500,000
    const retirementSum = rmf + ssf + pf + pensionLife;
    const cappedRetirement = Math.min(retirementSum, 500000);
    totalDeductions += cappedRetirement;

    // 3.3 Stimulus
    if (deductions.easyReceipt) {
        totalDeductions += Math.min(deductions.easyReceipt, 50000);
    }
    // Interest on housing loan
    if (deductions.housingInterest) {
        totalDeductions += Math.min(deductions.housingInterest, 100000);
    }

    // 3.4 Donations
    // Normal donations: max 10% of net income AFTER other deductions
    // Education/Sport/Social: 2x deduction, max 10% net income

    const incomeBeforeDonation = Math.max(0, totalIncome - totalDeductions);
    const maxDonationLimit = incomeBeforeDonation * 0.10;

    const donation2xAmount = (deductions.donation2x || 0) * 2;
    const donation1xAmount = (deductions.donationGeneral || 0);

    // Apply 2x first
    const actualDonation2x = Math.min(donation2xAmount, maxDonationLimit);
    const remainingDonationLimit = maxDonationLimit - actualDonation2x;
    const actualDonation1x = Math.min(donation1xAmount, remainingDonationLimit);

    totalDeductions += (actualDonation2x + actualDonation1x);

    // 4. Net Taxable Income
    const netTaxableIncome = Math.max(0, totalIncome - totalDeductions);

    // 5. Calculate Tax
    let remainingIncome = netTaxableIncome;
    let taxPayable = 0;
    const taxDetail = [];

    let previousLimit = 0;

    for (let bracket of TAX_BRACKETS) {
        if (remainingIncome <= 0) break;

        const range = bracket.limit - previousLimit;
        const taxableAmount = Math.min(remainingIncome, range);
        const taxAmount = taxableAmount * bracket.rate;

        if (taxableAmount > 0) {
            taxDetail.push({
                bracket: `${previousLimit.toLocaleString()} - ${bracket.limit === Infinity ? 'MAX' : bracket.limit.toLocaleString()}`,
                rate: bracket.rate * 100,
                amount: taxableAmount,
                tax: taxAmount
            });
        }

        taxPayable += taxAmount;
        remainingIncome -= taxableAmount;
        previousLimit = bracket.limit;

        if (bracket.limit === Infinity) break;
    }

    // Withholding Tax Calculation
    const wht = Math.abs(income.wht || 0); // Ensure positive
    const taxStatus = wht > taxPayable ? 'Refund' : 'Payable';
    const finalTaxAmount = Math.abs(taxPayable - wht);

    return {
        totalIncome,
        totalExpenses: expenses,
        totalDeductions: totalDeductions - expenses, // Show deductions separate from expenses
        netTaxableIncome,
        taxPayable,
        wht,
        taxStatus,
        finalTaxAmount,
        taxDetail,
        deductionBreakdown: {
            expenses,
            personal: 60000,
            generalInsurance,
            retirement: cappedRetirement,
            thaiEsg,
            stimulus: (deductions.easyReceipt || 0) + (deductions.housingInterest || 0), // Simplified
            donations: actualDonation2x + actualDonation1x
        }
    };
};

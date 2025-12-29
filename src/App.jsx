import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Layout from './components/Layout';
import IncomeInput from './components/IncomeInput';
import DeductionPanel from './components/DeductionPanel';
import TaxSummary from './components/TaxSummary';
import Suggestions from './components/Suggestions';
import { calculateTax } from './utils/taxLogic';

function App() {
  const [income, setIncome] = useState({
    salary: 0,
    bonus: 0,
    other: 0
  });

  const [deductions, setDeductions] = useState({
    spouse: false,
    children: 0,
    parents: 0,
    disabledCare: 0,
    socialSecurity: 0,
    lifeInsurance: 0,
    healthInsurance: 0,
    parentHealthInsurance: 0,
    providentFund: 0,
    rmf: 0,
    ssf: 0,
    thaiEsg: 0,
    pensionLifeInsurance: 0,
    easyReceipt: 0,
    housingInterest: 0,
    donationGeneral: 0,
    donation2x: 0
  });

  const taxResult = useMemo(() => {
    return calculateTax(income, deductions);
  }, [income, deductions]);

  return (
    <Layout>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Inputs */}
          <div className="w-full lg:w-2/3">
            <IncomeInput income={income} onChange={setIncome} />
            <DeductionPanel deductions={deductions} onChange={setDeductions} />
          </div>

          {/* Right Column: Sticky Summary */}
          <div className="w-full lg:w-1/3">
            <TaxSummary taxResult={taxResult} />
            <Suggestions taxResult={taxResult} deductions={deductions} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default App;

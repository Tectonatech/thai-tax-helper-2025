import React from 'react';
import { formatTHB } from '../utils/formatter';

const TaxSummary = ({ taxResult }) => {
    const { netTaxableIncome, taxPayable, taxDetail, totalDeductions, totalIncome } = taxResult;

    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 sticky top-6">
            <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b border-slate-100">
                สรุปภาษีของคุณ
            </h2>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">รายได้รวม</span>
                    <span className="font-medium">{formatTHB(totalIncome)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">รวมรายการลดหย่อน</span>
                    <span className="font-medium text-green-600">-{formatTHB(totalDeductions + taxResult.totalExpenses)}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-dashed border-slate-200">
                    <span className="text-slate-700 font-semibold">เงินได้วิสุทธิ (Net Taxable)</span>
                    <span className="font-bold text-slate-800">{formatTHB(netTaxableIncome)}</span>
                </div>
            </div>

            <div className={`rounded-lg p-5 text-center text-white mb-6 shadow-md ${taxResult.taxStatus === 'Refund' ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-slate-800 to-slate-900'}`}>
                <p className="text-xs text-white/80 mb-1 uppercase tracking-wider">
                    {taxResult.taxStatus === 'Refund' ? 'เงินคืนภาษี (Refund)' : 'ภาษีที่ต้องจ่ายเพิ่ม (Tax Payable)'}
                </p>
                <p className="text-3xl font-bold text-white">
                    {formatTHB(taxResult.finalTaxAmount)}
                </p>
                {taxResult.wht > 0 && (
                    <p className="text-xs text-white/70 mt-2">
                        จากภาษีคำนวณ {formatTHB(taxResult.taxPayable)} <br />
                        หัก ณ ที่จ่ายแล้ว {formatTHB(taxResult.wht)}
                    </p>
                )}
            </div>

            <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">รายละเอียดการคำนวณ</h3>
                <div className="space-y-2 text-xs">
                    {taxDetail.map((step, idx) => (
                        <div key={idx} className="flex justify-between items-center text-slate-500">
                            <span>{step.bracket} ({step.rate}%)</span>
                            <span>{formatTHB(step.tax)}</span>
                        </div>
                    ))}
                    {taxDetail.length === 0 && (
                        <div className="text-center text-slate-400 py-2">ไม่เสียภาษี</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaxSummary;

import React from 'react';
import { formatTHB } from '../utils/formatter';

const Suggestions = ({ taxResult, deductions }) => {
    // Basic logic to suggest top 3 ways to save
    const suggestions = [];

    // 1. Thai ESG
    const currentThaiEsg = deductions.thaiEsg || 0;
    const maxThaiEsg = 300000;
    // Real check: max is lesser of 300k OR 30% income
    const totalIncome = taxResult.totalIncome || 0;
    const realMaxThaiEsg = Math.min(maxThaiEsg, totalIncome * 0.30);

    if (currentThaiEsg < realMaxThaiEsg && taxResult.taxPayable > 0) {
        // Calculate potential saving
        const topRate = taxResult.taxDetail.length > 0 ? taxResult.taxDetail[taxResult.taxDetail.length - 1].rate : 0;
        if (topRate > 0) {
            suggestions.push({
                title: "ซื้อกองทุน Thai ESG เพิ่ม",
                desc: `คุณยังซื้อได้อีก ${formatTHB(realMaxThaiEsg - currentThaiEsg)} เพื่อลดหย่อนภาษีได้สูงสุด ${formatTHB((realMaxThaiEsg - currentThaiEsg) * (topRate / 100))}`,
                priority: 1
            });
        }
    }

    // 1.5 Retirement Group (RMF/SSF)
    // Check if under 500k cap AND under individual % limits
    const retirementUsed = taxResult.deductionBreakdown.retirement; // This is the capped amount used
    // We can't easily know EXACTLY which one to buy without complex logic, but we can suggest RMF/SSF generically if gap exists
    if (retirementUsed < 500000 && taxResult.taxPayable > 0) {
        const gap = 500000 - retirementUsed;
        // Check RMF specific headroom
        const rmfHeadroom = Math.min(totalIncome * 0.30, 500000) - (deductions.rmf || 0);
        const ssfHeadroom = Math.min(totalIncome * 0.30, 200000) - (deductions.ssf || 0);

        const realHeadroom = Math.max(0, Math.min(gap, Math.max(rmfHeadroom, ssfHeadroom)));

        if (realHeadroom > 0) {
            suggestions.push({
                title: "ซื้อ RMF/SSF เพิ่ม",
                desc: `คุณยังเติม RMF/SSF ได้อีกประมาณ ${formatTHB(realHeadroom)} (ตรวจสอบสิทธิ์รายกองทุนอีกครั้ง)`,
                priority: 2
            });
        }
    }

    // 2. Easy E-Receipt
    const currentEasy = deductions.easyReceipt || 0;
    if (currentEasy < 50000 && taxResult.taxPayable > 0) {
        suggestions.push({
            title: "ใช้สิทธิ์ Easy E-Receipt",
            desc: `อย่าลืมขอ e-Tax Invoice ช่วงม.ค.-ก.พ. 68 อีก ${formatTHB(50000 - currentEasy)}`,
            priority: 2
        });
    }

    if (suggestions.length === 0) return null;

    return (
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 mt-6">
            <h3 className="font-bold text-orange-800 flex items-center gap-2 mb-3">
                💡 คำแนะนำลดภาษีเพิ่ม (Tax Tips)
            </h3>
            <div className="space-y-3">
                {suggestions.map((s, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-lg border border-orange-100 shadow-sm">
                        <p className="font-semibold text-slate-800 text-sm">{s.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{s.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Suggestions;

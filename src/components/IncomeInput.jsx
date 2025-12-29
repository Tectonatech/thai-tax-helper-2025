import React from 'react';
import { formatTHB } from '../utils/formatter';

const IncomeInput = ({ income, onChange }) => {
    const handleChange = (field, value) => {
        onChange({ ...income, [field]: parseFloat(value) || 0 });
    };

    const totalIncome = (income.salary || 0) + (income.bonus || 0) + (income.other || 0);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 mb-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">1</span>
                รายได้ (Income)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">เงินเดือน (ทั้งปี)</label>
                    <input
                        type="number"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="0"
                        value={income.salary || ''}
                        onChange={(e) => handleChange('salary', e.target.value)}
                    />
                    <p className="text-xs text-slate-400 mt-1">รวมเงินเดือน 12 เดือน</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">โบนัส</label>
                    <input
                        type="number"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="0"
                        value={income.bonus || ''}
                        onChange={(e) => handleChange('bonus', e.target.value)}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">รายได้อื่นๆ (ประเภท 1-2)</label>
                    <input
                        type="number"
                        className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        placeholder="0"
                        value={income.other || ''}
                        onChange={(e) => handleChange('other', e.target.value)}
                    />
                    <p className="text-xs text-slate-400 mt-1">เช่น ค่านายหน้า, ค่าคอมฯ</p>
                </div>

                <div className="md:col-span-3">
                    <div className="h-px bg-slate-100 my-2"></div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1 text-red-500">ภาษีหัก ณ ที่จ่าย (WHT)</label>
                    <input
                        type="number"
                        className="w-full px-4 py-2 rounded-lg border border-red-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                        placeholder="0"
                        value={income.wht || ''}
                        onChange={(e) => handleChange('wht', e.target.value)}
                    />
                    <p className="text-xs text-slate-400 mt-1">จำนวนภาษีที่ถูกหักไปแล้ว</p>
                </div>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg flex justify-between items-center">
                <span className="text-slate-600 font-medium">รวมรายได้ทั้งหมด</span>
                <span className="text-xl font-bold text-blue-700">{formatTHB(totalIncome)}</span>
            </div>
        </div>
    );
};

export default IncomeInput;

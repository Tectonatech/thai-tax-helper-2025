import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'; // Need to install heroicons or use text

// Simple reusable accordion item
const AccordionItem = ({ title, isOpen, onToggle, children }) => {
    return (
        <div className="border-b border-slate-100 last:border-0">
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors"
            >
                <span className="font-medium text-slate-700">{title}</span>
                <span className="text-slate-400">
                    {isOpen ? '▼' : '▶'}
                </span>
            </button>
            {isOpen && (
                <div className="p-4 bg-slate-50 border-t border-slate-100">
                    {children}
                </div>
            )}
        </div>
    );
};

const DeductionPanel = ({ deductions, onChange }) => {
    const [openSection, setOpenSection] = useState('family');

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    const handleChange = (field, value) => {
        onChange({ ...deductions, [field]: parseFloat(value) || 0 });
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-6">
            <div className="p-6 border-b border-slate-100">
                <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm">2</span>
                    รายการลดหย่อน (Deductions)
                </h2>
            </div>

            <AccordionItem
                title="1. ส่วนตัวและครอบครัว (Personal & Family)"
                isOpen={openSection === 'family'}
                onToggle={() => toggleSection('family')}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                        <label className="text-sm text-slate-600">คู่สมรส (ไม่มีเงินได้) - 60,000</label>
                        <input
                            type="checkbox"
                            className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
                            checked={!!deductions.spouse}
                            onChange={(e) => onChange({ ...deductions, spouse: e.target.checked })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">บุตร (คนละ 30,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            placeholder="จำนวนบุตร"
                            value={deductions.children || ''}
                            onChange={(e) => handleChange('children', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">บิดามารดา (คนละ 30,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            placeholder="จำนวนคน"
                            value={deductions.parents || ''}
                            onChange={(e) => handleChange('parents', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ผู้พิการ (คนละ 60,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            placeholder="จำนวนคน"
                            value={deductions.disabledCare || ''}
                            onChange={(e) => handleChange('disabledCare', e.target.value)}
                        />
                    </div>
                </div>
            </AccordionItem>

            <AccordionItem
                title="2. ประกันและเงินออม (Insurance & Savings)"
                isOpen={openSection === 'insurance'}
                onToggle={() => toggleSection('insurance')}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ประกันสังคม (สูงสุด 9,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.socialSecurity || ''}
                            onChange={(e) => handleChange('socialSecurity', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ประกันชีวิตทั่วไป</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.lifeInsurance || ''}
                            onChange={(e) => handleChange('lifeInsurance', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ประกันสุขภาพตนเอง</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.healthInsurance || ''}
                            onChange={(e) => handleChange('healthInsurance', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ประกันสุขภาพพ่อแม่</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.parentHealthInsurance || ''}
                            onChange={(e) => handleChange('parentHealthInsurance', e.target.value)}
                        />
                    </div>
                </div>
            </AccordionItem>

            <AccordionItem
                title="3. การลงทุน (Investment)"
                isOpen={openSection === 'investment'}
                onToggle={() => toggleSection('investment')}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">กองทุนสำรองเลี้ยงชีพ (PVD)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.providentFund || ''}
                            onChange={(e) => handleChange('providentFund', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">RMF (กองทุนรวมเพื่อการเลี้ยงชีพ)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.rmf || ''}
                            onChange={(e) => handleChange('rmf', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">SSF (กองทุนรวมเพื่อการออม)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.ssf || ''}
                            onChange={(e) => handleChange('ssf', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">Thai ESG (ลดหย่อนสูงสุด 300,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.thaiEsg || ''}
                            onChange={(e) => handleChange('thaiEsg', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ประกันชีวิตบำนาญ</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.pensionLifeInsurance || ''}
                            onChange={(e) => handleChange('pensionLifeInsurance', e.target.value)}
                        />
                    </div>
                </div>
            </AccordionItem>

            <AccordionItem
                title="4. กระตุ้นเศรษฐกิจ & บริจาค"
                isOpen={openSection === 'stimulus'}
                onToggle={() => toggleSection('stimulus')}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">Easy E-Receipt (สูงสุด 50,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.easyReceipt || ''}
                            onChange={(e) => handleChange('easyReceipt', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">ดอกเบี้ยบ้าน (สูงสุด 100,000)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.housingInterest || ''}
                            onChange={(e) => handleChange('housingInterest', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">บริจาคทั่วไป (1 เท่า)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.donationGeneral || ''}
                            onChange={(e) => handleChange('donationGeneral', e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-slate-600 mb-1">บริจาคการศึกษา/กีฬา/รพ. (2 เท่า)</label>
                        <input
                            type="number"
                            className="w-full px-3 py-2 rounded border border-slate-300"
                            value={deductions.donation2x || ''}
                            onChange={(e) => handleChange('donation2x', e.target.value)}
                        />
                    </div>
                </div>
            </AccordionItem>
        </div>
    );
};

export default DeductionPanel;

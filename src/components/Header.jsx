import React from 'react';

const Header = () => {
    return (
        <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
            <div className="container mx-auto px-4 py-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Thai Tax Helper 2568</h1>
                        <p className="opacity-90 mt-1 text-sm font-light">วางแผนภาษีปี 2025/2568 ง่ายๆ ด้วยตัวเอง</p>
                    </div>
                    <div className="hidden md:block text-right text-xs opacity-75">
                        <p>Updated for Tax Year 2025</p>
                        <p>Calculates PIT & Deductions</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;

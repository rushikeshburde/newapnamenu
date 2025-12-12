import React, { useState, useEffect, useRef } from 'react';
import { Eye, Copy, FileDown, Upload, X, Calendar, Image as ImageIcon } from 'lucide-react';
import QRCode from 'qrcode';

interface QRBuilderProps {
    onSimulateScan: () => void;
    onQRCountChange: (count: number) => void;
}

export const QRBuilder: React.FC<QRBuilderProps> = ({ onSimulateScan, onQRCountChange }) => {
    const [color, setColor] = useState('#7c3aed');
    const [bgColor, setBgColor] = useState('#ffffff');
    const [bgImage, setBgImage] = useState<string | null>(null);
    const [qrType, setQrType] = useState<'all' | 'specific'>('specific');
    const [tableNum, setTableNum] = useState('12');
    const [logo, setLogo] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const restaurantUrl = "https://apnamenu.com/menu/urban-bites?table=12";
    const finalUrl = qrType === 'specific' ? `${restaurantUrl}?table=${tableNum}` : restaurantUrl;

    // Generate QR code whenever URL or color changes
    useEffect(() => {
        if (canvasRef.current) {
            QRCode.toCanvas(canvasRef.current, finalUrl, {
                width: 200,
                margin: 2,
                color: {
                    dark: color,
                    light: '#ffffff'
                }
            });
        }
    }, [finalUrl, color]);

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setLogo(event.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setBgImage(event.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const loadImage = (src: string): Promise<HTMLImageElement> => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.src = src;
            img.onload = () => resolve(img);
            img.onerror = reject;
        });
    };

    const downloadQRCode = async () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = 1024;
        canvas.height = 1024;

        // Draw background
        if (bgImage) {
            try {
                const img = await loadImage(bgImage);
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;
                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            } catch (e) {
                ctx.fillStyle = bgColor;
                ctx.fillRect(0, 0, 1024, 1024);
            }
        } else {
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, 1024, 1024);
        }

        // Draw title
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        const titleText = qrType === 'specific' ? `Table ${tableNum}` : 'General Menu';
        ctx.fillText(titleText, 512, 150);

        // Draw subtitle
        ctx.fillStyle = '#6B7280';
        ctx.font = '32px sans-serif';
        ctx.fillText('Scan to order', 512, 900);

        // Generate QR code on temporary canvas
        const qrCanvas = document.createElement('canvas');
        await QRCode.toCanvas(qrCanvas, finalUrl, {
            width: 500,
            margin: 2,
            color: {
                dark: color,
                light: '#ffffff'
            }
        });

        // Draw white background for QR if needed
        const qrSize = 500;
        const startX = (1024 - qrSize) / 2;
        const startY = (1024 - qrSize) / 2;

        if (bgImage || bgColor !== '#ffffff') {
            ctx.fillStyle = '#ffffff';
            const padding = 40;
            ctx.beginPath();
            if (ctx.roundRect) {
                ctx.roundRect(startX - padding, startY - padding, qrSize + padding * 2, qrSize + padding * 2, [40]);
            } else {
                ctx.rect(startX - padding, startY - padding, qrSize + padding * 2, qrSize + padding * 2);
            }
            ctx.fill();
        }

        // Draw QR code
        ctx.drawImage(qrCanvas, startX, startY, qrSize, qrSize);

        // Draw logo in center if provided
        if (logo) {
            try {
                const img = await loadImage(logo);
                const centerX = 512;
                const centerY = 512;
                const logoSize = 120;

                // White circle background
                ctx.beginPath();
                ctx.arc(centerX, centerY, logoSize / 2 + 10, 0, 2 * Math.PI);
                ctx.fillStyle = '#ffffff';
                ctx.fill();

                // Draw logo
                ctx.save();
                ctx.beginPath();
                ctx.arc(centerX, centerY, logoSize / 2, 0, 2 * Math.PI);
                ctx.clip();
                ctx.drawImage(img, centerX - logoSize / 2, centerY - logoSize / 2, logoSize, logoSize);
                ctx.restore();
            } catch (e) {
                console.error("Logo load failed", e);
            }
        }

        // Draw "Powered by ApnaMenu" branding at bottom
        ctx.textAlign = 'center';
        ctx.font = '24px sans-serif';
        ctx.fillStyle = '#9CA3AF'; // Gray color
        ctx.fillText('Powered by ', 440, 960);

        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#374151'; // Darker gray for ApnaMenu
        ctx.fillText('ApnaMenu', 590, 960);


        // Download
        const link = document.createElement('a');
        link.download = `qrcode-${titleText.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        // Notify parent about QR count increment
        onQRCountChange(1);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">QR Code Builder</h1>
                    <p className="text-gray-500 text-sm">Customize and download your table QR codes.</p>
                </div>
                <button onClick={onSimulateScan} className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-800 flex items-center gap-2 shadow-lg shadow-gray-200">
                    <Eye size={16} /> Simulate Customer Scan
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 h-full">
                    <h3 className="font-bold text-gray-800 mb-6">Customization Options</h3>

                    <div className="space-y-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">QR Color</label>
                            <div className="flex gap-4">
                                {['#000000', '#7c3aed', '#2563eb', '#ea580c', '#16a34a'].map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => setColor(c)}
                                        className={`w-10 h-10 rounded-full transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-2 ring-gray-300 scale-110' : ''}`}
                                        style={{ backgroundColor: c }}
                                    ></button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Card Background</label>
                            <div className="flex gap-4 mb-4">
                                {['#ffffff', '#f3f4f6', '#fee2e2', '#dbeafe', '#fef3c7'].map((c) => (
                                    <button
                                        key={c}
                                        onClick={() => { setBgColor(c); setBgImage(null); }}
                                        className={`w-10 h-10 rounded-full border border-gray-200 transition-transform hover:scale-110 ${bgColor === c && !bgImage ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                                        style={{ backgroundColor: c }}
                                    ></button>
                                ))}
                            </div>

                            <div className="flex items-center gap-4">
                                {bgImage ? (
                                    <div className="relative w-full h-24 rounded-xl border border-gray-200 overflow-hidden group">
                                        <img src={bgImage} alt="Background" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => setBgImage(null)}
                                                className="text-white text-xs font-bold flex items-center gap-1"
                                            >
                                                <X size={14} /> Remove Image
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <label className="w-full border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-500 hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer h-24">
                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center gap-2">
                                                <ImageIcon size={16} />
                                                <span className="text-xs font-medium">Upload Background Image</span>
                                            </div>
                                            <span className="text-[10px] text-gray-400 mt-1">JPG, PNG</span>
                                        </div>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleBgImageUpload} />
                                    </label>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">QR Target</label>
                            <select
                                value={qrType}
                                onChange={(e) => setQrType(e.target.value as 'all' | 'specific')}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                            >
                                <option value="all">General Menu (No specific table)</option>
                                <option value="specific">Specific Table Number</option>
                            </select>
                        </div>

                        {qrType === 'specific' && (
                            <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Table Number</label>
                                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary-500">
                                    <span className="bg-gray-50 px-3 py-2.5 text-gray-500 text-sm border-r border-gray-300">Table #</span>
                                    <input
                                        type="number"
                                        value={tableNum}
                                        onChange={(e) => setTableNum(e.target.value)}
                                        min="1"
                                        className="flex-1 px-3 py-2.5 text-sm outline-none"
                                        placeholder="e.g. 12"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Logo Overlay</label>
                            <div className="flex items-center gap-4">
                                {logo ? (
                                    <div className="relative w-20 h-20 rounded-xl border border-gray-200 overflow-hidden group">
                                        <img src={logo} alt="Logo" className="w-full h-full object-cover" />
                                        <button
                                            onClick={() => setLogo(null)}
                                            className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                ) : (
                                    <label className="w-full border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-500 hover:border-primary-500 hover:bg-primary-50 transition-colors cursor-pointer h-20">
                                        <div className="flex flex-col items-center">
                                            <div className="flex items-center gap-2">
                                                <Upload size={16} />
                                                <span className="text-xs font-medium">Upload Logo</span>
                                            </div>
                                            <span className="text-[10px] text-gray-400 mt-1">Max 2MB (PNG, JPG)</span>
                                        </div>
                                        <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                                    </label>
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Destination URL</label>
                            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-xs text-gray-600 font-mono break-all">
                                {finalUrl}
                            </div>
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button
                                onClick={downloadQRCode}
                                className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-bold hover:bg-primary-700 flex justify-center items-center gap-2 shadow-lg shadow-primary-200 transition-all active:scale-95"
                            >
                                <FileDown size={18} /> Download PNG
                            </button>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(finalUrl);
                                    alert('URL copied to clipboard!');
                                }}
                                className="px-5 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 text-gray-700 flex justify-center items-center gap-2 font-medium transition-colors"
                            >
                                <Copy size={18} /> Copy Link
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center py-8">
                    <div
                        className="p-8 rounded-3xl shadow-2xl border-4 border-gray-900 w-80 relative transition-all duration-500 overflow-hidden"
                        style={{
                            backgroundColor: bgColor,
                            backgroundImage: bgImage ? `url(${bgImage})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md whitespace-nowrap z-20">
                            {qrType === 'specific' ? `Table ${tableNum}` : 'General Menu'}
                        </div>
                        <div className="text-center mb-8 mt-2 relative z-10">
                            <h4 className="text-2xl font-bold text-gray-900 tracking-tight" style={{ textShadow: bgImage ? '0 2px 4px rgba(255,255,255,0.8)' : 'none' }}>Scan for Menu</h4>
                            <p className="text-sm text-gray-500 font-medium" style={{ textShadow: bgImage ? '0 1px 2px rgba(255,255,255,0.8)' : 'none' }}>Apna Menu</p>
                        </div>
                        <div className={`aspect-square rounded-2xl p-4 mb-8 shadow-inner relative z-10 transition-colors flex items-center justify-center ${bgImage || bgColor !== '#ffffff' ? 'bg-white' : 'bg-gray-50 border border-gray-100'}`}>
                            <canvas ref={canvasRef} className="max-w-full h-auto" />
                        </div>
                        <div className="text-center text-xs text-gray-400 font-medium flex items-center justify-center gap-1 relative z-10">
                            Powered by <span className="font-bold text-gray-600">ApnaMenu</span>
                        </div>
                    </div>
                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm mb-3">Live Preview</p>
                        <div className="flex items-center gap-3 justify-center">
                            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                            <div className="w-2.5 h-2.5 rounded-full bg-primary-600 ring-2 ring-primary-100"></div>
                            <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

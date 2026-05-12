import React, { useState, useEffect } from 'react';
import { Calculator, Clock, TrendingDown, AlertTriangle, CheckCircle, Activity, Train } from 'lucide-react';

export default function App() {
  const [inputs, setInputs] = useState({
    tarif: 577.71,
    jarak: 409.518,
    ka: 1,
    tonase: 3050,
    jumlahKA: 26,
    jamOperasional: 24,
    simulasiEfisiensiMenit: 15
  });

  const [results, setResults] = useState({
    nilaiPerKA: 0,
    totalKerugian: 0,
    totalMenit: 0,
    kerugianPerMenit: 0,
    nilaiDiselamatkan: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs(prev => ({
      ...prev,
      [name]: value === '' ? '' : parseFloat(value) || 0
    }));
  };

  useEffect(() => {
    const tarif = inputs.tarif || 0;
    const jarak = inputs.jarak || 0;
    const ka = inputs.ka || 0;
    const tonase = inputs.tonase || 0;
    const jumlahKA = inputs.jumlahKA || 0;
    const jamOperasional = inputs.jamOperasional || 0;
    const efisiensi = inputs.simulasiEfisiensiMenit || 0;

    const nilaiPerKA = tarif * jarak * ka * tonase;
    const totalKerugian = nilaiPerKA * jumlahKA;
    const totalMenit = jamOperasional * 60;
    const kerugianPerMenit = totalMenit > 0 ? totalKerugian / totalMenit : 0;
    const nilaiDiselamatkan = kerugianPerMenit * efisiensi;

    setResults({
      nilaiPerKA,
      totalKerugian,
      totalMenit,
      kerugianPerMenit,
      nilaiDiselamatkan
    });
  }, [inputs]);

  const formatRp = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(number);
  };

  const formatNum = (number) => {
    return new Intl.NumberFormat('id-ID').format(number);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-3 sm:p-6 lg:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        
        {/* Header Section */}
        <header className="bg-white rounded-2xl shadow-sm p-4 sm:p-6 border-l-4 border-amber-500 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center gap-2 sm:gap-3">
              <Train className="text-amber-500 w-6 h-6 sm:w-8 sm:h-8 shrink-0" />
              <span>Kalkulator Risiko KA Babaranjang</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Sistem estimasi kerugian operasional dan identifikasi peluang efisiensi (Kaizen).
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          
          {/* Panel Kiri: Input Variabel */}
          <div className="lg:col-span-4 space-y-4 sm:space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold border-b pb-3 mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-blue-500 shrink-0" />
                Parameter Input
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">Tarif (Rp)</label>
                  <input type="number" name="tarif" value={inputs.tarif} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">Jarak (Km)</label>
                  <input type="number" name="jarak" value={inputs.jarak} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">KA</label>
                    <input type="number" name="ka" value={inputs.ka} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">Tonase per KA</label>
                    <input type="number" name="tonase" value={inputs.tonase} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                  </div>
                </div>
                <div className="border-t pt-4 mt-2">
                  <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">Jumlah Rangkaian (KA)</label>
                  <input type="number" name="jumlahKA" value={inputs.jumlahKA} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-slate-600 mb-1">Waktu Operasional (Jam)</label>
                  <input type="number" name="jamOperasional" value={inputs.jamOperasional} placeholder="0" onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 sm:py-2 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm sm:text-base" />
                </div>
              </div>
            </div>
          </div>

          {/* Panel Kanan: Rincian Perhitungan */}
          <div className="lg:col-span-8 space-y-4 sm:space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
              <h2 className="text-base sm:text-lg font-bold border-b pb-3 mb-4 sm:mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-500 shrink-0" />
                Langkah-langkah Perhitungan
              </h2>

              <div className="space-y-3 sm:space-y-4">
                {/* Step 1 */}
                <div className="bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Langkah 1: Nilai per KA</h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-mono bg-white p-1.5 rounded border inline-block break-all">
                      {inputs.tarif || 0} × {inputs.jarak || 0} × {inputs.ka || 0} × {formatNum(inputs.tonase || 0)}
                    </p>
                  </div>
                  <div className="text-left md:text-right mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-none border-slate-200">
                    <span className="block text-xs sm:text-sm text-slate-500">Hasil:</span>
                    <span className="text-base sm:text-lg font-bold text-slate-800">{formatRp(results.nilaiPerKA)}</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Langkah 2: Total Nilai</h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-mono bg-white p-1.5 rounded border inline-block break-all">
                      {formatRp(results.nilaiPerKA)} × {inputs.jumlahKA} KA
                    </p>
                  </div>
                  <div className="text-left md:text-right mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-none border-slate-200">
                    <span className="block text-xs sm:text-sm text-slate-500">Hasil:</span>
                    <span className="text-base sm:text-lg font-bold text-slate-800">{formatRp(results.totalKerugian)}</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Langkah 3: Konversi Waktu</h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-mono bg-white p-1.5 rounded border inline-block">
                      {inputs.jamOperasional} jam × 60 menit
                    </p>
                  </div>
                  <div className="text-left md:text-right mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-none border-slate-200">
                    <span className="block text-xs sm:text-sm text-slate-500">Hasil:</span>
                    <span className="text-base sm:text-lg font-bold text-slate-800">{formatNum(results.totalMenit)} menit</span>
                  </div>
                </div>

                {/* Step 4 (Final) */}
                <div className="bg-red-50 p-4 sm:p-5 rounded-xl border border-red-100 flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-red-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      Langkah 4: Kerugian/Menit
                    </h3>
                    <p className="text-xs sm:text-sm text-red-700/80 font-mono bg-white p-1.5 rounded border border-red-200 inline-block break-all">
                      {formatRp(results.totalKerugian)} ÷ {formatNum(results.totalMenit)} menit
                    </p>
                  </div>
                  <div className="text-left md:text-right mt-2 md:mt-0 pt-3 md:pt-0 border-t border-red-200 md:border-none">
                    <span className="block text-xs sm:text-sm text-red-600 mb-0.5">Estimasi Kerugian:</span>
                    <span className="text-xl sm:text-2xl lg:text-3xl font-black text-red-600 break-words leading-tight">
                      {formatRp(results.kerugianPerMenit)} <span className="text-base sm:text-lg font-bold">/ Menit</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Peluang Kaizen Section */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg p-4 sm:p-6 text-white relative overflow-hidden">
              {/* Ornamen Latar (Meningkatkan Estetika UI) */}
              <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
                <CheckCircle className="w-32 h-32" />
              </div>
              
              <div className="relative z-10 flex flex-col">
                <h2 className="text-lg sm:text-xl font-bold mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  Peluang Efisiensi (Kaizen)
                </h2>
                <p className="text-emerald-50 text-xs sm:text-sm max-w-xl mb-4 sm:mb-6">
                  Melalui identifikasi kerugian per menit, temukan celah efisiensi. Berapa nilai yang diselamatkan jika kita memangkas waktu keterlambatan?
                </p>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 bg-white/10 p-4 sm:p-5 rounded-xl border border-white/20 backdrop-blur-sm">
                  <div className="w-full sm:w-48 shrink-0">
                    <label className="block text-[10px] sm:text-xs text-emerald-100 uppercase tracking-wider mb-1.5">
                      Target Pengurangan (Menit)
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" />
                      <input 
                        type="number" 
                        name="simulasiEfisiensiMenit" 
                        value={inputs.simulasiEfisiensiMenit} 
                        placeholder="0"
                        onChange={handleChange}
                        className="w-full bg-white text-emerald-900 border-none rounded-lg pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 text-sm sm:text-base font-bold focus:ring-2 focus:ring-emerald-300 outline-none transition shadow-inner" 
                      />
                    </div>
                  </div>
                  
                  <div className="w-full sm:w-auto pt-2 sm:pt-0 sm:border-l sm:border-emerald-400/30 sm:pl-6 flex-1">
                    <span className="block text-[10px] sm:text-xs text-emerald-100 uppercase tracking-wider mb-1">Nilai yang Diselamatkan:</span>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-black flex items-center gap-2 text-white drop-shadow-md break-words">
                      <TrendingDown className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-200 shrink-0" />
                      {formatRp(results.nilaiDiselamatkan)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

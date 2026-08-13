import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Kolaborasi Proyek Software',
    message: '',
  });

  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS'>('IDLE');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('SENDING');
    setTimeout(() => {
      setStatus('SUCCESS');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051424]/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#122131] border border-[#00dbe9]/40 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,219,233,0.2)] p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00dbe9]">mail</span>
            <h3 className="font-['Montserrat'] text-lg font-bold text-[#dbfcff]">
              Init Connection Form
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#051424] text-[#b9cacb] hover:text-[#dbfcff] flex items-center justify-center transition-all cursor-pointer"
          >
            ✕
          </button>
        </div>

        {status === 'SUCCESS' ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#00dbe9]/20 border border-[#00dbe9] flex items-center justify-center mx-auto text-[#00dbe9]">
              <span className="material-symbols-outlined text-3xl">check_circle</span>
            </div>
            <h4 className="font-['Montserrat'] text-xl font-bold text-[#dbfcff]">
              Pesan Terikirim!
            </h4>
            <p className="font-['Inter'] text-xs text-[#b9cacb] max-w-xs mx-auto">
              Terima kasih, {formData.name}. Tim Azzaria, Maydreaan &amp; Iving akan merespons pesan Anda secepatnya.
            </p>
            <button
              onClick={() => {
                setStatus('IDLE');
                setFormData({ name: '', email: '', subject: 'Kolaborasi Proyek Software', message: '' });
                onClose();
              }}
              className="mt-2 px-6 py-2.5 rounded-xl bg-[#00dbe9] text-[#002022] font-['JetBrains_Mono'] font-bold text-xs cursor-pointer hover:bg-[#7df4ff]"
            >
              Kembali ke Dashboard
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-['JetBrains_Mono'] text-xs text-[#00dbe9] mb-1">
                Nama Lengkap / Instansi *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="cth. Budi Santoso / PT Tech Solution"
                className="w-full bg-[#051424] border border-[#3b494b] rounded-lg p-3 text-xs text-[#dbfcff] focus:border-[#00dbe9] outline-none font-['Inter']"
              />
            </div>

            <div>
              <label className="block font-['JetBrains_Mono'] text-xs text-[#00dbe9] mb-1">
                Email Kontak *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="nama@domain.com"
                className="w-full bg-[#051424] border border-[#3b494b] rounded-lg p-3 text-xs text-[#dbfcff] focus:border-[#00dbe9] outline-none font-['Inter']"
              />
            </div>

            <div>
              <label className="block font-['JetBrains_Mono'] text-xs text-[#00dbe9] mb-1">
                Topik / Keperluan
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-[#051424] border border-[#3b494b] rounded-lg p-3 text-xs text-[#dbfcff] focus:border-[#00dbe9] outline-none font-['Inter']"
              >
                <option value="Kolaborasi Proyek Software">Kolaborasi Proyek Software</option>
                <option value="Penawaran Pembuatan Website">Penawaran Pembuatan Website</option>
                <option value="Tanya Source Code Project">Tanya Source Code Project</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="block font-['JetBrains_Mono'] text-xs text-[#00dbe9] mb-1">
                Pesan / Detail Kebutuhan *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tuliskan ide proyek atau pertanyaan Anda di sini..."
                className="w-full bg-[#051424] border border-[#3b494b] rounded-lg p-3 text-xs text-[#dbfcff] focus:border-[#00dbe9] outline-none font-['Inter'] resize-none"
              ></textarea>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-[#051424] border border-[#3b494b] font-['JetBrains_Mono'] text-xs text-[#b9cacb] hover:text-[#dbfcff] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={status === 'SENDING'}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#00dbe9] to-[#ebb2ff] text-[#002022] font-['JetBrains_Mono'] font-bold text-xs hover:shadow-[0_0_20px_rgba(0,219,233,0.4)] transition-all cursor-pointer disabled:opacity-50"
              >
                {status === 'SENDING' ? 'Transmitting Data...' : 'Kirim Pesan'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

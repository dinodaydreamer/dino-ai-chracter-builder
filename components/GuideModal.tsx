import React from 'react';
import { Translations } from '../types';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'vi';
  t: Translations;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose, lang, t }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#0a0a0a] border border-accent w-full max-w-2xl max-h-[85vh] flex flex-col cinematic-shadow animate-fade-in">
        <div className="flex items-center justify-between p-4 border-b border-accent/30 bg-[#111]">
          <h2 className="text-accent font-serif font-bold tracking-widest uppercase">{t.guideTitle}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 text-gray-300 custom-scrollbar space-y-6 text-sm font-light">
          
          <section>
            <h3 className="text-white font-bold uppercase tracking-wider mb-2 border-b border-gray-800 pb-1">1. API Key Setup</h3>
            <p className="mb-2">
              {lang === 'en' 
                ? "You must obtain a Gemini API Key from Google AI Studio. Enter it in the top input box. The indicator will turn GREEN when verified."
                : "Bạn cần lấy Gemini API Key từ Google AI Studio. Nhập vào ô trống ở menu trên cùng. Đèn báo sẽ chuyển màu XANH khi đã xác thực."}
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold uppercase tracking-wider mb-2 border-b border-gray-800 pb-1">2. Character Reference (Quan trọng)</h3>
            <p className="mb-2">
              {lang === 'en' 
                ? "Upload character images in the left panel. IMPORTANT: You must rename the reference input (e.g., 'John', 'Sarah')."
                : "Tải ảnh nhân vật vào cột bên trái. QUAN TRỌNG: Bạn phải đặt tên cho ảnh (ví dụ: 'Nam', 'Lan') vào ô nhập tên bên dưới ảnh."}
            </p>
            <ul className="list-disc pl-5 text-gray-400 space-y-1">
              <li>
                {lang === 'en' 
                  ? "The AI uses these names to map characters in your script."
                  : "AI sẽ dùng tên này để tìm nhân vật tương ứng trong kịch bản."}
              </li>
              <li>
                 {lang === 'en' 
                  ? "If the script mentions 'John' and you have a reference named 'John', consistency is enforced."
                  : "Nếu kịch bản nhắc đến 'Nam' và bạn có ảnh tên 'Nam', AI sẽ vẽ đúng nhân vật đó."}
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-white font-bold uppercase tracking-wider mb-2 border-b border-gray-800 pb-1">3. Script & Storyboard</h3>
            <p className="mb-2">
              {lang === 'en' 
                ? "Paste your script in the middle panel or import a .txt file. The system smartly detects scenes based on headers like 'SCENE', 'EXT.', 'INT.', or numbered lists."
                : "Dán kịch bản vào cột giữa hoặc tải file .txt. Hệ thống tự động tách cảnh dựa trên các từ khóa như 'CẢNH', 'SCENE', hoặc danh sách số (1., 2.)."}
            </p>
          </section>

           <section>
            <h3 className="text-white font-bold uppercase tracking-wider mb-2 border-b border-gray-800 pb-1">4. Render & Download</h3>
            <p>
               {lang === 'en' 
                ? "Click 'Batch Render' to generate all shots, or act on individual scenes. Click the download icon on the image to save it in high quality."
                : "Nhấn 'Render Hàng loạt' để tạo toàn bộ, hoặc nút nhỏ trên từng thẻ. Nhấn icon tải về trên ảnh để lưu chất lượng cao."}
            </p>
          </section>
        </div>

        <div className="p-4 border-t border-accent/30 bg-[#111] flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-black font-bold text-xs uppercase tracking-widest transition-all"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
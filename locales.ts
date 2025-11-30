import { Translations } from './types';

export const locales: Record<'en' | 'vi', Translations> = {
  en: {
    appSubtitle: "Character & World Builder",
    apiKeyPlaceholder: "ENTER GEMINI API KEY",
    apiKeyRequired: "Required",
    verifying: "Verifying...",
    systemOnline: "System Online",
    authFailed: "Auth Failed",
    
    // Reference Panel
    productionConfig: "Production Config",
    modelEngine: "Model Engine",
    productionType: "Production Type",
    visualStyle: "Visual Style / Preset",
    customStyleLabel: "Custom Style Prompt",
    customStylePlaceholder: "E.g. 80s dark fantasy, oil painting...",
    frameRatio: "Frame Ratio",
    resolution: "Resolution",
    castAssets: "Cast & Assets",
    active: "ACTIVE",
    characterNameLabel: "Character Name",
    namePlaceholder: "NAME...",
    addReference: "Add Reference",
    
    // Script Editor
    scriptStoryboard: "Script / Storyboard",
    shotsDetected: "SHOTS DETECTED",
    importTxt: "Import TXT",
    scriptPlaceholder: "Paste your script here.\n\nSCENE 1 — BEDROOM – NIGHT\nThe room twists slightly as if stretched.\n\nSCENE 2 — OUTDOORS\nHeavy rain pours down.",
    initializeScenes: "Initialize Scenes",
    
    // Canvas
    boardTimeline: "Board Timeline",
    addShot: "Add Shot",
    renderingQueue: "RENDERING QUEUE...",
    stopRender: "Stop Render",
    batchRender: "Batch Render",
    timelineEmpty: "Timeline Empty",
    createFirstShot: "Create First Shot",
    processing: "Processing...",
    action: "Action",
    generatingFrame: "GENERATING FRAME...",
    noSignal: "NO SIGNAL",
    enterPrompt: "ENTER PROMPT...",
    error: "Error",
    
    // Guide
    guideTitle: "User Manual",
    close: "Close"
  },
  vi: {
    appSubtitle: "Xây dựng Nhân vật & Thế giới",
    apiKeyPlaceholder: "NHẬP GEMINI API KEY",
    apiKeyRequired: "Bắt buộc",
    verifying: "Đang kiểm tra...",
    systemOnline: "Hệ thống Sẵn sàng",
    authFailed: "Xác thực Lỗi",
    
    // Reference Panel
    productionConfig: "Cấu hình Sản xuất",
    modelEngine: "Bộ mô hình (Model)",
    productionType: "Thể loại Phim",
    visualStyle: "Phong cách / Preset",
    customStyleLabel: "Mô tả phong cách riêng",
    customStylePlaceholder: "Vd: Giả tưởng thập niên 80, tranh sơn dầu...",
    frameRatio: "Tỉ lệ khung hình",
    resolution: "Độ phân giải",
    castAssets: "Diễn viên & Tài nguyên",
    active: "ĐANG DÙNG",
    characterNameLabel: "Tên Nhân vật",
    namePlaceholder: "NHẬP TÊN...",
    addReference: "Thêm Tham chiếu",
    
    // Script Editor
    scriptStoryboard: "Kịch bản / Storyboard",
    shotsDetected: "CẢNH ĐƯỢC TÌM THẤY",
    importTxt: "Nhập file TXT",
    scriptPlaceholder: "Dán kịch bản của bạn vào đây.\n\nCẢNH 1 — PHÒNG NGỦ – ĐÊM\nCăn phòng méo nhẹ như bị kéo giãn.\n\nCẢNH 2 — NGOÀI TRỜI\nTrời mưa tầm tã.",
    initializeScenes: "Khởi tạo Phân cảnh",
    
    // Canvas
    boardTimeline: "Dòng thời gian",
    addShot: "Thêm Cảnh",
    renderingQueue: "ĐANG CHỜ RENDER...",
    stopRender: "Dừng Render",
    batchRender: "Render Hàng loạt",
    timelineEmpty: "Chưa có dữ liệu",
    createFirstShot: "Tạo Cảnh Đầu tiên",
    processing: "Đang xử lý...",
    action: "Thực hiện",
    generatingFrame: "ĐANG TẠO ẢNH...",
    noSignal: "KHÔNG TÍN HIỆU",
    enterPrompt: "NHẬP MÔ TẢ CẢNH...",
    error: "Lỗi",

    // Guide
    guideTitle: "Hướng dẫn Sử dụng",
    close: "Đóng"
  }
};
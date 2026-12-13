(function () {
  "use strict";

  const EXCLUDED_BRANCH_PATTERNS = [/cn\s*4/i, /ph[uú]\s*nhu[aậ]n/i];
  const DEPRECATED_HOTLINE_PATTERN = /1900\s*7129/g;
  const SENSITIVE_KEY_PATTERN = /(token|secret|password|pin|cccd|luong|salary|balance|so_du|sdt_khach|phone_customer|otp)/i;

  const DEFAULT_PORTAL_DATA = {
    meta: {
      portalName: "Cổng Quản Trị & Moodboard Hồng Ký Group",
      version: "1.0.0-public-safe",
      updatedAt: "2026-12-12T17:30:00+07:00",
      securityTier: "Tầng 1 — Public-Safe (Chỉ thông tin điều hành công khai, không dữ liệu nhạy cảm)",
      cskhHotline: "076.922.6264",
      excludedBranches: ["CN4 PHU NHUAN"],
      deprecatedHotlines: ["1900 7129"]
    },
    summary: {
      moodboardCount: 6,
      tasksTotal: 13,
      tasksDone: 7,
      activeBranches: 7,
      ecosystemApps: 6
    },
    sopQuickLinks: [
      {
        id: "sop-3s-4c",
        tag: "SOP Vận hành",
        title: "Quy chuẩn Vệ sinh 3S & Phục vụ 4C",
        description: "Sàng lọc – Sắp xếp – Sạch sẽ trước mở ca; Chào – Cười – Chăm sóc – Cảm ơn trong suốt ca phục vụ.",
        url: "https://lms.hongkymigia.vn",
        cta: "Mở bài học trên LMS"
      },
      {
        id: "link-thien-y",
        tag: "Public Web",
        title: "Website Sủi Cảo Thiên Ý",
        description: "Thực đơn công khai, ưu đãi khai trương 14/12–28/12/2026 và thông tin quán B4/21 Trần Đại Nghĩa.",
        url: "https://sui-cao-thien-y.pages.dev",
        cta: "Mở Web Thiên Ý"
      },
      {
        id: "sop-huy-bill",
        tag: "Kiểm soát R2",
        title: "Quy trình Hủy bill & Sự cố cúp điện",
        description: "Mọi thao tác hủy bill cần lý do minh bạch & xác nhận QLCN; tuyệt đối không cấp quyền sửa giá nhập/VAT cho thu ngân.",
        url: "https://lms.hongkymigia.vn",
        cta: "Xem quy trình chuẩn"
      }
    ],
    roles: [
      {
        id: "all",
        label: "Tất cả vai trò",
        short: "Tất cả",
        tier: "Tầng 1 Public-Safe",
        scope: "Xem toàn bộ Moodboard ấn phẩm, tiến độ công việc công khai, lịch CTKM và trạng thái hệ sinh thái."
      },
      {
        id: "tgd",
        label: "Tổng Giám Đốc (TGĐ)",
        short: "TGĐ",
        tier: "Tầng 1 + Tầng 2 (GitHub Private & Nội bộ LAN)",
        scope: "Duyệt tổng thể chiến dịch, ấn phẩm, phân quyền R2 và truy cập Web Hub 5173 nội bộ."
      },
      {
        id: "om",
        label: "Quản lý Vận hành (OM)",
        short: "OM",
        tier: "Tầng 1 Public-Safe",
        scope: "Theo dõi tiến độ liên phòng ban, lịch CTKM toàn chuỗi, tiêu chuẩn SOP 3S/4C và trạng thái hệ thống."
      },
      {
        id: "am",
        label: "Quản lý Khu vực (AM)",
        short: "AM",
        tier: "Tầng 1 Public-Safe",
        scope: "Kiểm tra triển khai POSM tại chi nhánh, lịch khuyến mãi và cập nhật nhân sự/vận hành."
      },
      {
        id: "qlcn",
        label: "Quản lý Chi nhánh (QLCN)",
        short: "QLCN",
        tier: "Tầng 1 Public-Safe",
        scope: "Tra cứu hotline chuẩn, thể lệ CTKM, quy chuẩn trưng bày ấn phẩm và nhắc việc chi nhánh."
      },
      {
        id: "bep",
        label: "Bếp trưởng",
        short: "Bếp trưởng",
        tier: "Tầng 1 Public-Safe",
        scope: "Theo dõi tiến độ chuẩn hóa BOM v2.2, thực đơn chiến dịch mới và trạng thái hệ thống Bếp KDS."
      },
      {
        id: "marketing",
        label: "Marketing & Thiết kế",
        short: "Marketing",
        tier: "Tầng 1 Public-Safe",
        scope: "Quản lý Moodboard ấn phẩm, quy chuẩn in ấn/nhận diện, Video Series và lịch đăng kênh."
      }
    ],
    moodboard: [
      {
        id: "mb-banner-thien-y",
        title: "Banner Sủi Cảo Thiên Ý 7.5m × 1.2m",
        subtitle: "Bản v3 Đặc Sắc · Mặt tiền khai trương & CTKM",
        category: "In ấn & POSM",
        brand: "Sủi Cảo Thiên Ý",
        status: "Hoàn thành",
        date: "12/12/2026",
        dimensions: "7,5m × 1,2m (Bạt Hiflex)",
        accent: "#9E1B24",
        accentSecondary: "#D49B35",
        folderRef: "hk-marketing/Banner-Thien-Y-7m5x1m2-12-12-2026/",
        highlights: [
          "Nền AI liền mạch không đóng khung vuông, logo tách nền PNG trong suốt",
          "Đúng địa chỉ B4/21 Trần Đại Nghĩa · Hotline 0981.645.670 · CSKH 076.922.6264",
          "Áp dụng giai đoạn ưu đãi 14/12 – 28/12/2026"
        ],
        roles: ["tgd", "om", "am", "qlcn", "marketing"]
      },
      {
        id: "mb-toroi-a5",
        title: "Tờ rơi A5 2 Mặt Sủi Cảo Thiên Ý",
        subtitle: "Bản in phát khu vực Bình Chánh & Trần Đại Nghĩa",
        category: "In ấn & POSM",
        brand: "Sủi Cảo Thiên Ý",
        status: "Hoàn thành",
        date: "10/12/2026",
        dimensions: "A5 (148 × 210mm) · 2 mặt",
        accent: "#B91C1C",
        accentSecondary: "#F59E0B",
        folderRef: "hk-marketing/To-Roi-A5-2-Mat-Thien-Y-10-12-2026/",
        highlights: [
          "Tích hợp mã QR Zalo OA & Fanpage Facebook sắc nét",
          "Trình bày món signature Sủi cảo, Mì khô, Dimsum dễ đọc",
          "Đã kiểm duyệt đúng 2 hotline chuẩn, loại bỏ thông tin cũ"
        ],
        roles: ["tgd", "om", "am", "qlcn", "marketing"]
      },
      {
        id: "mb-thankyou-card",
        title: "Thank You Card Thiên Ý (9 thẻ / A4)",
        subtitle: "Thẻ cảm ơn đính kèm đơn mang về & tại bàn",
        category: "In ấn & POSM",
        brand: "Sủi Cảo Thiên Ý",
        status: "Hoàn thành",
        date: "12/12/2026",
        dimensions: "9 thẻ/A4 Landscape · Fit to page",
        accent: "#7F1D1D",
        accentSecondary: "#C8922E",
        folderRef: "hk-marketing/Thank-You-Card-Thien-Y-12-12-2026/",
        highlights: [
          "Tối ưu máy in Brother T530DW (tắt Borderless, chừa lề dưới ≥ 4,2mm)",
          "Cụm QR Zalo OA + Facebook rõ chữ không bị cắt mép khi in",
          "Tông kem ấm tối giản, đồng bộ bộ nhận diện Thiên Ý"
        ],
        roles: ["tgd", "om", "qlcn", "marketing"]
      },
      {
        id: "mb-voucher-20-q2",
        title: "Voucher Giảm 20% CN Quận 2 (v2 Nền Món Ăn)",
        subtitle: "Ấn phẩm kích cầu quay lại · 6 tấm/A4",
        category: "In ấn & POSM",
        brand: "Hồng Ký Mì Gia",
        status: "Chờ chốt mã",
        date: "12/12/2026",
        dimensions: "6 tấm/A4 · Nền ảnh món thật",
        accent: "#9A3412",
        accentSecondary: "#EAB308",
        folderRef: "hk-marketing/Voucher-Giam-20-Toan-He-Thong-09-12-2026/",
        highlights: [
          "Áp dụng quy chuẩn CTKM mã M3 KiotViet, trần giảm tối đa 200.000đ/HĐ",
          "Phiên bản v2 nền món ăn thật tăng độ hấp dẫn thị giác",
          "Đang chờ chốt lô phát hành 60 hoặc 120 mã trên KiotViet"
        ],
        roles: ["tgd", "om", "am", "qlcn", "marketing"]
      },
      {
        id: "mb-web-thien-y",
        title: "Website Sủi Cảo Thiên Ý (Mì Cay Seoul Style)",
        subtitle: "Cổng thực đơn & ưu đãi công khai · Mobile-First",
        category: "Digital & Web",
        brand: "Sủi Cảo Thiên Ý",
        status: "Đang nâng cấp",
        date: "12/12/2026",
        dimensions: "Responsive Web · GitHub Pages",
        accent: "#881337",
        accentSecondary: "#D97706",
        folderRef: "web-sui-cao-thien-y/",
        highlights: [
          "Giao diện hiện đại phong cách chuỗi F&B chuyên nghiệp",
          "Tách lớp 100% khỏi Web Điều hành nội bộ 5173 — an toàn public",
          "Hiển thị đầy đủ thực đơn, bản đồ B4/21 Trần Đại Nghĩa & nút đặt bàn"
        ],
        roles: ["tgd", "om", "am", "qlcn", "bep", "marketing"]
      },
      {
        id: "mb-video-series-01",
        title: "Video Series 01 — Test 7 Ngày (7 tập 9:16)",
        subtitle: "Chuỗi clip ngắn TikTok · Reels · YouTube Shorts",
        category: "Video Series",
        brand: "Hồng Ký Group",
        status: "Hoàn thành",
        date: "12/12/2026",
        dimensions: "1080 × 1920 (9:16) · 7 tập",
        accent: "#1E293B",
        accentSecondary: "#E11D48",
        folderRef: "hk-marketing/xao-nau-video/series-01-test-7-ngay/",
        highlights: [
          "Trọn bộ 7 tập định dạng dọc chuẩn đa nền tảng ngắn",
          "Quy trình sản xuất nhanh kết hợp kịch bản & duyệt trước khi đăng",
          "Sẵn sàng lên lịch phủ sóng nhận diện thương hiệu cuối năm"
        ],
        roles: ["tgd", "om", "marketing"]
      }
    ],
    tasks: [
      {
        id: "t-01",
        title: "Hoàn thiện bộ ấn phẩm khai trương Sủi Cảo Thiên Ý (Banner 7.5m, Tờ rơi A5, Thank You Card)",
        department: "Marketing",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "Marketing",
        summary: "Đã xuất đủ file in chuẩn màu, nền liền mạch, kiểm tra lề in Brother T530DW và đúng hotline mới."
      },
      {
        id: "t-02",
        title: "Hoàn thiện Video Series 01 (7 tập dọc 9:16) cho TikTok & Fanpage",
        department: "Marketing",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "Marketing",
        summary: "Đủ 7 tập test 7 ngày kèm kịch bản và khung caption theo bộ nhận diện Hồng Ký Group."
      },
      {
        id: "t-03",
        title: "Nâng cấp giao diện Website Sủi Cảo Thiên Ý phong cách chuỗi hiện đại",
        department: "Marketing",
        status: "Đang chạy",
        date: "12/12/2026",
        ownerRole: "Marketing",
        summary: "Chuẩn hóa bố cục responsive, cập nhật chương trình ưu đãi 14/12–28/12/2026 và nút liên hệ nhanh."
      },
      {
        id: "t-04",
        title: "Chốt lô phát hành Voucher Giảm 20% CN Quận 2 (60/120 mã M3)",
        department: "Marketing",
        status: "Chờ duyệt",
        date: "12/12/2026",
        ownerRole: "TGĐ · QLCN",
        summary: "Thiết kế 6 tấm/A4 nền món ăn đã sẵn sàng; chờ chốt số lượng mã phát hành trên KiotViet."
      },
      {
        id: "t-05",
        title: "Rà soát & đề xuất tinh gọn 1.083 mã hàng KiotViet khớp BOM v2.2",
        department: "Vận hành/KiotViet",
        status: "Chờ duyệt",
        date: "12/12/2026",
        ownerRole: "OM · Bếp trưởng",
        summary: "Đã phân loại nhóm mã trùng tên, tách quy cách ĐVT và mã CCDC; trình Phương án A/B không xóa cứng mã cũ."
      },
      {
        id: "t-06",
        title: "Rà soát phân quyền tài khoản thu ngân chi nhánh (Cảnh báo R2)",
        department: "Vận hành/KiotViet",
        status: "Chờ duyệt",
        date: "12/12/2026",
        ownerRole: "TGĐ · OM",
        summary: "Kiểm soát chặt nguyên tắc không cấp quyền sửa giá nhập hoặc tắt thuế VAT cho tài khoản thu ngân."
      },
      {
        id: "t-07",
        title: "Cập nhật danh bạ chuẩn: bỏ CN4 Phú Nhuận đã đóng & thay 1900 7129",
        department: "Vận hành/KiotViet",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "OM · QLCN",
        summary: "Đồng bộ hotline CSKH 076.922.6264, CN1 028 6675 6665 và Thiên Ý 0981.645.670 trên toàn bộ tài liệu."
      },
      {
        id: "t-08",
        title: "Tiếp nhận hồ sơ nhân sự mới & mở vùng chấm công GPS chi nhánh",
        department: "Nhân sự/1Office",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "AM · QLCN",
        summary: "Hoàn tất hồ sơ nhân sự mới, hợp đồng thử việc và cấu hình vùng chấm công GPS Trần Đại Nghĩa; chờ Admin tổng cấp tài khoản đăng nhập."
      },
      {
        id: "t-09",
        title: "Vận hành cổng Đào tạo & Khảo thí nội bộ Hồng Ký LMS 24/7",
        department: "Nhân sự/1Office",
        status: "Hoàn thành",
        date: "10/12/2026",
        ownerRole: "OM · QLCN",
        summary: "Cổng lms.hongkymigia.vn chạy ổn định HTTPS, hỗ trợ nhân sự ôn tập quy trình 3S/4C và thi chứng nhận."
      },
      {
        id: "t-10",
        title: "Nộp duyệt mẫu ZNS Chúc Mừng Sinh Nhật Hội Viên tối ưu chi phí",
        department: "Zalo OA/ZNS",
        status: "Đang chạy",
        date: "12/12/2026",
        ownerRole: "Marketing · OM",
        summary: "Đã gửi duyệt mẫu chuẩn mới (ID 682609) tiết kiệm chi phí gửi; bộ worker đa thương hiệu đã vượt 12/12 bài kiểm thử."
      },
      {
        id: "t-11",
        title: "Chuẩn hóa kịch bản Chatbot Zalo OA theo danh bạ chi nhánh mới",
        department: "Zalo OA/ZNS",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "Marketing",
        summary: "Loại bỏ CN4 Phú Nhuận và đầu số cũ 1900 7129 khỏi luồng trả lời tự động."
      },
      {
        id: "t-12",
        title: "Xây dựng Cổng Moodboard Quản trị Public-Safe & chuẩn xuất trạng thái Hub",
        department: "Tự động hóa",
        status: "Hoàn thành",
        date: "12/12/2026",
        ownerRole: "TGĐ · OM",
        summary: "Phân tách 2 tầng bảo mật rõ ràng, kết nối dữ liệu trạng thái chung không rò rỉ dữ liệu tài chính hay cá nhân."
      },
      {
        id: "t-13",
        title: "Cập nhật bộ quy tắc & kỹ năng vận hành AI sau phiên 11–12/12/2026",
        department: "Tự động hóa",
        status: "Chờ duyệt",
        date: "12/12/2026",
        ownerRole: "TGĐ",
        summary: "Tổng hợp đề xuất tối ưu vệ sinh tab trình duyệt, quy chuẩn in ấn, ZNS và an toàn phân quyền."
      }
    ],
    promotions: [
      {
        id: "promo-thien-y",
        name: "Ưu Đãi Khai Trương Sủi Cảo Thiên Ý",
        branchScope: "Thiên Ý Trần Đại Nghĩa (B4/21)",
        period: "14/12/2026 – 28/12/2026",
        status: "Sắp chạy",
        codeRule: "Mã M3 KiotViet · Trần giảm tối đa 200.000đ/HĐ",
        channels: "Banner 7.5m, Tờ rơi A5, Thank You Card, Website Thiên Ý",
        note: "Áp dụng tại chỗ & mang về theo thể lệ niêm yết tại quán."
      },
      {
        id: "promo-q2-voucher",
        name: "Voucher Giảm 20% Toàn Hệ Thống / CN Quận 2",
        branchScope: "CN6 Quận 2 & hệ thống áp dụng",
        period: "Tháng 12/2026",
        status: "Chờ chốt mã",
        codeRule: "Mã M3 KiotViet · Trần giảm tối đa 200.000đ/HĐ",
        channels: "Voucher giấy 6 tấm/A4 (v2 nền món ăn)",
        note: "Không áp dụng đồng thời các CTKM giảm % khác."
      },
      {
        id: "promo-q2-combo",
        name: "CN Quận 2 — Giảm 15% & Mua 5 Tặng 1",
        branchScope: "CN6 Quận 2",
        period: "Tháng 12/2026",
        status: "Đang chạy",
        codeRule: "Giảm 15% theo trần 200K · Mua 5 Tặng 1 KHÔNG áp trần 200K",
        channels: "Bạt ngang 2m × 1.2m, Poster & Fanpage",
        note: "Đã chốt quy chuẩn riêng cho chương trình Mua 5 Tặng 1."
      },
      {
        id: "promo-tl-giovang",
        name: "CN Tên Lửa — Giờ Vàng Tháng 12",
        branchScope: "CN2 Tên Lửa",
        period: "Tháng 12/2026",
        status: "Đang chạy",
        codeRule: "Mã M3 KiotViet · Trần giảm tối đa 200.000đ/HĐ",
        channels: "Bạt dọc 1.2m × 2m, Poster tại bàn & Fanpage",
        note: "Đồng bộ lịch đăng bài Fanpage và POSM tại chi nhánh."
      }
    ],
    branches: [
      {
        code: "CN1",
        name: "CN 1 Trần Đại Nghĩa",
        brand: "Hồng Ký Mì Gia",
        address: "Số 1 Trần Đại Nghĩa, Xã Tân Nhựt, Bình Chánh, TP.HCM",
        hotline: "028 6675 6665",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Tách biệt vận hành với Sủi Cảo Thiên Ý."
      },
      {
        code: "TY-TDN",
        name: "Sủi Cảo Thiên Ý Trần Đại Nghĩa",
        brand: "Sủi Cảo Thiên Ý",
        address: "B4/21 Trần Đại Nghĩa, Xã Tân Nhựt, Bình Chánh, TP.HCM",
        hotline: "0981.645.670",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Cơ sở trọng điểm chiến dịch khai trương 14/12–28/12/2026."
      },
      {
        code: "CN2",
        name: "CN 2 Tên Lửa",
        brand: "Hồng Ký Mì Gia",
        address: "Khu vực Tên Lửa, Bình Tân, TP.HCM",
        hotline: "076.922.6264",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Liên hệ qua đầu mối CSKH chuẩn."
      },
      {
        code: "CN3",
        name: "CN 3 Quận 1",
        brand: "Hồng Ký Mì Gia",
        address: "Khu vực Quận 1, TP.HCM",
        hotline: "076.922.6264",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Dùng trực tiếp số CSKH 076.922.6264."
      },
      {
        code: "CN5",
        name: "CN 5 Âu Cơ",
        brand: "Hồng Ký Mì Gia",
        address: "Khu vực Âu Cơ, Quận 11, TP.HCM",
        hotline: "076.922.6264",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Đã áp dụng tiêu chuẩn kiểm soát quyền thu ngân R2."
      },
      {
        code: "CN6",
        name: "CN 6 Quận 2",
        brand: "Hồng Ký Mì Gia",
        address: "Khu vực Quận 2 (TP. Thủ Đức), TP.HCM",
        hotline: "076.922.6264",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Đang triển khai CTKM Giảm 15%, Mua 5 Tặng 1 & Voucher 20%."
      },
      {
        code: "KHO",
        name: "Kho Tổng & Kho Sản Xuất",
        brand: "Hồng Ký Group",
        address: "Hệ thống cung ứng nội bộ Hồng Ký",
        hotline: "076.922.6264",
        cskh: "076.922.6264",
        status: "Đang hoạt động",
        note: "Đang đối chiếu chuẩn hóa định lượng BOM v2.2."
      }
    ],
    ecosystem: [
      {
        id: "app-portal",
        name: "Cổng Moodboard & Quản trị Public-Safe",
        tier: "Tầng 1 · Public-Safe",
        status: "Sẵn sàng",
        health: "online",
        audience: "TGĐ, OM, AM, QLCN, Bếp trưởng, Marketing",
        description: "Hiển thị ấn phẩm, tiến độ công việc công khai, lịch CTKM, danh bạ hotline chuẩn và Google Sheet Yêu Cầu. Phát hành 24/7 trên GitHub Pages (0đ)."
      },
      {
        id: "app-thieny",
        name: "Website Sủi Cảo Thiên Ý",
        tier: "Tầng 1 · Public-Safe",
        status: "Đang hoạt động",
        health: "online",
        audience: "Khách hàng & Toàn hệ thống",
        description: "Web tĩnh công khai giới thiệu thực đơn, ưu đãi khai trương và bản đồ quán. Tách biệt hoàn toàn với hạ tầng nội bộ."
      },
      {
        id: "app-lms",
        name: "Hồng Ký LMS (Đào tạo & Khảo thí)",
        tier: "Tầng 1 · Đào tạo nội bộ",
        status: "Hoạt động 24/7",
        health: "online",
        audience: "Toàn thể nhân viên & QLCN",
        description: "Cổng đào tạo trực tuyến HTTPS (lms.hongkymigia.vn) phục vụ ôn tập SOP 3S/4C và thi chứng nhận định kỳ."
      },
      {
        id: "app-zns",
        name: "Hệ thống Zalo OA & ZNS Sinh Nhật",
        tier: "Tầng 2 · Tự động hóa có kiểm soát",
        status: "Chờ duyệt mẫu 682609",
        health: "pending",
        audience: "Marketing · OM",
        description: "Worker đa thương hiệu đã vượt kiểm thử tự động; chờ Zalo phê duyệt mẫu mới để kích hoạt lịch gửi sáng."
      },
      {
        id: "app-pos",
        name: "Hồng Ký POS FnB & Bếp KDS",
        tier: "Tầng 2 · Nội bộ cửa hàng",
        status: "Nội bộ LAN",
        health: "internal",
        audience: "QLCN · Thu ngân · Bếp trưởng",
        description: "Vận hành bán hàng, điều phối bếp KDS và kiểm soát định lượng món trong mạng nội bộ."
      },
      {
        id: "app-hub",
        name: "Web Điều Hành Trung Tâm (Control Plane)",
        tier: "Tầng 2 · Nội bộ LAN + GitHub Private",
        status: "Khóa nội bộ",
        health: "locked",
        audience: "Chỉ TGĐ & Kế toán trưởng",
        description: "Quản lý 16 AI Agent, đối soát doanh thu, hóa đơn thuế, 34 camera và nhân sự. Bắt buộc xác thực OTP, không mở public trần."
      }
    ],
    securityBoundaries: {
      tier1Allowed: [
        "Moodboard nhận diện thương hiệu, bản duyệt poster, banner, tờ rơi, video",
        "Trạng thái tiến độ đầu việc đã hoàn thành / đang chạy / chờ duyệt (đã ẩn dữ liệu cá nhân)",
        "Lịch CTKM đang áp dụng, quy chuẩn mã M3 và danh bạ hotline chi nhánh chuẩn",
        "Sổ tay quy trình vận hành SOP 3S/4C và trạng thái chung của hệ sinh thái ứng dụng"
      ],
      tier2Blocked: [
        "Số điện thoại khách hàng, thông tin CCCD, hợp đồng chi tiết và bảng lương nhân sự",
        "Doanh thu chi tiết, sổ Quỹ Tiền Mặt, hóa đơn thuế GTGT và số dư tài khoản / ví ZNS",
        "API Token, khóa bí mật (.env), mật khẩu đăng nhập, mã PIN và liên kết camera nội bộ",
        "Quyền chỉnh sửa trực tiếp dữ liệu KiotViet (giá nhập, VAT) hoặc ghi dữ liệu 1Office"
      ]
    }
  };

  const state = {
    data: cloneData(DEFAULT_PORTAL_DATA),
    sourceLabel: "Chế độ Offline trực tiếp",
    activeTab: "moodboard",
    selectedRole: "all",
    moodCategory: "Tất cả",
    taskDept: "Tất cả",
    taskStatus: "Tất cả",
    taskQuery: ""
  };

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeText(text) {
    return String(text == null ? "" : text).replace(DEPRECATED_HOTLINE_PATTERN, "076.922.6264");
  }

  function isExcludedBranch(branch) {
    const combined = `${branch.code || ""} ${branch.name || ""} ${branch.address || ""}`;
    return EXCLUDED_BRANCH_PATTERNS.some((pattern) => pattern.test(combined));
  }

  function stripSensitiveFields(record) {
    if (!record || typeof record !== "object") return record;
    const clean = {};
    Object.keys(record).forEach((key) => {
      if (!SENSITIVE_KEY_PATTERN.test(key)) {
        clean[key] = record[key];
      }
    });
    return clean;
  }

  function formatDateTime(isoString) {
    if (!isoString) return "12/12/2026";
    const parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return String(isoString);
    return parsed.toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function getStatusPillClass(statusText) {
    const normalized = String(statusText || "").toLowerCase();
    if (normalized.includes("hoàn thành") || normalized.includes("hoạt động") || normalized.includes("sẵn sàng") || normalized === "online") {
      return "pill-safe";
    }
    if (normalized.includes("chờ") || normalized.includes("đang chạy") || normalized.includes("nâng cấp") || normalized.includes("sắp") || normalized === "pending") {
      return "pill-pending";
    }
    if (normalized.includes("khóa") || normalized === "locked") {
      return "pill-locked";
    }
    return "pill-internal";
  }

  async function tryFetchJson(url) {
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) return null;
      return await response.json();
    } catch (_err) {
      return null;
    }
  }

  function mergeHubStatus(portalData, hubStatus) {
    if (!hubStatus || typeof hubStatus !== "object") return portalData;
    const merged = cloneData(portalData);
    const safeHub = stripSensitiveFields(hubStatus);

    if (safeHub.generatedAtVN || safeHub.updatedAt || safeHub.generatedAt || safeHub.timestamp) {
      merged.meta.updatedAt = safeHub.generatedAtVN || safeHub.updatedAt || safeHub.generatedAt || safeHub.timestamp;
    }

    if (safeHub.zns && safeHub.zns.statusLabel) {
      const znsApp = merged.ecosystem.find((item) => item.id === "app-zns");
      if (znsApp) {
        znsApp.status = sanitizeText(safeHub.zns.statusLabel);
      }
    }

    const rawApps = safeHub.ecosystemStatus || safeHub.ecosystem || safeHub.apps || safeHub.services || safeHub.systems;
    if (Array.isArray(rawApps) && rawApps.length > 0) {
      rawApps.forEach((rawApp) => {
        const cleanApp = stripSensitiveFields(rawApp);
        if (!cleanApp || !cleanApp.name) return;
        const match = merged.ecosystem.find(
          (item) =>
            item.id === cleanApp.id ||
            item.name.toLowerCase().includes(String(cleanApp.name).toLowerCase()) ||
            String(cleanApp.name).toLowerCase().includes(item.name.toLowerCase())
        );
        if (match) {
          if (cleanApp.status) match.status = sanitizeText(cleanApp.status);
          if (cleanApp.health) match.health = String(cleanApp.health);
          if (cleanApp.tierLabel || cleanApp.tier) match.tier = sanitizeText(cleanApp.tierLabel || cleanApp.tier);
          if (cleanApp.authMode) match.audience = sanitizeText(cleanApp.authMode);
          if (cleanApp.url && /^https?:\/\//i.test(cleanApp.url)) match.url = cleanApp.url;
        }
      });
    }

    if (Array.isArray(safeHub.branches) && safeHub.branches.length > 0) {
      const filtered = safeHub.branches
        .map(stripSensitiveFields)
        .filter((b) => b && b.name && !isExcludedBranch(b));
      if (filtered.length > 0) {
        merged.branches = filtered.map((b) => ({
          code: b.code || "CN",
          name: sanitizeText(b.name),
          brand: sanitizeText(b.brand || "Hồng Ký Group"),
          address: sanitizeText(b.address || "TP.HCM"),
          hotline: sanitizeText(b.hotline || merged.meta.cskhHotline),
          cskh: sanitizeText(b.cskh || merged.meta.cskhHotline),
          status: sanitizeText(b.status || "Đang hoạt động"),
          note: sanitizeText(b.note || "")
        }));
      }
    }

    return merged;
  }

  async function loadPortalData() {
    let baseData = cloneData(DEFAULT_PORTAL_DATA);
    let sourceLabel = "Chế độ Offline trực tiếp";

    const portalJson = await tryFetchJson("./data/portal-data.json");
    if (portalJson && portalJson.moodboard && portalJson.tasks) {
      baseData = portalJson;
      sourceLabel = "Nguồn: data/portal-data.json";
    }

    const hubJson = await tryFetchJson("../00-bo-nho/hub-status.json");
    if (hubJson) {
      baseData = mergeHubStatus(baseData, hubJson);
      sourceLabel = "Đồng bộ Live: hub-status.json";
    }

    // Always enforce branch exclusion & hotline sanitization
    baseData.branches = (baseData.branches || []).filter((b) => !isExcludedBranch(b));
    state.data = baseData;
    state.sourceLabel = sourceLabel;
    renderAll();
  }

  function renderRoleSelect() {
    const select = document.getElementById("roleSelect");
    select.innerHTML = state.data.roles
      .map((role) => `<option value="${escapeHtml(role.id)}">${escapeHtml(role.label)}</option>`)
      .join("");
    select.value = state.selectedRole;
  }

  function renderHeroAndKpis() {
    const activeRoleObj = state.data.roles.find((r) => r.id === state.selectedRole) || state.data.roles[0];
    document.getElementById("roleScopeText").textContent = `${activeRoleObj.label}: ${activeRoleObj.scope}`;
    document.getElementById("dataSourceBadge").textContent = state.sourceLabel;
    document.getElementById("lastUpdatedBadge").textContent = `Cập nhật: ${formatDateTime(state.data.meta.updatedAt)}`;

    const totalTasks = state.data.tasks.length;
    const doneTasks = state.data.tasks.filter((t) => t.status === "Hoàn thành").length;

    document.getElementById("kpiMoodboard").textContent = String(state.data.moodboard.length);
    document.getElementById("kpiDone").textContent = String(doneTasks);
    document.getElementById("kpiTasksTotal").textContent = `Trên tổng ${totalTasks} đầu việc công khai`;
    document.getElementById("kpiBranches").textContent = String(state.data.branches.length);
    document.getElementById("kpiApps").textContent = String(state.data.ecosystem.length);
  }

  function renderMoodboard() {
    const categories = ["Tất cả", ...new Set(state.data.moodboard.map((m) => m.category))];
    const filterContainer = document.getElementById("moodboardFilters");
    filterContainer.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="chip ${state.moodCategory === cat ? "active" : ""}" data-mood-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");

    const filtered = state.data.moodboard.filter((item) => {
      const catOk = state.moodCategory === "Tất cả" || item.category === state.moodCategory;
      const roleOk = state.selectedRole === "all" || !item.roles || item.roles.includes(state.selectedRole);
      return catOk && roleOk;
    });

    const grid = document.getElementById("moodboardGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state">Chưa có ấn phẩm phù hợp bộ lọc hiện tại. Hãy chọn "Tất cả" để xem đầy đủ.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="mood-card">
        <div class="mood-visual" style="background: linear-gradient(135deg, ${escapeHtml(item.accent)} 0%, ${escapeHtml(item.accentSecondary)} 100%);">
          <div class="mood-visual-top">
            <span class="mood-brand-tag">${escapeHtml(item.brand)}</span>
            <span class="pill ${getStatusPillClass(item.status)}">${escapeHtml(item.status)}</span>
          </div>
          <div class="mood-visual-title">${escapeHtml(item.title)}</div>
          <div class="mood-dim">${escapeHtml(item.dimensions)}</div>
        </div>
        <div class="mood-body">
          <div class="mood-meta">
            <span>${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.date)}</span>
          </div>
          <p class="mood-subtitle">${escapeHtml(item.subtitle)}</p>
          <ul class="mood-points">
            ${item.highlights.map((h) => `<li>${escapeHtml(sanitizeText(h))}</li>`).join("")}
          </ul>
          <div class="mood-footer">
            <span class="mood-ref" title="${escapeHtml(item.folderRef)}">📁 ${escapeHtml(item.folderRef)}</span>
            <button type="button" class="btn-link" data-open-mood="${escapeHtml(item.id)}">Xem chi tiết</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderTasks() {
    const depts = ["Tất cả", "Marketing", "Vận hành/KiotViet", "Nhân sự/1Office", "Zalo OA/ZNS", "Tự động hóa"];
    const statuses = ["Tất cả", "Hoàn thành", "Đang chạy", "Chờ duyệt"];

    document.getElementById("deptFilters").innerHTML = depts
      .map(
        (d) =>
          `<button type="button" class="chip ${state.taskDept === d ? "active" : ""}" data-task-dept="${escapeHtml(d)}">${escapeHtml(d)}</button>`
      )
      .join("");

    document.getElementById("statusFilters").innerHTML = statuses
      .map(
        (s) =>
          `<button type="button" class="chip ${state.taskStatus === s ? "active" : ""}" data-task-status="${escapeHtml(s)}">${escapeHtml(s)}</button>`
      )
      .join("");

    const query = state.taskQuery.trim().toLowerCase();
    const filtered = state.data.tasks.filter((task) => {
      const deptOk = state.taskDept === "Tất cả" || task.department === state.taskDept;
      const statusOk = state.taskStatus === "Tất cả" || task.status === state.taskStatus;
      const queryOk =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.summary.toLowerCase().includes(query) ||
        task.department.toLowerCase().includes(query);
      return deptOk && statusOk && queryOk;
    });

    const doneCount = filtered.filter((t) => t.status === "Hoàn thành").length;
    const pct = filtered.length ? Math.round((doneCount / filtered.length) * 100) : 0;

    document.getElementById("taskProgressSummary").innerHTML = `
      <div>
        <strong>${doneCount}/${filtered.length} đầu việc đã hoàn thành (${pct}%)</strong>
        <div style="font-size:0.8rem;color:var(--muted);">Bộ lọc hiện tại: ${escapeHtml(state.taskDept)} · ${escapeHtml(state.taskStatus)}</div>
      </div>
      <div class="progress-track" aria-label="Tỷ lệ hoàn thành ${pct}%">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    `;

    const list = document.getElementById("taskList");
    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">Không tìm thấy công việc phù hợp từ khóa hoặc bộ lọc.</div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (task) => `
      <article class="task-card">
        <div class="task-top">
          <span class="dept-tag">${escapeHtml(task.department)}</span>
          <span class="pill ${getStatusPillClass(task.status)}">${escapeHtml(task.status)}</span>
        </div>
        <h4 class="task-title">${escapeHtml(sanitizeText(task.title))}</h4>
        <p class="task-summary">${escapeHtml(sanitizeText(task.summary))}</p>
        <div class="task-foot">
          <span>Phụ trách: <strong>${escapeHtml(task.ownerRole)}</strong></span>
          <span>Mốc: ${escapeHtml(task.date)}</span>
        </div>
      </article>`
      )
      .join("");
  }

  function renderPromosAndBranches() {
    document.getElementById("promoGrid").innerHTML = state.data.promotions
      .map(
        (promo) => `
      <article class="promo-card">
        <div class="task-top">
          <span class="dept-tag">${escapeHtml(promo.branchScope)}</span>
          <span class="pill ${getStatusPillClass(promo.status)}">${escapeHtml(promo.status)}</span>
        </div>
        <h4>${escapeHtml(promo.name)}</h4>
        <p class="promo-meta"><strong>Thời gian:</strong> ${escapeHtml(promo.period)}</p>
        <p class="promo-meta"><strong>Quy chuẩn:</strong> ${escapeHtml(promo.codeRule)}</p>
        <p class="promo-meta"><strong>Ấn phẩm &amp; kênh:</strong> ${escapeHtml(promo.channels)}</p>
        <p class="promo-meta">${escapeHtml(promo.note)}</p>
      </article>`
      )
      .join("");

    document.getElementById("branchGrid").innerHTML = state.data.branches
      .map(
        (branch) => `
      <article class="branch-card">
        <div class="branch-head">
          <span class="branch-code">${escapeHtml(branch.code)}</span>
          <span class="pill pill-safe">${escapeHtml(branch.status)}</span>
        </div>
        <h4>${escapeHtml(branch.name)}</h4>
        <p class="branch-address">${escapeHtml(branch.address)}</p>
        <div class="branch-phones">
          <span>Hotline: <strong>${escapeHtml(branch.hotline)}</strong></span>
          <button type="button" class="copy-phone-btn" data-copy="${escapeHtml(branch.hotline)}">Sao chép</button>
        </div>
        <p class="branch-address">${escapeHtml(branch.note)}</p>
      </article>`
      )
      .join("");
  }

  function renderEcosystem() {
    document.getElementById("tier1List").innerHTML = state.data.securityBoundaries.tier1Allowed
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("tier2List").innerHTML = state.data.securityBoundaries.tier2Blocked
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("rolesGrid").innerHTML = state.data.roles
      .filter((r) => r.id !== "all")
      .map(
        (role) => `
      <article class="role-card">
        <div class="eco-top">
          <h4>${escapeHtml(role.label)}</h4>
          <span class="pill ${role.id === "tgd" ? "pill-locked" : "pill-safe"}">${escapeHtml(role.short)}</span>
        </div>
        <p><strong>Phân tầng:</strong> ${escapeHtml(role.tier)}</p>
        <p>${escapeHtml(role.scope)}</p>
      </article>`
      )
      .join("");

    const sopGrid = document.getElementById("sopQuickGrid");
    if (sopGrid) {
      sopGrid.innerHTML = (state.data.sopQuickLinks || [])
        .map(
          (link) => `
        <article class="role-card">
          <div class="eco-top">
            <span class="dept-tag">${escapeHtml(link.tag)}</span>
            <span class="pill pill-safe">Tầng 1</span>
          </div>
          <h4>${escapeHtml(link.title)}</h4>
          <p>${escapeHtml(link.description)}</p>
          <div class="eco-audience">
            <a class="btn-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-block;">${escapeHtml(link.cta)} ↗</a>
          </div>
        </article>`
        )
        .join("");
    }

    document.getElementById("ecosystemGrid").innerHTML = state.data.ecosystem
      .map(
        (app) => `
      <article class="eco-card">
        <div class="eco-top">
          <span class="dept-tag">${escapeHtml(app.tier)}</span>
          <span class="pill ${getStatusPillClass(app.health || app.status)}">${escapeHtml(app.status)}</span>
        </div>
        <h4>${escapeHtml(app.name)}</h4>
        <p>${escapeHtml(app.description)}</p>
        <div class="eco-audience">
          Đối tượng / Bảo mật: <strong>${escapeHtml(app.audience)}</strong>
          ${app.url ? ` · <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--crimson);font-weight:700;">Mở liên kết ↗</a>` : ""}
        </div>
      </article>`
      )
      .join("");
  }

  function renderAll() {
    renderRoleSelect();
    renderHeroAndKpis();
    renderMoodboard();
    renderTasks();
    renderPromosAndBranches();
    renderEcosystem();
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const isActive = panel.id === `panel-${tabId}`;
      panel.classList.toggle("active", isActive);
      panel.hidden = !isActive;
    });
  }

  function openMoodModal(moodId) {
    const item = state.data.moodboard.find((m) => m.id === moodId);
    if (!item) return;

    document.getElementById("modalEyebrow").textContent = `${item.brand} · ${item.category} · ${item.date}`;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalBody").innerHTML = `
      <p><strong>Mô tả:</strong> ${escapeHtml(item.subtitle)}</p>
      <p><strong>Kích thước / Định dạng:</strong> ${escapeHtml(item.dimensions)}</p>
      <p><strong>Trạng thái:</strong> <span class="pill ${getStatusPillClass(item.status)}">${escapeHtml(item.status)}</span></p>
      <p><strong>Thư mục nguồn nội bộ:</strong> <code>${escapeHtml(item.folderRef)}</code></p>
      <div>
        <strong>Điểm kiểm duyệt chính:</strong>
        <ul class="mood-points" style="margin-top:6px;">
          ${item.highlights.map((h) => `<li>${escapeHtml(sanitizeText(h))}</li>`).join("")}
        </ul>
      </div>
    `;
    document.getElementById("detailModal").hidden = false;
  }

  function closeModal() {
    document.getElementById("detailModal").hidden = true;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function copyPhone(phoneText) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(phoneText).then(
        () => showToast(`Đã sao chép số: ${phoneText}`),
        () => showToast(`Hotline: ${phoneText}`)
      );
    } else {
      showToast(`Hotline: ${phoneText}`);
    }
  }

  function bindEvents() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("roleSelect").addEventListener("change", (event) => {
      state.selectedRole = event.target.value;
      renderHeroAndKpis();
      renderMoodboard();
    });

    document.getElementById("refreshBtn").addEventListener("click", () => {
      loadPortalData().then(() => showToast("Đã làm mới dữ liệu cổng quản trị."));
    });

    document.getElementById("taskSearch").addEventListener("input", (event) => {
      state.taskQuery = event.target.value;
      renderTasks();
    });

    document.addEventListener("click", (event) => {
      const moodCatBtn = event.target.closest("[data-mood-cat]");
      if (moodCatBtn) {
        state.moodCategory = moodCatBtn.dataset.moodCat;
        renderMoodboard();
        return;
      }

      const taskDeptBtn = event.target.closest("[data-task-dept]");
      if (taskDeptBtn) {
        state.taskDept = taskDeptBtn.dataset.taskDept;
        renderTasks();
        return;
      }

      const taskStatusBtn = event.target.closest("[data-task-status]");
      if (taskStatusBtn) {
        state.taskStatus = taskStatusBtn.dataset.taskStatus;
        renderTasks();
        return;
      }

      const openMoodBtn = event.target.closest("[data-open-mood]");
      if (openMoodBtn) {
        openMoodModal(openMoodBtn.dataset.openMood);
        return;
      }

      const copyBtn = event.target.closest("[data-copy]");
      if (copyBtn) {
        copyPhone(copyBtn.dataset.copy);
        return;
      }

      if (event.target.id === "detailModal" || event.target.id === "modalCloseBtn") {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    loadPortalData();
  });
})();

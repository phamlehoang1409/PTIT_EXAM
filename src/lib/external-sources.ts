export interface VerifiedExternalSource {
  id: string;
  name: string;
  provider: 'github' | 'studocu' | 'cuuduongthancong' | 'gdrive';
  url: string;
  description: string;
  tags: string[];
  subjectCodes?: string[];
  autoIndexable?: boolean;
}

export const VERIFIED_PTIT_SOURCES: VerifiedExternalSource[] = [
  {
    id: 'gh-docs-ptit',
    name: 'khoivux/DocsPTIT',
    provider: 'github',
    url: 'https://github.com/khoivux/DocsPTIT',
    description:
      'Kho tài liệu ngành CNTT tại PTIT do sinh viên tổng hợp: slide bài giảng, giáo trình, đề thi giữa kỳ & cuối kỳ qua các năm và câu hỏi trắc nghiệm ôn thi.',
    tags: ['Đề thi', 'Slide', 'Trắc nghiệm', 'CNTT'],
    subjectCodes: ['INT1306', 'INT1313', 'INT1332', 'INT1336', 'INT1340'],
    autoIndexable: true,
  },
  {
    id: 'gh-giao-trinh-ptit',
    name: '0xl4p/Giao-Trinh-PTIT',
    provider: 'github',
    url: 'https://github.com/0xl4p/Giao-Trinh-PTIT',
    description:
      'Tổng hợp giáo trình PDF chính thức các học phần tại PTIT (CNTT, ATTT, Kỹ thuật lập trình, Cơ sở dữ liệu và đại cương).',
    tags: ['Giáo trình PDF', 'Đại cương', 'Chuyên ngành'],
    subjectCodes: ['INT1306', 'INT1313', 'SEC1301', 'BAS1150', 'BAS1203'],
    autoIndexable: true,
  },
  {
    id: 'gh-nvbangg-docs',
    name: 'nvbangg/PTIT-Docs',
    provider: 'github',
    url: 'https://github.com/nvbangg/PTIT-Docs',
    description:
      'Tổng hợp tài liệu học tập, mã nguồn bài tập lớn (BTL), công cụ hỗ trợ học tập dành cho sinh viên PTIT.',
    tags: ['BTL', 'Tài liệu', 'Code mẫu'],
    autoIndexable: true,
  },
  {
    id: 'gh-dsa-code-ptit',
    name: 'Lazygarde/Data_Structures_and_Algorithms_Code_PTIT',
    provider: 'github',
    url: 'https://github.com/Lazygarde/Data_Structures_and_Algorithms_Code_PTIT',
    description:
      'Lời giải tham khảo hệ thống bài tập Cấu trúc dữ liệu & Giải thuật (INT1306) trên Code PTIT.',
    tags: ['INT1306', 'CTDL&GT', 'Code PTIT'],
    subjectCodes: ['INT1306'],
    autoIndexable: true,
  },
  {
    id: 'gh-cpp-code-ptit',
    name: 'Lazygarde/CPP_Code_PTIT',
    provider: 'github',
    url: 'https://github.com/Lazygarde/CPP_Code_PTIT',
    description: 'Tổng hợp lời giải bài tập Ngôn ngữ lập trình C++ trên hệ thống Code PTIT.',
    tags: ['C++', 'Code PTIT', 'Lập trình'],
    subjectCodes: ['INT1155', 'INT1332'],
    autoIndexable: true,
  },
  {
    id: 'gh-ptit-source',
    name: 'NgTienHungg/PTIT-Source',
    provider: 'github',
    url: 'https://github.com/NgTienHungg/PTIT-Source',
    description:
      'Mã nguồn luyện tập từ Code PTIT và SPOJ PTIT giúp ôn luyện kỹ năng lập trình và thực hành.',
    tags: ['Code PTIT', 'SPOJ PTIT', 'Thực hành'],
    autoIndexable: true,
  },
  {
    id: 'gh-yalza-cpp',
    name: 'yalza/CPP_code.ptit',
    provider: 'github',
    url: 'https://github.com/yalza/CPP_code.ptit',
    description: 'Kho tổng hợp lời giải bài tập C++ trên nền tảng code.ptit.edu.vn.',
    tags: ['C++', 'code.ptit.edu.vn'],
    autoIndexable: true,
  },
  {
    id: 'studocu-int1306',
    name: 'Studocu — INT1306 Cấu trúc dữ liệu & Giải thuật',
    provider: 'studocu',
    url: 'https://www.studocu.com/vn/course/hoc-vien-cong-nghe-buu-chinh-vien-thong/cau-truc-du-lieu-va-giai-thuat/3857351',
    description: 'Bài tập về nhà, báo cáo thực hành, đề ôn tập đệ quy, quay lui, cây nhị phân.',
    tags: ['INT1306', 'Đề thi', 'Thực hành'],
    subjectCodes: ['INT1306'],
  },
  {
    id: 'studocu-int1340',
    name: 'Studocu — INT1340 Nhập môn Công nghệ phần mềm',
    provider: 'studocu',
    url: 'https://www.studocu.com/vn/course/hoc-vien-cong-nghe-buu-chinh-vien-thong/nhap-mon-cong-nghe-phan-mem/6231011',
    description: 'Đề ôn tập cuối kỳ, tài liệu đặc tả SRS, biểu đồ Use Case, Sequence Diagram và BTL.',
    tags: ['INT1340', 'SRS', 'UML'],
    subjectCodes: ['INT1340'],
  },
  {
    id: 'studocu-bas1150',
    name: 'Studocu — BAS1150 Triết học Mác - Lênin',
    provider: 'studocu',
    url: 'https://www.studocu.com/vn/course/hoc-vien-cong-nghe-buu-chinh-vien-thong/triet-hoc-mac-lenin/4458312',
    description: 'Đề cương ôn tập chi tiết, câu hỏi trắc nghiệm cuối kỳ và bài thu hoạch tham khảo.',
    tags: ['BAS1150', 'Đề cương', 'Trắc nghiệm'],
    subjectCodes: ['BAS1150'],
  },
  {
    id: 'cdtc-ptit',
    name: 'Cửu Dương Thần Công — HV Công nghệ BCVT (PTIT)',
    provider: 'cuuduongthancong',
    url: 'https://cuuduongthancong.com',
    description:
      'Kho đề thi, bài tập lớn và lý thuyết nhiều học phần: Giải tích, Toán rời rạc 1 & 2, CTDL&GT, ATTT, Điện tử số, Xử lý ảnh, Mạng viễn thông.',
    tags: ['Đề thi', 'Lý thuyết', 'Đa ngành'],
    subjectCodes: ['INT1306', 'BAS1203', 'INT1336', 'SEC1301', 'ELE1309'],
  },
  {
    id: 'gh-web-ninh',
    name: 'Ninh2k1PTIT/PTIT-Web-Programming',
    provider: 'github',
    url: 'https://github.com/Ninh2k1PTIT/PTIT-Web-Programming',
    description: 'Mã nguồn & báo cáo BTL môn Lập trình Web PTIT (Spring Boot + Angular).',
    tags: ['CNTT', 'Lập trình Web', 'BTL'],
    subjectCodes: ['INT1434'],
    autoIndexable: true,
  },
  {
    id: 'gh-web-ngdanghau',
    name: 'ngdanghau/PTIT-Lap-Trinh-Web-Cuoi-Ky',
    provider: 'github',
    url: 'https://github.com/ngdanghau/PTIT-Lap-Trinh-Web-Cuoi-Ky',
    description: 'Đồ án / BTL cuối kỳ môn Lập trình Web PTIT tham khảo.',
    tags: ['CNTT', 'Lập trình Web', 'Cuối kỳ'],
    subjectCodes: ['INT1434'],
    autoIndexable: true,
  },
  {
    id: 'gh-web-ptit-project',
    name: 'PTIT-Project/lap-trinh-web',
    provider: 'github',
    url: 'https://github.com/PTIT-Project/lap-trinh-web',
    description: 'Tổng hợp BTL mẫu môn Lập trình Web PTIT (Bootstrap, PHP, frontend/backend).',
    tags: ['CNTT', 'Lập trình Web', 'Mẫu BTL'],
    subjectCodes: ['INT1434'],
    autoIndexable: true,
  },
  {
    id: 'gh-web-quannm',
    name: 'QuanNM-PTIT/BTL-LapTrinhWeb-Backend',
    provider: 'github',
    url: 'https://github.com/QuanNM-PTIT/BTL-LapTrinhWeb-Backend',
    description: 'Mã nguồn Backend tham khảo cho đồ án môn Lập trình Web PTIT.',
    tags: ['CNTT', 'Backend', 'Lập trình Web'],
    subjectCodes: ['INT1434'],
    autoIndexable: true,
  },
  {
    id: 'gh-mmt-practice',
    name: 'trandinhhao/PTIT-MMT-Practice',
    provider: 'github',
    url: 'https://github.com/trandinhhao/PTIT-MMT-Practice',
    description: 'Hướng dẫn chi tiết các bài thực hành môn Mạng máy tính (MMT) tại PTIT.',
    tags: ['CNTT', 'Mạng máy tính', 'Thực hành'],
    subjectCodes: ['INT1336'],
    autoIndexable: true,
  },
  {
    id: 'gh-awesome-ptit',
    name: 'ToiGhetPTIT/awesome-ptit',
    provider: 'github',
    url: 'https://github.com/ToiGhetPTIT/awesome-ptit',
    description: 'Danh mục tổng hợp tài liệu, bài tập và hướng dẫn giải các môn chuyên ngành PTIT.',
    tags: ['Tổng hợp', 'Tài liệu', 'Bài tập'],
    autoIndexable: true,
  },
  {
    id: 'gh-trr-phanmanhcuong',
    name: 'phanmanhcuongdev/TRR-PTIT',
    provider: 'github',
    url: 'https://github.com/phanmanhcuongdev/TRR-PTIT',
    description: 'Lời giải C++ chi tiết cho các bài tập Toán rời rạc trên CodePTIT (đồ thị, tổ hợp, logic).',
    tags: ['TRR', 'INT1358', 'INT1359', 'C++'],
    subjectCodes: ['INT1358', 'INT1359'],
    autoIndexable: true,
  },
  {
    id: 'gh-trr2-vinhtung',
    name: 'VinhTungg/PTIT_TRR2',
    provider: 'github',
    url: 'https://github.com/VinhTungg/PTIT_TRR2',
    description: 'Tổng hợp code và bài tập môn Toán rời rạc 2 (INT1359) phục vụ ôn thi PTIT.',
    tags: ['TRR2', 'INT1359', 'Đồ thị'],
    subjectCodes: ['INT1359'],
    autoIndexable: true,
  },
  {
    id: 'gh-trr-huyinit',
    name: 'huyinit/Toan-Roi-Rac-1-va-2-full-codeva-ly-thuyet',
    provider: 'github',
    url: 'https://github.com/huyinit/Toan-Roi-Rac-1-va-2-full-codeva-ly-thuyet',
    description: 'Lý thuyết trọng tâm và trọn bộ code ngắn gọn môn Toán rời rạc 1 & 2 PTIT.',
    tags: ['TRR1', 'TRR2', 'Lý thuyết'],
    subjectCodes: ['INT1358', 'INT1359'],
    autoIndexable: true,
  },
];

export function buildExternalSearchLinks(keyword: string) {
  const q = keyword.trim() || 'PTIT';
  return [
    {
      label: 'Tìm PDF trên Google',
      url: `https://www.google.com/search?q=${encodeURIComponent(`"${q}" PTIT "đề thi" OR "đề cương" filetype:pdf`)}`,
    },
    {
      label: 'Tìm trên Google Drive công khai',
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:drive.google.com "${q}" PTIT đề thi`)}`,
    },
    {
      label: 'Tìm trên GitHub',
      url: `https://github.com/search?q=${encodeURIComponent(`${q} PTIT`)}&type=repositories`,
    },
    {
      label: 'Tìm trên Studocu PTIT',
      url: `https://www.google.com/search?q=${encodeURIComponent(`site:studocu.vn "hoc-vien-cong-nghe-buu-chinh-vien-thong" "${q}"`)}`,
    },
  ];
}

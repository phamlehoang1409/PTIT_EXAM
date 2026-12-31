export interface CheatSheetItem {
  id: string;
  code: string;
  subject: string;
  category: 'Toán & ĐC' | 'CNTT & Code' | 'Mạng & Hệ thống';
  sections: Array<{
    heading: string;
    points: string[];
  }>;
}

export const PTIT_CHEATSHEETS: CheatSheetItem[] = [
  {
    id: 'giai-tich',
    code: 'BAS1203',
    subject: 'Giải tích 1 & Giải tích 2',
    category: 'Toán & ĐC',
    sections: [
      {
        heading: 'Giới hạn & Khai triển Maclaurin cơ bản (x → 0)',
        points: [
          'sin(x) ≈ x - x³/3! + x⁵/5! | cos(x) ≈ 1 - x²/2! + x⁴/4!',
          'eˣ ≈ 1 + x + x²/2! + x³/3! | ln(1+x) ≈ x - x²/2 + x³/3',
          '(1+x)ᵅ ≈ 1 + αx + α(α-1)x²/2!',
          'Quy tắc L’Hôpital: dạng 0/0 hoặc ∞/∞ lấy đạo hàm tử và mẫu.',
        ],
      },
      {
        heading: 'Chuỗi số & Tích phân suy rộng',
        points: [
          'Chuỗi ∑ 1/nᵖ hội tụ ⇔ p > 1; phân kỳ ⇔ p ≤ 1.',
          'Tiêu chuẩn D’Alembert: lim |uₙ₊₁ / uₙ| = D (< 1 hội tụ, > 1 phân kỳ).',
          'Tiêu chuẩn Cauchy: lim ⁿ√|uₙ| = C (< 1 hội tụ, > 1 phân kỳ).',
          'Chuỗi đan dấu Leibniz: |uₙ| giảm và lim uₙ = 0 ⇒ hội tụ.',
        ],
      },
    ],
  },
  {
    id: 'xstk',
    code: 'BAS1269',
    subject: 'Xác suất Thống kê',
    category: 'Toán & ĐC',
    sections: [
      {
        heading: 'Xác suất có điều kiện & Công thức Bayes',
        points: [
          'P(A|B) = P(AB) / P(B) | Công thức nhân: P(AB) = P(A)·P(B|A).',
          'Xác suất đầy đủ: P(A) = ∑ P(Hᵢ)·P(A|Hᵢ).',
          'Bayes: P(Hₖ|A) = [P(Hₖ)·P(A|Hₖ)] / ∑ P(Hᵢ)·P(A|Hᵢ).',
        ],
      },
      {
        heading: 'Các phân phối hay thi',
        points: [
          'Nhị thức B(n, p): E(X) = np, Var(X) = np(1-p), P(X=k) = C(n,k)·pᵏ·(1-p)ⁿ⁻ᵏ.',
          'Poisson P(λ): E(X) = Var(X) = λ, P(X=k) = (λᵏ·e⁻λ)/k!.',
          'Chuẩn N(μ, σ²): Chuẩn hóa Z = (X - μ)/σ ~ N(0, 1).',
          'Khoảng tin cậy trung bình (biết σ): x̄ ± z_(α/2) · (σ / √n).',
        ],
      },
    ],
  },
  {
    id: 'trr',
    code: 'INT1358',
    subject: 'Toán rời rạc 1 & 2',
    category: 'Toán & ĐC',
    sections: [
      {
        heading: 'Đếm & Quay lui / Nhánh cận',
        points: [
          'Hoán vị: n! | Chỉnh hợp A(n,k) = n!/(n-k)! | Tổ hợp C(n,k) = n!/[k!(n-k)!].',
          'Tổ hợp lặp k phần tử từ n loại: C(n+k-1, k).',
          'Nguyên lý bù trừ: |A ∪ B| = |A| + |B| - |A ∩ B|.',
        ],
      },
      {
        heading: 'Đồ thị (Toán rời rạc 2)',
        points: [
          'Chu trình Euler (vô hướng): liên thông & mọi đỉnh đều có bậc chẵn.',
          'Đường đi Euler: liên thông & có đúng 0 hoặc 2 đỉnh bậc lẻ.',
          'Đồ thị phẳng liên thông: V - E + F = 2 (Công thức Euler).',
          'Cây khung nhỏ nhất: Kruskal (sắp xếp cạnh O(E log E)) & Prim (O(E log V)).',
        ],
      },
    ],
  },
  {
    id: 'ctdl-gt',
    code: 'INT1306',
    subject: 'Cấu trúc dữ liệu & Giải thuật',
    category: 'CNTT & Code',
    sections: [
      {
        heading: 'Độ phức tạp thuật toán (Big-O)',
        points: [
          'Binary Search: O(log n) | Two Pointers / Sliding Window: O(n).',
          'Merge Sort & Heap Sort: O(n log n) mọi trường hợp.',
          'Quick Sort: Trung bình O(n log n), Xấu nhất O(n²).',
          'DFS / BFS trên đồ thị danh sách kề: O(V + E).',
          'Dijkstra (Priority Queue): O((V + E) log V) — không dùng cho cạnh âm.',
        ],
      },
      {
        heading: 'Cấu trúc dữ liệu trọng tâm',
        points: [
          'Stack (LIFO): ngoặc đúng, biểu thức hậu tố, DFS.',
          'Queue (FIFO): BFS tìm đường đi ngắn nhất không trọng số.',
          'BST: Duyệt In-order (LNR) cho dãy tăng dần.',
        ],
      },
    ],
  },
  {
    id: 'csdl-sql',
    code: 'INT1313',
    subject: 'Cơ sở dữ liệu & SQL',
    category: 'CNTT & Code',
    sections: [
      {
        heading: 'Thứ tự thực thi & Cú pháp SQL',
        points: [
          'Thứ tự viết: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY.',
          'Thứ tự chạy: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.',
          'WHERE lọc từng dòng trước khi gom nhóm; HAVING lọc sau GROUP BY.',
        ],
      },
      {
        heading: 'Chuẩn hóa quan hệ (1NF → BCNF)',
        points: [
          '1NF: Mọi thuộc tính đều mang giá trị nguyên tố (không đa trị).',
          '2NF: Đạt 1NF + mọi thuộc tính không khóa phụ thuộc đầy đủ vào khóa chính.',
          '3NF: Đạt 2NF + không có phụ thuộc bắc cầu từ khóa chính qua thuộc tính không khóa.',
        ],
      },
    ],
  },
  {
    id: 'mmt-linux',
    code: 'INT1336',
    subject: 'Mạng máy tính & Hệ điều hành',
    category: 'Mạng & Hệ thống',
    sections: [
      {
        heading: 'Mô hình OSI 7 tầng & Cổng (Port) hay hỏi',
        points: [
          '7 tầng: Physical → Data Link → Network → Transport → Session → Presentation → Application.',
          'HTTP: 80 | HTTPS: 443 | FTP: 20,21 | SSH: 22 | Telnet: 23 | SMTP: 25 | DNS: 53.',
          'TCP: Tin cậy, bắt tay 3 bước (SYN → SYN-ACK → ACK). UDP: Nhanh, không kết nối.',
        ],
      },
      {
        heading: 'Chia Subnet nhanh (IPv4)',
        points: [
          'Số host dùng được = 2^(32 - prefix) - 2 (trừ Network ID và Broadcast).',
          '/24 → 254 hosts | /25 → 126 | /26 → 62 | /27 → 30 | /28 → 14 | /30 → 2.',
        ],
      },
    ],
  },
];

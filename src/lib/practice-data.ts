export type JudgeLanguage = 'cpp' | 'python' | 'java' | 'javascript';

export interface JudgeTestCase {
  input: string;
  expected: string;
  isHidden?: boolean;
}

export interface CodingProblem {
  id: string;
  code: string;
  title: string;
  difficulty: 'Dễ' | 'Trung bình' | 'Khó' | 'Cao cấp';
  subjectCode: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  testCases: JudgeTestCase[];
  starterCode: Record<JudgeLanguage, string>;
  hint: string;
}

export interface MockQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface MockExamSet {
  id: string;
  subjectCode: string;
  title: string;
  durationMinutes: number;
  questions: MockQuestion[];
}

export const CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob-sum',
    code: 'CPP0101',
    title: 'Tính tổng 1 đến N',
    difficulty: 'Dễ',
    subjectCode: 'INT1155',
    description:
      'Cho số nguyên dương N. Hãy tính tổng S = 1 + 2 + 3 + ... + N. (Lưu ý dùng kiểu 64-bit để tránh tràn số khi N lớn.)',
    inputFormat: 'Một dòng chứa số nguyên dương N (1 ≤ N ≤ 10^9).',
    outputFormat: 'In ra tổng S trên một dòng.',
    testCases: [
      { input: '10', expected: '55' },
      { input: '100', expected: '5050' },
      { input: '1', expected: '1', isHidden: true },
      { input: '100000', expected: '5000050000', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    if (cin >> n) {\n        cout << n * (n + 1) / 2;\n    }\n    return 0;\n}`,
      python: `import sys\nn = int(sys.stdin.read().strip())\nprint(n * (n + 1) // 2)`,
      java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        long n = sc.nextLong();\n        System.out.print(n * (n + 1) / 2);\n    }\n}`,
      javascript: `const fs = require('fs');\nconst n = BigInt(fs.readFileSync(0, 'utf8').trim());\nconsole.log((n * (n + 1n) / 2n).toString());`,
    },
    hint: 'Áp dụng công thức cấp số cộng: S = N * (N + 1) / 2.',
  },
  {
    id: 'prob-prime',
    code: 'CPP0123',
    title: 'Kiểm tra số nguyên tố',
    difficulty: 'Dễ',
    subjectCode: 'INT1306',
    description: 'Cho số nguyên N. Kiểm tra xem N có phải là số nguyên tố hay không.',
    inputFormat: 'Một số nguyên N (0 ≤ N ≤ 10^9).',
    outputFormat: 'In ra YES nếu N là số nguyên tố, ngược lại in ra NO.',
    testCases: [
      { input: '7', expected: 'YES' },
      { input: '1', expected: 'NO' },
      { input: '2', expected: 'YES', isHidden: true },
      { input: '99', expected: 'NO', isHidden: true },
      { input: '97', expected: 'YES', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\nusing namespace std;\n\nbool isPrime(long long n) {\n    if (n < 2) return false;\n    for (long long i = 2; i * i <= n; i++) {\n        if (n % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    long long n;\n    cin >> n;\n    cout << (isPrime(n) ? "YES" : "NO");\n    return 0;\n}`,
      python: `import sys\nn = int(sys.stdin.read().strip())\ndef is_prime(x):\n    if x < 2: return False\n    i = 2\n    while i * i <= x:\n        if x % i == 0: return False\n        i += 1\n    return True\nprint("YES" if is_prime(n) else "NO")`,
      java: `import java.util.*;\npublic class Main {\n    static boolean isPrime(long n) {\n        if (n < 2) return false;\n        for (long i = 2; i * i <= n; i++) if (n % i == 0) return false;\n        return true;\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(isPrime(sc.nextLong()) ? "YES" : "NO");\n    }\n}`,
      javascript: `const fs = require('fs');\nconst n = Number(fs.readFileSync(0, 'utf8').trim());\nlet ok = n >= 2;\nfor (let i = 2; i * i <= n && ok; i++) if (n % i === 0) ok = false;\nconsole.log(ok ? 'YES' : 'NO');`,
    },
    hint: 'Chỉ cần duyệt ước i từ 2 đến sqrt(N). Lưu ý N < 2 trả về NO.',
  },
  {
    id: 'prob-gcd',
    code: 'CPP0122',
    title: 'Ước số chung lớn nhất (GCD)',
    difficulty: 'Dễ',
    subjectCode: 'INT1306',
    description: 'Cho hai số nguyên dương a và b. Hãy tìm ước số chung lớn nhất (GCD) của a và b.',
    inputFormat: 'Một dòng gồm hai số nguyên dương a, b cách nhau bởi dấu cách.',
    outputFormat: 'In ra GCD(a, b).',
    testCases: [
      { input: '12 18', expected: '6' },
      { input: '7 13', expected: '1' },
      { input: '100 25', expected: '25', isHidden: true },
      { input: '48 64', expected: '16', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\nusing namespace std;\n\nlong long gcd(long long a, long long b) {\n    while (b != 0) {\n        long long r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << gcd(a, b);\n    return 0;\n}`,
      python: `import math, sys\na, b = map(int, sys.stdin.read().split())\nprint(math.gcd(a, b))`,
      java: `import java.util.*;\npublic class Main {\n    static long gcd(long a, long b) {\n        return b == 0 ? a : gcd(b, a % b);\n    }\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(gcd(sc.nextLong(), sc.nextLong()));\n    }\n}`,
      javascript: `const fs = require('fs');\nlet [a, b] = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nwhile (b) { const t = a % b; a = b; b = t; }\nconsole.log(a);`,
    },
    hint: 'Dùng thuật toán Euclid: lặp b != 0 thì (a, b) = (b, a % b).',
  },
  {
    id: 'prob-fibo',
    code: 'DSA0105',
    title: 'Số Fibonacci thứ N',
    difficulty: 'Trung bình',
    subjectCode: 'INT1306',
    description:
      'Dãy Fibonacci định nghĩa F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2). Hãy tính F(N).',
    inputFormat: 'Một số nguyên N (0 ≤ N ≤ 50).',
    outputFormat: 'In ra F(N).',
    testCases: [
      { input: '0', expected: '0' },
      { input: '10', expected: '55' },
      { input: '20', expected: '6765', isHidden: true },
      { input: '30', expected: '832040', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long a = 0, b = 1;\n    for (int i = 0; i < n; i++) {\n        long long c = a + b;\n        a = b;\n        b = c;\n    }\n    cout << a;\n    return 0;\n}`,
      python: `import sys\nn = int(sys.stdin.read().strip())\na, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nprint(a)`,
      java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long a = 0, b = 1;\n        for (int i = 0; i < n; i++) { long c = a + b; a = b; b = c; }\n        System.out.print(a);\n    }\n}`,
      javascript: `const fs = require('fs');\nconst n = Number(fs.readFileSync(0, 'utf8').trim());\nlet a = 0n, b = 1n;\nfor (let i = 0; i < n; i++) [a, b] = [b, a + b];\nconsole.log(a.toString());`,
    },
    hint: 'Dùng quy hoạch động / hai biến lặp để đạt độ phức tạp O(N) thay vì đệ quy O(2^N).',
  },
  {
    id: 'prob-palindrome',
    code: 'STR0204',
    title: 'Kiểm tra chuỗi đối xứng (Palindrome)',
    difficulty: 'Dễ',
    subjectCode: 'INT1332',
    description:
      'Cho một xâu ký tự S (không chứa khoảng trắng). Kiểm tra S có đọc xuôi và đọc ngược giống nhau hay không.',
    inputFormat: 'Một dòng chứa xâu S.',
    outputFormat: 'In ra YES nếu S là palindrome, ngược lại in ra NO.',
    testCases: [
      { input: 'racecar', expected: 'YES' },
      { input: 'ptit', expected: 'NO' },
      { input: 'abba', expected: 'YES', isHidden: true },
      { input: 'abcba', expected: 'YES', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    int l = 0, r = (int)s.size() - 1;\n    bool ok = true;\n    while (l < r) {\n        if (s[l++] != s[r--]) { ok = false; break; }\n    }\n    cout << (ok ? "YES" : "NO");\n    return 0;\n}`,
      python: `import sys\ns = sys.stdin.read().strip()\nprint("YES" if s == s[::-1] else "NO")`,
      java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.next();\n        String rev = new StringBuilder(s).reverse().toString();\n        System.out.print(s.equals(rev) ? "YES" : "NO");\n    }\n}`,
      javascript: `const fs = require('fs');\nconst s = fs.readFileSync(0, 'utf8').trim();\nconst rev = s.split('').reverse().join('');\nconsole.log(s === rev ? 'YES' : 'NO');`,
    },
    hint: 'So sánh ký tự ở hai đầu trái/phải dần tiến vào giữa.',
  },
  {
    id: 'prob-sort-array',
    code: 'DSA0601',
    title: 'Sắp xếp mảng tăng dần',
    difficulty: 'Trung bình',
    subjectCode: 'INT1306',
    description:
      'Cho mảng A gồm N số nguyên. Hãy sắp xếp mảng A theo thứ tự không giảm (tăng dần).',
    inputFormat: 'Dòng 1: số nguyên N. Dòng 2: N số nguyên cách nhau bởi dấu cách.',
    outputFormat: 'In ra N số sau khi sắp xếp trên một dòng, cách nhau một dấu cách.',
    testCases: [
      { input: '5\n5 2 9 1 3', expected: '1 2 3 5 9' },
      { input: '4\n-1 0 10 -5', expected: '-5 -1 0 10' },
      { input: '3\n7 7 1', expected: '1 7 7', isHidden: true },
    ],
    starterCode: {
      cpp: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    sort(a.begin(), a.end());\n    for (int i = 0; i < n; i++) {\n        if (i) cout << " ";\n        cout << a[i];\n    }\n    return 0;\n}`,
      python: `import sys\ndata = list(map(int, sys.stdin.read().split()))\nn = data[0]\narr = sorted(data[1:1+n])\nprint(" ".join(map(str, arr)))`,
      java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        long[] a = new long[n];\n        for (int i = 0; i < n; i++) a[i] = sc.nextLong();\n        Arrays.sort(a);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) {\n            if (i > 0) sb.append(" ");\n            sb.append(a[i]);\n        }\n        System.out.print(sb);\n    }\n}`,
      javascript: `const fs = require('fs');\nconst nums = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst arr = nums.slice(1, 1 + nums[0]).sort((a, b) => a - b);\nconsole.log(arr.join(' '));`,
    },
    hint: 'Trong C++ dùng std::sort, Python dùng sorted(), JS nhớ truyền comparator (a, b) => a - b.',
  },
];

export const MOCK_EXAMS: MockExamSet[] = [
  {
    id: 'mock-dsa',
    subjectCode: 'INT1306',
    title: 'Đề thi thử CTDL & Giải thuật (INT1306) — Có đáp án & giải thích',
    durationMinutes: 15,
    questions: [
      {
        id: 1,
        question: 'Độ phức tạp thời gian trung bình của thuật toán QuickSort là bao nhiêu?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctIndex: 1,
        explanation: 'QuickSort chia đôi mảng trung bình log n mức, mỗi mức duyệt O(n) nên trung bình là O(n log n).',
      },
      {
        id: 2,
        question: 'Cấu trúc dữ liệu nào hoạt động theo nguyên lý LIFO (Vào sau ra trước)?',
        options: ['Queue (Hàng đợi)', 'Stack (Ngăn xếp)', 'Linked List', 'Binary Heap'],
        correctIndex: 1,
        explanation: 'Stack (ngăn xếp) thực hiện push/pop ở cùng một đầu đỉnh (LIFO).',
      },
      {
        id: 3,
        question: 'Tìm kiếm nhị phân (Binary Search) chỉ áp dụng đúng khi mảng đã được:',
        options: ['Chứa toàn số dương', 'Sắp xếp có thứ tự', 'Không có phần tử trùng', 'Có số phần tử chẵn'],
        correctIndex: 1,
        explanation: 'Binary Search loại bỏ nửa mảng dựa trên quan hệ thứ tự nên bắt buộc mảng đã sắp xếp.',
      },
      {
        id: 4,
        question: 'Duyệt cây nhị phân tìm kiếm (BST) theo thứ tự nào sẽ cho dãy tăng dần?',
        options: ['Pre-order (NLR)', 'In-order (LNR)', 'Post-order (LRN)', 'BFS (theo mức)'],
        correctIndex: 1,
        explanation: 'Duyệt In-order (Trái → Gốc → Phải) trên BST luôn cho kết quả tăng dần.',
      },
      {
        id: 5,
        question: 'Thuật toán BFS (duyệt đồ thị theo chiều rộng) sử dụng cấu trúc dữ liệu nào?',
        options: ['Stack', 'Queue', 'Min Heap', 'Disjoint Set'],
        correctIndex: 1,
        explanation: 'BFS thăm các đỉnh theo từng lớp từ gần đến xa nên dùng Queue (FIFO).',
      },
      {
        id: 6,
        question: 'Trong bảng băm (Hash Table), kỹ thuật nào dùng danh sách liên kết để xử lý đụng độ?',
        options: ['Linear Probing', 'Separate Chaining', 'Quadratic Probing', 'Double Hashing'],
        correctIndex: 1,
        explanation: 'Separate Chaining lưu các phần tử cùng chỉ số băm vào một danh sách liên kết tại bucket đó.',
      },
    ],
  },
  {
    id: 'mock-db',
    subjectCode: 'INT1313',
    title: 'Đề thi thử Cơ sở dữ liệu (INT1313) — Có đáp án & giải thích',
    durationMinutes: 15,
    questions: [
      {
        id: 1,
        question: 'Ràng buộc nào đảm bảo giá trị khóa ngoại phải tồn tại ở khóa chính bảng tham chiếu?',
        options: ['Domain Constraint', 'Entity Integrity', 'Referential Integrity', 'Check Constraint'],
        correctIndex: 2,
        explanation: 'Toàn vẹn tham chiếu (Referential Integrity) kiểm soát quan hệ PK-FK giữa các bảng.',
      },
      {
        id: 2,
        question: 'Dạng chuẩn 2NF yêu cầu quan hệ đạt 1NF và không có:',
        options: ['Phụ thuộc bắc cầu', 'Phụ thuộc hàm từng phần vào khóa chính', 'Thuộc tính đa trị', 'Khóa ứng viên'],
        correctIndex: 1,
        explanation: '2NF loại bỏ phụ thuộc hàm từng phần (một thuộc tính không khóa chỉ phụ thuộc vào một phần của khóa ghép).',
      },
      {
        id: 3,
        question: 'Mệnh đề SQL nào dùng để lọc kết quả SAU KHI đã gom nhóm bằng GROUP BY?',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        correctIndex: 1,
        explanation: 'WHERE lọc dòng trước khi gom nhóm; HAVING lọc nhóm sau GROUP BY.',
      },
      {
        id: 4,
        question: 'Tính chất "I" trong ACID của giao dịch (Transaction) nghĩa là gì?',
        options: ['Integrity', 'Isolation (Cô lập)', 'Indexing', 'Immutability'],
        correctIndex: 1,
        explanation: 'ACID gồm Atomicity, Consistency, Isolation (Cô lập), Durability.',
      },
      {
        id: 5,
        question: 'Lệnh nào trong SQL thuộc nhóm DDL (Data Definition Language)?',
        options: ['SELECT', 'INSERT', 'UPDATE', 'CREATE TABLE'],
        correctIndex: 3,
        explanation: 'CREATE, ALTER, DROP thuộc DDL; SELECT, INSERT, UPDATE, DELETE thuộc DML.',
      },
    ],
  },
  {
    id: 'mock-mmt',
    subjectCode: 'INT1336',
    title: 'Đề thi thử Mạng máy tính (INT1336) — Có đáp án & giải thích',
    durationMinutes: 15,
    questions: [
      {
        id: 1,
        question: 'Mô hình OSI gồm bao nhiêu tầng?',
        options: ['4 tầng', '5 tầng', '7 tầng', '8 tầng'],
        correctIndex: 2,
        explanation: 'Mô hình OSI gồm 7 tầng: Physical, Data Link, Network, Transport, Session, Presentation, Application.',
      },
      {
        id: 2,
        question: 'Giao thức nào hoạt động ở tầng Transport và đảm bảo truyền tin cậy (bắt tay 3 bước)?',
        options: ['UDP', 'TCP', 'IP', 'ICMP'],
        correctIndex: 1,
        explanation: 'TCP hướng kết nối, bắt tay 3 bước (SYN, SYN-ACK, ACK) và đảm bảo độ tin cậy.',
      },
      {
        id: 3,
        question: 'Cổng (port) mặc định của giao thức HTTPS là:',
        options: ['21', '80', '443', '8080'],
        correctIndex: 2,
        explanation: 'HTTP dùng port 80; HTTPS dùng port 443; FTP dùng port 20/21.',
      },
      {
        id: 4,
        question: 'Thiết bị Router hoạt động chủ yếu ở tầng nào của mô hình OSI?',
        options: ['Tầng 1 (Physical)', 'Tầng 2 (Data Link)', 'Tầng 3 (Network)', 'Tầng 7 (Application)'],
        correctIndex: 2,
        explanation: 'Router định tuyến gói tin dựa trên địa chỉ IP tại tầng Network (Tầng 3).',
      },
      {
        id: 5,
        question: 'Địa chỉ IPv4 có độ dài bao nhiêu bit?',
        options: ['16 bit', '32 bit', '64 bit', '128 bit'],
        correctIndex: 1,
        explanation: 'IPv4 dài 32 bit (4 byte); IPv6 dài 128 bit.',
      },
    ],
  },
  {
    id: 'mock-os',
    subjectCode: 'INT1319',
    title: 'Đề thi thử Hệ điều hành (INT1319) — Có đáp án & giải thích',
    durationMinutes: 15,
    questions: [
      {
        id: 1,
        question: 'Thuật toán lập lịch CPU nào có nguy cơ gây ra hiện tượng "đói tài nguyên" (Starvation)?',
        options: ['Round Robin', 'FCFS', 'Priority Scheduling (không lão hóa)', 'Không có thuật toán nào'],
        correctIndex: 2,
        explanation: 'Tiến trình ưu tiên thấp có thể bị chờ vô hạn nếu liên tục có tiến trình ưu tiên cao đến.',
      },
      {
        id: 2,
        question: 'Điều kiện nào KHÔNG nằm trong 4 điều kiện Coffman gây ra Deadlock?',
        options: ['Mutual Exclusion', 'Hold and Wait', 'Circular Wait', 'Preemption (Được quyền thu hồi)'],
        correctIndex: 3,
        explanation: '4 điều kiện Coffman là: Mutual Exclusion, Hold and Wait, NO Preemption, Circular Wait.',
      },
      {
        id: 3,
        question: 'Trong quản lý bộ nhớ ảo, hiện tượng Thrashing xảy ra khi nào?',
        options: ['CPU chạy 100% tính toán', 'Hệ thống liên tục đổi trang (page fault) quá nhiều', 'Ổ cứng hết dung lượng', 'Không có tiến trình nào sẵn sàng'],
        correctIndex: 1,
        explanation: 'Thrashing xảy ra khi thiếu khung trang, hệ điều hành tốn hầu hết thời gian để hoán trang (swapping).',
      },
      {
        id: 4,
        question: 'Các luồng (Thread) trong cùng một tiến trình (Process) dùng chung thành phần nào?',
        options: ['Ngăn xếp (Stack)', 'Thanh ghi (Registers)', 'Vùng nhớ Heap và Code', 'Program Counter'],
        correctIndex: 2,
        explanation: 'Các thread trong cùng process chia sẻ Code, Data, Heap và file descriptors; mỗi thread có Stack & Registers riêng.',
      },
    ],
  },
];

export interface BankQuestion extends MockQuestion {
  subjectCode: string;
  subjectName: string;
  facultyCode: string;
}

export const QUESTION_BANK: BankQuestion[] = [
  ...MOCK_EXAMS[0].questions.map((q) => ({
    ...q,
    id: 100 + q.id,
    subjectCode: 'INT1306',
    subjectName: 'Cấu trúc dữ liệu và giải thuật',
    facultyCode: 'CNTT',
  })),
  ...MOCK_EXAMS[1].questions.map((q) => ({
    ...q,
    id: 200 + q.id,
    subjectCode: 'INT1313',
    subjectName: 'Cơ sở dữ liệu',
    facultyCode: 'CNTT',
  })),
  ...MOCK_EXAMS[2].questions.map((q) => ({
    ...q,
    id: 300 + q.id,
    subjectCode: 'INT1336',
    subjectName: 'Mạng máy tính',
    facultyCode: 'MMT',
  })),
  ...MOCK_EXAMS[3].questions.map((q) => ({
    ...q,
    id: 400 + q.id,
    subjectCode: 'INT1319',
    subjectName: 'Hệ điều hành',
    facultyCode: 'KHMT',
  })),
  {
    id: 501,
    subjectCode: 'INT1340',
    subjectName: 'Nhập môn công nghệ phần mềm',
    facultyCode: 'CNTT',
    question: 'Biểu đồ UML nào thể hiện thứ tự tương tác theo thời gian giữa các đối tượng?',
    options: ['Use Case Diagram', 'Class Diagram', 'Sequence Diagram', 'Deployment Diagram'],
    correctIndex: 2,
    explanation: 'Sequence Diagram (biểu đồ tuần tự) biểu diễn các thông điệp trao đổi theo trục thời gian.',
  },
  {
    id: 502,
    subjectCode: 'INT1340',
    subjectName: 'Nhập môn công nghệ phần mềm',
    facultyCode: 'CNTT',
    question: 'Mô hình phát triển phần mềm Agile / Scrum chia quá trình làm việc thành các chu kỳ ngắn gọi là:',
    options: ['Phase', 'Sprint', 'Milestone', 'Waterfall'],
    correctIndex: 1,
    explanation: 'Scrum tổ chức công việc theo các Sprint lặp lại (thường dài 1–4 tuần).',
  },
  {
    id: 503,
    subjectCode: 'INT1340',
    subjectName: 'Nhập môn công nghệ phần mềm',
    facultyCode: 'CNTT',
    question: 'Kiểm thử hộp đen (Black-box Testing) tập trung kiểm tra yếu tố nào?',
    options: ['Cấu trúc mã nguồn bên trong', 'Đầu vào và đầu ra theo yêu cầu chức năng', 'Tối ưu bộ nhớ CPU', 'Quy tắc đặt tên biến'],
    correctIndex: 1,
    explanation: 'Black-box Testing kiểm thử hành vi hệ thống dựa trên đặc tả chức năng mà không cần xem mã nguồn.',
  },
  {
    id: 504,
    subjectCode: 'INT1340',
    subjectName: 'Nhập môn công nghệ phần mềm',
    facultyCode: 'CNTT',
    question: 'Tài liệu SRS trong quy trình công nghệ phần mềm viết tắt của cụm từ nào?',
    options: ['System Recovery Script', 'Software Requirements Specification', 'Secure Routing Service', 'Source Review Sheet'],
    correctIndex: 1,
    explanation: 'SRS (Software Requirements Specification) là tài liệu đặc tả yêu cầu phần mềm.',
  },
  {
    id: 601,
    subjectCode: 'INT1332',
    subjectName: 'Lập trình hướng đối tượng (OOP)',
    facultyCode: 'CNTT',
    question: '4 tính chất cơ bản của lập trình hướng đối tượng (OOP) gồm:',
    options: [
      'Đóng gói, Kế thừa, Đa hình, Trừu tượng',
      'Đệ quy, Vòng lặp, Mảng, Con trỏ',
      'Sắp xếp, Tìm kiếm, Băm, Đồ thị',
      'Biên dịch, Liên kết, Nạp, Thực thi',
    ],
    correctIndex: 0,
    explanation: '4 trụ cột của OOP là Encapsulation, Inheritance, Polymorphism và Abstraction.',
  },
  {
    id: 602,
    subjectCode: 'INT1332',
    subjectName: 'Lập trình hướng đối tượng (OOP)',
    facultyCode: 'CNTT',
    question: 'Trong Java, từ khóa nào dùng để lớp con kế thừa một lớp cha?',
    options: ['implements', 'extends', 'inherits', 'super'],
    correctIndex: 1,
    explanation: 'extends dùng cho kế thừa lớp; implements dùng khi triển khai interface.',
  },
  {
    id: 603,
    subjectCode: 'INT1332',
    subjectName: 'Lập trình hướng đối tượng (OOP)',
    facultyCode: 'CNTT',
    question: 'Method Overriding (ghi đè phương thức) là biểu hiện của tính chất nào?',
    options: ['Đóng gói', 'Đa hình động (Runtime Polymorphism)', 'Trừu tượng hóa dữ liệu', 'Biến toàn cục'],
    correctIndex: 1,
    explanation: 'Overriding cho phép lớp con định nghĩa lại hành vi của phương thức lớp cha tại thời điểm chạy.',
  },
  {
    id: 701,
    subjectCode: 'SEC1301',
    subjectName: 'An toàn và bảo mật hệ thống thông tin',
    facultyCode: 'ATTT',
    question: 'Bộ ba nguyên lý bảo mật CIA trong An toàn thông tin gồm:',
    options: [
      'Confidentiality, Integrity, Availability',
      'Control, Identity, Access',
      'Cipher, Index, Audit',
      'Cloud, Internet, Authentication',
    ],
    correctIndex: 0,
    explanation: 'CIA Triad: Tính bí mật (Confidentiality), Tính toàn vẹn (Integrity), Tính sẵn sàng (Availability).',
  },
  {
    id: 702,
    subjectCode: 'SEC1301',
    subjectName: 'An toàn và bảo mật hệ thống thông tin',
    facultyCode: 'ATTT',
    question: 'Thuật toán nào sau đây thuộc nhóm mã hóa khóa bất đối xứng (Public-Key)?',
    options: ['AES', 'DES', 'RSA', '3DES'],
    correctIndex: 2,
    explanation: 'RSA dùng cặp khóa công khai/bí mật; AES, DES, 3DES là mã hóa đối xứng.',
  },
  {
    id: 703,
    subjectCode: 'SEC1301',
    subjectName: 'An toàn và bảo mật hệ thống thông tin',
    facultyCode: 'ATTT',
    question: 'Tấn công chèn mã SQL độc hại vào ô nhập liệu để truy xuất trái phép CSDL gọi là:',
    options: ['DDoS', 'SQL Injection', 'Phishing', 'ARP Spoofing'],
    correctIndex: 1,
    explanation: 'SQL Injection lợi dụng việc nối chuỗi truy vấn không tham số hóa; phòng chống bằng Prepared Statements.',
  },
  {
    id: 801,
    subjectCode: 'BAS1150',
    subjectName: 'Triết học Mác - Lênin',
    facultyCode: 'CB',
    question: 'Vấn đề cơ bản của triết học là mối quan hệ giữa:',
    options: ['Lý luận và thực tiễn', 'Tư duy và tồn tại (Ý thức và Vật chất)', 'Cá nhân và xã hội', 'Nội dung và hình thức'],
    correctIndex: 1,
    explanation: 'Theo Ph.Ăngghen, vấn đề cơ bản lớn của mọi triết học là mối quan hệ giữa tư duy và tồn tại.',
  },
  {
    id: 802,
    subjectCode: 'BAS1150',
    subjectName: 'Triết học Mác - Lênin',
    facultyCode: 'CB',
    question: 'Phép biện chứng duy vật bao gồm mấy nguyên lý, mấy quy luật cơ bản và mấy cặp phạm trù?',
    options: [
      '2 nguyên lý, 3 quy luật, 6 cặp phạm trù',
      '3 nguyên lý, 2 quy luật, 4 cặp phạm trù',
      '2 nguyên lý, 4 quy luật, 5 cặp phạm trù',
      '3 nguyên lý, 3 quy luật, 6 cặp phạm trù',
    ],
    correctIndex: 0,
    explanation: 'Gồm 2 nguyên lý cơ bản, 3 quy luật cơ bản và 6 cặp phạm trù.',
  },
  {
    id: 803,
    subjectCode: 'BAS1150',
    subjectName: 'Triết học Mác - Lênin',
    facultyCode: 'CB',
    question: 'Quy luật nào vạch ra nguồn gốc, động lực của sự vận động và phát triển?',
    options: ['Quy luật lượng - chất', 'Quy luật thống nhất và đấu tranh của các mặt đối lập', 'Quy luật phủ định của phủ định', 'Quy luật giá trị'],
    correctIndex: 1,
    explanation: 'Quy luật mâu thuẫn (thống nhất và đấu tranh của các mặt đối lập) là hạt nhân, chỉ ra nguồn gốc động lực phát triển.',
  },
  {
    id: 901,
    subjectCode: 'BAS1106',
    subjectName: 'Pháp luật đại cương',
    facultyCode: 'CB',
    question: 'Cơ quan quyền lực nhà nước cao nhất của nước CHXHCN Việt Nam là:',
    options: ['Chính phủ', 'Quốc hội', 'Tòa án nhân dân tối cao', 'Chủ tịch nước'],
    correctIndex: 1,
    explanation: 'Theo Hiến pháp 2013, Quốc hội là cơ quan đại biểu cao nhất của Nhân dân, cơ quan quyền lực nhà nước cao nhất.',
  },
  {
    id: 902,
    subjectCode: 'BAS1106',
    subjectName: 'Pháp luật đại cương',
    facultyCode: 'CB',
    question: 'Cấu trúc đầy đủ của một quy phạm pháp luật gồm 3 bộ phận là:',
    options: ['Giả định, Quy định, Chế tài', 'Mở đầu, Nội dung, Kết luận', 'Chủ thể, Khách thể, Nội dung', 'Hành vi, Lỗi, Hậu quả'],
    correctIndex: 0,
    explanation: 'Quy phạm pháp luật điển hình gồm: Giả định, Quy định và Chế tài.',
  },
  {
    id: 1001,
    subjectCode: 'BAS1203',
    subjectName: 'Giải tích 1',
    facultyCode: 'CB',
    question: 'Giá trị của giới hạn lim (x→0) của sin(x) / x bằng:',
    options: ['0', '1', '∞', 'Không tồn tại'],
    correctIndex: 1,
    explanation: 'Đây là giới hạn cơ bản kinh điển: lim(x→0) sin(x)/x = 1.',
  },
  {
    id: 1002,
    subjectCode: 'BAS1203',
    subjectName: 'Giải tích 1',
    facultyCode: 'CB',
    question: 'Đạo hàm của hàm số f(x) = ln(x) với x > 0 là:',
    options: ['1/x', 'x', 'e^x', '1/x²'],
    correctIndex: 0,
    explanation: "(ln x)' = 1/x với mọi x > 0.",
  },
  {
    id: 1101,
    subjectCode: 'INT1358',
    subjectName: 'Toán rời rạc 1',
    facultyCode: 'CB',
    question: 'Số lượng xâu nhị phân có độ dài n là:',
    options: ['n²', '2^n', 'n!', '2n'],
    correctIndex: 1,
    explanation: 'Mỗi vị trí có 2 cách chọn (0 hoặc 1), n vị trí độc lập nên có 2^n xâu.',
  },
  {
    id: 1102,
    subjectCode: 'INT1358',
    subjectName: 'Toán rời rạc 1',
    facultyCode: 'CB',
    question: 'Số hoán vị của n phần tử khác nhau là:',
    options: ['2^n', 'n!', 'n(n-1)/2', 'C(n, 2)'],
    correctIndex: 1,
    explanation: 'Số hoán vị của n phần tử phân biệt là P_n = n!.',
  },
  {
    id: 1201,
    subjectCode: 'ELE1319',
    subjectName: 'Điện tử số',
    facultyCode: 'KTD',
    question: 'Số thập phân 13 chuyển sang hệ nhị phân là:',
    options: ['1011', '1101', '1110', '1001'],
    correctIndex: 1,
    explanation: '13 = 8 + 4 + 0 + 1 = (1101)_2.',
  },
  {
    id: 1202,
    subjectCode: 'ELE1319',
    subjectName: 'Điện tử số',
    facultyCode: 'KTD',
    question: 'Cổng logic nào cho đầu ra bằng 1 CHỈ KHI cả hai đầu vào đều bằng 1?',
    options: ['OR', 'AND', 'XOR', 'NAND'],
    correctIndex: 1,
    explanation: 'Cổng AND thực hiện phép nhân logic Y = A · B.',
  },
  {
    id: 1301,
    subjectCode: 'BSA1221',
    subjectName: 'Nguyên lý kế toán',
    facultyCode: 'KT',
    question: 'Phương trình kế toán cơ bản luôn đúng là:',
    options: [
      'Tài sản = Nợ phải trả + Vốn chủ sở hữu',
      'Tài sản = Doanh thu - Chi phí',
      'Nợ phải trả = Tài sản + Vốn chủ sở hữu',
      'Lợi nhuận = Tài sản - Nợ phải trả',
    ],
    correctIndex: 0,
    explanation: 'Cân đối kế toán luôn bảo đảm: Tổng Tài sản = Tổng Nguồn vốn (Nợ phải trả + Vốn CSH).',
  },
  {
    id: 1302,
    subjectCode: 'MKT1301',
    subjectName: 'Nguyên lý Marketing',
    facultyCode: 'MKT',
    question: 'Mô hình Marketing Mix 4P cơ bản bao gồm:',
    options: [
      'Product, Price, Place, Promotion',
      'People, Process, Profit, Plan',
      'Price, Profit, Public, Partner',
      'Product, Plan, Position, People',
    ],
    correctIndex: 0,
    explanation: '4P gồm: Sản phẩm (Product), Giá cả (Price), Phân phối (Place) và Xúc tiến (Promotion).',
  },
  {
    id: 1303,
    subjectCode: 'BSA1301',
    subjectName: 'Quản trị học',
    facultyCode: 'QTKD',
    question: '4 chức năng cơ bản của quản trị theo thứ tự logic gồm:',
    options: [
      'Hoạch định, Tổ chức, Lãnh đạo, Kiểm tra',
      'Tuyển dụng, Bán hàng, Kế toán, Marketing',
      'Sản xuất, Vận chuyển, Lưu kho, Thanh toán',
      'Phân tích, Thiết kế, Lập trình, Kiểm thử',
    ],
    correctIndex: 0,
    explanation: '4 chức năng quản trị kinh điển (POLC): Planning, Organizing, Leading, Controlling.',
  },
  {
    id: 1304,
    subjectCode: 'INT1341',
    subjectName: 'Nhập môn Trí tuệ nhân tạo',
    facultyCode: 'AI',
    question: 'Bài toán dự đoán giá nhà (giá trị liên tục) thuộc nhóm học máy nào?',
    options: ['Phân loại (Classification)', 'Hồi quy (Regression)', 'Phân cụm (Clustering)', 'Luật kết hợp'],
    correctIndex: 1,
    explanation: 'Dự đoán đầu ra số thực liên tục thuộc bài toán Hồi quy (Regression) trong học có giám sát.',
  },
  {
    id: 1305,
    subjectCode: 'INT1341',
    subjectName: 'Nhập môn Trí tuệ nhân tạo',
    facultyCode: 'AI',
    question: 'Thuật toán tìm kiếm có thông tin (Heuristic Search) đảm bảo tìm đường ngắn nhất khi heuristic chấp nhận được là:',
    options: ['DFS', 'BFS', 'A* (A-star)', 'Hill Climbing'],
    correctIndex: 2,
    explanation: 'A* tối ưu khi hàm ước lượng h(n) không vượt quá chi phí thực tế (admissible).',
  },
  {
    id: 1401,
    subjectCode: 'INT1306',
    subjectName: 'Cấu trúc dữ liệu và giải thuật',
    facultyCode: 'CNTT',
    question: 'Độ phức tạp thời gian của thuật toán MergeSort trong MỌI trường hợp là:',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    correctIndex: 1,
    explanation: 'MergeSort luôn chia đôi và trộn tuyến tính nên luôn đạt O(n log n) ở cả best/average/worst case.',
  },
  {
    id: 1402,
    subjectCode: 'INT1306',
    subjectName: 'Cấu trúc dữ liệu và giải thuật',
    facultyCode: 'CNTT',
    question: 'Thuật toán nào dùng để tìm cây khung nhỏ nhất (Minimum Spanning Tree) của đồ thị vô hướng có trọng số?',
    options: ['Dijkstra', 'Kruskal / Prim', 'Floyd-Warshall', 'Bellman-Ford'],
    correctIndex: 1,
    explanation: 'Kruskal (dùng DSU) và Prim đều tìm cây khung nhỏ nhất (MST); Dijkstra/Bellman-Ford tìm đường đi ngắn nhất.',
  },
  {
    id: 1403,
    subjectCode: 'INT1306',
    subjectName: 'Cấu trúc dữ liệu và giải thuật',
    facultyCode: 'CNTT',
    question: 'Trong đồ thị không có trọng số âm, thuật toán nào tìm đường đi ngắn nhất từ 1 đỉnh nguồn?',
    options: ['Dijkstra', 'Kruskal', 'QuickSort', 'DFS'],
    correctIndex: 0,
    explanation: 'Dijkstra kết hợp hàng đợi ưu tiên (Min Heap) giải bài toán đường đi ngắn nhất với trọng số không âm.',
  },
  {
    id: 1404,
    subjectCode: 'INT1306',
    subjectName: 'Cấu trúc dữ liệu và giải thuật',
    facultyCode: 'CNTT',
    question: 'Chiều cao tối đa của cây nhị phân cân bằng AVL gồm n nút là:',
    options: ['O(n)', 'O(log n)', 'O(√n)', 'O(1)'],
    correctIndex: 1,
    explanation: 'Cây AVL luôn giữ độ lệch chiều cao hai cây con ≤ 1 nên chiều cao luôn O(log n).',
  },
  {
    id: 1405,
    subjectCode: 'INT1313',
    subjectName: 'Cơ sở dữ liệu',
    facultyCode: 'CNTT',
    question: 'Dạng chuẩn 3NF yêu cầu quan hệ đạt 2NF và KHÔNG tồn tại:',
    options: ['Khóa chính ghép', 'Phụ thuộc hàm bắc cầu từ khóa chính tới thuộc tính không khóa', 'Phép nối JOIN', 'Chỉ mục Index'],
    correctIndex: 1,
    explanation: '3NF loại bỏ phụ thuộc bắc cầu giữa các thuộc tính không khóa.',
  },
  {
    id: 1406,
    subjectCode: 'INT1313',
    subjectName: 'Cơ sở dữ liệu',
    facultyCode: 'CNTT',
    question: 'Câu lệnh SQL nào trả về tất cả bản ghi từ bảng bên trái và các bản ghi khớp từ bảng bên phải?',
    options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
    correctIndex: 1,
    explanation: 'LEFT JOIN giữ nguyên toàn bộ dòng của bảng trái, phần không khớp ở bảng phải sẽ là NULL.',
  },
  {
    id: 1407,
    subjectCode: 'INT1336',
    subjectName: 'Mạng máy tính',
    facultyCode: 'MMT',
    question: 'Giao thức DNS có chức năng chính là:',
    options: ['Phân giải tên miền sang địa chỉ IP', 'Mã hóa dữ liệu HTTPS', 'Cấp phát địa chỉ IP động', 'Truyền file FTP'],
    correctIndex: 0,
    explanation: 'DNS phân giải tên miền thành IP; DHCP cấp IP động.',
  },
  {
    id: 1408,
    subjectCode: 'INT1336',
    subjectName: 'Mạng máy tính',
    facultyCode: 'MMT',
    question: 'Giao thức DHCP mặc định dùng để:',
    options: ['Định tuyến gói tin giữa các AS', 'Cấp phát tự động địa chỉ IP, Subnet Mask, Gateway', 'Kiểm tra kết nối ICMP', 'Gửi email SMTP'],
    correctIndex: 1,
    explanation: 'DHCP tự động cấp cấu hình mạng (IP, Subnet, Default Gateway, DNS) cho thiết bị.',
  },
  {
    id: 1409,
    subjectCode: 'INT1319',
    subjectName: 'Hệ điều hành',
    facultyCode: 'KHMT',
    question: 'Công cụ đồng bộ nào dùng biến đếm nguyên tử để kiểm soát truy cập miền găng (Critical Section)?',
    options: ['Semaphore', 'Page Table', 'Spooling', 'BIOS'],
    correctIndex: 0,
    explanation: 'Semaphore (wait/signal) và Mutex là cơ chế đồng bộ tiến trình kinh điển tránh race condition.',
  },
  {
    id: 1410,
    subjectCode: 'BAS1151',
    subjectName: 'Kinh tế chính trị Mác - Lênin',
    facultyCode: 'CB',
    question: 'Theo C.Mác, nguồn gốc duy nhất tạo ra giá trị thặng dư (m) là:',
    options: ['Máy móc thiết bị', 'Sức lao động của người công nhân làm thuê', 'Nguyên vật liệu thô', 'Thương mại thuần túy'],
    correctIndex: 1,
    explanation: 'Tư bản khả biến (v - sức lao động) mới trực tiếp tạo ra giá trị mới lớn hơn giá trị bản thân nó (giá trị thặng dư m).',
  },
  {
    id: 1411,
    subjectCode: 'BAS1152',
    subjectName: 'Chủ nghĩa xã hội khoa học',
    facultyCode: 'CB',
    question: 'Sứ mệnh lịch sử thế giới của giai cấp công nhân được quy định bởi:',
    options: ['Địa vị kinh tế - xã hội khách quan của họ', 'Ý muốn chủ quan', 'Số lượng dân số nông thôn', 'Quyết định hành chính'],
    correctIndex: 0,
    explanation: 'Địa vị kinh tế - xã hội đại diện cho lực lượng sản xuất tiên tiến quy định sứ mệnh lịch sử của giai cấp công nhân.',
  },
  {
    id: 1412,
    subjectCode: 'BAS1153',
    subjectName: 'Lịch sử Đảng Cộng sản Việt Nam',
    facultyCode: 'CB',
    question: 'Đảng Cộng sản Việt Nam được thành lập vào ngày tháng năm nào?',
    options: ['03/02/1930', '02/09/1945', '19/08/1945', '30/04/1975'],
    correctIndex: 0,
    explanation: 'Hội nghị hợp nhất các tổ chức cộng sản thành lập Đảng diễn ra đầu năm 1930 (kỷ niệm 03/02/1930).',
  },
  {
    id: 1413,
    subjectCode: 'BAS1154',
    subjectName: 'Tư tưởng Hồ Chí Minh',
    facultyCode: 'CB',
    question: 'Câu nói nổi tiếng "Không có gì quý hơn độc lập, tự do" được Chủ tịch Hồ Chí Minh nêu vào năm nào?',
    options: ['1945', '1954', '1966', '1969'],
    correctIndex: 2,
    explanation: 'Bác Hồ nêu chân lý này trong Lời kêu gọi ngày 17/07/1966.',
  },
];

export const BANK_SUBJECTS = Array.from(
  new Map(
    QUESTION_BANK.map((q) => [
      q.subjectCode,
      {
        subjectCode: q.subjectCode,
        subjectName: q.subjectName,
        facultyCode: q.facultyCode,
        count: QUESTION_BANK.filter((x) => x.subjectCode === q.subjectCode).length,
      },
    ])
  ).values()
);

export function generateRandomQuiz(selectedSubjectCodes: string[], desiredCount: number): BankQuestion[] {
  const pool = QUESTION_BANK.filter((q) => selectedSubjectCodes.includes(q.subjectCode));
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const picked = shuffled.slice(0, Math.min(desiredCount, shuffled.length));

  return picked.map((q, idx) => {
    const tagged = q.options.map((text, optIdx) => ({
      text,
      isCorrect: optIdx === q.correctIndex,
    }));
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    const newCorrect = tagged.findIndex((t) => t.isCorrect) as 0 | 1 | 2 | 3;
    return {
      ...q,
      id: idx + 1,
      options: [tagged[0].text, tagged[1].text, tagged[2].text, tagged[3].text],
      correctIndex: newCorrect,
    };
  });
}

// Minimal empty skeletons (NO pre-filled solutions) for real practice
export function getEmptyTemplate(language: JudgeLanguage): string {
  switch (language) {
    case 'cpp':
      return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Viết code của bạn tại đây\n    \n    return 0;\n}`;
    case 'python':
      return `import sys\n\n# Viết code của bạn tại đây\n`;
    case 'java':
      return `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Viết code của bạn tại đây\n        \n    }\n}`;
    case 'javascript':
      return `const fs = require('fs');\nconst input = fs.readFileSync(0, 'utf8').trim();\n\n// Viết code của bạn tại đây\n`;
  }
}

export const EXTRA_CODING_PROBLEMS: CodingProblem[] = [
  {
    id: 'prob-sum-digits',
    code: 'CPP0112',
    title: 'Tính tổng các chữ số',
    difficulty: 'Dễ',
    subjectCode: 'INT1155',
    description: 'Cho số nguyên không âm N. Hãy tính tổng tất cả các chữ số của N.',
    inputFormat: 'Một dòng chứa số nguyên không âm N (0 ≤ N ≤ 10^18).',
    outputFormat: 'In ra tổng các chữ số của N.',
    testCases: [
      { input: '12345', expected: '15' },
      { input: '0', expected: '0' },
      { input: '999', expected: '27', isHidden: true },
      { input: '1002003', expected: '6', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Lặp while (n > 0): cộng n % 10 vào tổng rồi chia n = n / 10.',
  },
  {
    id: 'prob-factorial',
    code: 'CPP0115',
    title: 'Tính giai thừa N!',
    difficulty: 'Dễ',
    subjectCode: 'INT1155',
    description: 'Cho số nguyên không âm N (0 ≤ N ≤ 20). Hãy tính giá trị N! (quy ước 0! = 1).',
    inputFormat: 'Một số nguyên N (0 ≤ N ≤ 20).',
    outputFormat: 'In ra giá trị N!.',
    testCases: [
      { input: '5', expected: '120' },
      { input: '0', expected: '1' },
      { input: '10', expected: '3628800', isHidden: true },
      { input: '15', expected: '1307674368000', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Dùng kiểu long long (64-bit) trong C++/Java để không tràn số khi N ≤ 20.',
  },
  {
    id: 'prob-reverse-num',
    code: 'CPP0118',
    title: 'Đảo ngược số nguyên dương',
    difficulty: 'Dễ',
    subjectCode: 'INT1155',
    description: 'Cho số nguyên dương N. Hãy in ra số đảo ngược các chữ số của N (loại bỏ số 0 vô nghĩa ở đầu).',
    inputFormat: 'Một số nguyên dương N (1 ≤ N ≤ 10^12).',
    outputFormat: 'In ra số nguyên sau khi đảo ngược.',
    testCases: [
      { input: '1234', expected: '4321' },
      { input: '1200', expected: '21' },
      { input: '7', expected: '7', isHidden: true },
      { input: '90807', expected: '70809', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Khởi tạo rev = 0; lặp rev = rev * 10 + n % 10; n /= 10.',
  },
  {
    id: 'prob-max-array',
    code: 'DSA0201',
    title: 'Tìm phần tử lớn nhất và nhỏ nhất',
    difficulty: 'Dễ',
    subjectCode: 'INT1306',
    description: 'Cho mảng A gồm N số nguyên. Tìm giá trị nhỏ nhất (min) và lớn nhất (max) trong mảng.',
    inputFormat: 'Dòng 1: N. Dòng 2: N số nguyên cách nhau bởi dấu cách.',
    outputFormat: 'In ra min và max trên một dòng, cách nhau một dấu cách.',
    testCases: [
      { input: '5\n3 9 -2 7 1', expected: '-2 9' },
      { input: '3\n5 5 5', expected: '5 5' },
      { input: '4\n-10 -3 -20 -1', expected: '-20 -1', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Khởi tạo minVal = maxVal = a[0] rồi duyệt từ phần tử thứ 1 đến N-1.',
  },
  {
    id: 'prob-count-vowels',
    code: 'STR0102',
    title: 'Đếm số nguyên âm trong xâu',
    difficulty: 'Dễ',
    subjectCode: 'INT1332',
    description: 'Cho một xâu ký tự S (chỉ gồm chữ cái tiếng Anh viết thường). Hãy đếm số lượng nguyên âm (a, e, i, o, u) trong S.',
    inputFormat: 'Một dòng chứa xâu S.',
    outputFormat: 'In ra số nguyên âm đếm được.',
    testCases: [
      { input: 'ptitexamhub', expected: '4' },
      { input: 'bcdfg', expected: '0' },
      { input: 'aeiou', expected: '5', isHidden: true },
      { input: 'hellothere', expected: '4', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Duyệt từng ký tự c trong S, tăng biến đếm nếu c là một trong a, e, i, o, u.',
  },
  // --- TRUNG BÌNH ---
  {
    id: 'prob-binary-search',
    code: 'DSA0301',
    title: 'Tìm kiếm nhị phân (Binary Search)',
    difficulty: 'Trung bình',
    subjectCode: 'INT1306',
    description: 'Cho mảng A gồm N số nguyên đã sắp xếp tăng dần và số X. Hãy tìm vị trí đầu tiên (đánh số từ 1) xuất hiện X trong mảng.',
    inputFormat: 'Dòng 1: N và X. Dòng 2: N số nguyên tăng dần.',
    outputFormat: 'In ra chỉ số (1-based) đầu tiên tìm thấy X, nếu không có in ra -1.',
    testCases: [
      { input: '5 7\n1 3 5 7 9', expected: '4' },
      { input: '5 4\n1 3 5 7 9', expected: '-1' },
      { input: '6 2\n1 2 2 2 5 9', expected: '2', isHidden: true },
      { input: '4 10\n1 2 3 10', expected: '4', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Dùng lower_bound: khi a[mid] >= X thì lưu ans và thu hẹp r = mid - 1.',
  },
  {
    id: 'prob-kadane',
    code: 'DSA0303',
    title: 'Dãy con liên tiếp có tổng lớn nhất (Kadane)',
    difficulty: 'Trung bình',
    subjectCode: 'INT1306',
    description: 'Cho mảng A gồm N số nguyên (có thể âm). Tìm tổng lớn nhất của một dãy con liên tiếp khác rỗng.',
    inputFormat: 'Dòng 1: N (1 ≤ N ≤ 10^5). Dòng 2: N số nguyên.',
    outputFormat: 'In ra tổng lớn nhất tìm được.',
    testCases: [
      { input: '8\n-2 -3 4 -1 -2 1 5 -3', expected: '7' },
      { input: '3\n-5 -2 -9', expected: '-2' },
      { input: '5\n1 2 3 4 5', expected: '15', isHidden: true },
      { input: '4\n-1 4 -2 3', expected: '5', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Thuật toán Kadane O(N): cur = max(a[i], cur + a[i]); best = max(best, cur).',
  },
  {
    id: 'prob-valid-parens',
    code: 'DSA0402',
    title: 'Kiểm tra dấu ngoặc hợp lệ (Stack)',
    difficulty: 'Trung bình',
    subjectCode: 'INT1306',
    description: 'Cho xâu S chỉ gồm các ký tự ngoặc (), [], {}. Kiểm tra xâu ngoặc có đóng mở đúng thứ tự hay không.',
    inputFormat: 'Một dòng chứa xâu S.',
    outputFormat: 'In ra YES nếu hợp lệ, ngược lại in ra NO.',
    testCases: [
      { input: '({[]})', expected: 'YES' },
      { input: '([)]', expected: 'NO' },
      { input: '((()))[]{}', expected: 'YES', isHidden: true },
      { input: '(((', expected: 'NO', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Dùng Stack: gặp ngoặc mở thì push; gặp ngoặc đóng thì kiểm tra đỉnh stack có khớp không.',
  },
  // --- KHÓ ---
  {
    id: 'prob-lis',
    code: 'DSA0401',
    title: 'Độ dài dãy con tăng nghiêm ngặt dài nhất (LIS)',
    difficulty: 'Khó',
    subjectCode: 'INT1306',
    description: 'Cho mảng A gồm N số nguyên. Hãy tìm độ dài dãy con (không cần liên tiếp) tăng nghiêm ngặt dài nhất.',
    inputFormat: 'Dòng 1: N (1 ≤ N ≤ 10^5). Dòng 2: N số nguyên.',
    outputFormat: 'In ra độ dài LIS.',
    testCases: [
      { input: '6\n1 2 5 4 6 2', expected: '4' },
      { input: '5\n5 4 3 2 1', expected: '1' },
      { input: '8\n10 9 2 5 3 7 101 18', expected: '4', isHidden: true },
      { input: '5\n1 1 1 1 1', expected: '1', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Duy trì mảng tails và dùng tìm kiếm nhị phân (lower_bound) để đạt O(N log N).',
  },
  {
    id: 'prob-stairs-dp',
    code: 'DSA0403',
    title: 'Số cách leo cầu thang (Quy hoạch động Modulo)',
    difficulty: 'Khó',
    subjectCode: 'INT1358',
    description: 'Có N bậc thang. Mỗi bước bạn có thể đi lên 1, 2 hoặc 3 bậc. Tính số cách lên đúng bậc N, chia lấy dư cho 10^9 + 7.',
    inputFormat: 'Một số nguyên dương N (1 ≤ N ≤ 10^5).',
    outputFormat: 'In ra kết quả modulo 1000000007.',
    testCases: [
      { input: '3', expected: '4' },
      { input: '4', expected: '7' },
      { input: '10', expected: '274', isHidden: true },
      { input: '30', expected: '53798080', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'dp[i] = (dp[i-1] + dp[i-2] + dp[i-3]) % 1000000007 với dp[0]=1, dp[1]=1, dp[2]=2.',
  },
  // --- CAO CẤP ---
  {
    id: 'prob-inversions',
    code: 'CP0501',
    title: 'Đếm số cặp nghịch thế (MergeSort)',
    difficulty: 'Cao cấp',
    subjectCode: 'INT1306',
    description: 'Cho mảng A gồm N số nguyên. Đếm số cặp chỉ số (i, j) sao cho i < j và A[i] > A[j]. (Lưu ý kết quả có thể vượt 32-bit!)',
    inputFormat: 'Dòng 1: N (1 ≤ N ≤ 10^5). Dòng 2: N số nguyên.',
    outputFormat: 'In ra số cặp nghịch thế.',
    testCases: [
      { input: '5\n2 4 1 3 5', expected: '3' },
      { input: '4\n4 3 2 1', expected: '6' },
      { input: '5\n1 2 3 4 5', expected: '0', isHidden: true },
      { input: '6\n5 4 3 2 1 0', expected: '15', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Dùng MergeSort: khi gộp a[i] > a[j] thì cộng thêm (mid - i + 1) vào tổng nghịch thế (kiểu long long).',
  },
  {
    id: 'prob-dijkstra',
    code: 'CP0502',
    title: 'Đường đi ngắn nhất 1 → N (Dijkstra)',
    difficulty: 'Cao cấp',
    subjectCode: 'INT1359',
    description: 'Cho đồ thị có hướng gồm N đỉnh, M cạnh có trọng số không âm (u, v, w). Tìm độ dài đường đi ngắn nhất từ đỉnh 1 đến đỉnh N.',
    inputFormat: 'Dòng 1: N M. M dòng tiếp theo: u v w.',
    outputFormat: 'In ra khoảng cách ngắn nhất từ 1 đến N, hoặc -1 nếu không thể đến được.',
    testCases: [
      { input: '4 5\n1 2 2\n1 3 5\n2 3 1\n2 4 6\n3 4 2', expected: '5' },
      { input: '3 1\n1 2 4', expected: '-1' },
      { input: '5 6\n1 2 1\n2 3 2\n3 5 4\n1 4 10\n4 5 1\n2 4 3', expected: '5', isHidden: true },
    ],
    starterCode: {
      cpp: getEmptyTemplate('cpp'),
      python: getEmptyTemplate('python'),
      java: getEmptyTemplate('java'),
      javascript: getEmptyTemplate('javascript'),
    },
    hint: 'Dùng Dijkstra với priority_queue (min-heap) lưu {dist, node} và độ phức tạp O((N + M) log N).',
  },
];

export const ALL_CODING_PROBLEMS: CodingProblem[] = [
  ...CODING_PROBLEMS,
  ...EXTRA_CODING_PROBLEMS,
];

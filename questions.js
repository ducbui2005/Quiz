window.BANK_META = {
  school: "TRƯỜNG ĐẠI HỌC THÁI BÌNH",
  faculty: "KHOA CÔNG NGHỆ VÀ KỸ THUẬT",
  title: "NGÂN HÀNG CÂU HỎI TRẮC NGHIỆM",
  subject: "HỌC PHẦN: MẠNG KHÔNG DÂY",
  scope: "Từ Chương 1 đến Chương 7",
  reference: "Tập bài giảng Mạng không dây (2023); mẫu Ngân hàng 300 câu trắc nghiệm C1–C7",
  totalQuestions: 200,
  chapters: [
    { id: 1, name: "Chương 1. Tổng quan về mạng không dây và di động", shortName: "Ch.1: Tổng quan", counts: [8, 6, 4, 2], total: 20 },
    { id: 2, name: "Chương 2. Nguyên lý tầng vật lý trong thông tin vô tuyến", shortName: "Ch.2: Tầng vật lý", counts: [13, 10, 6, 3], total: 32 },
    { id: 3, name: "Chương 3. WiFi và mạng cục bộ không dây (WLAN)", shortName: "Ch.3: WiFi & WLAN", counts: [12, 9, 6, 3], total: 30 },
    { id: 4, name: "Chương 4. Kiến trúc và công nghệ mạng di động tế bào (2G–5G)", shortName: "Ch.4: Di động 2G–5G", counts: [15, 11, 8, 4], total: 38 },
    { id: 5, name: "Chương 5. Internet vạn vật và các công nghệ kết nối", shortName: "Ch.5: IoT & Kết nối", counts: [11, 9, 5, 3], total: 28 },
    { id: 6, name: "Chương 6. An ninh trong mạng không dây và di động", shortName: "Ch.6: An ninh mạng", counts: [12, 9, 6, 3], total: 30 },
    { id: 7, name: "Chương 7. Các hướng phát triển mới của mạng không dây", shortName: "Ch.7: Xu hướng mới", counts: [9, 6, 5, 2], total: 22 }
  ],
  levels: [
    { id: 1, name: "Nhận biết", percent: 40, total: 80, description: "Nhớ lại, nhận ra thuật ngữ, khái niệm, tên chuẩn, thông số, con số hoặc sự kiện." },
    { id: 2, name: "Thông hiểu", percent: 30, total: 60, description: "Giải thích, so sánh, phân biệt, nêu lý do hoặc diễn giải ý nghĩa khái niệm, nguyên lý." },
    { id: 3, name: "Vận dụng", percent: 20, total: 40, description: "Áp dụng công thức, nguyên lý vào bài toán, tình huống cụ thể để tính toán hoặc lựa chọn giải pháp." },
    { id: 4, name: "Vận dụng cao", percent: 10, total: 20, description: "Phân tích tình huống phức hợp, tổng hợp nhiều kiến thức, đánh giá và lập luận lựa chọn giải pháp tối ưu." }
  ]
};

window.QUESTION_BANK = [
  // PHẦN I. MỨC 1 – NHẬN BIẾT (Câu 1 – 80)
  // Chương 1 (1 - 8)
  {
    id: 1, chapter: 1, level: 1,
    question: "Nhà vật lý người Scotland đặt nền móng lý thuyết cho truyền thông không dây thông qua hệ phương trình điện từ (khoảng năm 1865) là:",
    options: {
      A: "Heinrich Hertz",
      B: "Guglielmo Marconi",
      C: "James Clerk Maxwell",
      D: "Alexander Graham Bell"
    },
    answer: "C",
    note: "Mục 1.1.1. Maxwell tiên đoán sóng điện từ; Hertz kiểm chứng thực nghiệm; Marconi ứng dụng thực tiễn."
  },
  {
    id: 2, chapter: 1, level: 1,
    question: "Mạng di động thế hệ thứ nhất (1G) truyền tín hiệu thoại theo phương thức nào?",
    options: {
      A: "Số (digital) và đa truy nhập TDMA",
      B: "Số (digital) và đa truy nhập CDMA",
      C: "Gói IP và đa truy nhập OFDMA",
      D: "Tương tự (analog FM) và đa truy nhập FDMA"
    },
    answer: "D",
    note: "Mục 1.1.2. 1G (AMPS, NTT) dùng analog FM + FDMA."
  },
  {
    id: 3, chapter: 1, level: 1,
    question: "Chuẩn GSM (2G) được thương mại hóa lần đầu tại châu Âu (Phần Lan) vào năm:",
    options: { A: "1979", B: "2001", C: "2009", D: "1991" },
    answer: "D",
    note: "Mục 1.1.2. GSM thương mại hóa năm 1991, đánh dấu bước chuyển sang truyền dẫn số."
  },
  {
    id: 4, chapter: 1, level: 1,
    question: "Kỹ thuật đa truy nhập được mạng 3G UMTS áp dụng là:",
    options: { A: "FDMA", B: "WCDMA", C: "TDMA", D: "OFDMA" },
    answer: "B",
    note: "Mục 1.1.2. UMTS dùng đa truy nhập phân chia theo mã băng rộng (WCDMA)."
  },
  {
    id: 5, chapter: 1, level: 1,
    question: "Công nghệ LTE (4G) được các nhà mạng bắt đầu thương mại hóa từ năm:",
    options: { A: "2009", B: "1991", C: "2001", D: "2019" },
    answer: "A",
    note: "Mục 1.1.2. LTE từ 2009, mạng lõi toàn IP, OFDM ở đường xuống."
  },
  {
    id: 6, chapter: 1, level: 1,
    question: "Nhóm mạng không dây có phạm vi phủ sóng chỉ vài mét, đại diện tiêu biểu là Bluetooth và ZigBee, được gọi là:",
    options: { A: "WLAN", B: "WMAN", C: "WWAN", D: "WPAN" },
    answer: "D",
    note: "Mục 1.2. WPAN – mạng cá nhân không dây, chuẩn hóa chủ yếu trong họ IEEE 802.15."
  },
  {
    id: 7, chapter: 1, level: 1,
    question: "Công nghệ Wi-Fi theo họ chuẩn IEEE 802.11 thuộc nhóm mạng không dây nào?",
    options: { A: "WLAN", B: "WPAN", C: "WWAN", D: "WRAN" },
    answer: "A",
    note: "Mục 1.2. WLAN có phạm vi từ vài chục đến vài trăm mét."
  },
  {
    id: 8, chapter: 1, level: 1,
    question: "Ba nhóm kịch bản sử dụng chính của mạng 5G là:",
    options: {
      A: "eMBB, URLLC, mMTC",
      B: "eMBB, WPAN, SMS",
      C: "URLLC, VoLTE, mMTC",
      D: "GPRS, EDGE, HSPA"
    },
    answer: "A",
    note: "Mục 1.1.2. Băng rộng di động tăng cường, độ trễ cực thấp – tin cậy cực cao, kết nối số lượng lớn."
  },

  // Chương 2 (9 - 21)
  {
    id: 9, chapter: 2, level: 1,
    question: "Ba đại lượng cơ bản đặc trưng cho một sóng điện từ hình sin là:",
    options: {
      A: "Biên độ, công suất, trở kháng",
      B: "Biên độ, tần số, pha",
      C: "Tần số, băng thông, độ lợi",
      D: "Pha, độ trễ, bước sóng"
    },
    answer: "B",
    note: "Mục 2.1.1."
  },
  {
    id: 10, chapter: 2, level: 1,
    question: "Đại lượng phản ánh cường độ của tín hiệu là:",
    options: { A: "Biên độ", B: "Tần số", C: "Pha", D: "Bước sóng" },
    answer: "A",
    note: "Mục 2.1.1."
  },
  {
    id: 11, chapter: 2, level: 1,
    question: "Khi công suất tham chiếu P₀ = 1 W thì đơn vị công suất theo thang decibel được ký hiệu là:",
    options: { A: "dBm", B: "dBi", C: "dBc", D: "dBW" },
    answer: "D",
    note: "Mục 2.1.2. P₀ = 1 mW cho dBm; P₀ = 1 W cho dBW."
  },
  {
    id: 12, chapter: 2, level: 1,
    question: "Điều chế dịch tần số (FSK) mã hóa thông tin vào tham số nào của sóng mang?",
    options: { A: "Biên độ", B: "Pha", C: "Tần số", D: "Công suất phát" },
    answer: "C",
    note: "Mục 2.1.3. ASK – biên độ; FSK – tần số; PSK – pha."
  },
  {
    id: 13, chapter: 2, level: 1,
    question: "QAM là viết tắt của:",
    options: {
      A: "Quantized Analog Modulation",
      B: "Quadrature Access Multiplexing",
      C: "Quadrature Amplitude Modulation",
      D: "Quasi-Amplitude Mapping"
    },
    answer: "C",
    note: "Mục 2.1.3."
  },
  {
    id: 14, chapter: 2, level: 1,
    question: "Định lý Shannon–Hartley cho biết đại lượng nào của kênh truyền?",
    options: {
      A: "Dung lượng kênh tối đa về mặt lý thuyết",
      B: "Suy hao đường truyền trung bình",
      C: "Độ trải trễ đa đường",
      D: "Độ dịch tần Doppler"
    },
    answer: "A",
    note: "Mục 2.1.4. C = B·log₂(1 + SNR)."
  },
  {
    id: 15, chapter: 2, level: 1,
    question: "Trong CDMA, mỗi người dùng được gán:",
    options: {
      A: "Một dải tần số con riêng",
      B: "Một mã trải phổ (spreading code) riêng",
      C: "Một khe thời gian riêng",
      D: "Một anten riêng"
    },
    answer: "B",
    note: "Mục 2.1.5."
  },
  {
    id: 16, chapter: 2, level: 1,
    question: "FDD là viết tắt của phương thức song công nào?",
    options: {
      A: "Fast Digital Delivery",
      B: "Frequency Division Duplex",
      C: "Fading Distribution Diversity",
      D: "Frame Delay Detection"
    },
    answer: "B",
    note: "Mục 2.1.6."
  },
  {
    id: 17, chapter: 2, level: 1,
    question: "Mô hình Hata được xây dựng cho khoảng cách giữa trạm gốc và máy di động trong khoảng:",
    options: { A: "10 đến 100 m", B: "100 đến 500 m", C: "1 đến 20 km", D: "50 đến 200 km" },
    answer: "C",
    note: "Mục 2.3.1. Dải tần 150–1500 MHz, anten trạm gốc 30–200 m."
  },
  {
    id: 18, chapter: 2, level: 1,
    question: "Công thức Friis tính suy hao không gian tự do (dB) có hằng số cố định bằng:",
    options: { A: "20,00", B: "32,44", C: "69,55", D: "46,30" },
    answer: "B",
    note: "Mục 2.2.2. L = 32,44 + 20·log₁₀(d_km) + 20·log₁₀(f_MHz)."
  },
  {
    id: 19, chapter: 2, level: 1,
    question: "Fading nhanh (fading diện hẹp) xảy ra trên quy mô không gian cỡ:",
    options: {
      A: "Nửa bước sóng",
      B: "Hàng chục đến hàng trăm mét",
      C: "Vài km",
      D: "Toàn bộ vùng phủ của ô"
    },
    answer: "A",
    note: "Mục 2.4."
  },
  {
    id: 20, chapter: 2, level: 1,
    question: "Kỹ thuật MIMO sử dụng:",
    options: {
      A: "Một anten phát và nhiều anten thu",
      B: "Nhiều sóng mang trên một anten",
      C: "Nhiều mã trải phổ trên một sóng mang",
      D: "Nhiều anten phát và nhiều anten thu đồng thời"
    },
    answer: "D",
    note: "Mục 2.5."
  },
  {
    id: 21, chapter: 2, level: 1,
    question: "Mô hình ITU-R P.1238 được khuyến nghị cho môi trường:",
    options: {
      A: "Trong nhà",
      B: "Ngoài trời vùng nông thôn rộng",
      C: "Thông tin vệ tinh",
      D: "Truyền sóng dưới nước"
    },
    answer: "A",
    note: "Mục 2.3.3. P.1411 dùng cho ngoài trời tầm ngắn khu đô thị."
  },

  // Chương 3 (22 - 33)
  {
    id: 22, chapter: 3, level: 1,
    question: "Đặc tả gốc IEEE 802.11 được công bố lần đầu vào năm:",
    options: { A: "1997", B: "1991", C: "2003", D: "2009" },
    answer: "A",
    note: "Mục 3.1.1."
  },
  {
    id: 23, chapter: 3, level: 1,
    question: "Trong họ chuẩn IEEE 802, chuẩn 802.15 quy định công nghệ:",
    options: {
      A: "Ethernet hữu tuyến",
      B: "Mạng cá nhân không dây",
      C: "Mạng cục bộ không dây",
      D: "Mạng đô thị không dây"
    },
    answer: "B",
    note: "Mục 3.1.1. 802.3 là Ethernet; 802.11 là WLAN."
  },
  {
    id: 24, chapter: 3, level: 1,
    question: "STA trong kiến trúc WLAN là viết tắt của:",
    options: {
      A: "Standard Access",
      B: "Spread-Time Antenna",
      C: "Secure Terminal Adapter",
      D: "Station (trạm)"
    },
    answer: "D",
    note: "Mục 3.1.2."
  },
  {
    id: 25, chapter: 3, level: 1,
    question: "Hệ thống phân phối (DS) kết nối các AP trong thực tế thường là:",
    options: {
      A: "Liên kết vệ tinh",
      B: "Mạng Bluetooth",
      C: "Mạng Ethernet hữu tuyến",
      D: "Mạng LoRaWAN"
    },
    answer: "C",
    note: "Mục 3.1.2."
  },
  {
    id: 26, chapter: 3, level: 1,
    question: "Băng tần ISM 2,4 GHz dùng cho Wi-Fi nằm trong khoảng:",
    options: {
      A: "Khoảng 2,400–2,4835 GHz",
      B: "Khoảng 470–790 MHz",
      C: "Khoảng 24–28 GHz",
      D: "Khoảng 57–66 GHz"
    },
    answer: "A",
    note: "Mục 3.1.2."
  },
  {
    id: 27, chapter: 3, level: 1,
    question: "CSMA/CA là viết tắt của:",
    options: {
      A: "Code Sense Multiple Access with Channel Allocation",
      B: "Carrier Sense Multiple Access with Collision Avoidance",
      C: "Carrier Spread Medium Access with Collision Alert",
      D: "Channel Sharing Multiple Access with Carrier Assignment"
    },
    answer: "B",
    note: "Mục 3.1.3."
  },
  {
    id: 28, chapter: 3, level: 1,
    question: "Trong thủ tục bắt tay bốn bước, bản tin CTS có nghĩa là:",
    options: {
      A: "Connection To Station",
      B: "Carrier Time Slot",
      C: "Channel Transmission Status",
      D: "Clear To Send (được phép gửi)"
    },
    answer: "D",
    note: "Mục 3.1.3."
  },
  {
    id: 29, chapter: 3, level: 1,
    question: "Wi-Fi Alliance gọi chuẩn IEEE 802.11ac là:",
    options: { A: "Wi-Fi 4", B: "Wi-Fi 6", C: "Wi-Fi 7", D: "Wi-Fi 5" },
    answer: "D",
    note: "Mục 3.3.1."
  },
  {
    id: 30, chapter: 3, level: 1,
    question: "Tên thương mại Wi-Fi 6 tương ứng với chuẩn IEEE:",
    options: { A: "802.11ax", B: "802.11n", C: "802.11ac", D: "802.11be" },
    answer: "A",
    note: "Mục 3.3.2."
  },
  {
    id: 31, chapter: 3, level: 1,
    question: "MLO trong Wi-Fi 7 là viết tắt của:",
    options: {
      A: "Multi-Layer Optimization",
      B: "Mobile Low-power Operation",
      C: "Multi-Link Operation",
      D: "Maximum Load Offloading"
    },
    answer: "C",
    note: "Mục 3.3.2."
  },
  {
    id: 32, chapter: 3, level: 1,
    question: "Chuẩn WiGig (802.11ad/ay) hoạt động quanh dải tần:",
    options: { A: "60 GHz", B: "2,4 GHz", C: "5 GHz", D: "900 MHz" },
    answer: "A",
    note: "Mục 3.4.2."
  },
  {
    id: 33, chapter: 3, level: 1,
    question: "Chuẩn Wi-Fi chuyên biệt có tên HaLow là:",
    options: { A: "IEEE 802.11af", B: "IEEE 802.11ah", C: "IEEE 802.11ad", D: "IEEE 802.11ay" },
    answer: "B",
    note: "Mục 3.4.1."
  },

  // Chương 4 (34 - 48)
  {
    id: 34, chapter: 4, level: 1,
    question: "Thứ tự các loại ô mạng từ phạm vi phủ sóng lớn đến nhỏ là:",
    options: {
      A: "Femto, Pico, Micro, Macro",
      B: "Macro, Micro, Pico, Femto",
      C: "Micro, Macro, Femto, Pico",
      D: "Pico, Femto, Macro, Micro"
    },
    answer: "B",
    note: "Mục 4.1.1."
  },
  {
    id: 35, chapter: 4, level: 1,
    question: "Hệ số tái sử dụng tần số trong mạng tế bào thường được ký hiệu là:",
    options: { A: "N", B: "R", C: "Q", D: "K" },
    answer: "A",
    note: "Mục 4.1.1. N là số ô trong một cụm (cluster)."
  },
  {
    id: 36, chapter: 4, level: 1,
    question: "NSS trong kiến trúc GSM là phân hệ:",
    options: {
      A: "Trạm gốc vô tuyến",
      B: "Khai thác và bảo dưỡng",
      C: "Giao diện người dùng",
      D: "Chuyển mạch mạng (Network and Switching Subsystem)"
    },
    answer: "D",
    note: "Mục 4.2.1."
  },
  {
    id: 37, chapter: 4, level: 1,
    question: "BTS trong mạng GSM là:",
    options: {
      A: "Bộ điều khiển trạm gốc",
      B: "Trung tâm chuyển mạch",
      C: "Bộ ghi định vị thường trú",
      D: "Trạm thu phát gốc"
    },
    answer: "D",
    note: "Mục 4.2.1."
  },
  {
    id: 38, chapter: 4, level: 1,
    question: "Giao diện vô tuyến giữa thiết bị di động MS và BTS trong GSM là:",
    options: { A: "Um", B: "X2", C: "S1", D: "A-bis" },
    answer: "A",
    note: "Mục 4.2.2."
  },
  {
    id: 39, chapter: 4, level: 1,
    question: "CN trong kiến trúc UMTS là viết tắt của:",
    options: {
      A: "Cell Node",
      B: "Core Network (mạng lõi)",
      C: "Carrier Network",
      D: "Control Node"
    },
    answer: "B",
    note: "Mục 4.3.1. UTRAN là mạng truy nhập vô tuyến."
  },
  {
    id: 40, chapter: 4, level: 1,
    question: "OVSF trong UMTS là viết tắt của:",
    options: {
      A: "Optimal Vector Signal Filter",
      B: "Open Voice Streaming Format",
      C: "Orthogonal Variable Spreading Factor",
      D: "Overlapped Variable Subcarrier Frame"
    },
    answer: "C",
    note: "Mục 4.3.2."
  },
  {
    id: 41, chapter: 4, level: 1,
    question: "Độ rộng dải tần mà WCDMA trong UMTS sử dụng là:",
    options: { A: "200 kHz", B: "20 MHz", C: "5 MHz", D: "160 MHz" },
    answer: "C",
    note: "Mục 4.3.2."
  },
  {
    id: 42, chapter: 4, level: 1,
    question: "Kỹ thuật đa truy nhập ở chiều xuống (downlink) của LTE là:",
    options: { A: "SC-FDMA", B: "OFDMA", C: "TDMA", D: "CDMA" },
    answer: "B",
    note: "Mục 4.4.2. Chiều lên dùng SC-FDMA."
  },
  {
    id: 43, chapter: 4, level: 1,
    question: "Mạng lõi của hệ thống LTE được gọi là:",
    options: {
      A: "EPC (Evolved Packet Core)",
      B: "NSS",
      C: "UTRAN",
      D: "5GC"
    },
    answer: "A",
    note: "Mục 4.4.1."
  },
  {
    id: 44, chapter: 4, level: 1,
    question: "Thực thể HSS trong mạng lõi EPC lưu trữ:",
    options: {
      A: "Bản tin quảng bá Beacon",
      B: "Mã OVSF",
      C: "Cơ sở dữ liệu thuê bao",
      D: "Khung truyền vật lý"
    },
    answer: "C",
    note: "Mục 4.4.1. HSS tương tự HLR ở các thế hệ trước."
  },
  {
    id: 45, chapter: 4, level: 1,
    question: "Giao diện vô tuyến của mạng 5G được gọi là:",
    options: { A: "UTRA", B: "E-UTRA", C: "GPRS", D: "5G-NR (New Radio)" },
    answer: "D",
    note: "Mục 4.5.1."
  },
  {
    id: 46, chapter: 4, level: 1,
    question: "NOMA là viết tắt của:",
    options: {
      A: "Network Operation and Management Architecture",
      B: "Narrowband Orthogonal Multi-carrier Access",
      C: "Non-Orthogonal Multiple Access",
      D: "New Optimized Mobile Antenna"
    },
    answer: "C",
    note: "Mục 4.5.2."
  },
  {
    id: 47, chapter: 4, level: 1,
    question: "Dải tần FR1 của 5G là dải tần:",
    options: {
      A: "Dưới 6 GHz",
      B: "Sóng milimet từ 24 GHz trở lên",
      C: "Quanh 60 GHz của WiGig",
      D: "Dưới 1 MHz"
    },
    answer: "A",
    note: "Mục 4.5.3. FR2 là sóng milimet."
  },
  {
    id: 48, chapter: 4, level: 1,
    question: "Thủ tục mạng dùng để báo cho thiết bị đang rảnh biết có cuộc gọi đến là:",
    options: {
      A: "Tìm gọi (paging)",
      B: "Chuyển giao cứng",
      C: "Điều khiển công suất",
      D: "Cập nhật cell"
    },
    answer: "A",
    note: "Mục 4.2.2."
  },

  // Chương 5 (49 - 59)
  {
    id: 49, chapter: 5, level: 1,
    question: "IoT là viết tắt của:",
    options: {
      A: "Integrated Optical Technology",
      B: "Internet of Things",
      C: "Internet over Telephony",
      D: "Indoor Operation Terminal"
    },
    answer: "B",
    note: "Mục 5.1.1."
  },
  {
    id: 50, chapter: 5, level: 1,
    question: "Các công nghệ NB-IoT và LTE-M do tổ chức nào chuẩn hóa?",
    options: { A: "Bluetooth SIG", B: "LoRa Alliance", C: "IEEE 802.15", D: "3GPP" },
    answer: "D",
    note: "Mục 5.1.2. Thuộc nhóm Cellular IoT."
  },
  {
    id: 51, chapter: 5, level: 1,
    question: "Tổ chức chịu trách nhiệm chuẩn hóa và phát triển công nghệ Bluetooth hiện nay là:",
    options: { A: "3GPP", B: "Wi-Fi Alliance", C: "Bluetooth SIG", D: "ITU" },
    answer: "C",
    note: "Mục 5.2.1."
  },
  {
    id: 52, chapter: 5, level: 1,
    question: "Bluetooth năng lượng thấp (BLE) được giới thiệu lần đầu trong đặc tả:",
    options: { A: "Bluetooth 1.0", B: "Bluetooth 2.0", C: "Bluetooth 4.0", D: "Bluetooth 5.0" },
    answer: "C",
    note: "Mục 5.2.2."
  },
  {
    id: 53, chapter: 5, level: 1,
    question: "Trong một piconet Bluetooth Classic, thiết bị chủ (master) điều phối tối đa bao nhiêu thiết bị tớ hoạt động tích cực?",
    options: { A: "3", B: "7", C: "8", D: "255" },
    answer: "B",
    note: "Mục 5.2.2."
  },
  {
    id: 54, chapter: 5, level: 1,
    question: "Chế độ LE 2M PHY được bổ sung từ Bluetooth 5.0 cho phép:",
    options: {
      A: "Tăng phạm vi gấp 4 lần",
      B: "Tăng gấp đôi tốc độ truyền, tới 2 Mbit/s",
      C: "Định vị trong nhà theo góc",
      D: "Bỏ quảng bá"
    },
    answer: "B",
    note: "Mục 5.2.3."
  },
  {
    id: 55, chapter: 5, level: 1,
    question: "LoRa là kỹ thuật điều chế tầng vật lý độc quyền của công ty:",
    options: { A: "Ericsson", B: "Google", C: "Qualcomm", D: "Semtech" },
    answer: "D",
    note: "Mục 5.3.1."
  },
  {
    id: 56, chapter: 5, level: 1,
    question: "CSS trong LoRa là viết tắt của:",
    options: {
      A: "Channel Sense Sharing",
      B: "Chirp Spread Spectrum",
      C: "Carrier Sense Scheme",
      D: "Cell Selection Signal"
    },
    answer: "B",
    note: "Mục 5.3.1."
  },
  {
    id: 57, chapter: 5, level: 1,
    question: "Hệ số trải phổ (SF) của LoRa có thể cấu hình trong khoảng:",
    options: { A: "SF1 đến SF4", B: "SF20 đến SF30", C: "SF7 đến SF12", D: "SF0 đến SF2" },
    answer: "C",
    note: "Mục 5.3.1."
  },
  {
    id: 58, chapter: 5, level: 1,
    question: "Kiến trúc mạng của LoRaWAN là:",
    options: {
      A: "Hình sao của hình sao (star-of-stars)",
      B: "Mạng lưới (mesh) hoàn toàn",
      C: "Đường thẳng (bus)",
      D: "Vòng (ring)"
    },
    answer: "A",
    note: "Mục 5.3.2."
  },
  {
    id: 59, chapter: 5, level: 1,
    question: "Bốn thành phần chức năng cơ bản của nút cảm biến không dây là:",
    options: {
      A: "Anten, loa, màn hình, bàn phím",
      B: "BTS, BSC, MSC, HLR",
      C: "Máy chủ ứng dụng, router, switch, firewall",
      D: "Đơn vị cảm biến, xử lý, thu phát và nguồn"
    },
    answer: "D",
    note: "Mục 5.4.1."
  },

  // Chương 6 (60 - 71)
  {
    id: 60, chapter: 6, level: 1,
    question: "Chữ C trong bộ ba thuộc tính an toàn thông tin CIA là viết tắt của:",
    options: {
      A: "Compatibility (tính tương thích)",
      B: "Connectivity (tính kết nối)",
      C: "Capacity (dung lượng)",
      D: "Confidentiality (tính bí mật)"
    },
    answer: "D",
    note: "Mục 6.1."
  },
  {
    id: 61, chapter: 6, level: 1,
    question: "Nghe lén (eavesdropping) trong mạng không dây thuộc loại tấn công nào?",
    options: {
      A: "Tấn công thụ động",
      B: "Tấn công chủ động",
      C: "Tấn công từ chối dịch vụ",
      D: "Tấn công bẻ khóa vật lý"
    },
    answer: "A",
    note: "Mục 6.1."
  },
  {
    id: 62, chapter: 6, level: 1,
    question: "Tấn công dùng điểm truy nhập giả mạo SSID để chặn bắt lưu lượng của nạn nhân thuộc dạng:",
    options: {
      A: "Ping of Death",
      B: "SQL Injection",
      C: "Cross-site Scripting",
      D: "Man-in-the-Middle (Rogue/Fake AP)"
    },
    answer: "D",
    note: "Mục 6.1."
  },
  {
    id: 63, chapter: 6, level: 1,
    question: "Giao thức WEP sử dụng thuật toán mã hóa nào?",
    options: { A: "RC4", B: "AES", C: "KASUMI", D: "SNOW 3G" },
    answer: "A",
    note: "Mục 6.2."
  },
  {
    id: 64, chapter: 6, level: 1,
    question: "WPA (2003) cải thiện bảo mật so với WEP nhờ giao thức:",
    options: { A: "CCMP", B: "SAE", C: "EAP-TLS", D: "TKIP" },
    answer: "D",
    note: "Mục 6.2."
  },
  {
    id: 65, chapter: 6, level: 1,
    question: "WPA2 được chuẩn hóa trong chuẩn IEEE 802.11i và dùng thuật toán mã hóa:",
    options: {
      A: "RC4 ở chế độ TKIP",
      B: "DES",
      C: "AES ở chế độ CCMP",
      D: "KASUMI"
    },
    answer: "C",
    note: "Mục 6.2."
  },
  {
    id: 66, chapter: 6, level: 1,
    question: "WPA3 thay thế cơ chế xác thực Pre-Shared Key bằng:",
    options: {
      A: "WEP",
      B: "TKIP",
      C: "MIC",
      D: "SAE (Simultaneous Authentication of Equals)"
    },
    answer: "D",
    note: "Mục 6.2."
  },
  {
    id: 67, chapter: 6, level: 1,
    question: "Thuật toán dùng để mã hóa dữ liệu trên giao diện vô tuyến của GSM là:",
    options: { A: "A3", B: "A5", C: "A8", D: "KASUMI" },
    answer: "B",
    note: "Mục 6.3."
  },
  {
    id: 68, chapter: 6, level: 1,
    question: "Mạng UMTS khắc phục xác thực một chiều của GSM bằng giao thức:",
    options: {
      A: "WEP",
      B: "AKA (xác thực hai chiều)",
      C: "TKIP",
      D: "WPA"
    },
    answer: "B",
    note: "Mục 6.3."
  },
  {
    id: 69, chapter: 6, level: 1,
    question: "Trong mạng 5G, định danh ẩn danh gửi trên giao diện vô tuyến có tên:",
    options: { A: "IMEI", B: "SSID", C: "SUCI", D: "RAND" },
    answer: "C",
    note: "Mục 6.3."
  },
  {
    id: 70, chapter: 6, level: 1,
    question: "WIDS là viết tắt của:",
    options: {
      A: "Wi-Fi Data Security",
      B: "Wide-area Internet Distribution System",
      C: "Wireless Intrusion Detection System",
      D: "Wireless Identity Digital Signature"
    },
    answer: "C",
    note: "Mục 6.4."
  },
  {
    id: 71, chapter: 6, level: 1,
    question: "PMF trong WPA3 là viết tắt của:",
    options: {
      A: "Private Mobile Frequency",
      B: "Packet Multiplexing Function",
      C: "Power Management Feature",
      D: "Protected Management Frames"
    },
    answer: "D",
    note: "Mục 6.2."
  },

  // Chương 7 (72 - 80)
  {
    id: 72, chapter: 7, level: 1,
    question: "RSS trong cảm biến Wi-Fi là viết tắt của:",
    options: {
      A: "Radio Spectrum Sharing",
      B: "Random Sequence Spreading",
      C: "Received Signal Strength",
      D: "Routing Signal Status"
    },
    answer: "C",
    note: "Mục 7.2.1."
  },
  {
    id: 73, chapter: 7, level: 1,
    question: "CSI trong cảm biến Wi-Fi là viết tắt của:",
    options: {
      A: "Carrier Sense Interval",
      B: "Cell Selection Index",
      C: "Code Spreading Identifier",
      D: "Channel State Information"
    },
    answer: "D",
    note: "Mục 7.2.1."
  },
  {
    id: 74, chapter: 7, level: 1,
    question: "FMCW trong radar là viết tắt của:",
    options: {
      A: "Fast Microwave Channel Width",
      B: "Fixed Multi-Carrier Wave",
      C: "Frequency Modulated Continuous Wave",
      D: "Frame Modulated Cellular Wave"
    },
    answer: "C",
    note: "Mục 7.2.2."
  },
  {
    id: 75, chapter: 7, level: 1,
    question: "Mạng không dây phi mặt đất được 3GPP đưa vào phạm vi chuẩn hóa có tên viết tắt là:",
    options: { A: "NTN", B: "WSN", C: "WPAN", D: "MEC" },
    answer: "A",
    note: "Mục 7.3.1."
  },
  {
    id: 76, chapter: 7, level: 1,
    question: "Nền tảng HAPS hoạt động ở độ cao khoảng:",
    options: { A: "200 m", B: "2 km", C: "20 km", D: "2000 km" },
    answer: "C",
    note: "Mục 7.3.1."
  },
  {
    id: 77, chapter: 7, level: 1,
    question: "Vệ tinh quỹ đạo địa tĩnh (GEO) ở độ cao khoảng:",
    options: { A: "20 km", B: "36.000 km", C: "500 km", D: "3.600 km" },
    answer: "B",
    note: "Mục 7.3.1."
  },
  {
    id: 78, chapter: 7, level: 1,
    question: "UAV là viết tắt của:",
    options: {
      A: "Universal Antenna Vector",
      B: "Unmanned Aerial Vehicle (thiết bị bay không người lái)",
      C: "Ultra-wideband Access Value",
      D: "Unified Authentication Voucher"
    },
    answer: "B",
    note: "Mục 7.3.2."
  },
  {
    id: 79, chapter: 7, level: 1,
    question: "AI được ứng dụng trong tối ưu chuyển giao nhằm giảm hiện tượng nào?",
    options: {
      A: "Hiệu ứng Doppler",
      B: "Nhiễu liên ký hiệu",
      C: "Chuyển giao qua lại không cần thiết (ping-pong handover)",
      D: "Shadowing"
    },
    answer: "C",
    note: "Mục 7.1.1."
  },
  {
    id: 80, chapter: 7, level: 1,
    question: "Radar xung xác định khoảng cách tới mục tiêu bằng cách đo:",
    options: {
      A: "Tần số phách",
      B: "Thời gian trễ giữa lúc phát xung và lúc thu tín hiệu phản xạ",
      C: "Độ dịch Doppler",
      D: "Cường độ tín hiệu thu"
    },
    answer: "B",
    note: "Mục 7.2.2."
  },

  // PHẦN II. MỨC 2 – THÔNG HIỂU (Câu 81 – 140)
  // Chương 1 (81 - 86)
  {
    id: 81, chapter: 1, level: 2,
    question: "Vì sao mô hình tế bào cho phép phục vụ nhiều thuê bao hơn so với dùng một trạm phát công suất rất lớn?",
    options: {
      A: "Vì vùng phục vụ được chia thành nhiều ô nhỏ và tần số được tái sử dụng ở các ô đủ xa nhau",
      B: "Vì mỗi thuê bao được cấp riêng một tần số trên toàn quốc",
      C: "Vì trạm công suất lớn không thể phát được sóng vô tuyến",
      D: "Vì mỗi ô đều dùng chung một tần số duy nhất cho mọi thuê bao"
    },
    answer: "A",
    note: "Mục 1.1.1. Ý tưởng cốt lõi của Bell Labs: ô nhỏ, công suất thấp, tái sử dụng tần số."
  },
  {
    id: 82, chapter: 1, level: 2,
    question: "Điểm khác biệt căn bản của 2G so với 1G là:",
    options: {
      A: "Chuyển sang mạng lõi toàn IP",
      B: "Bắt đầu hỗ trợ network slicing",
      C: "Chuyển từ TDMA sang FDMA",
      D: "Chuyển từ truyền dẫn tương tự sang truyền dẫn số"
    },
    answer: "D",
    note: "Mục 1.1.2. Số hóa tín hiệu thoại giúp tăng chất lượng, hiệu suất phổ và có SMS."
  },
  {
    id: 83, chapter: 1, level: 2,
    question: "Điểm khác nhau chủ yếu giữa WLAN và WWAN (mạng tế bào) xét theo tiêu chí phân loại của giáo trình là:",
    options: {
      A: "WLAN chỉ dùng cho thoại, WWAN chỉ dùng cho dữ liệu",
      B: "WLAN không có điểm truy nhập, WWAN thì có",
      C: "WLAN dùng sóng quang, WWAN dùng sóng vô tuyến",
      D: "Phạm vi phủ sóng: WLAN vài chục đến vài trăm mét, WWAN tới hàng chục km mỗi trạm gốc"
    },
    answer: "D",
    note: "Mục 1.2. Phân loại dựa trên phạm vi phủ sóng của một nút mạng."
  },
  {
    id: 84, chapter: 1, level: 2,
    question: "Nút truy nhập không dây (AP/trạm gốc) trong kiến trúc tổng quát đảm nhiệm vai trò nào sau đây?",
    options: {
      A: "Quản lý tài nguyên vô tuyến, điều khiển công suất và (trong mạng tế bào) thực hiện chuyển giao",
      B: "Lưu trữ cơ sở dữ liệu thuê bao và tính cước",
      C: "Cung cấp nội dung ứng dụng cho Internet",
      D: "Chỉ khuếch đại tín hiệu mà không xử lý gì khác"
    },
    answer: "A",
    note: "Mục 1.2. Nút truy nhập là điểm giao tiếp giữa thiết bị đầu cuối và phần còn lại của mạng."
  },
  {
    id: 85, chapter: 1, level: 2,
    question: "Vì sao mạng WPAN như Bluetooth thường không có khái niệm mạng lõi riêng biệt?",
    options: {
      A: "Vì mô hình bốn khối chỉ là trừu tượng hóa; tùy công nghệ, một số khối được đơn giản hóa hoặc lược bỏ",
      B: "Vì Bluetooth không sử dụng sóng vô tuyến",
      C: "Vì Bluetooth chỉ hoạt động khi có kết nối Internet",
      D: "Vì Bluetooth luôn dùng mạng lõi của nhà mạng 5G"
    },
    answer: "A",
    note: "Mục 1.2. Giáo trình lưu ý ví dụ Bluetooth ngay sau mô hình bốn khối."
  },
  {
    id: 86, chapter: 1, level: 2,
    question: "Vì sao IEEE 802.22 (WRAN) được xem là hướng phù hợp cho vùng nông thôn, vùng sâu vùng xa?",
    options: {
      A: "Dùng sóng milimet 60 GHz cho tốc độ cực cao ở cự ly vài mét",
      B: "Dùng vệ tinh địa tĩnh làm điểm truy nhập",
      C: "Dùng cáp quang để giảm chi phí triển khai",
      D: "Khai thác băng tần trống của truyền hình analog, bán kính phủ sóng có thể tới vài chục km"
    },
    answer: "D",
    note: "Mục 1.2. WRAN: nhóm công nghệ đang nghiên cứu và chuẩn hóa nhằm cung cấp băng rộng cho vùng xa."
  },

  // Chương 2 (87 - 96)
  {
    id: 87, chapter: 2, level: 2,
    question: "Vì sao sóng milimet dùng cho 5G cho phép chế tạo anten nhỏ gọn nhưng lại có phạm vi phủ ngắn?",
    options: {
      A: "Tần số cao nên bước sóng dài, cần anten lớn",
      B: "Tần số cao làm tăng công suất phát nên hết pin nhanh",
      C: "Tần số cao nên bước sóng rất ngắn (cỡ milimet) và suy hao trong không gian tự do tăng theo tần số",
      D: "Sóng milimet không bị phản xạ hay nhiễu xạ"
    },
    answer: "C",
    note: "Mục 2.1.1: λ = c/f; suy hao tăng khi f tăng."
  },
  {
    id: 88, chapter: 2, level: 2,
    question: "Trong công thức Shannon, SNR phải được tính theo thang tuyến tính (không phải dB) vì:",
    options: {
      A: "Thang dB không áp dụng được cho công suất",
      B: "SNR trong log₂(1 + SNR) là tỉ số công suất tín hiệu trên nhiễu dạng thông thường",
      C: "Thang tuyến tính cho kết quả dung lượng nhỏ hơn",
      D: "Định lý Shannon chỉ áp dụng khi nhiễu bằng 0"
    },
    answer: "B",
    note: "Mục 2.1.4."
  },
  {
    id: 89, chapter: 2, level: 2,
    question: "Vì sao điều chế QAM bậc cao (256-QAM) kém bền vững trước nhiễu hơn QAM bậc thấp (QPSK)?",
    options: {
      A: "Vì 256-QAM dùng ít bit hơn trên mỗi ký hiệu",
      B: "Vì 256-QAM chỉ điều chế pha, không điều chế biên độ",
      C: "Vì 256-QAM chiếm băng thông hẹp hơn QPSK",
      D: "Các điểm chòm sao nằm gần nhau hơn nên cần SNR cao hơn để tách đúng ký hiệu"
    },
    answer: "D",
    note: "Mục 2.1.3."
  },
  {
    id: 90, chapter: 2, level: 2,
    question: "TDMA khác FDMA ở chỗ:",
    options: {
      A: "TDMA cấp cho mỗi người dùng một dải tần riêng",
      B: "TDMA chia sẻ chung dải tần nhưng cấp khe thời gian khác nhau cho từng người dùng",
      C: "TDMA gán mã trải phổ cho từng người dùng",
      D: "TDMA cho phép mọi người dùng phát đồng thời trên cùng tần số"
    },
    answer: "B",
    note: "Mục 2.1.5. FDMA – tần số; TDMA – thời gian; CDMA – mã."
  },
  {
    id: 91, chapter: 2, level: 2,
    question: "Kỹ thuật trải phổ nhân tín hiệu băng hẹp với chuỗi mã tốc độ chip cao nhằm:",
    options: {
      A: "Mở rộng băng thông tín hiệu, cho phép nhiều người dùng dùng chung băng tần và tăng khả năng chống nhiễu",
      B: "Thu hẹp băng thông để tiết kiệm phổ",
      C: "Chuyển tín hiệu số thành tín hiệu quang",
      D: "Loại bỏ hoàn toàn hiện tượng đa đường"
    },
    answer: "A",
    note: "Mục 2.1.5."
  },
  {
    id: 92, chapter: 2, level: 2,
    question: "Hiệu ứng Doppler gây khó khăn cho máy thu di động chủ yếu vì:",
    options: {
      A: "Làm giảm độ lợi anten phát",
      B: "Làm lệch và trải rộng phổ tần của tín hiệu thu, gây khó đồng bộ và giải điều chế",
      C: "Làm tăng bước sóng của tín hiệu",
      D: "Làm mất hoàn toàn thành phần đa đường"
    },
    answer: "B",
    note: "Mục 2.1.6."
  },
  {
    id: 93, chapter: 2, level: 2,
    question: "Người dùng ở sau một tòa nhà vẫn thu được sóng nhờ cơ chế truyền lan nào?",
    options: {
      A: "Phản xạ toàn phần",
      B: "Hiệu ứng Doppler",
      C: "Nhiễu xạ",
      D: "Song công phân chia theo thời gian"
    },
    answer: "C",
    note: "Mục 2.2.1. Nhiễu xạ cho phép sóng uốn qua cạnh vật cản vào vùng khuất."
  },
  {
    id: 94, chapter: 2, level: 2,
    question: "Điểm khác nhau cơ bản giữa shadowing (fading diện rộng) và fading nhanh là:",
    options: {
      A: "Shadowing do vật cản lớn che khuất, biến thiên chậm; fading nhanh do giao thoa các thành phần đa đường, biến thiên rất nhanh",
      B: "Shadowing do hiệu ứng Doppler, fading nhanh do vật cản lớn",
      C: "Shadowing biến thiên theo bước sóng, fading nhanh theo hàng trăm mét",
      D: "Hai hiện tượng giống nhau về nguyên nhân và quy mô"
    },
    answer: "A",
    note: "Mục 2.4."
  },
  {
    id: 95, chapter: 2, level: 2,
    question: "COST-231 Hata khác mô hình Hata nguyên bản ở điểm nào?",
    options: {
      A: "Chỉ áp dụng cho môi trường trong nhà",
      B: "Chỉ áp dụng cho tần số dưới 150 MHz",
      C: "Không phụ thuộc chiều cao anten trạm gốc",
      D: "Mở rộng dải tần áp dụng lên tới 2000 MHz và có hệ số hiệu chỉnh C_M theo loại đô thị"
    },
    answer: "D",
    note: "Mục 2.3.2."
  },
  {
    id: 96, chapter: 2, level: 2,
    question: "Phân tập không gian trong MIMO mang lại lợi ích chính là:",
    options: {
      A: "Tăng tốc độ bằng cách truyền nhiều luồng độc lập",
      B: "Giảm số anten cần dùng",
      C: "Tăng độ tin cậy của liên kết thông qua nhiều đường truyền độc lập",
      D: "Loại bỏ nhu cầu mã sửa lỗi"
    },
    answer: "C",
    note: "Mục 2.5. Ghép kênh không gian mới là lợi ích về tốc độ."
  },

  // Chương 3 (97 - 105)
  {
    id: 97, chapter: 3, level: 2,
    question: "Chế độ infrastructure BSS khác chế độ IBSS (ad-hoc) ở điểm nào?",
    options: {
      A: "Các trạm không cần cơ chế điều khiển truy nhập môi trường",
      B: "Chỉ cho phép đúng hai trạm kết nối",
      C: "Các trạm giao tiếp thông qua một điểm truy nhập (AP) trung gian",
      D: "Không dùng sóng vô tuyến"
    },
    answer: "C",
    note: "Mục 3.1.2."
  },
  {
    id: 98, chapter: 3, level: 2,
    question: "Vì sao vấn đề nút ẩn gây va chạm trong WLAN?",
    options: {
      A: "Vì AP phát với công suất quá lớn",
      B: "Hai trạm A và C không nghe được nhau nhưng cùng nằm trong tầm nghe của B, nên cùng phát tới B",
      C: "Vì các trạm dùng cùng một địa chỉ MAC",
      D: "Vì khung ACK luôn bị mất"
    },
    answer: "B",
    note: "Mục 3.1.3."
  },
  {
    id: 99, chapter: 3, level: 2,
    question: "NAV (Network Allocation Vector) giúp trạm:",
    options: {
      A: "Mã hóa khung dữ liệu",
      B: "Tăng công suất phát khi gặp va chạm",
      C: "Chọn kênh 5 GHz thay cho 2,4 GHz",
      D: "Biết môi trường sắp bị chiếm dụng trong bao lâu và tự trì hoãn truyền"
    },
    answer: "D",
    note: "Mục 3.1.3 và 3.2.2."
  },
  {
    id: 100, chapter: 3, level: 2,
    question: "Vì sao SIFS được thiết kế ngắn hơn DIFS?",
    options: {
      A: "Để tiết kiệm bit trong khung MAC",
      B: "Để tăng độ rộng kênh",
      C: "Để trạm khác có cơ hội truyền trước",
      D: "Để chuỗi RTS/CTS/DATA/ACK được ưu tiên hoàn tất, không bị trạm khác chen ngang"
    },
    answer: "D",
    note: "Mục 3.1.3."
  },
  {
    id: 101, chapter: 3, level: 2,
    question: "Vì sao RTS/CTS thường chỉ được bật cho khung có kích thước lớn hơn ngưỡng RTS threshold?",
    options: {
      A: "Vì khung nhỏ không thể bị va chạm",
      B: "Vì RTS/CTS chỉ hoạt động ở băng 5 GHz",
      C: "Vì thủ tục này làm tăng độ trễ và chi phí truyền dẫn, chỉ đáng dùng khi khung lớn",
      D: "Vì RTS/CTS thay thế hoàn toàn cho ACK"
    },
    answer: "C",
    note: "Mục 3.1.3."
  },
  {
    id: 102, chapter: 3, level: 2,
    question: "Khung Beacon, khung RTS/CTS/ACK lần lượt thuộc loại khung nào của 802.11?",
    options: {
      A: "Khung điều khiển; khung dữ liệu",
      B: "Khung quản lý; khung điều khiển",
      C: "Khung dữ liệu; khung quản lý",
      D: "Khung quản lý; khung quản lý"
    },
    answer: "B",
    note: "Mục 3.2.2."
  },
  {
    id: 103, chapter: 3, level: 2,
    question: "Băng tần 5 GHz có phạm vi phủ sóng ngắn hơn và xuyên tường kém hơn 2,4 GHz vì:",
    options: {
      A: "Suy hao truyền sóng tăng theo tần số",
      B: "Công suất phát cho phép thấp hơn hẳn",
      C: "Anten ở 5 GHz luôn kém hơn",
      D: "Bước sóng ở 5 GHz dài hơn nên khó xuyên vật cản"
    },
    answer: "A",
    note: "Mục 3.1.2."
  },
  {
    id: 104, chapter: 3, level: 2,
    question: "Triết lý thiết kế của 802.11ax (Wi-Fi 6) khác các thế hệ trước ở chỗ:",
    options: {
      A: "Chỉ tăng tốc độ đỉnh cho một người dùng",
      B: "Bỏ hẳn băng tần 5 GHz",
      C: "Loại bỏ cơ chế đa truy nhập",
      D: "Tập trung cải thiện hiệu năng tổng thể khi có mật độ thiết bị kết nối đồng thời cao, không chỉ tăng tốc độ đỉnh"
    },
    answer: "D",
    note: "Mục 3.3.2."
  },
  {
    id: 105, chapter: 3, level: 2,
    question: "Chuẩn 802.11g tương thích ngược với 802.11b nhờ:",
    options: {
      A: "Chỉ hoạt động ở băng 5 GHz",
      B: "Hoạt động ở băng 2,4 GHz và bổ sung OFDM để đạt 54 Mbit/s",
      C: "Dùng điều chế 4096-QAM",
      D: "Dùng sóng milimet 60 GHz"
    },
    answer: "B",
    note: "Mục 3.3.1."
  },

  // Chương 4 (106 - 116)
  {
    id: 106, chapter: 4, level: 2,
    question: "Khi giảm hệ số tái sử dụng tần số N, điều gì xảy ra?",
    options: {
      A: "Mỗi ô được cấp ít kênh hơn và can nhiễu giảm",
      B: "Dung lượng và can nhiễu đều giảm",
      C: "Mỗi ô được cấp nhiều kênh hơn (dung lượng tăng) nhưng can nhiễu đồng kênh cao hơn",
      D: "Dung lượng và can nhiễu đều không đổi"
    },
    answer: "C",
    note: "Mục 4.1.1."
  },
  {
    id: 107, chapter: 4, level: 2,
    question: "Vì sao CDMA có thể dùng hệ số tái sử dụng tần số N = 1?",
    options: {
      A: "Vì CDMA không dùng sóng vô tuyến",
      B: "Vì mỗi ô dùng một tần số khác nhau hoàn toàn",
      C: "Vì người dùng được phân biệt bằng mã trải phổ nên can nhiễu giữa các ô có thể được kiểm soát",
      D: "Vì CDMA không bị ảnh hưởng bởi can nhiễu"
    },
    answer: "C",
    note: "Mục 4.1.1 và 4.3."
  },
  {
    id: 108, chapter: 4, level: 2,
    question: "Điểm khác nhau giữa chuyển giao cứng và chuyển giao mềm là:",
    options: {
      A: "Chuyển giao cứng chỉ dùng cho dữ liệu, chuyển giao mềm chỉ cho thoại",
      B: "Chuyển giao cứng ngắt ô cũ rồi mới nối ô mới; chuyển giao mềm duy trì kết nối với nhiều ô trong lúc chuyển",
      C: "Chuyển giao cứng nối ô mới trước khi ngắt ô cũ",
      D: "Hai loại giống nhau"
    },
    answer: "B",
    note: "Mục 4.1.2. Chuyển giao mềm là đặc trưng của CDMA/UMTS."
  },
  {
    id: 109, chapter: 4, level: 2,
    question: "Chức năng chính của BSC trong GSM là:",
    options: {
      A: "Lưu khóa bí mật của thuê bao",
      B: "Kết nối trực tiếp ra PSTN",
      C: "Cấp phát địa chỉ IP",
      D: "Quản lý nhóm BTS, cấp phát kênh vô tuyến, điều khiển công suất và quyết định chuyển giao"
    },
    answer: "D",
    note: "Mục 4.2.1."
  },
  {
    id: 110, chapter: 4, level: 2,
    question: "HLR khác VLR ở chỗ:",
    options: {
      A: "HLR lưu thông tin tạm thời; VLR lưu thông tin cố định",
      B: "HLR nằm ở thiết bị di động; VLR nằm ở trạm gốc",
      C: "Hai thực thể giống hệt nhau",
      D: "HLR lưu thông tin thuê bao cố định; VLR lưu thông tin tạm thời của thuê bao đang ở vùng của một MSC"
    },
    answer: "D",
    note: "Mục 4.2.1."
  },
  {
    id: 111, chapter: 4, level: 2,
    question: "Vì sao UMTS cần điều khiển công suất vòng kín với tần suất rất cao (1500 lần/giây)?",
    options: {
      A: "Để tiết kiệm băng thông kênh điều khiển",
      B: "Để tăng bậc điều chế",
      C: "Để hạn chế hiệu ứng gần – xa, khi thiết bị gần trạm phát mạnh lấn át thiết bị ở xa",
      D: "Để thay thế thủ tục chuyển giao"
    },
    answer: "C",
    note: "Mục 4.3.3."
  },
  {
    id: 112, chapter: 4, level: 2,
    question: "Trong UMTS, mã xáo trộn (scrambling code) được dùng chủ yếu để:",
    options: {
      A: "Phân biệt tín hiệu của các ô mạng khác nhau",
      B: "Phân tách người dùng trong cùng một ô theo cây nhị phân",
      C: "Mã hóa dữ liệu thoại",
      D: "Đồng bộ khung TDMA"
    },
    answer: "A",
    note: "Mục 4.3.2."
  },
  {
    id: 113, chapter: 4, level: 2,
    question: "LTE dùng SC-FDMA ở chiều lên thay vì OFDMA vì:",
    options: {
      A: "SC-FDMA có tỉ số công suất đỉnh trên trung bình (PAPR) thấp hơn, tiết kiệm pin thiết bị",
      B: "SC-FDMA có tốc độ cao hơn OFDMA",
      C: "SC-FDMA không cần sóng mang con",
      D: "SC-FDMA hỗ trợ MIMO còn OFDMA thì không"
    },
    answer: "A",
    note: "Mục 4.4.2."
  },
  {
    id: 114, chapter: 4, level: 2,
    question: "Thay đổi kiến trúc căn bản của LTE so với các thế hệ trước là:",
    options: {
      A: "Dùng lại TDMA cho mọi chiều",
      B: "Thêm miền chuyển mạch kênh tốc độ cao",
      C: "Dùng trạm gốc BSC thay eNodeB",
      D: "Loại bỏ miền chuyển mạch kênh, chuyển sang mạng lõi toàn IP; thoại truyền dưới dạng gói IP (VoLTE)"
    },
    answer: "D",
    note: "Mục 4.4.1."
  },
  {
    id: 115, chapter: 4, level: 2,
    question: "Massive MIMO với hàng chục đến hàng trăm phần tử anten giúp 5G nhờ:",
    options: {
      A: "Tạo búp sóng hẹp (beamforming) tập trung năng lượng vào từng thiết bị, giảm can nhiễu và phục vụ nhiều người dùng đồng thời",
      B: "Giảm số lượng người dùng được phục vụ",
      C: "Giảm bậc điều chế cần dùng",
      D: "Thay thế hoàn toàn mạng lõi"
    },
    answer: "A",
    note: "Mục 4.5.2."
  },
  {
    id: 116, chapter: 4, level: 2,
    question: "Điện toán biên di động (MEC) giúp giảm độ trễ vì:",
    options: {
      A: "Tăng công suất phát của thiết bị",
      B: "Đưa năng lực tính toán và lưu trữ ra gần người dùng, tại hoặc gần trạm gốc",
      C: "Dùng vệ tinh GEO làm máy chủ",
      D: "Nén dữ liệu bằng mã Hamming"
    },
    answer: "B",
    note: "Mục 4.5.3."
  },

  // Chương 5 (117 - 125)
  {
    id: 117, chapter: 5, level: 2,
    question: "Nhược điểm của Cellular IoT so với LPWAN phi cấp phép (như LoRa) là:",
    options: {
      A: "Không dùng được trong nhà",
      B: "Người dùng phải trả phí thuê bao dịch vụ mạng",
      C: "Không hỗ trợ thiết bị chạy pin",
      D: "Không có chuẩn hóa"
    },
    answer: "B",
    note: "Mục 5.1.2."
  },
  {
    id: 118, chapter: 5, level: 2,
    question: "BLE tiết kiệm năng lượng hơn Bluetooth Classic nhờ:",
    options: {
      A: "Giảm số kênh quảng bá, đơn giản hóa thủ tục kết nối và cấu hình chu kỳ kết nối linh hoạt",
      B: "Tăng công suất phát",
      C: "Dùng 79 kênh quảng bá thay vì 3 kênh",
      D: "Luôn giữ thu phát ở trạng thái hoạt động"
    },
    answer: "A",
    note: "Mục 5.2.2."
  },
  {
    id: 119, chapter: 5, level: 2,
    question: "Trải phổ nhảy tần (FHSS) giúp Bluetooth Classic:",
    options: {
      A: "Chống nhiễu băng hẹp trong băng ISM 2,4 GHz đông đúc",
      B: "Tăng độ rộng kênh lên 160 MHz",
      C: "Loại bỏ nhu cầu ghép cặp",
      D: "Giảm số thiết bị tối đa"
    },
    answer: "A",
    note: "Mục 5.2.2."
  },
  {
    id: 120, chapter: 5, level: 2,
    question: "Vì sao máy thu LoRa có thể khôi phục tín hiệu dù công suất thu thấp hơn mức nhiễu nền?",
    options: {
      A: "Nhờ tăng bậc điều chế lên 256-QAM",
      B: "Nhờ nhảy tần 1600 lần/giây",
      C: "Nhờ dùng anten MIMO",
      D: "Nhờ khuếch đại xử lý (processing gain) lớn khi tương quan với dạng sóng chirp đã biết"
    },
    answer: "D",
    note: "Mục 5.3.1."
  },
  {
    id: 121, chapter: 5, level: 2,
    question: "Khi tăng hệ số trải phổ SF trong LoRa thì:",
    options: {
      A: "Tốc độ tăng và phạm vi tăng",
      B: "Tốc độ dữ liệu giảm nhưng phạm vi phủ sóng tăng",
      C: "Tốc độ tăng nhưng phạm vi giảm",
      D: "Tốc độ và phạm vi đều không đổi"
    },
    answer: "B",
    note: "Mục 5.3.1."
  },
  {
    id: 122, chapter: 5, level: 2,
    question: "Phân biệt đúng các lớp thiết bị LoRaWAN:",
    options: {
      A: "Lớp A tốn năng lượng nhất; lớp C tiết kiệm nhất",
      B: "Lớp B không dùng beacon",
      C: "Lớp A tiết kiệm năng lượng nhất; lớp B thêm cửa sổ thu định kỳ đồng bộ bằng beacon; lớp C gần như luôn mở thu",
      D: "Cả ba lớp có mức tiêu thụ năng lượng như nhau"
    },
    answer: "C",
    note: "Mục 5.3.2."
  },
  {
    id: 123, chapter: 5, level: 2,
    question: "Máy chủ mạng (network server) trong LoRaWAN có vai trò:",
    options: {
      A: "Điều chế tín hiệu chirp tại cảm biến",
      B: "Cung cấp nguồn điện cho gateway",
      C: "Cấp địa chỉ IP công cộng cho từng cảm biến",
      D: "Loại bỏ dữ liệu trùng lặp, quản lý phiên và định tuyến dữ liệu tới máy chủ ứng dụng"
    },
    answer: "D",
    note: "Mục 5.3.2."
  },
  {
    id: 124, chapter: 5, level: 2,
    question: "Nút neo (anchor node) trong WSN có vai trò:",
    options: {
      A: "Là nút đã biết trước vị trí, làm mốc để định vị các nút khác",
      B: "Là nút gốc thu gom dữ liệu",
      C: "Là nút chủ cụm cố định",
      D: "Là nút chỉ dùng để sạc pin"
    },
    answer: "A",
    note: "Mục 5.4.2."
  },
  {
    id: 125, chapter: 5, level: 2,
    question: "Luân phiên vai trò nút chủ cụm và tổng hợp dữ liệu trong định tuyến phân cấp WSN nhằm:",
    options: {
      A: "Tăng độ trễ để tiết kiệm băng thông",
      B: "Phân bổ đều tiêu hao năng lượng và giảm lượng dữ liệu truyền, kéo dài tuổi thọ mạng",
      C: "Tăng số lần truyền để dự phòng",
      D: "Giảm số nút cảm biến"
    },
    answer: "B",
    note: "Mục 5.4.3."
  },

  // Chương 6 (126 - 134)
  {
    id: 126, chapter: 6, level: 2,
    question: "Điểm khác nhau cơ bản giữa tấn công thụ động và tấn công chủ động là:",
    options: {
      A: "Thụ động luôn gây gián đoạn dịch vụ",
      B: "Chủ động chỉ nghe lén",
      C: "Hai loại giống nhau",
      D: "Thụ động chỉ thu và phân tích tín hiệu nên khó bị phát hiện; chủ động phát tín hiệu hoặc can thiệp vào hệ thống"
    },
    answer: "D",
    note: "Mục 6.1."
  },
  {
    id: 127, chapter: 6, level: 2,
    question: "Điểm yếu chí mạng của WEP là:",
    options: {
      A: "Dùng khóa quá dài",
      B: "Dùng AES nên chậm",
      C: "Vector khởi tạo IV chỉ 24 bit nên dễ lặp lại, cho phép suy luận ngược khóa",
      D: "Không mã hóa dữ liệu"
    },
    answer: "C",
    note: "Mục 6.2."
  },
  {
    id: 128, chapter: 6, level: 2,
    question: "TKIP vẫn dựa trên RC4 nhằm mục đích:",
    options: {
      A: "Tăng độ dài khóa lên 256 bit",
      B: "Bỏ hẳn kiểm tra toàn vẹn",
      C: "Thay thế xác thực 802.1X",
      D: "Tương thích ngược với phần cứng WEP cũ, không cần nâng cấp chip xử lý"
    },
    answer: "D",
    note: "Mục 6.2."
  },
  {
    id: 129, chapter: 6, level: 2,
    question: "Mã MIC bổ sung trong WPA/TKIP có tác dụng:",
    options: {
      A: "Tăng tốc độ truyền",
      B: "Mã hóa SSID",
      C: "Kiểm tra tính toàn vẹn, chống giả mạo và sửa đổi dữ liệu",
      D: "Cấp địa chỉ IP"
    },
    answer: "C",
    note: "Mục 6.2."
  },
  {
    id: 130, chapter: 6, level: 2,
    question: "Vì sao WPA2-Personal bị đe dọa nếu kẻ tấn công thu được bốn bản tin bắt tay?",
    options: {
      A: "Có thể giải mã trực tiếp bằng RC4",
      B: "Có thể dò mật khẩu ngoại tuyến bằng từ điển",
      C: "Có thể tắt AP từ xa",
      D: "Có thể đổi SSID của AP"
    },
    answer: "B",
    note: "Mục 6.2."
  },
  {
    id: 131, chapter: 6, level: 2,
    question: "Bảo mật chuyển tiếp (forward secrecy) của WPA3 nghĩa là:",
    options: {
      A: "Mật khẩu không bao giờ hết hạn",
      B: "Chỉ mã hóa dữ liệu chiều xuống",
      C: "Lộ mật khẩu sau này không làm lộ nội dung các phiên đã mã hóa trước đó",
      D: "Khóa không cần thay đổi giữa các phiên"
    },
    answer: "C",
    note: "Mục 6.2."
  },
  {
    id: 132, chapter: 6, level: 2,
    question: "Vì sao xác thực một chiều của GSM tạo điều kiện cho tấn công trạm gốc giả (IMSI Catcher)?",
    options: {
      A: "Vì mạng xác thực thuê bao nhưng thuê bao không xác thực được mạng",
      B: "Vì thuật toán A5 quá dài",
      C: "Vì SIM không lưu khóa Ki",
      D: "Vì GSM không dùng sóng vô tuyến"
    },
    answer: "A",
    note: "Mục 6.3."
  },
  {
    id: 133, chapter: 6, level: 2,
    question: "Mô hình phòng thủ theo chiều sâu (defense-in-depth) có nghĩa là:",
    options: {
      A: "Chỉ dùng một firewall rất mạnh",
      B: "Dùng nhiều lớp cơ chế an ninh độc lập, bổ sung cho nhau",
      C: "Chỉ mã hóa ở tầng ứng dụng",
      D: "Chỉ dùng mật khẩu dài"
    },
    answer: "B",
    note: "Mục 6.4."
  },
  {
    id: 134, chapter: 6, level: 2,
    question: "Tấn công De-authentication Flood thành công trên 802.11 nguyên bản vì:",
    options: {
      A: "Khung dữ liệu quá ngắn",
      B: "Dùng băng 60 GHz",
      C: "Các khung quản lý không được bảo vệ toàn vẹn nên có thể bị giả mạo",
      D: "AP không có địa chỉ MAC"
    },
    answer: "C",
    note: "Mục 6.1."
  },

  // Chương 7 (135 - 140)
  {
    id: 135, chapter: 7, level: 2,
    question: "Học chuyển giao (transfer learning) là kỹ thuật:",
    options: {
      A: "Huấn luyện lại từ đầu mọi lần",
      B: "Gửi dữ liệu thô về máy chủ",
      C: "Tận dụng mô hình đã huấn luyện ở kịch bản nguồn rồi tinh chỉnh với ít dữ liệu của kịch bản đích",
      D: "Chỉ dùng được cho radar"
    },
    answer: "C",
    note: "Mục 7.1.2."
  },
  {
    id: 136, chapter: 7, level: 2,
    question: "Học liên kết (federated learning) phù hợp ứng dụng chú trọng riêng tư vì:",
    options: {
      A: "Dữ liệu được mã hóa bằng WEP",
      B: "Dữ liệu thô không rời thiết bị, chỉ gửi cập nhật tham số mô hình",
      C: "Dữ liệu được gửi toàn bộ về máy chủ",
      D: "Không dùng mô hình học máy"
    },
    answer: "B",
    note: "Mục 7.1.2."
  },
  {
    id: 137, chapter: 7, level: 2,
    question: "Khác biệt chính giữa RSS và CSI là:",
    options: {
      A: "RSS là giá trị vô hướng tổng năng lượng thu; CSI cho biên độ và pha tại từng sóng mang con",
      B: "RSS cho pha từng sóng mang con; CSI chỉ cho tổng năng lượng",
      C: "RSS chỉ có ở radar; CSI chỉ có ở Bluetooth",
      D: "Hai đại lượng như nhau"
    },
    answer: "A",
    note: "Mục 7.2.1."
  },
  {
    id: 138, chapter: 7, level: 2,
    question: "Cảm biến Wi-Fi hoạt động được vì:",
    options: {
      A: "Chuyển động của người làm thay đổi các thành phần đa đường phản xạ của tín hiệu",
      B: "Người mang thiết bị cảm biến trên người",
      C: "Wi-Fi phát tia hồng ngoại",
      D: "Mỗi người có địa chỉ MAC cố định"
    },
    answer: "A",
    note: "Mục 7.2.1."
  },
  {
    id: 139, chapter: 7, level: 2,
    question: "Trong radar FMCW, tần số phách (beat frequency) tỉ lệ thuận với:",
    options: {
      A: "Khối lượng mục tiêu",
      B: "Màu sắc mục tiêu",
      C: "Khoảng cách tới mục tiêu",
      D: "Độ tuổi thiết bị"
    },
    answer: "C",
    note: "Mục 7.2.2."
  },
  {
    id: 140, chapter: 7, level: 2,
    question: "Vì sao mạng vệ tinh LEO cần một chòm nhiều vệ tinh phối hợp?",
    options: {
      A: "Vì LEO nằm cố định trên đỉnh đầu",
      B: "Vệ tinh chuyển động nhanh so với mặt đất nên phải có nhiều vệ tinh để duy trì vùng phủ liên tục",
      C: "Vì LEO có vùng phủ rộng hơn GEO",
      D: "Vì LEO không cần anten"
    },
    answer: "B",
    note: "Mục 7.3.1."
  },

  // PHẦN III. MỨC 3 – VẬN DỤNG (Câu 141 – 180)
  // Chương 1 (141 - 144)
  {
    id: 141, chapter: 1, level: 3,
    question: "Một sinh viên dùng đồng hồ thông minh, tai nghe không dây và điện thoại kết nối trực tiếp với nhau trong phạm vi vài mét. Hệ thống này thuộc nhóm mạng nào?",
    options: { A: "WLAN", B: "WMAN", C: "WWAN", D: "WPAN" },
    answer: "D",
    note: "Mục 1.2. Kết nối thiết bị cá nhân ở khoảng cách gần là đặc trưng của WPAN."
  },
  {
    id: 142, chapter: 1, level: 3,
    question: "Khi áp dụng mô hình bốn khối vào mạng Wi-Fi gia đình, bộ phát Wi-Fi (router/AP) tương ứng với khối nào?",
    options: {
      A: "Thiết bị đầu cuối",
      B: "Mạng lõi/hạ tầng truyền dẫn",
      C: "Nút truy nhập không dây",
      D: "Mạng bên ngoài"
    },
    answer: "C",
    note: "Mục 1.2. Laptop/điện thoại là thiết bị đầu cuối; router là nút truy nhập; Internet là mạng ngoài."
  },
  {
    id: 143, chapter: 1, level: 3,
    question: "Một nhà mạng cần cung cấp truy nhập băng rộng cho một khu vực đô thị có bán kính vài km. Nhóm công nghệ phù hợp theo cách phân loại của giáo trình là:",
    options: {
      A: "WMAN (ví dụ WiMAX – IEEE 802.16)",
      B: "WPAN (ví dụ Bluetooth)",
      C: "WLAN (ví dụ Wi-Fi gia đình)",
      D: "WRAN (ví dụ chỉ dành cho vùng sâu vùng xa)"
    },
    answer: "A",
    note: "Mục 1.2. WMAN có phạm vi vài km, hướng tới truy nhập băng rộng đô thị."
  },
  {
    id: 144, chapter: 1, level: 3,
    question: "Một nhà mạng muốn khôi phục tạm thời vùng phủ sóng bị hỏng sau bão trong vài ngày. Xu hướng công nghệ nào của giáo trình đáp ứng trực tiếp yêu cầu này?",
    options: {
      A: "Mạng cảm biến dựa trên tín hiệu Wi-Fi (CSI)",
      B: "Mạng không dây trên không dùng UAV hoặc HAPS làm trạm gốc linh hoạt",
      C: "Học liên kết giữa các thiết bị đầu cuối",
      D: "Nâng bậc điều chế lên 4096-QAM"
    },
    answer: "B",
    note: "Mục 1.3. UAV/HAPS phục vụ mở rộng vùng phủ tạm thời hoặc ứng phó thiên tai."
  },

  // Chương 2 (145 - 150)
  {
    id: 145, chapter: 2, level: 3,
    question: "Bước sóng của tín hiệu 5 GHz trong không gian tự do (c ≈ 3×10⁸ m/s) là:",
    options: { A: "60 cm", B: "0,6 cm", C: "16,7 cm", D: "6 cm" },
    answer: "D",
    note: "λ = c/f = 3×10⁸ / 5×10⁹ = 0,06 m."
  },
  {
    id: 146, chapter: 2, level: 3,
    question: "Một thiết bị chuyển động 108 km/h (30 m/s) thẳng hướng về trạm gốc (θ = 0), sóng mang 2,1 GHz. Độ dịch tần Doppler là:",
    options: { A: "21 Hz", B: "210 Hz", C: "630 Hz", D: "2,1 kHz" },
    answer: "B",
    note: "f_d = (v/c)·f_c = (30/3×10⁸)·2,1×10⁹ = 210 Hz."
  },
  {
    id: 147, chapter: 2, level: 3,
    question: "Kênh truyền có băng thông 10 MHz và SNR = 15 (tuyến tính). Dung lượng Shannon là:",
    options: { A: "40 Mbit/s", B: "150 Mbit/s", C: "15 Mbit/s", D: "100 Mbit/s" },
    answer: "A",
    note: "C = 10×10⁶·log₂(16) = 40 Mbit/s."
  },
  {
    id: 148, chapter: 2, level: 3,
    question: "Máy phát có công suất 0,5 W. Công suất này tương ứng khoảng bao nhiêu dBm?",
    options: { A: "30 dBm", B: "23 dBm", C: "27 dBm", D: "-3 dBm" },
    answer: "C",
    note: "500 mW → 10·log₁₀(500) ≈ 27 dBm."
  },
  {
    id: 149, chapter: 2, level: 3,
    question: "Theo công thức Friis, suy hao không gian tự do ở f = 900 MHz, d = 2 km xấp xỉ:",
    options: { A: "105,5 dB", B: "97,5 dB", C: "91,5 dB", D: "120,0 dB" },
    answer: "B",
    note: "32,44 + 20·log₁₀2 + 20·log₁₀900 ≈ 32,44 + 6,02 + 59,08 ≈ 97,5 dB."
  },
  {
    id: 150, chapter: 2, level: 3,
    question: "Một bộ mã có khoảng cách Hamming tối thiểu d_min = 7. Số lỗi bit tối đa mà bộ mã có thể phát hiện và sửa lần lượt là:",
    options: {
      A: "Phát hiện 6, sửa 3",
      B: "Phát hiện 7, sửa 3",
      C: "Phát hiện 6, sửa 6",
      D: "Phát hiện 3, sửa 6"
    },
    answer: "A",
    note: "Phát hiện d_min − 1 = 6; sửa ⌊(d_min − 1)/2⌋ = 3."
  },

  // Chương 3 (151 - 156)
  {
    id: 151, chapter: 3, level: 3,
    question: "Một trường học muốn sinh viên di chuyển giữa các tầng mà không bị mất kết nối. Cấu hình nào phù hợp?",
    options: {
      A: "Mỗi AP dùng một SSID khác nhau",
      B: "Chuyển toàn bộ sang chế độ ad-hoc IBSS",
      C: "Các AP dùng cùng SSID và được nối với nhau qua hệ thống phân phối để tạo ESS",
      D: "Tắt DS để tránh xung đột"
    },
    answer: "C",
    note: "Mục 3.1.2."
  },
  {
    id: 152, chapter: 3, level: 3,
    question: "Hai máy tính A và C nằm hai đầu một phòng lớn, không nghe được nhau nhưng cùng kết nối tới AP B và thường xuyên va chạm. Biện pháp trực tiếp là:",
    options: {
      A: "Tăng điều chế lên 256-QAM",
      B: "Kích hoạt thủ tục RTS/CTS",
      C: "Chuyển AP sang chế độ ad-hoc",
      D: "Giảm độ rộng kênh xuống 20 MHz"
    },
    answer: "B",
    note: "Mục 3.1.3."
  },
  {
    id: 153, chapter: 3, level: 3,
    question: "Với RTS threshold = 1000 byte, một khung dữ liệu 200 byte sẽ được truyền như thế nào?",
    options: {
      A: "Luôn gửi RTS trước",
      B: "Bị loại bỏ vì quá nhỏ",
      C: "Truyền trực tiếp DATA rồi chờ ACK, không dùng RTS/CTS",
      D: "Chuyển sang băng 5 GHz"
    },
    answer: "C",
    note: "Mục 3.1.3."
  },
  {
    id: 154, chapter: 3, level: 3,
    question: "Một nông trại cần kết nối hàng nghìn cảm biến chạy pin trong bán kính khoảng 1 km bằng họ Wi-Fi. Chuẩn phù hợp nhất là:",
    options: {
      A: "802.11ah (HaLow)",
      B: "802.11ad (WiGig)",
      C: "802.11ac (Wi-Fi 5)",
      D: "802.11b"
    },
    answer: "A",
    note: "Mục 3.4.1."
  },
  {
    id: 155, chapter: 3, level: 3,
    question: "Cần truyền video chất lượng rất cao giữa máy tính và màn hình trong cùng một phòng, không cần xuyên tường. Chuẩn Wi-Fi phù hợp nhất là:",
    options: {
      A: "802.11af (White-Fi)",
      B: "802.11ah (HaLow)",
      C: "802.11g",
      D: "WiGig (802.11ad/ay)"
    },
    answer: "D",
    note: "Mục 3.4.2."
  },
  {
    id: 156, chapter: 3, level: 3,
    question: "Sân vận động có hàng nghìn thiết bị kết nối đồng thời. Chuẩn và kỹ thuật nào giúp phục vụ nhiều trạm trong cùng một khung truyền?",
    options: {
      A: "802.11b với DSSS",
      B: "Wi-Fi 6 (802.11ax) với OFDMA và các đơn vị tài nguyên (RU)",
      C: "802.11n với kênh 40 MHz",
      D: "802.11a với 64-QAM"
    },
    answer: "B",
    note: "Mục 3.3.2."
  },

  // Chương 4 (157 - 164)
  {
    id: 157, chapter: 4, level: 3,
    question: "Nhà mạng có 420 kênh tần số và dùng hệ số tái sử dụng N = 4. Mỗi ô được cấp bao nhiêu kênh?",
    options: { A: "84 kênh", B: "60 kênh", C: "105 kênh", D: "140 kênh" },
    answer: "C",
    note: "420 / 4 = 105."
  },
  {
    id: 158, chapter: 4, level: 3,
    question: "Mạng có 21 ô, dùng N = 7 với 280 kênh tổng cộng (mỗi ô 40 kênh). Tổng số kênh có thể dùng đồng thời trên toàn mạng là:",
    options: { A: "840 kênh", B: "280 kênh", C: "588 kênh", D: "40 kênh" },
    answer: "A",
    note: "21 ô × 40 kênh = 840 nhờ tái sử dụng tần số."
  },
  {
    id: 159, chapter: 4, level: 3,
    question: "Khung TDMA của GSM dài 4,615 ms gồm 8 khe. Nếu một người dùng chiếm đúng một khe mỗi khung, khoảng thời gian giữa hai lần phát liên tiếp của người đó là:",
    options: { A: "4,615 ms", B: "0,577 ms", C: "8 ms", D: "1 ms" },
    answer: "A",
    note: "Mục 4.2.2. Mỗi khung một khe → chu kỳ bằng độ dài khung."
  },
  {
    id: 160, chapter: 4, level: 3,
    question: "Một khối tài nguyên LTE gồm 12 sóng mang con (180 kHz). Băng thông của 25 khối tài nguyên là:",
    options: { A: "2,25 MHz", B: "9 MHz", C: "18 MHz", D: "4,5 MHz" },
    answer: "D",
    note: "Mục 4.4.2. 25 × 180 kHz = 4500 kHz."
  },
  {
    id: 161, chapter: 4, level: 3,
    question: "Điều khiển công suất vòng kín của UMTS thực hiện 1500 lần/giây. Chu kỳ giữa hai lần điều chỉnh xấp xỉ:",
    options: { A: "1,5 ms", B: "6,7 ms", C: "0,67 ms", D: "15 ms" },
    answer: "C",
    note: "Mục 4.3.3. 1/1500 ≈ 0,667 ms."
  },
  {
    id: 162, chapter: 4, level: 3,
    question: "Trong cây OVSF, mã C(4,1) đang được cấp phát. Mã nào vẫn có thể cấp phát đồng thời mà không phá vỡ tính trực giao?",
    options: {
      A: "C(4,2) (nhánh anh em, không cùng nhánh cha–con)",
      B: "C(8,1) (mã con của C(4,1))",
      C: "C(2,1) (mã cha của C(4,1))",
      D: "C(1,1) (mã gốc)"
    },
    answer: "A",
    note: "Mục 4.3.2. Không cấp phát hai mã nằm trong cùng nhánh cha–con."
  },
  {
    id: 163, chapter: 4, level: 3,
    question: "Ghép đúng: (1) phẫu thuật từ xa, (2) phát video 4K tại sân vận động, (3) một triệu đồng hồ nước thông minh với các kịch bản 5G:",
    options: {
      A: "(1) eMBB; (2) URLLC; (3) mMTC",
      B: "(1) mMTC; (2) eMBB; (3) URLLC",
      C: "(1) URLLC; (2) eMBB; (3) mMTC",
      D: "(1) URLLC; (2) mMTC; (3) eMBB"
    },
    answer: "C",
    note: "Mục 4.5.1."
  },
  {
    id: 164, chapter: 4, level: 3,
    question: "Trong NOMA, hai người dùng: A gần trạm (kênh tốt), B ở xa (kênh kém). Phát biểu đúng là:",
    options: {
      A: "A được cấp công suất lớn hơn; máy thu của B dùng SIC",
      B: "Hai người dùng phát ở các tần số trực giao khác nhau",
      C: "Máy thu của A không cần xử lý gì thêm",
      D: "B được cấp công suất lớn hơn; máy thu của A dùng SIC giải mã và loại bỏ tín hiệu của B trước rồi mới giải mã tín hiệu của mình"
    },
    answer: "D",
    note: "Mục 4.5.2."
  },

  // Chương 5 (165 - 169)
  {
    id: 165, chapter: 5, level: 3,
    question: "Bluetooth Classic nhảy tần 1600 lần/giây. Thời gian lưu lại trên mỗi tần số xấp xỉ:",
    options: { A: "62,5 µs", B: "1,6 ms", C: "625 µs", D: "6,25 ms" },
    answer: "C",
    note: "Mục 5.2.2. 1/1600 s = 625 µs."
  },
  {
    id: 166, chapter: 5, level: 3,
    question: "Cảm biến đặt trong nhà máy, cách gateway LoRaWAN khoảng 300 m, cần gửi nhiều dữ liệu hơn và tiết kiệm pin. Nên ưu tiên:",
    options: {
      A: "SF12 để tối đa phạm vi",
      B: "Tắt điều chế chirp",
      C: "SF thấp (ví dụ SF7) để tăng tốc độ, giảm thời gian phát",
      D: "Chuyển sang Bluetooth Classic"
    },
    answer: "C",
    note: "Mục 5.3.1."
  },
  {
    id: 167, chapter: 5, level: 3,
    question: "Máy bơm cần nhận lệnh điều khiển gần như tức thời và có nguồn điện lưới. Lớp thiết bị LoRaWAN phù hợp là:",
    options: { A: "Lớp C", B: "Lớp A", C: "Lớp B", D: "Không lớp nào" },
    answer: "A",
    note: "Mục 5.3.2."
  },
  {
    id: 168, chapter: 5, level: 3,
    question: "Cụm WSN có 10 nút, mỗi nút gửi một bản tin 20 byte có nội dung trùng lặp. Nút chủ cụm gộp thành một bản tin 20 byte rồi gửi tới sink. So với chuyển tiếp nguyên 200 byte, lượng dữ liệu truyền ở chặng này giảm:",
    options: { A: "20 byte (10%)", B: "180 byte (90%)", C: "100 byte (50%)", D: "Không giảm" },
    answer: "B",
    note: "Mục 5.4.3."
  },
  {
    id: 169, chapter: 5, level: 3,
    question: "Piconet đã có 1 master và 7 slave hoạt động. Muốn kết nối thêm thiết bị thứ 8 cùng lúc, giải pháp đúng là:",
    options: {
      A: "Tăng số slave lên 8 trong cùng piconet",
      B: "Chuyển sang LoRaWAN lớp A",
      C: "Tắt trải phổ nhảy tần",
      D: "Thiết lập piconet thứ hai; thiết bị tham gia đồng thời nhiều piconet tạo thành scatternet"
    },
    answer: "D",
    note: "Mục 5.2.2."
  },

  // Chương 6 (170 - 175)
  {
    id: 170, chapter: 6, level: 3,
    question: "Số giá trị khác nhau của vector khởi tạo IV 24 bit trong WEP là:",
    options: { A: "65.536", B: "16.777.216", C: "1.048.576", D: "4.294.967.296" },
    answer: "B",
    note: "Mục 6.2. 2²⁴ = 16.777.216 nên IV dễ lặp trên mạng nhiều lưu lượng."
  },
  {
    id: 171, chapter: 6, level: 3,
    question: "Quán cà phê muốn tách lưu lượng của khách khỏi mạng quản lý nội bộ. Giải pháp phù hợp là:",
    options: {
      A: "Dùng chung một SSID, một VLAN",
      B: "Tắt mã hóa cho thuận tiện",
      C: "Đặt thiết bị quản lý cùng mạng khách",
      D: "Dùng VLAN để phân vùng mạng logic"
    },
    answer: "D",
    note: "Mục 6.4."
  },
  {
    id: 172, chapter: 6, level: 3,
    question: "Doanh nghiệp muốn xác thực từng nhân viên bằng tài khoản riêng khi vào Wi-Fi. Giải pháp là:",
    options: {
      A: "WPA2-Personal dùng chung mật khẩu",
      B: "WEP 64 bit",
      C: "Ẩn SSID",
      D: "WPA2/WPA3-Enterprise dùng 802.1X, EAP và máy chủ RADIUS"
    },
    answer: "D",
    note: "Mục 6.4."
  },
  {
    id: 173, chapter: 6, level: 3,
    question: "Khi xác thực GSM, SIM nhận số ngẫu nhiên RAND và gửi lại cho mạng giá trị nào để mạng so sánh?",
    options: { A: "Kc", B: "Ki", C: "SRES", D: "IMSI" },
    answer: "C",
    note: "Mục 6.3. SRES = A3(Ki, RAND); Kc = A8(Ki, RAND)."
  },
  {
    id: 174, chapter: 6, level: 3,
    question: "Quản trị viên thấy thiết bị liên tục bị ngắt kết nối và bắt được nhiều khung hủy xác thực lạ. Biện pháp kỹ thuật phù hợp là:",
    options: {
      A: "Chuyển sang WEP",
      B: "Tắt mã hóa",
      C: "Tăng công suất phát AP",
      D: "Bật bảo vệ khung quản lý (PMF), ưu tiên WPA3"
    },
    answer: "D",
    note: "Mục 6.1 và 6.2."
  },
  {
    id: 175, chapter: 6, level: 3,
    question: "Mạng gia đình dùng WPA2-Personal với mật khẩu ngắn, đơn giản. Rủi ro lớn nhất khi kẻ tấn công bắt được bản tin bắt tay là:",
    options: {
      A: "Bị dò mật khẩu ngoại tuyến; nên dùng mật khẩu mạnh hoặc nâng cấp WPA3-SAE",
      B: "Mất toàn bộ phổ tần",
      C: "Bị tấn công vật lý",
      D: "Không có rủi ro vì dùng AES"
    },
    answer: "A",
    note: "Mục 6.2."
  },

  // Chương 7 (176 - 180)
  {
    id: 176, chapter: 7, level: 3,
    question: "Mục tiêu cách radar xung 15 m. Thời gian trễ khứ hồi (c = 3×10⁸ m/s) là:",
    options: { A: "50 ns", B: "10 ns", C: "1 µs", D: "100 ns" },
    answer: "D",
    note: "t = 2d/c = 30/(3×10⁸) = 100 ns."
  },
  {
    id: 177, chapter: 7, level: 3,
    question: "Hai thiết bị gửi tham số mô hình: w₁ = 2 (100 mẫu), w₂ = 5 (300 mẫu). Máy chủ tổng hợp trung bình có trọng số theo số mẫu. Kết quả là:",
    options: { A: "3,5", B: "4,25", C: "4,0", D: "2,75" },
    answer: "B",
    note: "Mục 7.1.2: (2×100 + 5×300)/400 = 4,25."
  },
  {
    id: 178, chapter: 7, level: 3,
    question: "Tín hiệu đi từ trạm mặt đất lên vệ tinh GEO (36.000 km) rồi xuống trạm khác, bỏ qua xử lý. Thời gian lan truyền xấp xỉ:",
    options: { A: "240 ms", B: "24 ms", C: "2,4 ms", D: "120 µs" },
    answer: "A",
    note: "Mục 7.3.1. 72.000 km / 3×10⁵ km/s = 0,24 s."
  },
  {
    id: 179, chapter: 7, level: 3,
    question: "Thiết bị ngay dưới HAPS ở độ cao 20 km. Thời gian lan truyền một chiều xấp xỉ:",
    options: { A: "6,67 ms", B: "66,7 µs", C: "667 µs", D: "66,7 ms" },
    answer: "B",
    note: "Mục 7.3.1. 20.000 m / 3×10⁸ m/s ≈ 66,7 µs."
  },
  {
    id: 180, chapter: 7, level: 3,
    question: "Muốn phát hiện nhịp thở của người đang ngủ bằng tín hiệu Wi-Fi, nên dùng thông tin nào?",
    options: { A: "RSS", B: "CSI", C: "Địa chỉ MAC", D: "Độ rộng kênh" },
    answer: "B",
    note: "Mục 7.2.1."
  },

  // PHẦN IV. MỨC 4 – VẬN DỤNG CAO (Câu 181 – 200)
  // Chương 1 (181 - 182)
  {
    id: 181, chapter: 1, level: 4,
    question: "Một thành phố triển khai 50.000 cảm biến môi trường chạy pin, mỗi thiết bị chỉ gửi gói dữ liệu nhỏ, độ trễ không quan trọng. Phân tích nào là đúng nhất?",
    options: {
      A: "Thuộc kịch bản URLLC; thách thức chính là độ trễ cực thấp",
      B: "Thuộc kịch bản eMBB; thách thức chính là tốc độ đỉnh Gbit/s",
      C: "Không thuộc kịch bản 5G nào vì cảm biến không dùng sóng vô tuyến",
      D: "Thuộc kịch bản mMTC/massive IoT; thách thức chính là khả năng mở rộng, tiêu thụ năng lượng thấp và chi phí thấp"
    },
    answer: "D",
    note: "Mục 1.1.2 và 1.3. Massive IoT đặt ra yêu cầu mở rộng, năng lượng thấp, chi phí thấp."
  },
  {
    id: 182, chapter: 1, level: 4,
    question: "Nhận định nào phản ánh đúng nhất mối quan hệ giữa nhu cầu kết nối tăng nhanh và tài nguyên phổ tần?",
    options: {
      A: "Phổ tần là vô hạn nên chỉ cần tăng số trạm gốc là giải quyết được mọi thách thức",
      B: "Phổ tần hữu hạn ngày càng khan hiếm nên cần kỹ thuật dùng phổ hiệu quả hơn hoặc khai thác băng tần mới, kèm theo đánh đổi về phạm vi phủ sóng ở băng tần cao",
      C: "Băng tần càng cao thì vừa phủ rộng hơn vừa xuyên vật cản tốt hơn",
      D: "Nhu cầu kết nối tăng không ảnh hưởng đến việc quy hoạch phổ tần"
    },
    answer: "B",
    note: "Mục 1.3 liên hệ mục 2.2 và 3.4.2: băng tần cao cho tốc độ lớn nhưng phủ ngắn, xuyên kém."
  },

  // Chương 2 (183 - 185)
  {
    id: 183, chapter: 2, level: 4,
    question: "Trạm gốc cao 40 m, f = 900 MHz, d = 5 km, đô thị, giả thiết a(h_m) = 0. Suy hao theo mô hình Hata và nhận xét so với không gian tự do (≈ 105,5 dB) là:",
    options: {
      A: "Khoảng 105,5 dB, bằng không gian tự do",
      B: "Khoảng 98,2 dB, nhỏ hơn không gian tự do",
      C: "Khoảng 148,7 dB, lớn hơn không gian tự do khoảng 43 dB do tính đến ảnh hưởng của môi trường đô thị",
      D: "Khoảng 148,7 dB, nhỏ hơn không gian tự do khoảng 43 dB"
    },
    answer: "C",
    note: "Mục 2.3.1: 69,55 + 26,16·log900 − 13,82·log40 + [44,9 − 6,55·log40]·log5 ≈ 148,7 dB."
  },
  {
    id: 184, chapter: 2, level: 4,
    question: "Đường truyền có P_t = 40 dBm, G_t = 15 dBi, G_r = 0 dBi, suy hao đường truyền 120 dB, dự trữ shadowing 10 dB. Độ nhạy máy thu là −90 dBm. Kết luận đúng là:",
    options: {
      A: "Công suất thu −65 dBm, vượt độ nhạy 25 dB nên tuyến đạt yêu cầu",
      B: "Công suất thu −95 dBm, thấp hơn độ nhạy 5 dB nên tuyến không đạt",
      C: "Công suất thu −75 dBm, vượt độ nhạy 15 dB nên tuyến đạt yêu cầu",
      D: "Công suất thu −75 dBm, thấp hơn độ nhạy 15 dB nên tuyến không đạt"
    },
    answer: "C",
    note: "Mục 2.4: P_r = 40 + 15 + 0 − 120 − 10 = −75 dBm; −75 − (−90) = 15 dB."
  },
  {
    id: 185, chapter: 2, level: 4,
    question: "Hệ thống đơn sóng mang 4 Msym/s truyền trên kênh có độ trải trễ 2 µs. Nhận định nào đúng nhất?",
    options: {
      A: "Chu kỳ ký hiệu 0,25 µs lớn hơn độ trải trễ nên không có ISI",
      B: "Chu kỳ ký hiệu 0,25 µs ≪ 2 µs nên ISI nghiêm trọng; OFDM 1024 sóng mang con kéo chu kỳ ký hiệu lên khoảng 256 µs ≫ 2 µs nên khắc phục được",
      C: "OFDM làm tăng tốc độ ký hiệu nên ISI giảm",
      D: "ISI chỉ phụ thuộc vào công suất phát, không phụ thuộc chu kỳ ký hiệu"
    },
    answer: "B",
    note: "Mục 2.2.3 và 2.5: OFDM chia luồng tốc độ cao thành nhiều luồng con tốc độ thấp."
  },

  // Chương 3 (186 - 188)
  {
    id: 186, chapter: 3, level: 4,
    question: "Văn phòng dùng băng 2,4 GHz bị nhiễu bởi lò vi sóng và Bluetooth. Phương án chuyển sang 5 GHz nên được đánh giá như thế nào?",
    options: {
      A: "Giải quyết mọi vấn đề và còn tăng phạm vi phủ sóng",
      B: "Giảm can nhiễu, có nhiều kênh không chồng lấn hơn, nhưng phạm vi phủ ngắn và xuyên tường kém nên có thể phải bổ sung AP",
      C: "Chỉ làm tăng can nhiễu vì 5 GHz hẹp hơn 2,4 GHz",
      D: "Không có tác động gì vì hai băng tần giống nhau"
    },
    answer: "B",
    note: "Mục 3.1.2."
  },
  {
    id: 187, chapter: 3, level: 4,
    question: "Mạng có nhiều nút ẩn, hai loại khung: 100 byte và 1500 byte. Cấu hình RTS threshold nào hợp lý nhất?",
    options: {
      A: "Đặt ngưỡng giữa hai kích thước để khung 1500 byte dùng RTS/CTS còn khung 100 byte truyền trực tiếp",
      B: "Tắt RTS/CTS với mọi khung",
      C: "Bật RTS/CTS cho mọi khung kể cả khung rất nhỏ",
      D: "Đặt ngưỡng lớn hơn 1500 byte để không khung nào dùng RTS/CTS"
    },
    answer: "A",
    note: "Mục 3.1.3. Va chạm khung lớn tốn kém hơn nhiều so với overhead RTS/CTS."
  },
  {
    id: 188, chapter: 3, level: 4,
    question: "Tòa nhà thông minh có: (1) camera 4K mật độ cao trong phòng, (2) cảm biến chạy pin cách 800 m ngoài sân, (3) truyền hình ảnh cự ly ngắn ở 60 GHz. Ghép nối đúng nhất là:",
    options: {
      A: "(1) Wi-Fi 6/7; (2) HaLow 802.11ah; (3) WiGig",
      B: "(1) HaLow; (2) WiGig; (3) Wi-Fi 6/7",
      C: "(1) WiGig; (2) Wi-Fi 6/7; (3) HaLow",
      D: "(1) White-Fi; (2) WiGig; (3) 802.11b"
    },
    answer: "A",
    note: "Mục 3.3 và 3.4: băng tần càng thấp càng phủ xa nhưng băng thông hẹp; băng tần càng cao càng nhanh nhưng phủ ngắn."
  },

  // Chương 4 (189 - 192)
  {
    id: 189, chapter: 4, level: 4,
    question: "Nhà mạng chuyển hệ số tái sử dụng từ N = 7 sang N = 4 với 280 kênh. Đánh giá nào đúng nhất?",
    options: {
      A: "Mỗi ô giảm từ 70 xuống 40 kênh và can nhiễu giảm",
      B: "Mỗi ô tăng từ 40 lên 70 kênh và can nhiễu giảm",
      C: "Mỗi ô giữ nguyên 40 kênh, chỉ khoảng cách tái sử dụng thay đổi",
      D: "Mỗi ô tăng từ 40 lên 70 kênh (tăng 75%) nhưng can nhiễu đồng kênh tăng, cần cân nhắc chất lượng dịch vụ"
    },
    answer: "D",
    note: "Mục 4.1.1."
  },
  {
    id: 190, chapter: 4, level: 4,
    question: "Thuê bao GSM đang rảnh di chuyển sang vùng định vị thuộc MSC/VLR khác rồi nhận cuộc gọi đến. Trình tự đúng là:",
    options: {
      A: "Cập nhật vị trí tại VLR mới, đồng bộ vị trí với HLR; khi có cuộc gọi, mạng truy vấn HLR xác định MSC/VLR hiện tại rồi tìm gọi",
      B: "Mạng tìm gọi ngay ở vùng cũ; không cần cập nhật vị trí",
      C: "Chỉ VLR cũ cập nhật, HLR không bao giờ được thông báo",
      D: "Thiết bị tự chuyển sang 3G rồi mới cập nhật vị trí"
    },
    answer: "A",
    note: "Mục 4.2.2."
  },
  {
    id: 191, chapter: 4, level: 4,
    question: "Hai thiết bị cách trạm CDMA lần lượt 100 m và 2 km cùng phát công suất như nhau trên cùng tần số. Hiện tượng và giải pháp đúng là:",
    options: {
      A: "Hiện tượng Doppler; dùng bậc điều chế cao hơn",
      B: "Hiện tượng gần – xa; tăng công suất thiết bị ở gần",
      C: "Hiện tượng gần – xa; dùng điều khiển công suất vòng kín nhanh để cân bằng công suất thu tại trạm",
      D: "Hiện tượng nhiễu liên ký hiệu; dùng thêm mã Hamming"
    },
    answer: "C",
    note: "Mục 4.3.3."
  },
  {
    id: 192, chapter: 4, level: 4,
    question: "Nhà máy thông minh cần điều khiển robot với độ trễ cực thấp, độ tin cậy cực cao, xử lý dữ liệu ngay tại nhà máy và dành riêng tài nguyên cho ứng dụng này. Tổ hợp phù hợp nhất là:",
    options: {
      A: "eMBB + vệ tinh GEO + FDMA",
      B: "URLLC + MEC + network slicing",
      C: "mMTC + LoRaWAN lớp A + SF12",
      D: "WPAN + Bluetooth Classic + piconet"
    },
    answer: "B",
    note: "Mục 4.5."
  },

  // Chương 5 (193 - 195)
  {
    id: 193, chapter: 5, level: 4,
    question: "Giám sát nông nghiệp: cảm biến cách gateway khoảng 15 km, chạy pin nhiều năm, gửi vài chục byte mỗi giờ, không cần nhận lệnh tức thời. Phương án phù hợp nhất là:",
    options: {
      A: "Bluetooth Classic",
      B: "Wi-Fi 802.11ac",
      C: "WiGig 802.11ad",
      D: "LoRaWAN lớp A với SF cao"
    },
    answer: "D",
    note: "Mục 5.3: LoRa phủ xa, năng lượng thấp; lớp A tiết kiệm năng lượng nhất."
  },
  {
    id: 194, chapter: 5, level: 4,
    question: "Để kéo dài tuổi thọ WSN, phương án nào hiệu quả nhất?",
    options: {
      A: "Cố định một nút chủ cụm và không tổng hợp dữ liệu",
      B: "Luân phiên nút chủ cụm kết hợp tổng hợp dữ liệu tại nút chủ cụm",
      C: "Tăng công suất phát của mọi nút",
      D: "Để mọi nút gửi dữ liệu trực tiếp về sink ở xa"
    },
    answer: "B",
    note: "Mục 5.4.3."
  },
  {
    id: 195, chapter: 5, level: 4,
    question: "Hàng nghìn thiết bị LoRa đều đặt SF12 để chắc chắn phủ sóng, dù nhiều thiết bị ở rất gần gateway. Đánh giá đúng là:",
    options: {
      A: "Tối ưu vì SF12 luôn tiết kiệm pin nhất",
      B: "Tối ưu vì SF12 cho tốc độ cao nhất",
      C: "Không ảnh hưởng gì vì SF không liên quan thời gian phát",
      D: "Không tối ưu: thời gian phát dài, tốc độ thấp, tốn pin và dễ chiếm kênh; thiết bị gần nên dùng SF thấp hơn"
    },
    answer: "D",
    note: "Mục 5.3.1."
  },

  // Chương 6 (196 - 198)
  {
    id: 196, chapter: 6, level: 4,
    question: "Trường học cần Wi-Fi cho giáo viên và cho khách. Thiết kế nào hợp lý nhất theo phòng thủ theo chiều sâu?",
    options: {
      A: "Một SSID chung WPA2-Personal cho tất cả",
      B: "SSID giáo viên và khách cùng VLAN, không giám sát",
      C: "SSID giáo viên dùng WPA3-Enterprise (802.1X/RADIUS); SSID khách tách VLAN; bật PMF và giám sát bằng WIDS",
      D: "Ẩn SSID là đủ, không cần mã hóa"
    },
    answer: "C",
    note: "Mục 6.2 và 6.4."
  },
  {
    id: 197, chapter: 6, level: 4,
    question: "Chuỗi tấn công WPA2-Personal gồm: hủy xác thực ép thiết bị kết nối lại → bắt bản tin bắt tay → dò từ điển ngoại tuyến. Biện pháp cắt được nhiều khâu nhất là:",
    options: {
      A: "Nâng cấp WPA3 (SAE chống dò ngoại tuyến, PMF chống hủy xác thực giả)",
      B: "Ẩn SSID",
      C: "Giảm công suất phát",
      D: "Đổi sang băng 2,4 GHz"
    },
    answer: "A",
    note: "Mục 6.2."
  },
  {
    id: 198, chapter: 6, level: 4,
    question: "Đánh giá nào đúng nhất về tiến hóa bảo mật định danh qua các thế hệ?",
    options: {
      A: "GSM xác thực hai chiều; 5G gửi IMSI thô",
      B: "UMTS xác thực một chiều; GSM hai chiều",
      C: "GSM xác thực một chiều nên có trạm gốc giả; UMTS thêm AKA hai chiều nhưng IMSI vẫn có thể lộ ở một số tình huống; 5G ẩn danh bằng SUCI",
      D: "Mọi thế hệ đều bảo vệ IMSI tuyệt đối"
    },
    answer: "C",
    note: "Mục 6.3."
  },

  // Chương 7 (199 - 200)
  {
    id: 199, chapter: 7, level: 4,
    question: "Ba bệnh viện không được chia sẻ dữ liệu bệnh nhân nhưng muốn xây mô hình AI chung; một bệnh viện có rất ít dữ liệu. Giải pháp hợp lý nhất là:",
    options: {
      A: "Gộp toàn bộ dữ liệu thô về một máy chủ",
      B: "Mỗi bệnh viện huấn luyện riêng, không hợp tác",
      C: "Dùng radar xung để thay mô hình",
      D: "Học liên kết để huấn luyện chung, kết hợp học chuyển giao cho cơ sở ít dữ liệu"
    },
    answer: "D",
    note: "Mục 7.1.2."
  },
  {
    id: 200, chapter: 7, level: 4,
    question: "Cần phủ sóng tạm thời cho vùng rộng sau thiên tai trong nhiều ngày, triển khai nhanh, không muốn độ trễ lớn như GEO. Phương án phù hợp nhất là:",
    options: {
      A: "HAPS ở tầng bình lưu",
      B: "UAV chạy pin chỉ bay vài chục phút",
      C: "Vệ tinh GEO",
      D: "Trạm femtocell trong nhà"
    },
    answer: "A",
    note: "Mục 7.3."
  }
];

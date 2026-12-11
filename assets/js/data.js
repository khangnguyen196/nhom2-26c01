/*
 * ============================================================
 *  DỮ LIỆU WEBSITE NHÓM 2
 *  Mọi nội dung trên website đều lấy từ file này.
 *  Muốn cập nhật nội dung: chỉ cần sửa file này rồi lưu lại.
 *  - Chữ để trong dấu nháy "..."; nhớ giữ dấu phẩy giữa các mục.
 *  - Để trống ("" hoặc []) thì website ẩn mục đó.
 *  - KHÔNG đăng số điện thoại cá nhân.
 * ============================================================
 */
window.SITE = {
  /* ---------- Thông tin chung (Trang chủ) ---------- */
  group: {
    name: "Nhóm 2",
    className: "26C01",
    subject: "Kỹ năng mềm",
    lecturer: "Đặng Hoài Thương",
    assistant: "Lê Nguyễn Tường Nhi", // Trợ giảng (để "" thì không hiện)
    semester: "HK1 2026–2027",
    school: "Trường Đại học Khoa học Tự nhiên – ĐHQG-HCM",
    faculty: "Khoa Công nghệ Thông tin",
    intro:
      "Nhóm 2 gồm 5 thành viên lớp 26C01, cùng thực hiện đồ án cuối kỳ môn Kỹ năng mềm. " +
      "Website này giới thiệu nhóm và lưu lại toàn bộ quá trình làm đồ án: từ hợp đồng nhóm, " +
      "các buổi họp, ý tưởng đề án cho đến sản phẩm cuối cùng.",
    logo: "assets/img/logo-icon.png",
    logoFull: "assets/img/logo.png" // logo đầy đủ cho Trang chủ
  },

  /* ---------- Thành viên ----------
   * id: dùng trong đường dẫn (thanh-vien-chi-tiet.html?id=...), không dấu, không khoảng trắng.
   * photo: ảnh chân dung vuông (1:1), các ảnh nên cùng kích thước.
   * email/showEmail: chỉ hiện email khi thành viên đồng ý (showEmail: true).
   */
  members: [
    {
      id: "khang",
      name: "Nguyễn Đoàn Ngọc Khang",
      mssv: "26127201",
      role: "Nhóm trưởng; ý tưởng, kế hoạch, website, cuốn báo cáo",
      tasks: [
        "Chốt đề tài DryRoute (20/10–02/11)",
        "Lên ý tưởng và kế hoạch (03/11–08/11)",
        "Website nhóm (24/10–29/11)",
        "Cuốn báo cáo cuối kỳ cùng An (25/11–30/11)",
        "Nộp bài (03/12)"
      ],
      photo: "assets/img/members/khang.jpg",
      contributions: ["Website nhóm"],
      email: "",
      showEmail: false
    },
    {
      id: "thanh",
      name: "Trương Chí Thành",
      mssv: "26127428",
      role: "Kịch bản, quay và dựng video",
      tasks: ["Chốt kịch bản video (09/11–12/11)", "Quay và dựng video (13/11–24/11)", "Thuyết minh video"],
      photo: "assets/img/members/thanh.jpg",
      contributions: ["Video giới thiệu dài 4 phút 37 giây"],
      email: "",
      showEmail: false
    },
    {
      id: "niem",
      name: "Nguyễn Phạm Hoài Niệm",
      mssv: "26127345",
      role: "Thư ký; prototype ứng dụng, slide",
      tasks: [
        "Prototype ứng dụng trên Figma (8 màn hình)",
        "Quay và dựng video cùng Thành, Băng (13/11–24/11)",
        "Slide thuyết trình (25/11–29/11)",
        "Tổng hợp tiến độ hằng tuần",
        "Đóng vai chính trong video"
      ],
      photo: "assets/img/members/niem.jpg",
      contributions: ["Prototype ứng dụng 8 màn hình trên Figma"],
      email: "",
      showEmail: false
    },
    {
      id: "an",
      name: "Nguyễn Lê Duy An",
      mssv: "26127005",
      role: "Poster, cuốn báo cáo",
      tasks: ["Poster (18/11–24/11)", "Cuốn báo cáo cuối kỳ cùng Khang (25/11–30/11)"],
      photo: "assets/img/members/an.jpg",
      contributions: [],
      email: "",
      showEmail: false
    },
    {
      id: "bang",
      name: "Đỗ Cao Khánh Băng",
      mssv: "26127034",
      role: "Bot AI và dây đeo, báo cáo tiến độ",
      tasks: ["Bot AI ở nhà và dây đeo (09/11–19/11)", "Báo cáo tiến độ hằng tuần (17/10–03/12)", "Đóng vai chính trong video"],
      photo: "assets/img/members/bang.jpg",
      contributions: ["Thiết kế Bot DryRoute Home và vòng đeo DryRoute"],
      email: "",
      showEmail: false
    }
  ],

  /* ---------- Hoạt động ----------
   * Thêm bài mới bằng cách chép một khối { ... } và sửa nội dung.
   * Website tự sắp xếp bài mới nhất lên trên theo "date" (năm-tháng-ngày).
   * type: "Họp nhóm" | "Thực hành trên lớp" | "Khảo sát" | "Quay video" | ...
   */
  activities: [
    {
      date: "2026-10-17",
      week: "",
      type: "Họp nhóm",
      title: "Lập nhóm, chọn nhóm trưởng và thư ký",
      summary: "Nhóm thành lập với 5 thành viên, ký hợp đồng nhóm ngày 17/10/2026 tại TP. Hồ Chí Minh.",
      results: ["Nhóm trưởng: Nguyễn Đoàn Ngọc Khang", "Thư ký: Nguyễn Phạm Hoài Niệm"],
      photos: []
    },
    {
      date: "2026-10-30",
      week: "",
      type: "Họp nhóm",
      title: "Họp nhóm 30/10: chốt đề tài DryRoute",
      summary: "19h00–20h30 qua Google Meet.",
      results: ["Thống nhất đề tài DryRoute và các chức năng chính", "Chọn hướng làm prototype phần cứng", "Phân công việc ban đầu"],
      photos: []
    },
    {
      date: "2026-11-09",
      week: "",
      type: "Họp nhóm",
      title: "Họp nhóm 09/11: chốt bot và dây đeo",
      summary: "19h30–20h45 qua Google Meet.",
      results: ["Đánh giá các việc đã giao ngày 30/10", "Chốt thiết kế bot ở nhà và dây đeo", "Thảo luận kịch bản video"],
      photos: []
    },
    {
      date: "2026-11-13",
      week: "",
      type: "Quay video",
      title: "Quay video giới thiệu DryRoute",
      summary: "Quay tại trường, cổng trường và trạm xe buýt từ 13/11 đến 24/11; video dài 4 phút 37 giây kể một ngày mưa của hai sinh viên; không quay cảnh nào khi đang chạy xe. Diễn viên: Đỗ Cao Khánh Băng và Nguyễn Phạm Hoài Niệm; quay và dựng: Trương Chí Thành.",
      results: [],
      photos: ["assets/img/de-an/video-anh-chup.jpg"]
    },
    {
      date: "2026-11-30",
      week: "",
      type: "Họp nhóm",
      title: "Họp nhóm 30/11: duyệt sản phẩm, tập dượt thuyết trình",
      summary: "19h30–21h00 qua Google Meet.",
      results: ["Đánh giá các việc đã giao ngày 12/11", "Duyệt lần cuối các sản phẩm", "Tập dượt thuyết trình", "Chốt việc trước hạn nộp 03/12"],
      photos: []
    },
    {
      date: "",
      week: "",
      type: "Hoạt động trải nghiệm",
      title: "Trò chơi thả trứng",
      summary: "",
      results: [],
      photos: ["assets/img/hoat-dong/tha-trung-1.jpg", "assets/img/hoat-dong/tha-trung-2.jpg"]
    },
    {
      date: "",
      week: "",
      type: "Hoạt động trải nghiệm",
      title: "Thử thách xây cầu bằng giấy báo",
      summary: "",
      results: [],
      photos: ["assets/img/hoat-dong/xay-cau-1.jpg", "assets/img/hoat-dong/xay-cau-2.jpg"]
    }
    // Khối mẫu: chép (bỏ dấu //), đặt dấu phẩy sau bài trước rồi sửa nội dung.
    // week: để "" nếu không ghi số tuần (website chỉ hiện loại + ngày).
    // photos: để [] nếu không có ảnh (website không hiện khung ảnh).
    // {
    //   date: "2026-10-18",            // ngày họp thật, dạng năm-tháng-ngày
    //   week: 1,
    //   type: "Họp nhóm",
    //   title: "Tiêu đề buổi họp",
    //   summary: "Tóm tắt nội dung chính từ biên bản họp.",
    //   results: ["Kết quả 1", "Kết quả 2"],
    //   photos: ["assets/img/activities/tuan1-1.jpg", "assets/img/activities/tuan1-2.jpg"]
    // }
  ],

  /* ---------- Nội quy nhóm ---------- */
  /* Nội dung lấy từ Hợp đồng thành lập nhóm (Nhom2_BB THANH LAP NHOM.pdf). */
  rules: {
    goal: "Qua môn", // Mục tiêu nhóm
    principles: [
      { title: "Tham gia đầy đủ", text: "Tham gia đầy đủ các buổi họp nhóm. Nếu vắng phải báo trước ít nhất 12 giờ và có lý do chính đáng." },
      { title: "Đúng giờ", text: "Có mặt đúng giờ; trễ quá 10 phút tính là đi trễ." },
      { title: "Đúng hạn, đúng yêu cầu", text: "Hoàn thành phần việc được giao đúng hạn và đúng yêu cầu đã thống nhất." },
      { title: "Tôn trọng", text: "Tôn trọng ý kiến của mọi người; góp ý trên tinh thần xây dựng, không công kích cá nhân." },
      { title: "Biểu quyết đa số", text: "Quyết định chung theo biểu quyết đa số; nếu số phiếu ngang nhau, nhóm trưởng quyết định." },
      { title: "Giải quyết mâu thuẫn", text: "Mâu thuẫn được giải quyết trực tiếp trong buổi họp; không giải quyết được thì nhờ giảng viên hỗ trợ." },
      { title: "Chủ động báo khó khăn", text: "Chủ động báo khi gặp khó khăn để nhóm kịp hỗ trợ, không để đến sát hạn chót." },
      { title: "Trung thực", text: "Trung thực trong học tập: không sao chép, đạo văn; ghi rõ nguồn tài liệu tham khảo." }
    ],
    communicationIntro: "Nhóm họp định kỳ mỗi tuần một buổi và trao đổi hằng ngày qua nhóm chat chung.",
    communication: [
      { label: "Kênh trao đổi chính", value: "Nhóm Zalo / Messenger: Nhóm 2" },
      { label: "Họp trực tuyến", value: "Google Meet / Zoom" },
      { label: "Lưu trữ tài liệu", value: "Thư mục Google Drive chung của nhóm" },
      { label: "Phân công và theo dõi tiến độ", value: "Google Sheets" },
      { label: "Lịch họp định kỳ", value: "Cuối tuần, mỗi tuần 1 buổi" },
      { label: "Thời gian phản hồi tin nhắn", value: "Trong vòng 12 giờ; việc gấp trong vòng 2 giờ" },
      { label: "Báo cáo tiến độ", value: "Mỗi thành viên cập nhật trước mỗi buổi họp" },
      { label: "Biên bản họp", value: "Thư ký ghi và gửi lên nhóm chat sau mỗi buổi họp" }
    ],
    rewardNote: "Điểm thưởng và điểm phạt được cộng hoặc trừ vào điểm đánh giá thành viên cuối môn (thang 10). Thư ký ghi nhận mỗi lần thưởng, phạt vào biên bản họp.",
    rewards: [
      { item: "Hoàn thành nhiệm vụ trước hạn, chất lượng tốt", value: "+0,5 điểm" },
      { item: "Đóng góp ý tưởng được nhóm chọn sử dụng", value: "+0,5 điểm" },
      { item: "Chủ động hỗ trợ thành viên khác hoàn thành việc", value: "+0,5 điểm" },
      { item: "Tham dự đầy đủ và đúng giờ tất cả buổi họp", value: "+1 điểm" }
    ],
    penalties: [
      { item: "Đi họp trễ quá 10 phút", value: "Lần 1 nhắc nhở; từ lần 2 trừ 0,5 điểm" },
      { item: "Vắng họp không báo trước", value: "Trừ 1 điểm" },
      { item: "Nộp phần việc trễ hạn", value: "Trừ 1 điểm mỗi lần" },
      { item: "Không hoàn thành phần việc được giao", value: "Trừ 2 điểm; nhóm phân công lại" },
      { item: "Vi phạm từ 3 lần trở lên", value: "Báo giảng viên, xem xét loại tên khỏi bài nhóm" }
    ],
    criteriaNote: "Mỗi thành viên được chấm trên thang 10 theo 5 tiêu chí dưới đây, sau đó cộng hoặc trừ điểm thưởng phạt. Cả nhóm cùng chấm chéo và lấy điểm trung bình.",
    criteria: [
      { name: "Hoàn thành nhiệm vụ", desc: "Nộp đúng hạn, đúng yêu cầu được giao", weight: "30%" },
      { name: "Chất lượng đóng góp", desc: "Nội dung chính xác, ý tưởng có giá trị", weight: "25%" },
      { name: "Mức độ tham gia", desc: "Dự họp đầy đủ, đúng giờ", weight: "20%" },
      { name: "Tinh thần hợp tác", desc: "Hỗ trợ, tôn trọng, giao tiếp tốt", weight: "15%" },
      { name: "Tính chủ động", desc: "Tự đề xuất ý tưởng, nhận việc", weight: "10%" }
    ],
    commitment: "Các thành viên đã đọc, thống nhất và cam kết thực hiện đúng các điều khoản trên từ ngày ký đến khi kết thúc môn học. Mọi thay đổi phải được đa số thành viên đồng ý và ghi vào biên bản họp.",
    // Bản hợp đồng có chữ ký ĐÃ CHE số điện thoại và email (tạo từ file gốc, file gốc KHÔNG đưa lên).
    contract: "assets/docs/hop-dong-nhom.pdf",
    contractImages: [
      "assets/docs/hop-dong-nhom-1.jpg",
      "assets/docs/hop-dong-nhom-2.jpg",
      "assets/docs/hop-dong-nhom-3.jpg",
      "assets/docs/hop-dong-nhom-4.jpg"
    ]
  },

  /* ---------- Đề án ---------- */
  project: {
    title: "DryRoute – Chọn cách đi hợp lý nhất khi trời ngập", // Tên đề tài
    // Vấn đề cần giải quyết
    problem:
      "Nửa đầu năm 2026, TP.HCM có 34 tuyến đường bị ngập (26 do mưa, 8 do triều cường). " +
      "Mưa lớn hay đổ vào chiều tối, trùng giờ tan học, tan làm và đỉnh triều. " +
      "Thông tin nằm rời rạc: điểm ngập một nơi, giờ tàu xe buýt nơi khác, dẫn đường nơi thứ ba. " +
      "Đang lái xe máy thì luật không cho dùng điện thoại và thiết bị âm thanh (Luật Trật tự, an toàn giao thông đường bộ 2024), " +
      "nên biết tin ngập lúc đang chạy là đã muộn.",
    // Ý tưởng sản phẩm
    idea:
      "DryRoute giúp người đi xe máy ở TP.HCM biết trước đoạn ngập trên lộ trình quen và chọn cách đi hợp lý nhất: " +
      "giữ đường quen, đi đường tránh, chờ, đổi giờ, gửi xe ở ga đi metro hoặc đi xe buýt. " +
      "Gồm 3 phần dùng chung một bảng quy tắc: " +
      "Ứng dụng DryRoute (nhớ chuyến đi quen, cảnh báo trước giờ đi, so sánh thời gian về nhà từng cách đi, gợi ý gửi xe ở ga, hướng dẫn từng chặng); " +
      "Bot DryRoute Home (thiết bị treo tường cạnh cửa, nhấn nút cam và hỏi bằng giọng nói trước khi ra khỏi nhà); " +
      "Vòng đeo DryRoute (đang lái chỉ rung và đổi màu đèn, dừng xe mới nhấn nút để hỏi). " +
      "Dữ liệu lấy từ nguồn sẵn có của thành phố: hệ thống cảnh báo ngập FEDS, trạm đo, camera giao thông, lịch triều, MultiGo; " +
      "một điểm ngập chỉ \"đã xác thực\" khi ít nhất hai nguồn trùng nhau. " +
      "AI chỉ diễn đạt thành lời, bảng quy tắc mới quyết định. " +
      "Nhóm đề xuất DryRoute là một tính năng trên nền tảng thành phố thông minh do thành phố quản lý.",
    // Một câu giới thiệu đề tài cho Trang chủ (câu đầu của idea)
    short:
      "DryRoute giúp người đi xe máy ở TP.HCM biết trước đoạn ngập trên lộ trình quen và chọn cách đi hợp lý nhất: " +
      "giữ đường quen, đi đường tránh, chờ, đổi giờ, gửi xe ở ga đi metro hoặc đi xe buýt.",
    message: "Không ai ngăn được cơn mưa. Đi trước cơn mưa một bước.", // Thông điệp của nhóm
    // Kết quả khảo sát (hiện ngay sau phần Vấn đề). rows: { item: nội dung, value: tỉ lệ }
    survey: {
      intro: "Khảo sát của nhóm từ 17/10 đến 25/10/2026, phần lớn người trả lời là sinh viên.",
      rows: [
        { item: "Đã gặp đường ngập từ đầu mùa mưa", value: "65%" },
        { item: "Gặp ngập từ 3 lần trở lên", value: "47%" },
        { item: "Lần gần nhất vẫn đi qua đoạn ngập (người đã gặp ngập)", value: "55%" },
        { item: "Về chậm hơn ngày thường ít nhất 15 phút (người đã gặp ngập)", value: "91%" },
        { item: "Chưa từng nghĩ tới metro khi ngập (người có lộ trình đi metro được)", value: "50%" },
        { item: "Nếu biết trước, sẽ đổi cách đi hoặc đổi giờ về", value: "47%" },
        { item: "Chọn gửi xe ở ga để đi metro", value: "6%" },
        { item: "Chưa từng nghe tới Báo cáo ngập HCMC (FEDS)", value: "71%" }
      ],
      note: "Khảo sát thuận tiện qua người quen của nhóm, không đại diện cho toàn thành phố."
    },
    mindmap: "assets/img/de-an/so-do-tu-duy.jpg", // Ảnh sơ đồ tư duy, ví dụ "assets/img/de-an/so-do-tu-duy.jpg"
    mindmapCaption: "Sơ đồ tư duy ý tưởng và kế hoạch DryRoute (nhóm vẽ tay)", // Chú thích dưới ảnh, cũng dùng làm chữ thay thế (alt)
    // Bảng quy tắc chọn cách đi
    rulesTable: [
      { situation: "Đường quen không ngập", advice: "Giữ đường quen" },
      { situation: "Đường tránh chậm hơn cách nhanh nhất không quá 15 phút", advice: "Đi đường tránh, giữ xe máy" },
      { situation: "Chờ không quá 30 phút và vẫn về nhanh hơn", advice: "Chờ hoặc đổi giờ về" },
      { situation: "Các đường xe máy đều ngập hoặc quá xa", advice: "Gửi xe ở ga đi metro, hoặc đi xe buýt" },
      { situation: "Điểm ngập chỉ có một nguồn báo", advice: "Hiện \"chưa xác thực\", không tự đổi đường" }
    ],
    // So sánh với các ứng dụng hiện có
    comparison: [
      { app: "FEDS (hệ thống cảnh báo ngập của thành phố)", can: "Báo điểm ngập, sẽ kết nối với các nền tảng của thành phố", missing: "Không gắn với lộ trình từng người, không gợi ý cách đi" },
      { app: "MultiGo", can: "Giờ tàu, xe buýt, lộ trình giao thông công cộng", missing: "Không xét ngập, không so với đi xe máy" },
      { app: "Google Maps", can: "Dẫn đường, báo kẹt xe", missing: "Không có dữ liệu ngập, cần nhìn điện thoại khi đi" },
      { app: "DryRoute", can: "Báo trước giờ đi, so sánh các cách đi, nhắc bằng rung và đèn khi đang lái", missing: "Cần thành phố chia sẻ dữ liệu" }
    ],
    // Bảng kế hoạch và tiến độ thực hiện ĐỒ ÁN. week = khoảng ngày thực hiện.
    // Mẫu: { week: "17/10–19/10", task: "1.1 Tên công việc", owner: "Cả nhóm", status: "Đã xong" }
    plan: [
      { week: "17/10–19/10", task: "1.1 Lập nhóm, chọn nhóm trưởng và thư ký", owner: "Cả nhóm", status: "Đã xong" },
      { week: "20/10–02/11", task: "1.2 Chốt đề tài DryRoute", owner: "Khang", status: "Đã xong" },
      { week: "03/11–08/11", task: "1.3 Lên ý tưởng và kế hoạch", owner: "Khang", status: "Đã xong" },
      { week: "09/11–19/11", task: "2.1 Bot AI ở nhà", owner: "Băng", status: "Đã xong" },
      { week: "09/11–19/11", task: "2.2 Dây đeo tương tác giọng nói", owner: "Băng", status: "Đã xong" },
      { week: "24/10–29/11", task: "3.1 Website nhóm", owner: "Khang", status: "Đã xong" },
      { week: "09/11–12/11", task: "3.2 Chốt kịch bản video", owner: "Thành", status: "Đã xong" },
      { week: "13/11–24/11", task: "3.3 Quay và dựng video", owner: "Thành, Băng, Niệm", status: "Đã xong" },
      { week: "18/11–24/11", task: "3.4 Poster", owner: "An", status: "Đã xong" },
      { week: "25/11–29/11", task: "3.5 Slide thuyết trình", owner: "Niệm", status: "Đã xong" },
      { week: "17/10–03/12", task: "4.1 Báo cáo tiến độ hằng tuần", owner: "Băng", status: "Đã xong" },
      { week: "25/11–30/11", task: "4.2 Cuốn báo cáo cuối kỳ", owner: "Khang, An", status: "Đã xong" },
      { week: "03/12", task: "4.3 Nộp bài", owner: "Khang", status: "03/12" },
      { week: "03/12", task: "4.4 Thuyết trình", owner: "Cả nhóm", status: "03/12" }
    ],
    // Ghi chú dưới bảng kế hoạch đồ án
    planNote:
      "Tiến độ được theo dõi bằng biểu đồ Gantt trong file \"Nhóm 2_phân công\" ở thư mục Drive chung; " +
      "việc trễ quá hai ngày được đưa ra buổi họp gần nhất để chia lại.",
    // Kế hoạch xây dựng website (mục 7 file yêu cầu). Cập nhật cột status khi có thay đổi.
    websitePlan: [
      { week: "1", task: "Chọn công cụ, dựng khung 7 trang, Trang chủ, Nội quy nhóm, gắn logo", owner: "Khang; An gửi logo", status: "Đã xong; đã gắn logo DryRoute" },
      { week: "1–2", task: "Thu thập ảnh và giới thiệu của từng người, làm trang Thành viên", owner: "Khang; mọi thành viên gửi tư liệu", status: "Đã đăng trang và ảnh đại diện" },
      { week: "3", task: "Đăng nội dung trang Đề án sau khi chốt ý tưởng và kế hoạch", owner: "Khang", status: "Đã đăng nội dung Đề án" },
      { week: "Hằng tuần", task: "Đăng bài Hoạt động sau mỗi buổi họp, cập nhật trang Tài liệu", owner: "Khang; Băng gửi ảnh và tóm tắt tiến độ", status: "Đã đăng 5 bài Hoạt động" },
      { week: "8", task: "Đăng video, poster, slide lên trang Sản phẩm; kiểm tra toàn bộ website", owner: "Khang; Thành gửi link video, An gửi poster, Niệm gửi slide", status: "Đã đăng video, poster, slide, prototype" }
    ]
  },

  /* ---------- Sản phẩm ---------- */
  products: {
    youtube: "https://www.youtube.com/watch?v=LSVAGcNq1xE", // Link video YouTube (dạng nào cũng được)
    poster: "assets/img/poster.jpg", // Ảnh poster
    slides: "assets/docs/slide-dryroute.pdf", // File PDF (nhúng trên máy tính, điện thoại chỉ hiện nút) hoặc link Google Slides
    // Prototype ứng dụng (mở ở tab mới)
    prototype: {
      label: "Mở prototype ứng dụng DryRoute trên Figma",
      url: "https://www.figma.com/make/fov6pjJ2o0sV8rTannXwmi/DryRoute-MobileApp-Prototype"
    },
    // Thư viện hình sản phẩm: caption cũng dùng làm chữ thay thế (alt) cho ảnh.
    // wide: true = ảnh rất ngang, chiếm cả hàng và hiện đủ cả ảnh.
    gallery: [
      { src: "assets/img/de-an/prototype-app.jpg", caption: "Các màn hình prototype ứng dụng (dữ liệu minh họa)" },
      { src: "assets/img/de-an/bot-treo-tuong.jpg", caption: "Bot DryRoute Home treo tường (hình minh họa ý tưởng, tạo bằng AI)" },
      { src: "assets/img/de-an/bot-thao-roi.jpg", caption: "Bot DryRoute Home tháo rời từng linh kiện (hình minh họa ý tưởng, tạo bằng AI)" },
      { src: "assets/img/de-an/vong-deo.jpg", caption: "Vòng đeo DryRoute (hình minh họa ý tưởng, tạo bằng AI)" },
      {
        src: "assets/img/de-an/mo-hinh-vat-li.jpg",
        caption: "Mô hình vật lí nhóm tự làm bằng bìa cứng và giấy màu: vòng đeo (trái) và Bot DryRoute Home (phải)",
        wide: true
      },
      { src: "assets/img/de-an/ban-do-hoat-hinh.jpg", caption: "Bản đồ hoạt hình: đường xanh rẽ tránh chỗ ngập (trái); gợi ý đi xe buýt khi không còn đường xe máy an toàn (phải)" },
      { src: "assets/img/de-an/video-anh-chup.jpg", caption: "Ảnh chụp từ video" }
    ],
    // Mô tả thiết bị
    devices: [
      { name: "Bot DryRoute Home", desc: "Màn hình cảm ứng 7 inch nằm ngang, loa ở cạnh trên, nút cam gọi hỏi, hai nút âm lượng, nút gọi hỗ trợ, mạch ESP32-S3." },
      { name: "Vòng đeo DryRoute", desc: "Khối nhỏ khoảng 5,5 × 4 × 1,8 cm, mạch ESP32-C3, mô-tơ rung, đèn LED, nút cam, dây vải." }
    ],
    // Chi phí thiết bị ước tính
    costTable: [
      { device: "Bot DryRoute Home", production: "570.000 – 930.000 đ", price: "1,2 – 2,5 triệu đ" },
      { device: "Vòng đeo DryRoute", production: "185.000 – 325.000 đ", price: "400.000 – 800.000 đ" }
    ],
    costNote: "Ước tính theo giá linh kiện phổ biến, chưa gồm khuôn ép nhựa và chứng nhận hợp quy."
  },

  /* ---------- Tài liệu ---------- */
  documents: {
    drive: "https://drive.google.com/drive/folders/0AMOdE5EKOTqFUk9PVA", // Link thư mục Google Drive chung (đã chia sẻ quyền xem)
    // Mô tả thư mục Drive, hiện dưới nút mở thư mục (để "" thì hiện câu mặc định)
    driveNote:
      "Thư mục chung 'Nhóm 2' chia sẻ cho giảng viên, gồm: Biên bản họp nhóm (mở cho bất kỳ ai có đường liên kết), " +
      "Sản phẩm đồ án, DryRoute – Tài liệu tham khảo.pdf, Nhóm 2_phân công.xlsx (bảng phân công và biểu đồ Gantt theo dõi tiến độ).",
    minutes: [
      // Mẫu: { date: "2026-10-16", title: "Biên bản họp tuần 1", link: "https://drive.google.com/..." }
      { date: "2026-10-30", title: "Biên bản họp nhóm ngày 30/10/2026", link: "https://drive.google.com/drive/folders/1QQNaW_fevPJcRB331vYBfo9amcgWa4SF" },
      { date: "2026-11-12", title: "Biên bản họp nhóm ngày 12/11/2026 (buổi họp 09/11)", link: "https://drive.google.com/drive/folders/1QQNaW_fevPJcRB331vYBfo9amcgWa4SF" },
      { date: "2026-11-30", title: "Biên bản họp nhóm ngày 30/11/2026", link: "https://drive.google.com/drive/folders/1QQNaW_fevPJcRB331vYBfo9amcgWa4SF" }
    ],
    references: [
      // Mẫu: { title: "Tên tài liệu", source: "Tác giả / Nhà xuất bản / Website", link: "https://..." }
      {
        title: "TP. Hồ Chí Minh: Chủ động chống ngập do mưa lớn, triều cường",
        source: "Báo Đại biểu Nhân dân (30/6/2026)",
        link: "https://daibieunhandan.vn/tp-ho-chi-minh-chu-dong-chong-ngap-do-mua-lon-trieu-cuong-10422010.html"
      },
      { title: "Luật Trật tự, an toàn giao thông đường bộ, Luật số 36/2024/QH15", source: "Quốc hội (2024)", link: "" },
      { title: "ESP32-C3 Series Datasheet", source: "Espressif Systems", link: "https://www.espressif.com/sites/default/files/documentation/esp32-c3_datasheet_en.pdf" },
      { title: "Arduino-ESP32 Documentation", source: "Espressif Systems", link: "https://docs.espressif.com/projects/arduino-esp32/en/latest/" },
      { title: "Web Speech API", source: "MDN Web Docs", link: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API" },
      { title: "Tinkercad", source: "Autodesk", link: "https://www.tinkercad.com" }
    ]
  }
};

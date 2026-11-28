// Nội dung portfolio — chép từ deck Figma "PORTFOLIO-SONNGUYENN".
// media: danh sách file trong assets/<id>/ (ảnh, gif, mp4) hoặc { youtube: "ID" }.
// Để trống thì web tự hiện ô placeholder.

window.PORTFOLIO = {
  owner: "Son Nguyen",
  role: "Creative Design",
  years: "2023 • 2025",
  email: "nguyensonn.work.1006@gmail.com",

  about: {
    hello: "Xinh chào, mình là Sơn sinh năm 2002\nhiện tại đang làm một designer tại TP.HCM",
    portrait: "assets/about-portrait/about-portrait-01.jpg",
    quote: "First you learn the instrument · then you learn the music · then you forget all that s**t and just play.",
    quoteAuthor: "Charlie Parker",
    quoteImage: "assets/about-quote/about-quote-01.jpg",
    education: [
      { year: "2020", place: "VANLANG", detail: "( Graphic Design )" },
      { year: "2025", place: "TDC | THEDESIGN.COUNCIL", detail: "( Foundation )" }
    ],
    work: [
      { time: "2023 - 2023", loc: "( HCM )", company: "FW.GOODS", title: "Graphic Designer", desc: "POSM & Social Visuals — Seasonal Campaigns (Online/Offline) — Brand Adaptation" },
      { time: "2023 - 2024", loc: "( HCM )", company: "BOBAPOP", title: "Graphic Designer", desc: "POSM & Social Visuals — Seasonal Campaigns (Online/Offline) — Brand Adaptation" },
      { time: "2023 - 2024", loc: "( HCM )", company: "CAF É ESSENTIALS", title: "Graphic Designer", desc: "POSM & Social Visuals — Seasonal Campaigns (Online/Offline) — Brand Adaptation" },
      { time: "2025 - now", loc: "( Remote - HCM )", company: "WELLDONE", title: "Graphic Designer", desc: "Print Artwork Design — Brand Identity Design — Social Design" }
    ],
    tools: [
      { name: "ADOBE ILLUSTRATOR", level: "( Expert )" },
      { name: "ADOBE PHOTOSHOP", level: "( Expert )" },
      { name: "ADOBE AFTER EFFECTS", level: "( Intermediate )" },
      { name: "FIGMA", level: "( Intermediate )" },
      { name: "FONT LAB 8", level: "( Beginner )" },
      { name: "BLENDER", level: "( Familiar )" }
    ]
  },

  sections: [
    {
      id: "branding", no: 2, title: "BRANDING",
      projects: [
        {
          id: "venha", name: "VENHA . STUDIO", year: "2025", client: "venha.studio",
          swo: "Brand Strategy, Logo Design, Brand Concept, Brand Idetity",
          overview: [
            "Về Nhà Studio là một studio thiết kế hoạt động trong lĩnh vực nội thất và xây dựng thương hiệu, hướng đến việc tạo ra những không gian sống và trải nghiệm mang tính cá nhân hóa. Dự án tập trung vào việc xây dựng một hệ thống nhận diện hoàn chỉnh, phản ánh định hướng thẩm mỹ tinh giản, tinh tế và có chiều sâu.",
            "Với đối tượng khách hàng trải dài từ thị trường quốc tế đến Việt Nam, bài toán đặt ra là phát triển một hình ảnh thương hiệu đủ linh hoạt để thích ứng với nhiều bối cảnh, đồng thời vẫn giữ được sự nhất quán trong cách thể hiện."
          ],
          conceptTitle: "Brand concept",
          concept: [
            "“We & Me” nhìn nhận không gian sống như sự kết nối giữa tổng thể và cá nhân.",
            "“We” là bức tranh chung, còn “Me” là những chi tiết nhỏ nhất tạo nên nó.",
            "Không có “Me” sẽ không có “We”. Tổng thể bắt đầu từ những điều nhỏ nhất — nơi mỗi chi tiết đều được chăm chút để tạo nên một không gian trọn vẹn."
          ],
          theme: { bg: "#ffffff", accent: "#b4533c" },
          media: []
        },
        {
          id: "phong-lai", name: "PHỎNG LÀI", year: "2025", client: "Phonglai",
          swo: "Brand Strategy, Logo Design, Brand Concept, Brand Identity , UIUX",
          overview: [
            "Phỏng Lài là một homestay nằm tại làng Lô Lô Chải, Hà Giang, được hình thành như một nơi lưu trú mang tính trải nghiệm, nơi con người có thể tạm rời khỏi nhịp sống quen thuộc để tìm về sự chậm rãi và yên tĩnh.",
            "Dự án tập trung vào việc xây dựng một hệ thống nhận diện phản ánh đúng tinh thần của không gian — mộc mạc, gần gũi và giàu cảm xúc. Thay vì khai thác hình ảnh du lịch phổ biến, Phỏng Lài hướng đến việc gìn giữ và truyền tải những giá trị đến từ đời sống thường nhật, nơi cảm giác được tạo nên từ những điều giản dị nhất."
          ],
          conceptTitle: "Brand concept",
          concept: [
            "“Hương Gió Chạm” là cách Phỏng Lài lưu giữ và gợi lại những cảm giác rất khó gọi tên — thứ không đến từ hình ảnh rõ ràng, mà từ những va chạm nhẹ của giác quan.",
            "Đó là mùi của gió, là ánh sáng buổi sớm, là những chạm khẽ trong đời sống thường ngày. Tất cả hòa vào nhau, tạo nên một trải nghiệm không ồn ào nhưng đủ sâu để ở lại.",
            "Phỏng Lài không cố tạo ra cảm xúc, mà để những cảm giác tự nhiên diễn ra — nơi con người có thể chạm vào sự bình yên theo cách rất riêng."
          ],
          theme: { bg: "#4a4a4a", accent: "#d9d4c7" },
          media: []
        },
        {
          id: "myx-brew", name: "MYX BREW", year: "2025", client: "MYX brew",
          swo: "Brand Strategy, Logo Design, Brand Concept, Branding Identity",
          overview: [
            "MYX brew là một mô hình coffee shop hướng đến trải nghiệm tối giản, nơi không gian và cảm giác được đặt lên trước sự phô diễn hình thức. Dự án tập trung vào việc xây dựng một hệ thống nhận diện phản ánh tinh thần nhẹ nhàng, tự nhiên và có chọn lọc.",
            "Trong bối cảnh các quán cà phê ngày càng đa dạng về phong cách, MYX brew lựa chọn một hướng tiếp cận tinh giản hơn — nơi mỗi yếu tố đều được tiết chế và sắp đặt có chủ đích, nhằm tạo nên một trải nghiệm vừa đủ, nhưng khác biệt."
          ],
          conceptTitle: "Brand Concept",
          concept: [
            "“Pause in Flow” là cách MYX brew tạo ra một khoảng dừng nhẹ trong dòng chảy liên tục của cuộc sống. Không gian không tách rời khỏi nhịp điệu thường ngày, mà tồn tại như một điểm chạm — nơi mọi thứ chậm lại vừa đủ để cảm nhận.",
            "Sự tạm dừng này không mang tính ngắt quãng, mà là một phần tự nhiên của dòng chảy. Thông qua việc tiết chế và chắt lọc, MYX brew hướng đến một trải nghiệm nhẹ nhàng, nơi con người có thể tìm thấy sự cân bằng giữa chuyển động và tĩnh lặng."
          ],
          theme: { bg: "#4b2c1c", accent: "#c9b79c" },
          media: []
        },
        {
          id: "sole", name: "SOLE", year: "2025", client: "So Le Fashion", swo: "Logofolio",
          overview: [], concept: [], theme: { bg: "#000000", accent: "#e8e8e8" }, media: []
        }
      ]
    },
    {
      id: "social", no: 3, title: "SOCIAL · DESIGN",
      projects: [
        { id: "fw-good", name: "FW.GOOD", year: "2023", swo: "Visual Direction - Graphic Design - Social Adaptation - Motion Graphic", overview: [], media: [] },
        { id: "cafe-essentials", name: "CAF É ESSENTIALS", year: "2024", swo: "Visual Direction - Graphic Design - Social Adaptation - Motion Graphic", overview: [], dark: true, media: [] },
        { id: "cham-caffe", name: "CHAM CAFFE", year: "2025", swo: "Visual Direction - Graphic Design - Social Adaptation", overview: [], media: [] },
        { id: "welldone", name: "WELLDONE", year: "2025", swo: "Visual Direction - Graphic Design - Social Adaptation - Motion Graphic", overview: [], media: [] },
        { id: "locschocs", name: "LOCSCHOCS", year: "2023", swo: "Visual Direction - Graphic Design", overview: [], media: [] }
      ]
    },
    {
      id: "single", no: 4, title: "SINGLE · DESIGN",
      projects: [
        { id: "thoi", name: "THỜI - ALBUM", credit: "Key Visual: Me", year: "2025", swo: "Key Visual Design - Title design",
          overview: ["“THỜI” là album đầu tay của OgeNus, khai thác các cung bậc cảm xúc trong tình yêu và hành trình cá nhân, được phát hành trên các nền tảng số. Hệ thống hình ảnh digital được phát triển xoay quanh key visual, bao gồm typography, layout và xử lý màu, nhằm tạo nên một tổng thể thị giác nhất quán với tinh thần âm nhạc."], media: [] },
        { id: "trinh", name: "TRÌNH - HIEUTHUHAI", credit: "Key Visual: Me\nVideo Editor: Me", year: "2024", swo: "Key Visual Design - Title design - Video Editor",
          overview: ["“TRÌNH” là bản tuyên ngôn đầy gai góc về hành trình khẳng định vị thế của HIEUTHUHAI trong làng Rap. Hình ảnh dự án tập trung vào sự tối giản nhưng quyền lực, sử dụng ngôn ngữ thiết kế mạnh mẽ để làm bật lên cái “tầm” và sự độc lập trong bản ngã của nam nghệ sĩ."], media: [] },
        { id: "acpbdtdd", name: "ACPBDTDD | LYRICS VIDEO", sub: "( FULL ALBUM )", credit: "Visual Lyrics Video: Me", year: "2024", swo: "Visual Lyrics Design - Video Editor",
          overview: ["Dự án được xây dựng dựa trên sự tối giản và chiều sâu cảm xúc, phản ánh hành trình từ những bước chân đầu tiên đến vị thế hiện tại của nam nghệ sĩ. Visual tập trung vào các chuyển động tinh tế của typography và hiệu ứng hình ảnh mang tính tự sự, tạo nên sự kết nối chân thực giữa lời rap và trải nghiệm người xem."], media: [] },
        { id: "ngu-mot-minh", name: "NGỦ MỘT MÌNH - HTH", credit: "Key Visual: Me\n3D Modeling: Me", year: "2022", swo: "Key Visual Design - Title Design\nMer Design - 3D modeling",
          overview: ["“Ngủ Một Mình” là sự kết hợp đầy lôi cuốn giữa âm hưởng Latin và tinh thần trẻ trung, phóng khoáng. Hệ thống hình ảnh được phát triển dựa trên sắc thái ấm nóng, bố cục lãng mạn nhưng vẫn giữ được nét hiện đại, từ thiết kế artwork đến các ấn phẩm merchandising, nhằm tạo nên một hệ sinh thái thị giác đồng nhất cho bản hit."], media: [] },
        { id: "ve-tinh", name: "VỆ TINH - HTH", credit: "Key Visual: Me\n3D Modeling: Me", year: "2022", swo: "Key Visual Design - Title Design\n3D modeling",
          overview: ["Vệ Tinh là một bản nhạc thuộc thể loại Hip-hop/Rap, mang đậm màu sắc Club Banger với giai điệu bắt tai, quyến rũ và năng lượng sôi động. Hệ thống hình ảnh được xây dựng dựa trên sự giao thoa giữa chất liệu 3D và Typography, đảm bảo sự nhất quán và phù hợp trên nền tảng số."], media: [] },
        { id: "nhu-cach-anh-da-tung-thoi", name: "NHƯ CÁCH ANH ĐÃ TỪNG THÔI", credit: "Design & Layout: Me\nKey Visual: Ri L Doan", year: "2025", swo: "Key Visual Adaptation",
          overview: ["“Như Cách Anh Đã Từng Thôi” là một sản phẩm âm nhạc của HURRYKNG với màu sắc cảm xúc, được phát hành trên các nền tảng số cùng hệ thống hình ảnh đã được định hình sẵn. Các ấn phẩm visual được triển khai lại từ key visual gốc, bao gồm social, banner, poster và teaser, đảm bảo tính nhất quán trên nhiều định dạng."], media: [] },
        { id: "chua-phai-la-yeu", name: "CHƯA PHẢI LÀ YÊU", credit: "Key Visual: Me", year: "2023", swo: "Key Visual Design - Title design",
          overview: ["“Chưa Phải Yêu” là một sản phẩm âm nhạc của HURRYKNG, khai thác những cảm xúc lửng chừng trong một mối quan hệ chưa rõ ràng. Hình ảnh digital được xây dựng đồng bộ với tinh thần bài nhạc, thông qua key visual, typography, layout và xử lý màu, tạo nên một hệ thống thị giác nhất quán trên các nền tảng."], media: [] },
        { id: "ma-no-canh", name: "MA NƠ CANH", credit: "Key Visual: Me", year: "2023", swo: "Key Visual Design - Title design",
          overview: ["“Ma Nơ Canh” là một sản phẩm âm nhạc của HURRYKNG với màu sắc hiện đại và hình ảnh mang tính tạo hình rõ nét, được phát hành trên các nền tảng số với định hướng visual đồng bộ. Phần hình ảnh digital được phát triển bao gồm thumbnail, title và poster, hướng đến một tổng thể nhất quán trên các nền tảng."], media: [] },
        { id: "da-lau-roi", name: "ĐÃ LÂU RỒI", credit: "Design & Layout: Me\nTitle Design: DLNGX", year: "2025", swo: "Visual Design",
          overview: ["“Đã Lâu Rồi” là một sản phẩm âm nhạc của NEGAV, mang màu sắc nhẹ nhàng và cảm xúc hoài niệm, được phát hành trên các nền tảng số. Hệ thống hình ảnh được triển khai dựa trên title có sẵn, mở rộng thành các ấn phẩm digital như social và poster, đảm bảo sự nhất quán trên nhiều định dạng."], media: [] },
        { id: "neu-khi-ay", name: "NẾU KHI ẤY", credit: "Design & Layout: Me\nTitle Design: Ri L Doan", year: "2025", swo: "Visual Design",
          overview: ["“Nếu Khi Ấy” là một sản phẩm âm nhạc của NEGAV, mang màu sắc cảm xúc và được phát hành trên các nền tảng số sử dụng title. Từ đó, phần hình ảnh được triển khai thành các ấn phẩm digital như social và poster, tối ưu cho nhiều định dạng và nền tảng khác nhau."], media: [] },
        { id: "minh-anh-thoi", name: "MÌNH ANH THÔI", credit: "Key Visual: Me", year: "2024", swo: "Key Visual Design - Title design",
          overview: ["“Mình Anh Thôi” là một sản phẩm âm nhạc của NEGAV, mang màu sắc cảm xúc cá nhân và được phát hành trên các nền tảng số. Phần key visual được phát triển xoay quanh typography và xử lý hình ảnh, định hình hướng tiếp cận thị giác cho dự án. Từ đó, hình ảnh được mở rộng và ứng dụng trên các nền tảng digital với cách thể hiện phù hợp theo từng định dạng."], media: [] },
        { id: "ekamttnhn", name: "EM KHIẾN ANH MUỐN TRỞ THÀNH NGƯỜI HÀ NỘI", credit: "Key Visual: Me", year: "2023", swo: "Key Visual Design - Title design",
          overview: ["“EKAMTTNHN” là một sản phẩm âm nhạc của NEGAV, khai thác những cảm xúc lãng mạn và cá tính riêng của nghệ sĩ, được phát hành trên các nền tảng số. Toàn bộ hệ thống hình ảnh digital được phát triển từ key visual, bao gồm typography, layout và xử lý màu, mở rộng sang các ấn phẩm như social, poster và teaser, đảm bảo tổng thể thị giác đồng bộ trên nhiều định dạng."], media: [] },
        { id: "dont-let-them-know", name: "DON’T LET THEM KNOW", credit: "Key Visual: Me", year: "2022", swo: "Key Visual Design - Title design",
          overview: ["“DON’T LET THEM KNOW” là single của Negav, khai thác tâm lý giấu giếm cảm xúc và những câu chuyện riêng tư trong tình yêu, phát hành trên các nền tảng số. Hệ thống hình ảnh digital được phát triển xoay quanh key visual, bao gồm typography, layout và màu sắc, nhằm tạo nên tổng thể thị giác nhất quán với tinh thần bài hát."], media: [] }
      ]
    },
    {
      id: "other", no: 5, title: "OTHER WORKS",
      projects: [
        { id: "116-days", name: "116 DAYS DESIGN", year: "2020 - 2021",
          overview: ["116 days design là tập hợp các thiết kế mỗi ngày lúc đại dịch covid, đây là một trong những trải nghiệm vô cùng thú vị, vừa khó khăn vừa nhiều thứ mới mẻ.", "Từ đó đưa đến cho mình cơ hội mới trong việc khám phá và trải nghiệm thiết kế."], dark: true, media: [] },
        { id: "lao-xao", name: "LAO XAO - SAINGON", year: "2023",
          overview: ["lao xao - saigon là bộ lịch được thiết kế trong phạm vị môn học ở trường đại học, lao xao được triển từ concept “lao xao” một thanh âm mang tính hình thù, thể hiện cho cá tính đặc trưng của lề đường sài gòn. Một sài gòn đầy màu sắc và âm thanh."], dark: true, media: [] },
        { id: "motion-tvc", name: "MOTION TVC", year: "2024", swo: "illustration - motion - sketch",
          overview: ["Trong khuôn khổ một dự án tại trường đại học, TVC này khai thác hình ảnh Coca-Cola qua lăng kính văn hóa Việt Nam. Concept tái hiện thương hiệu trong âm hưởng cổ tích truyền thống, kết hợp các yếu tố quen thuộc với ngôn ngữ motion hiện đại, tạo nên một trải nghiệm vừa gần gũi vừa mới mẻ."], media: [] },
        { id: "litterbear", name: "LITTERBEAR WEB DESIGN", year: "2025", swo: "ALL",
          overview: ["Trong khuôn khổ một dự án thiết kế web, đề bài tập trung xây dựng trải nghiệm trực tuyến cho Litterbear – một thương hiệu tại TP.HCM. Dự án khai thác hình ảnh thương hiệu thông qua giao diện hiện đại và cách tổ chức nội dung rõ ràng, nhằm tạo nên một trải nghiệm trực quan, dễ tiếp cận nhưng vẫn giữ được cá tính riêng."], media: [] }
      ]
    }
  ]
};

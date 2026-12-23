// Sinh tự động từ KICH_BAN_THU_AM.md bởi scripts/build_script_ts.py. Không sửa tay.
export type SceneText = {id: string; title: string; text: string};
export const META = {"lesson": "Lesson 04", "title": "Đóng gói quy trình thành skill", "course": "AI Driven Software Development Lifecycle", "header": "AI Driven Software Development Lifecycle"};
export const SCENES: SceneText[] = [
  {
    "id": "canh01",
    "title": "Mở đầu",
    "text": "Chào mừng các bạn đến với bài Đóng gói quy trình thành skill. Đội nào cũng có những việc làm đi làm lại, mà lần nào cũng quên một bước. Người cũ nhớ, người mới không biết, còn agent thì mỗi cuộc chat lại bắt đầu từ đầu. Lời dặn miệng không đi theo kho mã. Trong bài này, chúng ta sẽ làm ba việc. Một, chọn đúng quy trình đáng đóng gói. Hai, viết một skill có mô tả, script kiểm và ví dụ đúng sai. Ba, thử xem skill có thật sự giúp hay chỉ làm dài thêm ngữ cảnh."
  },
  {
    "id": "canh02",
    "title": "Ba lần giao, ba kiểu",
    "text": "Trước hết, nhìn vào việc thêm endpoint của đội OMS. Trong tệp hợp đồng còn nhiều đường dẫn đã khai mà chưa cài. Người thứ nhất giao agent làm, kết quả quên kiểm chi nhánh. Người thứ hai nhận về một controller viết thẳng câu truy vấn. Người thứ ba nhận thân lỗi theo kiểu cũ. Mỗi người đều dặn agent những gì mình nhớ được hôm đó. Không ai sai cố ý, chỉ là quy trình nằm trong đầu từng người, mỗi đầu một phiên bản. Người duyệt vì thế phải tự nhớ cả ba loại lỗi, và lần nào bận thì một lỗi sẽ lọt. Đội càng đông, số phiên bản của quy trình càng nhiều."
  },
  {
    "id": "canh03",
    "title": "Quên chi nhánh tốn gì",
    "text": "Thử đo, quên kiểm chi nhánh nghe nhỏ, mình đo thử xem. Một đường đọc chi tiết yêu cầu được viết theo kiểu có gì trả nấy. Quầy Cầu Giấy tạo một yêu cầu trả hàng. Quản lý Quận Ba gọi xem đúng mã đó. Phản hồi là hai trăm, kèm toàn bộ thông tin yêu cầu của chi nhánh khác. Theo thiết kế, người đó phải nhận bốn trăm lẻ bốn. Đường dẫn chạy được, demo đẹp, và vẫn là một lỗ rò dữ liệu. Test đường thuận lợi không thấy gì, vì người gọi trong test luôn là người cùng chi nhánh. Muốn thấy, phải cố tình đóng vai người không được phép."
  },
  {
    "id": "canh04",
    "title": "Skill là gì",
    "text": "Vậy thì skill là gì? Nó là một thư mục chứa hướng dẫn cho một loại việc cụ thể. Bắt buộc có một tệp tên là SKILL.md. Có thể kèm script, ví dụ và tài liệu tham khảo. Điểm khác với lời dặn thông thường là nó được nạp theo nhu cầu. Mỗi lượt, agent chỉ nhìn thấy tên và mô tả của các skill. Thấy việc đang làm khớp mô tả, nó mới đọc toàn bộ tệp. Nhờ vậy đội có thể có nhiều quy trình mà không phải nhồi hết vào mọi cuộc chat. Trong Antigravity, skill của riêng dự án nằm trong thư mục .agents, mục skills, mỗi skill một thư mục con. Nó đi cùng kho mã, nên ai kéo mã về cũng có cùng một quy trình."
  },
  {
    "id": "canh05",
    "title": "Quy trình nào đáng làm",
    "text": "Nhưng không phải việc gì cũng nên thành skill. Dấu hiệu thứ nhất là lặp nhiều, ví dụ thêm endpoint hằng tuần. Dấu hiệu thứ hai là có bước dễ quên. Dấu hiệu thứ ba là kết quả kiểm được bằng một lệnh. Đủ cả ba thì đáng làm. Việc chỉ làm một lần thì viết tờ giao việc là đủ. Điều phải đúng ở mọi việc, như cấm sửa hàm tính tiền, thuộc tệp quy tắc luôn được nạp. Đừng giấu một điều cấm vào skill, vì không ai gọi thì agent không đọc. Chiều ngược lại cũng vậy: đừng đổ mọi quy trình dài vào tệp quy tắc, vì nó chiếm ngữ cảnh của cả những việc chẳng liên quan."
  },
  {
    "id": "canh06",
    "title": "Mô tả quyết định tất cả",
    "text": "Tiếp theo là phần mô tả. Agent chọn skill bằng nó, nên đây là dòng quan trọng nhất. Tài liệu Antigravity quy định trường mô tả là bắt buộc, còn tên thì không, mặc định lấy tên thư mục. Một mô tả tốt nói làm gì. Nói khi nào dùng. Và nói khi nào không dùng. Câu hỗ trợ lập trình backend không cho agent biết lúc nào nên mở skill, lúc nào không. Người dùng cũng có thể gọi đích danh bằng cách gõ dấu gạch chéo và tên skill."
  },
  {
    "id": "canh07",
    "title": "Câu phủ định",
    "text": "Còn phần khi nào không dùng hay bị bỏ. Thử nghĩ tới việc sửa lỗi làm tròn tiền. Việc này cũng nằm trong kho OMS, cũng đụng tới phần đổi trả. Nếu mô tả chỉ ghi dùng cho backend của OMS, agent sẽ nạp quy trình thêm endpoint. Rồi nó có thể tạo thêm đường dẫn không ai cần, trong khi lỗi vẫn còn. Câu không dùng khi sửa lỗi chặn đúng chỗ đó. Hãy viết nó bằng chính những việc hay bị nhầm, không viết chung chung."
  },
  {
    "id": "canh08",
    "title": "Thân tệp",
    "text": "Bây giờ, thân tệp là các bước, viết như dặn một người mới. Trước khi viết: tìm đường dẫn trong hợp đồng, đọc một phân hệ đã làm đúng. Liệt kê vai trò được gọi, phạm vi chi nhánh và mã lỗi. Viết ba lớp đúng ranh giới. Viết test, gồm ca chi nhánh khác phải nhận bốn trăm lẻ bốn. Cuối cùng chạy hai lệnh kiểm và báo lại kết quả. Tài liệu dài như toàn bộ hợp đồng thì dẫn đường dẫn, đừng chép vào. Tài liệu của Antigravity khuyên giữ thân tệp dưới năm trăm dòng. Mỗi bước nên là một việc kiểm được. Câu viết mã cẩn thận không phải một bước, còn câu viết một test cho ca chi nhánh khác thì đúng là một bước. Nếu một bước cần phán đoán, hãy ghi rõ lúc nào phải dừng lại hỏi."
  },
  {
    "id": "canh09",
    "title": "Một lượt agent dùng skill",
    "text": "Để dễ thấy, hãy hình dung trọn một lượt từ đầu tới cuối. Bạn yêu cầu cài đường dẫn xem số lượng còn trả được. Agent nhìn danh sách tên và mô tả, thấy mô tả thêm endpoint khớp với việc này. Nó đọc tệp hướng dẫn, rồi mở hợp đồng API đúng đường dẫn đó. Nó viết route, service, repository và test theo các bước đã ghi. Cuối cùng nó chạy script, chạy test và báo lại. Việc của bạn không biến mất: vẫn phải đọc diff và xem kết quả hai lệnh có thật không. Skill giúp agent đi đúng đường, còn người duyệt vẫn là người chịu trách nhiệm cho mã được merge. Cách agent chọn skill kể ở đây là theo tài liệu, không phải bản ghi một phiên thật."
  },
  {
    "id": "canh10",
    "title": "Script và ví dụ",
    "text": "Còn hai thứ đi kèm làm skill mạnh hơn hẳn một trang hướng dẫn. Thứ nhất là script kiểm, biến lời dặn thành đạt hoặc trượt. Đường dẫn có trong hợp đồng không, route có câu truy vấn không. Service có gọi hàm kiểm chi nhánh không, có test cho đường dẫn không. Thứ hai là cặp ví dụ đúng và sai đặt cạnh nhau. Ví dụ đúng chỉ ba dòng, gọi service rồi trả kết quả. Ví dụ sai viết thẳng câu truy vấn, quên chi nhánh và trả lỗi kiểu cũ."
  },
  {
    "id": "canh11",
    "title": "Thử script trên bản sai",
    "text": "Để tin được script, hãy đưa cho nó một bản cố tình sai. Mình đưa vào đúng đường dẫn đọc chi tiết viết theo trí nhớ lúc nãy. Script báo trượt hai mục. Route có câu truy vấn, và route tự trả lỗi kiểu cũ. Một chi tiết nhỏ đáng nhớ trên Windows. Khi chạy trong Git Bash, chuỗi bắt đầu bằng dấu gạch chéo bị tự đổi thành đường dẫn tệp. Vì vậy script nhận đường dẫn không có dấu gạch chéo đầu. Lỗi này mình chỉ phát hiện khi chạy thật. Vì thế script của skill cũng phải được chạy thử trên máy của những người sẽ dùng nó, chứ không chỉ đọc qua."
  },
  {
    "id": "canh12",
    "title": "Đạt mà vẫn sai",
    "text": "Quay lại, nhìn kỹ lại kết quả vừa rồi. Mục kiểm chi nhánh báo đạt. Trong khi người Quận Ba vẫn đọc được dữ liệu Cầu Giấy. Lý do là script chỉ tìm xem service có gọi hàm kiểm chi nhánh. Route sai bỏ qua service luôn, nên hàm đó có tồn tại cũng vô ích. Phép kiểm tìm chữ không đi theo đường chạy thật của yêu cầu. Bộ test thì có: mười bốn test đạt, một test trượt, đúng ca chi nhánh khác phải nhận bốn trăm lẻ bốn. Vì vậy skill phải yêu cầu chạy cả script và test."
  },
  {
    "id": "canh13",
    "title": "Sửa script cho chặt hơn",
    "text": "Từ đó, phát hiện một chỗ đạt giả thì sửa luôn công cụ. Cách rẻ là bắt mọi route phải gọi qua service. Cách chắc hơn là script yêu cầu có test gọi đúng đường dẫn bằng người chi nhánh khác. Ngay cả vậy, mục tìm câu chữ trong test vẫn có thể bị qua mặt. Trong lần đo vừa rồi, mục có test chi nhánh khác báo đạt nhờ test của đường dẫn khác. Nguyên tắc là script nhắc việc, còn test mới là bằng chứng. Ghi giới hạn đó ngay trong skill để người sau không tin quá."
  },
  {
    "id": "canh14",
    "title": "Thử trên việc mới",
    "text": "Câu hỏi cuối: skill có giúp thật không? Chọn một đường dẫn skill chưa từng thấy, ví dụ xem số lượng còn trả được của đơn. Mở hai cuộc chat mới, cùng một lời giao. Một lần không có thư mục skill, một lần có. Chạy cùng script và cùng test cho cả hai. Không chạy hai lần trong cùng một cuộc chat, vì lần sau đã thấy mã và góp ý của lần trước. Cũng đừng thử trên đúng đường dẫn dùng làm ví dụ trong skill. Nếu không, bạn chỉ đang đo khả năng chép bài. Tiêu chí đếm lỗi cũng phải viết ra trước khi chạy, để không vô tình chọn tiêu chí có lợi cho skill của mình."
  },
  {
    "id": "canh15",
    "title": "Đọc bảng so sánh",
    "text": "Thử đọc một bảng so sánh. Số liệu trong đó là minh họa, không phải phiên agent mình đã đo. Không có skill, ta đếm được một chỗ viết truy vấn trong route. Một chỗ thiếu kiểm chi nhánh và hai ca bị từ chối không có test. Có skill, các dòng đó về không. Nhưng dòng mã lỗi ngoài hợp đồng vẫn còn một. Dòng còn lại đó mới là thông tin quý, vì nó chỉ ra chỗ skill nói chưa đủ rõ. Sửa bằng cách thêm bước đối chiếu mã lỗi với hợp đồng. Rồi thử lại trên một đường dẫn khác."
  },
  {
    "id": "canh16",
    "title": "Skill cũng cần bảo trì",
    "text": "Nhưng viết xong chưa phải là hết. Quy ước của đội sẽ đổi: thêm cách xác thực mới, thêm một mã lỗi. Khi đó skill phải đổi cùng commit với mã, nếu không nó dạy agent làm theo cách cũ. Đặt skill trong kho giúp việc này tự nhiên, vì nó được duyệt như mọi tệp khác. Mỗi lần agent làm sai dù đã có skill, hỏi xem do mô tả, do bước thiếu, hay do script không kiểm. Sửa đúng chỗ đó, rồi thử lại trên một việc mới. Nếu một skill vài tháng không ai gọi tới, hãy xem lại có cần giữ nó không."
  },
  {
    "id": "canh17",
    "title": "Nhồi cả thế giới vào skill",
    "text": "Sang phần lỗi thường gặp, lỗi đầu tiên là muốn skill biết mọi thứ. Người viết chép cả hợp đồng API và tám quy tắc nghiệp vụ vào thân tệp. Mỗi lần gọi, agent tốn ngữ cảnh đọc những phần không cần. Quy tắc đổi thì bản chép vẫn cũ, giống hệt chuyện chép schema vào tờ giao việc. Cách sửa là dẫn đường dẫn, phần dài để trong thư mục tham khảo và chỉ đọc khi cần."
  },
  {
    "id": "canh18",
    "title": "Tin skill lấy từ ngoài",
    "text": "Tiếp theo, lỗi thứ hai liên quan tới an toàn. Tìm được một skill hay trên mạng và thả ngay vào kho. Skill có thể kèm script, và script chạy với đúng quyền của bạn trên máy. Mô tả nói nó chỉ kiểm định dạng không bảo đảm mã bên trong làm đúng vậy. Đọc hết tệp hướng dẫn và mọi script trước khi cho chạy. Skill của đội thì đi qua review như mã, vì nó điều khiển cách mã được viết ra."
  },
  {
    "id": "canh19",
    "title": "Việc của bạn",
    "text": "Đến đây, phần thực hành của bạn là tự làm một skill. Viết mô tả đủ ba ý: làm gì, khi nào dùng, khi nào không. Viết script kiểm và chứng minh nó trượt trên một bản sai. Cài hai đường dẫn: xem chi tiết yêu cầu và xem số lượng còn trả được. Một đường làm khi tắt skill, một đường làm khi bật, rồi đếm lỗi theo cùng tiêu chí. Ghi lại ít nhất một chỗ script của bạn báo đạt mà vẫn có thể sai. Cuối cùng, viết một câu kết luận trung thực: skill này có đáng giữ không, và vì sao."
  },
  {
    "id": "canh20",
    "title": "Tổng kết",
    "text": "Tóm lại, có ba điều cần nhớ. Skill dành cho việc lặp lại, có bước dễ quên, kết quả kiểm được. Mô tả quyết định skill có được gọi hay không. Chỉ tin skill sau khi thử trên việc mới và kiểm bằng test chạy thật. Ở buổi trên lớp, bạn sẽ dùng cả tờ giao việc lẫn quy trình này để triển khai API đổi trả. Cảm ơn các bạn đã theo dõi, hẹn gặp lại trong các bài học tiếp theo."
  }
];

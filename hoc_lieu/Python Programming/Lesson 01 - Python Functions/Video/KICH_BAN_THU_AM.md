# Kịch bản thu âm – Lesson 01: Hàm trong Python

Môn: Lập trình Python · 22 phân cảnh · Thời lượng dự kiến khoảng 10 phút

Tình huống xuyên suốt: chương trình tính tiền cho quán cà phê của chị Mai.

---

## Phân cảnh 1 – Mở đầu
File: `canh01`

> Chào mừng các em đã quay trở lại với hệ thống E-learning của Rikkei Education. Trong video này, chúng ta học về **hàm trong Python**, công cụ giúp viết một lần và dùng lại nhiều lần. Các em sẽ đi qua bốn phần. Phần một là viết và gọi hàm. Phần hai là đưa dữ liệu vào và nhận kết quả ra. Phần ba là những lỗi thường gặp. Phần bốn, chúng ta ghép các hàm thành một chương trình nhỏ. Các em nên mở sẵn trình soạn thảo để gõ theo.

Hình: tên bài và bốn phần hiện lần lượt.

## Phân cảnh 2 – Vì sao cần hàm
File: `canh02`

> Trước hết, vì sao chúng ta cần hàm? Chị Mai có một quán cà phê, hóa đơn từ một trăm nghìn đồng trở lên được giảm mười phần trăm. Buổi sáng có ba bàn, và chương trình chép đoạn tính tiền này ba lần, mỗi bàn một lần. Hôm sau, chị Mai đổi mức giảm thành mười lăm phần trăm. Người viết mã phải tìm và sửa đủ cả ba chỗ. Chỉ cần quên một chỗ là có một bàn bị tính sai tiền. Đáng ngại hơn, chương trình vẫn chạy và không báo lỗi gì. Nếu đoạn tính tiền chỉ nằm ở một nơi, chúng ta chỉ cần sửa **một lần**.

Hình: ba đoạn mã giống nhau; hai đoạn đổi thành 85, đoạn thứ ba còn 90 và viền đỏ.

## Phân cảnh 3 – Hàm là gì
File: `canh03`

> Vậy hàm là gì? Hàm là một khối lệnh được đặt tên, làm một việc cụ thể, và **chỉ chạy khi được gọi**. Các em có thể hình dung hàm như một chiếc máy pha cà phê. Ta bỏ hạt và nước vào, máy làm các bước bên trong, rồi đưa ra một ly cà phê. Người dùng chỉ cần biết bỏ gì vào và nhận được gì, không cần nhớ bên trong máy làm thế nào. Thật ra các em đã dùng hàm từ những bài đầu tiên. Lệnh in ra màn hình và lệnh đếm độ dài đều là hàm có sẵn của Python.

Hình: Đầu vào – Hàm – Đầu ra; sau đó hai hàm có sẵn `print()` và `len()`.

## Phân cảnh 4 – Định nghĩa một hàm
File: `canh04`

> Bây giờ chúng ta viết hàm đầu tiên. Dòng đầu bắt đầu bằng từ khóa def, báo cho Python biết ta sắp định nghĩa một hàm. Sau đó là tên hàm, ở đây là greet customer, nghĩa là chào khách. Tên hàm viết chữ thường và nối bằng dấu gạch dưới. Kế đến là cặp ngoặc tròn, và cuối dòng là dấu hai chấm. Các lệnh thuộc về hàm nằm ở những dòng dưới, thụt vào bốn dấu cách. Phần thụt vào này gọi là thân hàm. Nếu thiếu dấu hai chấm hoặc quên thụt lề, Python sẽ báo lỗi cú pháp ngay.

Hình: mã `greet_customer`; bốn nhãn từ khóa, tên hàm, ngoặc và hai chấm, thân hàm hiện theo lời.

## Phân cảnh 5 – Gọi hàm
File: `canh05`

> Có hàm rồi, làm sao để nó chạy? Ta viết tên hàm kèm cặp ngoặc tròn, đó gọi là **lời gọi hàm**. Các em theo dõi thứ tự chạy. Python đọc phần định nghĩa và ghi nhớ hàm, nhưng chưa in gì cả. Nó in chữ Mở cửa trước. Đến lời gọi thứ nhất, Python nhảy vào trong hàm, in lời chào, rồi quay về đúng chỗ vừa gọi. Lời gọi thứ hai cũng diễn ra như vậy. Sau cùng, nó mới in chữ Đóng cửa. Có một điểm dễ nhầm: nếu quên cặp ngoặc tròn, hàm sẽ không chạy, mà Python cũng không báo lỗi.

Hình: mã bên trái, dòng đang chạy tô sáng; màn hình kết quả bên phải hiện từng dòng.

## Phân cảnh 6 – Tham số và đối số
File: `canh06`

> Nhưng một lời chào chung cho mọi người thì chưa linh hoạt. Ta muốn chào đúng tên từng khách. Vì vậy, ta thêm name, nghĩa là tên, vào trong cặp ngoặc tròn ở dòng định nghĩa, nó được gọi là **tham số**. Tham số giống như một ô trống đang chờ được điền. Khi gọi hàm, ta đưa vào một giá trị thật, ví dụ Lan, giá trị đó gọi là **đối số**. Lần gọi đầu, ô trống nhận giá trị Lan. Lần gọi sau, nó nhận giá trị Minh. Cách nhớ rất ngắn: tham số nằm ở chỗ định nghĩa, đối số nằm ở chỗ gọi.

Hình: mã `greet_customer(name)`; ô `name` nhận "Lan" rồi "Minh".

## Phân cảnh 7 – Trả kết quả bằng return
File: `canh07`

> Tiếp theo là cách để hàm trả kết quả. Ta viết hàm calculate cost, tức là tính tiền, với hai tham số: price là giá, quantity là số lượng. Bên trong, hàm nhân hai số với nhau rồi lưu vào total, tức là tổng tiền. Sau đó, lệnh return gửi kết quả ra ngoài. Ta gọi hàm với giá ba mươi nghìn và số lượng là bốn. Hàm tính ra một trăm hai mươi nghìn, và giá trị này thay vào đúng chỗ của lời gọi. Nhờ vậy, ta lưu được nó vào biến cost để dùng tiếp. Các em chú ý thứ tự: đối số thứ nhất đi vào price, đối số thứ hai đi vào quantity. Nếu gọi mà đưa thiếu một đối số, Python báo lỗi và nói rõ đang thiếu tham số nào.

Hình: mã `calculate_cost`; bảng biến `price`, `quantity`, `total`, `cost` điền dần.

## Phân cảnh 8 – In ra khác với trả về
File: `canh08`

> Thế còn lệnh in, nó khác return ở đâu? Lệnh in chỉ đưa chữ ra màn hình cho người xem. Lệnh return thì đưa giá trị lại cho chương trình dùng tiếp. Hàm bên trái chỉ in mà không có return, nên thứ nhận về là None, nghĩa là không có gì. Đem None cộng với năm nghìn tiền giao hàng, Python báo lỗi kiểu dữ liệu. Hàm bên phải dùng return, nên cộng tiếp được, ra một trăm hai mươi lăm nghìn. Quy tắc chung là hàm tính toán thì trả về kết quả, còn việc in để cho bên ngoài làm.

Hình: hai cột mã; cột trái viền đỏ với `TypeError`, cột phải viền xanh với `125000`.

## Phân cảnh 9 – Nhiều lệnh return
File: `canh09`

> Vừa rồi, mỗi hàm chỉ có nhiều nhất một lệnh return. Thật ra một hàm có thể có nhiều hơn thế. Đây là hàm apply discount, tức là áp dụng giảm giá. Nếu tổng từ một trăm nghìn trở lên, hàm trả về chín mươi phần trăm của tổng. Nếu không, hàm trả về nguyên tổng. Gọi với một trăm hai mươi nghìn, điều kiện đúng, hàm trả về một trăm linh tám nghìn rồi dừng ngay, dòng cuối không chạy nữa. Gọi với tám mươi nghìn, điều kiện sai, Python bỏ qua dòng thứ ba và chạy dòng cuối. Các em ghi nhớ: gặp return là hàm **kết thúc ngay**.

Hình: mã `apply_discount`; hai lần gọi, dòng chạy tô sáng, kết quả 108000 và 80000.

## Phân cảnh 10 – Trả về hai giá trị
File: `canh10`

> Nếu cần trả về hai kết quả thì sao? Python cho phép viết nhiều giá trị sau return, cách nhau bằng dấu phẩy. Ví dụ ba bạn chia nhau một hóa đơn một trăm nghìn. Hàm split bill, tức là chia hóa đơn, tính phần của mỗi người bằng phép chia lấy phần nguyên, và phần còn dư bằng phép chia lấy dư. Khi nhận kết quả, ta viết hai biến share và remainder ở bên trái dấu bằng. Biến share nhận ba mươi ba nghìn ba trăm ba mươi ba đồng. Biến remainder nhận một đồng còn dư. Thứ tự nhận phải đúng với thứ tự trả về. Nếu viết ngược, chương trình vẫn chạy nhưng hai con số bị đổi chỗ cho nhau.

Hình: mã `split_bill`; hai ô `share` = 33333 và `remainder` = 1.

## Phân cảnh 11 – Giá trị mặc định
File: `canh11`

> Sang phần tham số, có một cách giúp lời gọi gọn hơn. Phần lớn khách chỉ mua một ly, nên ta đặt sẵn số lượng bằng một ngay ở dòng định nghĩa. Đó là **giá trị mặc định**. Khi gọi mà chỉ đưa giá, hàm tự hiểu số lượng là một. Khi đưa đủ cả hai, giá trị ta đưa vào sẽ thay cho giá trị mặc định. Có một quy định cần nhớ: tham số có giá trị mặc định phải đứng sau tham số không có. Nếu viết ngược lại, Python báo lỗi cú pháp.

Hình: mã `calculate_cost(price, quantity=1)`; hai lời gọi và kết quả; dòng viết ngược bị gạch đỏ.

## Phân cảnh 12 – Đối số theo tên
File: `canh12`

> Còn khi hàm có nhiều tham số thì sao? Hàm make drink, tức là pha đồ uống, nhận tên món, cỡ ly mặc định là vừa, và lượng đường mặc định là một trăm phần trăm. Khách gọi trà đào, cỡ vừa, nhưng chỉ muốn năm mươi phần trăm đường. Nếu chỉ dựa vào vị trí, ta phải ghi lại cả cỡ ly. Thay vào đó, ta ghi thẳng tên tham số: sugar, tức là đường, bằng năm mươi. Cách này gọi là **đối số theo tên**. Người đọc nhìn vào lời gọi là hiểu ngay con số năm mươi có nghĩa gì. Các em lưu ý, đối số theo vị trí viết trước, đối số theo tên viết sau.

Hình: mã `make_drink`; hai cách gọi đặt cạnh nhau; kết quả `Trà đào vừa 50`.

## Phân cảnh 13 – Số lượng đối số tùy ý
File: `canh13`

> Nếu chưa biết trước khách gọi mấy món thì sao? Ta đặt một dấu sao trước tên tham số. Khi đó, hàm nhận bao nhiêu đối số cũng được, và gom tất cả vào một bộ giá trị. Trong hàm, ta dùng vòng lặp đi qua từng giá rồi cộng dồn. Gọi với hai món, tổng là bảy mươi lăm nghìn. Gọi với ba món, tổng là một trăm nghìn, mà không phải sửa lại hàm. Nếu các em mới học, chỉ cần nhận ra dấu sao và hiểu ý nghĩa của nó là đủ.

Hình: mã `add_prices(*prices)`; các ô giá được gom vào một bộ; tổng hiện ra.

## Phân cảnh 14 – Biến cục bộ
File: `canh14`

> Từ đó nảy ra một câu hỏi về biến. Biến total được tạo bên trong hàm, vậy ra ngoài có dùng được không? Câu trả lời là không. Mỗi lần được gọi, hàm có một vùng riêng để chứa biến của nó. Khi hàm chạy xong, vùng riêng đó mất đi, và biến total cũng mất theo. Nếu in biến total ở bên ngoài, Python báo rằng tên này chưa được định nghĩa. Những biến như vậy gọi là **biến cục bộ**. Muốn đưa giá trị ra ngoài, ta dùng return rồi lưu vào một biến khác. Nhờ có vùng riêng, hai hàm dùng trùng tên biến cũng không ảnh hưởng nhau.

Hình: khung "vùng riêng của hàm" chứa `price`, `quantity`, `total`, sau đó mờ đi; dòng `NameError`.

## Phân cảnh 15 – Lỗi sửa biến bên ngoài
File: `canh15`

> Thử sửa một biến bên ngoài từ trong hàm. Chị Mai có biến revenue, tức là doanh thu, ở ngoài, bắt đầu bằng không. Hàm record sale, tức là ghi nhận bán hàng, cộng thêm tiền vào revenue. Nhìn thì hợp lý, nhưng chạy là báo lỗi. Lý do là trong hàm có phép gán cho revenue, nên Python coi đó là biến cục bộ. Biến cục bộ này chưa có giá trị mà đã đem ra cộng, nên lỗi xảy ra. Cách sửa rõ ràng nhất là đưa revenue vào làm tham số, rồi trả về giá trị mới. Khi đó, hàm nhận gì và trả gì đều thấy ngay ở lời gọi.

Hình: mã sai viền đỏ và `UnboundLocalError`; sau đó mã sửa.

## Phân cảnh 16 – Lỗi danh sách mặc định
File: `canh16`

> Đến đây, chúng ta gặp một lỗi rất khó nhận ra. Hàm add item, tức là thêm món, có tham số cart là giỏ hàng, mặc định là một danh sách rỗng. Khách thứ nhất gọi trà đào, giỏ có một món, đúng như mong đợi. Khách thứ hai gọi cà phê, nhưng giỏ lại có cả trà đào của khách trước. Nguyên nhân là danh sách mặc định chỉ được tạo **một lần**, lúc Python đọc dòng định nghĩa. Mọi lời gọi sau đều dùng chung danh sách đó. Cách sửa là đặt mặc định là None, rồi tạo danh sách mới ở bên trong hàm khi cần.

Hình: mã sai và hai giỏ hàng; sau đó mã sửa và hai giỏ riêng.

## Phân cảnh 17 – Ghép các hàm nhỏ
File: `canh17`

> Quay lại quán của chị Mai, ta ghép các hàm lại. Bài toán in hóa đơn được tách thành ba việc nhỏ. Hàm calculate total, tức là tính tổng, đi qua từng món, nhân giá với số lượng rồi cộng dồn. Hàm apply discount nhận tổng và trả về số tiền sau khi giảm. Hàm print bill, tức là in hóa đơn, gọi hai hàm kia, rồi in tên bàn cùng số tiền phải trả. Mỗi hàm chỉ làm một việc, nên đọc tên hàm là đoán được nội dung. Và khi chị Mai đổi mức giảm, ta chỉ sửa đúng **một dòng** trong hàm apply discount. Chia nhỏ như vậy cũng giúp hai người cùng làm: mỗi người viết một hàm, miễn là thống nhất trước đầu vào và đầu ra.

Hình: ba hàm trong một tệp, hàm đang nói được tô sáng; cuối cùng tô dòng tính mức giảm.

## Phân cảnh 18 – Chạy thử từng bước
File: `canh18`

> Giờ ta chạy thử với bàn số một. Bàn này gọi hai ly giá ba mươi nghìn và một ly giá bốn mươi lăm nghìn. Hàm print bill gọi hàm calculate total trước, vì lời gọi này nằm ở trong cùng. Sáu mươi nghìn cộng bốn mươi lăm nghìn, hàm trả về một trăm linh năm nghìn. Giá trị này đi thẳng vào hàm apply discount. Vì lớn hơn một trăm nghìn, kết quả còn chín mươi tư nghìn năm trăm. Sau cùng, màn hình hiện tên bàn kèm số tiền phải trả. Dữ liệu đi qua từng hàm như đi qua từng trạm, và trạm nào cũng kiểm tra riêng được.

Hình: ba trạm nối nhau, giá trị 105000, 94500 và dòng in ra hiện lần lượt.

## Phân cảnh 19 – Kiểm tra hàm
File: `canh19`

> Làm sao biết một hàm chạy đúng? Ta gọi nó với những giá trị đã biết trước đáp án. Với hàm apply discount, ta chọn ba giá trị: dưới mốc, đúng bằng mốc, và trên mốc. Tám mươi nghìn phải giữ nguyên. Đúng một trăm nghìn phải còn chín mươi nghìn. Một trăm hai mươi nghìn phải còn một trăm linh tám nghìn. Lệnh assert sẽ im lặng nếu đúng, và báo lỗi nếu sai. Giá trị **đúng bằng mốc** rất hay bị bỏ sót. Nếu ta viết nhầm thành dấu lớn hơn, chỉ có phép thử này phát hiện ra. Mỗi khi sửa hàm, các em chạy lại cả ba phép thử, chỉ mất vài giây.

Hình: ba dòng `assert` cùng bảng giá trị; dòng 100000 được tô nổi.

## Phân cảnh 20 – Thế nào là hàm tốt
File: `canh20`

> Nhìn lại các ví dụ, một hàm tốt có gì chung? Thứ nhất, tên hàm nói rõ việc nó làm, thường bắt đầu bằng một động từ. Thứ hai, mỗi hàm chỉ làm một việc, và đủ ngắn để đọc trong một màn hình. Thứ ba, hàm nhận dữ liệu qua tham số và trả kết quả bằng return, thay vì âm thầm sửa biến bên ngoài. Thứ tư, ngay dưới dòng định nghĩa có một dòng mô tả, cho biết hàm nhận gì và trả về gì. Khi nhờ AI viết mã, các em cũng dùng bốn điểm này để đánh giá.

Hình: bốn thẻ hiện lần lượt; mã `apply_discount` có dòng mô tả.

## Phân cảnh 21 – Tự luyện
File: `canh21`

> Trước khi kết thúc, mời các em tự làm một bài. Chị Mai muốn tính tiền giao hàng. Đơn từ hai trăm nghìn đồng trở lên thì miễn phí, đơn nhỏ hơn thì thu hai mươi nghìn. Các em viết hàm calculate delivery fee, tức là tính phí giao hàng, nhận vào tổng tiền và trả về phí. Sau đó, các em viết ba phép thử, nhớ có một phép thử đúng bằng mốc hai trăm nghìn. Bây giờ, các em tạm dừng video và tự viết. Còn đây là lời giải để đối chiếu. Hàm chỉ gồm một điều kiện và hai lệnh return, giống hệt cấu trúc của hàm apply discount. Nếu lời giải của các em viết khác một chút mà cả ba phép thử đều đúng thì vẫn đạt.

Hình: đề bài và yêu cầu; sau đó lời giải.

## Phân cảnh 22 – Tổng kết
File: `canh22`

> Tóm lại, các em cần nhớ bốn ý. Một, hàm là khối lệnh có tên, viết một lần và gọi lại nhiều lần. Hai, dữ liệu đi vào qua tham số, kết quả đi ra bằng return. Ba, biến tạo trong hàm chỉ dùng được trong hàm, và đừng lấy danh sách làm giá trị mặc định. Bốn, chia bài toán thành những hàm nhỏ, rồi thử từng hàm với giá trị đúng bằng mốc. Cảm ơn các em đã theo dõi, hẹn gặp lại trong bài học tiếp theo.

Hình: bốn ý tóm tắt hiện lần lượt.

# Kỹ năng sử dụng Figma và Kéo thả Component dựng Giao diện

## 1. Dựng giao diện từ các mảnh có sẵn: vì sao người mới vẫn dễ làm sai?

Đề thi cho bạn tệp Figma có sẵn khung màn hình và các mảnh giao diện (nút, ô tìm kiếm, thẻ, nhãn). Bạn kéo mảnh vào khung, sửa chữ, canh gọn rồi xuất ảnh. Nghe đơn giản, nhưng người mới hay vấp bốn chuyện.

- **Lẫn khung với mảnh gốc.** Sửa nhầm bản gốc, mọi chỗ dùng mảnh đó đổi theo.
- **Thả mảnh ngoài khung.** Trông đủ trên màn hình nhưng ảnh xuất ra thiếu.
- **Mảnh lệch nhau.** Lệch trái, lệch phải, khoảng cách chỗ rộng chỗ hẹp.
- **Xuất ảnh sai.** Quên chọn khung hoặc chọn sai tỷ lệ.

Cả bài dùng một ví dụ: ứng dụng đặt sân cầu lông. Tệp mẫu tên **IT103 - Huong dan Figma** có khung **Man hinh Dat san** (rộng 390, cao 844) và 5 mảnh: `Input/Search`, `Card/Court`, `Badge/Available`, `Button/Primary`, `Button/Secondary`. Sau bài này bạn làm được sáu việc:

- Gọi tên 4 vùng của giao diện Figma.
- Di chuyển, phóng to và chọn đúng đối tượng.
- Kéo component từ Assets vào Frame và nhận ra Instance.
- Sửa chữ, đọc bảng thuộc tính và Swap một Instance.
- Canh thẳng, chia đều khoảng cách, chỉnh Auto layout (Gap, Padding, Fixed, Hug, Fill).
- Ghép màn hình hoàn chỉnh rồi xuất ảnh (Export).

![Ảnh chụp giao diện Figma đã mở tệp mẫu, khung đỏ đánh số bốn vùng: bảng trái, canvas, thanh công cụ và bảng Design.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-01-tong-quan.png)

Hình 1.1: Bốn vùng của giao diện Figma. Vùng 1 là bảng trái, vùng 2 là canvas, vùng 3 là thanh công cụ phía dưới, vùng 4 là bảng Design bên phải.

## 2. Làm quen giao diện Figma, cách di chuyển và nhận biết từng loại lớp

### 2.1. Bốn vùng giao diện

Nhìn lại Hình 1.1. Mỗi vùng có một việc riêng, bạn chỉ cần nhớ vùng nào làm gì.

| Vùng | Nằm ở đâu | Dùng để làm gì |
| :--- | :--- | :--- |
| 1. Bảng trái | Bên trái: cột icon (File, Agents, Assets, Tools, Variables) và bảng bên cạnh. | Tab **File** mở Pages và Layers (danh sách lớp). Tab **Assets** là kho component để kéo ra dùng. |
| 2. Canvas | Vùng xám ở giữa. | Bàn làm việc, nơi kéo thả mảnh vào khung. |
| 3. Toolbar | Thanh nổi ở đáy canvas. | Chọn công cụ: Move, Frame, Rectangle, Pen, Text, Comment. |
| 4. Bảng Design | Bên phải, có thẻ Design và Prototype. | Thuộc tính của thứ đang chọn: vị trí, Auto layout, Export. Góc trên có ô zoom và nút Share. |

Toolbar có sáu công cụ bạn dùng nhiều. Rê chuột lên một nút, đợi khoảng 2 giây, tên và phím tắt hiện ra, như nút Frame trong Hình 2.1.

![Thanh công cụ ở đáy canvas, rê chuột lên nút Frame thấy chú thích Frame F.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-03-thanh-cong-cu.png)

Hình 2.1: Toolbar. Rê chuột lên nút để đọc tên và phím tắt.

1. Move, phím V: chọn và kéo đối tượng.
2. Frame, phím F: vẽ khung mới.
3. Rectangle, phím R: vẽ hình chữ nhật.
4. Pen, phím P: vẽ đường.
5. Text, phím T: gõ chữ.
6. Comment, phím C: để lại ghi chú.

Khi thi bạn chủ yếu dùng **Move**, nút đang sáng xanh. Lỡ bấm công cụ khác thì nhấn `V`.

### 2.2. Di chuyển, phóng to và chọn

Khung màn hình nhỏ nên bạn hay phải phóng lên. Các thao tác dưới đây đã thử thật trên trình duyệt, máy Windows.

| Việc muốn làm | Cách làm | Bạn sẽ thấy |
| :--- | :--- | :--- |
| Xem cả trang | `Shift + 1` | Dòng chữ Zoom to fit hiện ở đáy canvas khoảng 3 giây. |
| Phóng vào thứ đang chọn | `Shift + 2` | Frame 390 x 844 lớn lên, ô zoom ghi 55%. |
| Về cỡ thật | `Shift + 0` | Ô zoom ghi 100%. |
| Chọn một lớp | Nhấp vào lớp trong Layers hoặc vào vật trên canvas. | Vật có viền chọn, bảng Design đổi theo. |
| Chọn nhiều lớp liền nhau | Nhấp lớp đầu, giữ `Shift` rồi nhấp lớp cuối trong Layers. | Bảng Design ghi 3 selected (nếu chọn 3 lớp). |
| Bỏ chọn | `Escape` | Bảng Design quay về mục Page. Có khi phải nhấn vài lần. |
| Hoàn tác | `Ctrl + Z` | Thao tác vừa làm bị rút lại. |

Bảng Design thường dài hơn khung nhìn. Muốn thấy Padding hay Export, cuộn chuột ngay trên bảng bên phải.

### 2.3. Layers: nhận biết Frame, Instance và component gốc

Layers là danh sách mọi thứ trên trang, giống mục lục của bản vẽ. Nhấp mũi tên nhỏ cạnh tên khung để mở các lớp bên trong. Ba loại lớp bạn cần phân biệt, và Figma cho bạn biết bằng biểu tượng:

![Tab File với danh sách Layers: khung Man hinh Dat san mở ra thấy bốn Instance, bên dưới là năm component gốc.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-02-file-layers.png)

Hình 2.2: Layers khi mở khung Man hinh Dat san.

1. Pages: danh sách trang của tệp, ở đây là trang Thuc hanh.
2. Frame có biểu tượng Auto layout (hình khung có vạch).
3. Instance: biểu tượng hình thoi rỗng, nằm thụt vào bên trong Frame.
4. Component gốc: biểu tượng hình thoi đặc màu tím, nằm ngoài Frame.

### 2.4. Vì sao Instance khác component gốc

Component gốc là **khuôn**. Instance là **bản đúc** từ khuôn đó. Bạn kéo bao nhiêu lần từ Assets thì có bấy nhiêu Instance, tất cả nối với một khuôn. Sửa khuôn thì mọi bản đúc đổi theo. Sửa riêng một bản đúc (đổi chữ, đổi kiểu nút) thì chỉ bản đó đổi.

*Hình 2.3: Một component gốc nối với nhiều Instance.*

> **Quy tắc khi thi:** kéo từ **Assets**, sửa trên **Instance** bên trong Frame, không động vào component gốc.

## 3. Sáu bước dựng màn hình đặt sân từ component có sẵn

> Chuẩn bị tài khoản Figma
>
> - Gói miễn phí **Starter** cho tạo tối đa 3 file thiết kế, mỗi file tối đa 3 trang (Page).
> - Hết hạn mức file thì không cần tạo file mới: mở tệp mẫu, nhấn **Ctrl+A** để chọn hết, **Ctrl+C** để sao chép, rồi mở một file có sẵn của bạn và nhấn **Ctrl+V** để dán.
> - Sinh viên nên đăng ký **Figma for Education**. Gói này miễn phí cho người học, xác minh bằng email trường hoặc giấy tờ sinh viên.
> - Tài khoản Education có các tính năng của gói trả phí, trong đó có nhiều Mode cho Variables mà bạn sẽ dùng ở Session 06.
> - Đăng ký tại trang [Figma for Education](https://www.figma.com/education/).

> Mở tệp Figma mẫu để làm theo
>
> Tệp **IT103 - Huong dan Figma** được chia sẻ ở chế độ chỉ xem (View): bạn mở được để quan sát và đối chiếu với các hình trong bài. Muốn tự thao tác, nhấn **Open in Figma** hoặc dùng bản của riêng mình.
>
> [Mở tệp Figma mẫu](https://www.figma.com/design/LEjAWMkvA5tZ4ebEeH2AXd/IT103---Huong-dan-Figma?node-id=0-1)

### 3.1. Kéo component từ Assets vào Frame

Mục tiêu: đưa nút đặt sân vào khung bằng cách kéo, không vẽ lại.

> **Yêu cầu bài toán:** khung **Man hinh Dat san** đang có ô tìm kiếm, thẻ sân, nhãn Còn trống và nút Xem sân trống. Thêm nút `Button/Primary`.

1. Ở cột icon bên trái, nhấn **Assets** (hình tròn có dấu cộng). Bạn sẽ thấy ô **Search in this library**.
2. Nhấn thẻ **Created in this file**. Bạn sẽ thấy 5 ô: Available, Primary, Secondary, Court, Search. Tên chỉ là phần sau dấu gạch chéo, nên `Button/Primary` hiện là **Primary**.
3. Nếu có hộp gợi ý **Reuse components across files**, đóng bằng dấu X, không nâng cấp.
4. Giữ chuột trái vào ô **Primary**, kéo sang canvas, thả vào vùng trống trong khung. Khung hiện viền tím nét đứt.
5. Nhấn lại tab **File**. Layers có dòng `Button/Primary` mới thụt vào trong Frame, nút có nhãn 160 x 48.

![Tab Assets với thư viện Created in this file, năm ô component và khung Man hinh Dat san trên canvas.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-04-assets.png)

Hình 3.1: Tab Assets. Kéo ô Primary vào vùng trống của khung (số 5).

1. Tab Assets.
2. Ô tìm kiếm.
3. Thẻ Created in this file.
4. Ô component Primary.
5. Vùng trống của Frame.

![Sau khi thả, Layers có dòng Button/Primary thụt vào trong Frame, nút mới được chọn với nhãn 160 x 48.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-05-keo-tha-vao-frame.png)

Hình 3.2: Kết quả sau khi thả. Instance nằm trong Frame, component gốc vẫn ở cấp ngoài.

1. Instance vừa thả.
2. Dòng Instance trong Frame.
3. Component gốc, ở cấp ngoài.
4. Frame viền tím nét đứt.

Frame của bài có Auto layout nên Figma tự xếp mảnh mới theo hướng dọc, Gap 16. Bạn không phải canh bằng tay.

> **Kiểm tra bạn làm đúng chưa:**
>
> - Layers có thêm một dòng hình thoi rỗng, thụt vào dưới Man hinh Dat san.
> - Component gốc ở cấp ngoài vẫn còn.

### 3.2. Sửa chữ và đọc thuộc tính của Instance

Mục tiêu: đổi chữ trên nút mà không đụng vào component gốc.

> **Yêu cầu bài toán:** nút vừa kéo ghi **Đặt sân**. Đổi thành **Đặt sân ngay**.

1. Nhấp vào nút trong khung. Đầu bảng Design hiện tên **Primary** và dòng **From this file**.
2. Rê chuột lên hình thoi cạnh **From this file**, đợi 2 giây. Chú thích **Go to main component** (đi tới component gốc) hiện ra. Chỉ xem, đừng sửa ở đó.
3. Nhấn `Shift + 0` để về 100%.
4. Nhấp đúp lần 1 vào chữ trên nút. Layers hiện lớp chữ **Đặt sân** bên trong Instance: bạn mới chọn lớp con.
5. Nhấp đúp lần 2. Khung chữ viền xanh hiện ra, gõ **Đặt sân ngay**.
6. Nhấn `Escape` để thoát, có khi phải nhấn vài lần.

![Bảng Design của Instance Primary với dòng From this file và chú thích Go to main component.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-06-instance-properties.png)

Hình 3.3: Chọn một Instance. Bảng Design cho biết nó đến từ component nào.

1. Tên component.
2. Đi tới component gốc.
3. Instance đang chọn.
4. Dòng Instance trong Layers.

![Đang sửa chữ trong nút Primary ở mức zoom 100%, khung chữ viền xanh.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-07-sua-chu.png)

Hình 3.4: Sửa chữ trong Instance ở zoom 100%.

1. Chữ đang sửa.
2. Lớp chữ trong Layers.
3. Tên ở đầu bảng Design.
4. Ô zoom 100%.

> **Lưu ý:** tên lớp chữ trong Layers vẫn là Đặt sân sau khi đổi. Tên lớp không đổi theo nội dung.

> **Kiểm tra bạn làm đúng chưa:**
>
> - Nút ghi Đặt sân ngay.
> - Bạn chỉ sửa trong Instance, dòng thụt vào trong Frame.

### 3.3. Swap instance: đổi kiểu nút nhưng giữ chỗ

Mục tiêu: đổi nút viền (Secondary) thành nút nền xanh (Primary), không xóa rồi kéo lại.

> **Yêu cầu bài toán:** nút **Xem sân trống** đang là **Secondary**. Cần nó mang kiểu **Primary**.

1. Nhấp nút **Xem sân trống**. Nút có viền chọn và nhãn 160 x 48.
2. Ở đầu bảng Design, nhấp tên **Secondary** có mũi tên nhỏ. Không cần chuột phải. Hộp **Swap instance** mở ra.
3. Bạn thấy ô tìm kiếm, bộ lọc **Created in this file** và thư mục **Button** gồm **Primary**, **Secondary**. Secondary có viền xanh vì là bản đang dùng.
4. Nhấp **Primary**. Muốn đóng hộp mà không đổi, nhấp dấu X ở góc trên phải hộp.
5. Nhìn lại chữ trên nút. Chữ chưa đúng thì sửa như ở 3.2.

![Hộp Swap instance mở ra với ô tìm kiếm, thư mục Button có Primary và Secondary, Secondary đang được chọn.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-08-swap-instance.png)

Hình 3.5: Hộp Swap instance.

1. Instance đang chọn.
2. Tên component, nhấp để mở hộp.
3. Ô tìm kiếm.
4. Primary, kiểu muốn đổi sang.
5. Secondary, bản hiện tại.

> **Kiểm tra bạn làm đúng chưa:**
>
> - Tên ở đầu bảng Design đổi từ Secondary sang Primary.
> - Nút vẫn nằm đúng chỗ cũ trong khung.

### 3.4. Canh thẳng và chia đều khoảng cách

Mục tiêu: làm các mảnh thẳng hàng. Mảnh đứng tự do và mảnh trong khung Auto layout canh theo hai cách khác nhau.

> **Yêu cầu bài toán:** ba mảnh `Input/Search`, `Button/Secondary`, `Button/Primary` đứng tự do trên trang Thuc hanh, cạnh trái lệch nhau. Canh cho cạnh trái thẳng hàng.

1. Trong Layers, nhấp dòng `Input/Search`, giữ `Shift` rồi nhấp dòng `Button/Primary`. Bảng Design ghi **3 selected**.
2. Nhấn `Shift + 2` để phóng vào ba mảnh.
3. Ở mục **Position**, hàng **Alignment** có 6 nút: Align left, Align horizontal centers, Align right, Align top, Align vertical centers, Align bottom. Nhấp **Align left**. Cạnh trái ba mảnh thẳng hàng, ô X ghi cùng một số.
4. Có nút **Combine as variants** ngay bên dưới. Đừng nhấn.

![Ba component được chọn cùng lúc, bảng Design hiện 3 selected và hàng Alignment có 6 nút.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-09-canh-thang.png)

Hình 3.6: Chọn ba mảnh để canh thẳng.

1. Dòng 3 selected.
2. Hàng Alignment.
3. Ba mảnh trên canvas.
4. Ba dòng đang chọn.
5. Combine as variants, không nhấn.

> **Mảnh nằm trong khung Auto layout:** hàng Alignment bị mờ. Khi đó khoảng cách giữa các mảnh do ô **Gap** của khung quyết định: Gap 16 nghĩa là hai mảnh liền nhau luôn cách 16, tức chia đều. Căn lề thì đổi **Alignment** và **Padding** của khung (xem 3.5).

> **Kiểm tra bạn làm đúng chưa:**
>
> - Cạnh trái ba mảnh thẳng một đường.
> - Ô X của ba mảnh ghi cùng một giá trị.

### 3.5. Auto layout và ba chế độ Resizing

Mục tiêu: đọc bảng Auto layout của khung và chọn đúng cách thẻ sân giãn theo khung.

> **Yêu cầu bài toán:** khung **Man hinh Dat san** rộng 390, lề trái và phải mỗi bên 16. Thẻ `Card/Court` phải rộng bằng phần còn lại: 390 - 32 = 358.

**Phần A: đọc bảng Auto layout của khung.**

1. Nhấp tên khung **Man hinh Dat san** trong Layers, nhấn `Shift + 2`. Cuộn chuột trên bảng Design xuống khoảng 2 nấc tới mục **Auto layout**.
2. **Flow**: hướng xếp. Vertical (dọc, đang chọn), Horizontal (ngang), Grid (lưới). **Dimensions**: W 390, H 844.
3. **Alignment**: lưới 9 ô, chọn mảnh bám góc nào (đang bám góc trên trái). **Gap** 16: khoảng cách giữa hai mảnh liền nhau. **Padding** 16 và 16: lề hai bên và lề trên dưới.

![Bảng Design của khung Man hinh Dat san, mục Auto layout với Flow, Dimensions, Alignment, Gap, Padding.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-10-auto-layout.png)

Hình 3.7: Mục Auto layout của khung.

1. Khung đang chọn.
2. Flow.
3. Dimensions.
4. Alignment.
5. Gap.
6. Padding.

**Phần B: chọn cách thẻ giãn theo khung.**

1. Nhấp dòng `Card/Court` thụt vào trong Frame. Cuộn bảng Design lên đầu, tìm hàng **Resizing** ghi W 358.
2. Nhấp mũi tên cạnh số 358. Menu hiện **Fixed width (358)**, **Hug contents**, **Fill container**, Add min width, Add max width.
3. Chọn **Fill container**. Trên canvas, hai mũi tên đỏ hai bên thẻ cho biết thẻ giãn kín bề ngang khung.

![Menu Resizing của thẻ Card/Court với Fixed width, Hug contents, Fill container đang được chọn.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-11-resizing.png)

Hình 3.8: Menu Resizing của phần tử nằm trong khung Auto layout.

1. Thẻ đang chọn.
2. Fixed width: khóa số đo.
3. Hug contents: ôm vừa nội dung.
4. Fill container: giãn kín khung.

> **Kiểm tra bạn làm đúng chưa:**
>
> - Menu Resizing có dấu tích ở Fill container.
> - Đổi cỡ khung thì thẻ đi theo, không để lại khoảng trống.

### 3.6. Hoàn thiện màn hình và Export

Mục tiêu: có màn hình đúng yêu cầu rồi xuất thành ảnh PNG.

> **Yêu cầu bài toán:** bốn mảnh từ trên xuống: `Input/Search`, `Card/Court`, `Badge/Available`, `Button/Primary` (chữ **Đặt sân ngay**), canh trái đều. Xuất PNG tỷ lệ 2x.

1. Khung còn nút thừa không có trong đề (như Xem sân trống)? Nhấp dòng nút đó trong Layers, nhấn `Delete`.
2. Đếm Layers: bốn dòng hình thoi rỗng thụt vào dưới **Man hinh Dat san**. Đối chiếu Hình 3.9.
3. Nhấp tên khung trong Layers để chọn cả khung, không chọn mảnh bên trong. Bảng Design phải hiện kích thước 390 x 844.
4. Cuộn bảng Design xuống mục **Export**, nhấn dấu **+** bên phải chữ Export để thêm một dòng.
5. Nhấp ô tỷ lệ (đang là 1x). Menu hiện 0.5x đến 4x, 512w, 512h (Hình 3.11). Chọn **2x**, định dạng **PNG**.
6. Nhấn nút **Export Man hinh Dat san**. Figma tải một tệp ảnh về máy, thường vào thư mục tải xuống của trình duyệt.

![Màn hình hoàn chỉnh gồm ô tìm kiếm, thẻ sân, nhãn Còn trống và nút Đặt sân ngay, canh trái đều.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-13-man-hinh-hoan-chinh.png)

Hình 3.9: Màn hình hoàn chỉnh. Bốn mảnh nằm trong khung và canh trái đều.

1. Input/Search.
2. Card/Court.
3. Badge/Available.
4. Button/Primary.

![Mục Export ở cuối bảng Design với dòng 2x PNG và nút Export Man hinh Dat san.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-12-export.png)

Hình 3.10: Mục Export của khung.

1. Khung đang chọn.
2. Tiêu đề Export.
3. Ô tỷ lệ và PNG.
4. Nút Export.

![Menu tỷ lệ xuất với các lựa chọn từ 0.5x đến 512h.](https://rikkeiedu-storage.s3.ap-southeast-2.amazonaws.com/uploads/it103/S04_L04/fig-14-ti-le-xuat.png)

Hình 3.11: Menu tỷ lệ xuất. Số 1 chỉ vào 2x.

> **Kiểm tra bạn làm đúng chưa:**
>
> - Layers có đúng bốn Instance trong khung.
> - Dòng Export ghi 2x và PNG.

## 4. Lỗi thường gặp và cách sửa

### 4.1. Ma trận làm sai, dấu hiệu và cách sửa

| Làm sai | Dấu hiệu bạn sẽ thấy | Cách sửa |
| :--- | :--- | :--- |
| Sửa nhầm component gốc | Dòng chọn có hình thoi đặc màu tím, nằm ngoài Frame. Các mảnh khác cùng component cũng đổi. | `Ctrl + Z`, rồi làm lại trên dòng hình thoi rỗng trong Frame. |
| Thả mảnh từ Assets ra ngoài Frame | Dòng Instance mới ở cấp ngoài, không thụt vào dưới Frame. | `Ctrl + Z`, kéo lại vào vùng trống của khung. |
| Nhấp đúp một lần rồi gõ chữ | Chữ không đổi, vì mới chọn lớp chữ. | Nhấp đúp lần 2, khung chữ có viền xanh. |
| Để Fixed width khi cần Fill container | Menu Resizing ghi Fixed width (358). Đổi cỡ khung, thẻ không giãn theo. | Chọn **Fill container**. |
| Canh mảnh nằm trong khung Auto layout | Hàng Alignment bị mờ. | Đổi **Alignment**, **Gap**, **Padding** của khung. |
| Nhấn Combine as variants | Nút hiện khi chọn nhiều component. Bấm nhầm là component bị gộp. | Không nhấn. Lỡ nhấn thì `Ctrl + Z`. |
| Xuất ảnh khi chưa chọn khung | Bảng Design chỉ hiện mục Page. | Nhấp tên khung trong Layers, cuộn xuống Export, đặt 2x. |
| Không thấy Padding hay Export | Bảng Design bị cắt ở đáy. | Cuộn chuột trên bảng bên phải. |

### 4.2. Muốn làm việc gì thì dùng gì

| Muốn làm | Dùng | Không dùng |
| :--- | :--- | :--- |
| Thêm một nút | Kéo từ Assets vào Frame | Sao chép component gốc |
| Đổi chữ trên nút | Nhấp đúp hai lần vào Instance | Sửa ở component gốc |
| Đổi kiểu nút | Swap instance | Xóa rồi kéo lại |
| Cho các mảnh trong khung đều nhau | Gap và Padding của khung | Nhập X, Y từng mảnh |

## 5. Tóm tắt, bảng phím tắt và tự kiểm tra

### 5.1. Tóm tắt

- Giao diện có 4 vùng: bảng trái, canvas, toolbar, bảng Design.
- Chỉ sửa trên Instance nằm trong Frame, không sửa component gốc.
- Kéo từ Assets vào vùng trống của Frame. Đổi kiểu bằng Swap instance.
- Mảnh tự do canh bằng Alignment. Mảnh trong khung chỉnh bằng Auto layout của khung.
- Chọn khung trước khi Export, tỷ lệ 2x, định dạng PNG.

### 5.2. Bảng phím tắt đã thử

| Phím | Tác dụng |
| :--- | :--- |
| `V`, `F`, `R`, `P`, `T`, `C` | Move, Frame, Rectangle, Pen, Text, Comment |
| `Shift + 1` | Zoom to fit: xem cả trang |
| `Shift + 2` | Zoom to selection: phóng vào thứ đang chọn |
| `Shift + 0` | Về 100% |
| `Escape` | Bỏ chọn, thoát chế độ gõ chữ |
| `Ctrl + Z` | Hoàn tác |
| `Delete` | Xóa thứ đang chọn |
| `Ctrl + D` | Nhân bản, bản sao nằm trong Frame sau bản gốc |
| `Shift + A` | Bọc thứ đang chọn vào Frame mới có Auto layout |
| `Ctrl + G`, `Ctrl + Shift + G` | Gom nhóm, bỏ nhóm |
| `Ctrl + Shift + H` | Ẩn lớp, nhấn lại để hiện |
| Shift + nhấp trong Layers | Chọn một dải lớp liền nhau |
| Nhấp đúp hai lần vào chữ của Instance | Lần 1 chọn lớp chữ, lần 2 vào chế độ gõ |

### 5.3. Tài liệu và bước tiếp theo

- [Tệp Figma mẫu IT103 - Huong dan Figma (chỉ xem)](https://www.figma.com/design/LEjAWMkvA5tZ4ebEeH2AXd/IT103---Huong-dan-Figma?node-id=0-1)
- [Figma Help Center: Guide to components in Figma](https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma)
- [Figma Help Center: Explore auto layout properties](https://help.figma.com/hc/en-us/articles/360040451373-Explore-auto-layout-properties)

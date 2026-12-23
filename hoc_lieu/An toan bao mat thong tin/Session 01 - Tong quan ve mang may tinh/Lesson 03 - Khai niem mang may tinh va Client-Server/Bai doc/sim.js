/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm bước truy cập https://tour.saobien.example từ PC-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "1. DNS", sub: "tên miền ra địa chỉ" },
  { label: "2. Kết nối", sub: "tới cổng 443" },
  { label: "3. Bắt tay TLS", sub: "thống nhất mã hóa" },
  { label: "4. HTTP request", sub: "trình duyệt hỏi" },
  { label: "5. HTTP response", sub: "Nginx trả lời" }
];
var SIM_DATA = {
  ok: {
    name: "Mọi thứ hoạt động",
    frames: [
      { cur: -1, done: [], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Địa chỉ đích", "chưa biết"], ["Trang hiển thị", "chưa có"]], msg: "Chị Lan gõ https://tour.saobien.example. Bộ nhớ đệm DNS của PC-01 chưa có tên miền này." },
      { cur: 0, done: [], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Địa chỉ đích", "192.168.10.10 (bản ghi A)"], ["Trang hiển thị", "chưa có"]], msg: "Bước 1: PC-01 hỏi DNS và nhận bản ghi A: 192.168.10.10. Kết quả được lưu vào bộ nhớ đệm." },
      { cur: 1, done: [0], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Địa chỉ đích", "192.168.10.10, cổng 443"], ["Trang hiển thị", "chưa có"]], msg: "Bước 2: trình duyệt kết nối tới 192.168.10.10, cổng TCP/443. Nginx đang nhận ở cổng này nên kết nối được chấp nhận." },
      { cur: 2, done: [0, 1], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Địa chỉ đích", "192.168.10.10, cổng 443"], ["Bảo vệ", "TLS 1.3"], ["Trang hiển thị", "chưa có"]], msg: "Bước 3: vì dùng HTTPS, hai bên bắt tay TLS để thống nhất cách mã hóa trước khi gửi nội dung." },
      { cur: 3, done: [0, 1, 2], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Thông điệp", "Request: cho tôi trang danh sách tour"], ["Bảo vệ", "TLS 1.3"], ["Trang hiển thị", "chưa có"]], msg: "Bước 4: trình duyệt (client) gửi HTTP request qua kết nối đã được bảo vệ." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Client", "Trình duyệt trên PC-01"], ["Server", "Nginx trên SRV-01"], ["Thông điệp", "Response: 200 OK"], ["Bảo vệ", "TLS 1.3"], ["Trang hiển thị", "Danh sách 8 tour"]], msg: "Bước 5: Nginx (server) trả HTTP response 200 OK kèm nội dung. Trình duyệt hiển thị 8 tour." }
    ]
  },
  cache: {
    name: "Mở lại trang lần hai (đã có bộ nhớ đệm DNS)",
    frames: [
      { cur: -1, done: [], rows: [["Bộ nhớ đệm DNS", "tour.saobien.example = 192.168.10.10"], ["Trang hiển thị", "chưa có"]], msg: "Mười phút sau chị Lan mở lại trang. Bộ nhớ đệm của PC-01 vẫn giữ kết quả phân giải." },
      { cur: -1, done: [0], rows: [["Bộ nhớ đệm DNS", "dùng lại 192.168.10.10"], ["Truy vấn DNS gửi đi", "0"], ["Trang hiển thị", "chưa có"]], msg: "Bước 1 được bỏ qua: đã có kết quả phù hợp trong bộ nhớ đệm nên không gửi truy vấn DNS." },
      { cur: 1, done: [0], rows: [["Địa chỉ đích", "192.168.10.10, cổng 443"], ["Truy vấn DNS gửi đi", "0"], ["Trang hiển thị", "chưa có"]], msg: "Bước 2: kết nối tới 192.168.10.10, cổng TCP/443." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ đích", "192.168.10.10, cổng 443"], ["Bảo vệ", "TLS 1.3"], ["Trang hiển thị", "chưa có"]], msg: "Bước 3: bắt tay TLS." },
      { cur: 3, done: [0, 1, 2], rows: [["Thông điệp", "Request: cho tôi trang danh sách tour"], ["Bảo vệ", "TLS 1.3"], ["Trang hiển thị", "chưa có"]], msg: "Bước 4: gửi HTTP request." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Thông điệp", "Response: 200 OK"], ["Truy vấn DNS gửi đi", "0"], ["Trang hiển thị", "Danh sách 8 tour"]], msg: "Bước 5: nhận HTTP response. Bốn bước còn lại vẫn diễn ra đầy đủ, chỉ bước DNS được rút ngắn." }
    ]
  },
  nodns: {
    name: "Tên miền chưa có bản ghi DNS",
    frames: [
      { cur: -1, done: [], rows: [["Tên miền", "www.saobien.example"], ["Bản ghi A", "chưa được tạo"], ["Trang hiển thị", "chưa có"]], msg: "Một khách hàng gõ https://www.saobien.example khi công ty chưa tạo bản ghi A cho tên miền này." },
      { cur: -1, done: [], fail: [0], rows: [["Tên miền", "www.saobien.example"], ["Trả lời của DNS", "không tìm thấy tên miền"], ["Địa chỉ đích", "không có"], ["Trang hiển thị", "Lỗi: không tìm thấy địa chỉ của máy chủ"]], msg: "Bước 1 thất bại: DNS không có bản ghi nào. Trình duyệt không biết phải kết nối tới đâu nên dừng tại đây." },
      { cur: -1, done: [], fail: [0], rows: [["Bước 2 đến 5", "không diễn ra"], ["Máy chủ 198.51.100.40", "vẫn chạy Nginx bình thường"], ["Cách sửa", "tạo bản ghi A trỏ về 198.51.100.40"]], msg: "Máy chủ web không hỏng. Yêu cầu chưa từng tới được nó vì thiếu bước phân giải tên miền." }
    ]
  },
  down: {
    name: "Nginx đã dừng trên SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["SRV-01", "máy vẫn bật"], ["Nginx", "đã dừng sau lần cập nhật"], ["Trang hiển thị", "chưa có"]], msg: "Chị Lan gõ https://tour.saobien.example trong lúc Nginx trên SRV-01 đã dừng." },
      { cur: 0, done: [], rows: [["Địa chỉ đích", "192.168.10.10 (bản ghi A)"], ["Nginx", "đã dừng"], ["Trang hiển thị", "chưa có"]], msg: "Bước 1 vẫn đạt: DNS trả về 192.168.10.10. DNS không biết phần mềm server có đang chạy hay không." },
      { cur: -1, done: [0], fail: [1], rows: [["Địa chỉ đích", "192.168.10.10, cổng 443"], ["Phần mềm nhận ở cổng 443", "không có"], ["Trang hiển thị", "Lỗi: kết nối bị từ chối"]], msg: "Bước 2 thất bại: SRV-01 nhận được yêu cầu kết nối nhưng không phần mềm nào nhận ở cổng 443, nên máy từ chối." },
      { cur: -1, done: [0], fail: [1], rows: [["Bước 3 đến 5", "không diễn ra"], ["Cách sửa", "khởi động lại Nginx"], ["Sau khi sửa", "trang hiện đủ 8 tour"]], msg: "Máy chủ bật chưa có nghĩa là dịch vụ đang chạy. Chị Hạnh khởi động lại Nginx, cả năm bước đạt." }
    ]
  }
};

/* ===== Bộ máy mô phỏng dùng chung (không sửa khi làm lesson khác) ===== */
var simFrames = [];
var simIndex = 0;
var simTimer = null;

function simEsc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function simRender() {
  var fr = simFrames[simIndex];
  var done = fr.done || [], fail = fr.fail || [], ok = fr.ok || [];
  var h = "";
  for (var i = 0; i < SIM_NODES.length; i++) {
    var cls = "sim-cell";
    if (fail.indexOf(i) >= 0) cls += " fail";
    else if (ok.indexOf(i) >= 0) cls += " found";
    else if (i === fr.cur) cls += " current";
    else if (done.indexOf(i) >= 0) cls += " visited";
    h += '<div class="' + cls + '">' + simEsc(SIM_NODES[i].label) + '<span class="sim-node-label">' + simEsc(SIM_NODES[i].sub || "") + "</span></div>";
  }
  document.getElementById("sim-nodes").innerHTML = h;
  var r = "";
  for (var k = 0; k < fr.rows.length; k++) {
    r += '<tr><td class="px-3 py-2 font-semibold text-slate-700 w-2/5">' + simEsc(fr.rows[k][0]) + '</td><td class="px-3 py-2 text-slate-800">' + simEsc(fr.rows[k][1]) + "</td></tr>";
  }
  document.getElementById("sim-rows").innerHTML = r;
  document.getElementById("sim-console").textContent = fr.msg;
  document.getElementById("sim-badge").textContent = "Bước " + simIndex + "/" + (simFrames.length - 1);
}

function simStep(delta) {
  var next = simIndex + delta;
  if (next < 0 || next >= simFrames.length) { simStop(); return; }
  simIndex = next;
  simRender();
  if (simIndex === simFrames.length - 1) simStop();
}

function simStop() {
  if (simTimer) { clearInterval(simTimer); simTimer = null; }
  var btn = document.getElementById("sim-btn-auto");
  if (btn) btn.innerHTML = '<i class="ph-bold ph-play"></i> Tự động chạy';
}

function simToggleAuto() {
  if (simTimer) { simStop(); return; }
  if (simIndex >= simFrames.length - 1) { simIndex = 0; simRender(); }
  var ms = parseInt(document.getElementById("sim-speed").value, 10);
  simTimer = setInterval(function () { simStep(1); }, ms);
  document.getElementById("sim-btn-auto").innerHTML = '<i class="ph-bold ph-pause"></i> Tạm dừng';
}

function simSetSpeed() { if (simTimer) { simStop(); simToggleAuto(); } }

var simReady = false;

function simInit() {
  if (simReady) return;
  var sel = document.getElementById("sim-op");
  var o = "";
  for (var key in SIM_DATA) o += '<option value="' + key + '">' + simEsc(SIM_DATA[key].name) + "</option>";
  sel.innerHTML = o;
  document.getElementById("sim-nodes-title").textContent = SIM_TITLES.nodes;
  document.getElementById("sim-table-title").textContent = SIM_TITLES.table;
  simReady = true;
}

/* Trang gọi simReset() khi tải xong (ks26_page.js). */
function simReset() {
  simInit();
  simStop();
  simFrames = SIM_DATA[document.getElementById("sim-op").value].frames;
  simIndex = 0;
  simRender();
}

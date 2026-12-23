/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các bên tham gia (hàng chờ giả định 4 chỗ để dễ theo dõi)", table: "Segment và trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "cổng nguồn 51001" },
  { label: "SRV-01", sub: "cổng 443" },
  { label: "Hàng chờ", sub: "kết nối dở dang của SRV-01" },
  { label: "Nguồn lạ", sub: "SYN không hoàn tất" },
  { label: "PC-02", sub: "khách thật" }
];
var SIM_DATA = {
  full: {
    name: "Bắt tay đầy đủ giữa PC-01 và SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["Kết nối", "PC-01:51001 tới SRV-01:443"], ["Trạng thái", "chưa có kết nối"], ["Hàng chờ", "0/4 chỗ đã dùng"]], msg: "Chị Lan mở trang đặt tour trên PC-01. Trước khi gửi dữ liệu, TCP phải mở kết nối bằng ba bước." },
      { cur: 0, done: [], rows: [["Segment 1, PC-01 gửi", "cờ SYN"], ["SEQ", "100 (số khởi đầu của PC-01)"], ["ACK", "không dùng, cờ ACK tắt"], ["Hàng chờ", "0/4 chỗ đã dùng"]], msg: "Bước 1: PC-01 bật cờ SYN và gửi số thứ tự khởi đầu 100 để xin mở kết nối." },
      { cur: 1, done: [0, 2], rows: [["Segment 2, SRV-01 gửi", "cờ SYN và ACK"], ["SEQ", "300 (số khởi đầu của SRV-01)"], ["ACK", "101 = 100 + 1, vì SYN chiếm một số"], ["Hàng chờ", "1/4: PC-01:51001, chờ ACK = 301"]], msg: "Bước 2: SRV-01 đồng ý, gửi số khởi đầu 300 và xác nhận SYN của PC-01. Từ lúc này SRV-01 giữ một mục trong hàng chờ để nhớ kết nối dở dang." },
      { cur: 0, done: [1], ok: [2], rows: [["Segment 3, PC-01 gửi", "cờ ACK"], ["SEQ", "101"], ["ACK", "301 = 300 + 1"], ["Hàng chờ", "0/4: mục của PC-01 được trả chỗ"], ["Trạng thái", "kết nối được thiết lập"]], msg: "Bước 3: PC-01 xác nhận SYN của SRV-01. ACK = 301 khớp với số SRV-01 đã nhớ, kết nối được thiết lập và chỗ trong hàng chờ được trả lại." },
      { cur: -1, done: [], ok: [0, 1], rows: [["Dữ liệu đầu tiên, PC-01 gửi", "500 byte"], ["SEQ", "101, vì ACK ở bước 3 không chiếm số"], ["SRV-01 trả ACK", "601 = 101 + 500"]], msg: "PC-01 gửi dữ liệu đầu tiên với SEQ = 101. Đây là dữ liệu nên ACK = SEQ + số byte, không cộng thêm 1." }
    ]
  },
  flood: {
    name: "Hàng chờ đầy do nhiều SYN không hoàn tất",
    frames: [
      { cur: -1, done: [], rows: [["Hàng chờ của SRV-01", "0/4 chỗ đã dùng (giả định để minh họa)"], ["Máy chủ thật", "có nhiều chỗ hơn, nhưng vẫn có giới hạn"]], msg: "Giả định hàng chờ của SRV-01 chỉ có 4 chỗ để dễ theo dõi. Cơ chế giống hệt với hàng chờ lớn hơn." },
      { cur: 3, done: [], rows: [["SYN đến", "2 segment từ 2 địa chỉ nguồn lạ"], ["SRV-01 làm", "gửi SYN + ACK, giữ 2 mục chờ"], ["ACK bước 3 về", "0"], ["Hàng chờ", "2/4 chỗ đã dùng"]], msg: "Mỗi SYN làm SRV-01 gửi SYN + ACK và giữ một mục chờ. Địa chỉ nguồn lạ không bao giờ trả ACK bước 3." },
      { cur: 3, done: [1], fail: [2], rows: [["SYN đến thêm", "2 segment, vẫn không có ACK bước 3"], ["Hàng chờ", "4/4, đầy"], ["Mục cũ", "chưa hết thời gian chờ"]], msg: "Thêm hai SYN nữa, hàng chờ đầy. Các mục này chỉ được trả chỗ khi hết thời gian chờ." },
      { cur: 4, done: [3], fail: [2, 4], rows: [["PC-02 gửi", "SYN, SEQ = 5000"], ["Hàng chờ", "4/4, đầy"], ["Kết quả", "SYN của PC-02 bị bỏ, không có SYN + ACK"]], msg: "Khách thật trên PC-02 xin mở kết nối nhưng hàng chờ không còn chỗ. Trang đặt tour quay mãi trên máy của khách." },
      { cur: -1, done: [3], fail: [2, 4], rows: [["Hết thời gian chờ", "2 mục cũ được trả chỗ"], ["SYN lạ mới đến", "2 segment, chiếm ngay 2 chỗ vừa trả"], ["Hàng chờ", "lại 4/4"], ["Kết luận", "từ chối dịch vụ (DoS); nhiều máy phân tán là DDoS"]], msg: "SYN lạ đến nhanh hơn tốc độ mục cũ hết hạn nên hàng chờ luôn đầy. Đây là SYN flooding gây từ chối dịch vụ." }
    ]
  },
  cookies: {
    name: "SRV-01 bật SYN cookies khi hàng chờ đầy",
    frames: [
      { cur: -1, done: [], fail: [2], rows: [["Hàng chờ", "4/4, đầy"], ["Cơ chế mới", "SYN cookies"], ["Cách làm", "không giữ mục chờ, mã hóa thông tin kết nối vào SEQ của SYN + ACK"]], msg: "Hàng chờ vẫn đầy, nhưng SRV-01 đã bật SYN cookies nên không cần thêm mục chờ cho SYN mới." },
      { cur: 3, done: [1], fail: [2], rows: [["SYN lạ đến", "SRV-01 trả SYN + ACK"], ["SEQ của SRV-01", "tính từ thông tin kết nối và khóa bí mật"], ["Mục chờ được thêm", "0"]], msg: "Nguồn lạ không trả ACK bước 3, nhưng SRV-01 không giữ gì cho nó nên không mất chỗ nào." },
      { cur: 4, done: [1], fail: [2], rows: [["PC-02 gửi", "SYN, SEQ = 5000"], ["SRV-01 trả", "SYN + ACK, SEQ = giá trị cookie, ACK = 5001"], ["Mục chờ được thêm", "0"]], msg: "Khách thật trên PC-02 xin mở kết nối. SRV-01 vẫn trả lời được dù hàng chờ đầy." },
      { cur: 1, done: [4], ok: [4, 1], rows: [["PC-02 gửi", "ACK, SEQ = 5001, ACK = cookie + 1"], ["SRV-01 kiểm", "tính lại cookie từ thông tin kết nối, khớp"], ["Trạng thái", "kết nối được thiết lập"]], msg: "ACK bước 3 mang lại đúng thông tin SRV-01 đã mã hóa, máy chủ kiểm khớp và mở kết nối cho khách thật." }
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

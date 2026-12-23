/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "LAN Hà Nội: PC-01, PC-02, switch, laptop đối tác ở phòng họp và gateway R-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "10.20.0.21, MAC ...:01" },
  { label: "PC-02", sub: "10.20.0.22, MAC ...:02" },
  { label: "Switch", sub: "SW-01 nối SW-02 phòng họp" },
  { label: "LAPTOP-DT", sub: "10.20.0.150, MAC ...:77" },
  { label: "R-01", sub: "10.20.0.1, MAC ...:F1" }
];
var SIM_DATA = {
  spoof: {
    name: "Giả mạo: IP của gateway trỏ về laptop đối tác",
    frames: [
      { cur: 0, done: [], rows: [["Bảng ARP của PC-01: 10.20.0.1", "AA:00:00:00:00:F1 (đúng)"], ["Frame ra ngoài tới", "R-01"]], msg: "Trước buổi họp, bảng ARP của PC-01 ghi đúng MAC của R-01. Frame ra ngoài đi thẳng tới gateway." },
      { cur: 3, done: [2], rows: [["Bản tin ARP từ LAPTOP-DT", "10.20.0.1 có MAC CC:00:00:00:00:77"], ["PC-01 có hỏi không", "không"], ["PC-01 có kiểm tra không", "không, ARP không xác thực"]], msg: "Laptop đối tác cắm ở phòng họp gửi bản tin ARP mang cặp IP – MAC sai: nhận mình là chủ IP 10.20.0.1. PC-01 không hỏi nhưng vẫn nhận." },
      { cur: 0, done: [2, 3], fail: [0], rows: [["Bảng ARP của PC-01: 10.20.0.1", "CC:00:00:00:00:77 (bị ghi đè)"], ["Dấu hiệu", "MAC gateway đã đổi"]], msg: "IP 10.20.0.1 đã có trong bảng nên PC-01 thay MAC cũ bằng MAC mới. Không có cảnh báo nào cho chị Lan." },
      { cur: 3, done: [0, 2], fail: [3], rows: [["Frame ra ngoài của PC-01", "MAC đích ...:77"], ["Switch chuyển ra", "cổng có LAPTOP-DT"], ["LAPTOP-DT", "đọc được phần không mã hóa"]], msg: "Frame ra ngoài mang MAC đích của LAPTOP-DT. Switch làm đúng việc của nó, chuyển frame tới cổng phòng họp." },
      { cur: -1, done: [0, 2, 3], fail: [3], ok: [4], rows: [["LAPTOP-DT", "chuyển đi tiếp tới R-01"], ["Chị Lan thấy", "trang vẫn mở, hơi chậm"], ["Loại nguy cơ", "ARP spoofing: chuyển hướng, nghe lén"]], msg: "Nếu laptop chuyển lưu lượng đi tiếp tới R-01, mạng vẫn chạy và chị Lan không nhận ra. Chỉ bảng ARP cho thấy dấu hiệu." }
    ]
  },
  poison: {
    name: "Đầu độc: MAC sai không thuộc thiết bị nào",
    frames: [
      { cur: 1, done: [], rows: [["Bảng ARP của PC-02: 10.20.0.1", "AA:00:00:00:00:F1 (đúng)"]], msg: "PC-02 đang vào mạng bình thường qua R-01." },
      { cur: 3, done: [2], rows: [["Bản tin ARP sai", "10.20.0.1 có MAC CC:00:00:00:00:00"], ["MAC đó thuộc", "không thiết bị nào trong LAN"]], msg: "Một bản tin ARP mang cặp sai tới PC-02, lần này MAC không thuộc thiết bị nào." },
      { cur: 1, done: [2], fail: [1], rows: [["Bảng ARP của PC-02: 10.20.0.1", "CC:00:00:00:00:00 (bị ghi đè)"], ["Frame ra ngoài", "không thiết bị nào nhận"], ["Người dùng thấy", "mất mạng, trang không mở"]], msg: "PC-02 ghi đè dòng gateway. Frame ra ngoài mang MAC đích không tồn tại nên không tới được R-01: PC-02 mất mạng." },
      { cur: -1, done: [2], fail: [1], rows: [["Nhiều dòng sai cùng lúc", "nhiều đích không liên lạc được"], ["Loại nguy cơ", "ARP poisoning: mất mạng, chậm, treo máy"]], msg: "Khi cache bị ghi nhiều ánh xạ sai, máy mất liên lạc với nhiều đích, có thể chậm hoặc treo. Đây là hậu quả của đầu độc ARP." }
    ]
  },
  defend: {
    name: "Phòng vệ: mục ARP tĩnh trên PC-01 và DAI trên switch",
    frames: [
      { cur: 0, done: [], ok: [0], rows: [["Bảng ARP của PC-01: 10.20.0.1", "AA:00:00:00:00:F1 (static)"], ["Switch", "bật DAI, có danh sách cặp IP – MAC hợp lệ"]], msg: "Chị Hạnh đặt mục ARP tĩnh cho gateway trên PC-01. Giả sử switch là loại có quản trị và đã bật DAI." },
      { cur: 2, done: [3], ok: [2], rows: [["Bản tin ARP từ LAPTOP-DT", "10.20.0.1 có MAC CC:00:00:00:00:77"], ["DAI đối chiếu", "không khớp danh sách hợp lệ"], ["Kết quả", "switch loại bản tin"]], msg: "LAPTOP-DT gửi bản tin ARP sai. DAI trên switch đối chiếu với danh sách hợp lệ và loại bản tin ngay ở cổng vào." },
      { cur: 0, done: [2], ok: [0], rows: [["Nếu bản tin vẫn tới PC-01", "dòng static không bị ghi đè"], ["Bảng ARP của PC-01: 10.20.0.1", "AA:00:00:00:00:F1"]], msg: "Kể cả khi không có DAI, bản tin ARP không ghi đè được mục tĩnh: PC-01 vẫn gửi frame ra ngoài tới R-01." },
      { cur: -1, done: [0, 2], ok: [4], rows: [["Frame ra ngoài của PC-01", "tới R-01"], ["Giám sát", "ghi nhận bản tin bị loại, báo IT"], ["Việc tiếp theo", "tìm cổng của MAC ...:77, áp dụng chính sách thiết bị lạ"]], msg: "Lưu lượng của PC-01 đi đúng tới R-01. Các lớp phòng vệ bổ sung cho nhau: chặn, giữ đúng bảng ARP và phát hiện để xử lý tận gốc." }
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

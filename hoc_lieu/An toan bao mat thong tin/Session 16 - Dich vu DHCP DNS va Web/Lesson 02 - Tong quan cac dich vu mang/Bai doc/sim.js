/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "PC-05 mới cắm mạng và ba dịch vụ nó dùng lần lượt", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-05", sub: "máy mới, phòng kinh doanh" },
  { label: "R-01", sub: "DHCP, UDP 67" },
  { label: "SRV-01 (DNS)", sub: "10.20.2.200, UDP 53" },
  { label: "SRV-01 (Nginx)", sub: "10.20.2.200, TCP 443" }
];
var SIM_DATA = {
  normal: {
    name: "Mọi dịch vụ chạy bình thường",
    frames: [
      { cur: 0, done: [], rows: [["IP của PC-05", "chưa có"], ["Máy chủ DNS", "chưa biết"], ["Việc cần làm", "mở tour.saobien.example"]], msg: "Minh cắm cáp vào SW-01 và bật PC-05. Máy chưa có IP, chưa biết gateway hay máy chủ DNS nên chưa thể nói chuyện riêng với máy nào." },
      { cur: 1, done: [0], rows: [["Dịch vụ", "DHCP, UDP 68 tới UDP 67"], ["IP của PC-05", "10.20.0.105"], ["Gateway", "10.20.0.1"], ["Máy chủ DNS", "10.20.2.200"]], msg: "Bước 1, DHCP: PC-05 xin địa chỉ, R-01 cấp IP 10.20.0.105 cùng gateway và địa chỉ máy chủ DNS. Chi tiết các bản tin DHCP học ở Lesson 03." },
      { cur: 2, done: [0, 1], rows: [["Dịch vụ", "DNS, UDP tới port 53"], ["Câu hỏi", "tour.saobien.example là IP nào?"], ["Câu trả lời", "10.20.2.200"]], msg: "Bước 2, DNS: có IP và biết máy chủ DNS, PC-05 hỏi SRV-01 tên miền ứng với IP nào và nhận 10.20.2.200." },
      { cur: 3, done: [0, 1, 2], rows: [["Dịch vụ", "HTTPS, TCP tới port 443"], ["Kết nối", "bắt tay ba bước tới 10.20.2.200:443"], ["Yêu cầu", "trang danh sách tour"]], msg: "Bước 3, web: có IP đích, PC-05 bắt tay ba bước tới port 443 của SRV-01 rồi xin trang." },
      { cur: -1, done: [1, 2], ok: [0, 3], rows: [["DHCP", "xong"], ["DNS", "xong"], ["HTTPS", "xong"], ["Trình duyệt", "hiện trang đặt tour với 8 tour"]], msg: "Ba dịch vụ chạy đúng thứ tự DHCP, DNS, web. Trang đặt tour hiện trên PC-05." }
    ]
  },
  nodhcp: {
    name: "DHCP không trả lời",
    frames: [
      { cur: 0, done: [], rows: [["IP của PC-05", "chưa có"], ["Việc cần làm", "mở tour.saobien.example"]], msg: "PC-05 vừa bật, chưa có IP." },
      { cur: -1, done: [0], fail: [1], rows: [["Dịch vụ", "DHCP, UDP 68 tới UDP 67"], ["Trả lời", "không có"], ["IP của PC-05", "vẫn chưa có địa chỉ trong 10.20.0.0/23"]], msg: "Bước 1 hỏng: PC-05 xin địa chỉ nhưng không nhận được trả lời từ R-01. Lesson 03 học máy làm gì khi DHCP thất bại." },
      { cur: -1, done: [0], fail: [1], rows: [["DNS", "không chạy: chưa có IP, chưa biết máy chủ DNS"], ["HTTPS", "không chạy: chưa có IP đích"]], msg: "Không có IP và không biết máy chủ DNS nên bước 2 không thể chạy, bước 3 cũng vậy." },
      { cur: -1, done: [0], fail: [1], rows: [["Bước hỏng đầu tiên", "1, DHCP"], ["Cần kiểm", "dịch vụ DHCP trên R-01, cáp và cổng SW-01"], ["Không nên làm", "tự đặt IP tay, dễ trùng máy khác"]], msg: "Dừng ở bước hỏng đầu tiên: kiểm DHCP trên R-01 trước, không mất công kiểm DNS hay Nginx." }
    ]
  },
  dnsblock: {
    name: "Luật chỉ mở TCP 53 cho DNS",
    frames: [
      { cur: 1, done: [0], rows: [["DHCP", "xong"], ["IP của PC-05", "10.20.0.105"], ["Máy chủ DNS", "10.20.2.200"]], msg: "Bước 1 chạy bình thường: R-01 cấp IP và địa chỉ máy chủ DNS cho PC-05." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Lưu lượng DNS", "UDP tới port 53"], ["Luật trên R-01", "chỉ cho phép TCP 53"], ["Kết quả", "bị chặn, không có câu trả lời"]], msg: "Bước 2 hỏng: câu hỏi DNS đi bằng UDP 53, không khớp luật TCP 53 nên bị chặn." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["HTTPS", "không chạy: chưa có IP đích"], ["Trình duyệt", "báo không tìm thấy tên miền"]], msg: "Không đổi được tên miền ra IP nên PC-05 không biết bắt tay với ai. Nginx trên SRV-01 vẫn chạy nhưng không nhận được yêu cầu nào." },
      { cur: -1, done: [0, 1, 2], ok: [3], rows: [["Luật sửa", "cho phép UDP 53 tới 10.20.2.200"], ["DNS", "xong, 10.20.2.200"], ["Trình duyệt", "hiện trang đặt tour với 8 tour"]], msg: "Sửa luật thành UDP 53, bước 2 chạy được và bước 3 chạy theo. Luật phải đúng cả giao thức lẫn port." }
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

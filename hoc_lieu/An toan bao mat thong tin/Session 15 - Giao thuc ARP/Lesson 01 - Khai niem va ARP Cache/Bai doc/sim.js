/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các thành phần trong LAN HN-NV (10.20.0.0/23)", table: "ARP cache của PC-01 sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "10.20.0.21, MAC ...:01" },
  { label: "ARP cache", sub: "trên RAM của PC-01" },
  { label: "PC-02", sub: "10.20.0.22, MAC ...:02" },
  { label: "R-01", sub: "cổng LAN 10.20.0.1, MAC ...:F1" }
];
var SIM_DATA = {
  learn: {
    name: "Vừa bật máy, học mục đầu tiên",
    frames: [
      { cur: 0, done: [], rows: [["Số mục dynamic", "0"], ["Lý do", "cache nằm trên RAM, máy vừa khởi động"]], msg: "Chị Lan bật PC-01 lúc đầu giờ. ARP cache nằm trên RAM nên lúc này chưa có mục dynamic nào." },
      { cur: 1, done: [0], fail: [1], rows: [["Tra 10.20.0.22", "không có trong cache"], ["Số mục dynamic", "0"]], msg: "Chị Lan gửi tệp cho PC-02. PC-01 biết IP đích 10.20.0.22 nhưng cần MAC đích để đóng frame. Tra cache: chưa có." },
      { cur: 2, done: [0, 1], rows: [["Việc đang làm", "ARP hỏi: 10.20.0.22 có MAC gì?"], ["Trả lời từ PC-02", "AA:00:00:00:00:02"]], msg: "Không có trong cache nên PC-01 dùng ARP hỏi MAC của 10.20.0.22. PC-02 trả lời MAC của nó (cách hỏi và trả lời học ở Lesson 02)." },
      { cur: 1, done: [0, 2], ok: [1], rows: [["10.20.0.22", "AA:00:00:00:00:02, dynamic"], ["Số mục dynamic", "1"]], msg: "PC-01 ghi cặp IP và MAC vào ARP cache, kiểu dynamic vì do ARP tự học." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["10.20.0.22", "AA:00:00:00:00:02, dynamic"], ["Frame tiếp theo tới PC-02", "lấy MAC ngay trong cache, không hỏi lại"]], msg: "Các frame tiếp theo tới PC-02 lấy MAC đích ngay trong cache, không phải hỏi lại cho từng frame." }
    ]
  },
  expire: {
    name: "Một mục hết thời gian sống",
    frames: [
      { cur: 1, done: [], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic"], ["10.20.0.22", "AA:00:00:00:00:02, dynamic"]], msg: "Giữa buổi sáng, ARP cache của PC-01 có hai mục dynamic: R-01 và PC-02." },
      { cur: 0, done: [], ok: [3], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic, vẫn được dùng"], ["10.20.0.22", "AA:00:00:00:00:02, dynamic, lâu không dùng"]], msg: "Chị Lan liên tục gửi qua R-01 nhưng không gửi gì cho PC-02 trong một thời gian dài." },
      { cur: 1, done: [0], fail: [2], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic"], ["10.20.0.22", "đã bị xóa"]], msg: "Mục của PC-02 hết thời gian sống nên bị xóa khỏi cache. Mục của R-01 vẫn còn." },
      { cur: 2, done: [0, 1], ok: [1], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic"], ["10.20.0.22", "AA:00:00:00:00:02, dynamic (vừa học lại)"]], msg: "Chị Lan gửi lại tệp cho PC-02. Không thấy trong cache, PC-01 hỏi lại bằng ARP rồi ghi lại mục mới. Nếu PC-02 đã thay card mạng, mục mới sẽ mang MAC mới." }
    ]
  },
  reboot: {
    name: "Khởi động lại PC-01",
    frames: [
      { cur: 1, done: [], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic"], ["10.20.0.22", "AA:00:00:00:00:02, dynamic"]], msg: "Trước giờ nghỉ trưa, ARP cache của PC-01 có hai mục dynamic." },
      { cur: 0, done: [], fail: [1], rows: [["Sự kiện", "PC-01 khởi động lại để cập nhật phần mềm"], ["RAM", "bị xóa khi tắt máy"]], msg: "PC-01 khởi động lại. Nội dung RAM mất khi tắt máy, ARP cache cũng mất theo vì không được ghi xuống ổ đĩa." },
      { cur: 1, done: [0], rows: [["Số mục dynamic", "0"], ["10.20.0.1", "không có"], ["10.20.0.22", "không có"]], msg: "Máy lên lại với ARP cache không có mục dynamic nào." },
      { cur: 3, done: [0, 1], ok: [1], rows: [["10.20.0.1", "AA:00:00:00:00:F1, dynamic (học lại)"], ["Số mục dynamic", "1"]], msg: "Chị Lan mở trang web đầu tiên, gói tin phải đi qua R-01. PC-01 hỏi lại MAC của 10.20.0.1 rồi ghi vào cache." }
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

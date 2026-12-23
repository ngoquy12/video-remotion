/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Phòng Kinh doanh (SW-01), router R-01 và phòng Kế toán (SW-KT)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "Kinh doanh, nối SW-01" },
  { label: "PC-02", sub: "Kinh doanh, nối SW-01" },
  { label: "SW-01", sub: "switch phòng Kinh doanh" },
  { label: "R-01", sub: "router, tầng 3" },
  { label: "SW-KT", sub: "switch phòng Kế toán" },
  { label: "PC-KT-01", sub: "Kế toán, nối SW-KT" }
];
var SIM_DATA = {
  flat: {
    name: "Mạng phẳng: SW-KT nối thẳng vào SW-01",
    frames: [
      { cur: -1, done: [], rows: [["Kết nối", "SW-KT cắm vào một cổng của SW-01"], ["Số broadcast domain", "1, cả hai phòng chung"]], msg: "Minh nối SW-KT thẳng vào SW-01. PC-01 chuẩn bị phát một broadcast ARP, MAC đích FF:FF:FF:FF:FF:FF." },
      { cur: 0, done: [], rows: [["Frame", "nguồn PC-01, đích FF:FF:FF:FF:FF:FF"], ["Đi vào", "SW-01, ở cổng của PC-01"]], msg: "PC-01 phát broadcast. Frame đi vào SW-01." },
      { cur: 2, done: [0], fail: [1, 3, 4], rows: [["SW-01 làm gì", "gửi tràn ra mọi cổng trừ cổng vào"], ["Bản sao tới", "PC-02, cổng nối R-01, cổng nối SW-KT"]], msg: "Switch gửi tràn broadcast ra mọi cổng còn lại. Bản sao tới PC-02, tới cổng của R-01 trong LAN này, và sang SW-KT." },
      { cur: 4, done: [0, 2], fail: [1, 3, 5], rows: [["SW-KT làm gì", "gửi tràn tiếp ra mọi cổng trừ uplink"], ["Bản sao tới", "PC-KT-01 và mọi máy kế toán"], ["Số broadcast domain", "vẫn 1"]], msg: "SW-KT cũng là switch nên gửi tràn tiếp. Broadcast tới cả phòng Kế toán: nối thêm switch không chia broadcast domain." }
    ]
  },
  split: {
    name: "Router chia hai LAN",
    frames: [
      { cur: -1, done: [], rows: [["Kết nối", "SW-01 và SW-KT nối hai cổng khác nhau của R-01"], ["Số broadcast domain", "2, mỗi cổng router một miền"]], msg: "Chị Hạnh nối SW-KT vào một cổng riêng của R-01 và đặt mạng IP riêng cho Kế toán. PC-01 lại phát broadcast ARP." },
      { cur: 0, done: [], rows: [["Frame", "nguồn PC-01, đích FF:FF:FF:FF:FF:FF"], ["Đi vào", "SW-01, ở cổng của PC-01"]], msg: "PC-01 phát broadcast. Frame đi vào SW-01." },
      { cur: 2, done: [0], fail: [1, 3], rows: [["SW-01 làm gì", "gửi tràn ra mọi cổng trừ cổng vào"], ["Bản sao tới", "PC-02 và cổng R-01 phía Kinh doanh"]], msg: "SW-01 gửi tràn như trước. Trong LAN Kinh doanh, PC-02 và cổng router phía Kinh doanh nhận bản sao." },
      { cur: 3, done: [0, 2], ok: [4, 5], rows: [["R-01 làm gì", "không chuyển tiếp broadcast sang cổng khác"], ["SW-KT, PC-KT-01", "không nhận gì"], ["Broadcast dừng ở", "cổng R-01 phía Kinh doanh"]], msg: "Router mặc định không chuyển tiếp broadcast. Bản tin dừng ở cổng R-01, phòng Kế toán không bị ảnh hưởng." }
    ]
  },
  unicast: {
    name: "Đã chia: PC-01 gửi unicast cho PC-KT-01",
    frames: [
      { cur: -1, done: [], rows: [["Kết nối", "hai LAN, nối qua R-01"], ["Gói tin", "IP nguồn PC-01, IP đích PC-KT-01"]], msg: "Chia broadcast domain không cắt liên lạc. PC-01 cần gửi một gói tin cho PC-KT-01 ở LAN Kế toán." },
      { cur: 0, done: [], rows: [["PC-01 xét", "IP đích khác mạng của mình"], ["Gửi tới", "gateway, là cổng R-01 phía Kinh doanh"]], msg: "Đích ở mạng khác nên PC-01 gửi frame tới gateway, không gửi broadcast sang phòng Kế toán." },
      { cur: 3, done: [0, 2], rows: [["R-01 làm gì", "tra bảng định tuyến theo IP đích"], ["Cổng ra", "cổng phía Kế toán"]], msg: "Frame tới R-01 qua SW-01. Router tra bảng định tuyến và chuyển gói tin sang cổng nối LAN Kế toán." },
      { cur: -1, done: [0, 2, 3, 4], ok: [5], rows: [["Gói tin tới", "PC-KT-01"], ["PC-02", "không nhận"], ["Điểm có thể kiểm soát", "R-01"]], msg: "Gói tin đi qua SW-KT tới PC-KT-01. Mọi liên lạc giữa hai phòng đều đi qua R-01." }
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

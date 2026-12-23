/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm thiết bị nối vào thiết bị trung tâm (số cổng theo SW-01)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "cổng 1, MAC ...:01" },
  { label: "PC-02", sub: "cổng 2, MAC ...:02" },
  { label: "PC-03", sub: "cổng 3, MAC ...:03" },
  { label: "SRV-01", sub: "cổng 10, MAC ...:10" },
  { label: "R-01", sub: "cổng 24" }
];
var SIM_DATA = {
  hub: {
    name: "Hub: PC-01 gửi cho SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["Thiết bị trung tâm", "Hub"], ["Bảng MAC", "không có, Hub không đọc địa chỉ"], ["Collision domain", "1, chung cho cả năm cổng"]], msg: "Giả sử năm thiết bị này nối vào chiếc Hub cũ thay cho SW-01. Chị Lan mở trang đặt tour trên PC-01." },
      { cur: 0, done: [], rows: [["Thiết bị trung tâm", "Hub"], ["Bên gửi", "PC-01"], ["Đích mong muốn", "SRV-01 (AA:00:00:00:00:10)"], ["Collision domain", "1, chung cho cả năm cổng"]], msg: "PC-01 gửi dữ liệu cho SRV-01. Tín hiệu đi vào một cổng của Hub." },
      { cur: -1, done: [0, 1, 2, 4], ok: [3], rows: [["Việc Hub làm", "lặp tín hiệu ra mọi cổng còn lại"], ["Thiết bị nhận tín hiệu", "PC-02, PC-03, SRV-01, R-01"], ["Thiết bị cần dữ liệu này", "chỉ SRV-01"]], msg: "Hub làm việc ở lớp vật lý nên không biết đích là ai: nó lặp tín hiệu ra mọi cổng còn lại. SRV-01 nhận được, nhưng ba thiết bị kia cũng nhận." },
      { cur: -1, done: [2, 3, 4], fail: [0, 1], rows: [["Bên gửi cùng lúc", "PC-01 và PC-02"], ["Kết quả", "va chạm tín hiệu"], ["Việc phải làm", "cả hai gửi lại"], ["Collision domain", "1, chung cho cả năm cổng"]], msg: "Nếu PC-02 gửi cùng lúc với PC-01, hai tín hiệu va chạm vì mọi cổng của Hub chung một collision domain. Cả hai máy phải gửi lại." }
    ]
  },
  empty: {
    name: "Switch: bảng MAC còn trống",
    frames: [
      { cur: -1, done: [], rows: [["Thiết bị trung tâm", "Switch SW-01, vừa bật nguồn"], ["Bảng MAC", "trống"]], msg: "SW-01 vừa bật nguồn nên bảng MAC chưa có dòng nào. PC-01 chuẩn bị gửi frame cho SRV-01." },
      { cur: 0, done: [], rows: [["Frame", "nguồn AA:00:00:00:00:01, đích AA:00:00:00:00:10"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1 (vừa học)"]], msg: "Frame đi vào cổng 1. Switch đọc địa chỉ MAC nguồn và ghi vào bảng: AA:00:00:00:00:01 nằm ở cổng 1." },
      { cur: -1, done: [0, 1, 2, 4], ok: [3], rows: [["MAC đích AA:00:00:00:00:10", "chưa có trong bảng"], ["Cổng ra", "các cổng còn lại: 2, 3, 10, 24"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1"]], msg: "Switch tra địa chỉ MAC đích nhưng bảng chưa có. Vì chưa biết SRV-01 ở cổng nào, switch gửi frame ra các cổng còn lại, trừ cổng 1 nơi frame đi vào." },
      { cur: 3, done: [0], rows: [["Frame trả lời", "nguồn AA:00:00:00:00:10, đích AA:00:00:00:00:01"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1"], ["Bảng MAC: AA:00:00:00:00:10", "cổng 10 (vừa học)"]], msg: "SRV-01 trả lời. Frame đi vào cổng 10, switch học thêm: AA:00:00:00:00:10 nằm ở cổng 10." },
      { cur: -1, done: [3], ok: [0], rows: [["MAC đích AA:00:00:00:00:01", "có trong bảng"], ["Cổng ra", "chỉ cổng 1"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1"], ["Bảng MAC: AA:00:00:00:00:10", "cổng 10"]], msg: "Lần này địa chỉ MAC đích đã có trong bảng nên frame trả lời chỉ ra cổng 1. PC-02, PC-03 và R-01 không nhận được gì." }
    ]
  },
  learned: {
    name: "Switch: đã học đủ hai địa chỉ",
    frames: [
      { cur: -1, done: [], rows: [["Thiết bị trung tâm", "Switch SW-01"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1"], ["Bảng MAC: AA:00:00:00:00:10", "cổng 10"]], msg: "Bảng MAC của SW-01 đã có PC-01 và SRV-01. Chị Lan mở lại trang đặt tour trên PC-01." },
      { cur: 0, done: [], rows: [["Frame", "nguồn AA:00:00:00:00:01, đích AA:00:00:00:00:10"], ["Bảng MAC: AA:00:00:00:00:01", "cổng 1 (đã có, giữ nguyên)"], ["Bảng MAC: AA:00:00:00:00:10", "cổng 10"]], msg: "Frame đi vào cổng 1. Địa chỉ MAC nguồn đã có trong bảng nên bảng không đổi." },
      { cur: -1, done: [0], ok: [3], rows: [["MAC đích AA:00:00:00:00:10", "có trong bảng"], ["Cổng ra", "chỉ cổng 10"], ["Thiết bị nhận frame", "chỉ SRV-01"]], msg: "Switch tra bảng MAC và chỉ gửi frame ra cổng 10. PC-02, PC-03 và R-01 không nhận frame này." },
      { cur: 0, done: [], ok: [3], rows: [["Cổng 1 và cổng 10", "full-duplex: gửi và nhận đồng thời"], ["Collision domain", "mỗi cổng một miền riêng"], ["Va chạm", "không"], ["Trang trên PC-01", "hiện đủ 8 tour"]], msg: "SRV-01 trả lời trong lúc PC-01 vẫn đang gửi. Mỗi cổng switch là một collision domain riêng và kết nối là full-duplex nên không có va chạm." }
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

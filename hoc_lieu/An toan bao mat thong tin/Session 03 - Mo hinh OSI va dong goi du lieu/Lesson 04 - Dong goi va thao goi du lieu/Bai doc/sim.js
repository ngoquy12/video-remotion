/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Thiết bị trên đường đi của bản tin (LAN Hà Nội, liên kết giữa hai router, LAN Đà Nẵng)", table: "Bản tin tại bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "192.168.10.21" },
  { label: "SW-01", sub: "switch Hà Nội" },
  { label: "SRV-01", sub: "192.168.10.10" },
  { label: "R-01", sub: "192.168.10.1" },
  { label: "R-02", sub: "192.168.20.1" },
  { label: "PC-DN-01", sub: "192.168.20.21, sau SW-02" }
];
var LINK_L2 = "địa chỉ tầng 2 của liên kết giữa hai router";
var SIM_DATA = {
  lan: {
    name: "Cùng LAN: PC-01 gửi SRV-01",
    frames: [
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "data, rồi segment, rồi packet"], ["Cổng", "nguồn 51001, đích 443"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.10.10"], ["MAC nguồn", "chưa có, tầng 2 chưa đóng gói"], ["MAC đích", "chưa có, tầng 2 chưa đóng gói"]], msg: "Chị Lan mở trang đặt tour. Ở PC-01, tầng 4 thêm cổng thành segment, tầng 3 thêm IP thành packet." },
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "frame, rồi bit trên cáp"], ["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["MAC đích", "AA:00:00:00:00:10 (SRV-01)"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.10.10"]], msg: "IP đích cùng dải 192.168.10.x nên MAC đích là của SRV-01 (máy tìm MAC này bằng ARP, học ở buổi sau). Tầng 2 thêm header, trailer thành frame; tầng 1 biến frame thành bit." },
      { cur: 1, done: [0], rows: [["Đơn vị dữ liệu", "frame, không đổi"], ["MAC nguồn", "AA:00:00:00:00:01"], ["MAC đích", "AA:00:00:00:00:10"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.10.10"], ["Cổng ra của SW-01", "10"]], msg: "SW-01 đọc MAC đích, không đọc IP, rồi chuyển frame ra cổng 10. Frame đi qua switch không bị đổi." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["Đơn vị dữ liệu", "bit, frame, packet, segment, data"], ["MAC đích", "AA:00:00:00:00:10, khớp với SRV-01"], ["MAC nguồn", "AA:00:00:00:00:01"], ["IP đích", "192.168.10.10, khớp với SRV-01"], ["IP nguồn", "192.168.10.21"], ["Cổng đích", "443, giao cho Nginx"]], msg: "SRV-01 tháo gói từ dưới lên: kiểm tra MAC đích, bỏ phần tầng 2; kiểm tra IP đích, bỏ phần tầng 3; đọc cổng 443 rồi giao data cho Nginx." },
      { cur: -1, done: [1, 2], ok: [0], rows: [["Đơn vị dữ liệu", "frame trả lời"], ["MAC nguồn", "AA:00:00:00:00:10 (SRV-01)"], ["MAC đích", "AA:00:00:00:00:01 (PC-01)"], ["IP nguồn", "192.168.10.10"], ["IP đích", "192.168.10.21"], ["Cổng", "nguồn 443, đích 51001"]], msg: "Truyền thông là hai chiều: SRV-01 trả trang danh sách tour, lúc này SRV-01 là nguồn, PC-01 là đích. Địa chỉ nguồn và đích đổi vai cho nhau." }
    ]
  },
  wan: {
    name: "Khác LAN: PC-01 gửi PC-DN-01",
    frames: [
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "frame, rồi bit trên cáp"], ["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["MAC đích", "AA:00:00:00:00:F1 (R-01)"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21 (PC-DN-01)"]], msg: "IP đích thuộc dải 192.168.20.x, khác mạng Hà Nội, nên PC-01 gửi tới default gateway R-01: MAC đích là của R-01, IP đích vẫn là của PC-DN-01." },
      { cur: 1, done: [0], rows: [["Đơn vị dữ liệu", "frame, không đổi"], ["MAC nguồn", "AA:00:00:00:00:01"], ["MAC đích", "AA:00:00:00:00:F1"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21"], ["Cổng ra của SW-01", "24, nơi nối R-01"]], msg: "SW-01 đọc MAC đích và chuyển frame ra cổng 24 tới R-01." },
      { cur: 3, done: [0, 1], rows: [["Đơn vị dữ liệu", "frame cũ bị bỏ, packet giữ nguyên, đóng frame mới"], ["MAC nguồn", LINK_L2], ["MAC đích", LINK_L2], ["IP nguồn", "192.168.10.21, không đổi"], ["IP đích", "192.168.20.21, không đổi"]], msg: "R-01 thấy MAC đích là của mình nên nhận frame, bỏ phần tầng 2, đọc IP đích 192.168.20.21 rồi tìm đường sang Đà Nẵng. Nó đóng frame mới cho liên kết giữa hai router; packet giữ nguyên." },
      { cur: 4, done: [0, 1, 3], rows: [["Đơn vị dữ liệu", "frame của liên kết bị bỏ, packet giữ nguyên, đóng frame mới"], ["MAC nguồn", "BB:00:00:00:00:F2 (R-02)"], ["MAC đích", "BB:00:00:00:00:21 (PC-DN-01)"], ["IP nguồn", "192.168.10.21, không đổi"], ["IP đích", "192.168.20.21, không đổi"]], msg: "R-02 làm tương tự: bỏ frame của liên kết, giữ packet, đóng frame mới cho LAN Đà Nẵng. Frame đi qua SW-02 tới PC-DN-01." },
      { cur: -1, done: [0, 1, 3, 4], ok: [5], rows: [["Đơn vị dữ liệu", "bit, frame, packet, segment, data"], ["MAC nguồn", "BB:00:00:00:00:F2"], ["MAC đích", "BB:00:00:00:00:21, khớp với PC-DN-01"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21, khớp với PC-DN-01"]], msg: "PC-DN-01 tháo gói và nhận bảng lịch tour. Qua hai router, MAC đổi hai lần, còn IP nguồn và IP đích giữ nguyên từ đầu đến cuối." }
    ]
  },
  wrong: {
    name: "Sai: MAC đích là của PC-DN-01 ngay từ Hà Nội",
    frames: [
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "frame"], ["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["MAC đích", "BB:00:00:00:00:21 (PC-DN-01), sai"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21"]], msg: "Giả sử PC-01 đặt MAC đích là của PC-DN-01. Máy này nằm ở LAN khác nên không thiết bị nào trong LAN Hà Nội có MAC đó." },
      { cur: 1, done: [0, 2, 3], rows: [["Đơn vị dữ liệu", "frame"], ["MAC nguồn", "AA:00:00:00:00:01"], ["MAC đích", "BB:00:00:00:00:21, không có trong bảng MAC"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21"], ["Cổng ra của SW-01", "các cổng còn lại, trừ cổng 1"]], msg: "SW-01 không tìm thấy MAC đích trong bảng MAC nên gửi frame ra các cổng còn lại." },
      { cur: -1, done: [0, 1, 2], fail: [3], rows: [["Đơn vị dữ liệu", "frame bị bỏ"], ["MAC nguồn", "AA:00:00:00:00:01"], ["MAC đích", "BB:00:00:00:00:21, không phải của R-01"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21"]], msg: "R-01 và SRV-01 nhận frame nhưng MAC đích không phải của mình nên bỏ đi. Không router nào đưa packet sang Đà Nẵng." },
      { cur: -1, done: [0, 1], fail: [5], rows: [["Kết quả", "PC-DN-01 không nhận được bản tin"], ["Cách đúng: MAC nguồn", "AA:00:00:00:00:01"], ["Cách đúng: MAC đích", "AA:00:00:00:00:F1 (R-01)"], ["IP nguồn", "192.168.10.21"], ["IP đích", "192.168.20.21, giữ nguyên"]], msg: "Đích ở mạng khác thì MAC đích phải là của default gateway R-01; IP đích vẫn là của PC-DN-01." }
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

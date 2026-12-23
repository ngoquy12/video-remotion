/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Bốn máy và thiết bị tầng 3 nối vào SW-01 (cổng và VLAN sau khi chia)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "Fa0/1, VLAN 10" },
  { label: "PC-02", sub: "Fa0/2, VLAN 10" },
  { label: "PC-KT-01", sub: "Fa0/9, VLAN 20" },
  { label: "PC-IT-01", sub: "Fa0/15, VLAN 30" },
  { label: "SW-01", sub: "switch 24 cổng" },
  { label: "R-01", sub: "Fa0/24, tầng 3, gateway" }
];
var SIM_DATA = {
  flat: {
    name: "Chưa chia VLAN: PC-01 gửi broadcast",
    frames: [
      { cur: -1, done: [], rows: [["Trạng thái SW-01", "chưa cấu hình VLAN"], ["VLAN của mọi cổng", "VLAN 1"], ["Số broadcast domain", "1, cả switch"]], msg: "Trước khi chia, mọi cổng của SW-01 cùng thuộc VLAN 1. Cả switch là một broadcast domain." },
      { cur: 0, done: [], rows: [["Bên gửi", "PC-01, cổng Fa0/1"], ["MAC đích", "FF:FF:FF:FF:FF:FF (broadcast)"], ["VLAN của cổng vào", "VLAN 1"]], msg: "PC-01 gửi một frame broadcast, ví dụ một câu hỏi ARP. Frame đi vào cổng Fa0/1." },
      { cur: 4, done: [0], rows: [["Việc SW-01 làm", "gửi ra mọi cổng cùng VLAN 1, trừ cổng vào"], ["Cổng ra", "Fa0/2, Fa0/9, Fa0/15, Fa0/24"]], msg: "Frame broadcast được gửi ra mọi cổng cùng VLAN với cổng vào. Vì mọi cổng đều thuộc VLAN 1, frame ra tất cả các cổng còn lại." },
      { cur: -1, done: [0, 4], fail: [1, 2, 3, 5], rows: [["Máy nhận broadcast", "PC-02, PC-KT-01, PC-IT-01, R-01"], ["Phòng ban nhận", "kinh doanh, kế toán, kỹ thuật"], ["Số broadcast domain", "1"]], msg: "Máy của cả ba phòng ban đều nhận và phải xử lý broadcast này. Khi cả văn phòng chung một broadcast domain, mỗi broadcast làm phiền mọi máy." }
    ]
  },
  vlan: {
    name: "Đã chia VLAN: PC-01 gửi broadcast",
    frames: [
      { cur: -1, done: [], rows: [["VLAN 10", "Fa0/1, Fa0/2"], ["VLAN 20", "Fa0/9"], ["VLAN 30", "Fa0/15"], ["Số broadcast domain", "mỗi VLAN một miền"]], msg: "Chị Hạnh đã gán cổng của SW-01 vào VLAN theo phòng ban. Cùng một switch nhưng giờ có nhiều broadcast domain." },
      { cur: 0, done: [], rows: [["Bên gửi", "PC-01, cổng Fa0/1"], ["MAC đích", "FF:FF:FF:FF:FF:FF (broadcast)"], ["VLAN của cổng vào", "VLAN 10"]], msg: "PC-01 gửi lại đúng frame broadcast đó. Frame đi vào cổng Fa0/1, cổng thuộc VLAN 10." },
      { cur: 4, done: [0], rows: [["Việc SW-01 làm", "gửi ra các cổng VLAN 10, trừ cổng vào"], ["Cổng ra", "chỉ Fa0/2"], ["Cổng không gửi", "Fa0/9 (VLAN 20), Fa0/15 (VLAN 30)"]], msg: "SW-01 chỉ gửi broadcast ra các cổng cùng VLAN 10. Cổng của phòng kế toán và phòng kỹ thuật không nhận." },
      { cur: -1, done: [0, 4], ok: [1], rows: [["Máy nhận broadcast", "chỉ PC-02"], ["PC-KT-01, PC-IT-01", "không nhận"], ["Broadcast domain của VLAN 10", "Fa0/1, Fa0/2"]], msg: "Chỉ PC-02 nhận broadcast. Mỗi VLAN là một broadcast domain riêng, nên broadcast của phòng kinh doanh không tràn sang phòng khác." }
    ]
  },
  route: {
    name: "PC-01 (VLAN 10) gửi dữ liệu cho PC-KT-01 (VLAN 20)",
    frames: [
      { cur: -1, done: [], rows: [["PC-01", "10.20.0.21, mạng 10.20.0.0/24, VLAN 10"], ["PC-KT-01", "10.20.1.21, mạng 10.20.1.0/25, VLAN 20"], ["Gateway của VLAN 10", "10.20.0.1 trên R-01"]], msg: "PC-01 cần gửi bảng giá tour cho PC-KT-01. Hai máy cùng cắm vào SW-01 nhưng ở hai VLAN, hai mạng IP khác nhau." },
      { cur: 0, done: [], rows: [["IP đích 10.20.1.21", "không thuộc 10.20.0.0/24"], ["Quyết định của PC-01", "gửi cho gateway 10.20.0.1"], ["MAC đích của frame", "MAC của gateway"]], msg: "PC-01 thấy đích nằm ngoài mạng của mình nên không gửi frame thẳng cho PC-KT-01, mà gửi cho gateway." },
      { cur: 4, done: [0], rows: [["Frame vào", "Fa0/1, VLAN 10"], ["Cổng ra", "Fa0/24, nối R-01"], ["Fa0/24", "trunk, mang frame của nhiều VLAN"]], msg: "SW-01 chuyển frame trong VLAN 10 tới cổng Fa0/24 nối R-01. Switch không tự chuyển frame từ VLAN 10 sang VLAN 20." },
      { cur: 5, done: [0, 4], rows: [["R-01 đọc IP đích", "10.20.1.21"], ["Mạng chứa đích", "10.20.1.0/25, VLAN 20, nối trực tiếp"], ["Việc R-01 làm", "định tuyến, tạo frame mới trong VLAN 20"]], msg: "R-01 là thiết bị tầng 3: nó đọc địa chỉ IP đích, thấy đích thuộc VLAN 20 và chuyển gói sang VLAN 20 trong một frame mới." },
      { cur: -1, done: [0, 4, 5], ok: [2], rows: [["Frame về SW-01", "qua Fa0/24, thuộc VLAN 20"], ["Cổng ra", "Fa0/9"], ["Máy nhận", "chỉ PC-KT-01"]], msg: "SW-01 nhận frame thuộc VLAN 20 và gửi ra Fa0/9. PC-KT-01 nhận được dữ liệu; đường đi phải qua thiết bị tầng 3." }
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

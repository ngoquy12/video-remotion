/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "LAN HN-NV (10.20.0.0/23) và SRV-01 ở mạng HN-SRV sau R-01", table: "Frame và ARP cache sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "10.20.0.21, MAC ...:01" },
  { label: "SW-01", sub: "switch của HN-NV" },
  { label: "PC-02", sub: "10.20.0.22, MAC ...:02" },
  { label: "PC-03", sub: "10.20.0.23, MAC ...:03" },
  { label: "R-01", sub: "cổng LAN 10.20.0.1, MAC ...:F1" },
  { label: "SRV-01", sub: "10.20.2.200, mạng HN-SRV" }
];
var SIM_DATA = {
  empty: {
    name: "PC-01 gửi tới PC-02, cache trống",
    frames: [
      { cur: 0, done: [], rows: [["Đích", "PC-02, 10.20.0.22, cùng mạng HN-NV"], ["ARP cache PC-01", "trống"], ["ARP cache PC-02", "trống"]], msg: "Chị Lan gửi tệp từ PC-01 cho PC-02. PC-01 tra ARP cache: chưa có MAC của 10.20.0.22." },
      { cur: 1, done: [0], rows: [["Frame", "MAC đích FF:FF:FF:FF:FF:FF, MAC nguồn AA:00:00:00:00:01, Type 0x0806"], ["Bản tin ARP", "request: ai có 10.20.0.22? Bên gửi 10.20.0.21, AA:00:00:00:00:01"]], msg: "PC-01 gửi ARP request dạng broadcast vì chưa biết MAC đích. SW-01 chuyển frame broadcast ra mọi cổng còn lại." },
      { cur: 2, done: [0, 1, 3, 4], rows: [["PC-03, R-01", "IP được hỏi không phải của mình: không trả lời, không ghi"], ["PC-02", "đúng IP của mình"], ["ARP cache PC-02", "10.20.0.21 – AA:00:00:00:00:01 (vừa ghi)"]], msg: "Mọi máy trong LAN nhận request. Chỉ PC-02 có IP 10.20.0.22 nên xử lý và ghi ngay IP, MAC của PC-01 lấy từ request." },
      { cur: 1, done: [2], rows: [["Frame", "MAC đích AA:00:00:00:00:01, MAC nguồn AA:00:00:00:00:02, Type 0x0806"], ["Bản tin ARP", "reply: 10.20.0.22 có MAC AA:00:00:00:00:02"]], msg: "PC-02 gửi ARP reply dạng unicast thẳng tới MAC của PC-01. SW-01 chỉ chuyển frame này ra cổng của PC-01." },
      { cur: 0, done: [1, 2], ok: [0], rows: [["ARP cache PC-01", "10.20.0.22 – AA:00:00:00:00:02 (vừa ghi)"], ["ARP cache PC-02", "10.20.0.21 – AA:00:00:00:00:01"], ["ARP cache PC-03", "không đổi"]], msg: "PC-01 ghi MAC của PC-02 vào ARP cache. Cả hai bên đều đã có mục của nhau." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["Frame dữ liệu", "MAC đích AA:00:00:00:00:02, Type 0x0800, IP đích 10.20.0.22"]], msg: "PC-01 hoàn tất đóng frame dữ liệu với MAC đích của PC-02 và gửi đi. Tệp tới PC-02." }
    ]
  },
  cached: {
    name: "Gửi lần hai, cache đã có",
    frames: [
      { cur: 0, done: [], rows: [["ARP cache PC-01", "10.20.0.22 – AA:00:00:00:00:02, dynamic"], ["Đích", "PC-02, 10.20.0.22"]], msg: "Vài phút sau chị Lan gửi thêm một tệp cho PC-02. PC-01 tra ARP cache và thấy ngay MAC của 10.20.0.22." },
      { cur: 1, done: [0], rows: [["ARP request", "không gửi"], ["Frame dữ liệu", "MAC đích AA:00:00:00:00:02, Type 0x0800"]], msg: "Không cần hỏi nên không có broadcast. PC-01 đóng frame dữ liệu ngay với MAC đích lấy từ cache." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["Máy nhận frame", "chỉ PC-02"], ["PC-03, R-01", "không nhận gì"]], msg: "SW-01 chuyển frame unicast tới cổng của PC-02. Đây là lý do có ARP cache: tránh broadcast cho mỗi lần gửi." }
    ]
  },
  remote: {
    name: "PC-01 gửi tới SRV-01 ở mạng khác",
    frames: [
      { cur: 0, done: [], rows: [["Đích", "SRV-01, 10.20.2.200"], ["Mạng của PC-01", "10.20.0.0/23 (10.20.0.0 đến 10.20.1.255)"], ["Kết luận", "khác mạng, phải gửi qua default gateway 10.20.0.1"]], msg: "Chị Lan mở trang đặt tour trên SRV-01. PC-01 thấy 10.20.2.200 không thuộc mạng 10.20.0.0/23 nên phải gửi qua R-01." },
      { cur: 1, done: [0], rows: [["Frame", "MAC đích FF:FF:FF:FF:FF:FF, Type 0x0806"], ["Bản tin ARP", "request: ai có 10.20.0.1?"]], msg: "ARP cache chưa có MAC của gateway. PC-01 gửi request broadcast hỏi MAC của 10.20.0.1, không hỏi MAC của 10.20.2.200." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["R-01", "đúng IP 10.20.0.1 của cổng LAN"], ["Reply", "unicast tới AA:00:00:00:00:01: 10.20.0.1 có MAC AA:00:00:00:00:F1"]], msg: "Chỉ R-01 trả lời, gửi reply unicast về PC-01. R-01 cũng ghi mục của PC-01 vào ARP cache của nó." },
      { cur: 0, done: [1, 4], rows: [["ARP cache PC-01", "10.20.0.1 – AA:00:00:00:00:F1 (vừa ghi)"], ["Frame dữ liệu", "MAC đích AA:00:00:00:00:F1, IP đích 10.20.2.200"]], msg: "PC-01 đóng frame: MAC đích là MAC của R-01, còn IP đích trong packet vẫn là 10.20.2.200." },
      { cur: -1, done: [0, 1, 4], ok: [5], rows: [["R-01", "nhận frame, chuyển packet sang mạng HN-SRV"], ["ARP cache PC-01", "không có dòng 10.20.2.200, đây là bình thường"]], msg: "R-01 chuyển packet sang HN-SRV tới SRV-01. ARP cache của PC-01 chỉ có mục của gateway, không có SRV-01." }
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

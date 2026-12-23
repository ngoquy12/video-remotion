/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Phép AND địa chỉ với subnet mask theo từng octet", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Octet 1", sub: "bit 1 đến 8" },
  { label: "Octet 2", sub: "bit 9 đến 16" },
  { label: "Octet 3", sub: "bit 17 đến 24" },
  { label: "Octet 4", sub: "bit 25 đến 32" },
  { label: "Kết quả", sub: "mạng gốc, đầu, cuối" }
];
var SIM_DATA = {
  pc01: {
    name: "PC-01: 192.168.10.21/24",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "192.168.10.21"], ["Prefix", "/24"], ["Subnet mask", "24 bit 1 rồi 8 bit 0 = 255.255.255.0"]], msg: "PC-01 cần biết mình đứng ở mạng gốc nào. Máy tính AND địa chỉ với mask, từng octet một." },
      { cur: 0, done: [], rows: [["Địa chỉ", "11000000 (192)"], ["Mask", "11111111 (255)"], ["AND", "11000000 = 192"]], msg: "Octet 1 gặp mask toàn bit 1: x AND 1 = x nên giữ nguyên 192." },
      { cur: 1, done: [0], rows: [["Địa chỉ", "10101000 (168)"], ["Mask", "11111111 (255)"], ["AND", "10101000 = 168"]], msg: "Octet 2 cũng gặp 255, giữ nguyên 168." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ", "00001010 (10)"], ["Mask", "11111111 (255)"], ["AND", "00001010 = 10"]], msg: "Octet 3 gặp 255, giữ nguyên 10. Ba octet đầu là phần mạng." },
      { cur: 3, done: [0, 1, 2], rows: [["Địa chỉ", "00010101 (21)"], ["Mask", "00000000 (0)"], ["AND", "00000000 = 0"]], msg: "Octet 4 gặp mask toàn bit 0: x AND 0 = 0, phần host bị xóa." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng gốc", "192.168.10.0/24"], ["Khả dụng đầu tiên", "192.168.10.1 (mạng gốc + 1, là R-01)"], ["Khả dụng cuối cùng", "192.168.10.254 (broadcast - 1)"], ["Broadcast", "192.168.10.255"]], msg: "Mạng gốc của PC-01 là 192.168.10.0/24. Các địa chỉ gán được cho host chạy từ .1 tới .254." }
    ]
  },
  src: {
    name: "Ví dụ: 192.168.1.13/24",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "192.168.1.13"], ["Prefix", "/24"], ["Subnet mask", "255.255.255.0"]], msg: "Tìm mạng gốc của 192.168.1.13/24." },
      { cur: 0, done: [], rows: [["Địa chỉ", "11000000 (192)"], ["Mask", "11111111"], ["AND", "11000000 = 192"]], msg: "Octet 1 AND 255 giữ nguyên 192." },
      { cur: 1, done: [0], rows: [["Địa chỉ", "10101000 (168)"], ["Mask", "11111111"], ["AND", "10101000 = 168"]], msg: "Octet 2 AND 255 giữ nguyên 168." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ", "00000001 (1)"], ["Mask", "11111111"], ["AND", "00000001 = 1"]], msg: "Octet 3 AND 255 giữ nguyên 1." },
      { cur: 3, done: [0, 1, 2], rows: [["Địa chỉ", "00001101 (13)"], ["Mask", "00000000"], ["AND", "00000000 = 0"]], msg: "Octet 4 AND 0 thành 0." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng gốc", "192.168.1.0/24"], ["Khả dụng đầu tiên", "192.168.1.1"], ["Khả dụng cuối cùng", "192.168.1.254"], ["Broadcast", "192.168.1.255"]], msg: "Mạng gốc là 192.168.1.0/24, dải khả dụng từ 192.168.1.1 tới 192.168.1.254." }
    ]
  },
  dn: {
    name: "PC-DN-01: 192.168.20.21/24",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "192.168.20.21"], ["Prefix", "/24"], ["Subnet mask", "255.255.255.0"]], msg: "PC-DN-01 ở Đà Nẵng có cùng octet cuối 21 với PC-01. Liệu hai máy có cùng LAN?" },
      { cur: 1, done: [0], rows: [["Octet 1 và 2", "192 và 168, giữ nguyên"], ["Mask", "255.255"]], msg: "Hai octet đầu gặp 255 nên giữ nguyên 192.168." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ", "00010100 (20)"], ["Mask", "11111111"], ["AND", "00010100 = 20"]], msg: "Octet 3 giữ nguyên 20. Ở PC-01 octet này là 10." },
      { cur: 3, done: [0, 1, 2], rows: [["Địa chỉ", "00010101 (21)"], ["Mask", "00000000"], ["AND", "00000000 = 0"]], msg: "Octet 4 thành 0." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng gốc", "192.168.20.0/24"], ["Mạng gốc của PC-01", "192.168.10.0/24"], ["Cùng LAN?", "không, gói tin đi qua router"], ["Khả dụng", "192.168.20.1 đến 192.168.20.254"]], msg: "Mạng gốc khác nhau nên PC-01 và PC-DN-01 không cùng LAN; gói tin giữa hai máy phải qua router." }
    ]
  },
  p16: {
    name: "172.16.15.127/16",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "172.16.15.127"], ["Prefix", "/16"], ["Subnet mask", "16 bit 1 rồi 16 bit 0 = 255.255.0.0"]], msg: "Với prefix /16, mask chỉ có hai octet 255." },
      { cur: 0, done: [], rows: [["Địa chỉ", "10101100 (172)"], ["Mask", "11111111"], ["AND", "10101100 = 172"]], msg: "Octet 1 AND 255 giữ nguyên 172." },
      { cur: 1, done: [0], rows: [["Địa chỉ", "00010000 (16)"], ["Mask", "11111111"], ["AND", "00010000 = 16"]], msg: "Octet 2 AND 255 giữ nguyên 16." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ", "00001111 (15)"], ["Mask", "00000000"], ["AND", "00000000 = 0"]], msg: "Octet 3 gặp mask 0 nên thành 0: với /16, octet 3 đã thuộc phần host." },
      { cur: 3, done: [0, 1, 2], rows: [["Địa chỉ", "01111111 (127)"], ["Mask", "00000000"], ["AND", "00000000 = 0"]], msg: "Octet 4 cũng thành 0." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng gốc", "172.16.0.0/16"], ["Khả dụng đầu tiên", "172.16.0.1"], ["Khả dụng cuối cùng", "172.16.255.254"], ["Broadcast", "172.16.255.255"]], msg: "Phần host gồm 16 bit nên broadcast là 172.16.255.255 và địa chỉ khả dụng cuối cùng là 172.16.255.254, không phải 172.16.0.254." }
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

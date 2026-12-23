/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Địa chỉ đầu vào và bốn bước tính", table: "Bảng bit và kết quả sau bước này (dấu | là đường kẻ)" };
var SIM_NODES = [
  { label: "Địa chỉ", sub: "kèm prefix" },
  { label: "Bước 1", sub: "prefix length" },
  { label: "Bước 2", sub: "mạng gốc" },
  { label: "Bước 3", sub: "số host tối đa" },
  { label: "Bước 4", sub: "khả dụng đầu, cuối" }
];
var SIM_DATA = {
  p22: {
    name: "192.168.15.123/22 (máy đối tác)",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "192.168.15.123/22"], ["Dạng bit", "11000000.10101000.00001111.01111011"]], msg: "Máy đối tác có địa chỉ 192.168.15.123/22. Viết đủ 32 bit trước khi tính." },
      { cur: 1, done: [0], rows: [["Prefix length", "22 = 8 + 8 + 6"], ["Đặt đường kẻ", "11000000.10101000.000011|11.01111011"], ["Phần mạng", "22 bit"], ["Phần host", "10 bit"]], msg: "Đường kẻ nằm sau bit 22, tức giữa octet 3: 6 bit đầu của octet 3 là phần mạng, 2 bit cuối là phần host." },
      { cur: 2, done: [0, 1], rows: [["Địa chỉ", "11000000.10101000.000011|11.01111011"], ["Mask /22", "11111111.11111111.111111|00.00000000 = 255.255.252.0"], ["AND", "11000000.10101000.000011|00.00000000"], ["Mạng gốc", "192.168.12.0/22"]], msg: "AND với mask: phần mạng giữ nguyên, phần host thành 0. Octet 3 từ 00001111 thành 00001100 = 12." },
      { cur: 3, done: [0, 1, 2], rows: [["Số bit host", "32 - 22 = 10"], ["Tổng số địa chỉ", "2^10 = 1024"], ["Số host tối đa", "1024 - 2 = 1022"]], msg: "Trừ 2 vì địa chỉ mạng gốc và địa chỉ broadcast không gán cho máy." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Mạng gốc + 1", "192.168.12.1"], ["Broadcast (phần host toàn 1)", "11000000.10101000.000011|11.11111111 = 192.168.15.255"], ["Broadcast - 1", "192.168.15.254"]], msg: "Địa chỉ khả dụng đầu tiên là mạng gốc + 1, cuối cùng là broadcast - 1." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Mạng gốc", "192.168.12.0/22"], ["Số host tối đa", "1022"], ["Khả dụng", "192.168.12.1 – 192.168.15.254"], ["Nếu chỉ đặt octet 4 bằng 0", "192.168.15.0, sai"]], msg: "Kết quả khớp khung kiểm tra bằng ipaddress. Đặt octet cuối bằng 0 như /24 sẽ ra sai mạng gốc." }
    ]
  },
  p24: {
    name: "192.168.10.21/24 (PC-01)",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "192.168.10.21/24"], ["Dạng bit", "11000000.10101000.00001010.00010101"]], msg: "PC-01 trong LAN Hà Nội có địa chỉ 192.168.10.21/24." },
      { cur: 1, done: [0], rows: [["Prefix length", "24 = 8 + 8 + 8"], ["Đặt đường kẻ", "11000000.10101000.00001010|00010101"], ["Phần host", "8 bit, đúng octet 4"]], msg: "Với /24, đường kẻ trùng ranh giới octet 3 và octet 4." },
      { cur: 2, done: [0, 1], rows: [["Mask /24", "255.255.255.0"], ["AND", "11000000.10101000.00001010|00000000"], ["Mạng gốc", "192.168.10.0/24"]], msg: "Chỉ với /24, đặt octet 4 bằng 0 mới cho đúng mạng gốc." },
      { cur: 3, done: [0, 1, 2], rows: [["Số bit host", "32 - 24 = 8"], ["Số host tối đa", "2^8 - 2 = 254"]], msg: "LAN Hà Nội có tối đa 254 địa chỉ gán được cho máy." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Khả dụng đầu", "192.168.10.1 (R-01 đang dùng)"], ["Khả dụng cuối", "192.168.10.254"], ["Broadcast", "192.168.10.255"]], msg: "Địa chỉ khả dụng đầu tiên 192.168.10.1 đang là địa chỉ của R-01." }
    ]
  },
  p25: {
    name: "192.168.10.200/25 (nửa dành cho Wi-Fi)",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "192.168.10.200/25"], ["Dạng bit", "11000000.10101000.00001010.11001000"]], msg: "Sau khi chia LAN thành hai /25, một thiết bị Wi-Fi dự kiến nhận 192.168.10.200/25." },
      { cur: 1, done: [0], rows: [["Prefix length", "25 = 8 + 8 + 8 + 1"], ["Đặt đường kẻ", "11000000.10101000.00001010.1|1001000"], ["Bit 25", "1"]], msg: "Đường kẻ nằm sau bit đầu của octet 4. Bit 25 bằng 1 nên địa chỉ thuộc nửa sau." },
      { cur: 2, done: [0, 1], rows: [["Mask /25", "255.255.255.128"], ["AND", "11000000.10101000.00001010.1|0000000"], ["Mạng gốc", "192.168.10.128/25"]], msg: "Octet 4 từ 11001000 thành 10000000 = 128." },
      { cur: 3, done: [0, 1, 2], rows: [["Số bit host", "32 - 25 = 7"], ["Số host tối đa", "2^7 - 2 = 126"]], msg: "Mỗi nửa /25 có 126 host, bằng nửa của /24 trừ đi hai địa chỉ riêng." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Khả dụng đầu", "192.168.10.129"], ["Khả dụng cuối", "192.168.10.254"], ["Broadcast", "192.168.10.255"]], msg: "Nửa sau dùng được 192.168.10.129 đến 192.168.10.254, không chạm vào máy có dây ở nửa đầu." }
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

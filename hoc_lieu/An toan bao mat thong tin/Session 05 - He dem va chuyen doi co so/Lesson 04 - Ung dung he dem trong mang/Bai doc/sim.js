/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Bốn octet của địa chỉ IPv4 và kết luận về dải RFC 1918", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Octet 1", sub: "bit 1 đến 8" },
  { label: "Octet 2", sub: "bit 9 đến 16" },
  { label: "Octet 3", sub: "bit 17 đến 24" },
  { label: "Octet 4", sub: "bit 25 đến 32" },
  { label: "Dải RFC 1918", sub: "/8, /12 hay /16" }
];
var SIM_DATA = {
  pc01: {
    name: "PC-01: 192.168.10.21",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "192.168.10.21 (PC-01)"], ["Số bit", "32, chia 4 octet 8 bit"], ["Trọng số mỗi octet", "128 64 32 16 8 4 2 1"]], msg: "Minh đổi địa chỉ của PC-01 sang nhị phân, từng octet một." },
      { cur: 0, done: [], rows: [["Octet 1", "192 = 128 + 64"], ["Hệ 2", "11000000"]], msg: "192 = 128 + 64, nên hai bit đầu bằng 1, sáu bit sau bằng 0." },
      { cur: 1, done: [0], rows: [["Octet 2", "168 = 128 + 32 + 8"], ["Hệ 2", "10101000"]], msg: "168 = 128 + 32 + 8: bit 128, 32 và 8 bằng 1." },
      { cur: 2, done: [0, 1], rows: [["Octet 3", "10 = 8 + 2"], ["Hệ 2", "00001010"]], msg: "10 = 8 + 2. Viết đủ 8 bit nên thêm bốn số 0 bên trái." },
      { cur: 3, done: [0, 1, 2], rows: [["Octet 4", "21 = 16 + 4 + 1"], ["Hệ 2", "00010101"], ["Cả địa chỉ", "11000000.10101000.00001010.00010101"]], msg: "21 = 16 + 4 + 1. Ghép bốn octet được đủ 32 bit." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["16 bit đầu", "11000000.10101000, tức 192.168"], ["Dải", "192.168.0.0/16"], ["Kết luận", "địa chỉ riêng, dùng trong mạng nội bộ"]], msg: "16 bit đầu trùng với 192.168 nên PC-01 dùng địa chỉ riêng thuộc dải 192.168.0.0/16." }
    ]
  },
  p172in: {
    name: "172.16.15.127: thuộc dải /12",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "172.16.15.127"], ["Dải cần so", "172.16.0.0/12: 12 bit đầu cố định"]], msg: "Địa chỉ bắt đầu bằng 172 nên cần so 12 bit đầu với dải 172.16.0.0/12." },
      { cur: 0, done: [], rows: [["Octet 1", "172 = 128 + 32 + 8 + 4"], ["Hệ 2", "10101100"], ["Bit đã so", "8 bit, khớp"]], msg: "Octet đầu 172 khớp 8 bit đầu của dải." },
      { cur: 1, done: [0], rows: [["Octet 2", "16 = 16"], ["Hệ 2", "00010000"], ["4 bit đầu", "0001, khớp"]], msg: "Còn 4 bit nữa cho đủ 12 bit: 4 bit đầu của octet hai là 0001, khớp với dải." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["12 bit đầu", "khớp 172.16.0.0/12"], ["Dải", "172.16.0.0 đến 172.31.255.255"], ["Kết luận", "địa chỉ riêng"]], msg: "Octet 3 và 4 tùy ý. 172.16.15.127 thuộc dải riêng 172.16.0.0/12." }
    ]
  },
  p172out: {
    name: "172.32.0.1: không thuộc dải riêng",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "172.32.0.1"], ["Dải cần so", "172.16.0.0/12: 12 bit đầu cố định"]], msg: "Minh định xếp 172.32.0.1 vào danh sách nội bộ vì nó bắt đầu bằng 172. Kiểm tra lại bằng nhị phân." },
      { cur: 0, done: [], rows: [["Octet 1", "172"], ["Hệ 2", "10101100"], ["Bit đã so", "8 bit, khớp"]], msg: "8 bit đầu khớp, nhưng dải /12 còn 4 bit nữa." },
      { cur: 1, done: [0], fail: [1], rows: [["Octet 2", "32 = 32"], ["Hệ 2", "00100000"], ["4 bit đầu", "0010, khác 0001"]], msg: "Octet hai 32 có 4 bit đầu là 0010, không khớp 0001." },
      { cur: -1, done: [0, 2, 3], fail: [1, 4], rows: [["Kết luận", "không thuộc 172.16.0.0/12"], ["Dải /12 kết thúc ở", "172.31.255.255"], ["Cách sửa", "octet hai phải từ 16 tới 31"]], msg: "172.32.0.1 nằm ngoài dải 172.16.0.0 đến 172.31.255.255, không phải địa chỉ riêng theo RFC 1918." }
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

/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các bước tính số host tối đa từ prefix length", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Prefix /n", sub: "đọc sau dấu /" },
  { label: "Bit mạng", sub: "n bit đầu" },
  { label: "Bit host", sub: "h = 32 - n" },
  { label: "2^h", sub: "số tổ hợp" },
  { label: "Số host tối đa", sub: "2^h - 2" }
];
var SIM_DATA = {
  p24: {
    name: "/24: LAN Hà Nội 192.168.10.0/24",
    frames: [
      { cur: -1, done: [], rows: [["Dải", "192.168.10.0/24"], ["Câu hỏi", "dải này gán được tối đa bao nhiêu host?"]], msg: "Chị Hạnh hỏi dải 192.168.10.0/24 của văn phòng Hà Nội còn chứa được bao nhiêu máy." },
      { cur: 0, done: [], rows: [["Prefix length", "24"], ["Ý nghĩa", "24 bit đầu dành cho dải mạng"]], msg: "Số sau dấu / là prefix length: n = 24." },
      { cur: 1, done: [0], rows: [["Phần mạng", "24 bit = 3 octet đầu"], ["Giá trị", "192.168.10"]], msg: "24 bit đầu là phần mạng, giống nhau ở mọi máy trong dải: 192.168.10." },
      { cur: 2, done: [0, 1], rows: [["Phần host", "h = 32 - 24 = 8 bit"], ["Giá trị", "octet 4, từ 00000000 đến 11111111"]], msg: "Phần còn lại là phần host: 8 bit, đúng bằng octet cuối." },
      { cur: 3, done: [0, 1, 2], rows: [["2^h", "2^8 = 256 tổ hợp"], ["Địa chỉ", "192.168.10.0 đến 192.168.10.255"]], msg: "8 bit host tạo được 256 tổ hợp, tức 256 địa chỉ trong dải." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Host toàn 0", "192.168.10.0, địa chỉ mạng"], ["Host toàn 1", "192.168.10.255, địa chỉ broadcast"], ["Còn lại", "256 - 2 = 254"]], msg: "Bỏ hai địa chỉ không gán cho host: địa chỉ mạng và địa chỉ broadcast." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Số host tối đa", "254"], ["Gán được", "192.168.10.1 đến 192.168.10.254"]], msg: "Dải /24 có tối đa 254 host, không phải 256." }
    ]
  },
  p25: {
    name: "/25: ranh giới nằm trong octet 4",
    frames: [
      { cur: -1, done: [], rows: [["Prefix", "/25"], ["Câu hỏi", "số host tối đa?"]], msg: "Xét một dải có prefix /25." },
      { cur: 1, done: [0], rows: [["Phần mạng", "25 bit: 3 octet đầu và 1 bit đầu của octet 4"]], msg: "Ranh giới không rơi đúng sau một octet: phần mạng lấy thêm 1 bit của octet 4." },
      { cur: 2, done: [0, 1], rows: [["Phần host", "h = 32 - 25 = 7 bit"]], msg: "Còn 7 bit cho phần host." },
      { cur: 3, done: [0, 1, 2], rows: [["2^h", "2^7 = 128"]], msg: "7 bit tạo được 128 tổ hợp." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Phép tính", "128 - 2"], ["Số host tối đa", "126"]], msg: "Trừ địa chỉ mạng và broadcast: dải /25 có tối đa 126 host, khoảng một nửa của /24." }
    ]
  },
  p22: {
    name: "/22: phần host dài hơn 1 octet",
    frames: [
      { cur: -1, done: [], rows: [["Prefix", "/22"], ["Câu hỏi", "số host tối đa?"]], msg: "Xét một dải có prefix /22." },
      { cur: 1, done: [0], rows: [["Phần mạng", "22 bit: 2 octet đầu và 6 bit đầu của octet 3"]], msg: "Phần mạng dừng ở giữa octet 3." },
      { cur: 2, done: [0, 1], rows: [["Phần host", "h = 32 - 22 = 10 bit"], ["Gồm", "2 bit cuối octet 3 và cả octet 4"]], msg: "Phần host có 10 bit, trải qua hai octet." },
      { cur: 3, done: [0, 1, 2], rows: [["2^h", "2^10 = 1024"]], msg: "10 bit tạo được 1024 tổ hợp." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Phép tính", "1024 - 2"], ["Số host tối đa", "1022"]], msg: "Dải /22 có tối đa 1022 host. Prefix nhỏ hơn thì phần host dài hơn và dải chứa nhiều host hơn." }
    ]
  },
  p30: {
    name: "/30: dải rất nhỏ",
    frames: [
      { cur: -1, done: [], rows: [["Prefix", "/30"], ["Câu hỏi", "số host tối đa?"]], msg: "Xét một dải có prefix /30." },
      { cur: 2, done: [0, 1], rows: [["Phần mạng", "30 bit"], ["Phần host", "h = 32 - 30 = 2 bit"]], msg: "Chỉ còn 2 bit cho phần host." },
      { cur: 3, done: [0, 1, 2], rows: [["2^h", "2^2 = 4"], ["Tổ hợp", "00, 01, 10, 11"]], msg: "2 bit có 4 tổ hợp: 00, 01, 10, 11." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["00", "địa chỉ mạng"], ["11", "địa chỉ broadcast"], ["01 và 10", "gán được cho host"]], msg: "Tổ hợp 00 và 11 không gán cho host." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Phép tính", "4 - 2"], ["Số host tối đa", "2"]], msg: "Dải /30 chỉ có 2 host, vừa đủ cho hai thiết bị nối trực tiếp với nhau." }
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

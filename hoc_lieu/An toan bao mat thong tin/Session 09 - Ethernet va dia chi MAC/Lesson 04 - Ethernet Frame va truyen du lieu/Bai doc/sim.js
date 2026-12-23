/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các thiết bị trong LAN Hà Nội (số cổng theo SW-01)", table: "Các trường của frame và trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "cổng 1, MAC ...:01" },
  { label: "SW-01", sub: "switch" },
  { label: "SRV-01", sub: "cổng 10, MAC ...:10" },
  { label: "PC-02", sub: "cổng 2, MAC ...:02" },
  { label: "PC-03", sub: "cổng 3, MAC ...:03" }
];
var SIM_DATA = {
  build: {
    name: "PC-01 dựng frame gửi SRV-01",
    frames: [
      { cur: 0, done: [], rows: [["Data", "packet IPv4 1000 byte (đơn đặt tour)"]], msg: "Tầng 3 của PC-01 giao xuống một packet IPv4 dài 1000 byte. Tầng 2 bắt đầu dựng frame quanh packet này." },
      { cur: 0, done: [], rows: [["MAC đích (6 byte)", "AA:00:00:00:00:10 (SRV-01)"], ["MAC nguồn (6 byte)", "AA:00:00:00:00:01 (PC-01)"], ["Type (2 byte)", "0x0800, IPv4"], ["Data", "1000 byte"]], msg: "Header gồm MAC đích, MAC nguồn và Type. Type 0x0800 cho biết Data là packet IPv4." },
      { cur: 0, done: [], rows: [["FCS (4 byte)", "giá trị CRC tính từ nội dung frame"], ["Kích thước frame", "6 + 6 + 2 + 1000 + 4 = 1018 byte, hợp lệ"], ["Gửi trước frame", "preamble 7 byte + SFD 1 byte, không tính vào frame"]], msg: "PC-01 tính FCS và gắn vào cuối frame. Frame dài 1018 byte, nằm trong khoảng 64 đến 1518." },
      { cur: 1, done: [0], rows: [["SW-01 tính lại FCS", "khớp"], ["MAC đích", "AA:00:00:00:00:10, có trong bảng MAC ở cổng 10"], ["Cổng ra", "chỉ cổng 10"]], msg: "SW-01 nhận đủ frame, tính lại FCS thấy khớp, rồi chuyển frame ra cổng 10." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["SRV-01 kiểm tra MAC đích", "đúng địa chỉ của mình"], ["SRV-01 tính lại FCS", "khớp"], ["Đọc Type 0x0800", "giao Data cho IPv4"]], msg: "SRV-01 thấy MAC đích là của mình, FCS khớp, đọc Type 0x0800 rồi giao packet lên tầng IPv4." }
    ]
  },
  error: {
    name: "Frame sai bit trên cáp cổng 3",
    frames: [
      { cur: 4, done: [], rows: [["MAC đích", "AA:00:00:00:00:10 (SRV-01)"], ["MAC nguồn", "AA:00:00:00:00:03 (PC-03)"], ["Type", "0x0800, IPv4"], ["FCS do PC-03 ghi", "giá trị A"]], msg: "PC-03 dựng frame gửi SRV-01 và ghi FCS là giá trị A, tính từ nội dung đúng." },
      { cur: -1, done: [4], fail: [4], rows: [["Trên đoạn cáp cổng 3", "nhiễu làm đổi vài bit trong Data"], ["FCS trong frame", "vẫn là giá trị A"]], msg: "Đoạn cáp hỏng làm vài bit trong Data bị đổi. FCS mang theo vẫn là giá trị cũ." },
      { cur: 1, done: [4], fail: [1], rows: [["SW-01 tính lại từ frame nhận được", "giá trị B"], ["So với FCS trong frame", "B khác A"], ["Kết luận", "frame sai bit"]], msg: "SW-01 tính lại từ nội dung nhận được, ra giá trị B khác A. Frame đã bị sai trên đường truyền." },
      { cur: -1, done: [1, 4], fail: [1], rows: [["Việc SW-01 làm", "hủy frame, không chuyển ra cổng 10"], ["SRV-01", "không nhận dữ liệu sai"], ["Hướng xử lý", "kiểm tra hoặc thay cáp cổng 3, chưa cần thay switch"]], msg: "SW-01 hủy frame nên SRV-01 không nhận đơn đặt tour bị sai. Frame bị hủy nhiều ở cổng 3 là dấu hiệu cần kiểm tra cáp." }
    ]
  },
  broadcast: {
    name: "Broadcast: frame tới mọi máy",
    frames: [
      { cur: 0, done: [], rows: [["MAC đích", "FF:FF:FF:FF:FF:FF (48 bit toàn 1)"], ["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["Type", "0x0806, ARP"]], msg: "PC-01 cần hỏi MAC ứng với một địa chỉ IP nên gửi bản tin ARP. Chưa biết bên nhận là ai, PC-01 dùng MAC đích broadcast." },
      { cur: 1, done: [0], rows: [["SW-01 tính lại FCS", "khớp"], ["MAC đích", "broadcast"], ["Cổng ra", "mọi cổng trừ cổng 1"]], msg: "FCS khớp. MAC đích là broadcast nên SW-01 gửi frame ra mọi cổng, trừ cổng 1 nơi frame đi vào." },
      { cur: -1, done: [0, 1], ok: [2, 3, 4], rows: [["SRV-01, PC-02, PC-03", "nhận frame vì MAC đích là broadcast"], ["Đọc Type 0x0806", "giao Data cho ARP"]], msg: "Mọi máy trong LAN đều nhận frame. Mỗi máy đọc Type 0x0806 và giao phần Data cho ARP xử lý." }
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

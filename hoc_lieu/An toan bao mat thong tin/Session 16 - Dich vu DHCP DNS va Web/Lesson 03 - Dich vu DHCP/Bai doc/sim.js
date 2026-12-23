/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Mạng HN-NV 10.20.0.0/23: các thiết bị nối vào SW-01", table: "Gói tin và trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-05", sub: "MAC ...:05, máy mới" },
  { label: "SW-01", sub: "switch của LAN" },
  { label: "PC-06", sub: "máy khác cùng LAN" },
  { label: "R-01", sub: "máy chủ DHCP, 10.20.0.1" },
  { label: "PRN-01", sub: "máy in, MAC ...:50" }
];
var SIM_DATA = {
  dora: {
    name: "PC-05 bật lên: bốn bước DORA",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ IP của PC-05", "chưa có"], ["Biết máy chủ DHCP", "chưa"], ["Kho của R-01", "10.20.0.11 đến 10.20.1.254, còn trống"]], msg: "PC-05 vừa bật nguồn. Nó chưa có địa chỉ IP và chưa biết máy chủ DHCP nào, nên phải đi hỏi." },
      { cur: 1, done: [0, 2, 3, 4], rows: [["Bước 1", "Discover (broadcast)"], ["IP nguồn / đích", "0.0.0.0 / 255.255.255.255"], ["MAC nguồn / đích", "AA:00:00:00:00:05 / FF:FF:FF:FF:FF:FF"], ["Ai nhận", "mọi máy trong LAN: PC-06, R-01, PRN-01"]], msg: "PC-05 gửi Discover bằng broadcast. SW-01 chuyển ra mọi cổng; PC-06 và PRN-01 bỏ qua vì không phải máy chủ DHCP, chỉ R-01 xử lý." },
      { cur: 3, done: [0], rows: [["Bước 2", "Offer"], ["IP nguồn / đích", "10.20.0.1 / 10.20.0.105"], ["MAC nguồn / đích", "AA:00:00:00:00:F1 / AA:00:00:00:00:05"], ["Đề nghị", "10.20.0.105, mask 255.255.254.0, gateway 10.20.0.1, DNS 10.20.2.200, thuê 8 ngày"]], msg: "R-01 chọn một địa chỉ còn trống trong kho và gửi Offer tới đúng MAC của PC-05. PC-06 không nhận gói này." },
      { cur: 0, done: [2, 3, 4], rows: [["Bước 3", "Request (broadcast)"], ["IP nguồn / đích", "0.0.0.0 / 255.255.255.255"], ["MAC nguồn / đích", "AA:00:00:00:00:05 / FF:FF:FF:FF:FF:FF"], ["Nội dung", "xin dùng 10.20.0.105, chọn máy chủ 10.20.0.1"]], msg: "PC-05 vẫn dùng nguồn 0.0.0.0 vì chưa được phép dùng địa chỉ. Request là broadcast để mọi máy chủ DHCP biết PC-05 chọn đề nghị của R-01." },
      { cur: 3, done: [0], rows: [["Bước 4", "Acknowledge (ACK)"], ["IP nguồn / đích", "10.20.0.1 / 10.20.0.105"], ["MAC nguồn / đích", "AA:00:00:00:00:F1 / AA:00:00:00:00:05"], ["Bảng thuê của R-01", "10.20.0.105 cho AA:00:00:00:00:05, 8 ngày"]], msg: "R-01 xác nhận và ghi vào bảng thuê. Từ lúc nhận ACK, PC-05 mới dùng 10.20.0.105." },
      { cur: -1, done: [1, 2, 4], ok: [0, 3], rows: [["IP / mask", "10.20.0.105 / 255.255.254.0"], ["Default gateway", "10.20.0.1"], ["Máy chủ DNS", "10.20.2.200 (SRV-01)"], ["Gia hạn", "sau 4 ngày, Request gửi thẳng tới R-01"]], msg: "PC-05 có đủ cấu hình để mở trang đặt tour. Khi đã dùng một nửa thời gian thuê, nó xin gia hạn mà không cần Discover lại." }
    ]
  },
  apipa: {
    name: "R-01 hết địa chỉ: PC-05 tự gán 169.254.x.x",
    frames: [
      { cur: 3, done: [], fail: [3], rows: [["Kho của R-01", "500/500 địa chỉ đã cho thuê"], ["Địa chỉ IP của PC-05", "chưa có"]], msg: "Kho 500 địa chỉ của R-01 đã cho thuê hết, ví dụ sau một đợt làm cạn kho bằng hàng trăm MAC giả. PC-05 vừa bật nguồn." },
      { cur: 1, done: [0, 2, 3, 4], rows: [["Bước 1", "Discover (broadcast)"], ["IP nguồn / đích", "0.0.0.0 / 255.255.255.255"], ["MAC nguồn / đích", "AA:00:00:00:00:05 / FF:FF:FF:FF:FF:FF"], ["Điều kiện 1: Discover tới máy chủ", "đạt"]], msg: "Discover vẫn tới được R-01 vì cùng LAN. Điều kiện thứ nhất đạt." },
      { cur: 3, done: [0], fail: [3], rows: [["Điều kiện 2: còn địa chỉ để cấp", "không đạt"], ["Offer", "không có"], ["PC-05", "gửi lại Discover vài lần, vẫn không có Offer"]], msg: "R-01 không còn địa chỉ để đề nghị nên không gửi Offer. PC-05 thử lại vài lần rồi bỏ cuộc." },
      { cur: -1, done: [1, 2, 4], fail: [0], rows: [["Địa chỉ PC-05 tự gán", "169.254.112.40 (APIPA)"], ["Default gateway", "không có"], ["Ra khỏi LAN, mở trang đặt tour", "không được"], ["Sau đó", "PC-05 định kỳ xin lại"]], msg: "Windows tự gán một địa chỉ trong 169.254.0.0/16. Máy chỉ nói chuyện được trong đường link, không ra được gateway 10.20.0.1. Cần giải phóng kho và tìm nguồn MAC lạ." }
    ]
  },
  reserve: {
    name: "PRN-01 nhận địa chỉ giữ chỗ",
    frames: [
      { cur: 3, done: [], rows: [["Giữ chỗ trên R-01", "AA:00:00:00:00:50 luôn nhận 10.20.0.50"], ["PRN-01", "vừa bật nguồn, chưa có địa chỉ"]], msg: "Chị Hạnh tạo giữ chỗ (reservation) trên R-01: MAC của PRN-01 gắn cố định với 10.20.0.50." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Bước 1", "Discover (broadcast)"], ["IP nguồn / đích", "0.0.0.0 / 255.255.255.255"], ["MAC nguồn / đích", "AA:00:00:00:00:50 / FF:FF:FF:FF:FF:FF"]], msg: "Máy in vẫn đi xin địa chỉ qua DORA như mọi máy khác." },
      { cur: 3, done: [4], rows: [["Bước 2", "Offer"], ["R-01 tra MAC nguồn", "AA:00:00:00:00:50 có trong danh sách giữ chỗ"], ["IP nguồn / đích", "10.20.0.1 / 10.20.0.50"], ["MAC nguồn / đích", "AA:00:00:00:00:F1 / AA:00:00:00:00:50"]], msg: "R-01 thấy MAC này có giữ chỗ nên đề nghị đúng 10.20.0.50 thay vì một địa chỉ trống bất kỳ." },
      { cur: -1, done: [1, 3], ok: [4], rows: [["Bước 3, 4", "Request, ACK như mọi máy"], ["PRN-01", "10.20.0.50"], ["Lần bật nguồn sau", "vẫn 10.20.0.50"], ["Máy khác in", "luôn tìm thấy máy in ở 10.20.0.50"]], msg: "Sau Request và ACK, PRN-01 dùng 10.20.0.50. Lần nào bật lại cũng vậy, và R-01 không bao giờ cấp địa chỉ này cho máy khác." }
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

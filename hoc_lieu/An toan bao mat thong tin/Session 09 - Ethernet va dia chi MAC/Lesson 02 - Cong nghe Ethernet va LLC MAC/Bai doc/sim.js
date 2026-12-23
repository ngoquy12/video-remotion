/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Packet của PC-03 đi xuống qua hai tầng con của tầng 2 rồi ra môi trường", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Tầng 3", sub: "packet IPv4" },
  { label: "LLC", sub: "tầng con trên" },
  { label: "MAC", sub: "tầng con dưới, trên NIC" },
  { label: "Tầng 1", sub: "tín hiệu, trên NIC" },
  { label: "Môi trường", sub: "cáp hoặc sóng" },
  { label: "Thiết bị kế tiếp", sub: "SW-01 hoặc AP-01" }
];
var SIM_DATA = {
  cable: {
    name: "PC-03 gửi qua card Ethernet",
    frames: [
      { cur: 0, done: [], rows: [["NIC đang dùng", "card Ethernet, MAC AA:00:00:00:00:03"], ["Packet", "IP nguồn của PC-03, IP đích 192.168.10.10 (SRV-01)"]], msg: "PC-03 còn nối cáp vào cổng 3 của SW-01. Tầng 3 tạo packet IPv4 gửi SRV-01 và giao xuống tầng 2." },
      { cur: 1, done: [0], rows: [["Việc của LLC", "nhận packet, ghi frame chở giao thức IPv4"], ["Phần giống mọi công nghệ", "có, LLC không phụ thuộc cáp hay sóng"]], msg: "LLC là tầng con trên, giáp tầng 3. Nó nhận packet và ghi lại frame này chở IPv4 để SRV-01 giao đúng phần xử lý IPv4." },
      { cur: 2, done: [0, 1], rows: [["Công nghệ của tầng con MAC", "Ethernet"], ["MAC nguồn", "AA:00:00:00:00:03 (card Ethernet)"], ["MAC đích", "AA:00:00:00:00:10 (SRV-01)"], ["Truy cập môi trường", "đưa frame ra cáp khi được phép"]], msg: "Tầng con MAC của card Ethernet đóng frame, ghi MAC nguồn và MAC đích, rồi quyết định lúc đưa frame ra cáp." },
      { cur: 3, done: [0, 1, 2], rows: [["Tầng 1", "biến bit thành tín hiệu điện"], ["Môi trường", "cáp đồng tới cổng 3 của SW-01"]], msg: "Tầng 1 trên card Ethernet tín hiệu hóa từng bit thành tín hiệu điện." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Thiết bị kế tiếp", "SW-01, thiết bị đại diện tầng 2"], ["SW-01 đọc", "MAC đích AA:00:00:00:00:10 trong header"], ["Cổng ra", "cổng 10, nơi nối SRV-01"], ["Có mở packet không", "không cần"]], msg: "SW-01 nhận frame, đọc MAC đích trong header và chuyển ra cổng 10. Switch không cần mở packet để đọc IP." }
    ]
  },
  wifi: {
    name: "PC-03 gửi qua USB Wi-Fi",
    frames: [
      { cur: 0, done: [], rows: [["NIC đang dùng", "USB Wi-Fi vừa gắn, MAC AA:00:00:00:00:33"], ["Packet", "vẫn là IPv4, đích 192.168.10.10 (SRV-01)"]], msg: "PC-03 đã chuyển ra chỗ không có ổ mạng và gắn USB Wi-Fi. Tầng 3 vẫn tạo packet IPv4 như trước." },
      { cur: 1, done: [0], rows: [["Việc của LLC", "giống hệt khi dùng cáp"], ["Tầng 3 có phải đổi gì", "không"]], msg: "LLC làm đúng việc như khi dùng cáp. Tầng 3 không biết và không cần biết bên dưới là cáp hay sóng." },
      { cur: 2, done: [0, 1], rows: [["Công nghệ của tầng con MAC", "Wi-Fi"], ["MAC nguồn", "AA:00:00:00:00:33 (USB Wi-Fi)"], ["Truy cập môi trường", "theo quy tắc riêng của Wi-Fi"]], msg: "Tầng con MAC lúc này nằm trên USB Wi-Fi: công nghệ khác, quy tắc truy cập môi trường khác, và MAC nguồn là MAC của USB Wi-Fi." },
      { cur: 3, done: [0, 1, 2], rows: [["Tầng 1", "biến bit thành sóng điện từ"], ["Môi trường", "vô tuyến, tới AP-01"]], msg: "Tầng 1 trên USB Wi-Fi phát bit thành sóng điện từ thay cho tín hiệu điện." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Thiết bị kế tiếp", "AP-01"], ["Số NIC của PC-03", "2: card Ethernet và USB Wi-Fi"], ["Số địa chỉ MAC của PC-03", "2: ...:03 và ...:33"]], msg: "Frame tới AP-01. Gắn USB Wi-Fi là thêm một NIC, nên PC-03 có thêm một địa chỉ MAC." }
    ]
  },
  filter: {
    name: "AP-01 lọc MAC, khai nhầm MAC cũ",
    frames: [
      { cur: -1, done: [], rows: [["Danh sách MAC của AP-01", "AA:00:00:00:00:03 (Minh chép từ nhãn card Ethernet)"], ["NIC PC-03 sắp dùng", "USB Wi-Fi, MAC AA:00:00:00:00:33"]], msg: "AP-01 chỉ cho các MAC trong danh sách vào mạng. Minh đã khai MAC ghi trên nhãn card Ethernet của PC-03." },
      { cur: 2, done: [], rows: [["Yêu cầu kết nối", "do USB Wi-Fi gửi"], ["MAC nguồn", "AA:00:00:00:00:33"]], msg: "USB Wi-Fi gửi yêu cầu kết nối tới AP-01. Tầng con MAC của USB Wi-Fi ghi MAC của chính nó làm MAC nguồn." },
      { cur: 4, done: [2, 3], rows: [["Môi trường", "sóng điện từ tới AP-01"], ["MAC nguồn trên frame", "AA:00:00:00:00:33"]], msg: "Yêu cầu đi qua sóng tới AP-01, mang MAC nguồn của USB Wi-Fi, không phải MAC của card Ethernet." },
      { cur: -1, done: [2, 3, 4], fail: [5], rows: [["AP-01 so danh sách", "AA:00:00:00:00:33 không có trong danh sách"], ["Kết quả", "từ chối, PC-03 không vào được Wi-Fi"], ["Cách sửa", "khai MAC của đúng card đang dùng: AA:00:00:00:00:33"]], msg: "AP-01 không tìm thấy MAC này trong danh sách nên từ chối. Mỗi NIC có MAC riêng; phải khai MAC của USB Wi-Fi." }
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

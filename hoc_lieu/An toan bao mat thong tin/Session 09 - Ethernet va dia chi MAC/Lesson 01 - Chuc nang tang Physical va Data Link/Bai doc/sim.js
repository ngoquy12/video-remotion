/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi của packet: hai tầng dưới cùng trên NIC của PC-01 và SRV-01", table: "Đơn vị dữ liệu và phần được thêm hoặc bóc ở bước này" };
var SIM_NODES = [
  { label: "PC-01 tầng 2", sub: "Data Link, trên NIC" },
  { label: "PC-01 tầng 1", sub: "Physical, trên NIC" },
  { label: "Cáp và SW-01", sub: "cổng 1 rồi cổng 10" },
  { label: "SRV-01 tầng 1", sub: "Physical, trên NIC" },
  { label: "SRV-01 tầng 2", sub: "Data Link, trên NIC" },
  { label: "SRV-01 tầng 3", sub: "Network, hệ điều hành" }
];
var SIM_DATA = {
  good: {
    name: "Cáp tốt: PC-01 gửi packet tới SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["Đơn vị dữ liệu", "packet"], ["Nội dung", "IP nguồn 192.168.10.21, IP đích 192.168.10.10, segment TCP cổng 443"], ["Vị trí", "tầng 3 của PC-01, sắp giao xuống tầng 2"]], msg: "Chị Lan mở trang đặt tour. Tầng 3 của PC-01 đã có packet gửi SRV-01 và giao xuống tầng 2 trên card mạng." },
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "frame"], ["Phần được thêm phía trước", "header: MAC đích AA:00:00:00:00:10, MAC nguồn AA:00:00:00:00:01"], ["Phần được thêm phía sau", "trailer: thông tin kiểm tra lỗi"], ["Packet bên trong", "giữ nguyên, tầng 2 không sửa"]], msg: "Tầng 2 của PC-01 đóng gói: thêm header phía trước và trailer phía sau packet, được frame." },
      { cur: 1, done: [0], rows: [["Đơn vị dữ liệu", "bit"], ["Việc làm", "tín hiệu hóa: biến từng bit của frame thành tín hiệu điện"], ["Phần được thêm hoặc bóc", "không có; tầng 1 không đọc nội dung"]], msg: "Tầng 1 của PC-01 nhận frame và biến từng bit thành tín hiệu điện trên cáp đồng nối cổng 1 của SW-01." },
      { cur: 2, done: [0, 1], rows: [["Đơn vị dữ liệu", "tín hiệu điện trên cáp"], ["Đường đi", "cáp tới cổng 1, SW-01 chuyển frame ra cổng 10, cáp tới SRV-01"], ["Tình trạng cáp", "tốt, không có bit sai"]], msg: "Tín hiệu đi trên cáp tới SW-01. Switch chuyển frame sang cổng 10 nối SRV-01; cách switch làm việc học ở Lesson 02 và Session 10." },
      { cur: 3, done: [0, 1, 2], rows: [["Đơn vị dữ liệu", "bit"], ["Việc làm", "đổi tín hiệu điện ngược lại thành bit"], ["Phần được thêm hoặc bóc", "không có"]], msg: "Tầng 1 của SRV-01 nhận tín hiệu điện và đổi lại thành dãy bit, giao lên tầng 2." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Đơn vị dữ liệu", "frame, rồi packet"], ["Kiểm tra trailer", "không có lỗi"], ["Phần được bóc", "header và trailer tầng 2"], ["Còn lại", "packet 192.168.10.21 tới 192.168.10.10"]], msg: "Tầng 2 của SRV-01 ghép bit thành frame, kiểm tra trailer thấy không lỗi, bóc header và trailer, còn lại packet." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["Đơn vị dữ liệu", "packet"], ["Nhận ở", "tầng 3 của SRV-01"], ["So với lúc gửi", "giống hệt packet ở tầng 3 của PC-01"]], msg: "Tầng 3 của SRV-01 nhận đúng packet mà PC-01 gửi. Phần việc của hai tầng dưới cùng đã xong." }
    ]
  },
  noise: {
    name: "Cáp cổng 10 bị nhiễu: frame lỗi",
    frames: [
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "frame"], ["Phần được thêm", "header (MAC đích, MAC nguồn) và trailer (kiểm tra lỗi)"], ["Tình trạng cáp cổng 10", "chạy sát động cơ máy lạnh"]], msg: "PC-01 đóng gói packet thành frame như bình thường. Sợi cáp từ cổng 10 của SW-01 tới SRV-01 chạy sát động cơ máy lạnh." },
      { cur: 1, done: [0], rows: [["Đơn vị dữ liệu", "bit"], ["Việc làm", "biến bit thành tín hiệu điện"]], msg: "Tầng 1 của PC-01 đưa tín hiệu điện ra cáp. Đoạn từ PC-01 tới SW-01 không có vấn đề." },
      { cur: 2, done: [0, 1], fail: [2], rows: [["Đơn vị dữ liệu", "tín hiệu điện trên cáp"], ["Sự cố", "nhiễu điện từ trên cáp cổng 10 làm đổi vài bit"], ["Đèn cổng 10", "vẫn sáng, vì vẫn có tín hiệu"]], msg: "Trên cáp cổng 10, nhiễu điện từ làm vài bit bị đổi. Đèn cổng vẫn sáng vì hai đầu cáp vẫn có tín hiệu." },
      { cur: 3, done: [0, 1], fail: [2], rows: [["Đơn vị dữ liệu", "bit"], ["Việc làm", "đổi tín hiệu thành bit"], ["Kết quả", "đủ số bit, trong đó có bit sai; tầng 1 không biết bit nào sai"]], msg: "Tầng 1 của SRV-01 vẫn đổi được tín hiệu thành bit. Tầng 1 không kiểm tra nội dung nên không biết có bit sai." },
      { cur: 4, done: [0, 1, 3], fail: [2, 4], rows: [["Đơn vị dữ liệu", "frame"], ["Kiểm tra trailer", "báo lỗi"], ["Việc làm", "hủy cả frame"], ["Phần được bóc", "không có; packet bị bỏ cùng frame"]], msg: "Tầng 2 của SRV-01 kiểm tra bằng trailer, phát hiện frame bị lỗi trên đường và hủy cả frame." },
      { cur: -1, done: [0, 1, 3], fail: [2, 4, 5], rows: [["Tầng 3 của SRV-01", "không nhận được packet"], ["Triệu chứng", "trang đặt tour lúc được lúc không"], ["Chỗ cần sửa", "cáp cổng 10 (tầng 1), không phải địa chỉ IP"]], msg: "Không có packet nào lên tầng 3 nên trang không mở. Đổi IP không giải quyết được; phải đi lại hoặc thay sợi cáp." }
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

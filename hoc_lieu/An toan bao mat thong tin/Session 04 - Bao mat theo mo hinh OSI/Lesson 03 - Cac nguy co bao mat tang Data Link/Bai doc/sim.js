/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Thiết bị trong LAN Hà Nội (số cổng theo SW-01)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "cổng 1, 192.168.10.21" },
  { label: "PC-03", sub: "cổng 3, vừa bật máy" },
  { label: "SW-01", sub: "switch 24 cổng" },
  { label: "R-01", sub: "cổng 24, 192.168.10.1" },
  { label: "LAPTOP-LA", sub: "cổng 15, MAC ...:99" }
];
var SIM_DATA = {
  normal: {
    name: "ARP bình thường: PC-01 hỏi MAC của R-01",
    frames: [
      { cur: -1, done: [], fail: [], ok: [], rows: [["Bảng ARP của PC-01: 192.168.10.1", "chưa có"], ["Việc cần làm", "PC-01 mở www.saobien.example, bản tin phải qua R-01"]], msg: "Chị Lan mở website công khai trên PC-01. Đích ở ngoài LAN nên frame phải gửi tới R-01, nhưng PC-01 mới biết IP 192.168.10.1, chưa biết MAC." },
      { cur: 0, done: [2], fail: [], ok: [], rows: [["Câu hỏi ARP", "192.168.10.1 có MAC gì?"], ["Gửi tới", "cả LAN (broadcast), SW-01 chuyển ra các cổng còn lại"], ["Bảng ARP của PC-01: 192.168.10.1", "chưa có"]], msg: "PC-01 hỏi cả LAN: địa chỉ IP 192.168.10.1 có MAC gì? SW-01 chuyển câu hỏi ra các cổng còn lại." },
      { cur: 3, done: [2], fail: [], ok: [0], rows: [["Người trả lời", "R-01: 192.168.10.1 có MAC AA:00:00:00:00:F1"], ["Bảng ARP của PC-01: 192.168.10.1", "AA:00:00:00:00:F1 (vừa ghi)"]], msg: "R-01 trả lời đúng MAC của mình. PC-01 tin câu trả lời và ghi vào bảng ARP." },
      { cur: -1, done: [0, 2], fail: [], ok: [3], rows: [["MAC đích của frame", "AA:00:00:00:00:F1"], ["SW-01 chuyển ra", "cổng 24"], ["Bản tin đi tới", "R-01, rồi ra Internet"]], msg: "Frame mang MAC đích AA:00:00:00:00:F1. SW-01 tra bảng MAC và chuyển ra cổng 24; bản tin tới đúng R-01." }
    ]
  },
  spoof: {
    name: "ARP giả mạo: LAPTOP-LA nhận là R-01",
    frames: [
      { cur: 4, done: [], fail: [], ok: [], rows: [["Bảng ARP của PC-01: 192.168.10.1", "AA:00:00:00:00:F1"], ["Bảng MAC của SW-01", "thêm CC:00:00:00:00:99, cổng 15"]], msg: "LAPTOP-LA cắm vào cổng 15 và gửi frame đầu tiên; SW-01 học MAC CC:00:00:00:00:99 ở cổng 15. Bảng ARP của PC-01 vẫn đúng." },
      { cur: 0, done: [2], fail: [], ok: [], rows: [["Câu hỏi ARP", "192.168.10.1 có MAC gì?"], ["Lý do hỏi lại", "dòng cũ trong bảng ARP chỉ giữ một thời gian"], ["Bảng ARP của PC-01: 192.168.10.1", "AA:00:00:00:00:F1"]], msg: "Dòng của R-01 trong bảng ARP hết thời hạn, PC-01 hỏi lại cả LAN. Câu hỏi tới cả R-01 lẫn LAPTOP-LA." },
      { cur: -1, done: [2, 3], fail: [0, 4], ok: [], rows: [["Câu trả lời giả", "LAPTOP-LA: 192.168.10.1 có MAC CC:00:00:00:00:99"], ["Bảng ARP của PC-01: 192.168.10.1", "CC:00:00:00:00:99 (sai)"]], msg: "LAPTOP-LA cũng trả lời, tự nhận là có MAC của 192.168.10.1. PC-01 không kiểm tra người trả lời nên ghi câu trả lời giả vào bảng ARP." },
      { cur: -1, done: [0, 2], fail: [4], ok: [], rows: [["MAC đích của frame", "CC:00:00:00:00:99"], ["SW-01 chuyển ra", "cổng 15, đúng theo bảng MAC"], ["Bản tin đi tới", "LAPTOP-LA thay vì R-01"]], msg: "Bản tin ra Internet của PC-01 mang MAC đích CC:00:00:00:00:99. SW-01 làm đúng việc của nó và chuyển ra cổng 15: bản tin tới tay LAPTOP-LA." },
      { cur: -1, done: [0, 2, 3], fail: [4], ok: [], rows: [["LAPTOP-LA có thể", "đọc phần không mã hóa, giữ lại, hoặc chuyển tiếp cho R-01"], ["Dấu hiệu chị Lan thấy", "website lúc vào được lúc không, có lần báo lỗi chứng chỉ"]], msg: "Nếu LAPTOP-LA giữ bản tin lại, PC-01 mất kết nối ra ngoài; nếu nó chuyển tiếp cho R-01, chị Lan khó nhận ra. Phần mã hóa bằng TLS vẫn không đọc được, nên trình duyệt có thể báo lỗi chứng chỉ." }
    ]
  },
  detect: {
    name: "Phát hiện và xử lý máy lạ",
    frames: [
      { cur: -1, done: [], fail: [4], ok: [], rows: [["Báo cáo của chị Lan", "website chập chờn, có lần báo lỗi chứng chỉ"], ["Bảng ARP của PC-01: 192.168.10.1", "CC:00:00:00:00:99"]], msg: "Chị Lan báo bất thường cho IT thay vì tự xử lý. Chị Hạnh bắt đầu đối chiếu dữ liệu." },
      { cur: 2, done: [], fail: [4], ok: [], rows: [["Bảng MAC của SW-01", "CC:00:00:00:00:99 ở cổng 15"], ["Danh sách thiết bị", "không có MAC này, cổng 15 không cấp cho ai"]], msg: "Chị Hạnh xem bảng MAC của SW-01 và so với danh sách thiết bị của văn phòng: có một MAC lạ ở cổng 15 phòng họp." },
      { cur: 0, done: [2], fail: [4], ok: [], rows: [["Bảng ARP của PC-01: 192.168.10.1", "CC:00:00:00:00:99"], ["MAC đúng của R-01", "AA:00:00:00:00:F1"], ["Kết luận", "ARP giả mạo từ thiết bị ở cổng 15"]], msg: "Bảng ARP của PC-01 ghi IP của R-01 với MAC của thiết bị lạ, không khớp danh sách. Đây là ARP giả mạo." },
      { cur: -1, done: [2], fail: [], ok: [0, 3], rows: [["Việc đã làm", "rút LAPTOP-LA khỏi cổng 15, ghi biên bản, báo quản lý"], ["Bảng ARP của PC-01: 192.168.10.1", "hỏi lại, nhận AA:00:00:00:00:F1"], ["Bản tin đi tới", "R-01"]], msg: "Thiết bị lạ được rút ra và báo cáo. PC-01 hỏi lại MAC của 192.168.10.1, lần này chỉ R-01 trả lời; bản tin lại đi đúng ra cổng 24." }
    ]
  },
  dhcp: {
    name: "DHCP giả mạo: PC-03 nhận sai gateway",
    frames: [
      { cur: 1, done: [], fail: [], ok: [], rows: [["Cấu hình của PC-03", "chưa có IP, chưa có default gateway"], ["Việc cần làm", "xin cấu hình mạng bằng DHCP"]], msg: "PC-03 vừa bật máy, chưa có địa chỉ IP. Nó gửi broadcast xin cấu hình mạng." },
      { cur: 2, done: [1], fail: [], ok: [], rows: [["Yêu cầu DHCP", "broadcast, SW-01 chuyển ra các cổng còn lại"], ["Thiết bị nhận yêu cầu", "R-01 (máy chủ DHCP thật) và LAPTOP-LA"]], msg: "SW-01 chuyển yêu cầu ra các cổng còn lại. Cả R-01 và LAPTOP-LA đều nhận được." },
      { cur: -1, done: [2, 3], fail: [1, 4], ok: [], rows: [["Câu trả lời đến trước", "LAPTOP-LA"], ["IP PC-03 nhận", "192.168.10.150"], ["Default gateway PC-03 nhận", "192.168.10.99 (LAPTOP-LA), sai"]], msg: "LAPTOP-LA trả lời trước và cấp default gateway là chính nó. PC-03 nhận cấu hình đến trước nên dùng thông tin sai." },
      { cur: -1, done: [1, 2], fail: [4], ok: [], rows: [["Bản tin ra Internet của PC-03", "gửi tới default gateway 192.168.10.99"], ["SW-01 chuyển ra", "cổng 15"], ["Bản tin đi tới", "LAPTOP-LA thay vì R-01"]], msg: "Mọi bản tin ra ngoài của PC-03 đi tới LAPTOP-LA. Dấu hiệu phát hiện: default gateway của PC-03 khác 192.168.10.1, cần báo IT." }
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

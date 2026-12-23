/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Bốn tầng TCP/IP của máy đang xét và switch SW-01 (dòng dưới ghi tầng OSI tương ứng)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Application", sub: "tầng 7, 6, 5 OSI" },
  { label: "Transport", sub: "tầng 4 OSI" },
  { label: "Internet", sub: "tầng 3 OSI" },
  { label: "Network Access", sub: "tầng 2, 1 OSI" },
  { label: "SW-01", sub: "chỉ đọc MAC đích" }
];
var SIM_DATA = {
  send: {
    name: "PC-01 gửi yêu cầu đặt tour (đóng gói)",
    frames: [
      { cur: -1, done: [], rows: [["Máy đang xét", "PC-01 (192.168.10.21)"], ["Ứng dụng gửi", "trình duyệt"], ["Ứng dụng nhận", "Nginx trên SRV-01 (192.168.10.10)"]], msg: "Chị Lan bấm Đặt tour. Trình duyệt chuẩn bị gửi yêu cầu cho Nginx trên SRV-01." },
      { cur: 0, done: [], rows: [["Đơn vị dữ liệu", "data"], ["Nội dung", "yêu cầu đặt tour"], ["Giao cho", "tầng Transport"]], msg: "Tầng Application tạo data là yêu cầu đặt tour rồi giao xuống tầng 4." },
      { cur: 1, done: [0], rows: [["Nhận vào", "data"], ["Thêm", "header tầng 4: chương trình gửi là trình duyệt, chương trình nhận là Nginx"], ["Đơn vị dữ liệu", "segment"], ["Giao cho", "tầng Internet"]], msg: "Tầng 4 thêm header ghi chương trình gửi và chương trình nhận. Data cùng header này thành segment." },
      { cur: 2, done: [0, 1], rows: [["Nhận vào", "segment, giữ nguyên bên trong"], ["Thêm", "header IP: nguồn 192.168.10.21, đích 192.168.10.10"], ["Đơn vị dữ liệu", "packet"]], msg: "Tầng 3 coi cả segment là dữ liệu của mình, thêm header IP thành packet. Header tầng 4 không bị sửa." },
      { cur: 3, done: [0, 1, 2], rows: [["Thêm", "MAC nguồn AA:00:00:00:00:01, MAC đích AA:00:00:00:00:10, trailer"], ["Đơn vị dữ liệu", "frame, rồi thành bit trên cáp"]], msg: "Tầng Network Access đóng frame và đưa ra cáp nối tới SW-01." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["SW-01 đọc", "MAC đích AA:00:00:00:00:10"], ["Cổng ra", "cổng 10, tới SRV-01"], ["Header tầng 4", "không mở, đi nguyên vẹn"]], msg: "SW-01 chỉ đọc MAC đích để chọn cổng ra. Nó không cần biết bên trong là yêu cầu cho Nginx." }
    ]
  },
  receive: {
    name: "SRV-01 nhận yêu cầu (tháo gói)",
    frames: [
      { cur: 4, done: [], rows: [["Máy đang xét", "SRV-01 (192.168.10.10)"], ["Ứng dụng đang chạy", "Nginx, DNS nội bộ"], ["SW-01", "chuyển frame ra cổng 10"]], msg: "Frame từ PC-01 tới cổng 10 của SW-01, đi vào card mạng của SRV-01." },
      { cur: 3, done: [4], rows: [["MAC đích", "AA:00:00:00:00:10, đúng của SRV-01"], ["Bỏ", "header và trailer tầng 2"], ["Giao lên", "packet"]], msg: "Tầng Network Access thấy MAC đích là của mình, bỏ header và trailer, giao packet lên tầng 3." },
      { cur: 2, done: [4, 3], rows: [["IP đích", "192.168.10.10, đúng của SRV-01"], ["Bỏ", "header IP"], ["Giao lên", "segment"]], msg: "Tầng Internet thấy IP đích đúng, bỏ header IP, giao segment lên tầng 4." },
      { cur: 1, done: [4, 3, 2], rows: [["Header tầng 4 ghi", "chương trình nhận là Nginx"], ["Bỏ", "header tầng 4"], ["Giao lên", "data cho Nginx, không cho DNS nội bộ"]], msg: "Tầng 4 đọc header để biết chương trình nhận là Nginx, bỏ header rồi giao data. Đây là việc MAC và IP không làm được." },
      { cur: -1, done: [4, 3, 2, 1], ok: [0], rows: [["Nginx nhận", "yêu cầu đặt tour"], ["Việc tiếp theo", "tạo trang xác nhận, gửi lại PC-01"], ["Khi trả lời", "SRV-01 đóng gói, PC-01 tháo gói"]], msg: "Nginx nhận đúng yêu cầu đặt tour. Khi trả lời, hai máy đổi vai: SRV-01 đóng gói, PC-01 tháo gói." }
    ]
  },
  noheader: {
    name: "Giả sử bản tin không có header tầng 4",
    frames: [
      { cur: -1, done: [], rows: [["Máy đang xét", "SRV-01 (192.168.10.10)"], ["Ứng dụng đang chạy", "Nginx, DNS nội bộ"], ["Bản tin giả định", "chỉ có header tầng 2, tầng 3 và data"]], msg: "Thử bỏ tầng 4: bản tin chỉ mang MAC, IP và data yêu cầu đặt tour." },
      { cur: 3, done: [4], rows: [["MAC đích", "đúng của SRV-01"], ["Kết quả", "nhận frame, giao packet lên"]], msg: "MAC đích đúng nên card mạng của SRV-01 nhận frame như bình thường." },
      { cur: 2, done: [4, 3], rows: [["IP đích", "đúng của SRV-01"], ["Phần còn lại", "data, không có header tầng 4"]], msg: "IP đích đúng nên tầng 3 nhận packet. Bản tin đã tới đúng máy." },
      { cur: -1, done: [4, 3, 2], fail: [1], rows: [["Thông tin chọn ứng dụng", "không có"], ["Giao cho Nginx hay DNS nội bộ", "không biết"]], msg: "Không có header tầng 4 nên SRV-01 không biết giao data cho Nginx hay DNS nội bộ." },
      { cur: -1, done: [4, 3, 2], fail: [1, 0], rows: [["Kết quả", "data không tới được ứng dụng"], ["Trên PC-01", "trang đặt tour không phản hồi"], ["Bài học", "IP, MAC đưa tới đúng máy; tầng 4 đưa tới đúng ứng dụng"]], msg: "Bản tin tới đúng máy nhưng không tới được ứng dụng. Vì vậy mọi bản tin của ứng dụng đều mang header tầng 4." }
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

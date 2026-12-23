/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Cuộc họp video từ PC-01 (Hà Nội) tới PC-DN-01 (Đà Nẵng), mỗi datagram mang một phần khung hình", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "chị Lan, bên gửi" },
  { label: "Datagram 1", sub: "khung hình 1" },
  { label: "Datagram 2", sub: "khung hình 2" },
  { label: "Datagram 3", sub: "khung hình 3" },
  { label: "PC-DN-01", sub: "Đà Nẵng, bên nhận" }
];
var SIM_DATA = {
  stable: {
    name: "Mạng ổn định",
    frames: [
      { cur: 0, done: [], rows: [["Giao thức", "UDP"], ["Thiết lập kết nối", "không, gửi ngay"], ["Mạng", "ổn định"]], msg: "Chị Lan bật camera. PC-01 gắn header UDP vào dữ liệu hình và gửi ngay, không hỏi trước PC-DN-01." },
      { cur: 1, done: [0], ok: [1], rows: [["Datagram 1", "tới nơi"], ["Màn hình Đà Nẵng", "khung 1 rõ"], ["Xác nhận gửi về PC-01", "không có"]], msg: "Datagram 1 tới PC-DN-01, khung 1 hiện rõ. PC-DN-01 không gửi xác nhận nào về PC-01." },
      { cur: 2, done: [0], ok: [1, 2], rows: [["Datagram 2", "tới nơi"], ["Màn hình Đà Nẵng", "khung 2 rõ"], ["Xác nhận gửi về PC-01", "không có"]], msg: "Datagram 2 tới nơi. PC-01 vẫn không chờ ai báo lại, cứ gửi tiếp khung kế theo nhịp camera." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["Datagram tới nơi", "3/3"], ["Màn hình Đà Nẵng", "3 khung rõ"], ["Độ trễ thêm do chờ", "không có"]], msg: "Cả ba datagram tới nơi. Hình mượt vì không có bước chờ xác nhận nào." }
    ]
  },
  lossy: {
    name: "Mạng chập chờn: datagram 2 mất",
    frames: [
      { cur: 0, done: [], rows: [["Giao thức", "UDP"], ["Mạng", "chập chờn do mưa bão"]], msg: "Cùng cuộc họp, nhưng hôm nay mạng chập chờn. PC-01 vẫn gửi từng datagram theo nhịp camera." },
      { cur: 1, done: [0], ok: [1], rows: [["Datagram 1", "tới nơi"], ["Màn hình Đà Nẵng", "khung 1 rõ"]], msg: "Datagram 1 tới nơi, khung 1 hiện rõ." },
      { cur: -1, done: [0], ok: [1], fail: [2], rows: [["Datagram 2", "mất trên đường"], ["PC-DN-01 báo mất", "không, UDP không có xác nhận"], ["PC-01 gửi lại", "không, vì không biết đã mất"]], msg: "Datagram 2 mất trên đường. Không bên nào báo, không bên nào gửi lại: mất gói là mất." },
      { cur: 3, done: [0], ok: [1, 3], fail: [2], rows: [["Datagram 3", "tới nơi"], ["Màn hình Đà Nẵng", "khung 2 vỡ ô, khung 3 rõ"], ["Cuộc gọi", "vẫn chạy"]], msg: "Datagram 3 tới nơi đúng nhịp. Khung 2 hiện vỡ ô xám vài khoảnh khắc, rồi khung 3 rõ trở lại." },
      { cur: -1, done: [0], ok: [1, 3, 4], fail: [2], rows: [["Datagram tới nơi", "2/3"], ["Dịch vụ", "vẫn chạy với dữ liệu thiếu"], ["Phần đã mất", "không được phát lại"]], msg: "Kết quả: dữ liệu thiếu nhưng dịch vụ vẫn chạy. Ứng dụng và thiết bị không hỏng." }
    ]
  },
  wait: {
    name: "Giả định: chờ gửi lại datagram 2",
    frames: [
      { cur: 0, done: [], rows: [["Giả định để so sánh", "ứng dụng chờ gửi lại phần mất"], ["Mạng", "chập chờn"]], msg: "Giả định Minh bắt ứng dụng chờ gửi lại cho đủ. UDP không làm việc này; đây chỉ là phép so sánh." },
      { cur: -1, done: [0], ok: [1], fail: [2], rows: [["Datagram 1", "tới nơi"], ["Datagram 2", "mất"], ["Màn hình Đà Nẵng", "đứng ở khung 1, chờ khung 2"]], msg: "Datagram 2 mất. Bên nhận phải chờ khung 2 nên hình đứng ở khung 1." },
      { cur: 2, done: [0], ok: [1], rows: [["Datagram 2", "được gửi lại, tới sau vài giây"], ["Datagram 3", "phải chờ phía sau"], ["Tiếng nói", "trễ, hai bên nói đè lên nhau"]], msg: "Phần gửi lại tới muộn vài giây. Trong lúc đó hình đứng, tiếng trễ, người hai đầu nói đè lên nhau." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["Datagram tới nơi", "3/3"], ["Khung 2 khi hiện ra", "đã cũ vài giây, vô ích"], ["Kết luận", "đủ dữ liệu nhưng cuộc họp tệ hơn"]], msg: "Đủ dữ liệu nhưng khung 2 hiện ra khi đã quá thời điểm của nó. Với gọi video, đổi độ trễ lấy dữ liệu đủ là không đáng." }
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

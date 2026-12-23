/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi của gói từ PC-01 qua hai router của Sao Biển", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "HN-NV, TTL ban đầu 128" },
  { label: "R-01", sub: "Hà Nội, g0/0 10.20.2.225" },
  { label: "R-02", sub: "Đà Nẵng, g0/0 10.20.2.226" },
  { label: "PC-DN-01", sub: "DN-NV 10.20.2.0/25" },
  { label: "Wi-Fi khách", sub: "10.20.2.240/28, chưa nối" }
];
var SIM_DATA = {
  normal: {
    name: "Bình thường: PC-01 gửi tới PC-DN-01",
    frames: [
      { cur: 0, done: [], rows: [["Đích", "PC-DN-01 trong DN-NV"], ["TTL trong gói", "128"], ["Số router đã qua", "0"]], msg: "PC-01 chạy Windows nên đặt TTL ban đầu là 128 rồi gửi gói tới gateway R-01." },
      { cur: 1, done: [0], rows: [["Router xử lý", "R-01"], ["TTL trước khi giảm", "128"], ["TTL sau khi giảm", "127"], ["Việc làm", "khớp tuyến tĩnh 10.20.2.0/25, gửi sang 10.20.2.226"]], msg: "R-01 giảm TTL đi 1, còn 127, khác 0 nên chuyển tiếp gói qua đường WAN sang R-02." },
      { cur: 2, done: [0, 1], rows: [["Router xử lý", "R-02"], ["TTL trước khi giảm", "127"], ["TTL sau khi giảm", "126"], ["Việc làm", "DN-NV nối trực tiếp ở g0/1, gửi tới PC-DN-01"]], msg: "R-02 giảm TTL còn 126 và gửi gói vào mạng DN-NV nối trực tiếp với cổng g0/1." },
      { cur: -1, done: [0, 1, 2], ok: [3], rows: [["Máy nhận", "PC-DN-01"], ["TTL khi tới đích", "126"], ["Số router đã qua", "2"], ["Kết quả", "gói tới đích"]], msg: "PC-DN-01 là máy đích nên nhận gói và không giảm TTL. Gói tới với TTL 126 = 128 - 2." }
    ]
  },
  loop: {
    name: "Tuyến sai: PC-01 gửi tới 10.20.2.245",
    frames: [
      { cur: 0, done: [], rows: [["Đích", "10.20.2.245, mạng Wi-Fi khách chưa nối"], ["Tuyến trên R-01", "10.20.2.240/28 qua 10.20.2.226 (sai)"], ["Tuyến trên R-02", "10.20.2.240/28 qua 10.20.2.225"], ["TTL trong gói", "128"]], msg: "Minh gõ nhầm: R-01 chỉ sang R-02, còn R-02 chỉ về R-01. PC-01 gửi gói với TTL 128." },
      { cur: 1, done: [0], rows: [["Lần qua router", "1, tại R-01"], ["TTL sau khi giảm", "127"], ["Việc làm", "gửi sang R-02"], ["Số lần qua WAN", "1"]], msg: "R-01 giảm TTL còn 127 và theo tuyến sai gửi gói sang R-02." },
      { cur: 2, done: [0, 1], rows: [["Lần qua router", "2, tại R-02"], ["TTL sau khi giảm", "126"], ["Việc làm", "gửi về R-01"], ["Số lần qua WAN", "2"]], msg: "R-02 giảm TTL còn 126 và theo tuyến của nó gửi gói về R-01. Gói bắt đầu chạy vòng." },
      { cur: 1, done: [0, 2], rows: [["Lần qua router", "127, tại R-01"], ["TTL sau khi giảm", "1"], ["Việc làm", "gửi sang R-02"], ["Số lần qua WAN", "127"]], msg: "Bỏ qua các lần lặp ở giữa: mỗi lần qua router TTL giảm 1. Ở lần thứ 127, R-01 giảm TTL còn 1 và vẫn chuyển tiếp." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Lần qua router", "128, tại R-02"], ["TTL sau khi giảm", "0"], ["Việc làm", "hủy gói, không chuyển tiếp"], ["Số lần qua WAN", "127"]], msg: "R-02 giảm TTL về 0 nên hủy gói. Nhờ TTL, gói không chạy vòng mãi, nhưng mỗi gói thử đã đi qua đường WAN 127 lần." }
    ]
  },
  fixed: {
    name: "Đã xóa tuyến sai trên R-01",
    frames: [
      { cur: 0, done: [], rows: [["Đích", "10.20.2.245"], ["Tuyến 10.20.2.240/28 trên R-01", "đã xóa"], ["TTL trong gói", "128"]], msg: "Minh xóa tuyến sai trên R-01. PC-01 gửi lại gói thử với TTL 128." },
      { cur: 1, done: [0], rows: [["Router xử lý", "R-01"], ["Tuyến khớp với 10.20.2.245", "không có"], ["Việc làm", "hủy gói ngay"]], msg: "R-01 tra bảng định tuyến, không dòng nào khớp với 10.20.2.245 nên hủy gói ngay, không gửi sang R-02." },
      { cur: -1, done: [0], fail: [1], rows: [["Số lần qua WAN", "0"], ["Đường WAN Hà Nội – Đà Nẵng", "không bị chiếm"], ["Việc tiếp theo", "nối mạng Wi-Fi khách vào R-01 khi sẵn sàng"]], msg: "Gói vẫn không tới đích vì mạng Wi-Fi khách chưa nối, nhưng không còn vòng lặp: đường WAN không phải chở gói này lần nào." }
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

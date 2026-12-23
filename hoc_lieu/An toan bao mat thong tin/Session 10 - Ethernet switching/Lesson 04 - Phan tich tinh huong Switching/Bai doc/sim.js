/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Năm thiết bị nối vào thiết bị trung tâm (số cổng theo SW-01)", table: "Trạng thái sau bước này" };
var SIM_TITLES = { nodes: "Hai switch nối uplink Gi0/1 và bốn máy (số cổng ghi theo switch của máy)", table: "Bảng MAC của từng switch và cổng ra sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "SW-01 Fa0/1, MAC ...:01" },
  { label: "SRV-01", sub: "SW-01 Fa0/10, MAC ...:10" },
  { label: "SW-01", sub: "uplink Gi0/1" },
  { label: "SW-02", sub: "uplink Gi0/1, phòng họp" },
  { label: "PC-09", sub: "SW-02 Fa0/1, MAC ...:09" },
  { label: "PC-11", sub: "SW-02 Fa0/3, MAC ...:11" }
];
var SIM_DATA = {
  first: {
    name: "Frame 1-2: PC-01 và PC-09, bảng trống",
    frames: [
      { cur: -1, done: [], rows: [["Bảng SW-01", "trống"], ["Bảng SW-02", "trống"], ["Lý do", "cả hai switch vừa khởi động lại sau cúp điện"]], msg: "Bảng MAC nằm trên RAM nên mất khi khởi động lại. PC-01 chuẩn bị gửi frame cho PC-09 ở phòng họp." },
      { cur: 2, done: [0], rows: [["Frame 1", "nguồn ...:01, đích ...:09"], ["Bảng SW-01", "...:01 Fa0/1 (vừa học)"], ["Bảng SW-02", "trống"], ["SW-01 quyết định", "...:09 chưa có: flooding ra mọi cổng trừ Fa0/1, có Gi0/1"]], msg: "SW-01 nhận frame ở Fa0/1, học PC-01 ở Fa0/1. Chưa biết PC-09 nên gửi tràn; một bản đi qua Gi0/1 sang SW-02, một bản tới SRV-01 và bị card mạng bỏ." },
      { cur: 3, done: [0, 1, 2, 5], ok: [4], rows: [["Bảng SW-01", "...:01 Fa0/1"], ["Bảng SW-02", "...:01 Gi0/1 (vừa học)"], ["SW-02 quyết định", "...:09 chưa có: flooding trừ Gi0/1, ra Fa0/1 và Fa0/3"]], msg: "SW-02 nhận frame ở cổng uplink Gi0/1 nên ghi PC-01 ở Gi0/1, không phải Fa0/1. Nó cũng chưa biết PC-09 nên gửi tràn; PC-09 nhận, PC-11 bỏ frame." },
      { cur: 3, done: [4], rows: [["Frame 2", "nguồn ...:09, đích ...:01"], ["Bảng SW-02", "...:01 Gi0/1; ...:09 Fa0/1 (vừa học)"], ["SW-02 quyết định", "...:01 ở Gi0/1: forwarding ra Gi0/1"]], msg: "PC-09 trả lời. SW-02 học PC-09 ở Fa0/1 và đã biết PC-01 ở phía Gi0/1 nên chỉ gửi ra Gi0/1. PC-11 không nhận gì." },
      { cur: -1, done: [4, 3, 2], ok: [0], rows: [["Bảng SW-01", "...:01 Fa0/1; ...:09 Gi0/1 (vừa học)"], ["Bảng SW-02", "...:01 Gi0/1; ...:09 Fa0/1"], ["SW-01 quyết định", "...:01 ở Fa0/1: forwarding ra Fa0/1"]], msg: "SW-01 nhận frame ở Gi0/1, học PC-09 ở Gi0/1, rồi chỉ gửi ra Fa0/1. Mỗi switch ghi cổng của chính nó cho cùng một máy." }
    ]
  },
  uplink: {
    name: "Frame 3-5: nhiều MAC trên Gi0/1",
    frames: [
      { cur: -1, done: [], rows: [["Bảng SW-01", "...:01 Fa0/1; ...:09 Gi0/1"], ["Bảng SW-02", "...:01 Gi0/1; ...:09 Fa0/1"]], msg: "Tiếp sau frame 1-2. PC-11 ở phòng họp mở trang đặt tour trên SRV-01." },
      { cur: 3, done: [5], rows: [["Frame 3", "nguồn ...:11, đích ...:10"], ["Bảng SW-02", "...:01 Gi0/1; ...:09 Fa0/1; ...:11 Fa0/3 (vừa học)"], ["SW-02 quyết định", "...:10 chưa có: flooding ra Fa0/1 và Gi0/1"]], msg: "SW-02 học PC-11 ở Fa0/3, chưa biết SRV-01 nên gửi tràn; PC-09 bỏ frame, một bản sang SW-01." },
      { cur: 2, done: [5, 3, 0], ok: [1], rows: [["Bảng SW-01", "...:01 Fa0/1; ...:09 Gi0/1; ...:11 Gi0/1 (vừa học)"], ["SW-01 quyết định", "...:10 chưa có: flooding trừ Gi0/1"]], msg: "SW-01 học PC-11 ở Gi0/1. Giờ Gi0/1 mang hai MAC: PC-09 và PC-11, cả hai đều ở phía SW-02." },
      { cur: -1, done: [1, 2, 3], ok: [5], rows: [["Frame 4", "SRV-01 trả lời PC-11"], ["Bảng SW-01", "thêm ...:10 Fa0/10; ra Gi0/1"], ["Bảng SW-02", "thêm ...:10 Gi0/1; ra Fa0/3"]], msg: "Frame trả lời đi đúng hướng: SW-01 forwarding ra Gi0/1, SW-02 forwarding ra Fa0/3. Mỗi switch học SRV-01 ở cổng của mình." },
      { cur: 3, done: [4], ok: [5], rows: [["Frame 5", "PC-09 gửi PC-11"], ["SW-02 quyết định", "...:11 ở Fa0/3: forwarding ra Fa0/3"], ["Bảng SW-01", "không đổi, không thấy frame này"]], msg: "Hai máy cùng phía SW-02 nói chuyện với nhau: frame không đi qua Gi0/1, SW-01 không nhận được và bảng của nó không đổi." }
    ]
  },
  move: {
    name: "PC-09 chuyển sang Fa0/15 của SW-01",
    frames: [
      { cur: -1, done: [], rows: [["Bảng SW-01", "...:01 Fa0/1; ...:10 Fa0/10; ...:09 Gi0/1; ...:11 Gi0/1"], ["Bảng SW-02", "...:01 Gi0/1; ...:10 Gi0/1; ...:09 Fa0/1; ...:11 Fa0/3"]], msg: "Minh chuyển PC-09 từ phòng họp sang cổng Fa0/15 của SW-01." },
      { cur: -1, done: [], fail: [4], rows: [["Bảng SW-01", "...:09 Gi0/1 (dòng cũ, sai hướng)"], ["Bảng SW-02", "...:09 bị xóa vì Fa0/1 mất kết nối"]], msg: "Khi rút cáp, cổng Fa0/1 của SW-02 mất kết nối nên SW-02 xóa dòng học trên cổng đó. SW-01 không biết gì: Gi0/1 vẫn hoạt động." },
      { cur: 3, done: [1, 2, 5], fail: [4], rows: [["Frame", "SRV-01 gửi PC-09"], ["SW-01 quyết định", "...:09 ở Gi0/1: forwarding ra Gi0/1"], ["SW-02 quyết định", "...:09 chưa có: flooding trừ Gi0/1, ra Fa0/3"], ["PC-09 nhận?", "không"]], msg: "Dòng cũ làm SW-01 gửi frame sang phòng họp. SW-02 không biết PC-09 nên gửi tràn, chỉ tới PC-11 và bị bỏ. PC-09 không nhận được." },
      { cur: 2, done: [4], ok: [1], rows: [["Frame", "PC-09 gửi SRV-01 từ Fa0/15"], ["Bảng SW-01", "...:09 Fa0/15 (thay dòng Gi0/1)"], ["SW-01 quyết định", "forwarding ra Fa0/10"], ["Bảng SW-02", "không thấy frame, chưa có ...:09"]], msg: "Ngay khi PC-09 gửi frame từ cổng mới, SW-01 sửa dòng: một MAC chỉ nằm ở một cổng. Nếu PC-09 im lặng, dòng cũ hết hạn sau 300 giây." },
      { cur: -1, done: [1, 2], ok: [4], rows: [["Frame", "SRV-01 gửi PC-09"], ["SW-01 quyết định", "...:09 ở Fa0/15: forwarding ra Fa0/15"], ["PC-09 nhận?", "có"]], msg: "Bảng đã đúng, frame đi thẳng tới PC-09 ở chỗ mới mà không qua SW-02." }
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

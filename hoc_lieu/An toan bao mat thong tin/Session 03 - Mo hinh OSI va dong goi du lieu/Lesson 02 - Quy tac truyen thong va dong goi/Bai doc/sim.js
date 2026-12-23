/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Máy chủ gửi SRV-01 và các máy trong văn phòng 192.168.10.x", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "SRV-01", sub: "nguồn, 192.168.10.10" },
  { label: "PC-01", sub: "nhóm kinh doanh" },
  { label: "PC-02", sub: "nhóm kinh doanh" },
  { label: "PC-03", sub: "nhóm kinh doanh" },
  { label: "PC-04", sub: "nhóm kinh doanh" },
  { label: "PC-05 đến PC-12", sub: "8 máy ngoài nhóm" }
];
var SIM_DATA = {
  unicast: {
    name: "Unicast: xác nhận đơn cho PC-01",
    frames: [
      { cur: 0, done: [], rows: [["Thông báo", "xác nhận đơn tour của chị Lan"], ["Kiểu chuyển phát", "unicast"], ["Đích", "PC-01, 192.168.10.21"]], msg: "SRV-01 chuẩn bị gửi xác nhận đơn. Chỉ chị Lan cần biết nên đích là một máy cụ thể: PC-01." },
      { cur: 0, done: [], ok: [1], rows: [["Máy nhận và xử lý", "PC-01"], ["PC-02 đến PC-04", "không nhận"], ["PC-05 đến PC-12", "không nhận"]], msg: "Bản tin unicast chỉ tới PC-01. Các máy còn lại, kể cả trong nhóm kinh doanh, không nhận thông báo này." },
      { cur: 1, done: [], ok: [0], rows: [["Bản tin trả lời", "PC-01 báo đã nhận"], ["Nguồn", "PC-01"], ["Đích", "SRV-01"], ["Kiểu chuyển phát", "unicast, chiều ngược lại"]], msg: "PC-01 trả lời SRV-01. Lúc này PC-01 là nguồn, SRV-01 là đích: vẫn là unicast, chỉ đổi chiều." }
    ]
  },
  broadcast: {
    name: "Broadcast: báo bảo trì cho cả văn phòng",
    frames: [
      { cur: 0, done: [], rows: [["Thông báo", "bảo trì trang đặt tour lúc 18 giờ"], ["Kiểu chuyển phát", "broadcast"], ["Đích", "mọi thiết bị trong mạng LAN 192.168.10.x"]], msg: "Ai trong văn phòng cũng cần biết lịch bảo trì nên SRV-01 gửi broadcast." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4, 5], rows: [["Máy nhận và xử lý", "PC-01 đến PC-12, đủ 12 máy"], ["Số bản tin SRV-01 gửi", "1"]], msg: "Một bản tin broadcast tới mọi máy trong mạng LAN. Cả 12 máy đều nhận và hiện thông báo." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4, 5], rows: [["R-01", "không chuyển broadcast ra mạng khác"], ["PC-DN-01 ở Đà Nẵng", "không nhận"], ["Phạm vi broadcast", "chỉ mạng LAN 192.168.10.x"]], msg: "Broadcast dừng ở ranh giới mạng LAN: R-01 không chuyển sang mạng 192.168.20.x nên PC-DN-01 không nhận." }
    ]
  },
  multicast: {
    name: "Multicast: báo đơn mới cho nhóm kinh doanh",
    frames: [
      { cur: 0, done: [], rows: [["Thông báo", "có đơn tour mới"], ["Kiểu chuyển phát", "multicast"], ["Nhóm đích", "PC-01, PC-02, PC-03, PC-04"]], msg: "Chỉ nhóm kinh doanh cần biết đơn mới, nên SRV-01 gửi multicast tới nhóm PC-01 đến PC-04." },
      { cur: -1, done: [0], ok: [1, 2, 3, 4], rows: [["Máy xử lý", "PC-01, PC-02, PC-03, PC-04"], ["Số bản tin SRV-01 gửi", "1, cho cả nhóm"]], msg: "Bốn máy thuộc nhóm đích xử lý bản tin và hiện thông báo đơn mới." },
      { cur: -1, done: [0, 5], ok: [1, 2, 3, 4], rows: [["PC-05 đến PC-12", "không thuộc nhóm, không xử lý bản tin"], ["Thông tin đơn của khách", "không hiện trên máy ngoài nhóm"]], msg: "Tám máy ngoài nhóm không xử lý bản tin. Đây là cách sửa lỗi gửi nhầm cả văn phòng của Minh." }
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

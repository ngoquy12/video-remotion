/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "LAN Hà Nội (mạng HN-NV 10.20.0.0/23) và SRV-01 ở mạng HN-SRV phía sau R-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "10.20.0.21, MAC ...:01" },
  { label: "SW-01", sub: "switch LAN HN-NV" },
  { label: "PC-02", sub: "10.20.0.22, MAC ...:02" },
  { label: "R-01", sub: "10.20.0.1, MAC ...:F1" },
  { label: "SRV-01", sub: "10.20.2.200, mạng HN-SRV" }
];
var SIM_DATA = {
  same: {
    name: "PC-01 tới PC-02: cùng mạng, ARP cache trống",
    frames: [
      { cur: 0, done: [], rows: [["Việc cần làm", "ping 10.20.0.22 (người dùng gõ IP)"], ["ARP cache của PC-01", "trống"]], msg: "Chị Lan gõ ping 10.20.0.22 trên PC-01. PC-01 đã có IP đích, cần thêm MAC đích để đóng frame." },
      { cur: 0, done: [], rows: [["IP đích AND mask /23", "10.20.0.0"], ["Mạng của PC-01", "10.20.0.0"], ["Kết luận", "cùng mạng"], ["IP cần hỏi MAC", "10.20.0.22"]], msg: "PC-01 lấy IP đích AND với mask 255.255.254.0, được 10.20.0.0, trùng mạng của mình. IP cần hỏi MAC là chính 10.20.0.22." },
      { cur: 1, done: [0, 2, 3], rows: [["Tra ARP cache", "không có 10.20.0.22"], ["ARP request", "ai có 10.20.0.22?"], ["MAC đích của request", "FF:FF:FF:FF:FF:FF (broadcast)"], ["Thiết bị nhận request", "PC-02, R-01"]], msg: "Cache không có dòng nào nên PC-01 gửi ARP request broadcast. SW-01 chuyển ra mọi cổng trừ cổng của PC-01, nên cả PC-02 và R-01 đều nhận." },
      { cur: 2, done: [0, 1], rows: [["R-01", "không phải IP được hỏi, bỏ qua"], ["ARP reply từ PC-02", "10.20.0.22 có MAC AA:00:00:00:00:02"], ["MAC đích của reply", "AA:00:00:00:00:01 (unicast)"], ["ARP cache của PC-02", "thêm 10.20.0.21 - ...:01"]], msg: "Chỉ PC-02 trả lời, gửi unicast về MAC của PC-01 đọc được trong request. PC-02 cũng ghi dòng của PC-01 vào cache của mình." },
      { cur: -1, done: [0, 1], ok: [2], rows: [["ARP cache của PC-01", "10.20.0.22 - AA:00:00:00:00:02"], ["Frame", "MAC đích ...:02, IP đích 10.20.0.22"], ["Thiết bị nhận frame", "chỉ PC-02"]], msg: "PC-01 ghi dòng mới vào cache, hoàn tất đóng gói với MAC đích AA:00:00:00:00:02 và gửi. Lần ping sau dùng ngay dòng này, không hỏi lại." }
    ]
  },
  other: {
    name: "PC-01 tới SRV-01: khác mạng, hỏi MAC của R-01",
    frames: [
      { cur: 0, done: [], rows: [["Việc cần làm", "mở tour.saobien.example"], ["DNS trả về", "10.20.2.200"], ["ARP cache của PC-01", "trống"]], msg: "Chị Lan mở trang đặt tour. DNS phân giải tour.saobien.example ra 10.20.2.200, đó là IP đích." },
      { cur: 0, done: [], rows: [["IP đích AND mask /23", "10.20.2.0"], ["Mạng của PC-01", "10.20.0.0"], ["Kết luận", "khác mạng"], ["IP cần hỏi MAC", "10.20.0.1 (gateway R-01)"]], msg: "Phần mạng 10.20.2.0 khác 10.20.0.0 nên SRV-01 ở mạng khác. PC-01 không hỏi MAC của SRV-01 mà hỏi MAC của default gateway 10.20.0.1." },
      { cur: 1, done: [0, 2, 3], rows: [["Tra ARP cache", "không có 10.20.0.1"], ["ARP request", "ai có 10.20.0.1?"], ["MAC đích của request", "FF:FF:FF:FF:FF:FF (broadcast)"], ["Thiết bị nhận request", "PC-02, R-01"], ["SRV-01", "không nhận, broadcast không qua R-01"]], msg: "PC-01 gửi request broadcast hỏi 10.20.0.1. Request chỉ đi trong LAN HN-NV: PC-02 và R-01 nhận, SRV-01 ở mạng khác không bao giờ thấy nó." },
      { cur: 3, done: [0, 1, 2], rows: [["PC-02", "không phải IP được hỏi, bỏ qua"], ["ARP reply từ R-01", "10.20.0.1 có MAC AA:00:00:00:00:F1"], ["ARP cache của PC-01", "10.20.0.1 - AA:00:00:00:00:F1"]], msg: "R-01 trả lời unicast. PC-01 ghi MAC của gateway vào cache." },
      { cur: 3, done: [0, 1], rows: [["Frame rời PC-01", "MAC đích ...:F1, IP đích 10.20.2.200"], ["Ở R-01", "bóc frame, tra bảng định tuyến"], ["Cổng ra", "g0/2, mạng HN-SRV"]], msg: "Frame mang MAC đích của R-01 nhưng IP đích vẫn là 10.20.2.200. R-01 bóc frame, tra bảng định tuyến và chọn cổng g0/2." },
      { cur: -1, done: [0, 1, 3], ok: [4], rows: [["R-01 trên mạng HN-SRV", "tự tra cache, hỏi ARP nếu cần"], ["Frame mới", "MAC đích của SRV-01, IP đích 10.20.2.200"], ["Trang tour", "SRV-01 nhận yêu cầu"]], msg: "Trên mạng HN-SRV, R-01 làm lại các bước ARP để có MAC của SRV-01 rồi đóng frame mới. IP đích giữ nguyên suốt đường đi." }
    ]
  },
  cached: {
    name: "PC-01 tới SRV-01 lần hai: cache đã có MAC của R-01",
    frames: [
      { cur: 0, done: [], rows: [["Việc cần làm", "tải lại trang tour"], ["ARP cache của PC-01", "10.20.0.1 - AA:00:00:00:00:F1"]], msg: "Vài giây sau chị Lan tải lại trang. Cache của PC-01 còn dòng của gateway từ lần trước." },
      { cur: 0, done: [], rows: [["Kết luận", "10.20.2.200 khác mạng"], ["IP cần hỏi MAC", "10.20.0.1"], ["Tra ARP cache", "có, AA:00:00:00:00:F1"], ["ARP request", "không gửi"]], msg: "PC-01 vẫn xét cùng hay khác mạng trước, rồi tra cache. Đã có MAC của 10.20.0.1 nên không cần broadcast." },
      { cur: 3, done: [0, 1], rows: [["Frame rời PC-01", "MAC đích ...:F1, IP đích 10.20.2.200"], ["PC-02", "không nhận gì"]], msg: "PC-01 đóng frame và gửi ngay. SW-01 chỉ chuyển frame ra cổng của R-01, PC-02 không nhận gì." },
      { cur: -1, done: [0, 1, 3], ok: [4], rows: [["SRV-01", "nhận yêu cầu"], ["Bảng ARP của PC-01", "vẫn không có dòng 10.20.2.200"]], msg: "SRV-01 nhận yêu cầu qua R-01. Bảng ARP của PC-01 không bao giờ có dòng của SRV-01, và không cần có." }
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

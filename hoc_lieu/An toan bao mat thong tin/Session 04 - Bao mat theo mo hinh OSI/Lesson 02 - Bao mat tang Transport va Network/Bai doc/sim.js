/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Gói tin, ba luật ACL trên R-01, rồi SW-01 và SRV-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Gói tin", sub: "đang xét" },
  { label: "Luật 1", sub: "cho phép TCP 443 từ 192.168.20.x" },
  { label: "Luật 2", sub: "chặn mọi gói khác từ 192.168.20.x" },
  { label: "Luật ngầm định", sub: "chặn gói không khớp luật nào" },
  { label: "SW-01", sub: "switch LAN Hà Nội" },
  { label: "SRV-01", sub: "192.168.10.10" }
];
var SIM_DATA = {
  https: {
    name: "PC-DN-01 mở trang đặt tour (TCP 443)",
    frames: [
      { cur: 0, done: [], rows: [["IP nguồn", "192.168.20.21 (PC-DN-01)"], ["IP đích", "192.168.10.10 (SRV-01)"], ["Giao thức, cổng đích", "TCP 443"]], msg: "Nhân viên Đà Nẵng mở trang đặt tour. Gói đi qua R-02 rồi tới R-01. R-01 bắt đầu xét gói theo ACL." },
      { cur: 1, done: [0], rows: [["Luật 1", "cho phép, nguồn 192.168.20.x, đích 192.168.10.10, TCP 443"], ["Nguồn, đích", "khớp"], ["Giao thức, cổng", "khớp"]], msg: "R-01 so gói với luật 1: nguồn, đích, giao thức và cổng đều khớp." },
      { cur: 4, done: [0], ok: [1], rows: [["Kết quả", "cho qua theo luật 1"], ["Luật 2", "không xét, vì đã gặp luật khớp"]], msg: "Gặp luật khớp đầu tiên nên R-01 làm theo luật 1 và dừng xét. Gói được chuyển vào LAN Hà Nội qua SW-01." },
      { cur: -1, done: [0, 4], ok: [1, 5], rows: [["SRV-01", "nhận gói ở cổng 443"], ["Trang đặt tour", "hiện đủ 8 tour"]], msg: "SRV-01 nhận gói và trả trang. Chi nhánh Đà Nẵng dùng được đúng một dịch vụ cần thiết." }
    ]
  },
  ssh: {
    name: "PC-DN-01 kết nối cổng 22",
    frames: [
      { cur: 0, done: [], rows: [["IP nguồn", "192.168.20.21 (PC-DN-01)"], ["IP đích", "192.168.10.10 (SRV-01)"], ["Giao thức, cổng đích", "TCP 22 (quản trị từ xa)"]], msg: "Một gói từ PC-DN-01 xin kết nối cổng 22 của SRV-01, cổng dùng cho quản trị từ xa." },
      { cur: 1, done: [0], rows: [["Luật 1", "cho phép TCP 443"], ["Cổng của gói", "22, không khớp"]], msg: "Luật 1 chỉ cho phép cổng 443, gói đi cổng 22 nên không khớp. R-01 xét tiếp luật 2." },
      { cur: 2, done: [0, 1], rows: [["Luật 2", "chặn, nguồn 192.168.20.x, đích 192.168.10.10, mọi cổng"], ["Gói", "khớp"]], msg: "Luật 2 khớp mọi gói từ 192.168.20.x tới SRV-01." },
      { cur: -1, done: [1], ok: [2], fail: [0], rows: [["Kết quả", "chặn theo luật 2"], ["SRV-01", "không nhận được gói"]], msg: "R-01 bỏ gói. Cổng 22 của SRV-01 không mở cho chi nhánh, đúng ý chị Hạnh." }
    ]
  },
  implicit: {
    name: "Gói từ Đà Nẵng tới PC-01",
    frames: [
      { cur: 0, done: [], rows: [["IP nguồn", "192.168.20.21 (PC-DN-01)"], ["IP đích", "192.168.10.21 (PC-01)"], ["Giao thức, cổng đích", "TCP 443"]], msg: "Giả sử ACL chỉ có hai luật trên và áp cho mọi gói từ Đà Nẵng. PC-DN-01 gửi gói tới PC-01, không phải SRV-01." },
      { cur: 1, done: [0], rows: [["Luật 1", "đích 192.168.10.10"], ["Đích của gói", "192.168.10.21, không khớp"]], msg: "Luật 1 chỉ nói về đích SRV-01, gói này không khớp." },
      { cur: 2, done: [0, 1], rows: [["Luật 2", "đích 192.168.10.10"], ["Đích của gói", "192.168.10.21, không khớp"]], msg: "Luật 2 cũng chỉ nói về SRV-01, gói vẫn không khớp." },
      { cur: 3, done: [0, 1, 2], rows: [["Luật ngầm định", "chặn gói không khớp luật nào"], ["Kết quả", "chặn"]], msg: "Trên router Cisco, gói không khớp luật nào bị chặn bởi luật ngầm định cuối bảng." },
      { cur: -1, done: [1, 2], fail: [0], ok: [3], rows: [["Kết quả", "chặn theo luật ngầm định"], ["Muốn cho phép", "phải thêm luật cho phép riêng"]], msg: "Nếu Sao Biển cần cho Đà Nẵng tới PC-01, chị Hạnh phải thêm luật cho phép tương ứng." }
    ]
  },
  lan: {
    name: "PC-02 trong LAN Hà Nội tới SRV-01",
    frames: [
      { cur: 0, done: [], rows: [["IP nguồn", "192.168.10.22 (PC-02)"], ["IP đích", "192.168.10.10 (SRV-01)"], ["Cùng mạng?", "có, cùng 192.168.10.x"]], msg: "PC-02 ở Hà Nội mở trang đặt tour. Nguồn và đích cùng mạng 192.168.10.x." },
      { cur: 4, done: [0], rows: [["SW-01", "chuyển frame thẳng tới cổng 10"], ["R-01", "không nhận được gói"]], msg: "Gói đi qua SW-01 thẳng tới SRV-01, không cần đi qua router." },
      { cur: -1, done: [0, 4], ok: [5], rows: [["Luật 1, 2, ngầm định", "không được xét"], ["SRV-01", "nhận gói"]], msg: "ACL trên R-01 chỉ xét gói đi qua R-01. Luật trên router không kiểm soát được lưu lượng trong cùng LAN." }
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

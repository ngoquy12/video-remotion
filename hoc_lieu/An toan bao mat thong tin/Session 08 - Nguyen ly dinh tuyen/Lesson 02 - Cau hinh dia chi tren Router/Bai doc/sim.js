/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Bốn chế độ dòng lệnh của R-01 và cổng g0/1 nối HN-NV", table: "Trạng thái sau lệnh vừa gõ (kết quả minh họa theo định dạng Cisco IOS)" };
var SIM_NODES = [
  { label: "Người dùng", sub: "Router> hoặc R-01>" },
  { label: "Đặc quyền", sub: "R-01#" },
  { label: "Cấu hình chung", sub: "R-01(config)#" },
  { label: "Cấu hình cổng", sub: "R-01(config-if)#" },
  { label: "Cổng g0/1", sub: "HN-NV 10.20.0.0/23" }
];
var SIM_DATA = {
  dung: {
    name: "Cấu hình cổng g0/1 đúng thứ tự",
    frames: [
      { cur: 0, done: [], rows: [["Dấu nhắc", "Router>"], ["Lệnh vừa gõ", "chưa có"], ["Cổng g0/1", "unassigned, administratively down / down"]], msg: "R-01 mới lắp, chưa đặt tên nên dấu nhắc là Router>. Cổng g0/1 chưa có địa chỉ và đang tắt." },
      { cur: 1, done: [0], rows: [["Dấu nhắc", "Router#"], ["Lệnh vừa gõ", "enable"], ["Cổng g0/1", "unassigned, administratively down / down"]], msg: "Lệnh enable đưa vào chế độ đặc quyền; dấu nhắc đổi từ > sang #." },
      { cur: 2, done: [0, 1], rows: [["Dấu nhắc", "R-01(config)#"], ["Lệnh vừa gõ", "configure terminal, rồi hostname R-01"], ["Cổng g0/1", "unassigned, administratively down / down"]], msg: "configure terminal vào cấu hình chung. hostname R-01 đổi tên router, dấu nhắc đổi ngay thành R-01(config)#." },
      { cur: 3, done: [0, 1, 2], rows: [["Dấu nhắc", "R-01(config-if)#"], ["Lệnh vừa gõ", "interface g0/1, rồi ip address 10.20.0.1 255.255.254.0"], ["Cổng g0/1", "10.20.0.1, administratively down / down"]], msg: "interface g0/1 chọn cổng. ip address gán địa chỉ khả dụng đầu tiên của HN-NV kèm mask /23, nhưng cổng vẫn đang tắt." },
      { cur: 3, done: [0, 1, 2], ok: [4], rows: [["Dấu nhắc", "R-01(config-if)#"], ["Lệnh vừa gõ", "no shutdown"], ["Thông báo của router", "GigabitEthernet0/1 changed state to up"], ["Cổng g0/1", "10.20.0.1, up / up"]], msg: "no shutdown bật cổng. Cổng đã nối SW-01 nên có tín hiệu, Status và Protocol cùng lên up." },
      { cur: 1, done: [0, 2, 3], ok: [4], rows: [["Dấu nhắc", "R-01#"], ["Lệnh vừa gõ", "exit, exit, rồi show ip interface brief"], ["Dòng của g0/1", "GigabitEthernet0/1  10.20.0.1  YES manual up  up"]], msg: "Hai lần exit lùi về chế độ đặc quyền. show ip interface brief xác nhận g0/1 có địa chỉ 10.20.0.1 và đang up / up." }
    ]
  },
  quen: {
    name: "Quên no shutdown",
    frames: [
      { cur: 3, done: [0, 1, 2], rows: [["Dấu nhắc", "R-01(config-if)#"], ["Lệnh vừa gõ", "interface g0/1, rồi ip address 10.20.0.1 255.255.254.0"], ["Cổng g0/1", "10.20.0.1, administratively down / down"]], msg: "Minh gán địa chỉ cho g0/1 và nghĩ như vậy là xong." },
      { cur: 1, done: [0, 2, 3], fail: [4], rows: [["Dấu nhắc", "R-01#"], ["Lệnh vừa gõ", "exit, exit, rồi show ip interface brief"], ["Dòng của g0/1", "10.20.0.1  YES manual administratively down  down"], ["Máy HN-NV", "không tới được gateway 10.20.0.1"]], msg: "Cổng có địa chỉ nhưng vẫn administratively down: cổng router Cisco mặc định tắt, ip address không bật cổng." },
      { cur: 3, done: [0, 1, 2], rows: [["Dấu nhắc", "R-01(config-if)#"], ["Lệnh vừa gõ", "configure terminal, interface g0/1, no shutdown"], ["Cổng g0/1", "10.20.0.1, up / up"]], msg: "Minh vào lại cấu hình cổng g0/1 và gõ no shutdown. Địa chỉ đã gán vẫn giữ nguyên." },
      { cur: 1, done: [0, 2, 3], ok: [4], rows: [["Dấu nhắc", "R-01#"], ["Lệnh vừa gõ", "exit, exit, rồi show ip interface brief"], ["Dòng của g0/1", "10.20.0.1  YES manual up  up"], ["Máy HN-NV", "tới được gateway 10.20.0.1"]], msg: "Chạy lại lệnh kiểm tra: g0/1 đã up / up. Mỗi lần cấu hình xong, đọc lệnh này để chắc mọi cổng đang dùng đều bật." }
    ]
  },
  saichedo: {
    name: "Gõ configure terminal ở chế độ người dùng",
    frames: [
      { cur: 0, done: [], rows: [["Dấu nhắc", "Router>"], ["Lệnh định gõ", "configure terminal"]], msg: "Router vừa khởi động, dấu nhắc kết thúc bằng dấu >, tức chế độ người dùng." },
      { cur: 0, done: [], fail: [0], rows: [["Dấu nhắc", "Router>"], ["Lệnh vừa gõ", "configure terminal"], ["Router trả lời", "% Invalid input detected at '^' marker."]], msg: "Ở chế độ người dùng không có lệnh configure terminal, router từ chối và dấu nhắc không đổi." },
      { cur: 1, done: [0], rows: [["Dấu nhắc", "Router#"], ["Lệnh vừa gõ", "enable"]], msg: "Gõ enable trước để vào chế độ đặc quyền; dấu nhắc đổi sang dấu #." },
      { cur: 2, done: [0, 1], ok: [2], rows: [["Dấu nhắc", "Router(config)#"], ["Lệnh vừa gõ", "configure terminal"], ["Kết quả", "được nhận"]], msg: "Cùng lệnh đó, gõ ở Router# thì được nhận. Nhìn dấu nhắc trước mỗi lệnh để biết đang ở chế độ nào." }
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

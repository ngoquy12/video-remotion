/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Sáu nhóm chủ đề học tiếp theo định hướng CCNA", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Nền tảng", sub: "địa chỉ, thiết bị mạng" },
  { label: "Chuyển mạch", sub: "VLAN, trunk, STP" },
  { label: "Định tuyến", sub: "Static routing, OSPF" },
  { label: "Dịch vụ IP", sub: "DHCP, DNS, NAT/PAT, NTP" },
  { label: "Bảo mật", sub: "ACL, VPN, firewall" },
  { label: "Mở rộng", sub: "Wireless, tự động hóa" }
];
var SIM_DATA = {
  vlan: {
    name: "Tách máy của hai phòng thành hai nhóm trên SW-01",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "Tách máy phòng kinh doanh và phòng kế toán thành hai nhóm trên SW-01"], ["Chủ đề liên quan", "chưa biết"], ["Nhóm chủ đề", "chưa biết"]], msg: "Chị Hạnh muốn máy của hai phòng nằm ở hai nhóm riêng dù cùng cắm vào switch SW-01." },
      { cur: -1, done: [], rows: [["Công việc", "Tách máy của hai phòng thành hai nhóm trên SW-01"], ["Chủ đề liên quan", "VLAN"], ["Nhóm chủ đề", "chưa biết"]], msg: "Chị Hạnh cho biết tên chủ đề cần học cho việc này là VLAN. Minh tra tên đó trong bảng sáu nhóm." },
      { cur: 1, done: [0], rows: [["Chủ đề liên quan", "VLAN"], ["Nhóm chủ đề", "Chuyển mạch"], ["Cùng nhóm với", "trunk, inter-VLAN routing, EtherChannel, STP"]], msg: "VLAN nằm ở nhóm Chuyển mạch, cùng với trunk, inter-VLAN routing, EtherChannel và STP." },
      { cur: -1, done: [0], ok: [1], rows: [["Nhóm chủ đề", "Chuyển mạch"], ["Xếp loại", "định hướng CCNA"], ["Buổi 01", "chưa cấu hình, học ở buổi sau"]], msg: "Kết luận: việc này thuộc nhóm Chuyển mạch. Buổi 01 chỉ cần nhớ tên và nhóm, chưa cấu hình." }
    ]
  },
  dhcp: {
    name: "Máy mới cắm vào tự nhận địa chỉ",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "PC-12 vừa cắm vào mạng cần tự nhận địa chỉ"], ["Chủ đề liên quan", "chưa biết"], ["Nhóm chủ đề", "chưa biết"]], msg: "Minh không muốn gõ tay địa chỉ cho từng máy mới như PC-12." },
      { cur: -1, done: [], rows: [["Công việc", "PC-12 tự nhận địa chỉ khi cắm vào mạng"], ["Chủ đề liên quan", "DHCP"], ["Nhóm chủ đề", "chưa biết"]], msg: "Chị Hạnh cho biết tên chủ đề cần học là DHCP. Minh tra tên đó trong bảng sáu nhóm." },
      { cur: 3, done: [0, 1, 2], rows: [["Chủ đề liên quan", "DHCP"], ["Nhóm chủ đề", "Dịch vụ IP"], ["Cùng nhóm với", "DNS, NAT/PAT, NTP, các dịch vụ ứng dụng"]], msg: "Ba nhóm đầu không có tên DHCP. Tên này nằm ở nhóm Dịch vụ IP, cùng với DNS, NAT/PAT và NTP." },
      { cur: -1, done: [0, 1, 2], ok: [3], rows: [["Nhóm chủ đề", "Dịch vụ IP"], ["Xếp loại", "định hướng CCNA"], ["Buổi 01", "chưa cấu hình, học ở buổi sau"]], msg: "Kết luận: việc này thuộc nhóm Dịch vụ IP." }
    ]
  },
  acl: {
    name: "Chỉ cho phòng kế toán vào máy chủ SRV-01",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "Chỉ máy phòng kế toán được vào SRV-01"], ["Chủ đề liên quan", "chưa biết"], ["Nhóm chủ đề", "chưa biết"]], msg: "Công ty muốn chỉ máy của phòng kế toán được truy cập máy chủ SRV-01." },
      { cur: -1, done: [], rows: [["Công việc", "Chỉ máy phòng kế toán được vào SRV-01"], ["Chủ đề liên quan", "ACL"], ["Nhóm chủ đề", "chưa biết"]], msg: "Chị Hạnh cho biết tên chủ đề cần học là ACL. Minh tra tên đó trong bảng sáu nhóm." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Chủ đề liên quan", "ACL"], ["Nhóm chủ đề", "Bảo mật"], ["Cùng nhóm với", "phân đoạn mạng, bảo vệ thiết bị, khái niệm VPN và firewall"]], msg: "ACL nằm ở nhóm Bảo mật, cùng với phân đoạn mạng, bảo vệ thiết bị, khái niệm VPN và firewall." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Nhóm chủ đề", "Bảo mật"], ["Xếp loại", "định hướng CCNA"], ["Buổi 01", "chưa cấu hình, học ở buổi sau"]], msg: "Kết luận: việc kiểm soát ai được vào máy chủ thuộc nhóm Bảo mật." }
    ]
  },
  rip: {
    name: "Đọc một chương tài liệu về RIPv2",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "Minh định dành một tuần ôn thi cho RIPv2"], ["Chủ đề liên quan", "RIPv2"], ["Nhóm chủ đề", "chưa biết"]], msg: "Tài liệu Minh tải về có một chương về RIPv2. Minh định đưa nó vào kế hoạch ôn thi." },
      { cur: 2, done: [0, 1], rows: [["Chủ đề liên quan", "RIPv2"], ["Nhóm đang tra", "Định tuyến"], ["Chủ đề của nhóm", "Static routing, OSPF, bảng định tuyến và lựa chọn đường đi"]], msg: "Tài liệu xếp RIPv2 cùng chương với OSPF nên Minh tra nhóm Định tuyến. Nhóm này không ghi tên RIPv2." },
      { cur: -1, done: [0, 1, 2, 3, 4, 5], rows: [["Chủ đề liên quan", "RIPv2"], ["Có trong bảng sáu nhóm", "không"], ["Xếp loại", "có thể được dạy mở rộng"]], msg: "Minh tra hết sáu nhóm, không nhóm nào ghi RIPv2. Đây là chủ đề có thể được dạy mở rộng." },
      { cur: -1, done: [0, 1, 2, 3, 4, 5], rows: [["Xếp loại", "có thể được dạy mở rộng"], ["Việc cần làm", "đối chiếu Exam Topics của Cisco"], ["Kế hoạch ôn thi", "ưu tiên chủ đề có trong bảng trước"]], msg: "Kết luận: không đồng nhất RIPv2 với phạm vi bài thi CCNA hiện hành. Minh đối chiếu Exam Topics trước khi quyết định." }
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

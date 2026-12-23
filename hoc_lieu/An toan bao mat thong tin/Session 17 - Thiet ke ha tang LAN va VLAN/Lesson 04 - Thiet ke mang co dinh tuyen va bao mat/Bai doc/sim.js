/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các máy, thiết bị tầng 3 và Internet (địa chỉ theo bảng VLAN)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "KHACH-01", sub: "10.20.2.250, VLAN 99" },
  { label: "PC-KT-01", sub: "10.20.1.21, VLAN 20" },
  { label: "R-01", sub: "tầng 3, gateway các VLAN" },
  { label: "SRV-01", sub: "10.20.2.200, VLAN 40" },
  { label: "Internet", sub: "www.saobien.example 198.51.100.40" }
];
var SIM_DATA = {
  ktsrv: {
    name: "PC-KT-01 (VLAN 20) mở trang đặt tour trên SRV-01 (VLAN 40)",
    frames: [
      { cur: -1, done: [], rows: [["Nguồn", "PC-KT-01, 10.20.1.21, VLAN 20"], ["Đích", "SRV-01, 10.20.2.200, VLAN 40"], ["Chính sách cho VLAN 20", "chưa có luật chặn"]], msg: "Một nhân viên kế toán mở trang đặt tour. PC-KT-01 và SRV-01 nằm ở hai VLAN khác nhau." },
      { cur: 1, done: [], rows: [["IP đích 10.20.2.200", "ngoài mạng 10.20.1.0/25"], ["Gửi cho", "gateway 10.20.1.1"]], msg: "PC-KT-01 thấy đích nằm ngoài mạng của mình nên gửi gói cho gateway của VLAN 20." },
      { cur: 2, done: [1], rows: [["R-01 đọc IP đích", "10.20.2.200"], ["Mạng chứa đích", "10.20.2.192/27, VLAN 40"], ["Việc làm", "định tuyến sang VLAN 40"]], msg: "R-01 tra địa chỉ IP đích, thấy thuộc VLAN 40 và chuyển gói sang VLAN 40." },
      { cur: -1, done: [1, 2], ok: [3], rows: [["SRV-01", "nhận gói"], ["Kết quả", "trang đặt tour mở được"]], msg: "SRV-01 nhận gói. Định tuyến giữa các VLAN cho phép phòng kế toán dùng máy chủ ở VLAN khác." }
    ]
  },
  nopolicy: {
    name: "KHACH-01 gửi tới PC-KT-01, chưa có chính sách",
    frames: [
      { cur: -1, done: [], rows: [["Nguồn", "KHACH-01, 10.20.2.250, VLAN 99"], ["Đích", "PC-KT-01, 10.20.1.21, VLAN 20"], ["Chính sách cho VLAN 99", "chưa có"]], msg: "Minh đã bật định tuyến giữa các VLAN nhưng chưa đặt chính sách. Một laptop khách ở sảnh gửi gói tới máy kế toán." },
      { cur: 0, done: [], rows: [["IP đích 10.20.1.21", "ngoài mạng 10.20.2.240/28"], ["Gửi cho", "gateway 10.20.2.241"]], msg: "KHACH-01 thấy đích nằm ngoài mạng của mình nên gửi cho gateway của VLAN 99." },
      { cur: 2, done: [0], rows: [["Mạng chứa đích", "10.20.1.0/25, VLAN 20"], ["Luật chặn", "không có"], ["Việc làm", "định tuyến sang VLAN 20"]], msg: "R-01 không có luật nào cho VLAN 99, nên chuyển gói như mọi gói có đường đi khác." },
      { cur: -1, done: [0, 2], fail: [1], rows: [["PC-KT-01", "nhận gói từ máy khách"], ["Rủi ro", "khách tới được máy lưu bảng lương"]], msg: "Gói của khách tới được máy kế toán. Khác VLAN không có nghĩa là đã chặn nhau khi thiết bị tầng 3 định tuyến giữa chúng." }
    ]
  },
  block: {
    name: "KHACH-01 gửi tới PC-KT-01, đã có hai luật",
    frames: [
      { cur: -1, done: [], rows: [["Luật 1", "chặn VLAN 99 tới 10.20.0.0/22"], ["Luật 2", "cho phép VLAN 99 tới mọi đích khác"], ["Gói", "10.20.2.250 tới 10.20.1.21"]], msg: "Chị Hạnh đặt hai luật cho VLAN 99 ở gateway 10.20.2.241. Laptop khách gửi lại gói tới máy kế toán." },
      { cur: 0, done: [], rows: [["Gửi cho", "gateway 10.20.2.241"]], msg: "KHACH-01 vẫn gửi gói cho gateway của VLAN 99 như trước." },
      { cur: 2, done: [0], rows: [["Xét luật 1", "10.20.1.21 thuộc 10.20.0.0/22: khớp"], ["Hành động", "chặn, dừng xét"], ["Luật 2", "không được xét"]], msg: "R-01 xét từ trên xuống. Đích 10.20.1.21 nằm trong 10.20.0.0/22 nên khớp luật 1 và gói bị chặn." },
      { cur: -1, done: [0], fail: [2], rows: [["PC-KT-01", "không nhận được gói"], ["Kết quả", "chặn theo luật 1"]], msg: "Gói không tới VLAN 20. Phòng kế toán được bảo vệ khỏi máy khách." }
    ]
  },
  internet: {
    name: "KHACH-01 mở www.saobien.example trên Internet",
    frames: [
      { cur: -1, done: [], rows: [["Gói", "10.20.2.250 tới 198.51.100.40"], ["Luật 1", "chặn VLAN 99 tới 10.20.0.0/22"], ["Luật 2", "cho phép VLAN 99 tới mọi đích khác"]], msg: "Khách mở website công khai của Sao Biển, đặt ở nhà cung cấp hosting." },
      { cur: 0, done: [], rows: [["Gửi cho", "gateway 10.20.2.241"]], msg: "Đích nằm ngoài mạng VLAN 99 nên KHACH-01 gửi gói cho gateway." },
      { cur: 2, done: [0], rows: [["Xét luật 1", "198.51.100.40 không thuộc 10.20.0.0/22: không khớp"], ["Xét luật 2", "khớp, cho phép"], ["Việc làm", "chuyển ra Internet"]], msg: "Luật 1 không khớp vì đích không phải mạng nội bộ. Luật 2 khớp nên gói được cho qua." },
      { cur: -1, done: [0, 2], ok: [4], rows: [["Website", "nhận gói"], ["Kết quả", "khách dùng được Internet"]], msg: "Khách vẫn dùng Internet bình thường. VLAN 99 chỉ ra Internet, không vào mạng nội bộ." }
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

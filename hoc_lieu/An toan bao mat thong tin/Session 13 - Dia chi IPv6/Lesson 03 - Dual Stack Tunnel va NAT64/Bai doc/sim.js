/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi của gói tin từ PC-01 (giả định WAN thuê giữa R-01 và R-02 chỉ chạy IPv4)", table: "Gói tin sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "HN-NV, IPv4 + IPv6" },
  { label: "R-01", sub: "router Hà Nội" },
  { label: "Mạng giữa", sub: "WAN hoặc nhà mạng" },
  { label: "Thiết bị biên", sub: "R-02 hoặc NAT64" },
  { label: "Máy đích", sub: "theo tình huống" }
];
var SIM_DATA = {
  dual: {
    name: "Dual stack: hai đích, hai phiên bản",
    frames: [
      { cur: -1, done: [], rows: [["PC-01", "một địa chỉ trong 10.20.0.0/23 và 2001:db8:10:0:a800:ff:fe00:1"], ["Đích thứ nhất", "máy chủ có cả IPv4 và IPv6"], ["Đích thứ hai", "PRN-01, chỉ IPv4"]], msg: "Cổng g0/1 của R-01 và PC-01 đều chạy dual stack: một card mạng có cả địa chỉ IPv4 và IPv6." },
      { cur: 0, done: [], rows: [["Đích", "máy chủ có địa chỉ IPv6"], ["Phiên bản chọn", "IPv6"], ["Gateway", "fe80::1 (link-local của R-01)"]], msg: "Đích có địa chỉ IPv6 nên PC-01 tạo gói IPv6 và gửi tới gateway fe80::1." },
      { cur: 1, done: [0], rows: [["Header R-01 đọc", "IPv6"], ["Việc R-01 làm", "chuyển tiếp gói IPv6, không đổi header"]], msg: "R-01 đã bật ipv6 unicast-routing nên chuyển tiếp gói IPv6 như với IPv4." },
      { cur: -1, done: [0, 1, 2], ok: [4], rows: [["Đường đi", "nhà mạng hỗ trợ IPv6"], ["Kết quả", "máy chủ nhận gói IPv6"]], msg: "Gói IPv6 tới máy chủ. Trong tình huống này mạng giữa hỗ trợ IPv6 nên không cần bọc hay dịch." },
      { cur: 0, done: [], ok: [], rows: [["Đích", "PRN-01, chỉ có IPv4"], ["Phiên bản chọn", "IPv4"], ["Gateway", "không cần, PRN-01 cùng LAN HN-NV"]], msg: "Lệnh in gửi tới PRN-01. Máy in chỉ có IPv4 nên PC-01 dùng IPv4; hai luồng chạy song song, không ảnh hưởng nhau." }
    ]
  },
  tunnel: {
    name: "Tunnel: IPv6 Hà Nội tới Đà Nẵng qua WAN IPv4",
    frames: [
      { cur: 0, done: [], rows: [["Header IPv6", "nguồn 2001:db8:10:0:a800:ff:fe00:1, đích trong 2001:db8:20::/64"], ["Header IPv4", "chưa có"]], msg: "PC-01 gửi gói IPv6 tới một máy ở Đà Nẵng, mạng 2001:db8:20::/64." },
      { cur: 1, done: [0], rows: [["Header IPv4 (thêm vào)", "nguồn 10.20.2.225, đích 10.20.2.226"], ["Bên trong", "nguyên gói IPv6"]], msg: "WAN chỉ hiểu IPv4, nên R-01 bọc nguyên gói IPv6 vào trong một gói IPv4 gửi tới R-02." },
      { cur: 2, done: [0, 1], rows: [["Header WAN đọc", "IPv4: đích 10.20.2.226"], ["Gói IPv6 bên trong", "không bị đọc, không bị sửa"]], msg: "Các thiết bị trên đường WAN chỉ đọc header IPv4 bên ngoài và chuyển gói tới R-02." },
      { cur: 3, done: [0, 1, 2], rows: [["Việc R-02 làm", "bóc header IPv4"], ["Còn lại", "gói IPv6 gốc"]], msg: "R-02 là đầu ra của đường hầm: bóc lớp IPv4, lấy lại gói IPv6 như lúc PC-01 gửi." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Máy đích nhận", "gói IPv6, nguồn 2001:db8:10:0:a800:ff:fe00:1"], ["Header IPv4", "đã bỏ"]], msg: "Máy ở Đà Nẵng nhận gói IPv6 nguyên vẹn. Đường hầm chỉ tồn tại giữa R-01 và R-02." }
    ]
  },
  nat64: {
    name: "NAT64: máy chỉ IPv6 tới hệ thống chỉ IPv4",
    frames: [
      { cur: 0, done: [], rows: [["Máy gửi", "PC-01, giả định chỉ bật IPv6"], ["Đích thật", "hệ thống đặt vé 192.0.2.80, chỉ IPv4"], ["Đích ghi trong gói", "2001:db8:64::c000:250"]], msg: "PC-01 gửi tới địa chỉ IPv6 mà NAT64 dùng để đại diện cho 192.0.2.80; 32 bit cuối c000:250 chính là 192.0.2.80 viết hệ 16." },
      { cur: 2, done: [0, 1], rows: [["Header", "IPv6"], ["Đường đi", "R-01 rồi nhà mạng, đều chạy IPv6"]], msg: "Gói IPv6 đi qua R-01 và mạng nhà mạng tới thiết bị NAT64." },
      { cur: 3, done: [0, 1, 2], rows: [["Header IPv6 (bỏ)", "nguồn 2001:db8:10:0:a800:ff:fe00:1"], ["Header IPv4 (mới)", "nguồn 203.0.113.64, đích 192.0.2.80"], ["Bảng ánh xạ", "ghi lại cặp địa chỉ này"]], msg: "NAT64 thay hẳn header IPv6 bằng header IPv4 và ghi nhớ ánh xạ để dịch ngược gói trả lời." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Máy đích nhận", "gói IPv4 từ 203.0.113.64"], ["Trả lời", "gói IPv4 tới 203.0.113.64"]], msg: "Hệ thống đặt vé chỉ thấy một gói IPv4 bình thường và trả lời bằng IPv4." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0], rows: [["NAT64 dịch ngược", "IPv4 thành IPv6 theo bảng ánh xạ"], ["PC-01 nhận", "gói IPv6 từ 2001:db8:64::c000:250"]], msg: "NAT64 dịch gói trả lời ngược về IPv6. PC-01 mở được hệ thống đặt vé dù hai bên khác phiên bản." }
    ]
  },
  none: {
    name: "Không có cơ chế: gói IPv6 gặp WAN chỉ IPv4",
    frames: [
      { cur: 0, done: [], rows: [["Header", "IPv6, đích trong 2001:db8:20::/64"], ["Tunnel R-01 tới R-02", "chưa có"]], msg: "PC-01 gửi gói IPv6 tới Đà Nẵng, nhưng giữa R-01 và R-02 chưa có đường hầm." },
      { cur: 1, done: [0], rows: [["Việc R-01 làm", "tìm đường IPv6 tới 2001:db8:20::/64"], ["Đường ra", "chỉ có WAN IPv4"]], msg: "R-01 nhận gói IPv6 nhưng đường ra duy nhất là WAN chỉ chạy IPv4." },
      { cur: -1, done: [0], fail: [1, 2], rows: [["Kết quả", "gói IPv6 bị hủy"], ["Nguyên nhân", "đoạn giữa không hiểu IPv6, không có tunnel"]], msg: "Không có đường IPv6 nào đi tiếp nên gói bị hủy. Cần tunnel giữa R-01 và R-02, hoặc nâng WAN lên dual stack." }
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

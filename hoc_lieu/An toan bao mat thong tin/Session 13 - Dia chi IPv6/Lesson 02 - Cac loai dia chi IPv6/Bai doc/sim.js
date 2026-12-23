/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "PC-01 (MAC AA:00:00:00:00:01) lấy địa chỉ IPv6 trong dải 2001:db8:10::/64", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "vừa bật nguồn" },
  { label: "R-01", sub: "router của LAN" },
  { label: "Máy chủ DHCPv6", sub: "khi RA yêu cầu" },
  { label: "Prefix", sub: "64 bit đầu" },
  { label: "Interface ID", sub: "64 bit sau" },
  { label: "GUA", sub: "địa chỉ hoàn chỉnh" }
];
var SIM_DATA = {
  slaac: {
    name: "SLAAC với EUI-64",
    frames: [
      { cur: 0, done: [], rows: [["Link-local", "PC-01 tự tạo, dạng fe80::..."], ["GUA", "chưa có"]], msg: "PC-01 vừa bật. Nó tự tạo địa chỉ link-local để nói chuyện trên link, nhưng chưa có GUA." },
      { cur: 1, done: [0], rows: [["Bản tin", "RS (router solicitation)"], ["Gửi tới", "ff02::2, nhóm mọi router"], ["GUA", "chưa có"]], msg: "PC-01 gửi RS tới nhóm multicast mọi router để hỏi cách lấy địa chỉ." },
      { cur: 3, done: [0, 1], rows: [["Bản tin", "RA (router advertisement) từ R-01"], ["Prefix", "2001:db8:10::/64"], ["Cách lấy GUA", "SLAAC, PC tự tạo"]], msg: "R-01 trả RA mang prefix /64 và báo dùng SLAAC. PC-01 đã có 64 bit đầu." },
      { cur: 4, done: [0, 1, 3], rows: [["MAC", "AA:00:00:00:00:01"], ["Chèn ff:fe vào giữa", "AA:00:00:ff:fe:00:00:01"], ["Độ dài", "48 + 16 = 64 bit"]], msg: "EUI-64 bước 1: chia MAC làm hai nửa 24 bit, chèn ff:fe vào giữa." },
      { cur: 4, done: [0, 1, 3], rows: [["Byte đầu AA", "1010 1010"], ["Đảo bit thứ 7 từ trái", "1010 1000 = A8"], ["Interface ID", "a800:00ff:fe00:0001"]], msg: "EUI-64 bước 2: đảo bit thứ 7 tính từ trái của byte đầu. AA thành A8." },
      { cur: -1, done: [0, 1, 3, 4], ok: [5], rows: [["Ghép prefix và interface ID", "2001:0db8:0010:0000:a800:00ff:fe00:0001"], ["Cách viết chuẩn", "2001:db8:10:0:a800:ff:fe00:1"], ["DNS", "chưa có, phải đặt tay"]], msg: "PC-01 có GUA mà không cần ai cấp. SLAAC không cho thông tin DNS." }
    ]
  },
  slaacdhcp: {
    name: "SLAAC + DHCPv6 không trạng thái",
    frames: [
      { cur: 1, done: [0], rows: [["Bản tin", "RS tới ff02::2"]], msg: "PC-01 bật lên, có link-local, gửi RS tìm router." },
      { cur: 3, done: [0, 1], rows: [["RA từ R-01", "prefix 2001:db8:10::/64"], ["Cờ trong RA", "tự tạo địa chỉ, hỏi thêm thông tin ở DHCPv6"]], msg: "RA báo PC-01 tự tạo địa chỉ, rồi hỏi máy chủ DHCPv6 các thông tin khác." },
      { cur: 4, done: [0, 1, 3], ok: [5], rows: [["Interface ID (EUI-64)", "a800:00ff:fe00:0001"], ["GUA", "2001:db8:10:0:a800:ff:fe00:1"]], msg: "PC-01 tự tạo GUA giống cách SLAAC." },
      { cur: 2, done: [0, 1, 3, 4], ok: [5], rows: [["Hỏi máy chủ DHCPv6", "địa chỉ máy chủ DNS"], ["Máy chủ ghi nhận địa chỉ của PC-01?", "không"]], msg: "PC-01 hỏi máy chủ DHCPv6 để lấy DNS. Máy chủ không cấp và không theo dõi địa chỉ, nên gọi là không trạng thái." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0, 5], rows: [["GUA", "2001:db8:10:0:a800:ff:fe00:1, PC tự tạo"], ["DNS", "có, từ DHCPv6"], ["tour.saobien.example", "mở được bằng tên"]], msg: "Cách này hợp với 12 máy nhân viên: tự tạo địa chỉ, vẫn có DNS." }
    ]
  },
  stateful: {
    name: "DHCPv6 có trạng thái",
    frames: [
      { cur: 1, done: [0], rows: [["Bản tin", "RS tới ff02::2"]], msg: "PC-01 bật lên, có link-local, gửi RS tìm router." },
      { cur: 1, done: [0], rows: [["RA từ R-01", "báo dùng DHCPv6 có trạng thái"], ["PC tự tạo GUA?", "không"]], msg: "RA báo PC-01 không tự tạo địa chỉ mà xin máy chủ DHCPv6." },
      { cur: 2, done: [0, 1], rows: [["Máy chủ DHCPv6 cấp", "một GUA trong dải 2001:db8:10::/64"], ["Kèm theo", "DNS, thời hạn thuê"], ["Ghi nhận", "PC-01 đang giữ địa chỉ này"]], msg: "Máy chủ chọn địa chỉ, cho thuê có thời hạn và ghi lại máy nào giữ địa chỉ nào." },
      { cur: -1, done: [1, 2], ok: [0, 5], rows: [["GUA", "do máy chủ cấp"], ["Quản lý", "tra được máy giữ địa chỉ"]], msg: "Cách có trạng thái giúp quản trị viên biết chính xác máy nào dùng địa chỉ nào." }
    ]
  },
  wrongbit: {
    name: "Lỗi: đếm bit 7 từ phải",
    frames: [
      { cur: 4, done: [0, 1, 3], rows: [["MAC", "AA:00:00:00:00:01"], ["Sau khi chèn ff:fe", "AA:00:00:ff:fe:00:00:01"]], msg: "Bước chèn ff:fe đã đúng. Còn bước đảo bit thứ 7 của byte đầu AA = 1010 1010." },
      { cur: 4, done: [0, 1, 3], fail: [4], rows: [["Đếm từ phải", "bit 7 là chữ số thứ 2 từ trái, đang là 0"], ["Sau khi đảo", "1110 1010 = EA"], ["Interface ID", "ea00:ff:fe00:1"]], msg: "Đếm từ phải là đảo nhầm bit, byte đầu thành EA." },
      { cur: 5, done: [0, 1, 3], fail: [4, 5], rows: [["GUA tính được", "2001:db8:10:0:ea00:ff:fe00:1"], ["GUA thật của PC-01", "2001:db8:10:0:a800:ff:fe00:1"]], msg: "Kết quả lệch với địa chỉ PC-01 tự tạo, nên tìm theo địa chỉ này sẽ không thấy PC-01." },
      { cur: -1, done: [0, 1, 3], ok: [4, 5], rows: [["Đếm từ trái", "bit 7 là chữ số thứ 7, đang là 1"], ["Sau khi đảo", "1010 1000 = A8"], ["GUA", "2001:db8:10:0:a800:ff:fe00:1"]], msg: "Cách sửa: viết đủ 8 bit, đếm từ trái sang, đảo bit thứ 7." }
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

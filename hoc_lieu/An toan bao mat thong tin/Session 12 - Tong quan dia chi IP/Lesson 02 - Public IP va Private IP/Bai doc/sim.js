/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Văn phòng Sao Biển, Internet và khách sạn ở Đà Lạt", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Máy HN-NV", sub: "10.20.0.21, riêng" },
  { label: "R-01 (NAT)", sub: "203.0.113.25 phía ISP" },
  { label: "Internet", sub: "chỉ định tuyến địa chỉ công cộng" },
  { label: "Website", sub: "198.51.100.40, công cộng" },
  { label: "Router khách sạn", sub: "10.20.0.1, riêng" },
  { label: "Laptop của Minh", sub: "10.20.0.35, Wi-Fi khách sạn" }
];
var SIM_DATA = {
  nat: {
    name: "Máy HN-NV mở website qua NAT",
    frames: [
      { cur: 0, done: [], rows: [["Nguồn", "10.20.0.21 (riêng)"], ["Đích", "198.51.100.40 (công cộng)"]], msg: "Máy 10.20.0.21 trong mạng HN-NV gửi gói tới website. Gói đi tới cổng mặc định R-01." },
      { cur: 1, done: [0], rows: [["Nguồn trước NAT", "10.20.0.21"], ["Nguồn sau NAT", "203.0.113.25"], ["Bảng chuyển đổi", "ghi phiên của 10.20.0.21"]], msg: "R-01 thay địa chỉ nguồn riêng bằng địa chỉ công cộng 203.0.113.25 và ghi phiên vào bảng chuyển đổi." },
      { cur: 2, done: [0, 1], rows: [["Nguồn", "203.0.113.25"], ["Đích", "198.51.100.40"], ["Định tuyến trên Internet", "được, cả hai đều công cộng"]], msg: "Trên Internet gói chỉ mang địa chỉ công cộng nên các router chuyển tiếp được." },
      { cur: 3, done: [0, 1, 2], rows: [["Website thấy nguồn", "203.0.113.25"], ["Trả lời tới", "203.0.113.25"]], msg: "Website chỉ thấy 203.0.113.25, không bao giờ thấy 10.20.0.21. Nó gửi trả lời về địa chỉ công cộng này." },
      { cur: -1, done: [1, 2, 3], ok: [0], rows: [["R-01 tra bảng chuyển đổi", "khớp phiên của 10.20.0.21"], ["Đích sau NAT", "10.20.0.21"], ["Kết quả", "máy HN-NV nhận được trang"]], msg: "R-01 tra bảng chuyển đổi, đổi đích về 10.20.0.21 và chuyển gói vào LAN." }
    ]
  },
  hotel: {
    name: "Minh ở khách sạn gõ 10.20.0.1",
    frames: [
      { cur: 5, done: [], rows: [["Laptop của Minh", "10.20.0.35, do Wi-Fi khách sạn cấp"], ["Đích muốn tới", "10.20.0.1, R-01 ở văn phòng"]], msg: "Minh muốn mở trang quản trị của R-01 tại 10.20.0.1, nhưng laptop đang ở mạng riêng của khách sạn." },
      { cur: 4, done: [5], fail: [4], rows: [["Thiết bị có địa chỉ 10.20.0.1", "router của khách sạn"], ["Trang hiện ra", "trang đăng nhập của router khách sạn"]], msg: "Khách sạn cũng dùng dải riêng 10.x và router của họ có đúng địa chỉ 10.20.0.1. Gói tới thẳng router này trong mạng khách sạn." },
      { cur: -1, done: [4, 5], fail: [4], rows: [["Nhập mật khẩu Sao Biển", "lộ cho thiết bị lạ"], ["R-01 ở văn phòng", "không nhận được gói nào"], ["Việc đúng", "không nhập, báo lại chị Hạnh"]], msg: "Địa chỉ riêng chỉ có nghĩa trong mạng đang nối. Ở khách sạn, 10.20.0.1 là thiết bị của khách sạn, không phải R-01." }
    ]
  },
  inbound: {
    name: "Từ Internet gửi thẳng tới 10.20.0.21",
    frames: [
      { cur: 3, done: [], rows: [["Nguồn", "198.51.100.40"], ["Đích", "10.20.0.21 (riêng)"]], msg: "Giả sử một máy trên Internet gửi gói thẳng tới địa chỉ riêng 10.20.0.21 của máy HN-NV." },
      { cur: 2, done: [3], fail: [2], rows: [["Đích thuộc", "10.0.0.0/8, RFC 1918"], ["Router trên Internet", "không chuyển tiếp"], ["Kết quả", "gói bị hủy"]], msg: "Địa chỉ RFC 1918 không được định tuyến trên Internet, gói không tới được R-01 hay máy HN-NV." },
      { cur: 1, done: [2, 3], rows: [["Gói tới 203.0.113.25", "tới được R-01"], ["Bảng chuyển đổi", "không có phiên nào khớp"], ["Kết quả", "R-01 không chuyển vào máy nào"]], msg: "Nếu gửi tới địa chỉ công cộng 203.0.113.25, gói tới được R-01. Nhưng không thuộc phiên nào do máy bên trong mở nên R-01 không chuyển vào LAN (khi chưa cấu hình thêm)." },
      { cur: -1, done: [1, 2, 3], ok: [0], rows: [["Máy HN-NV", "không nhận gói lạ"], ["Lưu ý", "NAT không thay tường lửa"]], msg: "Máy 10.20.0.21 không nhận gói này. Đây là hệ quả của NAT, còn lọc lưu lượng vẫn là việc của tường lửa." }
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

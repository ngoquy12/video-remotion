/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các bước trình duyệt trên PC-01 đi qua khi mở trang đặt tour", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Trình duyệt", sub: "PC-01" },
  { label: "DNS", sub: "SRV-01 trả địa chỉ IP" },
  { label: "Kết nối TCP", sub: "port 80 hoặc 443" },
  { label: "Chứng chỉ", sub: "chỉ có ở HTTPS" },
  { label: "Nginx", sub: "SRV-01, 10.20.2.200" }
];
var SIM_DATA = {
  redirect: {
    name: "Gõ http://: nhận 301 rồi 200",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ gõ", "http://tour.saobien.example"], ["Giao thức", "HTTP, port 80"]], msg: "Chị Lan gõ địa chỉ bắt đầu bằng http:// trên PC-01." },
      { cur: 1, done: [0], rows: [["Tên hỏi DNS", "tour.saobien.example"], ["Địa chỉ nhận được", "10.20.2.200"]], msg: "Trình duyệt hỏi DNS trước (Lesson 04) và nhận địa chỉ của SRV-01." },
      { cur: 4, done: [0, 1, 2], rows: [["Kết nối", "TCP port 80, không mã hóa"], ["Request", "GET / HTTP/1.1"], ["Response", "301 Moved Permanently"], ["Location", "https://tour.saobien.example/"]], msg: "Nginx không phục vụ trang qua HTTP mà trả 301: tài nguyên đã chuyển hẳn sang địa chỉ HTTPS ghi trong header Location." },
      { cur: 3, done: [0, 1, 2], rows: [["Kết nối mới", "TCP port 443"], ["Tên trên chứng chỉ", "tour.saobien.example, khớp"], ["Thời hạn", "còn hạn"], ["Bên ký", "CA nội bộ, đã cài vào máy (giả định)"]], msg: "Trình duyệt tự gửi request mới tới địa chỉ HTTPS. Trước khi gửi, nó kiểm tra ba điều của chứng chỉ: tên khớp, còn hạn, CA tin cậy ký." },
      { cur: -1, done: [1, 2, 3], ok: [0, 4], rows: [["Request", "GET / HTTP/1.1, đã mã hóa"], ["Response", "200 OK"], ["Trang hiển thị", "danh sách 8 tour"]], msg: "Chứng chỉ đạt cả ba điều kiện. Request và response đi trong TLS, Nginx trả 200 OK kèm danh sách 8 tour." }
    ]
  },
  login_http: {
    name: "Đăng nhập /admin qua HTTP",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ", "http://tour.saobien.example/admin"], ["Giao thức", "HTTP, port 80"]], msg: "Giả sử trang /admin chỉ bật HTTP như Minh định làm. Một nhân viên nhập tên đăng nhập và mật khẩu." },
      { cur: 2, done: [0, 1], rows: [["Kết nối", "TCP port 80"], ["Chứng chỉ", "không có, HTTP không xác thực server"]], msg: "DNS trả 10.20.2.200, trình duyệt mở kết nối TCP port 80. Không có bước kiểm tra chứng chỉ nên trình duyệt không biết máy trả lời có đúng là SRV-01." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Request", "POST /admin/login HTTP/1.1"], ["Thân request", "tên đăng nhập và mật khẩu, dạng rõ"], ["Máy bắt được gói tin trên đường đi", "đọc được toàn bộ"]], msg: "Mật khẩu nằm trong thân request POST ở dạng rõ. Máy nào bắt được gói tin trên đường đi đều đọc được." },
      { cur: -1, done: [0, 1, 2], ok: [4], rows: [["Response", "200 OK"], ["Đăng nhập", "thành công"], ["Rủi ro", "mật khẩu đã lộ dù trang vẫn chạy bình thường"]], msg: "Nginx vẫn trả 200 OK nên người dùng không thấy gì bất thường. Đây là lý do trang đăng nhập phải dùng HTTPS." }
    ]
  },
  wrong_name: {
    name: "Gõ https://10.20.2.200: tên không khớp",
    frames: [
      { cur: 0, done: [], rows: [["Địa chỉ gõ", "https://10.20.2.200"], ["DNS", "không cần, đã có địa chỉ IP"]], msg: "Minh gõ thẳng địa chỉ IP của SRV-01 với https://. Không có tên miền nên trình duyệt bỏ qua bước DNS." },
      { cur: 2, done: [0], rows: [["Kết nối", "TCP port 443"]], msg: "Trình duyệt mở kết nối TCP port 443 tới 10.20.2.200 và nhận chứng chỉ của server." },
      { cur: -1, done: [0, 2], fail: [3], rows: [["Tên đang mở", "10.20.2.200"], ["Tên trên chứng chỉ", "tour.saobien.example"], ["Kết quả kiểm tra", "tên không khớp, trình duyệt cảnh báo"]], msg: "Chứng chỉ ghi tên miền, không ghi địa chỉ IP, nên tên không khớp. Trình duyệt dừng lại và hiện cảnh báo." },
      { cur: -1, done: [0, 2], fail: [3], rows: [["Việc nên làm", "mở đúng https://tour.saobien.example"], ["Việc không nên làm", "bấm bỏ qua cảnh báo"]], msg: "Không bấm bỏ qua cảnh báo. Mở bằng đúng tên miền thì cả ba điều kiện của chứng chỉ đều đạt." }
    ]
  },
  errors: {
    name: "Mã 404 và 500",
    frames: [
      { cur: -1, done: [1, 2, 3], ok: [0], rows: [["DNS", "10.20.2.200"], ["Kết nối", "TCP port 443"], ["Chứng chỉ", "đạt"]], msg: "DNS, kết nối TCP và chứng chỉ đều đạt. Từ đây, mọi lỗi đều được báo bằng mã trạng thái HTTP." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Request", "GET /tours/9 HTTP/1.1"], ["Response", "404 Not Found"], ["Nhóm", "4xx, lỗi phía yêu cầu"]], msg: "Chỉ có 8 tour nên không có đường dẫn /tours/9. Server vẫn chạy và trả 404: cần sửa liên kết hoặc đường dẫn." },
      { cur: -1, done: [0, 1, 2, 3], fail: [4], rows: [["Request", "GET /tours HTTP/1.1"], ["Response", "500 Internal Server Error"], ["Nhóm", "5xx, lỗi phía server"]], msg: "Ứng dụng đặt tour phía sau Nginx gặp lỗi. Request đúng nhưng server không xử lý được: chị Hạnh cần kiểm tra trên SRV-01." }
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

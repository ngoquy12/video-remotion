/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Sáu lớp bảo vệ của Sao Biển (ô xanh là lớp chặn được sự cố)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Chính sách", sub: "con người" },
  { label: "Phòng, tủ rack", sub: "tầng 1, vật lý" },
  { label: "Thiết bị đầu cuối", sub: "mật khẩu, UEFI, BitLocker" },
  { label: "Tầng 2, 3, 4", sub: "LAN, định tuyến, cổng" },
  { label: "TLS 1.3", sub: "tầng 6" },
  { label: "Trang đặt tour", sub: "tầng 7, SRV-01" }
];
var SIM_DATA = {
  rack: {
    name: "Người lạ tìm tới tủ rack",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "người lạ vào văn phòng, muốn tới SRV-01"], ["Bố trí sau rà soát", "tủ rack khóa, đặt trong phòng kỹ thuật có khóa"], ["Thiết bị trong tủ", "SW-01, R-01, SRV-01"]], msg: "Sau khi rà soát, tủ rack chứa SW-01, R-01, SRV-01 đã được khóa và chuyển vào phòng kỹ thuật có khóa. Một người lạ vào văn phòng và tìm tới tủ." },
      { cur: 1, done: [], rows: [["Lớp cửa thứ nhất", "cửa phòng kỹ thuật, đã khóa"], ["Camera", "đang ghi hình"], ["Kết quả", "người lạ phải tìm cách mở cửa, mất thời gian"]], msg: "Lớp cửa thứ nhất bắt người lạ dừng lại. Camera ghi hình, mỗi phút trôi qua là thêm cơ hội bị phát hiện." },
      { cur: 1, done: [], rows: [["Lớp cửa thứ hai", "cửa tủ rack, đã khóa"], ["Cảnh báo xâm nhập", "báo cho chị Hạnh"], ["Người giữ chìa khóa", "chỉ chị Hạnh và Minh"]], msg: "Dù qua được cửa phòng, người lạ còn gặp tủ rack khóa. Cảnh báo xâm nhập đã báo cho chị Hạnh." },
      { cur: -1, done: [1], ok: [1, 5], rows: [["Lớp chặn được", "phòng và tủ rack, tầng 1"], ["SRV-01", "vẫn chạy"], ["Trang đặt tour", "hiện đủ 8 tour"]], msg: "Sự cố bị chặn ở tầng vật lý. TLS hay ACL không giúp được gì nếu cáp nguồn SRV-01 bị rút." }
    ]
  },
  laptop: {
    name: "Laptop của chị Lan bị mất",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "laptop của chị Lan bị mất trên đường gặp khách"], ["Dữ liệu trong máy", "danh sách khách hàng"], ["Lớp bảo vệ đã có", "mật khẩu người dùng, mật khẩu UEFI, BitLocker"]], msg: "Laptop của chị Lan bị mất. Máy đã có đủ ba lớp bảo vệ của thiết bị đầu cuối." },
      { cur: 2, done: [], rows: [["Người nhặt được làm gì", "bật máy, khởi động từ ổ đĩa của máy"], ["Lớp có tác dụng", "mật khẩu người dùng"], ["Kết quả", "không đăng nhập được"]], msg: "Mật khẩu người dùng chặn việc đăng nhập Windows." },
      { cur: 2, done: [], rows: [["Người nhặt được làm gì", "muốn đổi thiết lập khởi động"], ["Lớp có tác dụng", "mật khẩu UEFI"], ["Kết quả", "không vào được phần thiết lập"]], msg: "Mật khẩu UEFI chặn việc đổi thiết lập khởi động." },
      { cur: 2, done: [], rows: [["Người nhặt được làm gì", "tháo ổ đĩa, gắn sang máy khác"], ["Lớp có tác dụng", "BitLocker"], ["Kết quả", "chỉ thấy dữ liệu đã mã hóa"]], msg: "Mật khẩu người dùng không còn tác dụng khi ổ đĩa nằm ở máy khác. BitLocker giữ dữ liệu ở dạng mã hóa." },
      { cur: -1, done: [2], ok: [2], rows: [["Lớp chặn được", "thiết bị đầu cuối"], ["Danh sách khách hàng", "không bị đọc"], ["Việc tiếp theo", "báo IT, đổi mật khẩu tài khoản của chị Lan"]], msg: "Ba lớp của thiết bị đầu cuối cùng giữ dữ liệu. Chị Lan vẫn báo IT để đổi mật khẩu tài khoản." }
    ]
  },
  software: {
    name: "Nhân viên tự cài phần mềm",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "chị Lan tải phần mềm nén ảnh trên mạng về PC-01"], ["Nguồn phần mềm", "chưa được IT kiểm tra"]], msg: "Chị Lan muốn nén ảnh tour cho nhẹ nên tải một phần mềm lạ về PC-01." },
      { cur: 0, done: [], rows: [["Chính sách", "cấm tự cài phần mềm khi chưa qua IT"], ["Quyền của tài khoản chị Lan", "người dùng thường, không có quyền quản trị"], ["Kết quả", "trình cài đặt đòi quyền quản trị, không cài được"]], msg: "Nhờ phân quyền tối thiểu, tài khoản của chị Lan không có quyền quản trị nên phần mềm không cài được." },
      { cur: -1, done: [0], ok: [0], rows: [["Lớp chặn được", "chính sách người dùng"], ["Việc tiếp theo", "chị Lan gửi yêu cầu cho IT"], ["Minh làm gì", "kiểm tra nguồn phần mềm rồi mới cài"]], msg: "Sự cố bị chặn ở lớp con người và chính sách. Nếu đã được đào tạo, chị Lan sẽ gửi yêu cầu cho IT ngay từ đầu." }
    ]
  },
  tls: {
    name: "Dữ liệu trên đường truyền bị nghe lén",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "có người ghi lại dữ liệu đi qua mạng văn phòng"], ["Phiên đang xét", "PC-01 mở trang đặt tour trên SRV-01"]], msg: "Chị Lan mở trang đặt tour từ PC-01. Giả sử có người ghi lại được dữ liệu đi trên đường truyền." },
      { cur: 3, done: [], rows: [["Tầng 2, 3, 4", "chuyển dữ liệu theo MAC, IP, cổng 443"], ["Nội dung", "các tầng này không che nội dung"]], msg: "Tầng 2, 3, 4 lo chuyển dữ liệu tới đúng máy và đúng ứng dụng, không lo che nội dung." },
      { cur: 4, done: [3], ok: [4], rows: [["TLS 1.3", "mã hóa nội dung trước khi gửi"], ["Người nghe lén thấy gì", "chỉ dữ liệu đã mã hóa"]], msg: "TLS 1.3 mã hóa nội dung, người ghi lại dữ liệu không đọc được danh sách tour hay thông tin khách." },
      { cur: -1, done: [3], ok: [4, 5], rows: [["Lớp chặn được", "TLS 1.3, tầng 6"], ["SRV-01", "mở lớp mã hóa, trả trang"], ["Trang đặt tour", "hiện đủ 8 tour"]], msg: "SRV-01 mở lớp mã hóa và trả trang bình thường. Đây là lớp Minh định dùng một mình; nó chỉ chặn được đúng loại sự cố này." }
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

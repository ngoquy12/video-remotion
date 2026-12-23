/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi của một yêu cầu từ PC-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "192.168.10.21" },
  { label: "LAN Sao Biển", sub: "SW-01, SRV-01, R-01" },
  { label: "ISP", sub: "nhà cung cấp của văn phòng" },
  { label: "Liên mạng", sub: "các nhà mạng nối nhau" },
  { label: "Mạng hosting", sub: "máy chủ 198.51.100.40" }
];
var SIM_DATA = {
  www: {
    name: "Mở website công khai www.saobien.example",
    frames: [
      { cur: -1, done: [], rows: [["Máy gửi", "PC-01 trong LAN văn phòng chính"], ["Máy đích", "198.51.100.40, ở nhà cung cấp hosting"], ["Số mạng đã đi qua", "0"]], msg: "Chị Lan mở www.saobien.example trên PC-01. Máy đích không nằm trong LAN của văn phòng." },
      { cur: 0, done: [], rows: [["Đang ở", "PC-01"], ["Phạm vi", "LAN"], ["Ai quản lý", "Sao Biển"], ["Số mạng đã đi qua", "1"]], msg: "PC-01 gửi yêu cầu. Địa chỉ đích 198.51.100.40 không thuộc dải 192.168.10.x của văn phòng." },
      { cur: 1, done: [0], rows: [["Đang ở", "SW-01 rồi R-01"], ["Phạm vi", "LAN"], ["Ai quản lý", "Sao Biển"], ["Số mạng đã đi qua", "1"]], msg: "SW-01 chuyển yêu cầu tới R-01. R-01 đứng ở rìa LAN và chuyển yêu cầu ra đường nối với ISP." },
      { cur: 2, done: [0, 1], rows: [["Đang ở", "Mạng của ISP"], ["Phạm vi", "Internet"], ["Ai quản lý", "ISP của văn phòng"], ["Số mạng đã đi qua", "2"]], msg: "Yêu cầu rời LAN và vào mạng của ISP. Từ đây Sao Biển không còn quản lý đường đi." },
      { cur: 3, done: [0, 1, 2], rows: [["Đang ở", "Điểm trao đổi lưu lượng"], ["Phạm vi", "Internet"], ["Ai quản lý", "Các nhà mạng tham gia"], ["Số mạng đã đi qua", "2, sắp sang mạng thứ 3"]], msg: "ISP của văn phòng và nhà cung cấp hosting là hai mạng tự trị khác nhau. Lưu lượng được chuyển từ mạng này sang mạng kia, ví dụ tại một điểm trao đổi lưu lượng." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Đang ở", "Máy chủ 198.51.100.40"], ["Phạm vi", "Internet"], ["Ai quản lý", "Nhà cung cấp hosting"], ["Số mạng đã đi qua", "3"]], msg: "Yêu cầu tới máy chủ website. Nó đã đi qua ba mạng của ba tổ chức khác nhau, tất cả cùng dùng bộ giao thức TCP/IP." }
    ]
  },
  tour: {
    name: "Mở trang nội bộ tour.saobien.example",
    frames: [
      { cur: -1, done: [], rows: [["Máy gửi", "PC-01, 192.168.10.21"], ["Máy đích", "SRV-01, 192.168.10.10"], ["Phạm vi", "chưa xác định"]], msg: "Chị Lan mở tour.saobien.example. Cả PC-01 và SRV-01 đều thuộc dải 192.168.10.x." },
      { cur: 0, done: [], rows: [["Đang ở", "PC-01"], ["Máy đích", "SRV-01, 192.168.10.10"], ["Phạm vi", "LAN"]], msg: "PC-01 gửi yêu cầu tới SRV-01." },
      { cur: -1, done: [0], ok: [1], rows: [["Đang ở", "SW-01 rồi SRV-01"], ["Phạm vi", "LAN"], ["Ai quản lý", "Sao Biển"], ["Trang hiển thị", "Danh sách 8 tour"]], msg: "SW-01 chuyển yêu cầu thẳng tới SRV-01. Yêu cầu không đi qua ISP và không ra Internet." },
      { cur: -1, done: [0], ok: [1], rows: [["Ô ISP, Liên mạng, Mạng hosting", "không được dùng tới"], ["Kết luận", "Trao đổi trong LAN không cần Internet"]], msg: "Toàn bộ trao đổi nằm trong LAN do Sao Biển tự quản lý." }
    ]
  },
  cut: {
    name: "Đường nối tới ISP bị đứt",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "Đường nối từ R-01 tới ISP bị đứt"], ["Thiết bị trong LAN", "vẫn bật bình thường"]], msg: "Sáng nay đường nối từ R-01 tới ISP bị đứt. Chị Lan thử hai việc trên PC-01." },
      { cur: -1, done: [0], ok: [1], rows: [["Việc 1", "Mở tour.saobien.example"], ["Phạm vi", "LAN"], ["Kết quả", "Đạt: hiện đủ 8 tour"]], msg: "Việc 1 đạt: PC-01, SW-01 và SRV-01 đều ở trong LAN nên không phụ thuộc ISP." },
      { cur: 1, done: [0], rows: [["Việc 2", "Mở www.saobien.example"], ["Máy đích", "198.51.100.40, ngoài LAN"], ["Đang ở", "R-01"]], msg: "Việc 2: yêu cầu đi qua SW-01 tới R-01 để ra ngoài." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["Việc 2", "Mở www.saobien.example"], ["Kết quả", "Không đạt: không tới được ISP"], ["Ô Liên mạng, Mạng hosting", "yêu cầu chưa từng tới"]], msg: "R-01 không chuyển được yêu cầu sang ISP. Máy chủ website vẫn chạy nhưng yêu cầu không tới được nó." },
      { cur: -1, done: [0, 1], fail: [2], rows: [["LAN", "vẫn hoạt động"], ["Internet", "không dùng được từ văn phòng"], ["Cách sửa", "báo sự cố cho ISP, không tắt SW-01"]], msg: "Mất Internet không có nghĩa là LAN hỏng. Phần cần sửa nằm ở đoạn do ISP quản lý." }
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

/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Bốn tầng giao thức trên máy gửi và máy chủ nhận SRV-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "HTTP", sub: "tầng ứng dụng" },
  { label: "TCP", sub: "tầng vận chuyển" },
  { label: "IP", sub: "tầng liên mạng" },
  { label: "Truy cập mạng", sub: "Ethernet hoặc Wi-Fi" },
  { label: "SRV-01", sub: "Nginx, 192.168.10.10" }
];
var SIM_DATA = {
  normal: {
    name: "PC-01 mở trang đặt tour bằng cáp",
    frames: [
      { cur: -1, done: [], rows: [["Máy gửi", "PC-01, 192.168.10.21, cắm cáp vào SW-01"], ["Đích", "Nginx trên SRV-01"]], msg: "Chị Lan gõ tour.saobien.example trên PC-01. Yêu cầu sẽ đi qua bốn tầng giao thức trước khi ra cáp." },
      { cur: 0, done: [], rows: [["HTTP", "yêu cầu: cho tôi trang danh sách tour"]], msg: "Tầng ứng dụng: HTTP ghi rõ trình duyệt cần trang nào." },
      { cur: 1, done: [0], rows: [["HTTP", "trang danh sách tour"], ["TCP", "từ cổng 51001 tới cổng 443"]], msg: "Tầng vận chuyển: TCP lo giao dữ liệu tới đúng chương trình Nginx ở cổng 443, đúng thứ tự, gửi lại phần bị mất." },
      { cur: 2, done: [0, 1], rows: [["TCP", "cổng 51001 tới 443"], ["IP", "từ 192.168.10.21 tới 192.168.10.10"]], msg: "Tầng liên mạng: IP ghi địa chỉ nguồn và đích để dữ liệu tới đúng máy SRV-01." },
      { cur: 3, done: [0, 1, 2], rows: [["IP", "192.168.10.21 tới 192.168.10.10"], ["Ethernet", "đưa dữ liệu qua cáp tới SW-01, rồi tới SRV-01"]], msg: "Tầng truy cập mạng: Ethernet đưa dữ liệu qua cáp tới SW-01, switch chuyển tiếp tới SRV-01." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["SRV-01", "nhận từ tầng dưới lên: Ethernet, IP, TCP, HTTP"], ["Trả lời", "trang có 8 tour"], ["Kết quả", "thành công"]], msg: "SRV-01 xử lý từ tầng dưới lên và Nginx trả trang 8 tour. Cả bốn giao thức đều làm đúng việc của mình." }
    ]
  },
  cable: {
    name: "Cáp của PC-01 bị lỏng",
    frames: [
      { cur: -1, done: [], rows: [["Máy gửi", "PC-01, đầu cáp lỏng"], ["Nginx trên SRV-01", "đang chạy"]], msg: "Cùng yêu cầu như trước, nhưng đầu cáp mạng của PC-01 bị lỏng. Phần mềm trên cả hai máy đều không lỗi." },
      { cur: 0, done: [], rows: [["HTTP", "yêu cầu: cho tôi trang danh sách tour"]], msg: "Trình duyệt vẫn tạo yêu cầu HTTP bình thường." },
      { cur: 2, done: [0, 1], rows: [["TCP", "cổng 51001 tới 443"], ["IP", "từ 192.168.10.21 tới 192.168.10.10"]], msg: "TCP và IP vẫn chuẩn bị dữ liệu như thường: cổng và địa chỉ đều đúng." },
      { cur: -1, done: [0, 1, 2], fail: [3], rows: [["Ethernet", "không đưa được tín hiệu ra cáp"], ["Đèn cổng mạng", "tắt"]], msg: "Tầng truy cập mạng thất bại: cáp lỏng nên dữ liệu không rời khỏi PC-01." },
      { cur: -1, done: [0, 1, 2], fail: [3, 4], rows: [["SRV-01", "không nhận được yêu cầu nào"], ["Trình duyệt", "báo không kết nối được"], ["Kết quả", "thất bại"]], msg: "SRV-01 không nhận được gì nên không trả lời. Chỉ một giao thức trong chuỗi hỏng là cả lần mở trang thất bại." }
    ]
  },
  wifi: {
    name: "Laptop mở trang qua Wi-Fi AP-01",
    frames: [
      { cur: -1, done: [], rows: [["Máy gửi", "laptop của chị Lan, vào mạng qua AP-01"], ["Đích", "Nginx trên SRV-01"]], msg: "Laptop của chị Lan không cắm cáp mà dùng Wi-Fi qua AP-01." },
      { cur: 2, done: [0, 1], rows: [["HTTP", "trang danh sách tour (giữ nguyên)"], ["TCP", "giao tới cổng 443 (giữ nguyên)"], ["IP", "đích 192.168.10.10 (giữ nguyên)"]], msg: "Ba tầng trên làm đúng như trên PC-01: HTTP, TCP, IP không cần biết bên dưới là cáp hay sóng." },
      { cur: 3, done: [0, 1, 2], rows: [["Tầng truy cập mạng", "Wi-Fi thay cho Ethernet"], ["Đường đi", "sóng Wi-Fi tới AP-01, rồi vào mạng văn phòng"]], msg: "Chỉ tầng dưới cùng đổi: Wi-Fi đưa dữ liệu bằng sóng tới AP-01." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["SRV-01", "nhận yêu cầu, trả trang 8 tour"], ["Tầng thay đổi", "chỉ tầng truy cập mạng"], ["Kết quả", "thành công"]], msg: "SRV-01 trả cùng trang 8 tour. Thay một tầng không bắt các tầng khác đổi theo." }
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

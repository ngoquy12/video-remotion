/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các nhóm thiết bị ở LAN Hà Nội và router R-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Kinh doanh", sub: "200 máy" },
  { label: "Kế toán", sub: "100 máy" },
  { label: "Kỹ thuật", sub: "100 máy" },
  { label: "Máy chủ", sub: "20 máy, có SRV-01" },
  { label: "Khách", sub: "tối đa 10 thiết bị" },
  { label: "R-01", sub: "router nối các mạng" }
];
var SIM_DATA = {
  collect: {
    name: "Thu thập yêu cầu bốn bước",
    frames: [
      { cur: -1, done: [], rows: [["Bảng yêu cầu", "chưa có dòng nào"], ["Mạng hiện tại", "HN-NV 10.20.0.0/23, một LAN cho khoảng 400 máy"]], msg: "Minh bắt đầu thu thập yêu cầu cho LAN Hà Nội. Bốn nhóm câu hỏi sẽ lần lượt điền vào bảng." },
      { cur: -1, done: [], ok: [0, 1, 2], rows: [["Câu hỏi 1", "Có bao nhiêu phòng ban?"], ["Trả lời", "3: Kinh doanh, Kế toán, Kỹ thuật"], ["Số LAN tối thiểu đến lúc này", "3, mỗi phòng ban một LAN"]], msg: "Mỗi phòng ban có ít nhất một LAN riêng, nên ba phòng ban cho ít nhất ba LAN." },
      { cur: -1, done: [], ok: [0, 1, 2], rows: [["Câu hỏi 2", "Mỗi phòng có bao nhiêu máy, kể cả máy in, camera, điện thoại IP?"], ["Kinh doanh", "200 máy"], ["Kế toán", "100 máy"], ["Kỹ thuật", "100 máy"]], msg: "Số máy của từng phòng là đầu vào để chọn kích thước mạng con theo VLSM. Máy in, camera và điện thoại IP cũng phải đếm." },
      { cur: -1, done: [0, 1, 2], ok: [3], rows: [["Câu hỏi 3", "Dịch vụ nào dùng chung?"], ["Trả lời", "trang đặt tour tour.saobien.example và DNS nội bộ trên SRV-01"], ["Nhóm máy chủ", "20 máy, một LAN riêng"], ["Số LAN đến lúc này", "4"]], msg: "Máy chủ phục vụ mọi phòng nên đặt ở LAN riêng; các phòng tới máy chủ qua router." },
      { cur: -1, done: [0, 1, 2, 3], ok: [4], rows: [["Câu hỏi 4", "Có khách cần vào mạng không?"], ["Trả lời", "có, tối đa 10 thiết bị trong phòng họp"], ["Nhóm khách", "một LAN riêng, dù ít máy"], ["Tổng số LAN", "5"]], msg: "Khách ít máy vẫn cần LAN riêng để tách khỏi mạng nội bộ. Bảng yêu cầu đã đủ: 5 LAN." }
    ]
  },
  flat: {
    name: "Mạng phẳng: laptop khách cắm ở phòng họp",
    frames: [
      { cur: -1, done: [], rows: [["Thiết kế", "mạng phẳng HN-NV 10.20.0.0/23"], ["Số LAN", "1, mọi phòng ban chung"]], msg: "Mọi máy nhân viên đang chung một LAN. Một khách cắm laptop vào cổng mạng phòng họp." },
      { cur: 4, done: [], rows: [["Laptop khách", "nhận một địa chỉ trong 10.20.0.0/23"], ["Nằm chung LAN với", "Kinh doanh, Kế toán, Kỹ thuật, Máy chủ"]], msg: "Vì chỉ có một LAN, laptop khách nhận địa chỉ cùng dải với máy nhân viên." },
      { cur: 4, done: [], fail: [0, 1, 2, 3], rows: [["Laptop gửi", "một broadcast ARP"], ["Broadcast tới", "mọi máy của cả bốn nhóm"], ["Laptop cũng nhận", "broadcast của mọi máy nhân viên"]], msg: "Switch gửi tràn broadcast ra mọi cổng trừ cổng vào, nên bản tin của laptop khách tới mọi máy nhân viên, và ngược lại." },
      { cur: 4, done: [], fail: [1], rows: [["Laptop kết nối tới", "một máy kế toán"], ["Đường đi", "thẳng qua switch, không qua R-01"], ["Điểm có thể kiểm soát", "không có"]], msg: "Cùng LAN nên laptop khách liên lạc trực tiếp với máy kế toán. Không có điểm nào trên đường đi để chặn." }
    ]
  },
  split: {
    name: "Mỗi phòng ban một LAN: laptop khách",
    frames: [
      { cur: -1, done: [], rows: [["Thiết kế", "5 LAN: 3 phòng ban, Máy chủ, Khách"], ["LAN Khách", "10.20.2.240/28, gateway 10.20.2.241"]], msg: "Thiết kế mới: mỗi phòng ban, nhóm máy chủ và khách có LAN riêng, nối với nhau qua R-01." },
      { cur: 4, done: [], rows: [["Laptop khách", "nhận một địa chỉ trong 10.20.2.240/28"], ["Nằm chung LAN với", "chỉ các thiết bị khách khác"]], msg: "Laptop khách nhận địa chỉ trong LAN Khách, khác dải với mọi LAN nội bộ." },
      { cur: 4, done: [], ok: [0, 1, 2, 3], rows: [["Laptop gửi", "một broadcast ARP"], ["Broadcast tới", "chỉ các thiết bị trong LAN Khách"], ["Máy nhân viên", "không nhận bản tin này"]], msg: "Broadcast của laptop chỉ tới các thiết bị trong LAN Khách. Bốn nhóm nội bộ không nhận được." },
      { cur: 5, done: [4], rows: [["Laptop muốn tới", "một máy kế toán"], ["Đường đi", "qua gateway 10.20.2.241 trên R-01"], ["Điểm có thể kiểm soát", "R-01, nơi đặt chính sách (Lesson 04)"]], msg: "Khác LAN nên mọi liên lạc của khách sang mạng nội bộ phải đi qua R-01. Đây là nơi có thể đặt chính sách cho phép hay chặn." }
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

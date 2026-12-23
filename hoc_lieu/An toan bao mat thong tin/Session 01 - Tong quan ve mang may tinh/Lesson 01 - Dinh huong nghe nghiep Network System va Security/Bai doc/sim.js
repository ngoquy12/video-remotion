/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các hướng của mảng hạ tầng ở văn phòng Sao Biển", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Network", sub: "kết nối, chuyển mạch, định tuyến" },
  { label: "System", sub: "máy chủ và dịch vụ" },
  { label: "Security", sub: "kiểm soát và bảo vệ" },
  { label: "Lập trình", sub: "tự động hóa, hỗ trợ cả ba" }
];
var SIM_DATA = {
  newpc: {
    name: "Thêm máy PC-12 cho nhân viên mới",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "Nhân viên mới cần dùng trang đặt tour trên PC-12"], ["Hướng đang phụ trách", "chưa có"], ["Việc đã xong", "0/3"]], msg: "Chị Hạnh giao Minh chuẩn bị máy PC-12 để nhân viên mới dùng được trang đặt tour." },
      { cur: 0, done: [], rows: [["Công việc", "Nối PC-12 vào SW-01"], ["Hướng đang phụ trách", "Network"], ["Việc đã xong", "1/3"]], msg: "Network: Minh nối cáp từ PC-12 vào switch SW-01. Đây là việc về kết nối." },
      { cur: 1, done: [0], rows: [["Công việc", "Tạo tài khoản trên trang đặt tour ở SRV-01"], ["Hướng đang phụ trách", "System"], ["Việc đã xong", "2/3"]], msg: "System: chị Hạnh tạo tài khoản cho nhân viên mới trên dịch vụ đặt tour chạy ở máy chủ SRV-01." },
      { cur: 2, done: [0, 1], rows: [["Công việc", "Chỉ cấp quyền xem tour, không cấp quyền sửa giá"], ["Hướng đang phụ trách", "Security"], ["Việc đã xong", "3/3"]], msg: "Security: tài khoản mới chỉ được xem 8 tour, không được sửa giá. Đây là việc về kiểm soát." },
      { cur: -1, done: [], ok: [0, 1, 2], rows: [["Kết quả", "Nhân viên mới mở được trang đặt tour trên PC-12"], ["Số hướng tham gia", "3: Network, System, Security"], ["Việc đã xong", "3/3"]], msg: "Một việc nhỏ như thêm một máy tính đã cần cả ba hướng phối hợp." }
    ]
  },
  down: {
    name: "Trang đặt tour không mở được",
    frames: [
      { cur: -1, done: [], rows: [["Sự cố", "Chị Lan không mở được trang đặt tour trên PC-01"], ["Hướng đang kiểm tra", "chưa có"], ["Nguyên nhân", "chưa biết"]], msg: "Chị Lan báo trang đặt tour không mở được. Minh kiểm tra lần lượt theo từng hướng." },
      { cur: 0, done: [], rows: [["Kiểm tra", "Cáp từ PC-01 tới SW-01, từ SW-01 tới SRV-01"], ["Hướng đang kiểm tra", "Network"], ["Kết quả", "bình thường"], ["Nguyên nhân", "chưa biết"]], msg: "Network: đường kết nối bình thường. Nếu dừng ở đây, Minh sẽ báo sai là không có lỗi." },
      { cur: -1, done: [0], fail: [1], rows: [["Kiểm tra", "Nginx trên SRV-01"], ["Hướng đang kiểm tra", "System"], ["Kết quả", "Nginx đã dừng"], ["Nguyên nhân", "dịch vụ dừng sau lần cập nhật đêm trước"]], msg: "System: máy chủ vẫn bật nhưng dịch vụ Nginx đã dừng. Lỗi nằm ở hướng System, không phải Network." },
      { cur: 2, done: [0], fail: [1], rows: [["Kiểm tra", "Ai đã cập nhật SRV-01 đêm trước"], ["Hướng đang kiểm tra", "Security"], ["Kết quả", "chị Hạnh, người được phép"], ["Nguyên nhân", "dịch vụ dừng sau lần cập nhật đêm trước"]], msg: "Security: Minh xem lại ai đã thay đổi máy chủ. Người cập nhật là chị Hạnh, đúng người được phép." },
      { cur: -1, done: [0, 2], ok: [1], rows: [["Khắc phục", "Chị Hạnh khởi động lại Nginx"], ["Kết quả", "Trang hiện đủ 8 tour"], ["Số hướng đã xét", "3: Network, System, Security"]], msg: "Sự cố được sửa ở hướng System, nhưng phải xét cả ba hướng mới tìm đúng chỗ hỏng." }
    ]
  },
  backup: {
    name: "Sao lưu danh sách tour mỗi tối",
    frames: [
      { cur: -1, done: [], rows: [["Công việc", "Sao lưu danh sách 8 tour trên SRV-01 mỗi tối"], ["Cách làm hiện tại", "chị Hạnh chép tay"], ["Hướng đang phụ trách", "chưa có"]], msg: "Mỗi tối chị Hạnh chép tay danh sách tour ra một bản sao lưu. Có hôm bận, chị quên chép." },
      { cur: 1, done: [], rows: [["Công việc", "Sao lưu dữ liệu của dịch vụ đặt tour"], ["Cách làm hiện tại", "chị Hạnh chép tay"], ["Hướng đang phụ trách", "System"]], msg: "System: sao lưu dữ liệu của dịch vụ là việc về máy chủ và dịch vụ." },
      { cur: 3, done: [1], rows: [["Công việc", "Viết chương trình Python tự sao lưu mỗi tối"], ["Cách làm mới", "máy tự làm mỗi tối"], ["Hướng đang phụ trách", "System, có lập trình hỗ trợ"]], msg: "Lập trình: Minh viết một chương trình Python để máy tự sao lưu. Việc vẫn thuộc System, lập trình chỉ hỗ trợ." },
      { cur: 2, done: [1, 3], rows: [["Công việc", "Chỉ chị Hạnh mở được bản sao lưu"], ["Cách làm mới", "máy tự làm mỗi tối"], ["Hướng đang phụ trách", "Security"]], msg: "Security: bản sao lưu chứa giá tour nên chỉ người được phép mới mở được." },
      { cur: -1, done: [], ok: [1, 2, 3], rows: [["Kết quả", "Danh sách 8 tour được sao lưu mỗi tối, không ai phải nhớ"], ["Hướng tham gia", "System, Security"], ["Phần hỗ trợ", "Lập trình và tự động hóa"]], msg: "Lập trình và tự động hóa không phải hướng thứ tư. Nó giúp việc của các hướng khác chạy đều và ít sai sót." }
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

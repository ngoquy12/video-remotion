/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Các tầng OSI trên PC-01 (tầng 2 và tầng 1 gộp chung một ô)", table: "Việc của tầng đang xét" };
var SIM_NODES = [
  { label: "Tầng 7", sub: "Application" },
  { label: "Tầng 6", sub: "Presentation" },
  { label: "Tầng 5", sub: "Session" },
  { label: "Tầng 4", sub: "Transport" },
  { label: "Tầng 3", sub: "Network" },
  { label: "Tầng 2 và 1", sub: "Data Link, Physical" }
];
var SIM_DATA = {
  web: {
    name: "Mở trang đặt tour trên SRV-01",
    frames: [
      { cur: 0, done: [], rows: [["Việc", "Chị Lan mở tour.saobien.example trên PC-01"], ["Giao thức", "DNS, HTTP"], ["Tầng 7 làm gì", "đổi tên ra 192.168.10.10, tạo yêu cầu xin trang danh sách tour"]], msg: "Ở tầng 7, trình duyệt dùng DNS đổi tên tour.saobien.example ra địa chỉ 192.168.10.10, rồi dùng HTTP tạo yêu cầu xin trang danh sách tour." },
      { cur: 1, done: [0], rows: [["Giao thức", "TLS (thường được xếp ở tầng 6)"], ["Tầng 6 làm gì", "mã hóa yêu cầu HTTP"], ["Kết quả", "trang được mở bằng HTTPS"]], msg: "Ở tầng 6, TLS mã hóa yêu cầu HTTP để người khác trên đường truyền không đọc được nội dung." },
      { cur: 2, done: [0, 1], rows: [["Phiên", "giữa trình duyệt trên PC-01 và trang đặt tour trên SRV-01"], ["Tầng 5 làm gì", "mở phiên, giữ phiên trong lúc trao đổi, đóng khi xong"]], msg: "Ở tầng 5, một phiên trao đổi giữa trình duyệt và SRV-01 được mở và giữ cho tới khi việc trao đổi kết thúc." },
      { cur: 3, done: [0, 1, 2], rows: [["Giao thức", "TCP"], ["Cổng nguồn", "51001 (trình duyệt trên PC-01)"], ["Cổng đích", "443 (trang đặt tour trên SRV-01)"]], msg: "Ở tầng 4, TCP ghi cổng nguồn 51001 và cổng đích 443, để SRV-01 biết dữ liệu dành cho trang đặt tour." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["IP nguồn", "192.168.10.21 (PC-01)"], ["IP đích", "192.168.10.10 (SRV-01)"], ["Tìm đường sang mạng khác", "không cần, cùng dải 192.168.10.x"]], msg: "Ở tầng 3, IP ghi địa chỉ nguồn và đích. Hai máy cùng dải 192.168.10.x của văn phòng nên không cần R-01 tìm đường." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["MAC đích", "AA:00:00:00:00:10 (SRV-01)"], ["Tín hiệu", "điện, trên cáp đồng tới cổng 1 của SW-01"]], msg: "Ở tầng 2, dữ liệu được ghi MAC nguồn và MAC đích để đi trong LAN. Tầng 1 biến tất cả thành tín hiệu điện trên cáp tới SW-01." }
    ]
  },
  print: {
    name: "In bảng báo giá lên PRN-01",
    frames: [
      { cur: 0, done: [], rows: [["Việc", "Chị Lan in bảng báo giá .docx trên PC-01"], ["Tầng 7 làm gì", "ứng dụng soạn thảo tạo yêu cầu in gửi tới PRN-01 qua mạng"]], msg: "Chị Lan bấm In. Ở tầng 7, ứng dụng tạo yêu cầu in để gửi tới máy in mạng PRN-01." },
      { cur: 1, done: [0], rows: [["Dữ liệu ban đầu", "tệp .docx"], ["Tầng 6 làm gì", "đổi sang dạng dữ liệu in mà PRN-01 đọc được"]], msg: "Máy in không đọc được định dạng .docx. Ở tầng 6, dữ liệu được đưa về dạng mà PRN-01 hiểu." },
      { cur: 2, done: [0, 1], rows: [["Phiên", "giữa PC-01 và dịch vụ in trên PRN-01"], ["Tầng 5 làm gì", "mở phiên in, giữ tới khi gửi xong, rồi đóng"]], msg: "Ở tầng 5, một phiên in được mở giữa PC-01 và PRN-01 và đóng lại khi đã gửi xong bảng báo giá." },
      { cur: 3, done: [0, 1, 2], rows: [["Giao thức", "TCP"], ["Cổng đích", "cổng của dịch vụ in trên PRN-01"]], msg: "Ở tầng 4, cổng đích cho PRN-01 biết dữ liệu dành cho dịch vụ in của nó." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["IP nguồn", "192.168.10.21 (PC-01)"], ["IP đích", "192.168.10.50 (PRN-01)"], ["Tìm đường sang mạng khác", "không cần, cùng dải 192.168.10.x"]], msg: "Ở tầng 3, IP đích là 192.168.10.50 của PRN-01, cùng mạng văn phòng với PC-01." },
      { cur: -1, done: [0, 1, 2, 3, 4], ok: [5], rows: [["MAC nguồn", "AA:00:00:00:00:01 (PC-01)"], ["MAC đích", "MAC trên card mạng của PRN-01"], ["Tín hiệu", "điện, trên cáp đồng qua SW-01"]], msg: "Ở tầng 2, MAC đích là MAC trên card mạng của PRN-01. Tầng 1 đưa tín hiệu điện qua SW-01 tới máy in." }
    ]
  },
  fault: {
    name: "Tìm lỗi: cáp của PC-01 bị lỏng",
    frames: [
      { cur: 0, done: [], fail: [0], rows: [["Triệu chứng", "trình duyệt báo không kết nối được tour.saobien.example"], ["Tầng hiện lỗi", "7"], ["Nguyên nhân", "chưa biết"]], msg: "Lỗi hiện ra ở tầng 7 vì người dùng chỉ nhìn thấy trình duyệt. Điều đó chưa cho biết lỗi nằm ở tầng nào." },
      { cur: 5, done: [], fail: [0], rows: [["Kiểm tra", "đèn cổng 1 trên SW-01"], ["Kết quả", "đèn tắt, cáp của PC-01 bị lỏng"], ["Tầng gây lỗi", "1"]], msg: "Kiểm tra từ tầng 1 lên: đèn cổng 1 trên SW-01 tắt. Không có tín hiệu ở tầng 1." },
      { cur: -1, done: [1, 2, 3, 4], fail: [5], rows: [["Tầng 7 tới tầng 2", "không thể bù cho tầng 1"], ["Dữ liệu", "không ra được khỏi PC-01"]], msg: "Cài lại trình duyệt hay đổi cấu hình IP đều không giúp được, vì không có tín hiệu thì không có gì tới SW-01." },
      { cur: -1, done: [], ok: [0, 1, 2, 3, 4, 5], rows: [["Việc làm", "cắm chặt lại cáp"], ["Đèn cổng 1", "sáng"], ["Trang đặt tour", "hiện đủ 8 tour"]], msg: "Cắm chặt lại cáp, đèn cổng sáng và trang đặt tour hiện đủ 8 tour. Lỗi được sửa đúng tầng gây ra nó." }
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

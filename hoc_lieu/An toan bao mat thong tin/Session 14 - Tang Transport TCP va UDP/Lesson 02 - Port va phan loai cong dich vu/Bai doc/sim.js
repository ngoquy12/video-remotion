/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Hai máy khách, tầng 4 của SRV-01 (192.168.10.10) và các port trên SRV-01", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "PC-01", sub: "192.168.10.21" },
  { label: "PC-02", sub: "192.168.10.22" },
  { label: "SRV-01 tầng 4", sub: "đọc port đích" },
  { label: "Nginx", sub: "TCP 443" },
  { label: "DNS nội bộ", sub: "UDP 53" },
  { label: "Port 3389", sub: "không có dịch vụ" }
];
var SIM_DATA = {
  pc01: {
    name: "PC-01 hỏi DNS rồi mở trang đặt tour",
    frames: [
      { cur: 0, done: [], rows: [["PC-01 cần", "IP của tour.saobien.example"], ["Giao thức", "UDP"], ["Port nguồn", "53210, chọn ngẫu nhiên trong dải dynamic"], ["Port đích", "53, port của DNS"]], msg: "Trước khi mở trang, trình duyệt cần IP của tour.saobien.example. PC-01 chọn port nguồn 53210 và gửi tới port 53 của SRV-01." },
      { cur: 2, done: [0], rows: [["Segment tới", "UDP, nguồn 192.168.10.21:53210, đích 192.168.10.10:53"], ["Port đích", "53"], ["Dịch vụ đang lắng nghe UDP 53", "DNS nội bộ"]], msg: "Tầng 4 của SRV-01 đọc port đích 53 và tìm dịch vụ đang lắng nghe UDP 53." },
      { cur: -1, done: [0, 2], ok: [4], rows: [["Giao cho", "DNS nội bộ"], ["Trả lời", "UDP, nguồn 53, đích 53210"], ["Nội dung", "IP của tour.saobien.example là 192.168.10.10"]], msg: "DNS nội bộ nhận câu hỏi và trả lời. Port đổi chỗ: nguồn 53, đích 53210 nên câu trả lời về đúng trình duyệt trên PC-01." },
      { cur: 0, done: [], rows: [["Giao thức", "TCP"], ["Port nguồn", "51001, chọn ngẫu nhiên trong dải dynamic"], ["Port đích", "443, port của HTTPS"]], msg: "Có IP rồi, trình duyệt mở kết nối HTTPS. PC-01 chọn port nguồn mới là 51001, port đích 443." },
      { cur: 2, done: [0], rows: [["Segment tới", "TCP, nguồn 192.168.10.21:51001, đích 192.168.10.10:443"], ["Port đích", "443"], ["Dịch vụ đang lắng nghe TCP 443", "Nginx"]], msg: "Cùng IP đích 192.168.10.10 nhưng port đích là 443, nên tầng 4 chuyển cho Nginx, không cho DNS nội bộ." },
      { cur: -1, done: [0, 2], ok: [3], rows: [["Giao cho", "Nginx"], ["Trả lời", "TCP, nguồn 443, đích 51001"], ["Trên PC-01", "trang đặt tour hiện đủ 8 tour"]], msg: "Nginx trả trang đặt tour về port 51001 của PC-01. Một máy chủ, một IP, hai dịch vụ được tách bằng port đích." }
    ]
  },
  twoclients: {
    name: "PC-01 và PC-02 cùng mở trang đặt tour",
    frames: [
      { cur: -1, done: [], rows: [["PC-01 gửi", "TCP, nguồn 192.168.10.21:51001, đích 192.168.10.10:443"], ["PC-02 gửi", "TCP, nguồn 192.168.10.22:62514, đích 192.168.10.10:443"]], msg: "Hai máy cùng mở trang đặt tour. Mỗi máy tự chọn port nguồn của mình trong dải dynamic." },
      { cur: 2, done: [0, 1], rows: [["Port đích của cả hai", "443"], ["Dịch vụ nhận", "Nginx"]], msg: "Hai segment có cùng port đích 443 nên tầng 4 của SRV-01 chuyển cả hai cho Nginx." },
      { cur: 3, done: [0, 1, 2], rows: [["Kết nối 1", "192.168.10.21:51001 với 192.168.10.10:443"], ["Kết nối 2", "192.168.10.22:62514 với 192.168.10.10:443"]], msg: "Nginx phân biệt hai kết nối bằng socket phía máy khách: IP và port nguồn khác nhau." },
      { cur: -1, done: [2, 3], ok: [0, 1], rows: [["Trả lời PC-01", "nguồn 443, đích 192.168.10.21:51001"], ["Trả lời PC-02", "nguồn 443, đích 192.168.10.22:62514"]], msg: "Mỗi máy nhận đúng trang của mình. Port đích chọn dịch vụ, còn IP và port nguồn phân biệt từng máy khách." }
    ]
  },
  closed: {
    name: "Segment tới port không có dịch vụ",
    frames: [
      { cur: 1, done: [], rows: [["PC-02 gửi", "TCP, nguồn 55120, đích 3389 (RDP)"], ["Dịch vụ RDP trên SRV-01", "không cài"]], msg: "PC-02 thử điều khiển SRV-01 từ xa bằng RDP, gửi segment tới port 3389." },
      { cur: 2, done: [1], rows: [["Port đích", "3389"], ["Dịch vụ đang lắng nghe TCP 3389", "không có"]], msg: "Tầng 4 của SRV-01 đọc port đích 3389 nhưng không dịch vụ nào lắng nghe ở port này." },
      { cur: -1, done: [1, 2], fail: [5], rows: [["Kết quả", "SRV-01 từ chối kết nối"], ["Trên PC-02", "báo không kết nối được"]], msg: "Không có dịch vụ nhận nên kết nối bị từ chối. Bản tin tới đúng máy nhưng không có cửa nào mở để vào." },
      { cur: -1, done: [1, 2], ok: [3, 4], rows: [["Port đang mở trên SRV-01", "TCP 443, UDP 53, TCP 22"], ["Nguyên tắc", "chỉ mở port của dịch vụ thật sự cần"]], msg: "Mỗi port đang lắng nghe là một lối vào máy chủ. Chỉ chạy dịch vụ cần thiết thì ít lối vào phải bảo vệ hơn." }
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

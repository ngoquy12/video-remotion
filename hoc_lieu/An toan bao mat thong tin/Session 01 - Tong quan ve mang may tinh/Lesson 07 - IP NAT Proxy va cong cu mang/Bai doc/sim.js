/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi từ máy trong LAN tới website 198.51.100.40", table: "Địa chỉ và bảng chuyển đổi sau bước này" };
var SIM_NODES = [
  { label: "Máy trong LAN", sub: "PC-01, PC-02, PC-03" },
  { label: "Proxy", sub: "SRV-01, 192.168.10.10" },
  { label: "R-01", sub: "NAT, PAT" },
  { label: "Internet", sub: "địa chỉ công cộng" },
  { label: "Website", sub: "198.51.100.40:443" }
];
var SIM_DATA = {
  pat: {
    name: "PAT: PC-01 và PC-02 cùng mở website",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ công cộng của văn phòng", "203.0.113.25"], ["Bảng chuyển đổi trên R-01", "trống"]], msg: "PC-01 và PC-02 cùng mở website 198.51.100.40, cổng 443. Hai máy không đi qua Proxy. Văn phòng chỉ có một địa chỉ công cộng." },
      { cur: 0, done: [], rows: [["Gói của PC-01: nguồn", "192.168.10.21:51001"], ["Gói của PC-01: đích", "198.51.100.40:443"], ["Bảng chuyển đổi trên R-01", "trống"]], msg: "PC-01 gửi gói tin với địa chỉ nguồn riêng 192.168.10.21 và cổng nguồn 51001." },
      { cur: 2, done: [0], rows: [["Gói của PC-01: nguồn mới", "203.0.113.25:61001"], ["Gói của PC-01: đích", "198.51.100.40:443"], ["Bảng: dòng 1", "192.168.10.21:51001 = 203.0.113.25:61001"]], msg: "R-01 đổi nguồn thành địa chỉ công cộng 203.0.113.25, cổng 61001, và ghi dòng 1 vào bảng chuyển đổi." },
      { cur: 2, done: [0], rows: [["Gói của PC-02: nguồn cũ", "192.168.10.22:51002"], ["Gói của PC-02: nguồn mới", "203.0.113.25:61002"], ["Bảng: dòng 1", "192.168.10.21:51001 = 203.0.113.25:61001"], ["Bảng: dòng 2", "192.168.10.22:51002 = 203.0.113.25:61002"]], msg: "Gói của PC-02 tới R-01. R-01 dùng cùng địa chỉ công cộng nhưng cổng 61002, và ghi dòng 2." },
      { cur: 4, done: [0, 2, 3], rows: [["Website thấy phiên 1 từ", "203.0.113.25:61001"], ["Website thấy phiên 2 từ", "203.0.113.25:61002"], ["Website gửi trả lời phiên 1 tới", "203.0.113.25:61001"]], msg: "Website thấy hai phiên cùng từ 203.0.113.25, khác nhau ở cổng. Nó không thấy địa chỉ 192.168.10.x nào." },
      { cur: -1, done: [2, 3, 4], ok: [0], rows: [["Gói trả lời tới R-01: đích", "203.0.113.25:61001"], ["R-01 tra bảng: dòng 1", "192.168.10.21:51001"], ["Máy nhận", "PC-01"]], msg: "R-01 tra cổng 61001 trong bảng, đổi đích thành 192.168.10.21:51001 và chuyển cho PC-01. Gói tới cổng 61002 sẽ về PC-02." }
    ]
  },
  stray: {
    name: "Gói từ Internet không khớp bảng chuyển đổi",
    frames: [
      { cur: -1, done: [], rows: [["Bảng: dòng 1", "192.168.10.21:51001 = 203.0.113.25:61001"], ["Bảng: dòng 2", "192.168.10.22:51002 = 203.0.113.25:61002"]], msg: "Bảng chuyển đổi trên R-01 đang có hai dòng. Một máy trên Internet tự gửi gói tới địa chỉ công cộng của văn phòng." },
      { cur: 3, done: [], rows: [["Gói từ Internet: đích", "203.0.113.25:62000"], ["Dòng khớp cổng 62000", "chưa tra"]], msg: "Gói tin có đích là 203.0.113.25, cổng 62000. Không máy nào trong LAN đã mở phiên này." },
      { cur: -1, done: [3], fail: [2], rows: [["Gói từ Internet: đích", "203.0.113.25:62000"], ["Dòng khớp cổng 62000", "không có"], ["Máy nhận trong LAN", "không có"]], msg: "R-01 không tìm thấy dòng nào khớp cổng 62000 nên không biết chuyển cho máy nào. Gói không vào được LAN." }
    ]
  },
  proxyok: {
    name: "Qua Proxy: yêu cầu được phép",
    frames: [
      { cur: -1, done: [], rows: [["Chính sách của Proxy", "cho phép www.saobien.example"], ["Trình duyệt trên PC-01", "được chỉ định gửi qua Proxy 192.168.10.10"]], msg: "Chị Lan mở www.saobien.example trên PC-01. Trình duyệt được chỉ định gửi yêu cầu qua Proxy trên SRV-01." },
      { cur: 0, done: [], rows: [["Yêu cầu của PC-01: nguồn", "192.168.10.21"], ["Yêu cầu của PC-01: gửi tới", "Proxy 192.168.10.10"]], msg: "PC-01 gửi yêu cầu tới Proxy, chưa gửi tới website." },
      { cur: 1, done: [0], rows: [["Proxy thấy nguồn", "192.168.10.21 (ghi vào nhật ký)"], ["Đối chiếu chính sách", "được phép"], ["Yêu cầu mới của Proxy: nguồn", "192.168.10.10:52001"], ["Yêu cầu mới của Proxy: đích", "198.51.100.40:443"]], msg: "Proxy đối chiếu chính sách, thấy được phép, rồi tự gửi một yêu cầu mới tới website. Nguồn của yêu cầu mới là địa chỉ của Proxy." },
      { cur: 2, done: [0, 1], rows: [["Nguồn trước R-01", "192.168.10.10:52001"], ["Nguồn sau R-01", "203.0.113.25:61003"], ["Bảng: dòng mới", "192.168.10.10:52001 = 203.0.113.25:61003"]], msg: "Yêu cầu của Proxy vẫn phải qua R-01. PAT đổi nguồn thành 203.0.113.25:61003. Proxy và NAT cùng có mặt trên một đường đi." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Website thấy nguồn", "203.0.113.25:61003"], ["Thông tin về PC-01 trong yêu cầu", "có thể có, tùy cấu hình Proxy"]], msg: "Website thấy kết nối từ 203.0.113.25. Proxy không mặc định che hoàn toàn địa chỉ nguồn: tùy cấu hình, yêu cầu có thể kèm thông tin về client." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0], rows: [["Trả lời của website", "về R-01, rồi về Proxy 192.168.10.10"], ["Proxy chuyển tiếp cho", "PC-01, 192.168.10.21"]], msg: "Trả lời đi ngược lại: R-01 tra bảng và chuyển cho Proxy, Proxy chuyển nội dung cho PC-01." }
    ]
  },
  proxydeny: {
    name: "Qua Proxy: yêu cầu bị chính sách từ chối",
    frames: [
      { cur: -1, done: [], rows: [["Chính sách của Proxy", "từ chối giaitri.example trong giờ làm việc"], ["Trình duyệt trên PC-03", "được chỉ định gửi qua Proxy 192.168.10.10"]], msg: "Một nhân viên mở giaitri.example trên PC-03 trong giờ làm việc." },
      { cur: 0, done: [], rows: [["Yêu cầu của PC-03: nguồn", "192.168.10.23"], ["Yêu cầu của PC-03: gửi tới", "Proxy 192.168.10.10"]], msg: "PC-03 gửi yêu cầu tới Proxy." },
      { cur: -1, done: [0], fail: [1], rows: [["Proxy thấy nguồn", "192.168.10.23 (ghi vào nhật ký)"], ["Đối chiếu chính sách", "bị từ chối"], ["Yêu cầu mới gửi ra ngoài", "không có"]], msg: "Proxy đối chiếu chính sách và từ chối. Proxy không gửi yêu cầu nào ra ngoài, và trả thông báo từ chối cho PC-03." },
      { cur: -1, done: [0], fail: [1], rows: [["Dòng mới trong bảng của R-01", "không có"], ["Khác biệt với NAT", "NAT chỉ đổi địa chỉ, không xét chính sách này"]], msg: "Yêu cầu chưa từng tới R-01. Quyết định cho phép hay từ chối là việc của Proxy, không phải của NAT." }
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

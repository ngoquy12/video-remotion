/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Đường đi của ping 10.20.2.1 từ R-01 (Hà Nội) tới R-02 (Đà Nẵng)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "R-01 g0/1", sub: "nguồn 10.20.0.1 (HN-NV)" },
  { label: "Bảng R-01", sub: "tra IP đích" },
  { label: "Đường WAN", sub: "10.20.2.224/30" },
  { label: "Bảng R-02", sub: "tra IP đích" },
  { label: "R-02 g0/1", sub: "đích 10.20.2.1 (DN-NV)" }
];
var SIM_DATA = {
  none: {
    name: "Chưa có tuyến tĩnh nào",
    frames: [
      { cur: -1, done: [], rows: [["Lệnh", "ping 10.20.2.1 source g0/1"], ["Tuyến S trên R-01", "chưa có"], ["Tuyến S trên R-02", "chưa có"]], msg: "Cả hai router mới chỉ có các mạng kết nối trực tiếp. Minh ping cổng g0/1 của R-02 từ R-01, lấy nguồn là cổng HN-NV." },
      { cur: 0, done: [], rows: [["Gói thử", "nguồn 10.20.0.1, đích 10.20.2.1"]], msg: "R-01 tạo gói thử với địa chỉ nguồn 10.20.0.1 và đích 10.20.2.1." },
      { cur: -1, done: [0], fail: [1], rows: [["R-01 tra 10.20.2.1", "không tuyến nào khớp"], ["Kết quả", "hủy gói"], ["Màn hình ping", "....."]], msg: "Với R-01, DN-NV là mạng từ xa nhưng chưa được cấu hình. Không có tuyến khớp nên gói thử bị hủy ngay tại R-01." }
    ]
  },
  oneway: {
    name: "Chỉ có tuyến ở R-01, quên tuyến về",
    frames: [
      { cur: -1, done: [], rows: [["Tuyến S trên R-01", "10.20.2.0/25 và 10.20.2.128/26 via 10.20.2.226"], ["Tuyến S trên R-02", "chưa có"]], msg: "Minh đã gõ hai lệnh ip route trên R-01 nhưng chưa gõ gì trên R-02." },
      { cur: 1, done: [0], rows: [["R-01 tra 10.20.2.1", "khớp S 10.20.2.0/25"], ["Next hop", "10.20.2.226, ra cổng g0/0"]], msg: "R-01 tìm thấy tuyến tĩnh tới 10.20.2.0/25 và gửi gói thử tới next hop 10.20.2.226." },
      { cur: 4, done: [0, 1, 2], rows: [["R-02 nhận gói", "đích 10.20.2.1 là địa chỉ của chính nó"], ["Gói trả lời", "nguồn 10.20.2.1, đích 10.20.0.1"]], msg: "Gói thử đi qua đường WAN tới R-02. Đây là địa chỉ của R-02 nên R-02 tạo gói trả lời gửi về 10.20.0.1." },
      { cur: -1, done: [0, 1, 2, 4], fail: [3], rows: [["R-02 tra 10.20.0.1", "không tuyến nào khớp"], ["Kết quả", "hủy gói trả lời"]], msg: "Với R-02, HN-NV là mạng từ xa nhưng chưa được cấu hình. Gói trả lời bị hủy tại R-02." },
      { cur: -1, done: [1, 2, 3, 4], fail: [0], rows: [["R-01 chờ", "2 giây mỗi gói, không có trả lời"], ["Màn hình ping", "....."], ["Success rate", "0 percent (0/5)"]], msg: "Gói thử đã tới nơi nhưng gói trả lời không về. Ping thất bại vì thiếu tuyến về, không phải vì thiếu tuyến đi." }
    ]
  },
  both: {
    name: "Đủ tuyến đi và tuyến về",
    frames: [
      { cur: -1, done: [], rows: [["Tuyến S trên R-01", "tới 10.20.2.0/25, 10.20.2.128/26 via 10.20.2.226"], ["Tuyến S trên R-02", "tới 10.20.0.0/23, 10.20.2.192/27 via 10.20.2.225"]], msg: "Minh gõ thêm hai lệnh ip route trên R-02. Giờ cả hai chiều đều có tuyến." },
      { cur: 1, done: [0], rows: [["R-01 tra 10.20.2.1", "khớp S 10.20.2.0/25"], ["Next hop", "10.20.2.226"]], msg: "R-01 gửi gói thử qua đường WAN tới R-02." },
      { cur: 4, done: [0, 1, 2], rows: [["R-02 nhận gói", "đích là địa chỉ của chính nó"], ["Gói trả lời", "đích 10.20.0.1"]], msg: "R-02 nhận gói thử và tạo gói trả lời gửi về 10.20.0.1." },
      { cur: 3, done: [0, 1, 2, 4], rows: [["R-02 tra 10.20.0.1", "khớp S 10.20.0.0/23"], ["Next hop", "10.20.2.225, ra cổng g0/0"]], msg: "Lần này R-02 có tuyến tĩnh tới 10.20.0.0/23 nên gửi gói trả lời về R-01." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0], rows: [["R-01 nhận trả lời", "đủ 5 gói"], ["Màn hình ping", "!!!!!"], ["Success rate", "100 percent (5/5)"]], msg: "Gói trả lời về tới R-01. Ping thành công, chứng tỏ cả tuyến đi và tuyến về đều đúng." }
    ]
  },
  nosource: {
    name: "Quên tuyến về nhưng ping không ghi source",
    frames: [
      { cur: -1, done: [], rows: [["Lệnh", "ping 10.20.2.1 (không có source)"], ["Tuyến S trên R-02", "chưa có"]], msg: "Vẫn thiếu tuyến về trên R-02, nhưng lần này Minh ping không ghi source." },
      { cur: 1, done: [], rows: [["Địa chỉ nguồn", "10.20.2.225, cổng ra g0/0"], ["R-01 tra 10.20.2.1", "khớp S 10.20.2.0/25"]], msg: "Không ghi source, R-01 lấy địa chỉ của cổng ra g0/0 làm nguồn: 10.20.2.225." },
      { cur: 3, done: [1, 2, 4], rows: [["R-02 tra 10.20.2.225", "khớp C 10.20.2.224/30"], ["Cổng ra", "g0/0"]], msg: "Gói trả lời tới 10.20.2.225 thuộc mạng WAN, là mạng kết nối trực tiếp của R-02, nên có tuyến." },
      { cur: -1, done: [1, 2, 3, 4], ok: [0], rows: [["Màn hình ping", "!!!!!"], ["Máy HN-NV tới DN-NV", "vẫn không thông"]], msg: "Ping thành công nhưng chưa kiểm tra được tuyến về HN-NV. Muốn kiểm tra đường giữa hai mạng LAN, ping với source g0/1." }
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

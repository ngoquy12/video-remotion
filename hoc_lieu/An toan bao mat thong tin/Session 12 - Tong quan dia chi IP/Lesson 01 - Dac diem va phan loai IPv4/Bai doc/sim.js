/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Xếp lớp theo các bit đầu của octet đầu", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Octet đầu", sub: "đổi sang 8 bit" },
  { label: "Bit 1", sub: "0 là lớp A" },
  { label: "Bit 2", sub: "0 là lớp B" },
  { label: "Bit 3", sub: "0 là lớp C" },
  { label: "Bit 4", sub: "0 là D, 1 là E" },
  { label: "Kết luận", sub: "lớp, gán cho máy?" }
];
var SIM_DATA = {
  a: {
    name: "10.20.0.21 (máy HN-NV)",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "10.20.0.21"], ["Octet đầu", "10"]], msg: "Minh cần biết địa chỉ của một máy trong mạng HN-NV thuộc lớp nào. Chỉ cần xét octet đầu." },
      { cur: 0, done: [], rows: [["Octet đầu", "10"], ["Hệ 2", "00001010"]], msg: "Đổi 10 sang hệ 2 đủ 8 bit: 8 + 2, viết thành 00001010." },
      { cur: 1, done: [0], rows: [["Hệ 2", "00001010"], ["Bit 1", "0"]], msg: "Bit đầu tiên là 0. Mọi địa chỉ có bit đầu 0 thuộc lớp A, không cần xét tiếp." },
      { cur: -1, done: [0, 1], ok: [5], rows: [["Lớp", "A, octet đầu 1 đến 126"], ["Prefix mặc định", "/8"], ["Gán cho máy", "có"]], msg: "10.20.0.21 thuộc lớp A, gán được cho máy. Lớp chỉ là nhãn theo octet đầu; Sao Biển vẫn chia khối 10.20.0.0/22 theo CIDR." }
    ]
  },
  b: {
    name: "172.31.0.10",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "172.31.0.10"], ["Octet đầu", "172"]], msg: "Xét địa chỉ 172.31.0.10 trong nhật ký của R-01." },
      { cur: 0, done: [], rows: [["Octet đầu", "172"], ["Hệ 2", "10101100"]], msg: "Đổi 172 sang hệ 2: 128 + 32 + 8 + 4, viết thành 10101100." },
      { cur: 1, done: [0], rows: [["Hệ 2", "10101100"], ["Bit 1", "1, không phải lớp A"]], msg: "Bit đầu là 1 nên không thuộc lớp A. Xét tiếp bit thứ hai." },
      { cur: 2, done: [0, 1], rows: [["Hệ 2", "10101100"], ["Bit 2", "0"], ["Hai bit đầu", "10"]], msg: "Bit thứ hai là 0, hai bit đầu là 10: đó là dấu hiệu của lớp B." },
      { cur: -1, done: [0, 1, 2], ok: [5], rows: [["Lớp", "B, octet đầu 128 đến 191"], ["Prefix mặc định", "/16"], ["Gán cho máy", "có"]], msg: "172.31.0.10 thuộc lớp B, gán được cho máy." }
    ]
  },
  c: {
    name: "203.0.113.25 (R-01 phía ISP)",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "203.0.113.25"], ["Octet đầu", "203"]], msg: "Xét địa chỉ của R-01 ở phía nhà cung cấp dịch vụ Internet (ISP)." },
      { cur: 0, done: [], rows: [["Octet đầu", "203"], ["Hệ 2", "11001011"]], msg: "Đổi 203 sang hệ 2: 128 + 64 + 8 + 2 + 1, viết thành 11001011." },
      { cur: 1, done: [0], rows: [["Hệ 2", "11001011"], ["Bit 1", "1, không phải lớp A"]], msg: "Bit đầu là 1, không phải lớp A." },
      { cur: 2, done: [0, 1], rows: [["Hệ 2", "11001011"], ["Bit 2", "1, không phải lớp B"]], msg: "Bit thứ hai cũng là 1, không phải lớp B." },
      { cur: 3, done: [0, 1, 2], rows: [["Hệ 2", "11001011"], ["Bit 3", "0"], ["Ba bit đầu", "110"]], msg: "Bit thứ ba là 0, ba bit đầu là 110: dấu hiệu của lớp C." },
      { cur: -1, done: [0, 1, 2, 3], ok: [5], rows: [["Lớp", "C, octet đầu 192 đến 223"], ["Prefix mặc định", "/24"], ["Gán cho máy", "có"]], msg: "203.0.113.25 thuộc lớp C, gán được cho máy hoặc cổng router." }
    ]
  },
  d: {
    name: "224.1.1.50 (Minh định gán cho máy in)",
    frames: [
      { cur: -1, done: [], rows: [["Địa chỉ", "224.1.1.50"], ["Octet đầu", "224"]], msg: "Minh định gán 224.1.1.50 cho máy in mới vì chưa máy nào dùng. Kiểm tra lớp trước khi gán." },
      { cur: 0, done: [], rows: [["Octet đầu", "224"], ["Hệ 2", "11100000"]], msg: "Đổi 224 sang hệ 2: 128 + 64 + 32, viết thành 11100000." },
      { cur: 2, done: [0, 1], rows: [["Hệ 2", "11100000"], ["Bit 1, bit 2", "1 và 1, không phải A, B"]], msg: "Hai bit đầu đều là 1, không phải lớp A hay lớp B." },
      { cur: 3, done: [0, 1, 2], rows: [["Hệ 2", "11100000"], ["Bit 3", "1, không phải lớp C"]], msg: "Bit thứ ba là 1, không phải lớp C. Địa chỉ này đã nằm ngoài nhóm gán cho máy." },
      { cur: 4, done: [0, 1, 2, 3], rows: [["Hệ 2", "11100000"], ["Bit 4", "0"], ["Bốn bit đầu", "1110"]], msg: "Bit thứ tư là 0, bốn bit đầu là 1110: lớp D." },
      { cur: -1, done: [0, 1, 2, 3, 4], fail: [5], rows: [["Lớp", "D, octet đầu 224 đến 239"], ["Mục đích", "multicast, gửi tới một nhóm máy"], ["Gán cho máy in", "không"]], msg: "224.1.1.50 là địa chỉ multicast, không phải địa chỉ của một máy. Minh phải chọn địa chỉ khả dụng còn trống trong mạng HN-NV 10.20.0.0/23." }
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

/* ===== Dữ liệu mô phỏng của lesson (phần duy nhất thay đổi giữa các lesson) =====
   nodes: các ô hiển thị theo hàng ngang; label là dòng chính, sub là dòng phụ.
   frames: mỗi bước gồm
     cur  - chỉ số ô đang xử lý (-1 nếu không có)
     done - các ô đã qua
     fail - các ô gặp sự cố (tô đỏ)
     ok   - các ô hoàn thành (tô xanh)
     rows - các dòng [tên, giá trị] của bảng trạng thái
     msg  - câu giải thích của bước */
var SIM_TITLES = { nodes: "Sáu nhóm 4 bit, đánh số từ phải sang (nhóm 1 ở ngoài cùng bên phải)", table: "Trạng thái sau bước này" };
var SIM_NODES = [
  { label: "Nhóm 6", sub: "trọng số 8-4-2-1" },
  { label: "Nhóm 5", sub: "trọng số 8-4-2-1" },
  { label: "Nhóm 4", sub: "trọng số 8-4-2-1" },
  { label: "Nhóm 3", sub: "trọng số 8-4-2-1" },
  { label: "Nhóm 2", sub: "trọng số 8-4-2-1" },
  { label: "Nhóm 1", sub: "trọng số 8-4-2-1" }
];
var SIM_DATA = {
  long24: {
    name: "24 bit sang 2CD275",
    frames: [
      { cur: -1, done: [], rows: [["Dãy bit", "001011001101001001110101 (24 bit)"], ["Số nhóm 4 bit", "24 : 4 = 6, không phải thêm 0"], ["Kết quả hệ 16", "chưa có"]], msg: "Dãy bit Minh cần đọc cho chị Hạnh có 24 bit. Chia từ phải sang được đúng 6 nhóm 4 bit." },
      { cur: 5, done: [4], rows: [["Nhóm 1", "0101 = 4 + 1 = 5"], ["Nhóm 2", "0111 = 4 + 2 + 1 = 7"], ["Kết quả hệ 16 (từ phải)", "75"]], msg: "Bắt đầu từ bên phải. Nhóm 1 là 0101 = 5, nhóm 2 là 0111 = 7." },
      { cur: 3, done: [2, 4, 5], rows: [["Nhóm 3", "0010 = 2"], ["Nhóm 4", "1101 = 8 + 4 + 1 = 13, tức D"], ["Kết quả hệ 16 (từ phải)", "D275"]], msg: "Nhóm 3 là 0010 = 2. Nhóm 4 là 1101 = 13, viết bằng chữ số D." },
      { cur: 1, done: [0, 2, 3, 4, 5], rows: [["Nhóm 5", "1100 = 8 + 4 = 12, tức C"], ["Nhóm 6", "0010 = 2"], ["Kết quả hệ 16", "2CD275"]], msg: "Nhóm 5 là 1100 = 12, tức C. Nhóm 6 là 0010 = 2." },
      { cur: -1, done: [], ok: [0, 1, 2, 3, 4, 5], rows: [["Hệ 2", "0010 1100 1101 0010 0111 0101"], ["Hệ 16", "2CD275"], ["Số chữ số", "24 chữ số hệ 2 thành 6 chữ số hệ 16"]], msg: "Mỗi nhóm 4 bit thành đúng một chữ số hệ 16 vì 16 = 2 mũ 4. Minh chỉ cần đọc 6 chữ số: 2CD275." }
    ]
  },
  pad10: {
    name: "10 bit sang 319 (phải thêm 0)",
    frames: [
      { cur: -1, done: [], rows: [["Dãy bit", "1100011001 (10 bit, bằng 793)"], ["Số nhóm 4 bit", "10 bit: 2 nhóm đủ, 1 nhóm còn 2 bit"], ["Nhóm dùng tới", "nhóm 1, 2, 3"]], msg: "Dãy 11 0001 1001 có 10 bit, không chia hết cho 4. Cắt từ phải sang thì nhóm ngoài cùng bên trái chỉ còn 2 bit." },
      { cur: 5, done: [], rows: [["Nhóm 1", "1001 = 8 + 1 = 9"], ["Kết quả hệ 16 (từ phải)", "9"]], msg: "Nhóm 1, ngoài cùng bên phải, là 1001 = 9." },
      { cur: 4, done: [5], rows: [["Nhóm 2", "0001 = 1"], ["Kết quả hệ 16 (từ phải)", "19"]], msg: "Nhóm 2 là 0001 = 1." },
      { cur: 3, done: [4, 5], rows: [["Nhóm 3 ban đầu", "11 (thiếu 2 bit)"], ["Thêm 0 bên trái", "0011 = 2 + 1 = 3"], ["Kết quả hệ 16", "319"]], msg: "Nhóm 3 chỉ có 11. Thêm hai số 0 vào bên trái thành 0011 = 3; giá trị không đổi." },
      { cur: -1, done: [], ok: [3, 4, 5], rows: [["Kết quả", "319 hệ 16"], ["Kiểm tra", "3·256 + 1·16 + 9 = 793"]], msg: "Đổi ngược 319 hệ 16 sang hệ 10 được 793, đúng với giá trị ban đầu." }
    ]
  },
  wrong: {
    name: "Lỗi: nhóm từ trái sang",
    frames: [
      { cur: -1, done: [], rows: [["Dãy bit", "1100011001 (10 bit, bằng 793)"], ["Cách cắt", "từ trái sang (sai)"]], msg: "Vẫn dãy 10 bit đó, nhưng lần này cắt nhóm bắt đầu từ bên trái." },
      { cur: 3, done: [], rows: [["Nhóm đầu bên trái", "1100 = C"], ["Nhóm giữa", "0110 = 6"]], msg: "Cắt từ trái được 1100 rồi 0110. Các bit đã lệch vị trí so với cách cắt từ phải." },
      { cur: 5, done: [3, 4], rows: [["Nhóm cuối bên phải", "01, chỉ 2 bit, đọc thành 1"], ["Kết quả", "C61 hệ 16"]], msg: "Nhóm cuối chỉ còn 01 nhưng lại nằm ở vị trí thấp nhất, nên giá trị bị đọc sai." },
      { cur: -1, done: [], fail: [3, 4, 5], rows: [["C61 hệ 16 ở hệ 10", "12·256 + 6·16 + 1 = 3169"], ["Giá trị đúng", "793, tức 319 hệ 16"], ["Cách sửa", "nhóm từ phải, thêm 0 bên trái nhóm thiếu"]], msg: "Kiểm tra ngược ra 3169, khác 793. Trọng số 8-4-2-1 tính từ bit bên phải nên phải nhóm từ phải sang." }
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

{
const {esc,load,save}=window.QZ;
const {DECKS,fresh,gen,genDetail,s5items,role,colName,sampleVal}=window.GEN;
const $=id=>document.getElementById(id);

let cur=load('is385.cfg2',null);
if(!cur||!cur.C||!cur.C.cols||!DECKS.some(d=>d.id===cur.id))cur=fresh('canho');
const keep=()=>save('is385.cfg2',cur);
const deckNo=id=>DECKS.findIndex(d=>d.id===id)+1;

/* ---------- ô code ---------- */
function fill(el,it){
  el.innerHTML=`<div class="codebox"><div class="codehead"><span><span class="fn">${esc(it.file)}</span><span class="how">${esc(it.how)}</span></span><button data-copy>Sao chép</button></div><pre><code></code></pre></div>`;
  el.querySelector('code').textContent=it.code;
}
function renderCodes(){
  const main=gen(cur),det=genDetail(cur),by=Object.fromEntries([...main,...det].map(x=>[x.key,x]));
  document.querySelectorAll('[data-code]').forEach(el=>{const it=by[el.dataset.code];if(it)fill(el,it);else el.innerHTML=''});
  document.querySelectorAll('.s5visit').forEach(li=>li.classList.toggle('hide',!by.glob));
  const part=list=>list.map(x=>`<h4 style="font-size:15px;margin:22px 0 0">${esc(x.title)}</h4><div data-k="${x.key}"></div>`).join('');
  $('dCode').innerHTML=part(main)+`<details><summary>Phần mở rộng: trang Xem chi tiết (chỉ làm khi đề yêu cầu)</summary><div>${part(det)}</div></details>`;
  $('dCode').querySelectorAll('[data-k]').forEach(el=>fill(el,by[el.dataset.k]));
  // tên file, tên bảng trong lời hướng dẫn
  const names={proj:cur.proj,master:cur.master,page:cur.page,'P.t':cur.P.t,'C.t':cur.C.t,'P.k':cur.P.k,'P.n':cur.P.n,'P.title':cur.P.title,s5label:cur.s5label,'C.label':cur.C.label,'P.label':cur.P.label,
    'C.n':role(cur,'n'),'C.img':role(cur,'img'),'C.info':role(cur,'info'),'C.qty':role(cur,'qty')||'SoLuong'};
  // câu 1: bảng cột để gõ vào lưới và dữ liệu mẫu để gõ vào Show Table Data
  const typ=t=>t.toLowerCase().replace('(max)','(MAX)'),plain=v=>String(v).replace(/^N?'(.*)'$/,'$1');
  const head=a=>`<thead><tr>${a.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead>`;
  $('colTbl').innerHTML=`<div class="tbl scroll" style="margin:12px 0"><table class="stack">${head(['Name','Data Type','Ghi chú'])}<tbody>${cur.C.cols.map(x=>`<tr><td><code>${esc(colName(cur,x))}</code></td><td>${esc(x[0]==='fk'?'int':typ(x[2]))}</td><td>${x[0]==='k'?'khóa chính (dòng Id có sẵn, chỉ đổi tên)':x[0]==='fk'?'khóa ngoại, trùng tên khóa bảng '+esc(cur.P.t):x[0]==='img'?'tên file hình':x[0]==='qty'?'số lượng (câu 5 cộng cột này)':''}</td></tr>`).join('')}</tbody></table></div>`;
  const cc=cur.C.cols;
  $('rowTbl').innerHTML=`<p class="small muted" style="margin:14px 0 6px">Dữ liệu gõ cho đề đang chọn. Bảng ${esc(cur.P.t)}:</p><div class="tbl scroll" style="max-width:420px"><table class="cells-nw">${head([cur.P.k,cur.P.n])}<tbody>${cur.P.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r)}</td></tr>`).join('')}</tbody></table></div><p class="small muted" style="margin:14px 0 6px">Bảng ${esc(cur.C.t)} (gõ sau khi xong bảng ${esc(cur.P.t)}):</p><div class="tbl scroll"><table class="cells-nw">${head(cc.map(x=>colName(cur,x)))}<tbody>${cur.C.rows.map((r,i)=>`<tr>${cc.map(x=>`<td>${esc(plain(sampleVal(cur,x,r,i)))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  document.querySelectorAll('[data-n]:not(.chip)').forEach(el=>{el.textContent=names[el.dataset.n]||''});
  const s5=s5items(cur).map(s=>s.label);
  $('s5goal').textContent='Kết quả cần có: cột phải hiện '+s5.join(' và ')+'. Riêng cái Label hiện trên giao diện đã được 0.5 điểm.';
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-copy]');if(!b)return;
  const code=b.closest('.codebox').querySelector('code');
  try{await navigator.clipboard.writeText(code.textContent);b.textContent='Đã chép'}
  catch(err){const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Đã chọn, nhấn Ctrl+C'}
  setTimeout(()=>b.textContent='Sao chép',2000);
});

/* ---------- đề bài + giao diện mẫu ---------- */
function reqHTML(c){
  const cols=c.C.cols.map(x=>colName(c,x)).join(', ');
  const s5=s5items(c).map(s=>s.k==='visit'?'sử dụng đối tượng Session/Application đếm và hiển thị số lượt truy cập':`hiển thị ${s.label.toLowerCase()}${s.k==='sum'?` (tổng cột ${role(c,'qty')})`:''} có trong CSDL`).join(', ');
  const up=x=>x.charAt(0).toUpperCase()+x.slice(1);
  return `<p class="small muted" style="margin:4px 0 0">${esc(c.src)}</p><ol class="req">
  <li>Tạo CSDL gồm 2 bảng: <b>${esc(c.P.t)}</b>(${esc(c.P.k)}, ${esc(c.P.n)}), <b>${esc(c.C.t)}</b>(${esc(cols)}). Nhập một số bản ghi cho 2 bảng. <em>(1.5 điểm)</em></li>
  <li>Xây dựng lớp kết nối CSDL, đảm bảo đủ các phương thức thao tác lên CSDL. <em>(1.5 điểm)</em></li>
  <li>Thiết kế <b>${esc(c.master)}.master</b> và liên kết CSDL, cột trái hiển thị ${esc(c.P.title)} như hình. <em>(1.5 điểm)</em></li>
  <li>Thiết kế và xử lý trang <b>${esc(c.page)}.aspx</b> hiển thị ${esc(c.C.label)} theo ${esc(c.P.label)} (hình, ${esc(c.C.nameLabel.toLowerCase())}, ${esc(c.C.info.label.toLowerCase())}, nút xem chi tiết). <em>(1.5 điểm)</em></li>
  <li>${esc(up(s5))}. <em>(1.5 điểm)</em></li></ol>`;
}
const fmtInfo=(c,r)=>{const i=c.C.info,v=r[2];if(i.kind==='money')return Number(v).toLocaleString('vi-VN')+' VNĐ';if(i.kind==='date')return String(v).split('-').reverse().join('/');return v+' '+(i.unit||'')};
function mockHTML(c,sel){
  const items=c.C.rows.filter(r=>r[1]===sel);
  const st=s5items(c).map(s=>{let v=1;if(s.k==='count')v=c.C.rows.length;if(s.k==='sum')v=c.C.rows.reduce((a,r)=>a+(+r[3]||0),0);if(s.k==='countP')v=c.P.rows.length;return `<b>${esc(s.label)}:</b> ${v}<br>`}).join('');
  return `<div class="c3"><div class="l"><h4>${esc(c.P.title)}</h4>${c.P.rows.map((r,i)=>`<a data-mc="${i+1}" class="${i+1===sel?'on':''}">${esc(r)}</a>`).join('')}</div>
  <div class="m"><div class="cards">${items.map(r=>`<div class="cd"><div class="ph">hình</div><b>${esc(c.C.nameLabel)}:</b> ${esc(r[0])}<br><b>${esc(c.C.info.label)}:</b> <span class="gia">${esc(fmtInfo(c,r))}</span><br><span class="bt">Xem chi tiết</span></div>`).join('')||'<span>(chưa có '+esc(c.C.label)+')</span>'}</div></div>
  <div class="r">${st}${c.login?'<h4 style="margin-top:8px">Thông tin đăng nhập</h4>Tên đăng nhập [____]<br>Mật khẩu [____]<br>☐ Ghi nhớ mật khẩu<br><span class="bt">Đăng nhập</span>':''}</div></div>`;
}
function bindMock(el,c){let sel=1;const draw=()=>{el.innerHTML=mockHTML(c,sel)};el.onclick=e=>{const a=e.target.closest('[data-mc]');if(a){sel=+a.dataset.mc;draw()}};draw()}

/* ---------- 8 đề ---------- */
function fieldsHTML(c){
  const f=[['proj','Tên project (HOVATEN_MSV)',c.proj],['master','Tên MasterPage',c.master],['page','Tên trang sản phẩm',c.page],
    ['P.t','Bảng cha',c.P.t],['P.k','Khóa bảng cha (= khóa ngoại)',c.P.k],['P.n','Cột tên bảng cha',c.P.n],['P.title','Tiêu đề cột trái',c.P.title],['C.t','Bảng con',c.C.t]];
  c.C.cols.forEach((x,i)=>{if(x[0]!=='fk')f.push(['col.'+i,'Cột bảng con: '+({k:'khóa chính',n:'tên',img:'hình',info:'hiển thị ('+c.C.info.label+')',qty:'số lượng'}[x[0]]||'khác'),x[1]])});
  f.push(['s5label','Nhãn thống kê câu 5',c.s5label]);
  return f.map(([k,l,v])=>`<label>${esc(l)}<input data-f="${k}" value="${esc(v)}" autocomplete="off" spellcheck="false"></label>`).join('');
}
function setField(k,v){
  if(k.startsWith('col.'))cur.C.cols[+k.slice(4)][1]=v;
  else if(k.includes('.')){const [a,b]=k.split('.');cur[a][b]=v}
  else cur[k]=v;
}
function deckRender(){
  $('decks').innerHTML=DECKS.map((d,i)=>`<button class="deck${d.id===cur.id?' on':''}" data-deck="${d.id}"><b>Đề ${i+1}: ${esc(d.name)}</b><small>${esc(d.P.t)} › ${esc(d.C.t)}</small></button>`).join('');
  $('dTitle').textContent='Đề '+deckNo(cur.id)+': '+cur.name;
  $('dReq').innerHTML=reqHTML(cur);
  bindMock($('dMock'),cur);
  $('dShot').src='img/kq/'+cur.id+'.jpg';$('dShot').alt='Ảnh chạy thật của đề '+cur.name;
  $('stepDeck').innerHTML=DECKS.map((d,i)=>`<option value="${d.id}"${d.id===cur.id?' selected':''}>Đề ${i+1}: ${esc(d.name)}</option>`).join('');
  if(document.activeElement!==$('projName'))$('projName').value=cur.proj;
  renderCodes();
}
function pickDeck(id){const proj=cur.proj;cur=fresh(id);cur.proj=proj;keep();$('dFields').innerHTML=fieldsHTML(cur);deckRender()}
$('decks').addEventListener('click',e=>{const b=e.target.closest('[data-deck]');if(b)pickDeck(b.dataset.deck)});
$('stepDeck').addEventListener('change',e=>pickDeck(e.target.value));
$('dFields').addEventListener('input',e=>{const k=e.target.dataset.f;if(!k)return;setField(k,e.target.value.trim());keep();$('dReq').innerHTML=reqHTML(cur);bindMock($('dMock'),cur);if(k==='proj')$('projName').value=cur.proj;renderCodes()});
$('projName').addEventListener('input',e=>{cur.proj=e.target.value.trim().replace(/[^\w]/g,'')||'NguyenVanA_1234';keep();const f=document.querySelector('[data-f="proj"]');if(f)f.value=cur.proj;renderCodes()});
$('dFields').innerHTML=fieldsHTML(cur);
deckRender();

/* ---------- Làm từng bước: điều hướng + đánh dấu ---------- */
const STEPS=['b0','b1','b2','b3','b4','b5','b6'];
let done=load('is385.steps',{});
const smooth=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
$('stepnav').addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();$(a.dataset.go).scrollIntoView({behavior:smooth()})});
function stepsRender(){
  save('is385.steps',done);
  document.querySelectorAll('[data-done]').forEach(b=>{const on=!!done[b.dataset.done];b.classList.toggle('on',on);b.textContent=on?'Đã xong':'Đánh dấu đã xong'});
  document.querySelectorAll('#stepnav [data-go]').forEach(a=>a.classList.toggle('done',!!done[a.dataset.go]));
  dash();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-done]');if(!b)return;if(done[b.dataset.done])delete done[b.dataset.done];else done[b.dataset.done]=1;stepsRender()});
let pending=null;
document.addEventListener('click',e=>{const a=e.target.closest('a[data-step]');if(a)pending=a.dataset.step});

/* ---------- Tổng quan ---------- */
function dash(){
  const S=load('is385.study',{}),known=Object.values(S.res||{}).filter(v=>v===1).length;
  const n=STEPS.filter(s=>done[s]).length,h=load('is385.hist',[]);
  $('dQ').innerHTML=known+'<small>/49</small>';$('sideQ').textContent=known+'/49';
  $('dQBar').style.width=(known/49*100)+'%';
  $('dS').innerHTML=n+'<small>/7</small>';$('sideS').textContent=n+'/7';
  $('dSBar').style.width=(n/7*100)+'%';
  document.querySelectorAll('.qi[data-step]').forEach(q=>q.classList.toggle('done',!!done[q.dataset.step]));
  if(h.length){const sc=r=>r.c/r.n*10,last=h[h.length-1];$('dX').innerHTML=sc(last).toFixed(1)+'<small>/10</small>';$('sideX').textContent=sc(last).toFixed(1)+'/10';$('dXSub').textContent='Lần gần nhất. Cao nhất '+Math.max(...h.map(sc)).toFixed(1)+' sau '+h.length+' lần thi.'}
  else{$('dX').textContent='–';$('sideX').textContent='';$('dXSub').textContent='Chưa thi lần nào'}
}
window.onView=h=>{dash();if(h==='tung-buoc'&&pending){const id=pending;pending=null;requestAnimationFrame(()=>$(id).scrollIntoView())}};
addEventListener('click',dash);addEventListener('keyup',dash);

const PLAN=[['Bước 0: project',5],['Câu 1: CSDL',15],['Câu 2: lớp kết nối',10],['Câu 3: MasterPage',20],['Câu 4: sản phẩm',20],['Câu 5: thống kê',10],['Kiểm tra, nộp',10]];
$('timePlan').innerHTML=PLAN.map(([t,m])=>`<div class="tp"><span>${t}</span><div class="bar"><i style="width:${m/20*100}%"></i></div><span>${m} phút</span></div>`).join('');

/* ---------- Kiểm tra trước khi nộp ---------- */
const CHECKS=['Project đúng tên HOVATEN_MSV, nằm trong thư mục bài làm','Build không lỗi (Ctrl+Shift+B báo 1 succeeded)','F5 chạy lên: cột trái hiện đủ danh mục','Bấm từng danh mục ra đúng sản phẩm, hình hiện được','Giá màu đỏ có VNĐ, có nút Xem chi tiết, 4 sản phẩm một hàng','Label thống kê câu 5 hiện ra số','Hình cắt từ đề bằng Snipping Tool (không tải trên mạng), nằm trong thư mục img của project','Chuỗi kết nối dùng |DataDirectory| để chép sang máy khác vẫn chạy','Đã lưu tất cả (Ctrl+Shift+S) rồi mới nộp theo hướng dẫn của giám thị'];
let ck=load('is385.checks',{});
$('submitChecks').innerHTML=CHECKS.map((t,i)=>`<label class="check"><input type="checkbox" data-ck="${i}"${ck[i]?' checked':''}><span>${t}</span></label>`).join('');
$('submitChecks').addEventListener('change',e=>{const i=e.target.dataset.ck;if(e.target.checked)ck[i]=1;else delete ck[i];save('is385.checks',ck)});

/* ---------- Thi thử 90 phút ---------- */
const RUB=[['Câu 1','Bảng cha đúng cột, có khóa chính',.5],['Câu 1','Bảng con đúng cột, có khóa ngoại',.5],['Câu 1','Nhập dữ liệu 2 bảng (bảng cha đúng như hình đề)',.5],
['Câu 2','Hàm mở kết nối connect()',.5],['Câu 2','Hàm đóng kết nối close_connect()',.5],['Câu 2','Hàm GetData (try/catch/finally, trả về DataTable)',.5],
['Câu 3','MasterPage 3 cột đúng bố cục',.5],['Câu 3','DataList + LinkButton chạy ra đủ danh mục',1],
['Câu 4','Trang hiển thị hình, tên, giá/thông tin, nút xem chi tiết',.5],['Câu 4','Bấm danh mục lọc đúng sản phẩm',1],
['Câu 5','Label thống kê trên giao diện',.5],['Câu 5','Code thống kê chạy ra đúng số',1]];
let PT=Object.assign({id:'thethao',left:5400,end:0,run:false,ck:{}},load('is385.pt',{}));
let ptTick=null;
const mm=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function ptLeft(){return PT.run?(PT.end-Date.now())/1000:PT.left}
function ptShow(){const l=ptLeft();$('pTime').textContent=mm(l);$('pTime').classList.toggle('low',l<600);if(PT.run&&l<=0){PT.run=false;PT.left=0;save('is385.pt',PT);$('pGo').textContent='Hết giờ'}}
function ptRender(){
  save('is385.pt',PT);
  const d=fresh(PT.id);
  $('pPick').innerHTML=DECKS.map((x,i)=>`<option value="${x.id}"${x.id===PT.id?' selected':''}>Đề ${i+1}: ${esc(x.name)}</option>`).join('');
  $('pTitle').textContent='Đề '+deckNo(PT.id)+': '+d.name;
  $('pReq').innerHTML=reqHTML(d);
  bindMock($('pMock'),d);
  $('pRubric').innerHTML=RUB.map((r,i)=>`<label class="check"><input type="checkbox" data-rb="${i}"${PT.ck[i]?' checked':''}><span><b>${r[0]}:</b> ${r[1]}</span><em>${r[2]}</em></label>`).join('');
  $('pScore').textContent=RUB.reduce((a,r,i)=>a+(PT.ck[i]?r[2]:0),0).toFixed(1).replace('.0','');
  $('pGo').textContent=PT.run?'Tạm dừng':(PT.left<5400&&PT.left>0?'Chạy tiếp':'Bắt đầu');
  clearInterval(ptTick);if(PT.run)ptTick=setInterval(ptShow,500);ptShow();
}
$('pDraw').onclick=()=>{let id;do{id=DECKS[Math.floor(Math.random()*DECKS.length)].id}while(id===PT.id);PT={id,left:5400,end:0,run:false,ck:{}};ptRender()};
$('pPick').onchange=e=>{PT={id:e.target.value,left:5400,end:0,run:false,ck:{}};ptRender()};
$('pGo').onclick=()=>{if(PT.run){PT.left=ptLeft();PT.run=false}else if(PT.left>0){PT.end=Date.now()+PT.left*1000;PT.run=true}ptRender()};
$('pReset').onclick=()=>{PT.left=5400;PT.run=false;PT.ck={};ptRender()};
$('pRubric').addEventListener('change',e=>{const i=e.target.dataset.rb;if(i===undefined)return;if(e.target.checked)PT.ck[i]=1;else delete PT.ck[i];ptRender()});
$('pSol').onclick=()=>pickDeck(PT.id);
ptRender();

/* ---------- Mẹo, phím tắt, sửa lỗi ---------- */
const TIPS=[
['tip','Thuộc khuôn, không thuộc từng đề','Mọi đề chỉ khác tên bảng và tên cột. Luyện đề 1 đến khi làm được không cần nhìn, rồi đổi tên cho đề khác.'],
['tip','Làm câu 2 trước, câu 3–5 dùng lại','Có lớp xuly rồi thì chỗ nào cần dữ liệu cũng chỉ còn 1 dòng: kn.GetData("select ...").'],
['tip','Câu 1 không cần gõ code','Tên cột gõ vào lưới, kiểu dữ liệu chọn trong danh sách, dữ liệu gõ thẳng vào Show Table Data (Tab sang ô, Enter xuống dòng). Chỉ sửa tay đúng 1 dòng khóa ngoại.'],
['tip','Chép câu 3 sang câu 4, câu 5','Page_Load của MasterPage chép sang trang sản phẩm, đổi tên bảng và thêm 1 câu if. Dòng GetData chép xuống làm câu 5. Label đã gắn Eval thì Ctrl+C, Ctrl+V ra Label mới rồi sửa Eval.'],
['tip','Để VS gõ hộ','try rồi Tab Tab ra khối try-catch; if Tab Tab ra khối if; gõ vài chữ rồi Tab để VS điền tên. Bấm đúp LinkButton/Button trong Design là có sẵn hàm Click.'],
['tip','Làm theo thứ tự 1, 2, 3, 5, 4','Câu 5 nằm chung file với câu 3, làm liền chỉ 3 phút. Câu 4 lâu nhất để cuối, hết giờ vẫn giữ điểm câu 3 và 5.'],
['tip','Một hình cho tất cả','Cắt 1 hình sản phẩm có sẵn trong đề bằng Snipping Tool (Win+Shift+S), lưu hinh1.png vào thư mục img, mọi sản phẩm dùng chung. Không lên mạng tải hình: bị cho 0 điểm.'],
['info','Đặt trang khởi động một lần','Chuột phải trang sản phẩm › Set As Start Page. Sau mỗi câu nhấn F5 chạy thử để bắt lỗi sớm.'],
['info','Ctrl+F5 nhanh hơn F5','Ctrl+F5 chạy không cần debug. Sửa file .aspx thì chỉ cần tải lại trang trên trình duyệt; sửa file .cs thì Ctrl+Shift+B rồi tải lại trang.'],
['info','Ctrl+. khi bị gạch đỏ','Đặt con trỏ vào chữ bị gạch đỏ (ví dụ DataTable), nhấn Ctrl+. rồi chọn using System.Data; là hết lỗi.'],
['info','Ctrl+K, Ctrl+D cho code gọn','Căn lề lại cả file để dễ nhìn thẻ mở, thẻ đóng, dễ thấy chỗ thiếu dấu.'],
['warn','Design xếp chồng là bình thường','VS 2017 không vẽ được flex nên chế độ Design hiện 3 cột xếp dọc. Chạy F5 mới thấy đúng bố cục.'],
['warn','Không cần đẹp','Giống bố cục mẫu là đủ điểm. Dư thời gian mới thêm CSS (padding, màu giá, phóng hình khi rê chuột).'],
['warn','Đếm truy cập không tăng?','Một phiên trình duyệt chỉ tính 1 lượt. Đóng hẳn trình duyệt hoặc mở cửa sổ ẩn danh rồi vào lại.'],
['bad','Đọc kỹ đề trước khi gõ','Đề đặt tên MasterPage, tên trang riêng (ví dụ DanhSachKhoa.master) thì đặt đúng tên đó. Đề có trang chi tiết thì làm thêm phần mở rộng ở câu 4.'],
['bad','Không dán code AI dài dòng','Thầy chấm theo khuôn 3 hàm của lớp xuly. Code lạ mà không giải thích được thì dễ không có điểm.']
];
$('tips').innerHTML=TIPS.map(([c,t,d])=>`<div class="note ${c}"><b>${esc(t)}</b>${esc(d)}</div>`).join('');
const kb=s=>s.split(' / ').map(c=>c.split(', ').map(x=>x.split('+').map(k=>`<span class="kbd">${esc(k)}</span>`).join('+')).join(', ')).join(' / ');
const KEYS=[['Ctrl+Shift+N','Tạo project mới','Bước 0'],['Ctrl+Alt+L','Mở Solution Explorer','Mọi lúc'],['Ctrl+Shift+A','Thêm file mới (Add New Item)','Câu 1, 3, 4'],['Shift+Alt+C','Thêm class','Câu 2'],
['Ctrl+Alt+X','Mở Toolbox để kéo thả','Câu 3, 4, 5'],['F4','Mở khung Properties','Câu 4, 5'],['Ctrl+Shift+E','Chạy câu lệnh SQL trong New Query','Câu 1 (cách dự phòng)'],['Ctrl+A, Ctrl+V','Chọn hết rồi dán đè','Mọi file code'],['F7 / Shift+F7','Sang file .cs / về file giao diện','Câu 3, 4'],
['Ctrl+Shift+B','Build, kiểm tra lỗi','Sau mỗi câu'],['F5 / Ctrl+F5','Chạy có debug / chạy nhanh','Câu 3–5'],['Shift+F5','Dừng chạy','Trước khi sửa code'],
['Ctrl+.','Sửa nhanh, tự thêm using','Khi bị gạch đỏ'],['Ctrl+K, Ctrl+D','Căn lề cả file','Mọi file'],['Ctrl+Space','Gợi ý code','Khi gõ code'],['Ctrl+Shift+S','Lưu tất cả','Trước khi nộp'],['Win+Shift+S','Chụp một vùng màn hình','Lấy hình ở bước 0']];
$('keyRows').innerHTML=KEYS.map(([k,a,w])=>`<tr><td>${kb(k)}</td><td>${esc(a)}</td><td>${esc(w)}</td></tr>`).join('');
const ERR=[
['Tạo project xong thấy code là VB, hoặc không có Web Forms','Chọn nhầm ngôn ngữ hoặc nhầm mẫu','Làm lại project: Visual C# › ASP.NET Web Application (.NET Framework) › Empty + tích Web Forms.'],
['Chạy lên báo lỗi mở database (Cannot open / attach)','Chuỗi kết nối trỏ đường dẫn của máy khác, hoặc sai tên file .mdf','Dùng |DataDirectory|\\Database1.mdf, kiểm tra tên file trong App_Data.'],
['The type or namespace name \'xuly\' could not be found','namespace của xuly.cs khác tên project, hoặc chưa Build','Sửa dòng namespace cho giống các file khác trong project rồi Ctrl+Shift+B.'],
['Parser Error: Could not load type \'…Site1\'','Inherits ở dòng đầu file .Master/.aspx khác tên project hoặc tên file, hoặc chưa Build','Sửa Inherits thành TênProject.TênFile cho khớp, Ctrl+Shift+B rồi chạy lại.'],
['\'DataList1_SelectedIndexChanged\' không có định nghĩa','Lỡ bấm đúp vào DataList nên sinh thuộc tính sự kiện','Xóa OnSelectedIndexChanged="..." trong thẻ asp:DataList.'],
['The name \'DataTable\' does not exist','Thiếu thư viện','Thêm using System.Data; ở đầu file (hoặc Ctrl+. để VS tự thêm).'],
['Hình không hiện (ô trống)','Sai tên file hoặc đuôi (.png/.jpg), thiếu thư mục img, thiếu "~/img/"','Mở thư mục img xem đúng tên; dữ liệu cột hình phải khớp từng chữ, kể cả đuôi file.'],
['Bấm danh mục mà trang sản phẩm trống','Thiếu CommandArgument, khóa Context.Items khác nhau giữa 2 trang, sai tên trang trong Server.Transfer','So khóa "ma" ở MasterPage và trang sản phẩm; tên trang .aspx đúng chính tả.'],
['Sản phẩm xếp 1 cột dọc','Thiếu RepeatColumns hoặc RepeatDirection','Thêm RepeatColumns="4" RepeatDirection="Horizontal" vào thẻ DataList.'],
['Chữ tiếng Việt thành dấu ?','Cột dùng VARCHAR hoặc INSERT thiếu chữ N','Dùng NVARCHAR và viết N\'Áo thể thao\'.'],
['Bảng không xuất hiện sau khi dán T-SQL','Chưa bấm Update › Update Database','Bấm Update, đợi báo Update completed, rồi Refresh Server Explorer.'],
['Khung thiết kế bảng báo "incompatible SQL Server version"','Máy cài SQL Server LocalDB mới hơn bản đi kèm VS 2017','Tạo bảng bằng New Query: dán code CREATE TABLE rồi Execute.'],
['Server tag is not well formed','Dùng nháy kép bên ngoài <%# Eval("...") %>','Bên ngoài dùng nháy đơn: Text=\'<%# Eval("TenDM") %>\'.'],
['NullReferenceException ở Application["SoLuotTruyCap"]','Chưa khởi tạo biến trong Application_Start','Thêm Application["SoLuotTruyCap"] = 0; trong Application_Start (Global.asax.cs).'],
['Giá hiện 500000.0000','Cột MONEY chưa định dạng','Dùng Eval("DonGia", "{0:0,0}") rồi thêm chữ VNĐ.']
];
$('errRows').innerHTML=ERR.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('');

stepsRender();
}

// Thanh các bước sáng lên theo bước đang đọc; nút lên đầu trang
(function(){
  const links=[...document.querySelectorAll('#stepnav [data-go]')];
  let last='';
  // ruy băng đánh dấu bước đang đọc dở; lưu lại để lần sau mở trang vẫn còn
  const go=document.querySelector('.hero .w');
  const mark=id=>{
    try{localStorage.setItem('is385.last',id)}catch(e){}
    document.querySelectorAll('.step.last').forEach(s=>s.classList.remove('last'));
    document.getElementById(id)?.classList.add('last');
    document.querySelectorAll('.qi[data-step]').forEach(q=>q.classList.toggle('cur',q.dataset.step===id));
    const a=links.find(l=>l.dataset.go===id);
    if(go&&a){go.dataset.step=id;const ct=document.getElementById('contTitle');if(ct)ct.textContent=a.textContent.trim()}
  };
  try{const s=localStorage.getItem('is385.last');if(s&&document.getElementById(s))mark(s)}catch(e){}
  const spy=()=>{
    if(!document.getElementById('v-tung-buoc')?.offsetParent)return;
    let id=links[0]?.dataset.go;
    for(const a of links){const el=document.getElementById(a.dataset.go);if(el&&el.getBoundingClientRect().top<=innerHeight*.4)id=a.dataset.go}
    if(id===last)return;last=id;
    if(id!=='b0')mark(id);
    links.forEach(a=>{const on=a.dataset.go===id;a.classList.toggle('cur',on);if(on){a.setAttribute('aria-current','step');a.scrollIntoView({block:'nearest',inline:'nearest'})}else a.removeAttribute('aria-current')});
  };
  addEventListener('scroll',spy,{passive:true});addEventListener('hashchange',()=>{last='';setTimeout(spy,50)});spy();
  const b=document.createElement('button');b.id='toTop';b.type='button';b.setAttribute('aria-label','Lên đầu trang');
  b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  b.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  document.body.appendChild(b);
  addEventListener('scroll',()=>b.classList.toggle('show',scrollY>900),{passive:true});
})();

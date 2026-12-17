{
// [chủ đề, câu hỏi, [A,B,C,D], đáp án (0-3), giải thích]. `...` = code
const Q=[
["C# & .NET","Giả sử ta có lớp SinhVien, cú pháp tạo đối tượng sinh viên (sv) nào sau đây là đúng?",["`SinhVien() sv = new SinhVien;`","`SinhVien sv = new SinhVien();`","`SinhVien() new sv = SinhVien;`","`SinhVien new sv = SinhVien();`"],1,"Cú pháp: `TenLop bien = new TenLop();`"],
["Control","Tệp Web User control có đuôi gì?",[".asmx",".ascx",".aspx",".uct"],1,"User Control là .ascx (.aspx là trang, .asmx là Web Service)."],
["Tổng quan","Thành phần nào chứa giao diện người dùng (UI) của ứng dụng Web ASP.NET?",["Database","Program logic","Configuration","Content"],3,"Content (trang .aspx, HTML, CSS, hình) chứa giao diện."],
["State","ViewState trong ASP.NET có chức năng gì?",["Lưu trữ trạng thái của các điều khiển trên trang Web giữa các yêu cầu (requests)","Kết nối đến cơ sở dữ liệu SQL Server","Tạo bộ nhớ đệm cho toàn bộ trang Web","Lưu trữ thông tin trên trình duyệt của người dùng"],0,"ViewState giữ trạng thái control giữa các lần postback."],
["Tổng quan","Thế nào là ứng dụng thương mại điện tử?",["Là loại hình mua bán hàng hóa thông thường","Là một ứng dụng Web hỗ trợ các hoạt động thương mại điện tử như giới thiệu sản phẩm, mua bán, thanh toán và quản lý đơn hàng qua Internet","Là giao dịch tiền tệ","Là loại hình trao đổi thư điện tử"],1,"Ứng dụng Web hỗ trợ giới thiệu, mua bán, thanh toán, quản lý đơn hàng qua Internet."],
["C# & .NET","Phát biểu nào sau đây là sai?",["Một lớp con chỉ có thể kế thừa từ 1 lớp cha","Một lớp con có thể kế thừa từ nhiều Interface","Một lớp con có thể kế thừa từ nhiều lớp cha","Interface có thể kế thừa từ nhiều Interface"],2,"C# chỉ cho kế thừa 1 lớp cha (được nhiều Interface)."],
["Tổng quan","Đâu là một trong những tính năng nổi bật của Visual Studio Code?",["Hỗ trợ nhiều ngôn ngữ lập trình","Chỉ chạy được trên Windows","Không thể tích hợp Git","Không hỗ trợ gỡ lỗi (Debugging)"],0,"VS Code đa ngôn ngữ, đa nền tảng, có Git và Debug."],
["Control","Ứng dụng web không sử dụng các control nào?",["Validation controls","Windows controls","User controls","Data controls"],1,"Windows controls dành cho Windows Forms."],
["Tổng quan","ASP.NET là gì?",["Ngôn ngữ lập trình","Kỹ thuật lập trình phía server","Kỹ thuật lập trình phía client","Ngôn ngữ lập trình cơ sở dữ liệu tương tự như SQL"],1,"ASP.NET là công nghệ lập trình web phía server."],
["Control","Thuộc tính nào cho phép một điều khiển HTML được xử lý tại máy chủ trong ASP.NET?",["`runat=\"server\"`","`runat=\"client\"`","`server=\"true\"`","`enable=\"server\"`"],0,"`runat=\"server\"` biến thẻ HTML thành server control."],
["Validation","Control kiểm lỗi nào được sử dụng để yêu cầu người dùng không được bỏ trống dữ liệu?",["RequiredFieldValidator","RangeValidator","CompareValidator","CustomValidator"],0,"RequiredFieldValidator: bắt buộc nhập."],
["Validation","Sau khi thực hiện kiểm tra dữ liệu, thuộc tính nào của Page cho biết tất cả các điều khiển kiểm lỗi được kiểm tra có hợp lệ hay không?",["Page.IsPostBack","Page.IsEnabled","Page.IsValid","Page.IsChecked"],2,"Page.IsValid = true khi mọi validator hợp lệ."],
["C# & .NET","Các đối tượng ngoại lệ được bắt nguồn từ class?",["Try","Catch","Exception","Event"],2,"Mọi ngoại lệ kế thừa từ System.Exception."],
["Tổng quan","Mô hình Client/Server hoạt động theo nguyên tắc nào?",["Máy chủ gửi yêu cầu đến máy khách và chờ phản hồi","Máy khách gửi yêu cầu đến máy chủ và nhận phản hồi từ máy chủ","Cả hai máy khách và máy chủ đều gửi yêu cầu đồng thời","Không có sự phân biệt giữa máy khách và máy chủ"],1,"Client gửi yêu cầu, server xử lý và trả phản hồi."],
["ADO.NET","Thuộc tính nào của GridView được sử dụng để chỉ định nguồn dữ liệu trực tiếp bằng mã C#?",["DataSource","DataField","DataTextField","DataValueField"],0,"Gán `DataSource` rồi gọi `DataBind()`."],
["Validation","Thuộc tính nào của điều khiển CompareValidator được sử dụng để xác định phép toán so sánh?",["ControlToCompare","Operator","ValueToCompare","Type"],1,"Operator: Equal, NotEqual, GreaterThan, LessThan…"],
["ADO.NET","Trong tập tin Web.config, phần tử nào được sử dụng để khai báo chuỗi kết nối cơ sở dữ liệu?",["appSettings","authentication","connectionStrings","authorization"],2,"Chuỗi kết nối khai báo trong `<connectionStrings>`."],
["MasterPage","Thuộc tính nào trong chỉ hướng @Page được sử dụng để xác định đường dẫn đến Master Page mà trang Web Forms sử dụng?",["CodeBehind","Inherits","AutoEventWireup","MasterPageFile"],3,"MasterPageFile chỉ định Master Page cho trang."],
["MasterPage","Master Page trong ASP.NET Web Forms được sử dụng với mục đích gì?",["Quản lý kết nối cơ sở dữ liệu","Lưu trữ dữ liệu của người dùng","Kiểm tra tính hợp lệ của dữ liệu","Tạo bố cục và giao diện dùng chung cho nhiều trang Web"],3,"Master Page tạo bố cục dùng chung cho nhiều trang."],
["Tổng quan","Trong cơ chế xử lý trang ASP.NET, mục đích chính của cơ chế Output Cache là gì?",["Thay thế hoàn toàn trình biên dịch (Compiler) cho mọi trang web","Lưu trữ cấu hình trong tệp Web.config","Tăng tốc độ thực hiện","Chuyển đổi mã Razor thành mã PHP"],2,"Output Cache lưu kết quả trang để trả về nhanh hơn."],
["C# & .NET",".NET Framework có các thành phần nào sau đây?",["Common Language Runtime",".NET Framework Base Classes","Giao diện người dùng","Tất cả đều đúng"],3,"Gồm CLR, thư viện lớp cơ sở và giao diện người dùng."],
["ADO.NET","Thành phần nào không phải là thuộc tính của đối tượng Data Adapter?",["SQLCommand","DeleteCommand","UpdateCommand","InsertCommand"],0,"DataAdapter có Select/Insert/Update/DeleteCommand, không có SQLCommand."],
["C# & .NET","Trong C#, đâu là kiểu dữ liệu tham chiếu?",["int","bool","double","string"],3,"string là kiểu tham chiếu; int, bool, double là kiểu giá trị."],
["CSS/HTML","Phương thức viết chương trình của JavaScript như thế nào?",["Viết riêng một trang","Viết chung với HTML","Cả hai dạng","Không có dạng nào"],2,"Viết trong file .js riêng hoặc nhúng trong HTML."],
["C# & .NET","Trong cấu trúc try - catch - finally của C#, đặc điểm nào sau đây đúng về khối finally?",["Bắt buộc phải có ít nhất một khối catch đi kèm mới được sử dụng finally","Là thành phần tùy chọn, thường được thực thi khi rời khối try và dùng để giải phóng tài nguyên","Chỉ thực thi khi có ngoại lệ xảy ra trong khối try","Có thể đặt xen kẽ giữa hai khối catch của cùng một khối try"],1,"finally tùy chọn, luôn chạy khi rời try, dùng giải phóng tài nguyên (như đóng kết nối ở câu 2)."],
["C# & .NET","Namespace nào cung cấp các lớp để tạo ứng dụng Web trong .NET Framework?",["System.Windows.Forms","System.Web","System.Security","System.Net"],1,"System.Web chứa các lớp cho ứng dụng Web."],
["ADO.NET","Để lấy một giá trị đơn, ta dùng phương thức nào của đối tượng Command?",["ExecuteReader()","ExecuteScalar()","ExecuteXmlReader()","ExecuteNonQuery()"],1,"ExecuteScalar() trả về một giá trị đơn."],
["CSS/HTML","Cách nào dưới đây là đúng để liên kết một tệp CSS bên ngoài vào HTML?",["`<link rel=\"stylesheet\" href=\"style.css\">`","`<style src=\"style.css\">`","`<css file=\"style.css\">`","`<stylesheet>style.css</stylesheet>`"],0,"Dùng thẻ `<link rel=\"stylesheet\" href=\"...\">`."],
["C# & .NET",".NET Framework cung cấp một môi trường runtime được gọi là gì?",["RMT","CLR","RCT","RC"],1,"CLR – Common Language Runtime."],
["Tổng quan","Đối tượng Page trong ASP.NET là gì?",["Một lớp của hệ điều hành Windows","Một phần của .NET Framework để kết nối cơ sở dữ liệu","Một đối tượng đại diện cho một trang Web Form trong ASP.NET","Một công cụ thiết kế đồ họa"],2,"Page đại diện cho một trang Web Form."],
["ADO.NET","Đối tượng nào trong ADO.NET dùng để mở kết nối đến cơ sở dữ liệu SQL Server?",["SqlCommand","SqlConnection","DataSet","SqlDataAdapter"],1,"SqlConnection mở kết nối (hàm `connect()` ở câu 2)."],
["State","Thuộc tính nào dùng để xác định trang có phải được tải lần đầu hay không?",["IsValid","IsPostBack","IsLoad","IsFirstLoad"],1,"IsPostBack = false khi trang tải lần đầu."],
["Control","Sự kiện nào của TextBox xảy ra khi nội dung bị thay đổi?",["Click","Load","TextChanged","Submit"],2,"TextChanged xảy ra khi nội dung thay đổi."],
["State","Thành phần nào trong ASP.NET dùng để lưu dữ liệu dùng chung cho tất cả người dùng của ứng dụng?",["Application","Cookie","Session","ViewState"],0,"Application dùng chung mọi người; Session riêng từng người."],
["C# & .NET","CLR trong .NET Framework là viết tắt của gì?",["Common Language Runtime","Common Library Runtime","Core Language Runtime","Common Logic Runtime"],0,"Common Language Runtime."],
["C# & .NET","Mã nguồn C# sau khi biên dịch sẽ được chuyển thành dạng nào trước khi JIT biên dịch thành mã máy?",["Assembly Language","IL (Intermediate Language)","HTML","SQL"],1,"C# → IL (MSIL), JIT dịch IL sang mã máy."],
["C# & .NET","Kiểu dữ liệu nào sau đây không có trong C#?",["int","float","char","text"],3,"C# không có kiểu text."],
["C# & .NET","Khai báo nào sau đây tạo một mảng số nguyên gồm 5 phần tử trong C#?",["`int[] a = new int[5];`","`int a = new int(5);`","`array<int> a = new array[5];`","`int a[5];`"],0,"`int[] a = new int[5];`"],
["ADO.NET","ADO.NET là công nghệ dùng để làm gì?",["Thiết kế giao diện","Kết nối và xử lý cơ sở dữ liệu","Vẽ đồ họa","Tạo game"],1,"ADO.NET: kết nối và xử lý cơ sở dữ liệu."],
["ADO.NET","Phương thức nào của SqlCommand thường được sử dụng để thực thi các câu lệnh INSERT, UPDATE, DELETE?",["ExecuteReader()","ExecuteScalar()","ExecuteNonQuery()","Fill()"],2,"ExecuteNonQuery() cho INSERT, UPDATE, DELETE."],
["Control","Control dùng để hiển thị và cập nhật dữ liệu kiểu ngày tên là gì?",["DateTimePicker","Calendar","DateTime","Tất cả đều đúng"],0,"Theo ngân hàng câu hỏi gốc là DateTimePicker (bên Web Forms control tương ứng là Calendar)."],
["Control","Điều khiển nào trong Web Form dùng để tạo danh sách thả xuống?",["asp:ListBox","asp:CheckBox","asp:DropDownList","asp:TextBox"],2,"asp:DropDownList tạo danh sách thả xuống."],
["Validation","Thành phần nào giúp kiểm tra giá trị hợp lệ của người dùng nhập vào TextBox?",["ValidationMode","CheckInput","EnableValidation","RequiredFieldValidator"],3,"RequiredFieldValidator kiểm tra dữ liệu nhập vào TextBox."],
["Control","Điều khiển nào dùng để nhập dữ liệu từ người dùng?",["asp:Label","asp:TextBox","asp:Image","asp:Panel"],1,"asp:TextBox dùng để nhập dữ liệu."],
["Tổng quan","Chỉ hướng @Page trong ASP.NET có tác dụng gì?",["Chỉ định các thuộc tính và thông tin biên dịch cho một trang Web Forms","Định nghĩa không gian tên cho trang Web","Chỉ thị cho trình duyệt cách hiển thị trang Web","Kết nối đến cơ sở dữ liệu"],0,"@Page khai báo thuộc tính và thông tin biên dịch của trang."],
["Tổng quan","Trong tập tin Web.config, phần tử nào được sử dụng để chỉ định quyền truy cập của người dùng?",["authentication","authorization","security","users"],1,"`<authorization>` cấp quyền; `<authentication>` xác thực."],
["CSS/HTML","Dòng nào tuân theo đúng cú pháp của CSS?",["`body {color: black}`","`{body;color:black}`","`body:color=black`","`{body:color=black(body}`"],0,"Cú pháp CSS: `selector {thuộc tính: giá trị}`."],
["Tổng quan","Ngôn ngữ lập trình nào phổ biến nhất trong ASP.NET?",["Python","Java","C# và VB.NET","PHP"],2,"ASP.NET phổ biến nhất với C# và VB.NET."],
["Control","Điều khiển nào dùng để hiển thị dữ liệu dạng bảng trong Web Forms?",["TextBox","CheckBoxList","GridView","DropDownList"],2,"GridView hiển thị dữ liệu dạng bảng."]
];
const TOPICS=["Tất cả","Control","Validation","MasterPage","ADO.NET","State","CSS/HTML","C# & .NET","Tổng quan"];
const L="ABCD";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const $=id=>document.getElementById(id);
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
window.QZ={esc,load,save};

/* ---------------- HỌC TẬP ---------------- */
const S=Object.assign({mode:'pick',topic:'Tất cả',filter:'all',pos:0,res:{},mark:{},pick:{}},load('is385.study',{}));
S.pick=S.pick||{};
let list=[];
const FILTERS=[['all','Tất cả'],['todo','Chưa thuộc'],['wrong','Câu sai'],['mark','Đã đánh dấu']];
function buildList(){
  list=Q.map((q,i)=>i).filter(i=>(S.topic==='Tất cả'||Q[i][0]===S.topic)&&(S.filter==='all'||(S.filter==='todo'&&S.res[i]!==1)||(S.filter==='wrong'&&S.res[i]===0)||(S.filter==='mark'&&S.mark[i])));
  if(S.pos>=list.length)S.pos=0;
}
function sRender(){
  save('is385.study',S);
  const known=Object.values(S.res).filter(v=>v===1).length;
  $('sProg').textContent=known+'/49';
  $('sBar').style.width=(known/49*100)+'%';
  document.querySelectorAll('[data-smode]').forEach(b=>b.classList.toggle('on',b.dataset.smode===S.mode));
  $('sTopics').innerHTML=TOPICS.map(t=>`<button class="chip${t===S.topic?' on':''}" data-topic="${esc(t)}">${esc(t)} <span class="muted">${t==='Tất cả'?49:Q.filter(q=>q[0]===t).length}</span></button>`).join('');
  $('sFilters').innerHTML=FILTERS.map(([k,t])=>`<button class="chip${k===S.filter?' on':''}" data-filter="${k}">${t}</button>`).join('');
  if(!list.length){$('sCard').innerHTML='<div class="qcard"><p class="qtext">Không có câu nào trong mục này.</p><p class="muted">Chọn mục lọc hoặc chủ đề khác.</p></div>';$('sGrid').innerHTML='';return}
  const i=list[S.pos],q=Q[i],picked=S.pick[i],show=S.mode==='show'||picked!==undefined;
  const opts=q[2].map((o,k)=>{
    let c='';
    if(show){if(k===q[3])c=' ok';else if(k===picked)c=' bad'}
    return `<button class="opt${c}" data-k="${k}"${S.mode==='show'||picked!==undefined?' disabled':''}><b>${L[k]}</b><span>${fmt(o)}</span></button>`}).join('');
  let ex='';
  if(show){
    const bad=S.mode==='pick'&&picked!==q[3];
    ex=`<div class="ex${bad?' bad':''}">${S.mode==='pick'?(bad?'<b>Sai.</b> ':'<b>Đúng!</b> '):''}Đáp án <b>${L[q[3]]}</b>. ${fmt(q[4])}</div>`;
  }
  const showBtns=S.mode==='show'?`<div class="row" style="margin-top:12px"><button data-know="1"${S.res[i]===1?' class="pri"':''}>Đã thuộc</button><button data-know="0">Chưa thuộc</button></div>`:(picked!==undefined?`<div class="row" style="margin-top:12px"><button data-retry>Làm lại câu này</button></div>`:'');
  $('sCard').innerHTML=`<div class="qcard"><div class="qmeta"><span>Câu ${i+1} · ${esc(q[0])}</span><span>${S.pos+1}/${list.length} trong mục đang lọc</span></div>
  <p class="qtext">${fmt(q[1])}</p><div class="opts">${opts}</div>${ex}${showBtns}
  <div class="qnav"><button data-nav="-1">← Câu trước</button><button data-mark>${S.mark[i]?'★ Bỏ đánh dấu':'☆ Đánh dấu'}</button><button class="pri" data-nav="1">Câu sau →</button></div></div>`;
  $('sGrid').innerHTML=list.map((j,p)=>`<button class="${S.res[j]===1?'g1':S.res[j]===0?'g0':''}${p===S.pos?' cur':''}${S.mark[j]?' mk':''}" data-go="${p}" aria-label="Câu ${j+1}">${j+1}</button>`).join('');
}
function sPick(k){
  const i=list[S.pos];if(S.mode!=='pick'||S.pick[i]!==undefined)return;
  S.pick[i]=k;S.res[i]=k===Q[i][3]?1:0;sRender();
}
function sMove(d){if(!list.length)return;S.pos=(S.pos+d+list.length)%list.length;sRender()}
$('v-hoc').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.smode){S.mode=b.dataset.smode;sRender()}
  else if(b.dataset.topic){S.topic=b.dataset.topic;S.pos=0;buildList();sRender()}
  else if(b.dataset.filter){S.filter=b.dataset.filter;S.pos=0;buildList();sRender()}
  else if(b.dataset.k!==undefined)sPick(+b.dataset.k);
  else if(b.dataset.nav)sMove(+b.dataset.nav);
  else if(b.dataset.go!==undefined){S.pos=+b.dataset.go;sRender()}
  else if(b.hasAttribute('data-mark')){const i=list[S.pos];if(S.mark[i])delete S.mark[i];else S.mark[i]=1;sRender()}
  else if(b.dataset.know!==undefined){S.res[list[S.pos]]=+b.dataset.know;sRender()}
  else if(b.hasAttribute('data-retry')){delete S.pick[list[S.pos]];sRender()}
});

/* ---------------- THI THỬ ---------------- */
let X=load('is385.exam',null),cfg=load('is385.examcfg',{n:20,mode:'end'}),tick=null;
const hist=()=>load('is385.hist',[]);
const mm=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function setupRender(){
  $('xN').innerHTML=[20,30,49].map(n=>`<button class="chip${cfg.n===n?' on':''}" data-n="${n}">${n} câu</button>`).join('');
  $('xMode').innerHTML=[['instant','Hiện đáp án ngay khi chọn'],['end','Nộp bài mới hiện đáp án']].map(([k,t])=>`<button class="chip${cfg.mode===k?' on':''}" data-mode="${k}">${t}</button>`).join('');
  $('xInfo').textContent=`Thời gian: ${mm(cfg.n*45)} phút · ${cfg.n} câu ngẫu nhiên trong 49 câu.`;
  $('xResume').classList.toggle('hide',!(X&&!X.done));
  const h=hist();
  $('xHist').innerHTML=h.length?`<div class="scroll"><table class="stack"><thead><tr><th>Lúc</th><th>Số câu</th><th>Đúng</th><th>Điểm /10</th><th>Thời gian</th><th>Chế độ</th></tr></thead><tbody>${h.slice().reverse().map(r=>`<tr><td>${esc(r.d)}</td><td>${r.n}${r.retry?' (làm lại câu sai)':''}</td><td>${r.c}</td><td><b>${(r.c/r.n*10).toFixed(1)}</b></td><td>${mm(r.t)}</td><td>${r.mode==='instant'?'Hiện ngay':'Nộp mới hiện'}</td></tr>`).join('')}</tbody></table></div><p><button id="xClear">Xóa lịch sử</button></p>`:'<p class="muted">Chưa có lần thi nào.</p>';
}
function newExam(ids,retry){
  ids=shuffle(ids);
  X={mode:cfg.mode,retry:!!retry,qs:ids.map(id=>{let o=shuffle([0,1,2,3]);const all=[0,1,2,3].find(k=>/^Tất cả/.test(Q[id][2][k]));if(all!==undefined){o=o.filter(k=>k!==all);o.push(all)}return{id,o}}),ans:{},pos:0,dur:ids.length*45,start:Date.now(),done:false};
  save('is385.exam',X);showRun();
}
function showRun(){
  $('xSetup').classList.add('hide');$('xRes').classList.add('hide');$('xRun').classList.remove('hide');
  clearInterval(tick);tick=setInterval(timeTick,500);timeTick();runRender();
}
function left(){return X.dur-(Date.now()-X.start)/1000}
function timeTick(){
  if(!X||X.done){clearInterval(tick);return}
  const l=left();$('xTime').textContent=mm(l);$('xTime').classList.toggle('low',l<60);
  if(l<=0)submit();
}
function runRender(){
  save('is385.exam',X);
  const n=X.qs.length,done=Object.keys(X.ans).length;
  $('xDone').textContent=done+'/'+n;
  const it=X.qs[X.pos],q=Q[it.id],a=X.ans[X.pos],inst=X.mode==='instant'&&a!==undefined;
  const opts=it.o.map((k,p)=>{
    let c='';
    if(inst){if(k===q[3])c=' ok';else if(k===a)c=' bad'}else if(k===a)c=' sel';
    return `<button class="opt${c}" data-a="${k}"${inst?' disabled':''}><b>${L[p]}</b><span>${fmt(q[2][k])}</span></button>`}).join('');
  const ex=inst?`<div class="ex${a!==q[3]?' bad':''}"><b>${a===q[3]?'Đúng!':'Sai.'}</b> Đáp án <b>${L[it.o.indexOf(q[3])]}</b>. ${fmt(q[4])}</div>`:'';
  $('xCard').innerHTML=`<div class="qcard"><div class="qmeta"><span>Câu ${X.pos+1}/${n}</span><span>${esc(q[0])}</span></div><p class="qtext">${fmt(q[1])}</p><div class="opts">${opts}</div>${ex}
  <div class="qnav"><button data-xnav="-1">← Câu trước</button><button class="pri" data-xnav="1">Câu sau →</button></div></div>`;
  $('xGrid').innerHTML=X.qs.map((t,p)=>{const v=X.ans[p];let c='';if(v!==undefined)c=X.mode==='instant'?(v===Q[t.id][3]?'g1':'g0'):'ga';return `<button class="${c}${p===X.pos?' cur':''}" data-xgo="${p}" aria-label="Câu ${p+1}">${p+1}</button>`}).join('');
}
function submit(){
  if(!X||X.done)return;
  clearInterval(tick);
  X.done=true;X.used=Math.min(X.dur,(Date.now()-X.start)/1000);
  const c=X.qs.filter((t,p)=>X.ans[p]===Q[t.id][3]).length;
  const d=new Date(),h=hist();
  h.push({d:d.toLocaleDateString('vi-VN')+' '+d.toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'}),n:X.qs.length,c,t:X.used,mode:X.mode,retry:X.retry});
  save('is385.hist',h.slice(-50));save('is385.exam',X);
  resRender('all');
}
function resRender(f){
  $('xRun').classList.add('hide');$('xSetup').classList.add('hide');$('xRes').classList.remove('hide');
  const n=X.qs.length,ok=(t,p)=>X.ans[p]===Q[t.id][3];
  const c=X.qs.filter(ok).length,wrong=X.qs.filter((t,p)=>!ok(t,p)).length;
  const items=X.qs.map((t,p)=>({t,p})).filter(({t,p})=>f==='all'||!ok(t,p));
  $('xRes').innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between;align-items:flex-end">
    <div><div class="big">${(c/n*10).toFixed(1)}</div><div class="muted">điểm /10 · đúng ${c}/${n} câu · làm trong ${mm(X.used)}</div></div>
    <div class="row"><button data-r="retry" class="pri"${wrong?'':' disabled'}>Làm lại ${wrong} câu sai</button><button data-r="new">Thi đề mới</button></div></div>
    <div class="row" style="margin-top:14px"><span class="lbl">Xem lại</span><button class="chip${f==='all'?' on':''}" data-r="all">Tất cả</button><button class="chip${f==='wrong'?' on':''}" data-r="wrong">Chỉ câu sai (${wrong})</button></div></div>
    ${items.map(({t,p})=>{const q=Q[t.id],a=X.ans[p];return `<div class="qcard"><div class="qmeta"><span>Câu ${p+1} · ${esc(q[0])}</span><span>${a===q[3]?'✓ Đúng':a===undefined?'Bỏ trống':'✗ Sai'}</span></div><p class="qtext" style="font-size:18px">${fmt(q[1])}</p><div class="opts">${t.o.map((k,i)=>`<div class="opt${k===q[3]?' ok':k===a?' bad':''}"><b>${L[i]}</b><span>${fmt(q[2][k])}</span></div>`).join('')}</div><div class="ex${a===q[3]?'':' bad'}">${fmt(q[4])}</div></div>`}).join('')||'<p class="muted">Không có câu sai. Giỏi lắm!</p>'}`;
}
$('v-thi').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.n){cfg.n=+b.dataset.n;save('is385.examcfg',cfg);setupRender()}
  else if(b.dataset.mode){cfg.mode=b.dataset.mode;save('is385.examcfg',cfg);setupRender()}
  else if(b.id==='xStart')newExam(shuffle(Q.map((q,i)=>i)).slice(0,cfg.n));
  else if(b.id==='xResume')showRun();
  else if(b.id==='xSubmit'){
    const un=X.qs.length-Object.keys(X.ans).length;
    if(un&&b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent=`Còn ${un} câu trống, bấm lần nữa để nộp`;setTimeout(()=>{b.dataset.sure='';b.textContent='Nộp bài'},4000);return}
    b.dataset.sure='';b.textContent='Nộp bài';submit();
  }
  else if(b.id==='xClear'){save('is385.hist',[]);setupRender()}
  else if(b.dataset.a!==undefined){const p=X.pos;if(X.mode==='instant'&&X.ans[p]!==undefined)return;X.ans[p]=+b.dataset.a;runRender()}
  else if(b.dataset.xnav){X.pos=(X.pos+ +b.dataset.xnav+X.qs.length)%X.qs.length;runRender()}
  else if(b.dataset.xgo!==undefined){X.pos=+b.dataset.xgo;runRender()}
  else if(b.dataset.r==='retry'){const ids=X.qs.filter((t,p)=>X.ans[p]!==Q[t.id][3]).map(t=>t.id);cfg.mode=X.mode;newExam(ids,true)}
  else if(b.dataset.r==='new'){X=null;save('is385.exam',null);$('xRes').classList.add('hide');$('xSetup').classList.remove('hide');setupRender()}
  else if(b.dataset.r==='all'||b.dataset.r==='wrong')resRender(b.dataset.r);
});

addEventListener('keydown',e=>{
  if(e.target.closest('input,select,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;
  const h=location.hash.slice(1)||'tong-quan',k=e.key.toUpperCase();
  const idx='ABCD'.indexOf(k)>=0?'ABCD'.indexOf(k):'1234'.indexOf(k);
  if(h==='hoc'){
    if(idx>=0&&k.length===1)sPick(idx);
    else if(e.key==='ArrowLeft')sMove(-1);else if(e.key==='ArrowRight')sMove(1);
  }else if(h==='thi'&&X&&!X.done&&!$('xRun').classList.contains('hide')){
    if(idx>=0&&k.length===1){const p=X.pos;if(!(X.mode==='instant'&&X.ans[p]!==undefined)){X.ans[p]=X.qs[p].o[idx];runRender()}}
    else if(e.key==='ArrowLeft'){X.pos=(X.pos-1+X.qs.length)%X.qs.length;runRender()}
    else if(e.key==='ArrowRight'){X.pos=(X.pos+1)%X.qs.length;runRender()}
  }
});

buildList();sRender();
if(X&&X.done){X=null;save('is385.exam',null)}
setupRender();
}

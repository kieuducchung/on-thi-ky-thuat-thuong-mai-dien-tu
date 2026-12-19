/* Mục "Học thuộc": thẻ thao tác, code che chỗ/che dòng/tự gõ, bảng đổi theo đề.
   Ký hiệu trong code: ⟦…⟧ phải thuộc, «…» VS tạo sẵn, ⟨key⟩ tên theo đề, ⦃…⦄ chép. Dòng bắt đầu bằng § là cả dòng VS tạo sẵn. */
{
const {esc,load,save}=window.QZ;
const {DECKS,fresh,role,s5items}=window.GEN;
const $=id=>document.getElementById(id);

function names(){
  let c=load('is385.cfg2',null);
  if(!c||!c.C||!c.C.cols||!DECKS.some(d=>d.id===c.id))c=fresh('canho');
  const info=c.C.info||{label:'Đơn giá',kind:'money'},st=s5items(c).find(s=>s.k!=='visit');
  return {id:c.id,deck:c,proj:c.proj,master:c.master,page:c.page,'P.t':c.P.t,'C.t':c.C.t,'P.k':c.P.k,'P.n':c.P.n,'P.title':c.P.title,s5label:c.s5label,
    'C.n':role(c,'n'),'C.img':role(c,'img'),'C.info':role(c,'info'),'C.nameLabel':c.C.nameLabel,'C.infoLabel':info.label,
    fmt:info.kind==='money'?', "{0:0,0}"':info.kind==='date'?', "{0:dd/MM/yyyy}"':'',
    unit:info.kind==='money'?' VND':info.unit?' '+info.unit:'',
    sql:st?st.sql:`SELECT COUNT(*) FROM ${c.C.t}`};
}
let N=names();
const val=k=>k[0]==='='?k.slice(1):(N[k]??k);
const res=s=>s.replace(/⟨(.*?)⟩/g,(m,k)=>val(k));
// chữ hướng dẫn: ⟨key⟩ thành chữ vàng
const txt=s=>esc(s).replace(/⟨(.*?)⟩/g,(m,k)=>`<b class="dn">${esc(val(k))}</b>`);

/* ---------- nội dung ---------- */
const CS='Data Source=(LocalDB)\\MSSQLLocalDB;AttachDbFilename=|DataDirectory|\\Database1.mdf;Integrated Security=True';
const T={
b0:{tab:'Project',t:'Bước 0',name:'Project và thư mục hình',
 chain:['Thư mục bài làm','New Project','Visual C# › Web','Empty + Web Forms','Thư mục img','Chụp hình từ đề','Add Existing Item'],
 steps:[
  ['Tạo thư mục bài làm','k','Trước khi mở VS, tạo thư mục trên ổ đĩa đúng tên giám thị dặn, ví dụ D:\\⟨proj⟩.','folder'],
  ['Tạo project','k','File › New › Project… (Ctrl+Shift+N). Cột trái Visual C# › Web, chọn ASP.NET Web Application (.NET Framework).','file-new new-project'],
  ['Đặt tên, chọn nơi lưu','g','Ô Name gõ ⟨proj⟩. Bấm Browse… chọn thư mục vừa tạo, OK.','name-location select-folder'],
  ['Chọn mẫu project','k','Bấm Empty, tích Web Forms. Không tích MVC, Web API. OK rồi đợi VS tạo xong.','empty-webforms'],
  ['Tạo thư mục hình','k','Chuột phải tên project › Add › New Folder, gõ img, Enter.','new-folder'],
  ['Lấy hình','k','Mở file đề, nhấn Win+Shift+S, kéo khung quanh hình sản phẩm ở câu 4. Không tải hình trên mạng.','snip-de snip'],
  ['Lưu hình','g','Ctrl+S, vào thư mục img của project, tên hinh1, kiểu PNG, Save.','b/save-as'],
  ['Đưa hình vào project','k','Chọn img › Project › Add Existing Item…, chọn hinh1.png, Add. Mở img thấy hinh1.png là xong.','project-menu-existing existing-pick img-done']],
 codes:[],
 note:'Bước này không có code. Chỉ cần thuộc thứ tự và 2 chỗ hay sai: chọn Visual C# (không phải Visual Basic) và tích Web Forms.',
 diff:[['Tên project','⟨proj⟩','Giám thị dặn: HọTên_MSV'],['Hình sản phẩm','hinh1.png','Chụp từ hình mẫu câu 4 trong đề']]},

b1:{tab:'CSDL',t:'Câu 1',name:'CSDL 2 bảng, khóa ngoại, dữ liệu',
 chain:['Database1.mdf','Bảng cha','Sửa [Table]','Bảng con','Khóa ngoại: sửa 3 chữ','Refresh','Nhập cha trước','Nhập con sau'],
 steps:[
  ['Tạo file CSDL','k','Chuột phải project › Add › New Item, gõ sql, chọn SQL Server Database, tên Database1.mdf, Add. Hỏi App_Data thì bấm Yes.','add-new-item add-db'],
  ['Mở Server Explorer','k','Bấm đúp Database1.mdf trong App_Data. Mở Database1.mdf, chuột phải Tables › Add New Table.','server-explorer-open add-new-table'],
  ['Gõ bảng cha','g','Đổi dòng Id thành ⟨P.k⟩ (giữ chìa khóa, kiểu int). Thêm cột ⟨P.n⟩ kiểu nvarchar(50).','c1-tang'],
  ['Đặt tên bảng cha','g','Khung T-SQL sửa [Table] thành [⟨P.t⟩]. Bấm Update › Update Database.','c1-update'],
  ['Gõ bảng con','g','Add New Table, gõ các cột theo đề (cột cuối là ⟨P.k⟩ kiểu int), sửa [Table] thành [⟨C.t⟩].','c1-luoi c1-kieu'],
  ['Thêm khóa ngoại','g','Chuột phải Foreign Keys › Add New Foreign Key. Sửa 3 chữ trong dòng CONSTRAINT, Update › Update Database.','c1-fk-menu c1-fk'],
  ['Kiểm tra','k','Bấm Refresh trên Server Explorer, mở Tables thấy đủ 2 bảng.','se-refresh'],
  ['Nhập dữ liệu bảng cha','g','Chuột phải ⟨P.t⟩ › Show Table Data, gõ các dòng giống hình mẫu của đề.','c1-show-data c1-nhap-cha'],
  ['Nhập dữ liệu bảng con','g','Show Table Data bảng ⟨C.t⟩. Cột hình gõ hinh1.png, cột ⟨P.k⟩ chỉ gõ mã đã có ở bảng cha.','c1-nhap-con']],
 codes:[
  {file:'Dòng khóa ngoại (khung T-SQL)',how:'VS tạo sẵn cả dòng, bạn chỉ sửa 3 chữ trong ngoặc vuông',lines:[
   '«CONSTRAINT [FK_»⟨C.t⟩«_ToTable] FOREIGN KEY ([»⟦⟨P.k⟩⟧«]) REFERENCES [»⟦⟨P.t⟩⟧«]([»⟦⟨P.k⟩⟧«])»']},
  {file:'Kiểu dữ liệu từng cột',how:'Tên cột lấy theo đề, kiểu dữ liệu phải thuộc',ci:true,lines:'types'}],
 note:'Đọc dòng khóa ngoại như câu: "khóa ngoại (cột của con) tham chiếu bảng cha (cột của cha)". Kiểu dữ liệu: mã và số lượng → int, chữ ngắn và tên hình → nvarchar(50), mô tả dài → nvarchar(MAX), tiền → money.',
 diff:[['Bảng cha','⟨P.t⟩ (⟨P.k⟩, ⟨P.n⟩)','Phần mô tả CSDL trong đề'],['Bảng con','⟨C.t⟩','Phần mô tả CSDL trong đề'],['Dữ liệu bảng cha','rows:P','Hình mẫu: các mục ở cột trái'],['Dữ liệu bảng con','Vài dòng mỗi ⟨P.label⟩','Hình mẫu câu 4']]},

b2:{tab:'xuly',t:'Câu 2',name:'Lớp kết nối xuly',
 chain:['Add Class xuly','2 using','biến con','Mở','Đóng','Lấy','Chép chuỗi kết nối','Build'],
 steps:[
  ['Thêm lớp','k','Chọn project › Project › Add Class… (Shift+Alt+C), tên xuly.cs, Add.','project-menu-class add-class'],
  ['Thêm 2 using','g','using System.Data; và using System.Data.SqlClient; ở đầu file. Hoặc chữ nào bị gạch đỏ thì Ctrl+. chọn using.','c2-trong c2-xong1'],
  ['Gõ biến và 3 hàm','g','SqlConnection con; rồi connect() (Mở), close_connect() (Đóng), GetData(q) (Lấy).','c2-xong1 c2-xong2'],
  ['Chuỗi kết nối','c','Bấm Database1.mdf trong Server Explorer, Properties › Connection String: Ctrl+A, Ctrl+C, dán vào @"…". Đổi đường dẫn ổ đĩa thành |DataDirectory|\\Database1.mdf.','conn-string'],
  ['Build','k','Ctrl+Shift+B. Output báo 1 succeeded, 0 failed là đạt.','build-ok']],
 codes:[{file:'xuly.cs',how:'Giống hệt mọi đề. Chữ mờ VS tạo khi Add Class',lines:[
  '§using System;','§using System.Collections.Generic;','§using System.Linq;','§using System.Web;',
  'using ⟦System.Data⟧;','using ⟦System.Data.SqlClient⟧;','',
  '«namespace »⟨proj⟩','§{','§    public class xuly','§    {',
  '        ⟦SqlConnection⟧ con;','',
  '        private void ⟦connect⟧()','        {',
  `            con = new ⟦SqlConnection⟧(@"⦃${CS}⦄");`,
  '            con.⟦Open()⟧;','        }','',
  '        private void ⟦close_connect⟧()','        {',
  '            if (⟦con.State == ConnectionState.Open⟧)','                con.⟦Close()⟧;','        }','',
  '        public ⟦DataTable⟧ ⟦GetData⟧(⟦string q⟧)','        {',
  '            ⟦DataTable⟧ dt = new ⟦DataTable()⟧;','            ⟦try⟧','            {',
  '                ⟦connect()⟧;','                ⟦SqlDataAdapter⟧ da = new ⟦SqlDataAdapter(q, con)⟧;','                da.⟦Fill(dt)⟧;','            }',
  '            ⟦catch⟧ (Exception)','            {','                dt = ⟦null⟧;','            }',
  '            ⟦finally⟧','            {','                ⟦close_connect()⟧;','            }',
  '            ⟦return dt⟧;','        }','§    }','§}']}],
 note:'Thứ tự hàm: Mở – Đóng – Lấy. GetData đọc như một câu: bảng rỗng → thử (mở, đổ dữ liệu vào bảng) → lỗi thì null → cuối cùng luôn đóng → trả bảng.',
 diff:[['namespace','⟨proj⟩','VS tự điền theo tên project, không phải gõ'],['Còn lại','Không đổi','Câu 2 giống hệt ở mọi đề']]},

b3:{tab:'MasterPage',t:'Câu 3',name:'MasterPage 3 cột',
 chain:['Master Page','style + 4 div','DataList','LinkButton','2 Eval','Bấm đúp LinkButton','Page_Load','Click 2 dòng'],
 steps:[
  ['Thêm MasterPage','k','Add › New Item, gõ mast, chọn Web Forms Master Page, tên ⟨master⟩.Master, Add.','add-master'],
  ['Gõ khung 3 cột','g','Khối style chen giữa </title> và ContentPlaceHolder head. Thay thẻ div có sẵn bằng 4 div, dời ContentPlaceHolder1 vào div mid.','c3-trong c3-khung'],
  ['Thả DataList','k','Bấm Design, Toolbox › Data › DataList, thả dưới tiêu đề cột trái.','c3-design c3-tasks'],
  ['Thả LinkButton','k','Mũi tên nhỏ của DataList › Edit Templates, kéo LinkButton vào ItemTemplate.','c3-tasks c3-template'],
  ['Gắn 2 Eval','g','Mũi tên của LinkButton › Edit DataBindings: Text = Eval("⟨P.n⟩"), CommandArgument = Eval("⟨P.k⟩"), Custom binding, OK.','c3-bind-text c3-bind-ma'],
  ['Tạo hàm Click','k','Bấm đúp vào LinkButton (không phải DataList), VS tạo LinkButton1_Click. Quay lại bấm End Template Editing.','c3-master-xong c3-loi'],
  ['Gõ Page_Load','g','Dòng xuly kn ở trên hàm. Thân hàm: chặn PostBack, câu select, try gán DataSource rồi DataBind.','c3-cs-trong c3-cs-xong'],
  ['Gõ hàm Click','g','Lưu mã vào Context.Items["ma"], Server.Transfer sang ⟨page⟩.aspx.','c3-cs-xong'],
  ['Build','k','Ctrl+Shift+B, 0 failed. Làm xong câu 4 mới chạy thử.','build-ok']],
 codes:[
  {file:'⟨master⟩.Master: khung 3 cột',how:'Gõ tay. Đề nào cũng y hệt, chỉ đổi dòng tiêu đề',lines:[
   '⟦<style>⟧','    .⟦container⟧ { ⟦display: flex;⟧ }','    .⟦left⟧  { ⟦width: 22%;⟧ }','    .⟦mid⟧   { ⟦width: 56%;⟧ }','    .⟦right⟧ { ⟦width: 22%;⟧ }','⟦</style>⟧','',
   '<div class="⟦container⟧">','    <div class="⟦left⟧">','        ⟦<h3>⟧⟨P.title⟩⟦</h3>⟧','    ⟦</div>⟧','    <div class="⟦mid⟧">',
   '§        <asp:ContentPlaceHolder ID="ContentPlaceHolder1" runat="server">','§        </asp:ContentPlaceHolder>',
   '    ⟦</div>⟧','    <div class="⟦right⟧">','    ⟦</div>⟧','⟦</div>⟧']},
  {file:'⟨master⟩.Master: DataList cột trái',how:'VS tự viết khi kéo thả và bấm đúp. Chỉ thuộc 2 chữ Eval gõ trong hộp thoại',lines:[
   '§<asp:DataList ID="DataList1" runat="server">','§    <ItemTemplate>',
   '«        <asp:LinkButton ID="LinkButton1" runat="server" CommandArgument=\'<%# »⟦Eval("⟨P.k⟩")⟧« %>\' OnClick="LinkButton1_Click" Text=\'<%# »⟦Eval("⟨P.n⟩")⟧« %>\'></asp:LinkButton>»',
   '§    </ItemTemplate>','§</asp:DataList>']},
  {file:'⟨master⟩.Master.cs',how:'Chữ mờ VS tạo sẵn, chữ trong ô phải gõ',lines:[
   '⟦xuly⟧ kn = new ⟦xuly()⟧;','',
   '§protected void Page_Load(object sender, EventArgs e)','§{',
   '    if (⟦Page.IsPostBack⟧) ⟦return⟧;','    string q = "⟦select * from⟧ ⟨P.t⟩";','    ⟦try⟧','    {',
   '        this.DataList1.⟦DataSource⟧ = kn.⟦GetData(q)⟧;','        this.DataList1.⟦DataBind()⟧;','    }',
   '    ⟦catch⟧ (⟦Exception ex⟧)','    {','        ⟦Response.Write(ex.Message)⟧;','    }','§}','',
   '§protected void LinkButton1_Click(object sender, EventArgs e)','§{',
   '    Context.Items["⟦ma⟧"] = ((⟦LinkButton⟧)sender).⟦CommandArgument⟧;','    ⟦Server.Transfer⟧("⟨page⟩.aspx");','§}']}],
 note:'Câu 3 có 3 phần: khung 3 cột (gõ), DataList + LinkButton (kéo thả, 2 Eval), file .cs (Page_Load + Click). Mẹo: try rồi Tab Tab ra sẵn khối try-catch.',
 diff:[['Tiêu đề cột trái','⟨P.title⟩','Chữ trên cột trái của hình mẫu'],['Câu select','⟨P.t⟩','Tên bảng cha'],['Eval tên','⟨P.n⟩','Cột tên của bảng cha'],['Eval mã','⟨P.k⟩','Khóa chính bảng cha'],['Trang chuyển tới','⟨page⟩.aspx','Trang câu 4 bạn sẽ tạo']]},

b4:{tab:'Sản phẩm',t:'Câu 4',name:'Trang sản phẩm lọc theo mục',
 chain:['Web Form with Master','DataList','Image + Label','2 Eval','style, RepeatColumns, giá, nút','Chép Page_Load + if'],
 steps:[
  ['Thêm trang','k','Add › New Item › Web Form with Master Page, tên ⟨page⟩.aspx, chọn ⟨master⟩.Master.','add-webform chon-master'],
  ['Thả DataList','k','Ở Source, Toolbox › Data › DataList thả vào giữa thẻ Content2.','c4-trong c4-datalist'],
  ['Thả Image và Label','k','Design › Edit Templates: kéo Image, Enter, gõ chữ ⟨C.nameLabel⟩: , kéo Label cạnh chữ đó.','c4-template c4-keo'],
  ['Gắn Eval cho hình','g','Edit DataBindings › ImageUrl: "~/img/" + Eval("⟨C.img⟩"). Properties: Width, Height 150px.','c4-img-tasks c4-img-bind'],
  ['Gắn Eval cho tên','g','Label › Edit DataBindings › Text: Eval("⟨C.n⟩").','c4-lbl-bind'],
  ['Gõ phần còn lại','g','Source: dòng style .gia màu đỏ, RepeatColumns="4", dòng giá, nút xem chi tiết.','c4-xong c4-cols'],
  ['Code trang','c','F7. Chép dòng xuly kn và Page_Load từ câu 3, đổi bảng thành ⟨C.t⟩, thêm câu if lọc theo mã.','c4-cs-trong c4-cs-xong'],
  ['Chạy thử','k','Chuột phải ⟨page⟩.aspx › Set As Start Page, Ctrl+F5, bấm thử từng mục bên trái.','kq-tatca kq-tang1']],
 codes:[
  {file:'⟨page⟩.aspx',how:'Chữ mờ VS viết khi kéo thả, chữ trong ô phải gõ',lines:[
   '§<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">',
   '    ⟦<style>⟧ .⟦gia⟧ { ⟦color: red;⟧ } ⟦</style>⟧',
   '§</asp:Content>','§<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">',
   '«    <asp:DataList ID="DataList1" runat="server"» ⟦RepeatColumns="4"⟧«>»','§        <ItemTemplate>',
   '«            <asp:Image ID="Image1" runat="server" Height="150px" ImageUrl=\'<%# »⟦"~/img/" + Eval("⟨C.img⟩")⟧« %>\' Width="150px" />»',
   '§            <br />',
   '            ⟨C.nameLabel⟩: «<asp:Label ID="Label1" runat="server" Text=\'<%# »⟦Eval("⟨C.n⟩")⟧« %>\'></asp:Label>»',
   '            ⟦<br />⟧',
   '            ⟨C.infoLabel⟩: ⟦<span class="gia">⟧⟦<%#⟧ ⟦Eval⟧("⟨C.info⟩"⟦⟨fmt⟩⟧) ⟦%>⟧⟨unit⟩⟦</span>⟧',
   '            ⟦<br />⟧',
   '            <⟦asp:Button⟧ ID="Button1" ⟦runat="server"⟧ Text="xem chi tiết" />',
   '§        </ItemTemplate>','§    </asp:DataList>','§</asp:Content>']},
  {file:'⟨page⟩.aspx.cs',how:'Chữ xanh chép từ câu 3, chỉ gõ 2 dòng if',lines:[
   '⦃xuly kn = new xuly();⦄','',
   '§protected void Page_Load(object sender, EventArgs e)','§{',
   '⦃    if (Page.IsPostBack) return;⦄','⦃    string q = "select * from ⦄⟨C.t⟩⦃";⦄',
   '    if (⟦Context.Items["ma"]⟧ != ⟦null⟧)',
   '        q = "select * from ⟨C.t⟩ ⟦where⟧ ⟨P.k⟩ ⟦= \'" + Context.Items["ma"] + "\'"⟧;',
   '⦃    try⦄','⦃    {⦄','⦃        this.DataList1.DataSource = kn.GetData(q);⦄','⦃        this.DataList1.DataBind();⦄','⦃    }⦄',
   '⦃    catch (Exception ex)⦄','⦃    {⦄','⦃        Response.Write(ex.Message);⦄','⦃    }⦄','§}']}],
 note:'Câu 4 là câu 3 làm lại lần 2: cùng DataList, Edit Templates, Edit DataBindings, cùng Page_Load. Khác ở chỗ thả Image, Label và thêm câu if. Chữ "ma" phải giống hệt ở 2 file.',
 diff:[['Eval hình','⟨C.img⟩','Cột hình của bảng con'],['Eval tên','⟨C.n⟩','Cột tên của bảng con'],['Dòng giá','⟨C.infoLabel⟩: ⟨C.info⟩','Chữ dưới mỗi ô trong hình mẫu'],['RepeatColumns','4','Đếm số ô một hàng trong hình mẫu'],['Bảng và cột lọc','⟨C.t⟩ where ⟨P.k⟩','Bảng con, khóa ngoại']]},

b5:{tab:'Thống kê',t:'Câu 5',name:'Thống kê cột phải',
 chain:['Chữ ở div right','Label lblTong','GetData(SUM hoặc COUNT)','Rows[0][0]'],
 steps:[
  ['Gõ chữ','g','Mở ⟨master⟩.Master, Source, trong div right gõ ⟨s5label⟩: ','c5-label'],
  ['Thả Label','k','Toolbox kéo Label thả dưới chữ đó. Properties đổi (ID) thành lblTong, xóa chữ ở ô Text.','c5-label'],
  ['Gõ 2 dòng','g','Mở .Master.cs, ngay dưới dòng DataBind(); gõ dòng GetData với câu SQL thống kê và dòng gán lblTong.Text.','c5-cs'],
  ['Chạy thử','k','Ctrl+F5, cột phải hiện con số, đúng bằng tổng tính tay từ dữ liệu đã nhập.','kq-tatca']],
 codes:[
  {file:'⟨master⟩.Master: cột phải',how:'Label do kéo thả sinh ra, chỉ gõ chữ và đổi ID',lines:[
   '§<div class="right">','    ⟨s5label⟩:','«    <asp:Label ID="»⟦lblTong⟧«" runat="server"></asp:Label>»','§</div>']},
  {file:'⟨master⟩.Master.cs: thêm 2 dòng',how:'Gõ ngay dưới dòng DataBind(); của câu 3',lines:[
   '§        this.DataList1.DataBind();',
   '        ⟦DataTable⟧ dt = kn.⟦GetData⟧("⟨sql⟩");',
   '        lblTong.⟦Text⟧ = ⟦dt.Rows[0][0].ToString()⟧;']}],
 note:'Đề hỏi "tổng số lượng" → SUM(cột số lượng). Đề hỏi "tổng số …" (đếm dòng) → COUNT(*). Chỉ đổi câu SQL, 2 dòng code giữ nguyên.',
 diff:[['Chữ thống kê','⟨s5label⟩','Chữ ở cột phải hình mẫu'],['Câu SQL','⟨sql⟩','Đề hỏi tổng số lượng thì SUM, đếm thì COUNT(*)']]}
};
const ORDER=['b0','b1','b2','b3','b4','b5'];
// ảnh minh họa của thao tác: lấy lại đúng ảnh (alt, kích thước) đã có trong Làm từng bước
function shots(list,cue){
  if(!list)return '';
  const f=list.split(' ').map(n=>{
    const src=`img/${n.includes('/')?n:'ch/'+n}.jpg`,ref=document.querySelector(`#v-tung-buoc img[src="${src}"]`);
    const w=ref?ref.getAttribute('width'):'',h=ref?ref.getAttribute('height'):'';
    return `<figure class="shot"><img src="${src}" alt="${esc(ref?ref.alt:cue)}" loading="lazy"${w?` width="${w}" height="${h}"`:''}></figure>`;
  });
  return `<div class="fc-img${f.length>1?' figs':''}">${f.join('')}</div>`;
}
const MK={k:['k','Bấm chuột'],g:['g','Gõ tay'],c:['c','Chép']};

/* ---------- code ---------- */
function typeLines(){
  const c=N.deck,typ=t=>t.toLowerCase().replace('(max)','(MAX)');
  const note=x=>({k:'khóa chính',n:'tên',img:'tên file hình',info:(c.C.info||{}).label||'',qty:'số lượng',fk:'khóa ngoại'}[x[0]]||'');
  const row=(n,t,cm)=>`[⟨=${n}⟩]${' '.repeat(Math.max(1,14-n.length))}⟦${t}⟧${cm?'  «-- '+cm+'»':''}`;
  return [`§-- Bảng cha ${c.P.t}`,row(c.P.k,'int','khóa chính'),row(c.P.n,'nvarchar(50)','tên'),'',`§-- Bảng con ${c.C.t}`,
    ...c.C.cols.map(x=>row(x[0]==='fk'?c.P.k:x[1],x[0]==='fk'?'int':typ(x[2]),note(x)))];
}
const SPLIT=/(⟦.*?⟧|«.*?»|⟨.*?⟩|⦃.*?⦄)/;
// một dòng -> [{k:'t'|'vs'|'dn'|'cp'|'b', s}]
function toks(line){
  if(line.startsWith('§'))return [{k:'vs',s:line.slice(1)}];
  return line.split(SPLIT).filter(Boolean).map(p=>{
    const a=p[0],b=p.slice(1,-1);
    if(a==='⟦')return {k:'b',s:res(b)};
    if(a==='«')return {k:'vs',s:b};
    if(a==='⟨')return {k:'dn',s:val(b)};
    if(a==='⦃')return {k:'cp',s:b};
    return {k:'t',s:p};
  });
}
let MODE=Object.assign({m:'che',hard:false},load('is385.thuocMode',{}));
const span=(c,s)=>`<span class="${c}">${esc(s)}</span>`;
function blank(a,ci){
  if(!a)return '';
  if(MODE.m==='xem')return span('tb',a);
  if(MODE.m==='go')return `<input class="gi" data-a="${esc(a)}"${ci?' data-ci':''} style="width:${a.length+1.5}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ô cần gõ">`;
  return `<button class="bl" data-a="${esc(a)}" style="width:${a.length+.6}ch" aria-label="Bấm để xem chữ bị che"></button>`;
}
function lineHTML(line,ci){
  const ts=toks(line);
  if(MODE.hard&&MODE.m!=='xem'&&ts.some(t=>t.k==='b')&&!ts.some(t=>t.k==='cp'||t.k==='vs')){
    const full=ts.map(t=>t.s).join(''),ind=full.match(/^\s*/)[0];
    return esc(ind)+blank(full.slice(ind.length).replace(/\s+$/,''),ci);
  }
  return ts.map(t=>t.k==='b'?blank(t.s,ci):t.k==='t'?esc(t.s):span(t.k,t.s)).join('');
}
function codeHTML(cd,i){
  const lines=cd.lines==='types'?typeLines():cd.lines;
  const foot=MODE.m==='che'?`<button data-act="open">Hiện hết</button><button data-act="close">Che lại</button><span class="cnt"></span>`
    :MODE.m==='go'?`<button class="pri" data-act="check">Chấm</button><button data-act="show">Hiện đáp án</button><button data-act="reset">Làm lại</button><span class="cnt"></span>`:'';
  return `<div class="codebox th-code" data-i="${i}"><div class="codehead"><span><span class="fn">${esc(res(cd.file))}</span><span class="how">${esc(cd.how)}</span></span></div><pre><code>${lines.map(l=>lineHTML(l,cd.ci)).join('\n')}</code></pre>${foot?`<div class="th-foot">${foot}</div>`:''}</div>`;
}

/* ---------- trang ---------- */
let done=load('is385.thuoc',{}),tab=load('is385.thuocTab','b0');
if(tab!=='on'&&!T[tab])tab='b0';
const chain=a=>`<ol class="chain">${a.map(x=>`<li><span>${txt(x)}</span></li>`).join('')}</ol>`;
function diffHTML(d){
  const cell=v=>v==='rows:P'?N.deck.P.rows.map(r=>`<b class="dn">${esc(r)}</b>`).join(', '):txt(v);
  return `<div class="tbl scroll"><table class="stack th-diff"><thead><tr><th>Chỗ đổi</th><th>Đề đang chọn</th><th>Lấy ở đâu</th></tr></thead><tbody>${d.map(r=>`<tr><td>${esc(r[0])}</td><td>${cell(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>`;
}
function cardsHTML(s){
  return `<ol class="fl">${s.steps.map((x,i)=>`<li class="fc"><button class="fc-q" aria-expanded="false"><span class="n">${i+1}</span><b>${esc(x[0])}</b><span class="mk ${MK[x[1]][0]}">${MK[x[1]][1]}</span><i>Xem</i></button><div class="fc-a">${txt(x[2])}${shots(x[3],x[0])}</div></li>`).join('')}</ol>`;
}
function partHTML(id){
  const s=T[id];
  const seg=`<div class="th-modes"><div class="seg" role="group" aria-label="Cách hiện code">${[['xem','Xem hết'],['che','Che'],['go','Tự gõ']].map(([m,l])=>`<button data-mode="${m}" aria-pressed="${MODE.m===m}">${l}</button>`).join('')}</div><label class="th-hard"><input type="checkbox" id="thHard"${MODE.hard?' checked':''}${MODE.m==='xem'?' disabled':''}> Che cả dòng (khó hơn)</label></div>`;
  return `<article class="step th-part">
    <div class="step-h"><div><h2><span class="badge">${s.t}</span>${esc(s.name)}</h2><div class="pills"><span class="pill">${s.steps.length} thao tác</span>${s.codes.length?`<span class="pill">${s.codes.length} khung code</span>`:''}</div></div><button class="donebtn${done[id]?' on':''}" data-thdone="${id}">${done[id]?'Đã thuộc':'Đánh dấu đã thuộc'}</button></div>
    <h3 class="sub">Câu thần chú</h3>${chain(s.chain)}
    <div class="note tip"><b>Mẹo nhớ</b>${txt(s.note)}</div>
    <div class="th-h"><h3 class="sub">Thứ tự thao tác</h3><div class="th-btns"><button data-cards="open">Lật hết</button><button data-cards="close">Úp hết</button><button data-cards="game">Xếp thứ tự</button></div></div>
    <p class="small muted th-p">Đọc tên thao tác, tự nhớ cách làm rồi bấm để kiểm tra.</p>
    <div class="th-cards">${cardsHTML(s)}</div>
    ${s.codes.length?`<div class="th-h"><h3 class="sub">Code phải thuộc</h3>${seg}</div><p class="small muted th-p">${MODE.m==='che'?'Ô gạch là chỗ phải nhớ, bấm vào để xem.':MODE.m==='go'?'Gõ vào từng ô, nhấn Enter sang ô kế, xong bấm Chấm. Khoảng trắng không tính.':'Chữ gạch chân là phần phải thuộc.'} Chữ mờ VS có sẵn, chữ vàng đổi theo đề, chữ xanh chép.</p>${s.codes.map((c,i)=>codeHTML(c,i)).join('')}`:''}
    <h3 class="sub">Đổi theo đề</h3>${diffHTML(s.diff)}
  </article>`;
}
function reviewHTML(){
  return `<article class="step th-part"><div class="step-h"><div><h2><span class="badge">Ôn nhanh</span>Cả bài trên một trang</h2><div class="pills"><span class="pill">Đọc trước khi vào phòng thi</span></div></div></div>
    <p class="goal">Nhìn câu thần chú, tự đọc to từng thao tác. Chỗ nào bí thì mở tab của câu đó.</p>
    ${ORDER.map(id=>{const s=T[id];return `<section class="th-rev"><h3 class="sub"><span class="badge">${s.t}</span> ${esc(s.name)}${done[id]?' <span class="pill ok">Đã thuộc</span>':''}</h3>${chain(s.chain)}<ol class="th-cue">${s.steps.map(x=>`<li>${esc(x[0])} <span class="mk ${MK[x[1]][0]}">${MK[x[1]][1]}</span></li>`).join('')}</ol></section>`}).join('')}
  </article>`;
}
function tabsHTML(){
  return ORDER.map(id=>`<a href="#hoc-thuoc" data-tab="${id}" class="${id===tab?'cur':''}${done[id]?' done':''}">${T[id].t} · ${T[id].tab}</a>`).join('')+`<a href="#hoc-thuoc" data-tab="on" class="${tab==='on'?'cur':''}">Ôn nhanh</a>`;
}
function badge(){const n=ORDER.filter(id=>done[id]).length,b=$('sideT');if(b)b.textContent=n+'/6'}
function render(){
  N=names();
  $('thDeck').innerHTML=DECKS.map((d,i)=>`<option value="${d.id}"${d.id===N.id?' selected':''}>Đề ${i+1}: ${esc(d.name)}</option>`).join('');
  const nav=$('thTabs');nav.innerHTML=tabsHTML();
  const cu=nav.querySelector('.cur');if(cu)nav.scrollLeft=cu.offsetLeft-(nav.clientWidth-cu.offsetWidth)/2;
  $('thBody').innerHTML=tab==='on'?reviewHTML():partHTML(tab);
  counts();badge();
}
function counts(){
  document.querySelectorAll('.th-code').forEach(b=>{const c=b.querySelector('.cnt');if(!c)return;
    if(MODE.m==='che'){const all=b.querySelectorAll('.bl'),o=b.querySelectorAll('.bl.open').length;c.textContent=`Đã xem ${o}/${all.length} ô`}});
}
function check(box){
  const ins=[...box.querySelectorAll('.gi')],sq=s=>s.replace(/\s+/g,'');let ok=0,near=0;
  ins.forEach(i=>{const a=sq(i.dataset.a),v=sq(i.value),ci='ci' in i.dataset;
    const good=ci?a.toLowerCase()===v.toLowerCase():a===v,cl=!good&&a.toLowerCase()===v.toLowerCase();
    i.classList.toggle('ok',good);i.classList.toggle('gan',cl);i.classList.toggle('bad',!good&&!cl);
    if(good)ok++;else if(cl)near++;i.title=good?'':'Đáp án: '+i.dataset.a});
  box.querySelector('.cnt').textContent=`Đúng ${ok}/${ins.length} ô${near?`, ${near} ô sai chữ hoa/thường (ô cam)`:''}${ok===ins.length?'. Thuộc rồi!':'. Ô đỏ: rê chuột hoặc bấm Hiện đáp án.'}`;
}

/* ---------- trò xếp thứ tự ---------- */
function game(part){
  const s=T[tab],idx=s.steps.map((_,i)=>i);
  for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
  let next=0,miss=0;
  const box=part.querySelector('.th-cards');
  box.innerHTML=`<div class="ord"><p class="small muted">Bấm các thao tác theo đúng thứ tự làm bài.</p><ol class="ord-done"></ol><div class="ord-pool">${idx.map(i=>`<button data-o="${i}">${esc(s.steps[i][0])}</button>`).join('')}</div><p class="ord-msg" aria-live="polite"></p></div>`;
  box.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;
    if(+b.dataset.o===next){box.querySelector('.ord-done').insertAdjacentHTML('beforeend',`<li><span class="n">${next+1}</span>${esc(s.steps[next][0])}</li>`);b.remove();next++;
      if(next===s.steps.length){box.querySelector('.ord-msg').innerHTML=`${miss?`Xong, sai ${miss} lần.`:'Đúng hết, không sai lần nào!'} <button data-cards="game">Chơi lại</button> <button data-cards="close">Về thẻ</button>`}}
    else{miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}};
}

/* ---------- sự kiện ---------- */
const view=$('v-hoc-thuoc');
view.addEventListener('click',e=>{
  const t=e.target;
  const tb=t.closest('[data-tab]');if(tb){e.preventDefault();tab=tb.dataset.tab;save('is385.thuocTab',tab);render();$('thTabs').scrollIntoView({block:'nearest'});return}
  const d=t.closest('[data-thdone]');if(d){const id=d.dataset.thdone;if(done[id])delete done[id];else done[id]=1;save('is385.thuoc',done);render();return}
  const q=t.closest('.fc-q');if(q){const li=q.parentNode,o=!li.classList.contains('open');li.classList.toggle('open',o);q.setAttribute('aria-expanded',o);q.querySelector('i').textContent=o?'Úp':'Xem';return}
  const cb=t.closest('[data-cards]');if(cb){const part=cb.closest('.th-part'),a=cb.dataset.cards;
    if(a==='game'){game(part);return}
    if(!part.querySelector('.fl')){const box=part.querySelector('.th-cards');box.onclick=null;box.innerHTML=cardsHTML(T[tab])}
    part.querySelectorAll('.fc').forEach(li=>{const o=a==='open';li.classList.toggle('open',o);li.querySelector('.fc-q').setAttribute('aria-expanded',o);li.querySelector('i').textContent=o?'Úp':'Xem'});return}
  const m=t.closest('[data-mode]');if(m){MODE.m=m.dataset.mode;save('is385.thuocMode',MODE);render();return}
  const bl=t.closest('.bl');if(bl){bl.classList.toggle('open');bl.textContent=bl.classList.contains('open')?bl.dataset.a:'';counts();return}
  const ac=t.closest('[data-act]');if(ac){const box=ac.closest('.th-code'),a=ac.dataset.act;
    if(a==='open'||a==='close')box.querySelectorAll('.bl').forEach(b=>{b.classList.toggle('open',a==='open');b.textContent=a==='open'?b.dataset.a:''});
    if(a==='check')check(box);
    if(a==='show'){box.querySelectorAll('.gi').forEach(i=>{if(!i.classList.contains('ok')){i.value=i.dataset.a;i.classList.remove('bad','gan');i.classList.add('shown')}});box.querySelector('.cnt').textContent='Ô tím là đáp án vừa hiện. Bấm Làm lại để gõ lại từ đầu.'}
    if(a==='reset'){box.querySelectorAll('.gi').forEach(i=>{i.value='';i.className='gi';i.title=''});box.querySelector('.cnt').textContent='';box.querySelector('.gi')?.focus()}
    counts();return}
});
view.addEventListener('change',e=>{
  if(e.target.id==='thHard'){MODE.hard=e.target.checked;save('is385.thuocMode',MODE);render()}
  if(e.target.id==='thDeck'){const sd=$('stepDeck');sd.value=e.target.value;sd.dispatchEvent(new Event('change'))}
});
view.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||!e.target.classList.contains('gi'))return;
  e.preventDefault();const box=e.target.closest('.th-code'),ins=[...box.querySelectorAll('.gi')],i=ins.indexOf(e.target);
  if(i<ins.length-1)ins[i+1].focus();else check(box);
});
$('stepDeck').addEventListener('change',render);
$('projName').addEventListener('input',render);
const prevView=window.onView;
window.onView=h=>{if(prevView)prevView(h);if(h==='hoc-thuoc')render()};
render();
}

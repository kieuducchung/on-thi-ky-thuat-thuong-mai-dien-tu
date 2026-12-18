/* Dữ liệu 8 đề + bộ sinh code. Dùng chung cho trang web và script build project thật (node). */
(function (root) {
// cols: [vai trò, tên cột, kiểu]. k khóa chính, n tên, img hình, info cột hiển thị, qty số lượng, fk khóa ngoại, '' cột khác
const DECKS = [
{id:'thethao',name:'Đồ thể thao',src:'Đề thầy giải mẫu trong video ôn thi KTHP.',
 P:{t:'DANHMUC',k:'MaDM',n:'TenDM',label:'danh mục',title:'DANH MỤC ĐỒ THỂ THAO',rows:['Áo thể thao','Quần thể thao','Giày thể thao','Phụ kiện thể thao']},
 C:{t:'MATHANG',label:'mặt hàng',nameLabel:'Tên SP',cols:[['k','MaHang','INT'],['n','TenHang','NVARCHAR(50)'],['img','HinhAnh','NVARCHAR(50)'],['','MoTa','NVARCHAR(MAX)'],['info','DonGia','MONEY'],['fk','','INT']],info:{label:'Đơn giá',kind:'money'},
 rows:[['Áo bóng đá',1,500000],['Áo thể thao nữ',1,450000],['Quần short thể thao',2,250000],['Giày bóng đá Nike',3,900000],['Bóng đá',4,200000]]},
 s5:['visit','count'],s5label:'Tổng số mặt hàng'},
{id:'hoa',name:'Shop hoa',src:'Đề trong video MasterPage–CSDL (shop hoa). Cột phải có ô đăng nhập tĩnh.',
 P:{t:'LOAIHANG',k:'MaLoai',n:'TenLoai',label:'loại hoa',title:'DANH MỤC LOẠI',rows:['Hoa cưới','Hoa sinh nhật','Hoa sự kiện','Hoa chia buồn','Hoa khai trương']},
 C:{t:'MATHANG',label:'mặt hàng',nameLabel:'Tên hoa',cols:[['k','MaHang','INT'],['n','TenHang','NVARCHAR(50)'],['info','DonGia','MONEY'],['img','HinhAnh','NVARCHAR(50)'],['','MoTa','NVARCHAR(MAX)'],['fk','','INT']],info:{label:'Đơn giá',kind:'money'},
 rows:[['Hoa cưới trắng',1,350000],['Hoa phong lan',2,420000],['Hoa daisy',2,180000],['Hoa oải hương',3,260000],['Lẵng hoa khai trương',5,500000]]},
 s5:['count'],s5label:'Tổng số mặt hàng',login:true},
{id:'vattu',name:'Vật tư – nhà sản xuất',src:'Đề lớp gửi (ảnh): NHASANXUAT, VATTU; câu 5 dùng Session/Application và tổng số sản phẩm.',
 P:{t:'NHASANXUAT',k:'MaNSX',n:'TenNSX',label:'nhà sản xuất',title:'NHÀ SẢN XUẤT',rows:['Hòa Phát','Việt Nhật','Bình Minh','Đồng Tâm']},
 C:{t:'VATTU',label:'vật tư',nameLabel:'Tên hàng',cols:[['k','MaHang','INT'],['n','TenHang','NVARCHAR(50)'],['img','HinhAnh','NVARCHAR(50)'],['info','Dongia','MONEY'],['','Mota','NVARCHAR(MAX)'],['fk','','INT']],info:{label:'Đơn giá',kind:'money'},
 rows:[['Thép cuộn D6',1,18000],['Thép hộp 40x80',1,95000],['Thép Việt Nhật D10',2,120000],['Ống nhựa PVC 90',3,65000],['Gạch lát 60x60',4,150000]]},
 s5:['visit','count'],s5label:'Tổng số sản phẩm'},
{id:'canho',name:'Căn hộ – tầng',src:'Đề lớp gửi (ảnh) và đề thầy chiếu trên lớp: câu 5 tính tổng số lượng căn hộ.',
 P:{t:'TANG',k:'MaTang',n:'TenTang',label:'tầng',title:'DANH SÁCH TẦNG',rows:['Tầng 1','Tầng 2','Tầng 3','Tầng 4']},
 C:{t:'CANHO',label:'căn hộ',nameLabel:'Tên căn hộ',cols:[['k','MaCanHo','INT'],['n','TenCanHo','NVARCHAR(50)'],['','MoTa','NVARCHAR(MAX)'],['qty','SoLuong','INT'],['info','DonGia','MONEY'],['img','HinhAnh','NVARCHAR(50)'],['fk','','INT']],info:{label:'Đơn giá',kind:'money'},
 rows:[['Căn hộ Studio',1,1500000000,3],['Căn hộ 2 phòng ngủ',1,2400000000,2],['Căn hộ 1 phòng ngủ',2,1900000000,4],['Căn hộ góc',3,3100000000,1],['Penthouse',4,6500000000,1]]},
 s5:['sum'],s5label:'Tổng số lượng căn hộ'},
{id:'dienthoai',name:'Điện thoại – hãng',src:'Đề lớp gửi (ảnh): HANGDT, SANPHAM. Video giải mẫu với Iphone, Samsung, Nokia.',
 P:{t:'HANGDT',k:'MaHang',n:'TenHang',label:'hãng',title:'HÃNG ĐIỆN THOẠI',rows:['Iphone','Samsung','Nokia']},
 C:{t:'SANPHAM',label:'sản phẩm',nameLabel:'Tên SP',cols:[['k','MaSP','INT'],['n','TenSP','NVARCHAR(50)'],['','MauSac','NVARCHAR(50)'],['info','GiaBan','MONEY'],['qty','SoLuong','INT'],['img','HinhAnh','NVARCHAR(50)'],['fk','','INT']],info:{label:'Giá bán',kind:'money'},
 rows:[['iPhone 15',1,22000000,5],['iPhone 13',1,14000000,3],['Samsung S22',2,15000000,4],['Samsung A55',2,9000000,6],['Nokia 3310',3,900000,2]]},
 s5:['count'],s5label:'Tổng số sản phẩm'},
{id:'oto',name:'Ô tô – hãng xe',src:'Câu 5 lấy từ buổi thầy giải đề ô tô: SELECT SUM(Soluong) FROM Oto. Các cột khác đặt theo khuôn chung.',
 P:{t:'HANGXE',k:'MaHangXe',n:'TenHangXe',label:'hãng xe',title:'DANH SÁCH HÃNG XE',rows:['Toyota','Honda','Kia','VinFast']},
 C:{t:'Oto',label:'xe',nameLabel:'Tên xe',cols:[['k','MaXe','INT'],['n','TenXe','NVARCHAR(50)'],['img','HinhAnh','NVARCHAR(50)'],['','MoTa','NVARCHAR(MAX)'],['info','DonGia','MONEY'],['qty','Soluong','INT'],['fk','','INT']],info:{label:'Đơn giá',kind:'money'},
 rows:[['Toyota Vios',1,480000000,2],['Honda City',2,530000000,3],['Kia Morning',3,390000000,1],['VinFast VF5',4,460000000,5]]},
 s5:['sum'],s5label:'Tổng số lượng xe'},
{id:'monhoc',name:'Môn học – khoa',src:'Đề lớp gửi (ảnh): master tên DanhSachKhoa, trang ThongTinMonHoc. Không có giá: hiển thị số tín chỉ.',
 master:'DanhSachKhoa',page:'ThongTinMonHoc',
 P:{t:'KHOA',k:'makhoa',n:'tenkhoa',label:'khoa',title:'DANH SÁCH KHOA',rows:['Công nghệ thông tin','Kế toán','Quản trị kinh doanh']},
 C:{t:'MONHOC',label:'môn học',nameLabel:'Tên môn',cols:[['k','mamon','INT'],['n','tenmon','NVARCHAR(50)'],['info','sotinchi','INT'],['img','hinhanh','NVARCHAR(50)'],['','monhoctienquyet','NVARCHAR(50)'],['','mota','NVARCHAR(MAX)'],['fk','','INT']],info:{label:'Số tín chỉ',kind:'int',unit:'tín chỉ'},
 rows:[['Lập trình cơ sở',1,3],['Kỹ thuật TMĐT',1,3],['Cơ sở dữ liệu',1,3],['Nguyên lý kế toán',2,3],['Quản trị học',3,2]]},
 s5:['count'],s5label:'Tổng số môn học'},
{id:'hocsinh',name:'Học sinh – lớp',src:'Đề QuanLyHocSinh (bản gốc có thêm MONHOC, DIEM). Ở đây luyện phần đúng khuôn 5 câu, câu 5 thống kê số lớp.',
 P:{t:'LOP',k:'MaLop',n:'TenLop',label:'lớp',title:'DANH SÁCH LỚP',rows:['10A1','10A2','11A1']},
 C:{t:'HOCSINH',label:'học sinh',nameLabel:'Họ tên',cols:[['k','MaHS','INT'],['n','HoTen','NVARCHAR(50)'],['img','HinhAnh','NVARCHAR(50)'],['info','NgaySinh','DATE'],['','DiaChi','NVARCHAR(100)'],['fk','','INT']],info:{label:'Ngày sinh',kind:'date'},
 rows:[['Nguyễn Văn An',1,'2009-03-12'],['Trần Thị Bình',1,'2009-07-01'],['Lê Minh Châu',2,'2009-11-20'],['Phạm Gia Huy',3,'2008-05-15']]},
 s5:['countP'],s5label:'Tổng số lớp'}
];

const clone = o => JSON.parse(JSON.stringify(o));
function fresh(id) {
  const d = clone(DECKS.find(x => x.id === id) || DECKS[0]);
  d.proj = 'NguyenVanA_1234'; d.db = 'Database1'; d.master = d.master || 'Site1'; d.page = d.page || 'SanPham';
  return d;
}
const role = (c, r) => { const x = c.C.cols.find(z => z[0] === r); return x ? (r === 'fk' ? c.P.k : x[1]) : null; };
const colName = (c, x) => x[0] === 'fk' ? c.P.k : x[1];

function sampleVal(c, x, row, i) {
  const r = x[0];
  if (r === 'k') return String(i + 1);
  if (r === 'n') return `N'${row[0]}'`;
  if (r === 'img') return `N'hinh1.png'`;
  if (r === 'fk') return String(row[1]);
  if (r === 'info') return c.C.info.kind === 'date' ? `'${row[2]}'` : String(row[2]);
  if (r === 'qty') return String(row[3] ?? 1);
  const n = x[1].toLowerCase();
  if (/mau/.test(n)) return `N'Đen'`;
  if (/tienquyet/.test(n)) return `N'Không'`;
  if (/diachi/.test(n)) return `N'Đà Nẵng'`;
  return `N'Mô tả ngắn'`;
}
function s5items(c) {
  const qty = role(c, 'qty');
  return c.s5.map(k => {
    if (k === 'visit') return { k, id: 'lblTruyCap', label: 'Số lượt truy cập' };
    const sql = k === 'count' ? `SELECT COUNT(*) FROM ${c.C.t}` : k === 'sum' ? `SELECT SUM(${qty || 'SoLuong'}) FROM ${c.C.t}` : `SELECT COUNT(*) FROM ${c.P.t}`;
    return { k, id: 'lblTong', label: c.s5label, sql };
  });
}
function infoExpr(c) {
  const f = role(c, 'info'), i = c.C.info;
  if (i.kind === 'money') return `<span class="gia"><%# Eval("${f}", "{0:0,0}") %> VNĐ</span>`;
  if (i.kind === 'date') return `<span class="gia"><%# Eval("${f}", "{0:dd/MM/yyyy}") %></span>`;
  return `<span class="gia"><%# Eval("${f}") %> ${i.unit || ''}</span>`;
}

/* Trả về danh sách {key, file, title, how, code}. how = cách dán. */
function gen(c) {
  const P = c.P, C = c.C, ns = c.proj, M = c.master, PG = c.page;
  const k = role(c, 'k'), n = role(c, 'n'), img = role(c, 'img');
  const s5 = s5items(c), hasVisit = s5.some(s => s.k === 'visit'), stat = s5.find(s => s.k !== 'visit');
  const out = [];
  const add = (key, file, title, how, code) => out.push({ key, file, title, how, code });

  add('sqlP', `${P.t} (bảng cha)`, `Câu 1 · Tạo bảng cha ${P.t}`, 'Xóa hết chữ trong khung T-SQL, dán vào, bấm Update → Update Database.',
`CREATE TABLE [dbo].[${P.t}]
(
    [${P.k}] INT NOT NULL PRIMARY KEY,
    [${P.n}] NVARCHAR(50) NULL
)`);
  const lines = C.cols.map(x => x[0] === 'k' ? `    [${colName(c, x)}] ${x[2]} NOT NULL PRIMARY KEY` : `    [${colName(c, x)}] ${x[2]} NULL`);
  lines.push(`    CONSTRAINT [FK_${C.t}_${P.t}] FOREIGN KEY ([${P.k}]) REFERENCES [dbo].[${P.t}]([${P.k}])`);
  add('sqlC', `${C.t} (bảng con)`, `Câu 1 · Tạo bảng con ${C.t} có khóa ngoại`, 'Add New Table lần nữa, xóa hết chữ trong khung T-SQL, dán vào, bấm Update → Update Database.',
`CREATE TABLE [dbo].[${C.t}]
(
${lines.join(',\n')}
)`);
  add('ins', 'New Query', 'Câu 1 · Nhập dữ liệu cho 2 bảng', 'Chuột phải Database1.mdf → New Query, dán vào, bấm nút ▶ (Execute) hoặc Ctrl+Shift+E.',
`-- Bảng cha trước
${P.rows.map((r, i) => `INSERT INTO ${P.t} VALUES (${i + 1}, N'${r}');`).join('\n')}

-- Bảng con sau (cột cuối là mã ${P.label})
${C.rows.map((r, i) => `INSERT INTO ${C.t} VALUES (${C.cols.map(x => sampleVal(c, x, r, i)).join(', ')});`).join('\n')}`);

  add('xuly', 'xuly.cs', 'Câu 2 · Lớp kết nối xuly.cs', 'Mở xuly.cs, Ctrl+A rồi dán đè toàn bộ.',
`using System;
using System.Data;
using System.Data.SqlClient;

namespace ${ns}
{
    public class xuly
    {
        SqlConnection con;

        // 1. Hàm mở kết nối (0.5 điểm)
        private void connect()
        {
            con = new SqlConnection(@"Data Source=(LocalDB)\\MSSQLLocalDB;AttachDbFilename=|DataDirectory|\\${c.db}.mdf;Integrated Security=True");
            con.Open();
        }

        // 2. Hàm đóng kết nối (0.5 điểm)
        private void close_connect()
        {
            if (con.State == ConnectionState.Open)
                con.Close();
        }

        // 3. Hàm lấy dữ liệu: truyền vào câu SQL, trả về bảng (0.5 điểm)
        public DataTable GetData(string q)
        {
            DataTable dt = new DataTable();
            try
            {
                connect();
                SqlDataAdapter da = new SqlDataAdapter(q, con);
                da.Fill(dt);
            }
            catch (Exception)
            {
                dt = null;
            }
            finally
            {
                close_connect();
            }
            return dt;
        }
    }
}`);

  const right = s5.map(s => `            <b>${s.label}: </b>
            <asp:Label ID="${s.id}" runat="server"></asp:Label>
            <br />`).join('\n') + (c.login ? `
            <h4>Thông tin đăng nhập</h4>
            Tên đăng nhập: <asp:TextBox ID="txtTenDN" runat="server"></asp:TextBox><br />
            Mật khẩu: <asp:TextBox ID="txtMatKhau" runat="server" TextMode="Password"></asp:TextBox><br />
            <asp:CheckBox ID="chkGhiNho" runat="server" Text="Ghi nhớ mật khẩu" /><br />
            <asp:Button ID="btnDangNhap" runat="server" Text="Đăng nhập" />` : '');
  add('master', `${M}.Master`, `Câu 3 · ${M}.Master`, 'Mở tab Source của file .Master, Ctrl+A rồi dán đè toàn bộ.',
`<%@ Master Language="C#" AutoEventWireup="true" CodeBehind="${M}.master.cs" Inherits="${ns}.${M}" %>

<!DOCTYPE html>

<html>
<head runat="server">
    <title>${P.title}</title>
    <style>
        .container { width: 100%; display: flex; justify-content: space-between; }
        .left  { width: 22%; border: 1px solid #ccc; padding: 10px; }
        .mid   { width: 50%; border: 1px solid #ccc; padding: 10px; }
        .right { width: 22%; border: 1px solid #ccc; padding: 10px; }
    </style>
    <asp:ContentPlaceHolder ID="head" runat="server">
    </asp:ContentPlaceHolder>
</head>
<body>
    <form id="form1" runat="server">
        <div class="container">
            <div class="left">
                <h3>${P.title}</h3>
                <asp:DataList ID="DataList1" runat="server">
                    <ItemTemplate>
                        <asp:LinkButton ID="LinkButton1" runat="server"
                            Text='<%# Eval("${P.n}") %>'
                            CommandArgument='<%# Eval("${P.k}") %>'
                            OnClick="LinkButton1_Click"></asp:LinkButton>
                    </ItemTemplate>
                </asp:DataList>
            </div>
            <div class="mid">
                <asp:ContentPlaceHolder ID="ContentPlaceHolder1" runat="server">
                </asp:ContentPlaceHolder>
            </div>
            <div class="right">
${right}
            </div>
        </div>
    </form>
</body>
</html>`);

  add('masterCs', `${M}.Master.cs`, `Câu 3 + 5 · ${M}.Master.cs`, 'Bấm mũi tên cạnh file .Master để thấy file .cs, mở ra, Ctrl+A rồi dán đè toàn bộ.',
`using System;
using System.Data;
using System.Web.UI.WebControls;

namespace ${ns}
{
    public partial class ${M} : System.Web.UI.MasterPage
    {
        xuly kn = new xuly();   // dùng lại lớp kết nối ở câu 2

        protected void Page_Load(object sender, EventArgs e)
        {
${hasVisit ? `            // Câu 5: hiện số lượt truy cập (được đếm trong Global.asax.cs)
            lblTruyCap.Text = Application["SoLuotTruyCap"].ToString();

` : ''}            if (Page.IsPostBack) return;
            string q = "select * from ${P.t}";
            try
            {
                // Câu 3: đổ ${P.label} vào DataList bên trái
                this.DataList1.DataSource = kn.GetData(q);
                this.DataList1.DataBind();
${stat ? `
                // Câu 5: ${stat.label.toLowerCase()}
                DataTable dt = kn.GetData("${stat.sql}");
                lblTong.Text = dt.Rows[0][0].ToString();
` : ''}            }
            catch (Exception ex)
            {
                Response.Write(ex.Message);
            }
        }

        // Câu 4: bấm ${P.label} → gửi mã sang trang ${PG}.aspx
        protected void LinkButton1_Click(object sender, EventArgs e)
        {
            string ma = ((LinkButton)sender).CommandArgument;
            Context.Items["ma"] = ma;
            Server.Transfer("${PG}.aspx");
        }
    }
}`);

  add('sp', `${PG}.aspx`, `Câu 4 · ${PG}.aspx`, 'Mở tab Source của trang, Ctrl+A rồi dán đè toàn bộ.',
`<%@ Page Title="" Language="C#" MasterPageFile="~/${M}.Master" AutoEventWireup="true" CodeBehind="${PG}.aspx.cs" Inherits="${ns}.${PG}" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .main { padding: 5px; text-align: center; }
        .hinhsp { width: 120px; height: 150px; transition: 0.5s; }
        .hinhsp:hover { transform: scale(1.1); }
        .gia { color: red; font-weight: 600; }
    </style>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <asp:DataList ID="DataList1" runat="server" RepeatColumns="4" RepeatDirection="Horizontal">
        <ItemTemplate>
            <div class="main">
                <asp:Image ID="Image1" runat="server" CssClass="hinhsp"
                    ImageUrl='<%# "~/img/" + Eval("${img}") %>' />
                <br />
                <b>${C.nameLabel}: </b>
                <asp:Label ID="Label1" runat="server" Text='<%# Eval("${n}") %>'></asp:Label>
                <br />
                <b>${C.info.label}: </b>
                ${infoExpr(c)}
                <br />
                <asp:Button ID="Button1" runat="server" Text="Xem chi tiết" />
            </div>
        </ItemTemplate>
    </asp:DataList>
</asp:Content>`);

  add('spCs', `${PG}.aspx.cs`, `Câu 4 · ${PG}.aspx.cs`, 'Mở file .aspx.cs của trang, Ctrl+A rồi dán đè toàn bộ.',
`using System;

namespace ${ns}
{
    public partial class ${PG} : System.Web.UI.Page
    {
        xuly kn = new xuly();

        protected void Page_Load(object sender, EventArgs e)
        {
            if (Page.IsPostBack) return;
            // Mới mở trang: hiện tất cả. Bấm ${P.label} bên trái: chỉ hiện ${C.label} của ${P.label} đó
            string q = "select * from ${C.t}";
            if (Context.Items["ma"] != null)
                q = "select * from ${C.t} where ${P.k} = '" + Context.Items["ma"] + "'";
            try
            {
                DataList1.DataSource = kn.GetData(q);
                DataList1.DataBind();
            }
            catch (Exception ex)
            {
                Response.Write(ex.Message);
            }
        }
    }
}`);

  if (hasVisit) add('glob', 'Global.asax.cs', 'Câu 5 · Global.asax.cs (đếm lượt truy cập)', 'Mở Global.asax.cs, Ctrl+A rồi dán đè toàn bộ.',
`using System;

namespace ${ns}
{
    public class Global : System.Web.HttpApplication
    {
        // Chạy 1 lần khi website khởi động: đặt bộ đếm = 0
        protected void Application_Start(object sender, EventArgs e)
        {
            Application["SoLuotTruyCap"] = 0;
        }

        // Chạy mỗi khi có 1 người mới vào web: tăng bộ đếm thêm 1
        protected void Session_Start(object sender, EventArgs e)
        {
            Session["DaVao"] = true;   // giữ phiên, để bấm F5 không bị đếm thêm
            Application.Lock();
            Application["SoLuotTruyCap"] = (int)Application["SoLuotTruyCap"] + 1;
            Application.UnLock();
        }
    }
}`);
  return out;
}

/* Phần thêm: trang chi tiết (khi đề yêu cầu bấm "Xem chi tiết" ra trang riêng) */
function genDetail(c) {
  const C = c.C, ns = c.proj, M = c.master, PG = c.page;
  const k = role(c, 'k'), n = role(c, 'n'), img = role(c, 'img');
  return [
  { key: 'ctBtn', file: `${PG}.aspx`, title: `Sửa nút trong ${PG}.aspx`, how: 'Thay dòng <asp:Button ... /> cũ bằng đoạn này.',
    code: `<asp:Button ID="Button1" runat="server" Text="Xem chi tiết"
    CommandArgument='<%# Eval("${k}") %>' OnClick="Button1_Click" />` },
  { key: 'ctBtnCs', file: `${PG}.aspx.cs`, title: `Thêm hàm vào ${PG}.aspx.cs`, how: 'Dán hàm này ngay dưới hàm Page_Load (trong class). Thêm using System.Web.UI.WebControls; ở đầu file.',
    code: `protected void Button1_Click(object sender, EventArgs e)
{
    Context.Items["mact"] = ((Button)sender).CommandArgument;
    Server.Transfer("ChiTiet.aspx");
}` },
  { key: 'ct', file: 'ChiTiet.aspx', title: 'Trang ChiTiet.aspx', how: 'Add → Web Form with Master Page tên ChiTiet, chọn master, rồi dán đè toàn bộ.',
    code: `<%@ Page Title="" Language="C#" MasterPageFile="~/${M}.Master" AutoEventWireup="true" CodeBehind="ChiTiet.aspx.cs" Inherits="${ns}.ChiTiet" %>
<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <asp:DataList ID="DataList1" runat="server">
        <ItemTemplate>
            <asp:Image ID="Image1" runat="server" Width="220px"
                ImageUrl='<%# "~/img/" + Eval("${img}") %>' />
            <h3><%# Eval("${n}") %></h3>
            <b>${C.info.label}: </b>${infoExpr(c)}
        </ItemTemplate>
    </asp:DataList>
</asp:Content>` },
  { key: 'ctCs', file: 'ChiTiet.aspx.cs', title: 'ChiTiet.aspx.cs', how: 'Dán đè toàn bộ.',
    code: `using System;

namespace ${ns}
{
    public partial class ChiTiet : System.Web.UI.Page
    {
        xuly kn = new xuly();

        protected void Page_Load(object sender, EventArgs e)
        {
            if (Context.Items["mact"] == null) return;
            string q = "select * from ${C.t} where ${k} = '" + Context.Items["mact"] + "'";
            DataList1.DataSource = kn.GetData(q);
            DataList1.DataBind();
        }
    }
}` }];
}

const API = { DECKS, fresh, gen, genDetail, s5items, role, colName, infoExpr, sampleVal };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.GEN = API;
})(this);

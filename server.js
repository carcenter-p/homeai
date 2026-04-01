<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Home AI Studio Pro</title>
  <style>
    :root{
      --bg:#f6f4ef;
      --card:#ffffff;
      --line:#e7dfd2;
      --text:#111827;
      --muted:#6b7280;
      --green:#174c34;
      --green-2:#1f6a48;
      --gold:#c7a24a;
      --blue:#2f6fed;
      --soft:#f3eee4;
      --shadow:0 16px 40px rgba(17,24,39,.08);
      --radius:24px;
    }
    *{box-sizing:border-box}
    body{
      margin:0;
      font-family:Arial,Helvetica,sans-serif;
      background:linear-gradient(180deg,#faf8f3 0%, #f2ede4 100%);
      color:var(--text);
    }
    .topbar{
      height:78px;
      display:flex;
      align-items:center;
      justify-content:space-between;
      padding:0 24px;
      background:rgba(255,255,255,.8);
      backdrop-filter:blur(12px);
      border-bottom:1px solid rgba(0,0,0,.05);
      position:sticky;
      top:0;
      z-index:10;
    }
    .brand{display:flex;align-items:center;gap:14px}
    .brand-icon{
      width:48px;height:48px;border-radius:16px;
      background:linear-gradient(135deg,var(--green),var(--gold));
      display:grid;place-items:center;font-size:24px;color:#fff;
      box-shadow:var(--shadow)
    }
    .brand h1{margin:0;font-size:26px}
    .brand p{margin:2px 0 0;color:var(--muted);font-size:13px}
    .top-actions{display:flex;gap:10px;align-items:center}
    .btn{
      border:none;
      border-radius:999px;
      padding:12px 18px;
      cursor:pointer;
      font-size:14px;
      font-weight:700;
      transition:.18s;
    }
    .btn:hover{transform:translateY(-1px)}
    .btn-outline{background:#fff;border:1px solid var(--line);color:var(--text)}
    .btn-main{background:linear-gradient(135deg,var(--green),var(--green-2));color:#fff}
    .layout{
      max-width:1480px;
      margin:22px auto;
      padding:0 18px 26px;
      display:grid;
      grid-template-columns:300px 1fr 360px;
      gap:18px;
    }
    .panel{
      background:rgba(255,255,255,.88);
      border:1px solid rgba(0,0,0,.05);
      border-radius:var(--radius);
      box-shadow:var(--shadow);
      overflow:hidden;
    }
    .section{padding:18px}
    .section + .section{border-top:1px solid var(--line)}
    .kicker{
      font-size:11px;
      font-weight:700;
      color:var(--muted);
      letter-spacing:.08em;
      text-transform:uppercase;
      margin-bottom:10px;
    }
    .label{display:block;font-size:13px;font-weight:700;margin-bottom:6px}
    .input,.select,.textarea{
      width:100%;
      border:1px solid var(--line);
      background:#fff;
      border-radius:14px;
      padding:12px 14px;
      font-size:14px;
      outline:none;
    }
    .textarea{min-height:110px;resize:vertical}
    .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
    .toggle-row,.row{display:flex;align-items:center;gap:10px}
    .toggle-row{justify-content:space-between}
    .pill-group{display:flex;gap:8px;flex-wrap:wrap}
    .pill{
      border:1px solid var(--line);
      background:#fff;
      color:var(--muted);
      border-radius:999px;
      padding:8px 12px;
      font-size:12px;
      cursor:pointer;
      font-weight:700;
    }
    .pill.active{background:var(--green);color:#fff;border-color:var(--green)}
    .catalog-grid{
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:10px;
      margin-top:12px;
    }
    .cat-card{
      border:1px solid var(--line);
      background:#fff;
      border-radius:18px;
      overflow:hidden;
      cursor:grab;
      transition:.16s;
    }
    .cat-card:hover{transform:translateY(-2px);box-shadow:var(--shadow)}
    .cat-img{
      height:88px;
      background:linear-gradient(135deg,#f8f2e7,#ece5d8);
      display:grid;place-items:center;
      font-size:30px;
    }
    .cat-body{padding:10px}
    .cat-name{font-size:13px;font-weight:800}
    .cat-cost{font-size:12px;color:var(--muted);margin-top:4px}
    .workspace{
      min-height:840px;
      display:flex;
      flex-direction:column;
    }
    .workspace-head{
      padding:18px 20px;
      border-bottom:1px solid var(--line);
      display:flex;
      justify-content:space-between;
      align-items:center;
      gap:16px;
    }
    .workspace-title{font-size:22px;font-weight:800}
    .workspace-sub{font-size:13px;color:var(--muted);margin-top:4px}
    .hero-kpis{display:flex;gap:10px;flex-wrap:wrap}
    .kpi{
      background:var(--soft);
      border-radius:16px;
      padding:10px 14px;
      min-width:96px;
      text-align:center;
    }
    .kpi .v{font-size:20px;font-weight:800;color:var(--green)}
    .kpi .k{font-size:11px;color:var(--muted);margin-top:3px}
    .tabs{
      display:flex;
      gap:6px;
      padding:12px 18px 0;
      flex-wrap:wrap;
    }
    .tab{
      border:none;background:#fff;border:1px solid var(--line);
      border-radius:999px;padding:10px 14px;font-weight:700;
      color:var(--muted);cursor:pointer;
    }
    .tab.active{background:var(--green);color:#fff;border-color:var(--green)}
    .tab-pane{display:none}
    .tab-pane.active{display:block}
    .canvas-shell{padding:18px}
    .canvas-toolbar{
      display:flex;justify-content:space-between;align-items:center;
      margin-bottom:12px;gap:12px;flex-wrap:wrap;
    }
    .canvas{
      width:100%;
      aspect-ratio:16/10;
      background:
        linear-gradient(rgba(0,0,0,.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,0,0,.045) 1px, transparent 1px),
        #f2f5fb;
      background-size:36px 36px,36px 36px,auto;
      border-radius:26px;
      border:1px solid var(--line);
      position:relative;
      overflow:hidden;
      box-shadow:inset 0 0 0 10px #fff;
    }
    .canvas-inner{
      position:absolute;inset:26px;
      background:#fff;
      border:7px solid #0f172a;
      border-radius:18px;
      overflow:hidden;
    }
    .canvas-image{
      position:absolute;inset:0;width:100%;height:100%;
      object-fit:contain;opacity:.32;display:none;
    }
    .canvas-image.show{display:block}
    .canvas-item{
      position:absolute;
      min-width:56px;min-height:56px;
      border-radius:18px;
      background:rgba(255,255,255,.94);
      border:2px solid transparent;
      box-shadow:0 6px 20px rgba(17,24,39,.12);
      display:flex;align-items:center;justify-content:center;
      flex-direction:column;
      user-select:none;
      cursor:grab;
    }
    .canvas-item.selected{border-color:var(--blue)}
    .canvas-item .icon{font-size:28px;pointer-events:none}
    .canvas-item .txt{font-size:11px;color:var(--muted);font-weight:700;pointer-events:none}
    .window-top,.window-left,.door-bottom{
      position:absolute;background:#dbeafe;border:4px solid #60a5fa;border-radius:999px;
    }
    .window-top{top:-8px;right:120px;width:180px;height:14px}
    .window-left{top:90px;left:-8px;width:14px;height:150px}
    .door-bottom{bottom:-8px;left:120px;width:86px;height:14px;background:#e5e7eb;border-color:#9ca3af}
    .drop-hint{
      position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
      background:rgba(255,255,255,.9);
      border:1px dashed var(--line);
      padding:14px 18px;border-radius:18px;color:var(--muted);font-weight:700;
      pointer-events:none;
    }
    .upload-box{
      border:2px dashed var(--line);
      border-radius:20px;
      background:var(--soft);
      padding:16px;
      text-align:center;
    }
    .upload-box img{
      max-width:100%;max-height:160px;border-radius:14px;margin-top:12px;display:none;
    }
    .upload-box img.show{display:block}
    .style-grid{
      display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;
    }
    .style-card{
      border:1px solid var(--line);
      border-radius:18px;
      background:#fff;
      overflow:hidden;
      cursor:pointer;
      transition:.16s;
    }
    .style-card.active{outline:3px solid rgba(23,76,52,.16);border-color:var(--green)}
    .style-thumb{
      aspect-ratio:4/3;
      background:linear-gradient(135deg,#eaddc8,#d6e5ea);
      display:grid;place-items:center;
      font-size:28px;
    }
    .style-name{padding:10px 12px;font-weight:800;font-size:13px}
    .money-box{
      background:linear-gradient(135deg,#101827,#1e3a5f);
      color:#fff;border-radius:22px;padding:16px;margin-top:10px;
    }
    .money-box .big{font-size:32px;font-weight:800;margin:4px 0 10px}
    .money-row{display:flex;justify-content:space-between;font-size:13px;margin-top:8px}
    .result-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:18px}
    .result-card{
      border:1px solid var(--line);border-radius:22px;background:#fff;overflow:hidden;
    }
    .result-card h3{margin:0;padding:14px 16px;border-bottom:1px solid var(--line);font-size:16px}
    .result-media{
      aspect-ratio:4/3;background:linear-gradient(135deg,#ebe4d6,#dbe7f8);
      display:grid;place-items:center;color:var(--muted);font-weight:700;
    }
    .result-media img{width:100%;height:100%;object-fit:cover}
    .projects-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:18px}
    .project-card{border:1px solid var(--line);border-radius:22px;background:#fff;padding:16px}
    .project-title{font-size:16px;font-weight:800}
    .project-meta{font-size:13px;color:var(--muted);margin-top:6px;line-height:1.7}
    .badge{
      display:inline-block;margin-top:10px;padding:6px 10px;border-radius:999px;
      background:#ecfdf5;color:#166534;font-size:11px;font-weight:800;
    }
    .small{font-size:12px;color:var(--muted)}
    .hidden{display:none!important}
    .toast{
      position:fixed;left:20px;bottom:20px;z-index:20;
      background:#111827;color:#fff;padding:14px 18px;border-radius:16px;
      box-shadow:var(--shadow);display:none;font-weight:700
    }
    .loading{
      position:fixed;inset:0;background:rgba(17,24,39,.42);display:none;
      align-items:center;justify-content:center;z-index:30;backdrop-filter:blur(6px)
    }
    .loading.show{display:flex}
    .loading-card{
      background:#fff;border-radius:28px;padding:28px 26px;min-width:320px;text-align:center;
      box-shadow:var(--shadow)
    }
    .spinner{
      width:52px;height:52px;border-radius:50%;
      border:5px solid #e5e7eb;border-top-color:var(--green);
      margin:0 auto 16px;animation:spin .8s linear infinite
    }
    @keyframes spin{to{transform:rotate(360deg)}}
    @media (max-width:1200px){
      .layout{grid-template-columns:280px 1fr}
      .right-panel{grid-column:1/-1}
    }
    @media (max-width:900px){
      .layout{grid-template-columns:1fr}
      .result-grid,.projects-grid,.style-grid,.catalog-grid,.grid2,.grid3{grid-template-columns:1fr}
      .topbar{height:auto;padding:16px;gap:12px;flex-wrap:wrap}
    }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="brand">
      <div class="brand-icon">🏠</div>
      <div>
        <h1>Home AI Studio Pro</h1>
        <p>עיצוב פנים חכם מבוסס AI</p>
      </div>
    </div>
    <div class="top-actions">
      <button class="btn btn-outline" id="saveBtn">💾 שמור</button>
      <button class="btn btn-outline" id="exportBtn">📤 ייצוא</button>
      <button class="btn btn-main" id="generateTopBtn">✨ צור עיצוב AI</button>
    </div>
  </div>

  <div class="layout">
    <aside class="panel">
      <div class="section">
        <div class="kicker">פרויקט</div>
        <label class="label">שם הפרויקט</label>
        <input class="input" id="projectName" value="הדירה שלי" />
        <div class="grid2" style="margin-top:10px">
          <div>
            <label class="label">סוג חדר</label>
            <select class="select" id="roomType">
              <option value="living">סלון</option>
              <option value="bedroom">חדר שינה</option>
              <option value="kitchen">מטבח</option>
              <option value="bathroom">אמבטיה</option>
              <option value="exterior">חזית</option>
            </select>
          </div>
          <div>
            <label class="label">סגנון</label>
            <select class="select" id="styleSelect">
              <option value="modern">מודרני</option>
              <option value="minimal">מינימליסטי</option>
              <option value="classic">קלאסי</option>
              <option value="luxury">יוקרתי</option>
              <option value="scandinavian">סקנדינבי</option>
              <option value="industrial">תעשייתי</option>
            </select>
          </div>
        </div>
      </div>

      <div class="section">
        <div class="kicker">כלי עבודה</div>
        <div class="pill-group">
          <button class="pill active" id="modeSelect">✋ בחירה</button>
          <button class="pill" id="modeMove">🪄 הזזה</button>
          <button class="pill" id="modeDraw">🧱 קירות</button>
        </div>
        <div class="small" style="margin-top:10px">גרור פריטים מהקטלוג לחדר.</div>
      </div>

      <div class="section">
        <div class="kicker">קטלוג פריטים</div>
        <input class="input" id="searchInput" placeholder="🔍 חיפוש..." />
        <div class="pill-group" style="margin-top:10px" id="categoryPills"></div>
        <div class="catalog-grid" id="catalogGrid"></div>
      </div>
    </aside>

    <main class="panel workspace">
      <div class="workspace-head">
        <div>
          <div class="workspace-title">קנבס עיצוב מציאותי</div>
          <div class="workspace-sub">העלה תמונה, בחר סגנון, וגרור פריטים לתוך החדר.</div>
        </div>
        <div class="hero-kpis">
          <div class="kpi"><div class="v" id="kpiItems">0</div><div class="k">פריטים</div></div>
          <div class="kpi"><div class="v" id="kpiArea">40</div><div class="k">מ"ר</div></div>
          <div class="kpi"><div class="v" id="kpiBudget">₪0</div><div class="k">תקציב</div></div>
        </div>
      </div>

      <div class="tabs">
        <button class="tab active" data-tab="studio">🎨 סטודיו</button>
        <button class="tab" data-tab="results">🖼 תוצאות</button>
        <button class="tab" data-tab="projects">📁 פרויקטים</button>
      </div>

      <div class="tab-pane active" id="tab-studio">
        <div class="canvas-shell">
          <div class="canvas-toolbar">
            <div class="row">
              <label class="btn btn-outline" style="display:inline-flex;align-items:center;gap:8px">
                📷 העלה תמונה
                <input type="file" id="imageInput" accept="image/*" hidden />
              </label>
              <button class="btn btn-outline" id="removeImageBtn">הסר תמונה</button>
            </div>
            <div class="row">
              <button class="btn btn-outline" id="zoomOutBtn">－</button>
              <div class="small" id="zoomText">100%</div>
              <button class="btn btn-outline" id="zoomInBtn">＋</button>
            </div>
          </div>

          <div class="canvas" id="canvas">
            <div class="canvas-inner" id="room">
              <div class="window-top"></div>
              <div class="window-left"></div>
              <div class="door-bottom"></div>
              <img class="canvas-image" id="roomImage" alt="" />
              <div class="drop-hint" id="dropHint">גרור פריטים מהקטלוג לתוך החדר</div>
            </div>
          </div>
        </div>
      </div>

      <div class="tab-pane" id="tab-results">
        <div class="result-grid">
          <div class="result-card">
            <h3>לפני</h3>
            <div class="result-media" id="beforeWrap">
              <span id="beforePlaceholder">לא הועלתה תמונה עדיין</span>
              <img id="beforeImage" class="hidden" alt="" />
            </div>
          </div>
          <div class="result-card">
            <h3>אחרי</h3>
            <div class="result-media" id="afterWrap">
              <span id="afterPlaceholder">עדיין לא נוצר עיצוב</span>
              <img id="afterImage" class="hidden" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div class="tab-pane" id="tab-projects">
        <div class="projects-grid" id="projectsGrid"></div>
      </div>
    </main>

    <aside class="panel right-panel">
      <div class="section">
        <div class="kicker">השראת סגנון</div>
        <div class="style-grid" id="styleGrid"></div>
      </div>

      <div class="section">
        <div class="kicker">תמונת רקע</div>
        <div class="upload-box">
          <div>העלה תמונה של החדר שלך</div>
          <img id="thumbImage" alt="" />
        </div>
      </div>

      <div class="section">
        <div class="kicker">AI</div>
        <label class="label">תיאור עיצוב</label>
        <textarea class="textarea" id="promptInput" placeholder="כתוב תיאור לעיצוב..."></textarea>

        <div class="grid3" style="margin-top:12px">
          <div>
            <label class="label">עוצמת שינוי</label>
            <input class="input" id="changeStrength" type="number" value="70" min="0" max="100" />
          </div>
          <div>
            <label class="label">רוחב חדר</label>
            <input class="input" id="roomWidth" type="number" value="8" />
          </div>
          <div>
            <label class="label">אורך חדר</label>
            <input class="input" id="roomHeight" type="number" value="5" />
          </div>
        </div>

        <div style="margin-top:12px">
          <div class="toggle-row"><span>שמור מבנה קירות</span><input type="checkbox" id="keepStructure" checked /></div>
          <div class="toggle-row" style="margin-top:8px"><span>איכות גבוהה</span><input type="checkbox" id="hdMode" checked /></div>
          <div class="toggle-row" style="margin-top:8px"><span>דיוק גבוה</span><input type="checkbox" id="precisionMode" checked /></div>
        </div>

        <button class="btn btn-main" id="generateBtn" style="width:100%;margin-top:14px">✨ צור עיצוב AI</button>
      </div>

      <div class="section">
        <div class="kicker">תקציב</div>
        <div class="money-box">
          <div class="small" style="color:#cbd5e1">סך עלות משוערת</div>
          <div class="big" id="totalBudget">₪0</div>
          <div class="money-row"><span>עלות בנייה</span><strong id="buildCost">₪0</strong></div>
          <div class="money-row"><span>עלות פריטים</span><strong id="itemsCost">₪0</strong></div>
        </div>
      </div>
    </aside>
  </div>

  <div class="toast" id="toast"></div>

  <div class="loading" id="loading">
    <div class="loading-card">
      <div class="spinner"></div>
      <div style="font-size:20px;font-weight:800">יוצר עיצוב...</div>
      <div class="small" style="margin-top:8px">הבקשה נשלחה לשרת ה-AI</div>
    </div>
  </div>

<script>
const CATALOG = [
  {type:"sofa", name:"ספה", cost:8200, icon:"🛋️", category:"furniture"},
  {type:"bed", name:"מיטה", cost:6500, icon:"🛏️", category:"furniture"},
  {type:"armchair", name:"כורסא", cost:3200, icon:"🪑", category:"furniture"},
  {type:"table", name:"שולחן קפה", cost:2450, icon:"🪵", category:"furniture"},
  {type:"wardrobe", name:"ארון", cost:5800, icon:"🚪", category:"furniture"},
  {type:"desk", name:"שולחן עבודה", cost:3400, icon:"💼", category:"furniture"},
  {type:"tv", name:"מזנון TV", cost:4200, icon:"📺", category:"furniture"},
  {type:"carpet", name:"שטיח", cost:1800, icon:"🧶", category:"decor"},
  {type:"kitchen", name:"שיש מטבח", cost:18000, icon:"🍽️", category:"kitchen"},
  {type:"island", name:"אי מטבח", cost:9500, icon:"🍳", category:"kitchen"},
  {type:"bath_tub", name:"אמבטיה", cost:5800, icon:"🛁", category:"bath"},
  {type:"sink", name:"כיור", cost:1200, icon:"🚿", category:"bath"},
  {type:"plant", name:"צמח", cost:420, icon:"🪴", category:"decor"},
  {type:"lamp", name:"מנורה", cost:950, icon:"💡", category:"decor"},
];

const STYLES = [
  {key:"modern", name:"מודרני", icon:"✨"},
  {key:"minimal", name:"מינימליסטי", icon:"◻️"},
  {key:"classic", name:"קלאסי", icon:"🏛️"},
  {key:"luxury", name:"יוקרתי", icon:"💎"},
  {key:"scandinavian", name:"סקנדינבי", icon:"❄️"},
  {key:"industrial", name:"תעשייתי", icon:"🏭"},
];

const demoProjects = [
  {name:"Luxury Apartment", room:"Living Room", style:"Modern", status:"מוכן"},
  {name:"Studio Redesign", room:"Bedroom", style:"Minimal", status:"בבניית תוצאה"},
  {name:"Kitchen Renovation", room:"Kitchen", style:"Luxury", status:"טיוטה"},
];

const state = {
  zoom: 100,
  style: "modern",
  roomType: "living",
  category: "all",
  search: "",
  uploadedImage: "",
  generatedImage: "",
  items: [],
  selectedId: null
};

const els = {
  styleGrid: document.getElementById("styleGrid"),
  categoryPills: document.getElementById("categoryPills"),
  catalogGrid: document.getElementById("catalogGrid"),
  room: document.getElementById("room"),
  roomImage: document.getElementById("roomImage"),
  thumbImage: document.getElementById("thumbImage"),
  imageInput: document.getElementById("imageInput"),
  removeImageBtn: document.getElementById("removeImageBtn"),
  searchInput: document.getElementById("searchInput"),
  dropHint: document.getElementById("dropHint"),
  promptInput: document.getElementById("promptInput"),
  generateBtn: document.getElementById("generateBtn"),
  generateTopBtn: document.getElementById("generateTopBtn"),
  loading: document.getElementById("loading"),
  toast: document.getElementById("toast"),
  afterImage: document.getElementById("afterImage"),
  afterPlaceholder: document.getElementById("afterPlaceholder"),
  beforeImage: document.getElementById("beforeImage"),
  beforePlaceholder: document.getElementById("beforePlaceholder"),
  projectsGrid: document.getElementById("projectsGrid"),
  projectName: document.getElementById("projectName"),
  roomType: document.getElementById("roomType"),
  styleSelect: document.getElementById("styleSelect"),
  roomWidth: document.getElementById("roomWidth"),
  roomHeight: document.getElementById("roomHeight"),
  kpiItems: document.getElementById("kpiItems"),
  kpiArea: document.getElementById("kpiArea"),
  kpiBudget: document.getElementById("kpiBudget"),
  totalBudget: document.getElementById("totalBudget"),
  itemsCost: document.getElementById("itemsCost"),
  buildCost: document.getElementById("buildCost"),
  zoomText: document.getElementById("zoomText"),
};

function fmt(n){return "₪" + Number(n || 0).toLocaleString("he-IL")}
function toast(msg){
  els.toast.textContent = msg;
  els.toast.style.display = "block";
  setTimeout(()=>els.toast.style.display="none", 2400);
}
function setLoading(v){els.loading.classList.toggle("show", v)}

function renderStyles(){
  els.styleGrid.innerHTML = STYLES.map(s => `
    <div class="style-card ${state.style===s.key ? "active" : ""}" data-style="${s.key}">
      <div class="style-thumb">${s.icon}</div>
      <div class="style-name">${s.name}</div>
    </div>
  `).join("");
  els.styleGrid.querySelectorAll(".style-card").forEach(card=>{
    card.onclick = ()=>{
      state.style = card.dataset.style;
      els.styleSelect.value = state.style;
      renderStyles();
    };
  });
}

function renderCategories(){
  const cats = [
    {key:"all", name:"הכל"},
    {key:"furniture", name:"ריהוט"},
    {key:"kitchen", name:"מטבח"},
    {key:"bath", name:"אמבטיה"},
    {key:"decor", name:"עיצוב"},
  ];
  els.categoryPills.innerHTML = cats.map(c => `
    <button class="pill ${state.category===c.key ? "active" : ""}" data-cat="${c.key}">${c.name}</button>
  `).join("");
  els.categoryPills.querySelectorAll(".pill").forEach(btn=>{
    btn.onclick = ()=>{
      state.category = btn.dataset.cat;
      renderCategories();
      renderCatalog();
    };
  });
}

function renderCatalog(){
  const q = state.search.trim().toLowerCase();
  const list = CATALOG.filter(i => {
    return (state.category==="all" || i.category===state.category) &&
      i.name.toLowerCase().includes(q);
  });
  els.catalogGrid.innerHTML = list.map(item => `
    <div class="cat-card" draggable="true" data-type="${item.type}">
      <div class="cat-img">${item.icon}</div>
      <div class="cat-body">
        <div class="cat-name">${item.name}</div>
        <div class="cat-cost">${fmt(item.cost)}</div>
      </div>
    </div>
  `).join("");
  els.catalogGrid.querySelectorAll(".cat-card").forEach(card=>{
    card.addEventListener("dragstart", e=>{
      e.dataTransfer.setData("type", card.dataset.type);
    });
    card.onclick = ()=>{
      const item = CATALOG.find(x=>x.type===card.dataset.type);
      addItem(item, 100 + Math.random()*320, 120 + Math.random()*220);
    };
  });
}

function addItem(item, x, y){
  const obj = {
    id: Math.random().toString(36).slice(2),
    ...item,
    x, y
  };
  state.items.push(obj);
  renderItems();
  updateBudget();
}

function renderItems(){
  els.room.querySelectorAll(".canvas-item").forEach(n=>n.remove());
  state.items.forEach(item=>{
    const div = document.createElement("div");
    div.className = "canvas-item" + (state.selectedId===item.id ? " selected" : "");
    div.style.left = item.x + "px";
    div.style.top = item.y + "px";
    div.innerHTML = `<div class="icon">${item.icon}</div><div class="txt">${item.name}</div>`;
    div.onclick = (e)=>{
      e.stopPropagation();
      state.selectedId = item.id;
      renderItems();
    };
    enableDrag(div, item);
    els.room.appendChild(div);
  });
  els.dropHint.classList.toggle("hidden", state.items.length > 0);
  els.kpiItems.textContent = state.items.length;
}

function enableDrag(el, item){
  let startX=0, startY=0, baseX=0, baseY=0, dragging=false;
  el.addEventListener("mousedown", (e)=>{
    dragging=true;
    startX=e.clientX; startY=e.clientY;
    baseX=item.x; baseY=item.y;
    document.body.style.userSelect="none";
  });
  window.addEventListener("mousemove", (e)=>{
    if(!dragging) return;
    item.x = Math.max(10, baseX + (e.clientX - startX));
    item.y = Math.max(10, baseY + (e.clientY - startY));
    el.style.left = item.x + "px";
    el.style.top = item.y + "px";
  });
  window.addEventListener("mouseup", ()=>{
    dragging=false;
    document.body.style.userSelect="";
  });
}

function updateBudget(){
  const itemsCost = state.items.reduce((s,i)=>s + i.cost, 0);
  const area = Number(els.roomWidth.value || 0) * Number(els.roomHeight.value || 0);
  const buildCost = area * 4500;
  const total = itemsCost + buildCost;
  els.kpiArea.textContent = String(area);
  els.kpiBudget.textContent = fmt(total);
  els.totalBudget.textContent = fmt(total);
  els.itemsCost.textContent = fmt(itemsCost);
  els.buildCost.textContent = fmt(buildCost);
}

function renderProjects(){
  els.projectsGrid.innerHTML = demoProjects.map(p=>`
    <div class="project-card">
      <div class="project-title">${p.name}</div>
      <div class="project-meta">${p.room} • ${p.style}</div>
      <span class="badge">${p.status}</span>
    </div>
  `).join("");
}

function setupTabs(){
  document.querySelectorAll(".tab").forEach(btn=>{
    btn.onclick = ()=>{
      document.querySelectorAll(".tab").forEach(b=>b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach(p=>p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    };
  });
}

async function generateAI(){
  if(!state.uploadedImage){
    toast("צריך קודם להעלות תמונה של החדר");
    return;
  }
  const prompt = els.promptInput.value.trim();
  if(!prompt){
    toast("יש לכתוב תיאור לעיצוב");
    return;
  }

  setLoading(true);
  try{
    const res = await fetch("/api/ai/generate",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        image: state.uploadedImage,
        prompt,
        roomType: els.roomType.value,
        style: state.style,
        keepStructure: document.getElementById("keepStructure").checked,
        hdMode: document.getElementById("hdMode").checked,
        precisionMode: document.getElementById("precisionMode").checked
      })
    });
    const data = await res.json();
    if(!res.ok || !data.ok){
      throw new Error(data.error || "AI request failed");
    }

    let tries = 0;
    const timer = setInterval(async ()=>{
      tries++;
      const r = await fetch("/api/ai/result/" + data.id);
      const result = await r.json();
      if(result.status === "succeeded"){
        clearInterval(timer);
        setLoading(false);
        const out = Array.isArray(result.output) ? result.output[0] : result.output;
        state.generatedImage = out;
        els.afterImage.src = out;
        els.afterImage.classList.remove("hidden");
        els.afterPlaceholder.classList.add("hidden");
        document.querySelector('[data-tab="results"]').click();
        toast("העיצוב נוצר בהצלחה");
      }else if(result.status === "failed" || result.status === "canceled"){
        clearInterval(timer);
        setLoading(false);
        throw new Error(result.error || "AI generation failed");
      }else if(tries >= 60){
        clearInterval(timer);
        setLoading(false);
        toast("הבקשה מתעכבת, נסה שוב בעוד רגע");
      }
    }, 2500);

  }catch(err){
    setLoading(false);
    toast("שגיאה: " + err.message);
    console.error(err);
  }
}

function bindEvents(){
  els.searchInput.oninput = e=>{
    state.search = e.target.value || "";
    renderCatalog();
  };
  els.roomType.onchange = e=> state.roomType = e.target.value;
  els.styleSelect.onchange = e=> { state.style = e.target.value; renderStyles(); };
  els.roomWidth.oninput = updateBudget;
  els.roomHeight.oninput = updateBudget;

  els.imageInput.onchange = e=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = ()=>{
      state.uploadedImage = reader.result;
      els.roomImage.src = reader.result;
      els.roomImage.classList.add("show");
      els.thumbImage.src = reader.result;
      els.thumbImage.classList.add("show");
      els.beforeImage.src = reader.result;
      els.beforeImage.classList.remove("hidden");
      els.beforePlaceholder.classList.add("hidden");
      toast("התמונה נטענה בהצלחה");
    };
    reader.readAsDataURL(file);
  };

  els.removeImageBtn.onclick = ()=>{
    state.uploadedImage = "";
    els.roomImage.classList.remove("show");
    els.thumbImage.classList.remove("show");
    els.beforeImage.classList.add("hidden");
    els.beforePlaceholder.classList.remove("hidden");
  };

  els.room.addEventListener("dragover", e=> e.preventDefault());
  els.room.addEventListener("drop", e=>{
    e.preventDefault();
    const type = e.dataTransfer.getData("type");
    const item = CATALOG.find(i=>i.type===type);
    if(!item) return;
    const rect = els.room.getBoundingClientRect();
    addItem(item, e.clientX - rect.left - 28, e.clientY - rect.top - 28);
  });

  els.generateBtn.onclick = generateAI;
  els.generateTopBtn.onclick = generateAI;

  document.getElementById("saveBtn").onclick = ()=>{
    localStorage.setItem("home_ai_project", JSON.stringify({
      state,
      name: els.projectName.value
    }));
    toast("הפרויקט נשמר בדפדפן");
  };

  document.getElementById("exportBtn").onclick = ()=>{
    const data = {
      projectName: els.projectName.value,
      roomType: els.roomType.value,
      style: state.style,
      items: state.items
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "home-ai-project.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  document.getElementById("zoomInBtn").onclick = ()=>{
    state.zoom = Math.min(160, state.zoom + 10);
    els.room.style.transform = `scale(${state.zoom/100})`;
    els.room.style.transformOrigin = "top right";
    els.zoomText.textContent = state.zoom + "%";
  };
  document.getElementById("zoomOutBtn").onclick = ()=>{
    state.zoom = Math.max(70, state.zoom - 10);
    els.room.style.transform = `scale(${state.zoom/100})`;
    els.room.style.transformOrigin = "top right";
    els.zoomText.textContent = state.zoom + "%";
  };
}

function init(){
  setupTabs();
  renderStyles();
  renderCategories();
  renderCatalog();
  renderProjects();
  bindEvents();
  updateBudget();
}
init();
</script>
</body>
</html>

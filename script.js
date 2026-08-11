/* =========================================================
   DATA LAYER
   Everything lives in this in-memory array. There is no
   backend here, so a page refresh resets it back to the
   seed data below. Swapping this for real persistence means
   replacing the functions in this block with calls to your
   own API (e.g. fetch('/api/news')) — the rendering code
   below does not need to change.
========================================================= */
const CATEGORIES = ["Qanunvericilik","Məhkəmə","Hüquq mühafizə","Notariat","Beynəlxalq hüquq","Analitika","Müsahibə","Vətəndaşa məlumat","Cəmiyyət"];

let newsData = [
  {id:1, category:"Qanunvericilik", title:"Mülki Məcəlləyə edilən dəyişikliklər 1 sentyabrdan qüvvəyə minəcək", summary:"Yeni müddəalar mülkiyyət hüququ və müqavilə münasibətlərinə dair bir sıra yenilikləri əhatə edir.", content:"Mülki Məcəllədə aparılan dəyişikliklər 1 sentyabr tarixindən qüvvəyə minəcək. Yeniliklər mülkiyyət hüququ, müqavilə münasibətləri və vərəsəlik məsələləri üzrə bir sıra vacib müddəaları əhatə edir. Mütəxəssislər dəyişikliklərin vətəndaşların hüquqlarının daha etibarlı müdafiəsinə xidmət edəcəyini bildirirlər.", image:"https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=1000&h=600&fit=crop", date:"11.08.2026", time:"14:20", views:5200, hero:true},
  {id:2, category:"Notariat", title:"Elektron notariat xidmətləri bölgələrdə də tətbiq olunacaq", summary:"Layihə çərçivəsində regionlarda elektron notariat məntəqələri açılacaq.", content:"Ədliyyə Nazirliyi elektron notariat xidmətlərinin regionlara da genişləndirilməsi ilə bağlı layihəyə start verib. Növbəti mərhələdə bölgələrdə yeni elektron notariat məntəqələri fəaliyyətə başlayacaq.", image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&h=150&fit=crop", date:"11.08.2026", time:"13:05", views:1800, hero:false},
  {id:3, category:"Məhkəmə", title:"Məhkəmə qərarlarının icrası üzrə statistika açıqlandı", summary:"Cari il ərzində icra olunan qərarların sayında artım müşahidə olunub.", content:"Məhkəmə-Hüquq Şurasının açıqladığı statistikaya əsasən, cari ilin əvvəlindən məhkəmə qərarlarının icra faizində əvvəlki illə müqayisədə nəzərəçarpacaq artım qeydə alınıb.", image:"https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&h=150&fit=crop", date:"11.08.2026", time:"12:40", views:2400, hero:false},
  {id:4, category:"Vətəndaşa məlumat", title:"\"ASAN Ədliyyə\" xidmətinə iki yeni bölmə əlavə olundu", summary:"Vətəndaşlar artıq bəzi ərizələri elektron qaydada təqdim edə biləcək.", content:"\"ASAN Ədliyyə\" mobil tətbiqinə iki yeni bölmə əlavə olunub. Yeniliklər sayəsində vətəndaşlar müəyyən ərizə növlərini birbaşa mobil tətbiq vasitəsilə təqdim edə biləcəklər.", image:"https://images.unsplash.com/photo-1436450412740-6b988f486c6b?w=200&h=150&fit=crop", date:"11.08.2026", time:"11:52", views:3100, hero:false},
  {id:5, category:"Beynəlxalq hüquq", title:"İkitərəfli hüquqi yardım sazişi imzalandı", summary:"Saziş cinayət və mülki işlər üzrə hüquqi əməkdaşlığı tənzimləyir.", content:"Tərəflər arasında imzalanan saziş cinayət və mülki işlər üzrə qarşılıqlı hüquqi yardımın göstərilməsi qaydalarını müəyyən edir.", image:"https://images.unsplash.com/photo-1423592707957-3b212afa6733?w=200&h=150&fit=crop", date:"10.08.2026", time:"10:47", views:1200, hero:false},
  {id:6, category:"Hüquq mühafizə", title:"Penitensiar müəssisələrdə yeni monitorinq sistemi tətbiq olunur", summary:"Sistem şəraitin beynəlxalq standartlara uyğunluğunu izləyəcək.", content:"Penitensiar müəssisələrdə saxlanılanların şəraitinin beynəlxalq standartlara uyğunluğunu izləmək məqsədilə yeni monitorinq sistemi tətbiqə başlayıb.", image:"https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=500&h=340&fit=crop", date:"10.08.2026", time:"09:31", views:2650, hero:false},
  {id:7, category:"Analitika", title:"Kommersiya mübahisələrində vasitəçilik institutu necə işləyir?", summary:"Məhkəməyəqədər həll üsulu kimi vasitəçiliyin üstünlükləri təhlil olunur.", content:"Kommersiya mübahisələrinin məhkəməyə qədər həlli üçün vasitəçilik institutu getdikcə daha çox tərəfin müraciət etdiyi mexanizmə çevrilir. Bu, həm vaxta, həm də xərclərə qənaət edir.", image:"https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=500&h=340&fit=crop", date:"10.08.2026", time:"09:02", views:980, hero:false},
  {id:8, category:"Müsahibə", title:"Baş notarius: \"Rəqəmsal xidmətlər növbələri aradan qaldırdı\"", summary:"Rəsmi açıqlamada rəqəmsal keçidin nəticələrindən danışılıb.", content:"Baş notarius müsahibəsində bildirib ki, son iki ildə həyata keçirilən rəqəmsal keçid notariat idarələrindəki növbə problemini əhəmiyyətli dərəcədə aradan qaldırıb.", image:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&h=340&fit=crop", date:"09.08.2026", time:"08:44", views:4400, hero:false},
];
let nextId = 9;

/* =========================================================
   STATE
========================================================= */
let activeCategory = "all";
let searchQuery = "";

/* =========================================================
   HELPERS
========================================================= */
function escapeHtml(str){
  const d = document.createElement('div');
  d.innerText = str;
  return d.innerHTML;
}
function sortedByDate(list){
  // newest first: since seed data is already roughly ordered, new items are
  // unshifted to the front, so this just returns the array as-is.
  return list;
}
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=> t.classList.remove('show'), 2400);
}

/* =========================================================
   PUBLIC SITE RENDERING
========================================================= */
function renderCategoryNav(){
  const ul = document.getElementById('cat-list');
  let html = `<li><a data-cat="all" class="${activeCategory==='all'?'active':''}">Əsas səhifə</a></li>`;
  CATEGORIES.forEach(c=>{
    html += `<li><a data-cat="${escapeHtml(c)}" class="${activeCategory===c?'active':''}">${escapeHtml(c)}</a></li>`;
  });
  ul.innerHTML = html;
  ul.querySelectorAll('a').forEach(a=>{
    a.addEventListener('click', ()=>{
      activeCategory = a.dataset.cat;
      clearSearch();
      renderCategoryNav();
      renderHome();
      document.getElementById('cat-list').classList.remove('open');
    });
  });

  const footerCats = document.getElementById('footerCats');
  footerCats.innerHTML = CATEGORIES.slice(0,4).map(c=>`<li><a>${escapeHtml(c)}</a></li>`).join('');
}

function currentList(){
  if(activeCategory === "all") return newsData;
  return newsData.filter(n=>n.category === activeCategory);
}

function renderTicker(){
  const items = newsData.slice(0,6);
  const html = items.map(n=>`<span data-id="${n.id}">${escapeHtml(n.title)}</span>`).join('');
  document.getElementById('tickerItems').innerHTML = html + html; // duplicated for seamless loop
  document.querySelectorAll('.ticker-items span').forEach(s=>{
    s.style.cursor='pointer';
    s.addEventListener('click', ()=> openArticle(parseInt(s.dataset.id)));
  });
}

function renderHero(){
  const list = currentList();
  const hero = list.find(n=>n.hero) || list[0];
  const heroMain = document.getElementById('heroMain');
  const heroSide = document.getElementById('heroSide');
  if(!hero){
    heroMain.innerHTML = '<div class="empty-note" style="color:#fff; padding:40px;">Bu kateqoriyada hələ xəbər yoxdur.</div>';
    heroSide.innerHTML = '';
    return;
  }
  heroMain.innerHTML = `
    <img src="${escapeHtml(hero.image)}" alt="">
    <div class="hero-overlay">
      <span class="eyebrow">${escapeHtml(hero.category)}</span>
      <h1>${escapeHtml(hero.title)}</h1>
      <span class="meta">${escapeHtml(hero.date)} · ${escapeHtml(hero.time)}</span>
    </div>`;
  heroMain.style.cursor = 'pointer';
  heroMain.onclick = ()=> openArticle(hero.id);

  const rest = list.filter(n=>n.id !== hero.id).slice(0,4);
  heroSide.innerHTML = rest.map(n=>`
    <div class="side-item" data-id="${n.id}">
      <img src="${escapeHtml(n.image)}" alt="">
      <div class="txt">
        <span class="eyebrow">${escapeHtml(n.category)}</span>
        <h3>${escapeHtml(n.title)}</h3>
        <span class="time">${escapeHtml(n.time)}</span>
      </div>
    </div>`).join('');
  heroSide.querySelectorAll('.side-item').forEach(el=> el.addEventListener('click', ()=> openArticle(parseInt(el.dataset.id))));
}

function renderGrid(){
  const list = currentList();
  const hero = list.find(n=>n.hero) || list[0];
  const rest = list.filter(n=> !hero || n.id !== hero.id).slice(0, hero ? 8 : 9).slice(0,3);
  const grid = document.getElementById('newsGrid');
  document.getElementById('gridTitle').textContent = activeCategory === 'all' ? 'Son xəbərlər' : activeCategory;
  if(rest.length === 0){
    grid.innerHTML = '<div class="empty-note">Bu kateqoriyada göstəriləcək əlavə xəbər yoxdur.</div>';
    return;
  }
  grid.innerHTML = rest.map(n=>`
    <article class="card" data-id="${n.id}">
      <img src="${escapeHtml(n.image)}" alt="">
      <div class="body">
        <span class="eyebrow">${escapeHtml(n.category)}</span>
        <h3>${escapeHtml(n.title)}</h3>
        <div class="foot"><span>${escapeHtml(n.category)}</span><span>${escapeHtml(n.time)}</span></div>
      </div>
    </article>`).join('');
  grid.querySelectorAll('.card').forEach(el=> el.addEventListener('click', ()=> openArticle(parseInt(el.dataset.id))));
}

function renderAnalysis(){
  const list = newsData.filter(n=>n.category==="Analitika").slice(0,3);
  const box = document.getElementById('analysisList');
  if(list.length===0){ box.innerHTML = '<div class="empty-note">Hələ analitik material yoxdur.</div>'; return; }
  box.innerHTML = list.map(n=>`
    <div class="analysis-item" data-id="${n.id}">
      <img src="${escapeHtml(n.image)}" alt="">
      <div>
        <span class="eyebrow">${escapeHtml(n.category)}</span>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.summary)}</p>
      </div>
    </div>`).join('');
  box.querySelectorAll('.analysis-item').forEach(el=> el.addEventListener('click', ()=> openArticle(parseInt(el.dataset.id))));
}

function renderMostRead(){
  const top = [...newsData].sort((a,b)=> b.views - a.views).slice(0,5);
  const box = document.getElementById('mostReadList');
  box.innerHTML = top.map((n,i)=>`
    <div class="rank-item" data-id="${n.id}">
      <span class="rank-num">${String(i+1).padStart(2,'0')}</span>
      <div><h4>${escapeHtml(n.title)}</h4><span class="time">${escapeHtml(n.time)}</span></div>
    </div>`).join('');
  box.querySelectorAll('.rank-item').forEach(el=> el.addEventListener('click', ()=> openArticle(parseInt(el.dataset.id))));
}

function renderHome(){
  renderHero();
  renderGrid();
  renderAnalysis();
  renderMostRead();
}

function renderAll(){
  renderCategoryNav();
  renderTicker();
  renderHome();
  renderAdminCategoryOptions();
  renderAdminTable();
}

/* =========================================================
   ARTICLE READER
========================================================= */
function openArticle(id){
  const n = newsData.find(x=>x.id===id);
  if(!n) return;
  n.views += 1; // count a read
  document.getElementById('readerCat').textContent = n.category;
  document.getElementById('readerTitle').textContent = n.title;
  document.getElementById('readerMeta').textContent = n.date + ' · ' + n.time + ' · ' + n.views + ' baxış';
  document.getElementById('readerImg').src = n.image;
  document.getElementById('readerContent').textContent = n.content;
  document.getElementById('readerOverlay').classList.add('open');
  renderMostRead(); // views changed
  renderAdminTable();
}
document.getElementById('readerClose').addEventListener('click', ()=>{
  document.getElementById('readerOverlay').classList.remove('open');
});
document.getElementById('readerOverlay').addEventListener('click', (e)=>{
  if(e.target.id === 'readerOverlay') document.getElementById('readerOverlay').classList.remove('open');
});

/* =========================================================
   SEARCH (this is the part that was previously non-functional —
   it now actually filters newsData by title/summary/content)
========================================================= */
function runSearch(query){
  searchQuery = query.trim();
  const clearBtn = document.getElementById('searchClear');
  if(searchQuery === ""){
    clearBtn.style.display = 'none';
    document.getElementById('searchResults').classList.remove('open');
    document.getElementById('homeContent').style.display = '';
    return;
  }
  clearBtn.style.display = '';
  const q = searchQuery.toLowerCase();
  const results = newsData.filter(n =>
    n.title.toLowerCase().includes(q) ||
    n.summary.toLowerCase().includes(q) ||
    n.content.toLowerCase().includes(q) ||
    n.category.toLowerCase().includes(q)
  );
  document.getElementById('homeContent').style.display = 'none';
  document.getElementById('searchResults').classList.add('open');
  document.getElementById('searchResultsTitle').textContent = `Axtarış nəticələri: "${searchQuery}" (${results.length})`;
  const list = document.getElementById('searchResultsList');
  if(results.length === 0){
    list.innerHTML = '<div class="empty-note">Heç bir nəticə tapılmadı. Başqa açar söz yoxlayın.</div>';
    return;
  }
  list.innerHTML = results.map(n=>`
    <div class="result-row" data-id="${n.id}">
      <img src="${escapeHtml(n.image)}" alt="">
      <div>
        <span class="eyebrow">${escapeHtml(n.category)}</span>
        <h3>${escapeHtml(n.title)}</h3>
      </div>
    </div>`).join('');
  list.querySelectorAll('.result-row').forEach(el=> el.addEventListener('click', ()=> openArticle(parseInt(el.dataset.id))));
}
function clearSearch(){
  document.getElementById('searchInput').value = '';
  runSearch('');
}
document.getElementById('searchInput').addEventListener('input', (e)=> runSearch(e.target.value));
document.getElementById('searchClear').addEventListener('click', clearSearch);

/* =========================================================
   MOBILE MENU
========================================================= */
document.querySelector('.menu-toggle').addEventListener('click', function(){
  document.getElementById('cat-list').classList.toggle('open');
});

/* =========================================================
   ADMIN PANEL — auth (demo only, client-side)
========================================================= */
const DEMO_USER = 'admin';
const DEMO_PASS = 'admin123';
let isLoggedIn = false;

document.getElementById('openAdminBtn').addEventListener('click', ()=>{
  document.getElementById('publicView').style.display = 'none';
  document.getElementById('adminView').style.display = 'block';
  document.getElementById('adminLogin').style.display = isLoggedIn ? 'none' : 'block';
  document.getElementById('adminDashboard').style.display = isLoggedIn ? 'block' : 'none';
});
function backToSite(){
  document.getElementById('adminView').style.display = 'none';
  document.getElementById('publicView').style.display = 'block';
}
document.getElementById('backToSiteFromLogin').addEventListener('click', backToSite);
document.getElementById('backToSiteBtn').addEventListener('click', backToSite);

document.getElementById('loginSubmit').addEventListener('click', ()=>{
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  if(u === DEMO_USER && p === DEMO_PASS){
    isLoggedIn = true;
    document.getElementById('loginError').style.display = 'none';
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminDashboard').style.display = 'block';
    renderAdminTable();
  } else {
    document.getElementById('loginError').style.display = 'block';
  }
});
document.getElementById('logoutBtn').addEventListener('click', ()=>{
  isLoggedIn = false;
  document.getElementById('loginUser').value = '';
  document.getElementById('loginPass').value = '';
  document.getElementById('adminDashboard').style.display = 'none';
  document.getElementById('adminLogin').style.display = 'block';
});

/* =========================================================
   ADMIN PANEL — add / edit / delete news
========================================================= */
function renderAdminCategoryOptions(){
  const sel = document.getElementById('fCategory');
  sel.innerHTML = CATEGORIES.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
}

function renderAdminTable(filter){
  const q = (filter || '').toLowerCase();
  const list = newsData.filter(n => !q || n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q));
  document.getElementById('newsCount').textContent = newsData.length;
  const body = document.getElementById('adminTableBody');
  if(list.length === 0){
    body.innerHTML = '<tr><td colspan="4" style="padding:20px 8px; color:var(--muted);">Nəticə tapılmadı.</td></tr>';
    return;
  }
  body.innerHTML = list.map(n=>`
    <tr>
      <td class="title-cell">${escapeHtml(n.title)}</td>
      <td><span class="tag-pill">${escapeHtml(n.category)}</span></td>
      <td>${n.views}</td>
      <td>
        <div class="row-actions">
          <button class="btn ghost small" data-edit="${n.id}">Redaktə</button>
          <button class="btn danger small" data-delete="${n.id}">Sil</button>
        </div>
      </td>
    </tr>`).join('');
  body.querySelectorAll('[data-edit]').forEach(btn=>{
    btn.addEventListener('click', ()=> startEdit(parseInt(btn.dataset.edit)));
  });
  body.querySelectorAll('[data-delete]').forEach(btn=>{
    btn.addEventListener('click', ()=> deleteNews(parseInt(btn.dataset.delete)));
  });
}
document.getElementById('adminSearch').addEventListener('input', (e)=> renderAdminTable(e.target.value));

function resetForm(){
  document.getElementById('newsForm').reset();
  document.getElementById('editId').value = '';
  document.getElementById('formTitle').textContent = 'Yeni xəbər əlavə et';
  document.getElementById('submitBtn').textContent = 'Xəbəri dərc et';
  document.getElementById('cancelEditBtn').style.display = 'none';
}

function startEdit(id){
  const n = newsData.find(x=>x.id===id);
  if(!n) return;
  document.getElementById('editId').value = n.id;
  document.getElementById('fTitle').value = n.title;
  document.getElementById('fCategory').value = n.category;
  document.getElementById('fImage').value = n.image;
  document.getElementById('fSummary').value = n.summary;
  document.getElementById('fContent').value = n.content;
  document.getElementById('fHero').checked = !!n.hero;
  document.getElementById('formTitle').textContent = 'Xəbəri redaktə et';
  document.getElementById('submitBtn').textContent = 'Dəyişiklikləri yadda saxla';
  document.getElementById('cancelEditBtn').style.display = '';
  document.querySelector('.admin-grid .panel').scrollIntoView({behavior:'smooth', block:'start'});
}
document.getElementById('cancelEditBtn').addEventListener('click', resetForm);

function deleteNews(id){
  const n = newsData.find(x=>x.id===id);
  if(!n) return;
  if(!confirm(`"${n.title}" xəbərini silmək istədiyinizə əminsiniz?`)) return;
  newsData = newsData.filter(x=>x.id!==id);
  renderAdminTable(document.getElementById('adminSearch').value);
  renderAll();
  showToast('Xəbər silindi.');
}

document.getElementById('newsForm').addEventListener('submit', function(e){
  e.preventDefault();
  const editId = document.getElementById('editId').value;
  const image = document.getElementById('fImage').value.trim() || 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop';
  const now = new Date();
  const timeStr = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');

  const payload = {
    category: document.getElementById('fCategory').value,
    title: document.getElementById('fTitle').value.trim(),
    summary: document.getElementById('fSummary').value.trim(),
    content: document.getElementById('fContent').value.trim(),
    image: image,
    hero: document.getElementById('fHero').checked,
  };

  if(editId){
    const n = newsData.find(x=>x.id===parseInt(editId));
    Object.assign(n, payload);
    showToast('Xəbər yeniləndi.');
  } else {
    if(payload.hero){ newsData.forEach(n=> n.hero = false); } // only one hero at a time
    newsData.unshift(Object.assign({id: nextId++, date: now.toLocaleDateString('az-AZ'), time: timeStr, views: 0}, payload));
    showToast('Xəbər dərc olundu.');
  }
  resetForm();
  renderAll();
});

/* =========================================================
   INIT
========================================================= */
renderAll();
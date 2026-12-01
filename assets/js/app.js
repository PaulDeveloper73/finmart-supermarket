/* FinMart Supermarket Management System — Vanilla JavaScript / Local Storage */
(() => {
  'use strict';
  const STORE_KEY = 'finmart-supermarket-v1';
  const clone = value => JSON.parse(JSON.stringify(value));
  const defaults = window.FINMART_DEFAULTS;
  let db = loadDatabase();
  let currentPage = 'dashboard';
  let pageState = { search: '', filter: 'All', page: 1, perPage: 8, sortKey: '', sortDir: 'asc' };
  let cart = [];
  let activeSettingsTab = 'Business';
  let dashboardRange = 'Last 7 Days';
  let topProductRange = 'This Month';
  let reportRange = 'This Month';
  let modalHandler = null;
  let modalReturnFocus = null;
  let notificationsRead = false;

  const navItems = [
    {label:'Dashboard',id:'dashboard',icon:'⌂'},
    {label:'POS & Sales',id:'pos',icon:'▣'},
    {label:'Products',id:'products',icon:'⬡'},
    {label:'Inventory',id:'inventory',icon:'▤'},
    {label:'Purchases',id:'purchases',icon:'🛒'},
    {label:'Suppliers',id:'suppliers',icon:'♙'},
    {label:'Customers',id:'customers',icon:'♧'},
    {label:'Employees',id:'employees',icon:'♟'},
    {label:'Expenses',id:'expenses',icon:'▧'},
    {label:'Reports',id:'reports',icon:'▥'},
    {label:'Settings',id:'settings',icon:'⚙'},
    {label:'URA eFRIS',id:'efris',icon:'▣'},
    {label:'Help & Support',id:'help',icon:'?'},
  ];

  const tableConfigs = {
    products: {
      title:'Products', subtitle:'Manage your supermarket catalogue, prices, barcodes and product details.', add:'Add Product', key:'products', singular:'Product',
      fields:[['name','Product name','text',true],['sku','SKU / Code','text',true],['barcode','Barcode','text'],['category','Category','select',true,['Groceries','Dairy','Bakery','Beverages','Household','Fresh Produce','Personal Care','Other']],['unit','Unit','select',true,['Piece','Pack','Bottle','Kg','Tray','Carton','Jerrycan','Bunch','Bar']],['price','Selling price (UGX)','number',true],['cost','Cost price (UGX)','number',true],['stock','Opening stock','number',true],['minStock','Low-stock level','number',true],['emoji','Product icon','text'],['status','Status','select',true,['Active','Inactive']]],
      columns:[['id','Product ID'],['name','Product'],['sku','SKU'],['category','Category'],['price','Selling price'],['stock','Stock'],['status','Status']]
    },
    inventory: {
      title:'Inventory Management',subtitle:'Monitor stock levels, identify reorder needs and record stock adjustments.',add:'Adjust Stock',key:'products',singular:'Stock Adjustment',
      fields:[['productId','Product','select',true],['adjustment','Adjustment quantity','number',true],['reason','Reason','select',true,['Stock Count','Damaged Goods','Return','Opening Balance','Other']],['note','Notes','text']],
      columns:[['name','Product'],['sku','SKU'],['category','Category'],['stock','Available stock'],['minStock','Reorder level'],['stockStatus','Stock status'],['price','Selling price']]
    },
    customers: {
      title:'Customers',subtitle:'Build customer relationships, review purchase activity and manage account balances.',add:'Add Customer',key:'customers',singular:'Customer',
      fields:[['name','Customer / Business name','text',true],['phone','Phone number','tel',true],['email','Email address','email'],['type','Customer type','select',true,['Retail','Wholesale']],['balance','Opening balance (UGX)','number'],['joined','Registration date','date'],['status','Status','select',true,['Active','Inactive']]],
      columns:[['id','Customer ID'],['name','Customer'],['phone','Phone'],['type','Type'],['balance','Balance'],['joined','Joined'],['status','Status']]
    },
    suppliers: {
      title:'Suppliers',subtitle:'Manage supplier contacts, outstanding balances and purchasing relationships.',add:'Add Supplier',key:'suppliers',singular:'Supplier',
      fields:[['name','Supplier / Company name','text',true],['contact','Contact person','text'],['phone','Phone number','tel',true],['email','Email address','email'],['address','Address','text'],['balance','Outstanding balance (UGX)','number'],['status','Status','select',true,['Active','Inactive']]],
      columns:[['id','Supplier ID'],['name','Supplier'],['contact','Contact person'],['phone','Phone'],['balance','Balance'],['status','Status']]
    },
    employees: {
      title:'Employees',subtitle:'Maintain staff records and manage access roles for supermarket operations.',add:'Add Employee',key:'employees',singular:'Employee',
      fields:[['name','Full name','text',true],['role','Role','select',true,['Administrator','Store Manager','Cashier','Inventory Clerk','Accountant','Supervisor']],['phone','Phone number','tel',true],['email','Email address','email'],['salary','Monthly salary (UGX)','number'],['joined','Date joined','date'],['status','Employment status','select',true,['Active','On Leave','Inactive']]],
      columns:[['id','Employee ID'],['name','Employee'],['role','Role'],['phone','Phone'],['salary','Monthly salary'],['joined','Date joined'],['status','Status']]
    },
    expenses: {
      title:'Expenses',subtitle:'Record operating expenses and keep track of payments and pending obligations.',add:'Record Expense',key:'expenses',singular:'Expense',
      fields:[['category','Expense category','select',true,['Rent','Utilities','Transport','Salaries','Maintenance','Marketing','Supplies','Other']],['description','Description','text',true],['date','Expense date','date',true],['amount','Amount (UGX)','number',true],['payment','Payment method','select',true,['Cash','Mobile Money','Bank','Card']],['status','Payment status','select',true,['Paid','Pending']]],
      columns:[['id','Expense ID'],['category','Category'],['description','Description'],['date','Date'],['amount','Amount'],['payment','Payment method'],['status','Status']]
    },
    purchases: {
      title:'Purchases',subtitle:'Track supplier orders, receiving, supplier payments and replenishment activity.',add:'Create Purchase',key:'purchases',singular:'Purchase',
      fields:[['supplier','Supplier','select',true],['date','Order date','date',true],['dueDate','Expected delivery','date'],['items','Number of line items','number',true],['amount','Purchase total (UGX)','number',true],['paid','Amount paid (UGX)','number'],['status','Purchase status','select',true,['Pending','Received','Cancelled']]],
      columns:[['id','Purchase ID'],['supplier','Supplier'],['date','Order date'],['dueDate','Expected delivery'],['items','Items'],['amount','Total amount'],['paid','Paid'],['status','Status']]
    }
  };

  function loadDatabase(){
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if(!saved) return clone(defaults);
      const parsed = JSON.parse(saved);
      const base = clone(defaults);
      Object.keys(base).forEach(k => { if(parsed[k] !== undefined) base[k] = parsed[k]; });
      return base;
    } catch(e){ console.warn('FinMart storage could not be read. Seed data loaded.',e); return clone(defaults); }
  }
  function saveDatabase(){
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
    catch(e){ toast('Storage is full or unavailable. Export a backup and clear older data.','error'); }
    const n = db.products.filter(p=>p.stock<=p.minStock).length + db.purchases.filter(p=>p.status==='Pending').length;
    const countEl = $('#notificationCount'); if(countEl){countEl.textContent=String(n);countEl.style.display=n?'grid':'none';}
    const menuEl = $('#notificationMenu'); if(menuEl) menuEl.innerHTML = notificationItems();
  }
  const $ = (sel,root=document) => root.querySelector(sel);
  const $$ = (sel,root=document) => Array.from(root.querySelectorAll(sel));
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => `${db.settings.currency || 'UGX'} ${Number(n||0).toLocaleString('en-US')}`;
  const num = n => Number(n||0).toLocaleString('en-US');
  const today = () => new Date().toISOString().slice(0,10);
  const niceDate = d => d ? new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : '—';
  const idNext = (prefix,arr) => `${prefix}-${String(Math.max(0,...arr.map(x=>Number(String(x.id||'').split('-').pop())||0))+1).padStart(5,'0')}`;
  const byId = (arr,id) => arr.find(x=>x.id===id);
  const toast = (message,type='success') => {
    const root=$('#toastRoot'); const el=document.createElement('div'); el.className=`toast ${type==='error'?'error':type==='warning'?'warning':''}`;
    const symbol=type==='error'?'✕':type==='warning'?'!':'✓';
    el.innerHTML=`<b style="font-size:15px">${symbol}</b><div><strong>${type==='error'?'Action not completed':type==='warning'?'Please note':'Success'}</strong><span>${esc(message)}</span></div>`;
    root.appendChild(el); setTimeout(()=>el.remove(),3600);
  };
  const statusClass = s => ({'Active':'active','Paid':'paid','Received':'completed','Fiscalised':'paid','In Stock':'in-stock','Low Stock':'low-stock','Out of Stock':'out-of-stock','Pending':'pending','Draft':'draft','Overdue':'overdue','Cancelled':'cancelled','On Leave':'pending','Inactive':'cancelled'}[s]||'pending');
  const statusBadge = s => `<span class="status ${statusClass(s)}">${esc(s||'Unknown')}</span>`;

  function renderSidebar(){
    $('#sidebarNav').innerHTML = navItems.map(item=>`<button class="nav-link ${currentPage===item.id?'active':''}" data-page="${item.id}"><span class="nav-icon">${item.icon}</span><span>${item.label}</span></button>`).join('')+`<button class="nav-link" data-action="logout"><span class="nav-icon" style="color:#ff5967">⇥</span><span style="color:#ff717d">Logout</span></button>`;
  }
  function setPage(page){
    if(!navItems.some(n=>n.id===page)) page='dashboard';
    currentPage=page; pageState={search:'',filter:'All',page:1,perPage:8,sortKey:'',sortDir:'asc'};
    renderSidebar(); renderPage(); closeSidebar(); closeDropdowns(); window.scrollTo({top:0,behavior:'smooth'});
  }
  function renderPage(){
    const root=$('#pageContent');
    if(currentPage==='dashboard') root.innerHTML=renderDashboard();
    else if(currentPage==='pos') root.innerHTML=renderPOS();
    else if(tableConfigs[currentPage]) root.innerHTML=renderTablePage(currentPage);
    else if(currentPage==='reports') root.innerHTML=renderReports();
    else if(currentPage==='settings') root.innerHTML=renderSettings();
    else if(currentPage==='efris') root.innerHTML=renderEFRIS();
    else if(currentPage==='help') root.innerHTML=renderHelp();
    else root.innerHTML=renderDashboard();
    bindPageFocus();
  }
  function bindPageFocus(){
    const inp=$('[data-focus-search]'); if(inp){inp.focus({preventScroll:true});inp.setSelectionRange(inp.value.length,inp.value.length);}
  }
  function totalSalesToday(){return db.transactions.filter(t=>t.type==='Sale'&&t.date===today()&&t.status!=='Cancelled').reduce((s,t)=>s+Number(t.amount||0),0);}
  function totalProfitToday(){return db.transactions.filter(t=>t.type==='Sale'&&t.date===today()&&t.status!=='Cancelled').reduce((s,t)=>s+Number(t.profit||0),0);}
  function stockStats(){const inStock=db.products.filter(p=>p.stock>p.minStock).length, low=db.products.filter(p=>p.stock>0&&p.stock<=p.minStock).length, out=db.products.filter(p=>p.stock<=0).length; return {inStock,low,out,total:db.products.length};}
  function renderDashboard(){
    const sales=totalSalesToday(), profit=totalProfitToday(), inventory=stockStats(), customerCount=db.customers.length;
    const salesRows=db.transactions.slice(0,4);
    const alertRows=[...db.products.filter(p=>p.stock<=p.minStock).sort((a,b)=>a.stock-b.stock).slice(0,2).map(p=>({kind:'danger',title:p.stock===0?'Out of Stock Alert':'Low Stock Alert',detail:`${p.name} (${p.stock} left)`,time:'Needs attention'})),...db.purchases.filter(p=>p.status==='Pending').slice(0,1).map(p=>({kind:'info',title:'Pending Purchase',detail:`Supplier: ${p.supplier}`,time:'Review order'})),...salesRows.slice(0,1).map(t=>({kind:'success',title:'Sale Completed',detail:`${t.id} - ${money(t.amount)}`,time:t.time||'Today'}))];
    const soldByProduct={};
    const topStart=new Date();topStart.setHours(0,0,0,0);topStart.setDate(topProductRange==='Last 7 Days'?topStart.getDate()-6:1);
    db.transactions.filter(t=>t.type==='Sale'&&new Date(t.date+'T00:00:00')>=topStart).forEach(t=>(t.lines||[]).forEach(line=>{soldByProduct[line.productId]=(soldByProduct[line.productId]||0)+Number(line.qty||0);}));
    const topProducts=db.products.map(p=>({...p,sold:(p.soldUnits?(topProductRange==='Last 7 Days'?Math.max(1,Math.round(p.soldUnits*.28)):p.soldUnits):0)+(soldByProduct[p.id]||0)})).filter(p=>p.sold>0).sort((a,b)=>b.sold-a.sold).slice(0,4);
    const maxSold=Math.max(1,...topProducts.map(p=>p.sold));
    return `
      <div class="dashboard-top">
        <div class="hero-banner" role="img" aria-label="FinMart supermarket banner"><button class="hero-click" data-action="start-sale" aria-label="Start new sale"></button></div>
        <div class="date-widget"><span class="date-icon">▦</span><div><strong>${new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'2-digit',year:'numeric'})}</strong><span>${new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'})}</span></div></div>
      </div>
      <div class="dashboard-kpis">
        <div class="kpi-card blue" data-watermark="↗"><div class="kpi-icon">🛒</div><div class="kpi-copy"><span>Total Sales Today</span><strong>${money(sales)}</strong><small>↑ 12.5%</small></div></div>
        <div class="kpi-card green" data-watermark="▥"><div class="kpi-icon">📦</div><div class="kpi-copy"><span>Total Products</span><strong>${num(db.products.length)}</strong><small>↑ 1.8%</small></div></div>
        <div class="kpi-card orange" data-watermark="♟"><div class="kpi-icon">👥</div><div class="kpi-copy"><span>Total Customers</span><strong>${num(customerCount)}</strong><small>↑ 6.7%</small></div></div>
        <div class="kpi-card purple" data-watermark="↗"><div class="kpi-icon">💰</div><div class="kpi-copy"><span>Total Profit Today</span><strong>${money(profit)}</strong><small>↑ 15.2%</small></div></div>
      </div>
      <div class="dashboard-mid">
        <section class="panel sales-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">▥</span>Sales Overview</div><select class="panel-select" id="salesRange"><option ${dashboardRange==='Last 7 Days'?'selected':''}>Last 7 Days</option><option ${dashboardRange==='Last 30 Days'?'selected':''}>Last 30 Days</option><option ${dashboardRange==='This Month'?'selected':''}>This Month</option></select></div><div class="chart-legend"><span><i class="legend-dot" style="background:#0866ed"></i>Sales</span><span><i class="legend-dot" style="background:#10b981"></i>Profit</span></div><div class="sales-chart">${salesChart()}</div></section>
        <section class="panel inventory-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">🛒</span>Inventory Status</div></div><div class="inventory-content"><div class="donut" style="background:conic-gradient(#10b957 0 ${inventory.total?inventory.inStock/inventory.total*100:0}%,#f4b51c ${inventory.total?inventory.inStock/inventory.total*100:0}% ${inventory.total?(inventory.inStock+inventory.low)/inventory.total*100:0}%,#ed4c57 ${inventory.total?(inventory.inStock+inventory.low)/inventory.total*100:0}% 100%)"><div class="donut-label">${inventory.total?Math.round(inventory.inStock/inventory.total*100):0}%<small>In Stock</small></div></div><div class="stock-legend"><div><i class="stock-key" style="background:#10b957"></i>In Stock<b>${num(inventory.inStock)}</b></div><div><i class="stock-key" style="background:#f4a51c"></i>Low Stock<b>${num(inventory.low)}</b></div><div><i class="stock-key" style="background:#ed4c57"></i>Out of Stock<b>${num(inventory.out)}</b></div></div></div><button class="inventory-cta" data-page="inventory">View Inventory →</button></section>
        <section class="panel quick-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">♧</span>Quick Actions</div></div><div class="quick-grid"><button class="quick-action" data-action="start-sale"><span class="qa-icon">🛒</span>New Sale (POS)</button><button class="quick-action" data-action="add-product"><span class="qa-icon">📦</span>Add Product</button><button class="quick-action" data-page="purchases"><span class="qa-icon">🚚</span>Purchase Stock</button><button class="quick-action" data-action="add-customer"><span class="qa-icon">👥</span>Add Customer</button><button class="quick-action" data-page="reports"><span class="qa-icon">▥</span>View Reports</button><button class="quick-action" data-page="settings"><span class="qa-icon">⚙</span>Settings</button></div></section>
        <div class="side-promo"><button data-action="start-sale" aria-label="Open point of sale"></button></div>
      </div>
      <div class="dashboard-bottom">
        <section class="panel bottom-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">▣</span>Recent Transactions</div><button class="panel-link" data-page="pos">View All →</button></div><div class="mini-table-wrap"><table class="mini-table"><thead><tr><th>#</th><th>Type</th><th>Amount</th><th>Payment</th><th>Time</th></tr></thead><tbody>${salesRows.concat(db.transactions.filter(t=>t.type==='Purchase').slice(0,1)).slice(0,4).map(t=>`<tr><td>${esc(t.id)}</td><td><span class="type-pill ${t.type==='Sale'?'sale':'purchase'}">${esc(t.type)}</span></td><td>${money(t.amount)}</td><td>${esc(t.payment||'—')}</td><td>${esc(t.time||niceDate(t.date))}</td></tr>`).join('')||'<tr><td colspan="5">No transactions yet</td></tr>'}</tbody></table></div></section>
        <section class="panel bottom-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">▣</span>Top Selling Products</div><select class="panel-select" id="topProductRange"><option ${topProductRange==='This Month'?'selected':''}>This Month</option><option ${topProductRange==='Last 7 Days'?'selected':''}>Last 7 Days</option></select></div><div class="top-products">${topProducts.map(p=>`<div class="top-product"><span class="product-emoji">${esc(p.emoji||'📦')}</span><span>${esc(p.name)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(4,p.sold/maxSold*100)}%"></div></div><small>${num(p.sold)} sold</small></div>`).join('')||'<div class="empty-state">No sales items recorded for this period.</div>'}</div></section>
        <section class="panel bottom-panel"><div class="panel-head"><div class="panel-title"><span class="panel-icon">▣</span>Alerts & Notifications</div><button class="panel-link" data-action="show-notifications">View All →</button></div><div class="alert-list">${alertRows.map(a=>`<div class="alert-row"><span class="alert-symbol">${a.kind==='danger'?'🔴':a.kind==='info'?'🔵':'🟢'}</span><div class="alert-copy"><strong>${esc(a.title)}</strong><span>${esc(a.detail)}</span></div><small>${esc(a.time)}</small></div>`).join('')}</div></section>
      </div>`;
  }
  function salesChart(){
    const now=new Date();now.setHours(0,0,0,0);
    let starts=[],bucketDays=1;
    if(dashboardRange==='Last 7 Days'){
      const first=new Date(now);first.setDate(first.getDate()-6);
      starts=Array.from({length:7},(_,i)=>{const d=new Date(first);d.setDate(d.getDate()+i);return d;});bucketDays=1;
    }else if(dashboardRange==='Last 30 Days'){
      const first=new Date(now);first.setDate(first.getDate()-29);
      starts=Array.from({length:7},(_,i)=>{const d=new Date(first);d.setDate(d.getDate()+i*5);return d;});bucketDays=5;
    }else{
      const first=new Date(now.getFullYear(),now.getMonth(),1);
      starts=Array.from({length:7},(_,i)=>{const d=new Date(first);d.setDate(d.getDate()+i*5);return d;});bucketDays=5;
    }
    const labels=[],sales=[],profits=[];
    starts.forEach((start,i)=>{
      const stop=new Date(start);stop.setDate(stop.getDate()+bucketDays);
      const bucket=db.transactions.filter(t=>t.type==='Sale'&&new Date(t.date+'T00:00:00')>=start&&new Date(t.date+'T00:00:00')<stop);
      sales.push(bucket.reduce((s,t)=>s+Number(t.amount||0),0)/1000000);
      profits.push(bucket.reduce((s,t)=>s+Number(t.profit||0),0)/1000000);
      labels.push(dashboardRange==='This Month'?`W${i+1}`:start.toLocaleDateString('en-US',{month:'short',day:'numeric'}));
    });
    const x=i=>30+i*57, y=v=>148-Math.min(4,Math.max(0,v))*30;
    const points=arr=>arr.map((v,i)=>`${x(i)},${y(v)}`).join(' ');
    const dots=(arr,color)=>arr.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${color}" stroke="white" stroke-width="1.5"/>`).join('');
    return `<svg viewBox="0 0 420 190" preserveAspectRatio="none" aria-label="Sales and profit line chart"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0866ed" stop-opacity=".18"/><stop offset="1" stop-color="#0866ed" stop-opacity="0"/></linearGradient></defs>${[0,1,2,3,4].map(v=>`<line class="gridline" x1="30" x2="415" y1="${148-v*30}" y2="${148-v*30}"/><text class="axis-label" x="2" y="${151-v*30}">${v}M</text>`).join('')}<polygon points="${points(sales)} 372,148 30,148" fill="url(#salesFill)"/><polyline class="sales-line" points="${points(sales)}"/><polyline class="profit-line" points="${points(profits)}"/>${dots(sales,'#0866ed')}${dots(profits,'#10b981')}${labels.map((l,i)=>`<text class="axis-label" x="${x(i)}" y="174" text-anchor="middle">${l}</text>`).join('')}</svg>`;
  }
  function renderPOS(){
    const products=db.products.filter(p=>p.status==='Active');
    const categories=['All',...new Set(products.map(p=>p.category))];
    return `<div class="page-heading"><div><h1>POS & Sales</h1><p>Fast checkout, accurate receipts and real-time stock updates.</p></div><div class="heading-actions"><button class="btn" data-action="view-sales-history">▤ Sales History</button><button class="btn btn-soft" data-action="clear-cart">Clear Cart</button></div></div>
      <div class="pos-layout"><section class="pos-catalog"><div class="pos-toolbar"><div class="table-search"><input id="posSearch" type="search" placeholder="Search product name, SKU or barcode..." /></div><select id="posCategory" class="toolbar-select">${categories.map(c=>`<option>${esc(c)}</option>`).join('')}</select><span class="table-meta">${products.length} products</span></div><div class="pos-product-grid" id="posProductGrid">${renderPOSProducts(products)}</div></section>
      <aside class="cart-panel"><div class="cart-head"><strong>Current Sale</strong><span class="badge">${cart.length} item types</span></div><div class="cart-list" id="cartList">${renderCartItems()}</div><div class="cart-summary"><div class="field"><label>Customer</label><select id="posCustomer"><option value="Walk-in Customer">Walk-in Customer</option>${db.customers.filter(c=>c.status==='Active').map(c=>`<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</select></div><div class="field"><label>Payment method</label><select id="posPayment"><option>Cash</option><option>Mobile Money</option><option>Card</option><option>Bank</option></select></div><div class="summary-line"><span>Subtotal</span><b id="cartSubtotal">${money(cartTotal())}</b></div><div class="summary-line"><span>Tax (${num(db.settings.taxRate)}%)</span><b id="cartTax">${money(cartTax())}</b></div><div class="summary-line total"><span>Total Due</span><b id="cartTotal">${money(cartTotal()+cartTax())}</b></div><button class="btn btn-success" data-action="complete-sale" ${cart.length?'':'disabled'}>Complete Sale & Print Receipt →</button></div></aside></div>
      <div class="table-panel" style="margin-top:13px"><div class="panel-head"><div class="panel-title">Recent Sales</div><button class="panel-link" data-action="view-sales-history">View full history →</button></div>${renderMiniSales()}</div>`;
  }
  function renderPOSProducts(products){return products.map(p=>`<button class="pos-product" data-action="add-to-cart" data-id="${p.id}" ${p.stock<=0?'disabled':''}><span class="emoji">${esc(p.emoji||'📦')}</span><strong>${esc(p.name)}</strong><small>${esc(p.sku)} · ${p.stock} in stock</small><b>${money(p.price)}</b><em>${p.stock<=p.minStock?'Low stock':'Available'}</em></button>`).join('')||'<div class="empty-state">No products match your search.</div>';}
  function cartTotal(){return cart.reduce((s,item)=>{const p=byId(db.products,item.productId);return s+(p?p.price*item.qty:0)},0)}
  function cartTax(){return Math.round(cartTotal()*Number(db.settings.taxRate||0)/100)}
  function renderCartItems(){if(!cart.length)return '<div class="empty-state"><div style="font-size:28px">🛒</div><strong>Your cart is empty</strong><p>Select a product to start a sale.</p></div>';return cart.map(item=>{const p=byId(db.products,item.productId);if(!p)return '';return `<div class="cart-item"><span class="emoji">${esc(p.emoji||'📦')}</span><div><strong>${esc(p.name)}</strong><small>${money(p.price)} each</small><div class="qty-control"><button data-action="cart-minus" data-id="${p.id}">−</button><span>${item.qty}</span><button data-action="cart-plus" data-id="${p.id}">+</button><button data-action="cart-remove" data-id="${p.id}" style="margin-left:4px;color:#d93448">×</button></div></div><b>${money(p.price*item.qty)}</b></div>`}).join('')}
  function refreshCart(){const list=$('#cartList');if(list)list.innerHTML=renderCartItems();const sub=$('#cartSubtotal'),tax=$('#cartTax'),tot=$('#cartTotal');if(sub)sub.textContent=money(cartTotal());if(tax)tax.textContent=money(cartTax());if(tot)tot.textContent=money(cartTotal()+cartTax());const button=$('[data-action="complete-sale"]');if(button)button.disabled=!cart.length;const badge=$('.cart-head .badge');if(badge)badge.textContent=`${cart.length} item types`;}
  function renderMiniSales(){const sales=db.transactions.filter(t=>t.type==='Sale').slice(0,5);return `<div class="table-scroll"><table class="data-table"><thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead><tbody>${sales.map(t=>`<tr><td><b>${esc(t.id)}</b></td><td>${niceDate(t.date)}</td><td>${esc(t.customer)}</td><td>${money(t.amount)}</td><td>${esc(t.payment)}</td><td>${statusBadge(t.status)}</td></tr>`).join('')||'<tr><td colspan="6">No sales recorded yet.</td></tr>'}</tbody></table></div>`;}

  function renderTablePage(page){
    const cfg=tableConfigs[page]; let rows=[...(db[cfg.key]||[])];
    if(page==='inventory') rows=rows.filter(p=>p.status==='Active');
    const q=pageState.search.toLowerCase();
    if(q) rows=rows.filter(r=>Object.values(r).some(v=>String(v??'').toLowerCase().includes(q)));
    if(pageState.filter!=='All'){
      if(page==='inventory') rows=rows.filter(p=>stockStatus(p)===pageState.filter);
      else rows=rows.filter(r=>String(r.status||'')===pageState.filter||String(r.category||'')===pageState.filter);
    }
    if(pageState.sortKey) rows.sort((a,b)=>{let x=a[pageState.sortKey],y=b[pageState.sortKey];if(typeof x==='number'||typeof y==='number'){x=Number(x);y=Number(y)}else{x=String(x??'').toLowerCase();y=String(y??'').toLowerCase()}return (x>y?1:x<y?-1:0)*(pageState.sortDir==='asc'?1:-1)});
    const count=rows.length, pages=Math.max(1,Math.ceil(count/pageState.perPage));pageState.page=Math.min(pageState.page,pages);
    const start=(pageState.page-1)*pageState.perPage, shown=rows.slice(start,start+pageState.perPage);
    const filters=page==='inventory'?['All','In Stock','Low Stock','Out of Stock']:['All',...new Set((db[cfg.key]||[]).map(r=>r.status||r.category).filter(Boolean))];
    const kpi=page==='products'?[
      ['Total Products',db.products.length],['Active Products',db.products.filter(p=>p.status==='Active').length],['Low Stock Items',db.products.filter(p=>p.stock>0&&p.stock<=p.minStock).length],['Out of Stock',db.products.filter(p=>p.stock<=0).length]
    ]:page==='inventory'?[['Tracked SKUs',db.products.length],['In Stock',stockStats().inStock],['Low Stock',stockStats().low],['Out of Stock',stockStats().out]]:page==='customers'?[['Total Customers',db.customers.length],['Retail',db.customers.filter(c=>c.type==='Retail').length],['Wholesale',db.customers.filter(c=>c.type==='Wholesale').length],['Outstanding',money(db.customers.reduce((s,c)=>s+Number(c.balance||0),0))]]:page==='suppliers'?[['Total Suppliers',db.suppliers.length],['Active',db.suppliers.filter(s=>s.status==='Active').length],['Payables',money(db.suppliers.reduce((s,c)=>s+Number(c.balance||0),0))],['Purchase Orders',db.purchases.length]]:page==='employees'?[['Total Staff',db.employees.length],['Active',db.employees.filter(e=>e.status==='Active').length],['On Leave',db.employees.filter(e=>e.status==='On Leave').length],['Monthly Payroll',money(db.employees.reduce((s,e)=>s+Number(e.salary||0),0))]]:page==='expenses'?[['Recorded Expenses',db.expenses.length],['Total Expenses',money(db.expenses.reduce((s,e)=>s+Number(e.amount||0),0))],['Paid',db.expenses.filter(e=>e.status==='Paid').length],['Pending',db.expenses.filter(e=>e.status==='Pending').length]]:[['Purchase Orders',db.purchases.length],['Received',db.purchases.filter(p=>p.status==='Received').length],['Pending',db.purchases.filter(p=>p.status==='Pending').length],['Total Value',money(db.purchases.reduce((s,p)=>s+Number(p.amount||0),0))]];
    const colHead=cfg.columns.map(([key,label])=>`<th><button class="sort-btn" data-sort="${key}">${label}${pageState.sortKey===key?(pageState.sortDir==='asc'?' ↑':' ↓'):' ↕'}</button></th>`).join('');
    const rowHtml=shown.map(r=>`<tr>${cfg.columns.map(([key])=>`<td>${formatCell(page,key,r)}</td>`).join('')}<td><div class="table-actions"><button class="action-btn" title="View" data-action="view-record" data-id="${r.id}">⌕</button><button class="action-btn" title="Edit" data-action="edit-record" data-id="${r.id}">✎</button>${page==='inventory'?'<button class="action-btn" title="Stock adjustment" data-action="adjust-stock" data-id="'+r.id+'">±</button>':page==='purchases'?'<button class="action-btn" title="Receive purchase" data-action="receive-purchase" data-id="'+r.id+'" '+(r.status==='Pending'?'':'disabled')+'>↓</button><button class="action-btn delete" title="Delete purchase" data-action="delete-record" data-id="'+r.id+'">×</button>':'<button class="action-btn delete" title="Delete" data-action="delete-record" data-id="'+r.id+'">×</button>'}</div></td></tr>`).join('');
    return `<div class="page-heading"><div><h1>${cfg.title}</h1><p>${cfg.subtitle}</p></div><div class="heading-actions"><button class="btn" data-action="export-csv" data-page="${page}">⇩ Export CSV</button><button class="btn btn-primary" data-action="add-record" data-page="${page}">＋ ${cfg.add}</button></div></div>
      <div class="stats-row">${kpi.map((k,i)=>`<div class="stat-tile"><span>${k[0]}</span><strong>${typeof k[1]==='number'?num(k[1]):k[1]}</strong><small>${i===0?'Updated just now':i===1?'Live records':'From current records'}</small></div>`).join('')}</div>
      ${page==='inventory'?'<div class="page-note">Stock health is calculated against each product’s reorder level. Use the adjustment action to record stock counts, damages or returns.</div>':''}
      <section class="table-panel"><div class="table-toolbar"><div class="table-search"><input id="tableSearch" data-focus-search type="search" value="${esc(pageState.search)}" placeholder="Search ${cfg.title.toLowerCase()}..." /></div><select id="tableFilter" class="toolbar-select">${filters.map(f=>`<option ${pageState.filter===f?'selected':''}>${esc(f)}</option>`).join('')}</select><select id="tablePageSize" class="toolbar-select"><option value="8" ${pageState.perPage===8?'selected':''}>8 per page</option><option value="15" ${pageState.perPage===15?'selected':''}>15 per page</option><option value="25" ${pageState.perPage===25?'selected':''}>25 per page</option></select><span class="table-meta">${count} record${count===1?'':'s'} found</span></div>
      ${shown.length?`<div class="table-scroll"><table class="data-table"><thead><tr>${colHead}<th>Actions</th></tr></thead><tbody>${rowHtml}</tbody></table></div>`:`<div class="empty-state"><div style="font-size:28px">⌕</div><strong>No records found</strong><p>Try a different search or add a new record.</p><button class="btn btn-primary" data-action="add-record" data-page="${page}">＋ ${cfg.add}</button></div>`}
      <div class="table-footer"><span>Showing ${count?start+1:0}–${Math.min(start+pageState.perPage,count)} of ${count} records</span><div class="pagination"><button class="page-btn" data-page-number="${pageState.page-1}" ${pageState.page===1?'disabled':''}>‹</button>${Array.from({length:pages},(_,i)=>i+1).slice(Math.max(0,pageState.page-3),Math.min(pages,Math.max(0,pageState.page-3)+5)).map(n=>`<button class="page-btn ${pageState.page===n?'active':''}" data-page-number="${n}">${n}</button>`).join('')}<button class="page-btn" data-page-number="${pageState.page+1}" ${pageState.page===pages?'disabled':''}>›</button></div></div></section>`;
  }
  function stockStatus(p){return p.stock<=0?'Out of Stock':p.stock<=p.minStock?'Low Stock':'In Stock'}
  function formatCell(page,key,r){
    if(key==='status') return statusBadge(r.status);
    if(key==='stockStatus') return statusBadge(stockStatus(r));
    if(['price','cost','amount','paid','balance','salary'].includes(key)) return money(r[key]);
    if(['joined','date','dueDate'].includes(key)) return niceDate(r[key]);
    if(key==='name') return `<div style="display:flex;align-items:center;gap:8px"><span style="font-size:18px">${page==='products'||page==='inventory'?esc(r.emoji||'📦'):'👤'}</span><b>${esc(r[key])}</b></div>`;
    if(key==='id') return `<b>${esc(r[key])}</b>`;
    return esc(r[key]??'—');
  }

  function renderReports(){
    const inReportRange = dateValue => {const d=new Date(dateValue+'T00:00:00'),now=new Date();if(reportRange==='Last 7 Days'){const from=new Date();from.setDate(from.getDate()-6);from.setHours(0,0,0,0);return d>=from&&d<=now;}if(reportRange==='Last 30 Days'){const from=new Date();from.setDate(from.getDate()-29);from.setHours(0,0,0,0);return d>=from&&d<=now;}if(reportRange==='This Year')return d.getFullYear()===now.getFullYear();return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear();};
    const sales=db.transactions.filter(t=>t.type==='Sale'&&inReportRange(t.date));const filteredExpenses=db.expenses.filter(e=>inReportRange(e.date));const revenue=sales.reduce((s,t)=>s+Number(t.amount||0),0);const profits=sales.reduce((s,t)=>s+Number(t.profit||0),0);const expenses=filteredExpenses.reduce((s,e)=>s+Number(e.amount||0),0);
    const bars=[48,67,55,82,61,92,74,100,86,70,89,95];
    return `<div class="page-heading"><div><h1>Reports & Analytics</h1><p>Understand sales performance, profitability, stock movement and operating costs.</p></div><div class="heading-actions"><select class="toolbar-select" id="reportPeriod"><option ${reportRange==='This Month'?'selected':''}>This Month</option><option ${reportRange==='Last 7 Days'?'selected':''}>Last 7 Days</option><option ${reportRange==='Last 30 Days'?'selected':''}>Last 30 Days</option><option ${reportRange==='This Year'?'selected':''}>This Year</option></select><button class="btn btn-primary" data-action="export-report">⇩ Export Summary</button></div></div>
    <div class="stats-row"><div class="stat-tile"><span>Recorded Sales Revenue</span><strong>${money(revenue)}</strong><small>Across ${sales.length} sale records</small></div><div class="stat-tile"><span>Gross Profit</span><strong>${money(profits)}</strong><small>Before operating expenses</small></div><div class="stat-tile"><span>Operating Expenses</span><strong>${money(expenses)}</strong><small>${db.expenses.length} recorded expenses</small></div><div class="stat-tile"><span>Estimated Net</span><strong>${money(profits-expenses)}</strong><small>Gross profit less expenses</small></div></div>
    <div class="content-grid"><section class="content-card"><h3>Revenue Performance</h3><p>Illustrative monthly revenue trend based on the demo data.</p><div class="report-bars">${bars.map((h,i)=>`<div class="report-bar-col"><div class="report-bar" style="height:${h}%"></div><span>${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span></div>`).join('')}</div></section><section class="content-card"><h3>Business Snapshot</h3><div class="setting-row"><div><strong>Inventory valuation (cost)</strong><small>Current recorded stock value</small></div><b>${money(db.products.reduce((s,p)=>s+p.stock*p.cost,0))}</b></div><div class="setting-row"><div><strong>Supplier payables</strong><small>Outstanding supplier balances</small></div><b>${money(db.suppliers.reduce((s,p)=>s+p.balance,0))}</b></div><div class="setting-row"><div><strong>Customer receivables</strong><small>Outstanding customer balances</small></div><b>${money(db.customers.reduce((s,p)=>s+p.balance,0))}</b></div><div class="setting-row"><div><strong>Low stock products</strong><small>At or below reorder level</small></div><b>${stockStats().low+stockStats().out}</b></div></section></div>
    <div class="report-grid" style="margin-top:13px"><button class="report-card" data-action="export-csv" data-page="transactions"><span class="report-icon">🧾</span><strong>Sales Report</strong><span>Invoice history, revenue and payment types</span></button><button class="report-card" data-page="inventory"><span class="report-icon">📦</span><strong>Inventory Report</strong><span>Stock on hand, reorder levels and valuation</span></button><button class="report-card" data-action="export-csv" data-page="expenses"><span class="report-icon">💳</span><strong>Expense Report</strong><span>Operating costs by category and payment status</span></button></div>`;
  }
  function renderSettings(){
    const s=db.settings;const tabs=['Business','Sales & Tax','Preferences','Data & Security'];
    let body='';
    if(activeSettingsTab==='Business') body=`<div class="form-grid"><div class="field"><label>Business name</label><input name="businessName" value="${esc(s.businessName)}" required /></div><div class="field"><label>Business phone</label><input name="phone" value="${esc(s.phone)}" /></div><div class="field"><label>Email address</label><input type="email" name="email" value="${esc(s.email)}" /></div><div class="field"><label>Business address</label><input name="address" value="${esc(s.address)}" /></div><div class="field"><label>Currency</label><select name="currency"><option ${s.currency==='UGX'?'selected':''}>UGX</option><option ${s.currency==='KES'?'selected':''}>KES</option><option ${s.currency==='TZS'?'selected':''}>TZS</option><option ${s.currency==='USD'?'selected':''}>USD</option></select></div></div>`;
    else if(activeSettingsTab==='Sales & Tax') body=`<div class="form-grid"><div class="field"><label>Default tax rate (%)</label><input type="number" min="0" max="100" step="0.1" name="taxRate" value="${s.taxRate}" required /></div><div class="field"><label>Low-stock alert threshold (default)</label><input type="number" min="0" name="lowStockThreshold" value="${s.lowStockThreshold}" /></div><div class="field full"><label>Receipt footer message</label><input name="receiptFooter" value="${esc(s.receiptFooter)}" /></div></div><div class="page-note" style="margin-top:14px">Tax settings are used for the local demo checkout calculation. This prototype does not submit tax returns or communicate with URA.</div>`;
    else if(activeSettingsTab==='Preferences') body=`<div class="setting-row"><div><strong>System notifications</strong><small>Show low-stock, sales and purchase reminders</small></div><input class="switch" type="checkbox" name="notifications" ${s.notifications?'checked':''} /></div><div class="setting-row"><div><strong>Compact tables</strong><small>Use denser rows in management tables</small></div><input class="switch" type="checkbox" name="compactTables" ${s.compactTables?'checked':''} /></div>`;
    else body=`<div class="setting-row"><div><strong>Export local data</strong><small>Download a JSON copy of products, customers, sales and settings</small></div><button type="button" class="btn btn-soft" data-action="backup-data">Download backup</button></div><div class="setting-row"><div><strong>Restore demo data</strong><small>Replace browser data with the original FinMart demonstration records</small></div><button type="button" class="btn btn-danger" data-action="restore-demo">Restore defaults</button></div><div class="setting-row"><div><strong>Local storage</strong><small>Records are saved in this browser profile on this device.</small></div><span class="status active">Enabled</span></div>`;
    return `<div class="page-heading"><div><h1>System Settings</h1><p>Configure business details, checkout preferences and local data protection.</p></div><div class="heading-actions"><button class="btn btn-primary" data-action="save-settings">Save Changes</button></div></div><section class="content-card"><div class="settings-tabs">${tabs.map(t=>`<button class="settings-tab ${activeSettingsTab===t?'active':''}" data-settings-tab="${t}">${t}</button>`).join('')}</div><form id="settingsForm">${body}</form></section><div class="page-note" style="margin-top:13px">For production use, connect this interface to an authenticated backend, role-based access controls, server-side audit logs and a secure database. Browser Local Storage is intended for this standalone prototype only.</div>`;
  }
  function renderEFRIS(){
    return `<div class="page-heading"><div><h1>URA eFRIS</h1><p>Review fiscal invoice records and prepare sales for fiscalisation.</p></div><div class="heading-actions"><button class="btn" data-action="efris-settings">Integration settings</button><button class="btn btn-primary" data-action="create-efris">＋ Create e-Invoice</button></div></div><div class="page-note"><b>Prototype notice:</b> This screen stores local demo records only. It is not connected to URA eFRIS and does not issue legally recognised fiscal receipts.</div><div class="stats-row"><div class="stat-tile"><span>Total e-Invoices</span><strong>${db.efris.length}</strong><small>Local records</small></div><div class="stat-tile"><span>Fiscalised</span><strong>${db.efris.filter(x=>x.status==='Fiscalised').length}</strong><small>Demo status</small></div><div class="stat-tile"><span>Pending</span><strong>${db.efris.filter(x=>x.status==='Pending').length}</strong><small>Awaiting action</small></div><div class="stat-tile"><span>Value</span><strong>${money(db.efris.reduce((s,x)=>s+x.amount,0))}</strong><small>Recorded invoice value</small></div></div><div class="table-panel"><div class="table-toolbar"><div class="panel-title">Fiscal Invoice Register</div><span class="table-meta">${db.efris.length} records</span></div><div class="table-scroll"><table class="data-table"><thead><tr><th>e-Invoice ID</th><th>Sales invoice</th><th>Customer</th><th>Date</th><th>Amount</th><th>URA Reference</th><th>Status</th><th>Action</th></tr></thead><tbody>${db.efris.map(e=>`<tr><td><b>${esc(e.id)}</b></td><td>${esc(e.transaction)}</td><td>${esc(e.customer)}</td><td>${niceDate(e.date)}</td><td>${money(e.amount)}</td><td>${esc(e.reference)}</td><td>${statusBadge(e.status)}</td><td><button class="action-btn" data-action="view-efris" data-id="${e.id}">⌕</button></td></tr>`).join('')}</tbody></table></div></div>`;
  }
  function renderHelp(){
    const faqs=[['How do I record a new sale?','Open POS & Sales, search or choose a product, adjust quantities, select the customer and payment method, then choose Complete Sale. Stock is reduced and a receipt is generated in the browser.'],['How do I add or edit products?','Open Products and choose Add Product. You can also use the edit action on any product row. Product changes update inventory and dashboard summaries.'],['How are low-stock items identified?','Each product has a stock quantity and a reorder level. Items at or below that level are highlighted as Low Stock; zero or negative quantities are Out of Stock.'],['Where is my data stored?','This standalone version saves records in browser Local Storage on this device and browser profile. Clearing browser site data can remove those records, so export backups regularly.'],['Does the URA eFRIS screen submit real invoices?','No. The URA eFRIS module is a user-interface prototype with local demo records. A production integration requires URA-approved credentials, API access, secure server-side processing and compliance testing.']];
    return `<div class="page-heading"><div><h1>Help & Support</h1><p>Guidance for common supermarket operations and system usage.</p></div><div class="heading-actions"><button class="btn btn-primary" data-action="support-ticket">＋ Create Support Ticket</button></div></div><div class="content-grid"><section class="content-card"><h3>Frequently Asked Questions</h3>${faqs.map((f,i)=>`<div class="faq-item"><button class="faq-question" data-action="toggle-faq" data-index="${i}">${esc(f[0])}<span>＋</span></button><div class="faq-answer hidden" id="faq-${i}">${esc(f[1])}</div></div>`).join('')}</section><section class="content-card"><h3>Support Centre</h3><p>Need assistance with sales, stock, reports or configuration? Submit a support request with a clear description of the issue.</p><div class="setting-row"><div><strong>Product documentation</strong><small>Local usage guidance and module overview</small></div><span class="badge">Included</span></div><div class="setting-row"><div><strong>Support email</strong><small>hello@finmart.ug</small></div><button class="btn btn-sm" data-action="copy-email">Copy</button></div><div class="setting-row"><div><strong>System version</strong><small>FinMart Supermarket Management System</small></div><span class="badge">1.0.0</span></div><button class="btn btn-primary" style="margin-top:14px" data-action="support-ticket">Contact Support →</button></section></div><section class="content-card" style="margin-top:13px"><h3>Activity Log</h3>${db.audit.slice(0,6).map(a=>`<div class="setting-row"><div><strong>${esc(a.action)}</strong><small>${esc(a.user)} · ${niceDate(a.date)} · ${esc(a.time)}</small></div><span class="status active">Recorded</span></div>`).join('')}</section>`;
  }

  function fieldInput(field,record={},page=''){
    const [key,label,type='text',required=false,options]=field;let value=record[key]??'';
    if(key==='joined'||key==='date'||key==='dueDate') value=value||today();
    if(type==='select'){
      let list=options||[];
      if(key==='productId')list=db.products.map(p=>p.id);
      if(key==='supplier'&&page==='purchases')list=db.suppliers.map(p=>p.name);
      return `<div class="field"><label>${label}${required?' *':''}</label><select name="${key}" ${required?'required':''}>${list.map(o=>`<option value="${esc(o)}" ${String(o)===String(value)?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`;
    }
    return `<div class="field"><label>${label}${required?' *':''}</label><input type="${type}" name="${key}" value="${esc(value)}" ${required?'required':''} ${type==='number'?'min="0" step="1"':''} /></div>`;
  }
  function openModal(title,body,handler,options={}){
    modalReturnFocus=document.activeElement;modalHandler=handler;
    $('#modalRoot').innerHTML=`<div class="modal-backdrop" data-modal-backdrop><section class="modal ${options.wide?'modal-wide':''}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h3>${esc(title)}</h3><button class="modal-close" type="button" data-action="close-modal" aria-label="Close">×</button></div><div class="modal-body">${body}</div>${options.footer===false?'':`<div class="modal-foot"><button class="btn" type="button" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="button" data-action="modal-submit" data-form-id="${options.formId||'modalForm'}">${esc(options.submitLabel||'Save')}</button></div>`}</section></div>`;
    const first=$('#modalRoot input,#modalRoot select,#modalRoot button');if(first)first.focus();
  }
  function closeModal(){ $('#modalRoot').innerHTML='';modalHandler=null;if(modalReturnFocus&&modalReturnFocus.focus)modalReturnFocus.focus(); }
  function openConfirm(title,message,callback,confirmLabel='Confirm',danger=false){openModal(title,`<p class="confirm-copy">${message}</p>`,()=>{closeModal();callback();},{submitLabel:confirmLabel});const btn=$('.modal-foot .btn-primary');if(danger&&btn)btn.classList.add('btn-danger');}
  function openRecordModal(page,id=null){
    const cfg=tableConfigs[page];const record=id?byId(db[cfg.key],id):{};
    if(page==='inventory'){
      const productId=id||db.products[0]?.id;
      const p=byId(db.products,productId);if(!p){toast('No product is available for stock adjustment.','warning');return;}
      const body=`<div class="page-note">Current stock for <b>${esc(p.name)}</b>: ${p.stock} ${esc(p.unit||'units')}. Enter a positive number to add stock or a negative number to remove stock.</div><form id="modalForm"><input type="hidden" name="productId" value="${p.id}"/><div class="form-grid"><div class="field"><label>Adjustment quantity *</label><input type="number" name="adjustment" step="1" required placeholder="e.g. 25 or -3" /></div><div class="field"><label>Reason *</label><select name="reason" required><option>Stock Count</option><option>Damaged Goods</option><option>Return</option><option>Opening Balance</option><option>Other</option></select></div><div class="field full"><label>Notes</label><textarea name="note" placeholder="Add a short explanation..."></textarea></div></div></form>`;
      openModal('Adjust Inventory',body,fd=>{const p=byId(db.products,fd.get('productId'));const delta=Number(fd.get('adjustment'));if(!Number.isFinite(delta)||delta===0){toast('Enter a non-zero adjustment quantity.','error');return false;}if(p.stock+delta<0){toast('Stock cannot be reduced below zero.','error');return false;}p.stock+=delta;db.audit.unshift({id:idNext('LOG',db.audit),action:`Stock adjusted ${delta>0?'+':''}${delta} for ${p.name} (${fd.get('reason')})`,user:'Kisakye Paul',date:today(),time:timeNow()});saveDatabase();closeModal();renderPage();toast('Inventory quantity updated.');});return;
    }
    const fields=cfg.fields.map(f=>fieldInput(f,record,page)).join('');
    openModal(`${id?'Edit':'Add'} ${cfg.singular}`,`<form id="modalForm"><div class="form-grid">${fields}</div></form>`,fd=>{
      const raw=Object.fromEntries(fd.entries());
      if(page==='products'&&raw.price!==''&&Number(raw.cost)>Number(raw.price)){toast('Cost price is higher than selling price. Check your values.','warning');return false;}
      if(page==='products'&&(!id&&db.products.some(p=>p.sku.toLowerCase()===String(raw.sku).toLowerCase()))){toast('A product with this SKU already exists.','error');return false;}
      for(const [k,v] of Object.entries(raw)){const field=cfg.fields.find(f=>f[0]===k);if(field&&field[2]==='number')raw[k]=Number(v||0);}
      if(page==='products'&&!raw.emoji)raw.emoji='📦';
      if(page==='customers'&&!raw.joined)raw.joined=today();
      if(id){Object.assign(record,raw);}else{raw.id=idNext(page==='products'?'PRD':page==='customers'?'CUS':page==='suppliers'?'SUP':page==='employees'?'EMP':page==='expenses'?'EXP':'PUR',db[cfg.key]);db[cfg.key].unshift(raw);}
      saveDatabase();closeModal();renderPage();toast(`${cfg.singular} ${id?'updated':'created'} successfully.`);
    });
  }
  function openViewModal(page,id){const cfg=tableConfigs[page],r=byId(db[cfg.key],id);if(!r)return;const rows=Object.entries(r).map(([k,v])=>`<div class="setting-row"><div><strong>${esc(k.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase()))}</strong></div><span style="font-size:11px;text-align:right">${esc(k==='price'||k==='cost'||k==='amount'||k==='balance'||k==='salary'?money(v):v)}</span></div>`).join('');openModal(`${cfg.singular} Details`,`<div>${rows}</div>`,null,{footer:false});}
  function deleteRecord(page,id){const cfg=tableConfigs[page],record=byId(db[cfg.key],id);if(!record)return;openConfirm(`Delete ${cfg.singular}?`,`You are about to permanently remove <b>${esc(record.name||record.id||record.description||'this record')}</b>. This action cannot be undone.`,()=>{db[cfg.key]=db[cfg.key].filter(r=>r.id!==id);saveDatabase();renderPage();toast(`${cfg.singular} deleted.`);},'Delete',true);}
  function receivePurchase(id){const p=byId(db.purchases,id);if(!p)return;const body=`<form id="modalForm"><div class="field"><label>Product to add to inventory *</label><select name="productId" required>${db.products.map(x=>`<option value="${x.id}">${esc(x.name)} — ${x.stock} currently in stock</option>`).join('')}</select></div><div class="field" style="margin-top:12px"><label>Quantity received *</label><input type="number" name="quantity" min="1" step="1" required /></div><div class="field" style="margin-top:12px"><label>Receiving note</label><input name="note" placeholder="Delivery note / reference" /></div></form>`;openModal(`Receive ${p.id}`,body,fd=>{const product=byId(db.products,fd.get('productId'));const qty=Number(fd.get('quantity'));if(!product||qty<1){toast('Select a product and enter a valid quantity.','error');return false;}product.stock+=qty;p.status='Received';p.receivedDate=today();p.receivedNote=fd.get('note');db.audit.unshift({id:idNext('LOG',db.audit),action:`Received ${qty} units of ${product.name} against ${p.id}`,user:'Kisakye Paul',date:today(),time:timeNow()});saveDatabase();closeModal();renderPage();toast(`${qty} units added to ${product.name}.`);});}
  function timeNow(){return new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'});}
  function completeSale(){
    if(!cart.length)return;
    const shortages=cart.filter(i=>{const p=byId(db.products,i.productId);return !p||p.stock<i.qty;});if(shortages.length){toast('One or more products no longer have enough stock.','error');return;}
    const customer=$('#posCustomer')?.value||'Walk-in Customer',payment=$('#posPayment')?.value||'Cash';
    const subtotal=cartTotal(),tax=cartTax(),total=subtotal+tax,profit=cart.reduce((s,i)=>{const p=byId(db.products,i.productId);return s+(p.price-p.cost)*i.qty},0);
    const lines=cart.map(i=>{const p=byId(db.products,i.productId);return `<tr><td>${esc(p.name)} × ${i.qty}</td><td style="text-align:right">${money(p.price*i.qty)}</td></tr>`}).join('');
    openModal('Confirm Sale',`<div class="page-note">Review this sale before completing checkout. Stock quantities will be reduced automatically.</div><div class="setting-row"><div><strong>Customer</strong></div><b>${esc(customer)}</b></div><div class="setting-row"><div><strong>Payment method</strong></div><b>${esc(payment)}</b></div><table class="mini-table" style="margin:12px 0"><tbody>${lines}</tbody></table><div class="summary-line"><span>Subtotal</span><b>${money(subtotal)}</b></div><div class="summary-line"><span>Tax (${db.settings.taxRate}%)</span><b>${money(tax)}</b></div><div class="summary-line total"><span>Total</span><b>${money(total)}</b></div>`,()=>{
      const id=idNext('INV',db.transactions.filter(t=>t.type==='Sale'));
      cart.forEach(i=>{const p=byId(db.products,i.productId);p.stock-=i.qty;});
      db.transactions.unshift({id,type:'Sale',date:today(),time:timeNow(),customer,amount:total,payment,status:'Paid',items:cart.reduce((s,i)=>s+i.qty,0),profit,lines:cart.map(i=>{const p=byId(db.products,i.productId);return {productId:p.id,name:p.name,qty:i.qty,unitPrice:p.price};})});
      db.efris.unshift({id:`EFR-${new Date().getFullYear()}-${String(db.efris.length+1).padStart(4,'0')}`,transaction:id,customer,date:today(),amount:total,status:'Pending',reference:'—'});
      db.audit.unshift({id:idNext('LOG',db.audit),action:`Completed sale ${id} for ${money(total)}`,user:'Kisakye Paul',date:today(),time:timeNow()});
      cart=[];saveDatabase();closeModal();renderPage();toast(`Sale ${id} completed. Receipt is ready.`);showReceipt(db.transactions[0]);
    },{submitLabel:'Complete Sale'});
  }
  function showReceipt(t){
    const html=`<div style="max-width:360px;margin:0 auto;text-align:center;font-size:11px;color:#20385f"><div style="font-size:22px;color:#0866ed;font-weight:800">🛒 FinMart</div><b>${esc(db.settings.businessName)}</b><div>${esc(db.settings.address)}</div><div>${esc(db.settings.phone)}</div><hr style="border:0;border-top:1px dashed #ccd6e5;margin:12px 0"><b>SALES RECEIPT</b><div>${esc(t.id)} · ${niceDate(t.date)} · ${esc(t.time)}</div><div>Customer: ${esc(t.customer)}</div><div>Payment: ${esc(t.payment)}</div><hr style="border:0;border-top:1px dashed #ccd6e5;margin:12px 0"><div style="display:flex;justify-content:space-between;font-size:16px;font-weight:800"><span>TOTAL PAID</span><span>${money(t.amount)}</span></div><p style="margin-top:16px">${esc(db.settings.receiptFooter)}</p><small>Thank you. Please come again.</small></div>`;
    openModal('Receipt Preview',html,null,{footer:false});const foot=document.createElement('div');foot.className='modal-foot';foot.innerHTML='<button class="btn" data-action="close-modal">Close</button><button class="btn btn-primary" data-action="print-receipt">Print Receipt</button>';$('.modal').appendChild(foot);
  }

  function renderGlobalResults(query){const root=$('#globalSearchResults');if(!query.trim()){root.classList.add('hidden');return;}const q=query.toLowerCase();const matches=[];
    db.products.filter(p=>(p.name+' '+p.sku+' '+p.barcode).toLowerCase().includes(q)).slice(0,4).forEach(p=>matches.push({page:'products',id:p.id,label:p.name,meta:`Product · ${p.sku}`}));
    db.transactions.filter(t=>(t.id+' '+t.customer).toLowerCase().includes(q)).slice(0,3).forEach(t=>matches.push({page:'pos',id:t.id,label:t.id,meta:`${t.type} · ${t.customer}`}));
    db.customers.filter(c=>(c.name+' '+c.phone).toLowerCase().includes(q)).slice(0,3).forEach(c=>matches.push({page:'customers',id:c.id,label:c.name,meta:`Customer · ${c.phone}`}));
    db.suppliers.filter(s=>(s.name+' '+s.phone+' '+s.contact).toLowerCase().includes(q)).slice(0,2).forEach(s=>matches.push({page:'suppliers',id:s.id,label:s.name,meta:`Supplier · ${s.phone}`}));
    db.employees.filter(x=>(x.name+' '+x.email+' '+x.role).toLowerCase().includes(q)).slice(0,2).forEach(x=>matches.push({page:'employees',id:x.id,label:x.name,meta:`Employee · ${x.role}`}));
    db.purchases.filter(x=>(x.id+' '+x.supplier).toLowerCase().includes(q)).slice(0,2).forEach(x=>matches.push({page:'purchases',id:x.id,label:x.id,meta:`Purchase · ${x.supplier}`}));
    db.expenses.filter(x=>(x.id+' '+x.description+' '+x.category).toLowerCase().includes(q)).slice(0,2).forEach(x=>matches.push({page:'expenses',id:x.id,label:x.description,meta:`Expense · ${x.category}`}));
    root.innerHTML=matches.length?matches.map(m=>`<button class="global-result" data-global-page="${m.page}" data-global-id="${m.id}"><b>${esc(m.label)}</b><small>${esc(m.meta)}</small></button>`).join(''):'<div class="global-no-result">No matching products, customers or transactions.</div>';root.classList.remove('hidden');
  }
  function closeDropdowns(){['notificationMenu','profileMenu','globalSearchResults'].forEach(id=>$('#'+id)?.classList.add('hidden'));}
  function closeSidebar(){ $('#sidebar').classList.remove('open');$('#sidebarScrim').classList.remove('show'); }
  function toggleDropdown(id){const target=$('#'+id),was=target.classList.contains('hidden');closeDropdowns();if(was)target.classList.remove('hidden');}
  function notificationItems(){
    const items=[...db.products.filter(p=>p.stock<=p.minStock).map(p=>({title:p.stock===0?'Out of stock':'Low stock',detail:`${p.name}: ${p.stock} left`,time:'Inventory'})),...db.purchases.filter(p=>p.status==='Pending').map(p=>({title:'Purchase awaiting receipt',detail:`${p.id} · ${p.supplier}`,time:'Purchases'}))].slice(0,6);
    return items.length?items.map(i=>`<div class="notification-item"><small>${esc(i.time)}</small><strong>${esc(i.title)}</strong><span>${esc(i.detail)}</span></div>`).join(''):'<div class="notification-item"><strong>All caught up</strong><span>No active alerts right now.</span></div>';
  }
  function exportBackup(){const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'});downloadBlob(blob,`finmart-backup-${today()}.json`);toast('Local data backup downloaded.');}
  function downloadBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
  function exportCSV(page){
    let arr=page==='transactions'?db.transactions:db[page]||[];if(!arr.length){toast('There are no records to export.','warning');return;}
    const keys=Object.keys(arr[0]);const cell=v=>`"${String(v??'').replace(/"/g,'""')}"`;const csv=[keys.map(cell).join(','),...arr.map(r=>keys.map(k=>cell(r[k])).join(','))].join('\r\n');downloadBlob(new Blob([csv],{type:'text/csv;charset=utf-8'}),`finmart-${page}-${today()}.csv`);toast(`${page} CSV exported.`);
  }
  function exportReport(){const summary={generatedAt:new Date().toISOString(),business:db.settings.businessName,sales:db.transactions.filter(t=>t.type==='Sale'),expenses:db.expenses,products:db.products};downloadBlob(new Blob([JSON.stringify(summary,null,2)],{type:'application/json'}),`finmart-report-${today()}.json`);toast('Report summary exported.');}
  function showSalesHistory(){
    const rows=db.transactions.filter(t=>t.type==='Sale');openModal('Sales History',`<div class="table-scroll"><table class="data-table"><thead><tr><th>Invoice</th><th>Date</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead><tbody>${rows.map(t=>`<tr><td>${esc(t.id)}</td><td>${niceDate(t.date)}</td><td>${esc(t.customer)}</td><td>${money(t.amount)}</td><td>${esc(t.payment)}</td><td>${statusBadge(t.status)}</td></tr>`).join('')}</tbody></table></div>`,null,{footer:false,wide:true});
  }

  // Delegated click handling keeps controls functional after dynamic page renders.
  document.addEventListener('click',e=>{
    const pageBtn=e.target.closest('[data-page]');if(pageBtn && !pageBtn.dataset.action){e.preventDefault();setPage(pageBtn.dataset.page);return;}
    const settingsTab=e.target.closest('[data-settings-tab]');if(settingsTab){activeSettingsTab=settingsTab.dataset.settingsTab;renderPage();return;}
    const sort=e.target.closest('[data-sort]');if(sort){const key=sort.dataset.sort;if(pageState.sortKey===key)pageState.sortDir=pageState.sortDir==='asc'?'desc':'asc';else{pageState.sortKey=key;pageState.sortDir='asc';}pageState.page=1;renderPage();return;}
    const pageNumber=e.target.closest('[data-page-number]');if(pageNumber){pageState.page=Number(pageNumber.dataset.pageNumber);renderPage();return;}
    const global=e.target.closest('[data-global-page]');if(global){const pg=global.dataset.globalPage,id=global.dataset.globalId;$('#globalSearchResults').classList.add('hidden');$('#globalSearch').value='';setPage(pg);if(tableConfigs[pg]){setTimeout(()=>openViewModal(pg,id),0);}else if(pg==='pos'){setTimeout(()=>showSalesHistory(),0);}return;}
    const action=e.target.closest('[data-action]');if(!action)return;
    const {action:act,id,page}=action.dataset;
    switch(act){
      case 'start-sale':setPage('pos');break;
      case 'add-product':openRecordModal('products');break;
      case 'add-customer':openRecordModal('customers');break;
      case 'add-record':openRecordModal(page);break;
      case 'view-record':openViewModal(currentPage,id);break;
      case 'edit-record':openRecordModal(currentPage,id);break;
      case 'delete-record':deleteRecord(currentPage,id);break;
      case 'adjust-stock':openRecordModal('inventory',id);break;
      case 'receive-purchase':receivePurchase(id);break;
      case 'add-to-cart':{const p=byId(db.products,id);if(!p||p.stock<=0){toast('This item is out of stock.','warning');break;}const found=cart.find(x=>x.productId===id);if(found){if(found.qty>=p.stock){toast('Cannot add more than available stock.','warning');break;}found.qty++;}else cart.push({productId:id,qty:1});refreshCart();break;}
      case 'cart-plus':{const item=cart.find(x=>x.productId===id),p=byId(db.products,id);if(item&&p&&item.qty<p.stock)item.qty++;else toast('No more stock is available.','warning');refreshCart();break;}
      case 'cart-minus':{const item=cart.find(x=>x.productId===id);if(item){item.qty--;if(item.qty<=0)cart=cart.filter(x=>x.productId!==id);}refreshCart();break;}
      case 'cart-remove':cart=cart.filter(x=>x.productId!==id);refreshCart();break;
      case 'clear-cart':if(!cart.length){toast('The cart is already empty.','warning');break;}openConfirm('Clear current cart?','Remove all items from this sale?',()=>{cart=[];renderPage();toast('Cart cleared.');},'Clear Cart',true);break;
      case 'complete-sale':completeSale();break;
      case 'view-sales-history':showSalesHistory();break;
      case 'show-notifications':toggleDropdown('notificationMenu');break;
      case 'close-modal':closeModal();break;
      case 'modal-submit':{const formId=action.dataset.formId||'modalForm';const form=document.getElementById(formId);if(form){if(form.reportValidity())form.requestSubmit();}else if(modalHandler){modalHandler(new FormData());}break;}
      case 'print-receipt':window.print();break;
      case 'export-csv':exportCSV(page);break;
      case 'export-report':exportReport();break;
      case 'backup-data':exportBackup();break;
      case 'restore-demo':openConfirm('Restore demonstration data?','This replaces all current browser records with the original FinMart sample dataset. Export a backup first if you need to keep your changes.',()=>{db=clone(defaults);saveDatabase();cart=[];renderPage();toast('Demo data restored.');},'Restore defaults',true);break;
      case 'save-settings':saveSettings();break;
      case 'efris-settings':openModal('eFRIS Integration Settings','<div class="page-note">The current build is a local front-end prototype and is not connected to URA eFRIS.</div><div class="field"><label>Integration status</label><input value="Not connected — API credentials required" disabled /></div><div class="field" style="margin-top:12px"><label>Integration note</label><textarea disabled>Connect through a secure server-side integration using authorised URA credentials. Do not store API secrets in browser Local Storage.</textarea></div>',null,{footer:false});break;
      case 'create-efris':createEfris();break;
      case 'view-efris':{const r=byId(db.efris,id);if(r)openModal('Fiscal Invoice Detail',Object.entries(r).map(([k,v])=>`<div class="setting-row"><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`).join(''),null,{footer:false});break;}
      case 'toggle-faq':{const el=$('#faq-'+action.dataset.index);el.classList.toggle('hidden');action.querySelector('span').textContent=el.classList.contains('hidden')?'＋':'−';break;}
      case 'support-ticket':openSupportTicket();break;
      case 'copy-email':navigator.clipboard?.writeText('hello@finmart.ug').then(()=>toast('Support email copied.')).catch(()=>toast('Email: hello@finmart.ug','warning'));break;
      case 'logout':openConfirm('Sign out of FinMart?','You will return to the local sign-in screen. Your saved browser data will remain on this device.',()=>showLogin(),'Sign Out');break;
      case 'account':openAccount();break;
      case 'backup':exportBackup();break;
    }
  });
  document.addEventListener('submit',e=>{
    if(e.target.id==='modalForm'){e.preventDefault();if(modalHandler){const result=modalHandler(new FormData(e.target));if(result!==false&&$('#modalRoot .modal')){/* handler owns close and feedback */}}}
    if(e.target.id==='settingsForm'){e.preventDefault();saveSettings();}
    if(e.target.id==='loginForm'){e.preventDefault();const fd=new FormData(e.target);if(!fd.get('username')||!fd.get('password')){toast('Enter username and password.','error');return;}closeModal();renderPage();toast('Welcome back to FinMart.');}
    if(e.target.id==='supportForm'){e.preventDefault();const fd=new FormData(e.target);db.audit.unshift({id:idNext('LOG',db.audit),action:`Support request submitted: ${fd.get('subject')}`,user:'Kisakye Paul',date:today(),time:timeNow()});saveDatabase();closeModal();toast('Your support request has been recorded locally.');renderPage();}
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='globalSearch')renderGlobalResults(e.target.value);
    if(e.target.id==='tableSearch'){pageState.search=e.target.value;pageState.page=1;const pos=e.target.selectionStart;renderPage();const inp=$('#tableSearch');if(inp){inp.focus();inp.setSelectionRange(pos,pos);}}
    if(e.target.id==='posSearch'||e.target.id==='posCategory')filterPOS();
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='tableFilter'){pageState.filter=e.target.value;pageState.page=1;renderPage();}
    if(e.target.id==='tablePageSize'){pageState.perPage=Number(e.target.value);pageState.page=1;renderPage();}
    if(e.target.id==='posCategory')filterPOS();
    if(e.target.id==='salesRange'){dashboardRange=e.target.value;renderPage();toast(`Sales overview updated: ${dashboardRange}.`);}
    if(e.target.id==='reportPeriod'){reportRange=e.target.value;renderPage();toast(`Reports updated: ${reportRange}.`);}
    if(e.target.id==='topProductRange'){topProductRange=e.target.value;renderPage();}
  });
  function filterPOS(){const q=($('#posSearch')?.value||'').toLowerCase(),cat=$('#posCategory')?.value||'All';const arr=db.products.filter(p=>p.status==='Active'&&(cat==='All'||p.category===cat)&&(p.name+' '+p.sku+' '+p.barcode).toLowerCase().includes(q));$('#posProductGrid').innerHTML=renderPOSProducts(arr);}
  function saveSettings(){const form=$('#settingsForm');if(!form)return;const fd=new FormData(form);for(const [k,v] of fd.entries()){const el=form.elements[k];if(el?.type==='number')db.settings[k]=Number(v||0);else db.settings[k]=v;}['notifications','compactTables'].forEach(k=>{const el=form.elements[k];if(el)db.settings[k]=el.checked;});saveDatabase();renderPage();toast('System settings saved.');}
  function createEfris(){const sale=db.transactions.find(t=>t.type==='Sale'&&!db.efris.some(e=>e.transaction===t.id));if(!sale){toast('There are no unregistered sales to prepare.','warning');return;}openConfirm('Create local e-Invoice record?',`Create a local eFRIS preparation record for <b>${esc(sale.id)}</b> (${money(sale.amount)})? This does not submit anything to URA.`,()=>{db.efris.unshift({id:`EFR-${new Date().getFullYear()}-${String(db.efris.length+1).padStart(4,'0')}`,transaction:sale.id,customer:sale.customer,date:sale.date,amount:sale.amount,status:'Pending',reference:'—'});saveDatabase();renderPage();toast('Local e-Invoice record created.');},'Create record');}
  function openSupportTicket(){openModal('Create Support Ticket',`<form id="supportForm"><div class="form-grid"><div class="field"><label>Your name *</label><input name="name" value="Kisakye Paul" required /></div><div class="field"><label>Contact email *</label><input type="email" name="email" value="${esc(db.settings.email)}" required /></div><div class="field full"><label>Subject *</label><input name="subject" required placeholder="Briefly describe the issue" /></div><div class="field full"><label>Issue details *</label><textarea name="message" required placeholder="What happened? What did you expect? Include the module and steps..."></textarea></div></div></form>`,null,{submitLabel:'Submit Ticket',formId:'supportForm'});}
  function openAccount(){openModal('Administrator Account',`<div style="display:flex;align-items:center;gap:13px;margin-bottom:16px"><div class="avatar" style="width:56px;height:56px;font-size:17px">KP</div><div><b style="font-size:14px">Kisakye Paul</b><div style="color:#71809b;font-size:11px;margin-top:3px">System Administrator</div></div></div><div class="setting-row"><strong>Username</strong><span>administrator</span></div><div class="setting-row"><strong>Access role</strong><span class="status active">Administrator</span></div><div class="setting-row"><strong>Session type</strong><span>Local demonstration</span></div>`,null,{footer:false});}
  function showLogin(){openModal('FinMart Sign In',`<div style="text-align:center;margin-bottom:16px"><div style="font-size:30px">🛒</div><b style="font-size:19px;color:#0c2b65">FinMart Supermarket</b><p class="confirm-copy">This is a local prototype. Enter any non-empty username and password to reopen the dashboard.</p></div><form id="loginForm"><div class="field"><label>Username</label><input name="username" required value="administrator" /></div><div class="field" style="margin-top:12px"><label>Password</label><input name="password" type="password" required /></div></form>`,fd=>{if(!fd.get('username')||!fd.get('password')){toast('Enter username and password.','error');return false;}closeModal();renderPage();toast('Welcome back to FinMart.');},{formId:'loginForm'});}

  // Header controls and keyboard shortcuts.
  $('#menuToggle').addEventListener('click',()=>{$('#sidebar').classList.add('open');$('#sidebarScrim').classList.add('show');});
  $('#sidebarClose').addEventListener('click',closeSidebar);$('#sidebarScrim').addEventListener('click',closeSidebar);
  $('#notificationButton').addEventListener('click',()=>{toggleDropdown('notificationMenu');});
  $('#profileButton').addEventListener('click',()=>{toggleDropdown('profileMenu');});
  $('#profileMenu').addEventListener('click',e=>{const b=e.target.closest('[data-profile-action]');if(!b)return;const act=b.dataset.profileAction;closeDropdowns();if(act==='settings')setPage('settings');else if(act==='account')openAccount();else if(act==='backup')exportBackup();else if(act==='logout')openConfirm('Sign out of FinMart?','You will return to the local sign-in screen. Your saved browser data will remain on this device.',()=>showLogin(),'Sign Out');});
  document.addEventListener('click',e=>{if(!e.target.closest('.dropdown-anchor')&&!e.target.closest('.global-search-wrap'))closeDropdowns();if(e.target.matches('[data-modal-backdrop]'))closeModal();});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus();$('#globalSearch').select();}if(e.key==='Escape'){closeModal();closeDropdowns();closeSidebar();}});
  // Refresh the date and alert surfaces at load. All operations stay in the browser.
  $('#notificationMenu').innerHTML=notificationItems();
  const initialAlertCount=db.products.filter(p=>p.stock<=p.minStock).length+db.purchases.filter(p=>p.status==='Pending').length;$('#notificationCount').textContent=String(initialAlertCount);$('#notificationCount').style.display=initialAlertCount?'grid':'none';
  renderSidebar();renderPage();
})();

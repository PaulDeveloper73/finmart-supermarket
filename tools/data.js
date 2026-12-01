/* FinMart demo seed data. All records are stored locally in the browser. */
(function(){
  const today = new Date().toISOString().slice(0,10);
  const ago = n => { const d=new Date(today+'T12:00:00'); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); };
  window.FINMART_DEFAULTS = {
    products: [
      {id:'PRD-001',name:'Fresh Milk 1L',sku:'MIL-001',barcode:'6161100000012',category:'Dairy',unit:'Bottle',price:5500,cost:4100,stock:245,minStock:35,emoji:'🥛',soldUnits:245,status:'Active'},
      {id:'PRD-002',name:'Bread Loaf',sku:'BRD-001',barcode:'6161100000013',category:'Bakery',unit:'Piece',price:4000,cost:2800,stock:220,minStock:30,emoji:'🍞',soldUnits:220,status:'Active'},
      {id:'PRD-003',name:'Sugar 1Kg',sku:'SGR-001',barcode:'6161100000014',category:'Groceries',unit:'Pack',price:5200,cost:3900,stock:180,minStock:25,emoji:'🍚',soldUnits:180,status:'Active'},
      {id:'PRD-004',name:'Cooking Oil 5L',sku:'OIL-005',barcode:'6161100000015',category:'Groceries',unit:'Jerrycan',price:28500,cost:23500,stock:162,minStock:25,emoji:'🫗',soldUnits:162,status:'Active'},
      {id:'PRD-005',name:'Rice 1Kg',sku:'RIC-001',barcode:'6161100000016',category:'Groceries',unit:'Pack',price:4500,cost:3300,stock:25,minStock:40,emoji:'🍚',status:'Active'},
      {id:'PRD-006',name:'Mineral Water 1.5L',sku:'WAT-015',barcode:'6161100000017',category:'Beverages',unit:'Bottle',price:2500,cost:1500,stock:310,minStock:45,emoji:'💧',status:'Active'},
      {id:'PRD-007',name:'Soda 500ml',sku:'SOD-050',barcode:'6161100000018',category:'Beverages',unit:'Bottle',price:2000,cost:1250,stock:86,minStock:35,emoji:'🥤',status:'Active'},
      {id:'PRD-008',name:'Eggs Tray (30)',sku:'EGG-030',barcode:'6161100000019',category:'Dairy',unit:'Tray',price:16000,cost:13200,stock:42,minStock:15,emoji:'🥚',status:'Active'},
      {id:'PRD-009',name:'Laundry Soap',sku:'SOP-001',barcode:'6161100000020',category:'Household',unit:'Bar',price:3500,cost:2300,stock:128,minStock:25,emoji:'🧼',status:'Active'},
      {id:'PRD-010',name:'Toilet Tissue 4 Pack',sku:'TIS-004',barcode:'6161100000021',category:'Household',unit:'Pack',price:7000,cost:5200,stock:64,minStock:20,emoji:'🧻',status:'Active'},
      {id:'PRD-011',name:'Maize Flour 2Kg',sku:'MAZ-002',barcode:'6161100000022',category:'Groceries',unit:'Pack',price:6500,cost:4800,stock:96,minStock:25,emoji:'🌽',status:'Active'},
      {id:'PRD-012',name:'Tomatoes 1Kg',sku:'TOM-001',barcode:'6161100000023',category:'Fresh Produce',unit:'Kg',price:4000,cost:2500,stock:14,minStock:20,emoji:'🍅',status:'Active'},
      {id:'PRD-013',name:'Bananas 1 Bunch',sku:'BAN-001',barcode:'6161100000024',category:'Fresh Produce',unit:'Bunch',price:5000,cost:3000,stock:0,minStock:15,emoji:'🍌',status:'Active'},
      {id:'PRD-014',name:'Tea Leaves 250g',sku:'TEA-250',barcode:'6161100000025',category:'Beverages',unit:'Pack',price:6000,cost:4200,stock:72,minStock:20,emoji:'🍵',status:'Active'},
      {id:'PRD-015',name:'Chicken Stock Cube',sku:'CHK-001',barcode:'6161100000026',category:'Groceries',unit:'Pack',price:1500,cost:850,stock:8,minStock:20,emoji:'🍲',status:'Active'},
      {id:'PRD-016',name:'Dishwashing Liquid',sku:'DIS-001',barcode:'6161100000027',category:'Household',unit:'Bottle',price:8500,cost:6100,stock:51,minStock:15,emoji:'🧴',status:'Active'},
      {id:'PRD-017',name:'Yoghurt 500ml',sku:'YOG-500',barcode:'6161100000028',category:'Dairy',unit:'Bottle',price:4500,cost:3200,stock:0,minStock:18,emoji:'🥛',status:'Inactive'},
      {id:'PRD-018',name:'Apples 1Kg',sku:'APP-001',barcode:'6161100000029',category:'Fresh Produce',unit:'Kg',price:9000,cost:6500,stock:33,minStock:18,emoji:'🍎',status:'Active'}
    ],
    customers: [
      {id:'CUS-001',name:'Grace Namusoke',phone:'+256 772 410 221',email:'grace.n@example.com',type:'Retail',balance:0,joined:ago(145),status:'Active'},
      {id:'CUS-002',name:'Kampala Fresh Café',phone:'+256 701 225 190',email:'orders@kfcafe.ug',type:'Wholesale',balance:125000,joined:ago(120),status:'Active'},
      {id:'CUS-003',name:'Peter Ssemanda',phone:'+256 783 090 441',email:'peter.s@example.com',type:'Retail',balance:0,joined:ago(96),status:'Active'},
      {id:'CUS-004',name:'Joyce Atim',phone:'+256 755 321 607',email:'joyce.atim@example.com',type:'Retail',balance:18000,joined:ago(85),status:'Active'},
      {id:'CUS-005',name:'Bright School Canteen',phone:'+256 712 100 880',email:'procurement@bright.ug',type:'Wholesale',balance:245000,joined:ago(71),status:'Active'},
      {id:'CUS-006',name:'Robert Kato',phone:'+256 774 882 091',email:'robert.k@example.com',type:'Retail',balance:0,joined:ago(52),status:'Active'},
      {id:'CUS-007',name:'Amina Nakato',phone:'+256 704 551 229',email:'amina.n@example.com',type:'Retail',balance:0,joined:ago(24),status:'Active'}
    ],
    suppliers: [
      {id:'SUP-001',name:'Agro Supplies Uganda',contact:'David Mugisha',phone:'+256 772 222 100',email:'sales@agrosupplies.ug',address:'Namanve Industrial Park',balance:350000,status:'Active'},
      {id:'SUP-002',name:'Fresh Dairy Ltd',contact:'Sarah Nanyonga',phone:'+256 701 333 200',email:'orders@freshdairy.ug',address:'Mbarara Road, Kampala',balance:0,status:'Active'},
      {id:'SUP-003',name:'Kampala Bakers',contact:'James Ouma',phone:'+256 783 444 300',email:'dispatch@kampalabakers.ug',address:'Industrial Area, Kampala',balance:78000,status:'Active'},
      {id:'SUP-004',name:'Prime Beverages',contact:'Moses Okello',phone:'+256 755 555 400',email:'info@primebev.ug',address:'Nakawa, Kampala',balance:0,status:'Active'},
      {id:'SUP-005',name:'Household Essentials Co.',contact:'Lydia Nansubuga',phone:'+256 712 666 500',email:'sales@hec.ug',address:'Bweyogerere, Kampala',balance:125000,status:'Active'}
    ],
    employees: [
      {id:'EMP-001',name:'Kisakye Paul',role:'Administrator',phone:'+256 774 185 964',email:'paul@finmart.ug',salary:1800000,joined:ago(680),status:'Active'},
      {id:'EMP-002',name:'Sarah Namutebi',role:'Cashier',phone:'+256 772 101 202',email:'sarah@finmart.ug',salary:650000,joined:ago(420),status:'Active'},
      {id:'EMP-003',name:'Brian Okello',role:'Store Manager',phone:'+256 701 404 505',email:'brian@finmart.ug',salary:950000,joined:ago(360),status:'Active'},
      {id:'EMP-004',name:'Ruth Nakimuli',role:'Inventory Clerk',phone:'+256 783 606 707',email:'ruth@finmart.ug',salary:620000,joined:ago(235),status:'Active'},
      {id:'EMP-005',name:'Daniel Ssekyanzi',role:'Cashier',phone:'+256 755 808 909',email:'daniel@finmart.ug',salary:650000,joined:ago(110),status:'On Leave'}
    ],
    transactions: [
      {id:'INV-000248',type:'Sale',date:today,time:'10:15 AM',customer:'Grace Namusoke',amount:185000,payment:'Mobile Money',status:'Paid',items:4,profit:42000},
      {id:'INV-000247',type:'Sale',date:today,time:'09:52 AM',customer:'Walk-in Customer',amount:120000,payment:'Cash',status:'Paid',items:3,profit:28000},
      {id:'PUR-000045',type:'Purchase',date:today,time:'09:30 AM',customer:'Agro Supplies Uganda',amount:650000,payment:'Bank',status:'Pending',items:8,profit:0},
      {id:'INV-000246',type:'Sale',date:today,time:'09:20 AM',customer:'Peter Ssemanda',amount:95000,payment:'Card',status:'Paid',items:2,profit:21000},
      {id:'INV-000241',type:'Sale',date:today,time:'08:55 AM',customer:'Kampala Fresh Café',amount:700000,payment:'Bank',status:'Paid',items:24,profit:145000},
      {id:'INV-000240',type:'Sale',date:today,time:'08:40 AM',customer:'Bright School Canteen',amount:650000,payment:'Mobile Money',status:'Paid',items:21,profit:132000},
      {id:'INV-000239',type:'Sale',date:today,time:'08:22 AM',customer:'Walk-in Customer',amount:730500,payment:'Cash',status:'Paid',items:19,profit:155000},
      {id:'INV-000245',type:'Sale',date:ago(1),time:'05:44 PM',customer:'Joyce Atim',amount:76000,payment:'Cash',status:'Paid',items:5,profit:18000},
      {id:'INV-000244',type:'Sale',date:ago(1),time:'03:10 PM',customer:'Walk-in Customer',amount:232000,payment:'Mobile Money',status:'Paid',items:7,profit:53000},
      {id:'INV-000243',type:'Sale',date:ago(2),time:'11:38 AM',customer:'Kampala Fresh Café',amount:415000,payment:'Bank',status:'Paid',items:12,profit:88000},
      {id:'INV-000242',type:'Sale',date:ago(3),time:'02:16 PM',customer:'Robert Kato',amount:58000,payment:'Cash',status:'Paid',items:2,profit:14000}
    ],
    purchases: [
      {id:'PUR-000045',supplier:'Agro Supplies Uganda',date:today,dueDate:ago(-7),items:8,amount:650000,paid:300000,status:'Pending'},
      {id:'PUR-000044',supplier:'Fresh Dairy Ltd',date:ago(2),dueDate:ago(2),items:5,amount:420000,paid:420000,status:'Received'},
      {id:'PUR-000043',supplier:'Kampala Bakers',date:ago(4),dueDate:ago(4),items:3,amount:280000,paid:280000,status:'Received'},
      {id:'PUR-000042',supplier:'Prime Beverages',date:ago(7),dueDate:ago(7),items:6,amount:510000,paid:510000,status:'Received'},
      {id:'PUR-000041',supplier:'Household Essentials Co.',date:ago(10),dueDate:ago(10),items:4,amount:375000,paid:275000,status:'Pending'}
    ],
    expenses: [
      {id:'EXP-00071',category:'Utilities',description:'Electricity bill - November',date:ago(2),amount:245000,payment:'Bank',status:'Paid'},
      {id:'EXP-00070',category:'Transport',description:'Supplier delivery and fuel',date:ago(3),amount:85000,payment:'Cash',status:'Paid'},
      {id:'EXP-00069',category:'Rent',description:'Warehouse rent',date:ago(5),amount:850000,payment:'Bank',status:'Paid'},
      {id:'EXP-00068',category:'Salaries',description:'Casual staff allowance',date:ago(8),amount:180000,payment:'Mobile Money',status:'Pending'},
      {id:'EXP-00067',category:'Maintenance',description:'POS printer service',date:ago(11),amount:65000,payment:'Cash',status:'Paid'}
    ],
    efris: [
      {id:'EFR-2026-0008',transaction:'INV-000248',customer:'Grace Namusoke',date:today,amount:185000,status:'Fiscalised',reference:'URA-FS-817204'},
      {id:'EFR-2026-0007',transaction:'INV-000247',customer:'Walk-in Customer',date:today,amount:120000,status:'Pending',reference:'—'},
      {id:'EFR-2026-0006',transaction:'INV-000246',customer:'Peter Ssemanda',date:ago(1),amount:95000,status:'Fiscalised',reference:'URA-FS-817112'}
    ],
    settings:{businessName:'FinMart Supermarket',phone:'+256 774 185 964',email:'hello@finmart.ug',address:'Kampala, Uganda',currency:'UGX',taxRate:18,lowStockThreshold:20,receiptFooter:'Thank you for shopping with FinMart!',notifications:true,compactTables:false},
    audit:[{id:'LOG-001',action:'Signed in to FinMart',user:'Kisakye Paul',date:today,time:'08:02 AM'}]
  };
})();

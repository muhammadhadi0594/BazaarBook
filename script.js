let transactions=[
 {date:'06 Jun 2026',customer:'Ali General Store',type:'Credit',details:'Basmati Rice 25kg',amount:41000,status:'Pending'},
 {date:'05 Jun 2026',customer:'Ahmed Traders',type:'Debit',details:'Cash Payment',amount:15000,status:'Paid'},
 {date:'04 Jun 2026',customer:'Usman Mart',type:'Credit',details:'Sugar Bags',amount:27500,status:'Pending'},
 {date:'03 Jun 2026',customer:'Khan Store',type:'Debit',details:'Partial Payment',amount:8000,status:'Paid'}
];
let customers=[
 {name:'Ali General Store',phone:'0321-1111111',balance:41000,status:'High Risk'},
 {name:'Ahmed Traders',phone:'0300-2222222',balance:18500,status:'Normal'},
 {name:'Usman Mart',phone:'0333-3333333',balance:27500,status:'Reminder Due'},
 {name:'Khan Store',phone:'0345-4444444',balance:12000,status:'Normal'}
];
const inventory=[
 {item:'Basmati Rice 25kg',stock:76,sold:'High'},
 {item:'Cooking Oil Carton',stock:42,sold:'Medium'},
 {item:'Sugar Bag',stock:18,sold:'High'},
 {item:'Tea Packets',stock:55,sold:'Medium'},
 {item:'Flour Bag',stock:31,sold:'High'},
 {item:'Soap Carton',stock:63,sold:'Low'}
];
function money(n){return 'Rs '+n.toLocaleString()}
function recalcCustomerBalances(){
 customers.forEach(c=>{
   let credit=transactions.filter(t=>t.customer===c.name && t.type==='Credit').reduce((s,t)=>s+t.amount,0);
   let debit=transactions.filter(t=>t.customer===c.name && t.type==='Debit').reduce((s,t)=>s+t.amount,0);
   c.balance=Math.max(c.openingBalance||0,0)+credit-debit;
   if(c.balance>30000)c.status='High Risk';
   else if(c.balance>15000)c.status='Reminder Due';
   else if(c.status!=='Normal')c.status='Normal';
 });
}
function render(){
 recalcCustomerBalances();
 let credit=transactions.filter(t=>t.type==='Credit').reduce((s,t)=>s+t.amount,0);
 let debit=transactions.filter(t=>t.type==='Debit').reduce((s,t)=>s+t.amount,0);
 document.getElementById('receivable').textContent=money(credit-debit);
 document.getElementById('paid').textContent=money(debit);
 document.getElementById('activeCustomers').textContent=customers.length;
 document.getElementById('recentTransactions').innerHTML=transactions.slice(0,5).map(t=>`<div class="tx"><div><b>${t.customer}</b><br><small>${t.details} • ${t.date}</small></div><span class="badge ${t.type==='Credit'?'credit':'debit'}">${t.type} ${money(t.amount)}</span></div>`).join('');
 document.getElementById('ledgerTable').innerHTML=transactions.map(t=>`<tr><td>${t.date}</td><td>${t.customer}</td><td><span class="badge ${t.type==='Credit'?'credit':'debit'}">${t.type}</span></td><td>${t.details}</td><td>${money(t.amount)}</td><td>${t.status}</td></tr>`).join('');
 document.getElementById('customerCards').innerHTML=customers.map(c=>`<div class="customer-card"><h3>${c.name}</h3><p>${c.phone}</p><p>Balance: <b>${money(c.balance)}</b></p><p>Status: ${c.status}</p><button class="whatsapp" onclick="sendReminder('${c.name}')">WhatsApp Reminder</button></div>`).join('');
 document.getElementById('mCustomer').innerHTML=customers.map(c=>`<option>${c.name}</option>`).join('');
 document.getElementById('inventoryList').innerHTML=inventory.map(i=>`<div class="stock"><h3>${i.item}</h3><p>Stock: ${i.stock} units</p><p>Sales: ${i.sold}</p><div class="bar"><div class="fill" style="width:${i.stock}%"></div></div></div>`).join('');
}
document.querySelectorAll('.nav').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav,.screen').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.getElementById(btn.dataset.screen).classList.add('active');document.getElementById('pageTitle').textContent=btn.textContent;}));
function openAddModal(){render();document.getElementById('addModal').classList.add('show')}function closeAddModal(){document.getElementById('addModal').classList.remove('show')}
function openCustomerModal(){document.getElementById('customerModal').classList.add('show')}function closeCustomerModal(){document.getElementById('customerModal').classList.remove('show')}
function addTransaction(){transactions.unshift({date:'06 Jun 2026',customer:mCustomer.value,type:mType.value,details:mDetails.value,amount:Number(mAmount.value),status:mType.value==='Credit'?'Pending':'Paid'});closeAddModal();render();alert('Transaction saved and customer balance updated automatically!')}
function addCustomer(){
 const name=cName.value.trim();
 if(!name){alert('Please enter customer name');return}
 if(customers.some(c=>c.name.toLowerCase()===name.toLowerCase())){alert('Customer already exists');return}
 customers.unshift({name,phone:cPhone.value.trim()||'Not added',openingBalance:Number(cOpening.value)||0,balance:Number(cOpening.value)||0,status:cStatus.value});
 closeCustomerModal();
 render();
 document.querySelector('[data-screen=customers]').click();
 alert('Customer added successfully! Now you can select this customer in Add Transaction.');
}
function simulateOCR(){document.getElementById('ocrResult').style.display='block';document.getElementById('ocrResult').innerHTML='<h3>Extracted Data</h3><p><b>Customer:</b> Ahmed Traders</p><p><b>Product:</b> Cooking Oil Carton</p><p><b>Amount:</b> Rs 18,500</p><p><b>Action:</b> Ready to add into Digital Ledger</p>'}
function sendReminder(name){alert('WhatsApp reminder sent to '+name+' for pending payment.')}
render();

/* Shared prototype logic using localStorage to simulate backend
Data model (stored in localStorage under key 'cafeteria_data'):
{
  menus: { 'YYYY-MM-DD': [ {id, name, description, price} ] },
  bookings: [ {id, studentId, studentName, date, menuId, status, consumedAt, code} ],
}
*/

const STORAGE_KEY = 'cafeteria_data_v1';

function loadData(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw) return {menus:{}, bookings:[]};
  try{ return JSON.parse(raw);}catch(e){console.error(e); return {menus:{}, bookings:[]};}
}

function saveData(data){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function ensureDateMenu(date){
  const data = loadData();
  if(!data.menus[date]) data.menus[date]=[];
  saveData(data);
  return data.menus[date];
}

function addMenuItem(date, item){
  const data = loadData();
  data.menus[date] = data.menus[date] || [];
  item.id = 'm_'+Date.now()+'_'+Math.random().toString(36).slice(2,8);
  data.menus[date].push(item);
  saveData(data);
  // notify other tabs
  localStorage.setItem('cafeteria_event','menu_updated_'+Date.now());
  return item;
}

function updateMenuItem(date, itemId, patch){
  const data = loadData();
  const arr = data.menus[date] || [];
  const idx = arr.findIndex(m=>m.id===itemId);
  if(idx===-1) return false;
  data.menus[date][idx] = {...data.menus[date][idx], ...patch};
  saveData(data);
  localStorage.setItem('cafeteria_event','menu_updated_'+Date.now());
  return true;
}

function deleteMenuItem(date, itemId){
  const data = loadData();
  data.menus[date] = (data.menus[date] || []).filter(m=>m.id!==itemId);
  saveData(data);
  localStorage.setItem('cafeteria_event','menu_updated_'+Date.now());
}

function addBooking({studentId, studentName, date, menuId}){
  const data = loadData();
  const code = Math.random().toString(36).slice(2,8).toUpperCase();
  const booking = {id:'b_'+Date.now()+'_'+Math.random().toString(36,8), studentId, studentName, date, menuId, status:'booked', consumedAt:null, code};
  data.bookings.push(booking);
  saveData(data);
  localStorage.setItem('cafeteria_event','booking_added_'+Date.now());
  return booking;
}

function getBookingsForDate(date){
  const data = loadData();
  return data.bookings.filter(b=>b.date===date);
}

function updateBookingStatus(bookingId, status){
  const data = loadData();
  const idx = data.bookings.findIndex(b=>b.id===bookingId);
  if(idx===-1) return false;
  data.bookings[idx].status = status;
  if(status==='consumed') data.bookings[idx].consumedAt = new Date().toISOString();
  saveData(data);
  localStorage.setItem('cafeteria_event','booking_updated_'+Date.now());
  return true;
}

function validateBookingCode(studentId, code){
  const data = loadData();
  const now = new Date();
  const today = now.toISOString().slice(0,10);
  const match = data.bookings.find(b=>b.studentId===studentId && b.code===code && b.date===today && b.status==='booked');
  return !!match;
}

function aggregateReports(){
  const data = loadData();
  // bookings per day and consumption
  const byDate = {};
  for(const b of data.bookings){
    byDate[b.date] = byDate[b.date] || {booked:0, consumed:0};
    byDate[b.date].booked++;
    if(b.status==='consumed') byDate[b.date].consumed++;
  }
  // top items
  const itemCount = {};
  for(const b of data.bookings){
    itemCount[b.menuId] = itemCount[b.menuId] || {count:0, name:''};
    itemCount[b.menuId].count++;
    // find name
    for(const d in data.menus){
      const mi = data.menus[d].find(m=>m.id===b.menuId);
      if(mi){ itemCount[b.menuId].name = mi.name; break}
    }
  }
  const top = Object.entries(itemCount).map(([id,v])=>({id, name:v.name, count:v.count})).sort((a,b)=>b.count-a.count);
  return {byDate, top};
}

// Helper to prepare chart-friendly series from aggregateReports
function chartData(){
  const agg = aggregateReports();
  // byDate: sorted labels and booked/consumed arrays
  const dates = Object.keys(agg.byDate).sort();
  const labels = dates;
  const bookedSeries = dates.map(d=>agg.byDate[d].booked||0);
  const consumedSeries = dates.map(d=>agg.byDate[d].consumed||0);
  const topItems = agg.top.slice(0,10);
  const topLabels = topItems.map(t=>t.name||t.id);
  const topCounts = topItems.map(t=>t.count);
  return {labels, bookedSeries, consumedSeries, topLabels, topCounts};
}

// Seed demo data
function seedDemo(){
  const data = loadData();
  // Clear and reseed
  data.menus = {};
  data.bookings = [];
  
  const today = new Date();
  const dates = [];
  for(let i=0;i<7;i++){ const d = new Date(today.getTime() - (6-i)*24*3600*1000); dates.push(d.toISOString().slice(0,10)); }
  
  // create sample menu items for each date
  const sampleItems = [
    {name:'Chicken Biryani', description:'Fragrant basmati rice with tender chicken', price:300},
    {name:'Vegetable Curry', description:'Fresh seasonal vegetables in rich gravy', price:200},
    {name:'Fish Fry', description:'Crispy spiced local fish', price:350},
    {name:'Paneer Tikka', description:'Grilled cottage cheese with spices', price:280},
    {name:'Dal Makhani', description:'Creamy black lentils', price:220},
    {name:'Chicken Tikka Masala', description:'Tender chicken in tomato cream sauce', price:320},
    {name:'Mixed Veg Fried Rice', description:'Colorful stir-fried rice', price:210},
    {name:'Mutton Rogan Josh', description:'Aromatic lamb curry', price:400}
  ];
  
  dates.forEach(d=>{ 
    // 5-6 items per day
    const dayItems = sampleItems.slice(0, 5 + Math.floor(Math.random()*2));
    data.menus[d] = dayItems.map(it=>({
      id:'m_'+Date.now()+'_'+Math.random().toString(36).slice(2,8), 
      name:it.name, 
      description:it.description, 
      price:it.price
    })); 
  });
  
  // create bookings
  const students = [
    {id:'S1001', name:'Alice Johnson'},
    {id:'S1002', name:'Bob Smith'},
    {id:'S1003', name:'Chandra Kumar'},
    {id:'S1004', name:'Dinesh Patel'},
    {id:'S1005', name:'Elena Rodriguez'},
    {id:'S1006', name:'Fatima Ali'},
    {id:'S1007', name:'George Chen'},
    {id:'S1008', name:'Hina Sharma'}
  ];
  
  for(const d of dates){
    // 8-15 bookings per day
    const n = Math.floor(Math.random()*8)+8;
    for(let i=0;i<n;i++){
      const stu = students[Math.floor(Math.random()*students.length)];
      const menuList = data.menus[d];
      const mi = menuList[Math.floor(Math.random()*menuList.length)];
      // 80% consumed, 15% confirmed, 5% booked/cancelled
      const rand = Math.random();
      let status = 'consumed';
      if(rand > 0.8) status = rand > 0.95 ? 'cancelled' : 'confirmed';
      if(d === dates[dates.length-1]) status = Math.random() < 0.6 ? 'consumed' : 'booked'; // today: some pending
      
      const code = Math.random().toString(36).slice(2,8).toUpperCase();
      data.bookings.push({
        id:'b_'+Date.now()+'_'+Math.random().toString(36).slice(2,8), 
        studentId:stu.id, 
        studentName:stu.name, 
        date:d, 
        menuId:mi.id, 
        status, 
        consumedAt: status==='consumed'? new Date().toISOString():null, 
        code
      });
    }
  }
  
  saveData(data);
  localStorage.setItem('cafeteria_event','seeded_'+Date.now());
}

function clearAll(){ localStorage.removeItem(STORAGE_KEY); localStorage.setItem('cafeteria_event','cleared_'+Date.now()); }

function kpiForDate(date){
  const data = loadData();
  const todays = data.bookings.filter(b=>b.date===date);
  const booked = todays.length;
  const consumed = todays.filter(b=>b.status==='consumed').length;
  const items = (data.menus[date]||[]).length;
  return {booked, consumed, items};
}

// Utility: format currency
function fmtCurrency(n){ return 'KES '+Number(n).toFixed(2); }

// Simple event listener to allow pages to respond to localStorage changes.
window.addEventListener('storage', (e)=>{
  if(e.key==='cafeteria_event'){
    // custom event for app
    window.dispatchEvent(new Event('cafeteria:changed'));
  }
});

export default {
  loadData, saveData, ensureDateMenu, addMenuItem, updateMenuItem, deleteMenuItem,
  addBooking, getBookingsForDate, updateBookingStatus, validateBookingCode, aggregateReports, chartData, fmtCurrency
};

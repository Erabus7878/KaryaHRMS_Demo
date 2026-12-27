export const employees=[
{id:'KAR-001',name:'Aarav Mehta',role:'Product Manager',dept:'Product',branch:'Gurugram HQ',manager:'Arjun Bhatia',email:'aarav.mehta@abcorg.in',phone:'+91 98710 42180',status:'Active',type:'Full-time',joined:'12 Feb 2023',location:'Office',avatar:'AM',color:'violet',leave:12,attendance:'Present'},
{id:'KAR-002',name:'Neha Kapoor',role:'Head of Product',dept:'Product & Design',branch:'Gurugram HQ',manager:'Ishita Rao',email:'neha.kapoor@abcorg.in',phone:'+91 98102 11562',status:'Active',type:'Full-time',joined:'04 Jun 2022',location:'Hybrid',avatar:'NK',color:'rose',leave:16,attendance:'Present'},
{id:'KAR-003',name:'Kabir Sharma',role:'Engineering Manager',dept:'Engineering',branch:'Noida Office',manager:'Rohan Khanna',email:'kabir.sharma@abcorg.in',phone:'+91 98991 70345',status:'Active',type:'Full-time',joined:'18 Sep 2021',location:'Remote',avatar:'KS',color:'blue',leave:8,attendance:'Late'},
{id:'KAR-004',name:'Ishita Rao',role:'People & Operations Manager',dept:'People & Operations',branch:'Gurugram HQ',manager:'Rohan Khanna',email:'ishita.rao@abcorg.in',phone:'+91 98111 82460',status:'Active',type:'Full-time',joined:'02 Jan 2024',location:'Office',avatar:'IR',color:'amber',leave:11,attendance:'Present'},
{id:'KAR-005',name:'Dev Malhotra',role:'Business Lead',dept:'Business & Finance',branch:'Delhi Office',manager:'Rohan Khanna',email:'dev.malhotra@abcorg.in',phone:'+91 98731 22541',status:'On Notice',type:'Full-time',joined:'14 Mar 2022',location:'Field',avatar:'DM',color:'green',leave:4,attendance:'On Leave'},
{id:'KAR-006',name:'Priya Nair',role:'Finance Manager',dept:'Finance',branch:'Gurugram HQ',manager:'Rohan Khanna',email:'priya.nair@abcorg.in',phone:'+91 98990 66321',status:'Active',type:'Full-time',joined:'19 Nov 2020',location:'Office',avatar:'PN',color:'rose',leave:19,attendance:'Present'},
{id:'KAR-007',name:'Arjun Bhatia',role:'Sales Manager',dept:'Sales',branch:'Delhi Office',manager:'Dev Malhotra',email:'arjun.bhatia@abcorg.in',phone:'+91 98108 45621',status:'Active',type:'Full-time',joined:'05 Aug 2021',location:'Office',avatar:'AB',color:'violet',leave:13,attendance:'Present'},
{id:'KAR-008',name:'Sara Khan',role:'UX Designer',dept:'Design',branch:'Noida Office',manager:'Neha Kapoor',email:'sara.khan@abcorg.in',phone:'+91 98201 78442',status:'Active',type:'Full-time',joined:'11 Apr 2024',location:'Hybrid',avatar:'SK',color:'amber',leave:9,attendance:'Present'},
{id:'KAR-009',name:'Rohan Khanna',role:'Chief Executive Officer',dept:'Leadership',branch:'Gurugram HQ',manager:'Board of Directors',email:'rohan.khanna@abcorg.in',phone:'+91 98110 40019',status:'Active',type:'Full-time',joined:'04 Jan 2018',location:'Office',avatar:'RK',color:'violet',leave:15,attendance:'Present'}
];
export const leaveRequests=[
{id:'LV-24018',name:'Kabir Sharma',avatar:'KS',type:'Casual Leave',from:'22 Dec 2026',to:'23 Dec 2026',days:2,status:'Pending',submitted:'18 Dec 2026'},
{id:'LV-24017',name:'Ishita Rao',avatar:'IR',type:'Sick Leave',from:'21 Dec 2026',to:'21 Dec 2026',days:1,status:'Pending',submitted:'19 Dec 2026'},
{id:'LV-24016',name:'Sara Khan',avatar:'SK',type:'Earned Leave',from:'28 Dec 2026',to:'30 Dec 2026',days:3,status:'Approved',submitted:'15 Dec 2026'},
{id:'LV-24015',name:'Dev Malhotra',avatar:'DM',type:'Casual Leave',from:'18 Dec 2026',to:'18 Dec 2026',days:1,status:'Approved',submitted:'14 Dec 2026'}
];
export const expenses=[
{id:'EXP-1182',employee:'Kabir Sharma',category:'Travel',date:'17 Dec 2026',amount:2850,currency:'INR',status:'Manager Review',description:'Client visit · Noida'},
{id:'EXP-1181',employee:'Ishita Rao',category:'Meals',date:'16 Dec 2026',amount:1240,currency:'INR',status:'Finance Review',description:'Team working lunch'},
{id:'EXP-1180',employee:'Sara Khan',category:'Software',date:'15 Dec 2026',amount:49,currency:'USD',status:'Approved',description:'Design tool subscription'},
{id:'EXP-1179',employee:'Arjun Bhatia',category:'Travel',date:'13 Dec 2026',amount:1800,currency:'INR',status:'Paid',description:'Airport transfer'}
];
export const assets=[
{id:'KAR-AST-001',name:'MacBook Pro 14”',category:'Laptop',serial:'C02XK8P9LVDL',holder:'Aarav Mehta',condition:'Good',status:'Assigned',warranty:'12 Mar 2027'},
{id:'KAR-AST-002',name:'Dell Latitude 5440',category:'Laptop',serial:'DL5440-01932',holder:'Kabir Sharma',condition:'Good',status:'Assigned',warranty:'30 Aug 2027'},
{id:'KAR-AST-003',name:'iPhone 15',category:'Mobile',serial:'IP15-77192',holder:'Neha Kapoor',condition:'Good',status:'Assigned',warranty:'21 Sep 2027'},
{id:'KAR-AST-004',name:'HP LaserJet Pro',category:'Printer',serial:'HP-ML-88210',holder:'—',condition:'Fair',status:'Maintenance',warranty:'Expired'}
];
export const announcements=[
{title:'Year-end office schedule',tag:'Important',date:'19 Dec 2026',body:'The office will operate with a reduced support team during the final week of December. Please coordinate leave plans with your manager.'},
{title:'Annual benefits enrolment is open',tag:'Action required',date:'16 Dec 2026',body:'Review your benefits details and submit your selections by 30 December 2026.'},
{title:'Welcome to the ABC Org workspace',tag:'Announcement',date:'01 Dec 2026',body:'Your people, workplace and performance information is now available in Karya.'}
];
export const patients = [
  {
    id: 'P001',
    name: '张某某',
    gender: '男',
    age: 45,
    diagnosis: '2型糖尿病',
    department: '内分泌科',
    visitTime: '08:30',
    status: '待诊',
    room: '诊区1-01'
  },
  {
    id: 'P002',
    name: '李某某',
    gender: '女',
    age: 32,
    diagnosis: '上呼吸道感染',
    department: '呼吸内科',
    visitTime: '08:45',
    status: '就诊中',
    room: '诊区1-02'
  },
  {
    id: 'P003',
    name: '王某某',
    gender: '男',
    age: 58,
    diagnosis: '高血压病3级',
    department: '心血管内科',
    visitTime: '09:15',
    status: '待诊',
    room: '诊区1-03'
  },
  {
    id: 'P004',
    name: '赵某某',
    gender: '女',
    age: 28,
    diagnosis: '急性胃肠炎',
    department: '消化内科',
    visitTime: '09:30',
    status: '待诊',
    room: '诊区2-01'
  },
  {
    id: 'P005',
    name: '刘某某',
    gender: '男',
    age: 65,
    diagnosis: '慢性支气管炎',
    department: '呼吸内科',
    visitTime: '10:00',
    status: '待诊',
    room: '诊区2-02'
  },
  {
    id: 'P006',
    name: '陈某某',
    gender: '女',
    age: 42,
    diagnosis: '甲状腺功能亢进',
    department: '内分泌科',
    visitTime: '10:30',
    status: '待诊',
    room: '诊区2-03'
  },
  {
    id: 'P007',
    name: '杨某某',
    gender: '男',
    age: 52,
    diagnosis: '冠心病',
    department: '心血管内科',
    visitTime: '11:00',
    status: '待诊',
    room: '诊区3-01'
  },
  {
    id: 'P008',
    name: '黄某某',
    gender: '女',
    age: 38,
    diagnosis: '乳腺增生',
    department: '普外科',
    visitTime: '11:15',
    status: '待诊',
    room: '诊区3-02'
  },
  {
    id: 'P009',
    name: '吴某某',
    gender: '男',
    age: 70,
    diagnosis: '前列腺增生',
    department: '泌尿外科',
    visitTime: '14:00',
    status: '待诊',
    room: '诊区3-03'
  },
  {
    id: 'P010',
    name: '周某某',
    gender: '女',
    age: 48,
    diagnosis: '子宫肌瘤',
    department: '妇产科',
    visitTime: '14:30',
    status: '待诊',
    room: '诊区4-01'
  }
];

export const followUpPlans = [
  {
    id: 'F001',
    patientName: '张某某',
    content: '血糖复查',
    date: '2026-04-05',
    phone: '138****1234'
  },
  {
    id: 'F002',
    patientName: '王某某',
    content: '血压监测随访',
    date: '2026-04-06',
    phone: '139****5678'
  },
  {
    id: 'F003',
    patientName: '刘某某',
    content: '肺功能复查',
    date: '2026-04-08',
    phone: '137****9012'
  }
];

export const labTests = [
  {
    id: 'L001',
    patientName: '张某某',
    type: '血常规',
    status: '已出报告',
    time: '2026-04-01 09:30'
  },
  {
    id: 'L002',
    patientName: '李某某',
    type: '胸部CT',
    status: '检查中',
    time: '2026-04-02 10:15'
  },
  {
    id: 'L003',
    patientName: '王某某',
    type: '心电图',
    status: '已出报告',
    time: '2026-04-01 14:20'
  },
  {
    id: 'L004',
    patientName: '赵某某',
    type: '大便常规',
    status: '待检查',
    time: '2026-04-02 15:00'
  }
];

export const departmentNews = [
  {
    id: 'N001',
    title: '我院成功开展首例微创心脏搭桥手术',
    time: '2026-04-01',
    author: '医务科'
  },
  {
    id: 'N002',
    title: '内分泌科举办糖尿病健康教育讲座',
    time: '2026-03-31',
    author: '内分泌科'
  },
  {
    id: 'N003',
    title: '关于清明节门诊安排的通知',
    time: '2026-03-30',
    author: '院办公室'
  }
];

export const menuItems = [
  { id: 'workbench', name: '工作台', icon: '🏠' },
  { id: 'today', name: '今日就诊', icon: '📋' },
  { id: 'followup', name: '随访计划', icon: '📞' },
  { id: 'focus', name: '重点关注', icon: '⭐' },
  { id: 'lab', name: '检验检查', icon: '🔬' },
  { id: 'trash', name: '回收站', icon: '🗑️' }
];

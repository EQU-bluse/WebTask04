
export const patients = [
  {
    id: 'P001',
    name: '张某某',
    age: 45,
    gender: '男',
    department: '心内科',
    diagnosis: '高血压病2级',
    status: 'waiting',
    visitTime: '08:30',
    room: '诊室1',
    doctor: '李医生',
    phone: '138****1234',
    idCard: '310***********1234'
  },
  {
    id: 'P002',
    name: '王某某',
    age: 32,
    gender: '女',
    department: '内科',
    diagnosis: '急性上呼吸道感染',
    status: 'in_progress',
    visitTime: '08:45',
    room: '诊室2',
    doctor: '张医生',
    phone: '139****5678',
    idCard: '310***********5678'
  },
  {
    id: 'P003',
    name: '李某某',
    age: 58,
    gender: '男',
    department: '神经内科',
    diagnosis: '脑梗死恢复期',
    status: 'waiting',
    visitTime: '09:15',
    room: '诊室3',
    doctor: '王医生',
    phone: '137****9012',
    idCard: '310***********9012'
  },
  {
    id: 'P004',
    name: '陈某某',
    age: 6,
    gender: '女',
    department: '儿科',
    diagnosis: '支气管肺炎',
    status: 'completed',
    visitTime: '08:00',
    room: '诊室4',
    doctor: '刘医生',
    phone: '136****3456',
    idCard: '310***********3456'
  },
  {
    id: 'P005',
    name: '赵某某',
    age: 72,
    gender: '男',
    department: '骨科',
    diagnosis: '腰椎间盘突出症',
    status: 'waiting',
    visitTime: '09:30',
    room: '诊室5',
    doctor: '陈医生',
    phone: '135****7890',
    idCard: '310***********7890'
  },
  {
    id: 'P006',
    name: '孙某某',
    age: 28,
    gender: '女',
    department: '外科',
    diagnosis: '急性阑尾炎',
    status: 'follow_up',
    visitTime: '09:45',
    room: '诊室6',
    doctor: '赵医生',
    phone: '134****2345',
    idCard: '310***********2345'
  },
  {
    id: 'P007',
    name: '周某某',
    age: 52,
    gender: '男',
    department: '心内科',
    diagnosis: '冠心病',
    status: 'waiting',
    visitTime: '10:00',
    room: '诊室1',
    doctor: '李医生',
    phone: '133****6789',
    idCard: '310***********6789'
  },
  {
    id: 'P008',
    name: '吴某某',
    age: 41,
    gender: '女',
    department: '内科',
    diagnosis: '2型糖尿病',
    status: 'in_progress',
    visitTime: '10:15',
    room: '诊室2',
    doctor: '张医生',
    phone: '132****0123',
    idCard: '310***********0123'
  },
  {
    id: 'P009',
    name: '郑某某',
    age: 65,
    gender: '男',
    department: '神经内科',
    diagnosis: '帕金森病',
    status: 'follow_up',
    visitTime: '10:30',
    room: '诊室3',
    doctor: '王医生',
    phone: '131****4567',
    idCard: '310***********4567'
  },
  {
    id: 'P010',
    name: '刘某某',
    age: 8,
    gender: '男',
    department: '儿科',
    diagnosis: '疱疹性咽峡炎',
    status: 'waiting',
    visitTime: '10:45',
    room: '诊室4',
    doctor: '刘医生',
    phone: '130****8901',
    idCard: '310***********8901'
  }
];

export const followUpPlans = [
  {
    id: 'F001',
    patientId: 'P006',
    patientName: '孙某某',
    content: '术后伤口换药，复查血常规',
    date: '2026-04-05',
    doctor: '赵医生'
  },
  {
    id: 'F002',
    patientId: 'P009',
    patientName: '郑某某',
    content: '调整用药方案，评估运动功能',
    date: '2026-04-08',
    doctor: '王医生'
  },
  {
    id: 'F003',
    patientId: 'P003',
    patientName: '李某某',
    content: '复查头颅CT，康复评估',
    date: '2026-04-10',
    doctor: '王医生'
  }
];

export const labTests = [
  {
    id: 'L001',
    patientId: 'P001',
    patientName: '张某某',
    type: '血常规',
    status: '已完成',
    date: '2026-04-02',
    doctor: '李医生'
  },
  {
    id: 'L002',
    patientId: 'P002',
    patientName: '王某某',
    type: '胸部CT',
    status: '待检查',
    date: '2026-04-02',
    doctor: '张医生'
  },
  {
    id: 'L003',
    patientId: 'P004',
    patientName: '陈某某',
    type: '血常规+CRP',
    status: '已完成',
    date: '2026-04-02',
    doctor: '刘医生'
  },
  {
    id: 'L004',
    patientId: 'P007',
    patientName: '周某某',
    type: '心电图',
    status: '待检查',
    date: '2026-04-02',
    doctor: '李医生'
  }
];

export const departmentNews = [
  {
    id: 'N001',
    title: '心内科成功完成复杂冠脉介入手术',
    date: '2026-04-01',
    author: '医务科'
  },
  {
    id: 'N002',
    title: '儿科举办春季传染病预防科普讲座',
    date: '2026-03-31',
    author: '儿科'
  },
  {
    id: 'N003',
    title: '神经内科新增康复治疗项目',
    date: '2026-03-30',
    author: '神经内科'
  },
  {
    id: 'N004',
    title: '本院荣获市级优秀医疗单位称号',
    date: '2026-03-28',
    author: '院办'
  }
];

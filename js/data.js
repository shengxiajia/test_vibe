// ==================== 驾照考试题库数据 ====================
// 题目结构: { id, subject, chapter, question, options, answer, explanation, type, sign }

const QuestionDB = (() => {
    // 科目一题库 - 交通法规与安全驾驶基础知识
    const subject1 = [
        {
            id: 's1_001', subject: 1, chapter: '交通法规',
            question: '驾驶机动车在道路上行驶，遇到前方车辆行驶缓慢时，以下哪种行为是正确的？',
            options: ['在人行横道上超车', '依次排队等候', '从前车两侧穿插通过', '鸣喇叭催促前车'],
            answer: 1, type: 'single',
            explanation: '根据《道路交通安全法》规定，遇到前方车辆行驶缓慢时，应依次排队等候，不得穿插、超车。'
        },
        {
            id: 's1_002', subject: 1, chapter: '交通标志',
            question: '这个标志是什么含义？',
            options: ['禁止通行', '禁止驶入', '停车让行', '禁止停车'],
            answer: 0, type: 'single', sign: 'no-entry-all',
            explanation: '红色圆形标志内无任何图案，表示禁止一切车辆和行人通行。'
        },
        {
            id: 's1_003', subject: 1, chapter: '交通法规',
            question: '机动车驾驶人初次申领驾驶证后的实习期为多长时间？',
            options: ['6个月', '12个月', '18个月', '24个月'],
            answer: 1, type: 'single',
            explanation: '根据规定，机动车驾驶人初次申领驾驶证后的实习期为12个月。'
        },
        {
            id: 's1_004', subject: 1, chapter: '安全驾驶',
            question: '行车中遇到对向来车占道行驶，应怎么做？',
            options: ['紧靠道路中心行驶', '主动给对方让行', '用大灯警示对方', '逼对方靠右行驶'],
            answer: 1, type: 'single',
            explanation: '安全驾驶要求遇到占道行驶的车辆时，应主动避让，确保安全。'
        },
        {
            id: 's1_005', subject: 1, chapter: '交通法规',
            question: '饮酒后驾驶机动车的，处暂扣多长时间的驾驶证？',
            options: ['1个月以上3个月以下', '3个月以上6个月以下', '6个月以上12个月以下', '1年以上2年以下'],
            answer: 2, type: 'single',
            explanation: '饮酒后驾驶机动车的，处暂扣6个月驾驶证，并处1000元以上2000元以下罚款。'
        },
        {
            id: 's1_006', subject: 1, chapter: '交通标志',
            question: '圆形蓝底白色箭头标志表示什么？',
            options: ['禁止直行', '单行路', '直行车道', '向前直行'],
            answer: 3, type: 'single', sign: 'go-straight',
            explanation: '蓝色圆形标志为指示标志，白色向上箭头表示"向前直行"。'
        },
        {
            id: 's1_007', subject: 1, chapter: '交通法规',
            question: '驾驶机动车上道路行驶，应当悬挂机动车号牌。',
            options: ['正确', '错误'],
            answer: 0, type: 'judge',
            explanation: '《道路交通安全法》规定，驾驶机动车上道路行驶，应当悬挂机动车号牌，放置检验合格标志、保险标志，并随车携带驾驶证。'
        },
        {
            id: 's1_008', subject: 1, chapter: '安全驾驶',
            question: '在没有中心隔离设施的道路上，机动车遇到对面来车时应当怎样行驶？',
            options: ['靠右行驶，减速避让', '靠左行驶，减速避让', '保持原速行驶', '加速通过'],
            answer: 0, type: 'single',
            explanation: '没有中心隔离设施的道路，机动车应靠右行驶，减速避让对面来车。'
        },
        {
            id: 's1_009', subject: 1, chapter: '交通法规',
            question: '造成交通事故后逃逸的，由公安机关交通管理部门吊销机动车驾驶证，且终生不得重新取得机动车驾驶证。',
            options: ['正确', '错误'],
            answer: 0, type: 'judge',
            explanation: '根据《道路交通安全法》第101条规定，造成交通事故后逃逸的，由公安机关交通管理部门吊销机动车驾驶证，且终生不得重新取得。'
        },
        {
            id: 's1_010', subject: 1, chapter: '交通标志',
            question: '这个标志表示什么含义？',
            options: ['限速40公里/小时', '最低限速40公里/小时', '解除限速40公里/小时', '道路编号'],
            answer: 0, type: 'single', sign: 'speed-limit-40',
            explanation: '红色圆形边框内有数字"40"，表示最高限速40公里/小时。'
        },
        {
            id: 's1_011', subject: 1, chapter: '安全驾驶',
            question: '夜间行车时，前方车辆经过路口不变换远近光灯提示的是什么？',
            options: ['准备右转弯', '准备直行通过', '准备左转弯', '前方是T形路口'],
            answer: 1, type: 'single',
            explanation: '夜间行车通过路口时，不变换远近光灯说明车辆准备直行通过。'
        },
        {
            id: 's1_012', subject: 1, chapter: '交通法规',
            question: '机动车驾驶人在一个记分周期内累积记分达到12分的，应当在多少日内到交管部门接受处理？',
            options: ['10日', '15日', '20日', '30日'],
            answer: 1, type: 'single',
            explanation: '机动车驾驶人在一个记分周期内累积记分达到12分的，应当在15日内到机动车驾驶证核发地或者违法行为地公安机关交通管理部门接受处理。'
        },
        {
            id: 's1_013', subject: 1, chapter: '交通标志',
            question: '黄色菱形标志上有行人图案，表示什么？',
            options: ['行人专用道', '步行街', '注意行人', '人行横道'],
            answer: 2, type: 'single', sign: 'pedestrian-warning',
            explanation: '黄色菱形（警告标志）上有行人图案，表示"注意行人"，提醒驾驶人注意前方有行人。'
        },
        {
            id: 's1_014', subject: 1, chapter: '安全驾驶',
            question: '雾天行车应开启什么灯光？',
            options: ['远光灯', '近光灯和雾灯', '远光灯和雾灯', '示廓灯'],
            answer: 1, type: 'single',
            explanation: '雾天行车应开启近光灯和雾灯。远光灯会造成对面驾驶人眩目，雾天使用远光灯会使光线被雾气反射，更加看不清前方道路。'
        },
        {
            id: 's1_015', subject: 1, chapter: '交通法规',
            question: '驾驶人未携带驾驶证可以驾驶机动车。',
            options: ['正确', '错误'],
            answer: 1, type: 'judge',
            explanation: '驾驶机动车应当随身携带机动车驾驶证，未携带驾驶证属于违法行为。'
        },
        {
            id: 's1_016', subject: 1, chapter: '文明驾驶',
            question: '驾驶机动车在路口遇到行人正在通过人行横道时，应当怎样做？',
            options: ['鸣喇叭示意行人让路', '停车让行', '绕行通过', '加速通过'],
            answer: 1, type: 'single',
            explanation: '根据《道路交通安全法》规定，机动车行经人行横道时，遇到行人正在通过的，应当停车让行。'
        },
        {
            id: 's1_017', subject: 1, chapter: '交通标志',
            question: '红色倒三角标志表示什么？',
            options: ['禁止通行', '注意危险', '减速让行', '停车检查'],
            answer: 2, type: 'single', sign: 'yield',
            explanation: '红色倒三角形标志表示"减速让行"，提醒驾驶人减速慢行，必要时停车让行。'
        },
        {
            id: 's1_018', subject: 1, chapter: '安全驾驶',
            question: '机动车在高速公路上行驶，车速超过100公里/小时时，应与前车保持多少米以上的距离？',
            options: ['50米', '80米', '100米', '150米'],
            answer: 2, type: 'single',
            explanation: '在高速公路上行驶，车速超过100公里/小时时，应与同车道前车保持100米以上的安全距离。'
        },
        {
            id: 's1_019', subject: 1, chapter: '交通法规',
            question: '驾驶机动车在高速公路上行驶，遇到能见度低于200米的气象条件时，最高车速不得超过多少？',
            options: ['40公里/小时', '60公里/小时', '80公里/小时', '90公里/小时'],
            answer: 1, type: 'single',
            explanation: '高速公路能见度低于200米时，开启雾灯、近光灯、示廓灯和前后位灯，车速不得超过每小时60公里，与同车道前车保持100米以上距离。'
        },
        {
            id: 's1_020', subject: 1, chapter: '文明驾驶',
            question: '遇到老年人过马路时，应当怎样做？',
            options: ['催促其快速通过', '减速或停车让行', '绕道行驶', '鸣笛示意'],
            answer: 1, type: 'single',
            explanation: '遇到老年人、儿童等过马路时应减速或停车让行，体现文明驾驶。'
        },
        {
            id: 's1_021', subject: 1, chapter: '交通标志',
            question: '蓝色方形标志上有字母P，表示什么？',
            options: ['停车场', '人行道', '公交站', '加油站'],
            answer: 0, type: 'single', sign: 'parking',
            explanation: '蓝色方形标志上有字母"P"，是指示标志，表示附近有停车场。'
        },
        {
            id: 's1_022', subject: 1, chapter: '交通法规',
            question: '小型汽车驾驶证的有效期为多少年？',
            options: ['3年', '6年', '10年', '永久'],
            answer: 1, type: 'single',
            explanation: '初次申领的小型汽车驾驶证有效期为6年。每个记分周期内没有记满12分的，换发10年有效期驾驶证，之后换发长期有效驾驶证。'
        },
        {
            id: 's1_023', subject: 1, chapter: '安全驾驶',
            question: '车辆行驶中突然爆胎时，驾驶人应当怎样做？',
            options: ['紧急制动减速停车', '缓慢减速，靠边停车', '急打方向盘调整方向', '双手紧握转向盘控制方向'],
            answer: 3, type: 'single',
            explanation: '车辆爆胎时，驾驶人应双手紧握转向盘，松抬加速踏板，缓踩制动踏板，使车辆平稳减速，靠边停车。切忌紧急制动和急打方向盘。'
        },
        {
            id: 's1_024', subject: 1, chapter: '交通法规',
            question: '醉酒驾驶机动车的，由公安机关交通管理部门约束至酒醒，吊销驾驶证，多少年内不得重新取得？',
            options: ['1年', '3年', '5年', '10年'],
            answer: 2, type: 'single',
            explanation: '醉酒驾驶机动车的，吊销驾驶证，5年内不得重新取得机动车驾驶证。'
        },
        {
            id: 's1_025', subject: 1, chapter: '交通标志',
            question: '红色八角形标志中有"停"字，表示什么？',
            options: ['禁止停车', '停车让行', '停车场', '停车检查'],
            answer: 1, type: 'single', sign: 'stop',
            explanation: '红色八角形标志中有"停"字，表示"停车让行"，车辆必须在停止线以外停车了望，确认安全后方可通行。'
        },
    ];

    // 科目二题库 - 场地驾驶技能
    const subject2 = [
        {
            id: 's2_001', subject: 2, chapter: '倒车入库',
            question: '倒车入库时，以下哪种情况会被判定为不合格？',
            options: ['中途停车一次', '倒库不入', '车身出线但未完全出库', '车速较慢'],
            answer: 1, type: 'single',
            explanation: '倒车入库时，倒库不入即直接判定不合格。中途停车超过2秒扣5分。'
        },
        {
            id: 's2_002', subject: 2, chapter: '侧方停车',
            question: '侧方停车的操作要点包括以下哪些？',
            options: ['控制好车速', '注意观察后视镜', '掌握好打方向盘的时机', '以上都是'],
            answer: 3, type: 'single',
            explanation: '侧方停车需要控制好车速、注意观察后视镜、掌握好打方向盘的时机，三者缺一不可。'
        },
        {
            id: 's2_003', subject: 2, chapter: '坡道定点',
            question: '上坡定点停车时，车头保险杠未到停车线的距离超过多少厘米为不合格？',
            options: ['30厘米', '40厘米', '50厘米', '60厘米'],
            answer: 2, type: 'single',
            explanation: '车辆停止后，车身前保险杠未到控制线，距离超过50厘米的判定为不合格。'
        },
        {
            id: 's2_004', subject: 2, chapter: '曲线行驶',
            question: '曲线行驶时，以下说法正确的是？',
            options: ['可以中途停车', '车轮不能轧道路边缘线', '可以倒车修正', '必须一挡通过'],
            answer: 1, type: 'single',
            explanation: '曲线行驶时，车轮不能轧道路边缘线，轧线即不合格。'
        },
        {
            id: 's2_005', subject: 2, chapter: '直角转弯',
            question: '直角转弯时，应在什么位置开始打方向盘？',
            options: ['进入弯道前', '当车前轮到达弯道顶点时', '当车窗对准弯道内侧边线时', '过弯道后'],
            answer: 2, type: 'single',
            explanation: '直角转弯时，当车窗与弯道内侧边线对齐时（或后视镜与弯道内角平齐时），开始打方向盘。'
        },
        {
            id: 's2_006', subject: 2, chapter: '倒车入库',
            question: '倒车入库时，中途停车超过2秒的处理结果是？',
            options: ['不合格', '扣5分', '扣10分', '扣20分'],
            answer: 1, type: 'single',
            explanation: '根据最新考试规定，倒车入库中途停车超过2秒，每次扣5分。'
        },
        {
            id: 's2_007', subject: 2, chapter: '侧方停车',
            question: '侧方停车时，车身出线会导致什么结果？',
            options: ['扣5分', '扣10分', '扣20分', '不合格'],
            answer: 3, type: 'single',
            explanation: '侧方停车时，车身出线（任何车轮压线或越线）直接判定为不合格。'
        },
        {
            id: 's2_008', subject: 2, chapter: '坡道定点',
            question: '坡道起步时，车辆后溜距离超过多少厘米为不合格？',
            options: ['10厘米', '20厘米', '30厘米', '50厘米'],
            answer: 2, type: 'single',
            explanation: '坡道起步时，车辆后溜距离超过30厘米直接判定为不合格。'
        },
        {
            id: 's2_009', subject: 2, chapter: '曲线行驶',
            question: '曲线行驶的关键技巧是什么？',
            options: ['加速通过', '保持匀速低速行驶', '频繁换挡', '紧急刹车调整'],
            answer: 1, type: 'single',
            explanation: '曲线行驶的关键是保持匀速低速行驶，这样有足够时间调整方向。'
        },
        {
            id: 's2_010', subject: 2, chapter: '直角转弯',
            question: '直角转弯时车轮轧弯道边缘线的结果是？',
            options: ['扣5分', '扣10分', '扣20分', '不合格'],
            answer: 3, type: 'single',
            explanation: '直角转弯时车轮轧弯道边缘线直接判定为不合格。'
        },
        {
            id: 's2_011', subject: 2, chapter: '倒车入库',
            question: '倒车入库项目的时间限制是多少？',
            options: ['120秒', '150秒', '180秒', '210秒'],
            answer: 3, type: 'single',
            explanation: '倒车入库项目的时间限制为210秒，超时即判定为不合格。'
        },
        {
            id: 's2_012', subject: 2, chapter: '侧方停车',
            question: '侧方停车的时间限制是多少？',
            options: ['60秒', '90秒', '120秒', '150秒'],
            answer: 1, type: 'single',
            explanation: '侧方停车项目的时间限制为90秒，超时即判定为不合格。'
        },
        {
            id: 's2_013', subject: 2, chapter: '坡道定点',
            question: '上坡路定点停车后，未拉紧驻车制动器的处理结果是？',
            options: ['不合格', '扣5分', '扣10分', '扣20分'],
            answer: 2, type: 'single',
            explanation: '上坡路定点停车后，未拉紧驻车制动器扣10分。'
        },
        {
            id: 's2_014', subject: 2, chapter: '倒车入库',
            question: '倒车入库时应主要观察哪个后视镜？',
            options: ['车内后视镜', '左侧后视镜', '右侧后视镜', '不需要看后视镜'],
            answer: 2, type: 'single',
            explanation: '右侧倒车入库时主要观察右侧后视镜，左侧入库时主要观察左侧后视镜。'
        },
        {
            id: 's2_015', subject: 2, chapter: '曲线行驶',
            question: '曲线行驶中途停车超过2秒的结果是？',
            options: ['不合格', '扣5分', '扣10分', '无影响'],
            answer: 1, type: 'single',
            explanation: '曲线行驶中途停车超过2秒，每次扣5分。'
        },
        {
            id: 's2_016', subject: 2, chapter: '坡道定点',
            question: '坡道定点停车时，车辆前保险杠距停车线10-30厘米的处理是？',
            options: ['不合格', '合格不扣分', '扣5分', '扣10分'],
            answer: 3, type: 'single',
            explanation: '车辆前保险杠距停车线10-30厘米的扣10分，超过30厘米不超过50厘米扣20分，超过50厘米不合格。'
        },
        {
            id: 's2_017', subject: 2, chapter: '直角转弯',
            question: '直角转弯入弯前车辆应靠哪边行驶？',
            options: ['靠左转弯的相反方向', '靠路中间', '靠转弯方向行驶', '无所谓'],
            answer: 0, type: 'single',
            explanation: '直角转弯入弯前应靠转弯相反方向行驶（左转靠右，右转靠左），这样可以获得更大的转弯空间。'
        },
        {
            id: 's2_018', subject: 2, chapter: '侧方停车',
            question: '侧方停车完成后，未开启左转向灯的处理是？',
            options: ['不合格', '扣5分', '扣10分', '扣20分'],
            answer: 2, type: 'single',
            explanation: '侧方停车完成后驶出时，未开启左转向灯扣10分。'
        },
        {
            id: 's2_019', subject: 2, chapter: '倒车入库',
            question: '倒车入库考试中，以下说法正确的是？',
            options: ['可以使用倒车影像', '必须从右侧开始入库', '需要完成左右各一次入库', '可以多次修正方向'],
            answer: 2, type: 'single',
            explanation: '倒车入库考试需要完成左右各一次入库，即先右入库再左入库（或反之）。'
        },
        {
            id: 's2_020', subject: 2, chapter: '坡道定点',
            question: '上坡起步时，正确的操作顺序是？',
            options: ['松手刹→踩油门→松离合', '踩油门→松离合→松手刹', '松离合到半联动→踩油门→松手刹', '松手刹→松离合→踩油门'],
            answer: 2, type: 'single',
            explanation: '正确的操作顺序是：先慢松离合到半联动点（车身抖动），再适当踩油门，最后松手刹起步。'
        },
    ];

    // 科目三题库 - 道路驾驶技能
    const subject3 = [
        {
            id: 's3_001', subject: 3, chapter: '起步操作',
            question: '科目三起步前，以下哪项操作是必须的？',
            options: ['开启左转向灯', '鸣喇叭三声', '开启双闪灯', '开启远光灯'],
            answer: 0, type: 'single',
            explanation: '起步前必须开启左转向灯，观察后方交通情况，确认安全后起步。'
        },
        {
            id: 's3_002', subject: 3, chapter: '变更车道',
            question: '变更车道前应提前多少米开启转向灯？',
            options: ['30米', '50米', '80米', '100米'],
            answer: 0, type: 'single',
            explanation: '变更车道应提前开启转向灯，一般应在变道前30米（或3秒以上）开启。'
        },
        {
            id: 's3_003', subject: 3, chapter: '靠边停车',
            question: '靠边停车时，车身距离道路右侧边缘线超过多少厘米为不合格？',
            options: ['20厘米', '30厘米', '40厘米', '50厘米'],
            answer: 3, type: 'single',
            explanation: '靠边停车时，车身距离道路右侧边缘线超过50厘米直接判定为不合格。距离30厘米以内合格不扣分。'
        },
        {
            id: 's3_004', subject: 3, chapter: '直线行驶',
            question: '直线行驶时，方向盘修正幅度过大会怎样？',
            options: ['扣5分', '扣10分', '不合格', '无影响'],
            answer: 2, type: 'single',
            explanation: '直线行驶时，方向盘修正幅度过大（车辆明显偏离行驶方向）直接判定为不合格。'
        },
        {
            id: 's3_005', subject: 3, chapter: '通过路口',
            question: '通过没有交通信号灯的路口时，以下做法正确的是？',
            options: ['加速通过', '减速观察，确认安全后通过', '鸣喇叭快速通过', '只看一侧通过'],
            answer: 1, type: 'single',
            explanation: '通过没有交通信号灯的路口时，应减速观察左右方向交通情况，确认安全后通过。'
        },
        {
            id: 's3_006', subject: 3, chapter: '灯光使用',
            question: '夜间在没有路灯的道路上行驶应使用什么灯光？',
            options: ['近光灯', '远光灯', '示廓灯', '雾灯'],
            answer: 1, type: 'single',
            explanation: '夜间在没有路灯或照明不良的道路上行驶应使用远光灯，会车时应切换为近光灯。'
        },
        {
            id: 's3_007', subject: 3, chapter: '超车操作',
            question: '超车时应从被超车辆的哪一侧超越？',
            options: ['左侧', '右侧', '哪侧方便从哪侧', '根据路况选择'],
            answer: 0, type: 'single',
            explanation: '根据《道路交通安全法》规定，超车应从前方车辆的左侧超越。从右侧超车属于违法行为。'
        },
        {
            id: 's3_008', subject: 3, chapter: '会车操作',
            question: '会车时遇到对面来车未关远光灯，应当怎样做？',
            options: ['也使用远光灯', '交替使用远近光灯提醒', '立即停车', '鸣喇叭示意'],
            answer: 1, type: 'single',
            explanation: '会车时遇到对面来车未关远光灯，应交替使用远近光灯提醒对方关闭远光灯。'
        },
        {
            id: 's3_009', subject: 3, chapter: '掉头操作',
            question: '以下哪种情况不能掉头？',
            options: ['有掉头标志的路口', '没有禁止掉头标志的路口', '人行横道上', '允许左转的路口'],
            answer: 2, type: 'single',
            explanation: '在人行横道上不能掉头。应选择在人行横道外侧（距离人行横道足够远的位置）掉头。'
        },
        {
            id: 's3_010', subject: 3, chapter: '起步操作',
            question: '上车后正确的准备操作顺序是？',
            options: ['调座椅→系安全带→调后视镜→检查仪表', '系安全带→调座椅→调后视镜→检查仪表', '检查仪表→调座椅→调后视镜→系安全带', '调座椅→调后视镜→系安全带→检查仪表'],
            answer: 3, type: 'single',
            explanation: '正确顺序：调整座椅→调整后视镜→系安全带→检查仪表盘。这样可以保证所有调整在系上安全带前完成。'
        },
        {
            id: 's3_011', subject: 3, chapter: '变更车道',
            question: '变更车道时，以下哪项操作是错误的？',
            options: ['提前开启转向灯', '观察后视镜', '连续变更两条车道', '确认安全后变道'],
            answer: 2, type: 'single',
            explanation: '连续变更两条车道是违法行为，每次只能变更一条车道，变更后应行驶一段距离再次变道。'
        },
        {
            id: 's3_012', subject: 3, chapter: '靠边停车',
            question: '靠边停车后，以下哪项操作是错误的？',
            options: ['拉起手刹', '关闭转向灯', '摘空挡', '不观察直接开门下车'],
            answer: 3, type: 'single',
            explanation: '靠边停车后应先观察后方和侧面交通情况，确认安全后再开门下车。不观察直接开门是危险行为。'
        },
        {
            id: 's3_013', subject: 3, chapter: '直线行驶',
            question: '直线行驶时，目光应该看向什么位置？',
            options: ['车头前方3米', '车头前方10米', '远处并兼顾近处', '只看右侧车道线'],
            answer: 2, type: 'single',
            explanation: '直线行驶时目光应看向远处（100-150米），同时兼顾近处和两侧后视镜，这样容易保持直线行驶。'
        },
        {
            id: 's3_014', subject: 3, chapter: '通过路口',
            question: '通过学校区域时应当怎样做？',
            options: ['加速通过', '鸣喇叭通过', '减速慢行，注意观察', '正常速度通过'],
            answer: 2, type: 'single',
            explanation: '通过学校区域应减速慢行，注意观察是否有学生过马路，时速不得超过30公里。'
        },
        {
            id: 's3_015', subject: 3, chapter: '灯光使用',
            question: '进入隧道时应使用什么灯光？',
            options: ['远光灯', '近光灯', '示廓灯', '双闪灯'],
            answer: 1, type: 'single',
            explanation: '进入隧道时应开启近光灯。因为隧道内光线暗，需要灯光照明，但不能使用远光灯以免影响其他车辆。'
        },
        {
            id: 's3_016', subject: 3, chapter: '超车操作',
            question: '以下哪种情况下不能超车？',
            options: ['前方车辆正在左转弯', '前方路段车辆稀少', '前方为虚线可超车路段', '前方车辆车速较慢'],
            answer: 0, type: 'single',
            explanation: '前方车辆正在左转弯时不能超车，因为此时超车可能与转弯车辆发生碰撞。'
        },
        {
            id: 's3_017', subject: 3, chapter: '起步操作',
            question: '起步时未松手刹就行驶会导致什么后果？',
            options: ['车辆加速更快', '制动效果减弱，手刹磨损', '没有影响', '车辆更稳'],
            answer: 1, type: 'single',
            explanation: '未松手刹行驶会导致制动效果减弱，手刹和制动器磨损加剧，甚至引起制动器过热。'
        },
        {
            id: 's3_018', subject: 3, chapter: '会车操作',
            question: '在窄路、窄桥与非机动车会车时，应当怎样做？',
            options: ['加速通过', '让非机动车先行', '鸣喇叭催促', '抢先通过'],
            answer: 1, type: 'single',
            explanation: '在窄路、窄桥与非机动车会车时，机动车应当让非机动车先行通过。'
        },
        {
            id: 's3_019', subject: 3, chapter: '掉头操作',
            question: '掉头时应开启什么灯光？',
            options: ['右转向灯', '左转向灯', '双闪灯', '不需要开灯'],
            answer: 1, type: 'single',
            explanation: '掉头时应提前开启左转向灯，提醒其他车辆注意。'
        },
        {
            id: 's3_020', subject: 3, chapter: '靠边停车',
            question: '靠边停车的正确操作顺序是？',
            options: ['减速→打右转向灯→靠边→停车', '打右转向灯→观察→减速靠边→停车', '靠边→减速→打右转向灯→停车', '减速→靠边→停车→打右转向灯'],
            answer: 1, type: 'single',
            explanation: '靠边停车的正确操作：先打右转向灯→观察右侧后视镜→减速向右靠边→停车→拉手刹→摘空挡→松离合→松脚刹。'
        },
    ];

    // 科目四题库 - 安全文明驾驶常识
    const subject4 = [
        {
            id: 's4_001', subject: 4, chapter: '安全行车',
            question: '驾驶机动车在高速公路行驶遇到横风时，以下做法正确的是？',
            options: ['紧急转向', '紧急制动', '双手握紧方向盘，减速行驶', '向逆风方向打转向'],
            answer: 2, type: 'single',
            explanation: '遇到横风时应双手紧握方向盘，适当减速，不要紧急转向或制动。'
        },
        {
            id: 's4_002', subject: 4, chapter: '文明行车',
            question: '驾驶机动车遇到校车停靠上下学生时，以下做法正确的是？',
            options: ['停车等待', '鸣喇叭催促', '从校车旁边快速通过', '变道绕行'],
            answer: 0, type: 'single',
            explanation: '遇到校车停靠上下学生时，后方车辆应当停车等待，不得超越。'
        },
        {
            id: 's4_003', subject: 4, chapter: '紧急情况',
            question: '行车中制动突然失灵时，驾驶人应当怎样做？',
            options: ['立即拉紧驻车制动器', '反复踩踏制动踏板', '利用发动机制动减速', '迅速踏下离合器踏板'],
            answer: 2, type: 'single',
            explanation: '制动失灵时应利用发动机制动，逐级减挡降低车速，同时可间歇拉驻车制动器。'
        },
        {
            id: 's4_004', subject: 4, chapter: '恶劣天气',
            question: '在冰雪路面上行驶，以下说法正确的是？',
            options: ['使用高挡位起步', '急打方向盘', '保持低速行驶', '紧急制动'],
            answer: 2, type: 'single',
            explanation: '冰雪路面摩擦力小，应保持低速行驶，避免急加速、急制动、急转向。'
        },
        {
            id: 's4_005', subject: 4, chapter: '安全行车',
            question: '前方道路发生拥堵时，以下做法正确的是？',
            options: ['利用应急车道通行', '鸣喇叭催促前车', '交替通行', '逆向行驶'],
            answer: 2, type: 'single',
            explanation: '道路拥堵时应依次排队等候，在交叉路口按照交替通行的原则通行。'
        },
        {
            id: 's4_006', subject: 4, chapter: '文明行车',
            question: '在路口遇到这种情况时（行人正在通过），正确的做法是？',
            options: ['鸣喇叭提示行人', '减速或停车让行', '从行人身后绕行', '加速通过'],
            answer: 1, type: 'single',
            explanation: '在路口遇到行人通过时，应当减速或停车让行，体现文明驾驶。'
        },
        {
            id: 's4_007', subject: 4, chapter: '紧急情况',
            question: '驾驶车辆在道路上行驶时突然遇到地震，以下做法正确的是？',
            options: ['继续正常行驶', '立即停车，留在车内', '尽快减速靠边停车，远离建筑物', '加速远离震区'],
            answer: 2, type: 'single',
            explanation: '遇到地震时应尽快减速靠边停车，远离建筑物、高架桥等，打开双闪灯，到空旷地带避险。'
        },
        {
            id: 's4_008', subject: 4, chapter: '恶劣天气',
            question: '暴雨天气行车，刮水器无法刮净雨水时应当怎样做？',
            options: ['继续行驶', '减速行驶', '立即减速靠边停车', '提高车速尽快驶离'],
            answer: 2, type: 'single',
            explanation: '当雨势过大，刮水器无法有效工作时，应立即减速靠边停车等待雨势减弱。'
        },
        {
            id: 's4_009', subject: 4, chapter: '安全行车',
            question: '以下关于安全气囊的说法正确的是？',
            options: ['安全气囊可以代替安全带', '有安全气囊就不用系安全带', '安全气囊需配合安全带使用', '安全气囊只对前排乘客有效'],
            answer: 2, type: 'single',
            explanation: '安全气囊必须配合安全带使用才能起到最佳保护作用，不系安全带时气囊可能造成二次伤害。'
        },
        {
            id: 's4_010', subject: 4, chapter: '文明行车',
            question: '驾驶机动车遇到盲人过马路应当怎样做？',
            options: ['鸣喇叭示意', '减速或停车让行', '绕行通过', '加速通过'],
            answer: 1, type: 'single',
            explanation: '遇到盲人过马路时应减速或停车让行，必要时示意其他车辆让行。'
        },
        {
            id: 's4_011', subject: 4, chapter: '紧急情况',
            question: '驾驶车辆发生碰撞时，安全带可以减少多大比例的受伤机率？',
            options: ['20%-30%', '30%-50%', '40%-60%', '60%-70%'],
            answer: 2, type: 'single',
            explanation: '研究表明，系安全带可以减少40%-60%的受伤机率，是保护驾乘人员最有效的装置之一。'
        },
        {
            id: 's4_012', subject: 4, chapter: '恶劣天气',
            question: '涉水行车前应当怎样做？',
            options: ['高速通过', '低速匀速通过', '先探明水深再决定是否通过', '跟随前车通过'],
            answer: 2, type: 'single',
            explanation: '涉水前应先探明水深，水深超过排气管时不宜强行通过。通过时应低速匀速行驶。'
        },
        {
            id: 's4_013', subject: 4, chapter: '安全行车',
            question: '长途行车，驾驶人连续驾驶不得超过多长时间？',
            options: ['2小时', '3小时', '4小时', '5小时'],
            answer: 2, type: 'single',
            explanation: '连续驾驶机动车超过4小时应停车休息，休息时间不少于20分钟。'
        },
        {
            id: 's4_014', subject: 4, chapter: '文明行车',
            question: '在环形路口内行驶时，如果有车辆要驶入，应当怎样做？',
            options: ['加速抢行', '让已在环形路口内的车辆先行', '鸣喇叭催促', '停车让行'],
            answer: 1, type: 'single',
            explanation: '环形路口内的车辆有优先通行权，准备驶入的车辆应让已在环形路口内的车辆先行。'
        },
        {
            id: 's4_015', subject: 4, chapter: '紧急情况',
            question: '车辆落水后，以下自救方法正确的是？',
            options: ['立即打开车门逃出', '等车辆完全沉入水中后再打开车门', '用安全锤击碎侧窗玻璃逃出', '在车内等待救援'],
            answer: 2, type: 'single',
            explanation: '车辆落水后，应尽快用安全锤或尖锐物品击碎侧窗玻璃逃出。如果无法打开车门，应等车内外水压平衡后再开门逃出。'
        },
        {
            id: 's4_016', subject: 4, chapter: '恶劣天气',
            question: '山区道路弯道行驶时应注意什么？',
            options: ['加速通过弯道', '在弯道内超车', '减速、鸣喇叭、靠右行', '尽量靠路中间行驶'],
            answer: 2, type: 'single',
            explanation: '山区道路弯道多、坡度大，应减速、鸣喇叭提醒对向来车、靠右侧行驶。'
        },
        {
            id: 's4_017', subject: 4, chapter: '安全行车',
            question: '疲劳驾驶容易引发交通事故，以下做法正确的是？',
            options: ['喝咖啡提神继续驾驶', '播放音乐继续驾驶', '到服务区休息后再驾驶', '摇下车窗吹风继续驾驶'],
            answer: 2, type: 'single',
            explanation: '感到疲劳时应立即停车到服务区休息，不要采取临时性措施继续驾驶。'
        },
        {
            id: 's4_018', subject: 4, chapter: '紧急情况',
            question: '高速公路上车辆故障后，应在车后方多远处放置警告标志？',
            options: ['50米', '100米', '150米', '200米'],
            answer: 2, type: 'single',
            explanation: '在高速公路上车辆故障后，应在故障车后方150米处放置警告标志，提醒后方来车注意。'
        },
        {
            id: 's4_019', subject: 4, chapter: '文明行车',
            question: '夜间会车时，以下做法不正确的是？',
            options: ['提前切换为近光灯', '对方不关远光灯也要关闭自己的远光灯', '持续使用远光灯', '减速行驶'],
            answer: 2, type: 'single',
            explanation: '夜间会车时应提前切换为近光灯，持续使用远光灯会造成对方驾驶人眩目，影响安全。'
        },
        {
            id: 's4_020', subject: 4, chapter: '恶劣天气',
            question: '在沙尘天气行车，以下做法正确的是？',
            options: ['开启远光灯', '开启雾灯和示廓灯', '高速行驶快速通过', '紧跟前车行驶'],
            answer: 1, type: 'single',
            explanation: '沙尘天气能见度低，应开启雾灯和示廓灯，低速行驶，与前车保持较大安全距离。'
        },
        {
            id: 's4_021', subject: 4, chapter: '安全行车',
            question: '以下关于儿童安全座椅的说法正确的是？',
            options: ['可以让儿童坐在副驾驶使用安全带', '12岁以下儿童应使用儿童安全座椅', '儿童可以站在后排座位上', '抱着儿童坐在副驾驶即可'],
            answer: 1, type: 'single',
            explanation: '12岁以下或身高低于1.4米的儿童应使用儿童安全座椅，不应坐在副驾驶位置。'
        },
        {
            id: 's4_022', subject: 4, chapter: '紧急情况',
            question: '遇到火灾时应当怎样做？',
            options: ['用水浇灭', '将车驶到安全地方后停车', '继续行驶到目的地', '不理会继续驾驶'],
            answer: 1, type: 'single',
            explanation: '车辆发生火灾时，应立即停车，关闭发动机，使用灭火器灭火，并报警求助。'
        },
        {
            id: 's4_023', subject: 4, chapter: '安全行车',
            question: '开车使用手机导航应怎样做？',
            options: ['手持手机查看导航', '将手机固定在支架上，出发前设好路线', '让副驾驶乘客操作手机', '边开车边设置导航'],
            answer: 1, type: 'single',
            explanation: '驾驶时不应手持手机。应将手机固定在支架上，出发前设好导航路线，行驶中由语音引导。'
        },
        {
            id: 's4_024', subject: 4, chapter: '恶劣天气',
            question: '夜间在急弯道路行驶应当怎样使用灯光？',
            options: ['一直使用远光灯', '一直使用近光灯', '交替使用远近光灯', '关闭所有灯光'],
            answer: 2, type: 'single',
            explanation: '夜间在急弯道路行驶应交替使用远近光灯，提醒对向来车注意。'
        },
        {
            id: 's4_025', subject: 4, chapter: '文明行车',
            question: '驾驶机动车遇到执行紧急任务的特种车辆时应当怎样做？',
            options: ['加速行驶', '主动让行', '保持原速', '跟随其后行驶'],
            answer: 1, type: 'single',
            explanation: '遇到执行紧急任务的警车、消防车、救护车、工程救险车时，应当主动让行。'
        },
    ];

    // 知识点数据 - 交通标志
    const trafficSigns = {
        warning: [
            { name: '注意行人', description: '前方有行人出没，注意减速', color: '#FFD700', shape: 'triangle' },
            { name: '注意儿童', description: '前方有学校或儿童出没区域', color: '#FFD700', shape: 'triangle' },
            { name: '注意信号灯', description: '前方有交通信号灯', color: '#FFD700', shape: 'triangle' },
            { name: '注意落石', description: '前方有落石风险路段', color: '#FFD700', shape: 'triangle' },
            { name: '急弯路', description: '前方有急转弯', color: '#FFD700', shape: 'triangle' },
            { name: '连续弯路', description: '前方有连续弯路', color: '#FFD700', shape: 'triangle' },
            { name: '陡坡', description: '前方有陡坡路段', color: '#FFD700', shape: 'triangle' },
            { name: '施工', description: '前方道路施工', color: '#FFD700', shape: 'triangle' },
        ],
        prohibition: [
            { name: '禁止通行', description: '禁止一切车辆和行人通行', color: '#FF0000', shape: 'circle' },
            { name: '禁止驶入', description: '禁止车辆驶入', color: '#FF0000', shape: 'circle' },
            { name: '禁止机动车驶入', description: '禁止机动车通行', color: '#FF0000', shape: 'circle' },
            { name: '禁止鸣喇叭', description: '禁止鸣喇叭', color: '#FF0000', shape: 'circle' },
            { name: '限速标志', description: '限制最高速度', color: '#FF0000', shape: 'circle' },
            { name: '禁止停车', description: '禁止车辆停放', color: '#FF0000', shape: 'circle' },
            { name: '禁止超车', description: '禁止超车', color: '#FF0000', shape: 'circle' },
            { name: '禁止掉头', description: '禁止车辆掉头', color: '#FF0000', shape: 'circle' },
        ],
        indication: [
            { name: '直行', description: '表示只准直行', color: '#4169E1', shape: 'circle' },
            { name: '向左转弯', description: '表示只准向左转弯', color: '#4169E1', shape: 'circle' },
            { name: '向右转弯', description: '表示只准向右转弯', color: '#4169E1', shape: 'circle' },
            { name: '直行和向右转弯', description: '表示只准直行和向右转弯', color: '#4169E1', shape: 'circle' },
            { name: '环形交叉', description: '表示只准环形交叉方向行驶', color: '#4169E1', shape: 'circle' },
            { name: '步行', description: '表示步行街或人行区域', color: '#4169E1', shape: 'circle' },
            { name: '鸣喇叭', description: '表示需要鸣喇叭', color: '#4169E1', shape: 'circle' },
            { name: '最低限速', description: '表示最低行驶速度', color: '#4169E1', shape: 'circle' },
        ],
        guide: [
            { name: '停车场', description: '附近有停车场', color: '#4169E1', shape: 'square' },
            { name: '加油站', description: '附近有加油站', color: '#4169E1', shape: 'square' },
            { name: '医院', description: '附近有医院', color: '#4169E1', shape: 'square' },
            { name: '高速公路入口', description: '前方高速公路入口', color: '#228B22', shape: 'square' },
            { name: '高速公路出口', description: '前方高速公路出口', color: '#228B22', shape: 'square' },
            { name: '服务区', description: '前方有服务区', color: '#228B22', shape: 'square' },
            { name: '收费站', description: '前方有收费站', color: '#228B22', shape: 'square' },
            { name: '紧急电话', description: '附近有紧急求助电话', color: '#228B22', shape: 'square' },
        ]
    };

    // 知识点数据 - 法规要点
    const regulations = [
        {
            title: '速度规定',
            items: [
                { rule: '城市道路', detail: '无中心线城市道路30km/h，有中心线50km/h' },
                { rule: '公路', detail: '无中心线公路40km/h，有中心线70km/h' },
                { rule: '高速公路', detail: '最低60km/h，最高120km/h' },
                { rule: '特殊路段', detail: '急弯、窄路、下坡、冰雪泥泞路30km/h' },
            ]
        },
        {
            title: '安全距离',
            items: [
                { rule: '高速>100km/h', detail: '保持100米以上距离' },
                { rule: '高速<100km/h', detail: '保持50米以上距离' },
                { rule: '能见度<200米', detail: '车速<60km/h，距离>100米' },
                { rule: '能见度<100米', detail: '车速<40km/h，距离>50米' },
                { rule: '能见度<50米', detail: '车速<20km/h，尽快驶离高速' },
            ]
        },
        {
            title: '扣分规则（部分）',
            items: [
                { rule: '12分', detail: '醉驾、逆行高速、使用伪造号牌、逃逸（未构成犯罪）' },
                { rule: '9分', detail: '高速公路倒车/逆行、未悬挂号牌、超速50%以上' },
                { rule: '6分', detail: '违反信号灯、占用应急车道、超速20%-50%' },
                { rule: '3分', detail: '违反禁令标志、不按规定超车、超速20%以下' },
                { rule: '1分', detail: '不按规定使用灯光、不系安全带' },
            ]
        },
        {
            title: '处罚标准',
            items: [
                { rule: '饮酒驾驶', detail: '暂扣6个月驾照，罚款1000-2000元' },
                { rule: '醉酒驾驶', detail: '吊销驾照，5年内不得重新取得，追究刑事责任' },
                { rule: '无证驾驶', detail: '罚款200-2000元，可并处15日以下拘留' },
                { rule: '超载（客车）', detail: '超过额定人数20%以上，扣6分，罚款200-500元' },
                { rule: '肇事逃逸', detail: '吊销驾照，终身不得重新取得' },
            ]
        },
    ];

    // 易混淆知识点
    const confusingPoints = [
        {
            title: '实习期 vs 有效期',
            items: [
                '实习期：初次取得驾照后12个月',
                '有效期：初领6年→10年→长期',
                '实习期内记满12分：注销实习车型驾照',
            ]
        },
        {
            title: '吊销 vs 注销 vs 撤销',
            items: [
                '吊销：因违法行为被强制取消（如逃逸、醉驾）',
                '注销：因丧失条件（如死亡、身体不适）取消',
                '撤销：以欺骗方式取得的驾照被取消',
            ]
        },
        {
            title: '灯光使用总结',
            items: [
                '近光灯：夜间有路灯道路、会车、隧道、雾天',
                '远光灯：夜间无路灯道路',
                '交替远近光：夜间通过路口、急弯、坡路',
                '雾灯：雾天、沙尘天气',
                '危险警告灯（双闪）：故障停车、牵引车辆、临时停车',
            ]
        },
    ];

    // 获取指定科目题目
    function getQuestions(subjectNum) {
        switch(subjectNum) {
            case 1: return [...subject1];
            case 2: return [...subject2];
            case 3: return [...subject3];
            case 4: return [...subject4];
            default: return [];
        }
    }

    // 获取指定科目的章节列表
    function getChapters(subjectNum) {
        const questions = getQuestions(subjectNum);
        const chapters = [...new Set(questions.map(q => q.chapter))];
        return chapters;
    }

    // 按章节获取题目
    function getQuestionsByChapter(subjectNum, chapter) {
        return getQuestions(subjectNum).filter(q => q.chapter === chapter);
    }

    // 随机打乱题目
    function shuffleQuestions(questions) {
        const arr = [...questions];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // 获取考试题目
    function getExamQuestions(subjectNum, count = 50) {
        const all = getQuestions(subjectNum);
        const shuffled = shuffleQuestions(all);
        return shuffled.slice(0, Math.min(count, shuffled.length));
    }

    return {
        getQuestions,
        getChapters,
        getQuestionsByChapter,
        shuffleQuestions,
        getExamQuestions,
        trafficSigns,
        regulations,
        confusingPoints,
    };
})();

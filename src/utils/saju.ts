import { Solar } from 'lunar-javascript';

export interface SajuData {
    year: string;
    month: string;
    day: string;
    hour: string;
    yearGanZhi: string;
    monthGanZhi: string;
    dayGanZhi: string;
    hourGanZhi: string;
    fiveElements: { name: string; count: number }[];
    tenGods: { pillar: string; ganGod: string; zhiGod: string }[];
    twelveStages: { pillar: string; stage: string }[];
    shinsals: string[];
    guiIn: string[];
    yinYang: string;
    luckFlow: { year: number; score: number }[];
}

// 십천간 정보 (오행, 음양)
const STEMS: Record<string, { element: string; polarity: string }> = {
    '甲': { element: '목', polarity: '+' }, '乙': { element: '목', polarity: '-' },
    '丙': { element: '화', polarity: '+' }, '丁': { element: '화', polarity: '-' },
    '戊': { element: '토', polarity: '+' }, '己': { element: '토', polarity: '-' },
    '庚': { element: '금', polarity: '+' }, '辛': { element: '금', polarity: '-' },
    '壬': { element: '수', polarity: '+' }, '癸': { element: '수', polarity: '-' }
};

// 십이지지 정보 (오행, 음양, 본기)
const BRANCHES: Record<string, { element: string; polarity: string; mainGan: string }> = {
    '子': { element: '수', polarity: '-', mainGan: '癸' }, '丑': { element: '토', polarity: '-', mainGan: '己' },
    '寅': { element: '목', polarity: '+', mainGan: '甲' }, '卯': { element: '목', polarity: '-', mainGan: '乙' },
    '辰': { element: '토', polarity: '+', mainGan: '戊' }, '巳': { element: '화', polarity: '+', mainGan: '丙' },
    '午': { element: '화', polarity: '-', mainGan: '丁' }, '未': { element: '토', polarity: '-', mainGan: '己' },
    '申': { element: '금', polarity: '+', mainGan: '庚' }, '酉': { element: '금', polarity: '-', mainGan: '辛' },
    '戌': { element: '토', polarity: '+', mainGan: '戊' }, '亥': { element: '수', polarity: '+', mainGan: '壬' }
};

// 오행 상생/상극 관계
const RELATION = (me: string, target: string) => {
    const order = ['목', '화', '토', '금', '수'];
    const meIdx = order.indexOf(me);
    const targetIdx = order.indexOf(target);
    const diff = (targetIdx - meIdx + 5) % 5;

    if (diff === 0) return '비겁';
    if (diff === 1) return '식상';
    if (diff === 2) return '재성';
    if (diff === 3) return '관성';
    if (diff === 4) return '인성';
    return '';
};

const getTenGodName = (rel: string, samePolarity: boolean) => {
    const map: Record<string, [string, string]> = {
        '비겁': ['비견', '겁재'],
        '식상': ['식신', '상관'],
        '재성': ['편재', '정재'],
        '관성': ['편관', '정관'],
        '인성': ['편인', '정인']
    };
    return samePolarity ? map[rel][0] : map[rel][1];
};

/**
 * 사주 정보를 계산합니다.
 */
export const calculateSaju = (
    year: number,
    month: number,
    day: number,
    hour: number,
    minute: number = 0
): SajuData => {
    const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
    const lunar = solar.getLunar();
    const eightChar = lunar.getEightChar();

    const yearG = eightChar.getYearGan();
    const yearZ = eightChar.getYearZhi();
    const monthG = eightChar.getMonthGan();
    const monthZ = eightChar.getMonthZhi();
    const dayG = eightChar.getDayGan();
    const dayZ = eightChar.getDayZhi();
    const hourG = (eightChar as any).getTimeGan();
    const hourZ = (eightChar as any).getTimeZhi();

    const me = STEMS[dayG];

    const calcTenGod = (target: string, isStem: boolean) => {
        const info = isStem ? STEMS[target] : BRANCHES[target];
        const rel = RELATION(me.element, info.element);
        return getTenGodName(rel, me.polarity === info.polarity);
    };

    const tenGods = [
        { pillar: '년', ganGod: calcTenGod(yearG, true), zhiGod: calcTenGod(yearZ, false) },
        { pillar: '월', ganGod: calcTenGod(monthG, true), zhiGod: calcTenGod(monthZ, false) },
        { pillar: '일', ganGod: '본인', zhiGod: calcTenGod(dayZ, false) },
        { pillar: '시', ganGod: calcTenGod(hourG, true), zhiGod: calcTenGod(hourZ, false) }
    ];

    // 오행 개수
    const elementCounts: Record<string, number> = { '목': 0, '화': 0, '토': 0, '금': 0, '수': 0 };
    [yearG, monthG, dayG, hourG].forEach(g => elementCounts[STEMS[g].element]++);
    [yearZ, monthZ, dayZ, hourZ].forEach(z => elementCounts[BRANCHES[z].element]++);

    // 십이신살 (년지 기준 삼합 원리)
    const getTwelveShinsal = (yearZ: string, targetZ: string) => {
        const shinsalNames = ['겁살', '재살', '천살', '지살', '년살', '월살', '망신살', '장성살', '반안살', '역마살', '육해살', '화개살'];
        const branchOrder = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
        
        // 삼합의 생지(生地)를 찾아 겁살의 시작점을 결정
        const samhap: Record<string, string> = {
            '寅': '亥', '午': '亥', '戌': '亥', // 화국 -> 겁살: 亥
            '亥': '申', '卯': '申', '未': '申', // 목국 -> 겁살: 申
            '申': '巳', '子': '巳', '辰': '巳', // 수국 -> 겁살: 巳
            '巳': '寅', '酉': '寅', '丑': '寅'  // 금국 -> 겁살: 寅
        };
        
        const startBranch = samhap[yearZ];
        const startIdx = branchOrder.indexOf(startBranch);
        const targetIdx = branchOrder.indexOf(targetZ);
        const diff = (targetIdx - startIdx + 12) % 12;
        
        return shinsalNames[diff];
    };

    const shinsals = [
        getTwelveShinsal(yearZ, yearZ),
        getTwelveShinsal(yearZ, monthZ),
        getTwelveShinsal(yearZ, dayZ),
        getTwelveShinsal(yearZ, hourZ)
    ];

    // 특수 신살 (백호, 괴강, 현침 등)
    const specialStars = [];
    const allPillars = [eightChar.getYear(), eightChar.getMonth(), eightChar.getDay(), (eightChar as any).getTime()];
    
    // 백호살
    const baekho = ['甲辰', '乙未', '丙戌', '丁丑', '戊辰', '壬戌', '癸丑'];
    allPillars.forEach(p => { if (baekho.includes(p)) specialStars.push('백호대살'); });
    
    // 괴강살
    const goegang = ['戊戌', '庚戌', '庚辰', '壬辰'];
    if (goegang.includes(eightChar.getDay())) specialStars.push('괴강살');

    // 현침살
    const hyeonchimChars = ['甲', '辛', '卯', '午', '申'];
    let hCount = 0;
    [yearG, yearZ, monthG, monthZ, dayG, dayZ, hourG, hourZ].forEach(c => {
        if (hyeonchimChars.some(h => c.includes(h))) hCount++;
    });
    if (hCount >= 3) specialStars.push('현침살');

    // 귀인 확장
    const guiIn = [];
    // 천을귀인 (재계산)
    const cheoneulMap: Record<string, string[]> = {
        '甲': ['丑', '未'], '戊': ['丑', '未'], '庚': ['丑', '未'],
        '乙': ['子', '申'], '己': ['子', '申'],
        '丙': ['亥', '酉'], '丁': ['亥', '酉'],
        '壬': ['卯', '巳'], '癸': ['卯', '巳'],
        '辛': ['寅', '午']
    };
    const targetZhis = [yearZ, monthZ, dayZ, hourZ];
    if (cheoneulMap[dayG]) {
        cheoneulMap[dayG].forEach(z => {
            if (targetZhis.includes(z)) guiIn.push('천을귀인');
        });
    }

    // 문창귀인
    const munchangMap: Record<string, string> = {
        '甲': '巳', '乙': '午', '丙': '申', '丁': '酉', '戊': '申', '己': '酉', '庚': '亥', '辛': '子', '壬': '寅', '癸': '卯'
    };
    if (munchangMap[dayG] && targetZhis.includes(munchangMap[dayG])) guiIn.push('문창귀인');
    
    // 중복 제거
    const uniqueShinsals = Array.from(new Set([...shinsals, ...specialStars]));
    const uniqueGuiIn = Array.from(new Set(guiIn));

    // 십이운성 계산 함수
    const getTwelveStage = (dayGan: string, branch: string) => {
        const stages = ['절', '태', '양', '장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘'];
        const startBranchMap: Record<string, string> = {
            '甲': '申', '丙': '亥', '戊': '亥', '庚': '寅', '壬': '巳',
            '乙': '酉', '丁': '子', '己': '子', '辛': '卯', '癸': '午'
        };

        const branchOrder = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
        const startBranch = startBranchMap[dayGan];
        const startIdx = branchOrder.indexOf(startBranch);
        const targetIdx = branchOrder.indexOf(branch);

        const isYang = ['甲', '丙', '戊', '庚', '壬'].includes(dayGan);
        let diff = isYang ? (targetIdx - startIdx + 12) % 12 : (startIdx - targetIdx + 12) % 12;

        return stages[diff];
    };

    const twelveStages = [
        { pillar: '년', stage: getTwelveStage(dayG, yearZ) },
        { pillar: '월', stage: getTwelveStage(dayG, monthZ) },
        { pillar: '일', stage: getTwelveStage(dayG, dayZ) },
        { pillar: '시', stage: getTwelveStage(dayG, hourZ) }
    ];

    return {
        year: `${year}년`,
        month: `${month}월`,
        day: `${day}일`,
        hour: `${hour}시`,
        yearGanZhi: eightChar.getYear(),
        monthGanZhi: eightChar.getMonth(),
        dayGanZhi: eightChar.getDay(),
        hourGanZhi: (eightChar as any).getTime(),
        fiveElements: Object.entries(elementCounts).map(([name, count]) => ({ name, count })),
        tenGods,
        twelveStages,
        shinsals: uniqueShinsals,
        guiIn: uniqueGuiIn,
        yinYang: (elementCounts['목'] + elementCounts['화']) > (elementCounts['금'] + elementCounts['수']) ? '양(陽) 기운 강함' : '음(陰) 기운 강함',
        luckFlow: Array.from({ length: 10 }, (_, i) => {
            const targetYear = new Date().getFullYear() + i;
            // 해당 연도의 간지 추출 (6월 기준)
            const targetSolar = Solar.fromYmdHms(targetYear, 6, 15, 12, 0, 0);
            const targetLunar = targetSolar.getLunar();
            const targetEightChar = targetLunar.getEightChar();
            const targetYearG = targetEightChar.getYearGan();
            const targetYearZ = targetEightChar.getYearZhi();
            
            const gEle = STEMS[targetYearG].element;
            const zEle = BRANCHES[targetYearZ].element;
            
            // 용신(부족한 기운)과 기신(과한 기운) 판별
            const sortedElements = Object.entries(elementCounts).sort((a, b) => a[1] - b[1]);
            const yongShin = sortedElements[0][0]; // 가장 적은 오행
            const giShin = sortedElements[sortedElements.length - 1][0]; // 가장 많은 오행
            
            let score = 75; // 기본 점수
            if (gEle === yongShin) score += 5;
            if (zEle === yongShin) score += 10;
            if (gEle === giShin) score -= 5;
            if (zEle === giShin) score -= 10;
            
            // 약간의 랜덤 변동성 추가
            score += Math.floor(Math.random() * 6) - 3;
            
            return {
                year: targetYear,
                score: Math.max(40, Math.min(100, score))
            };
        })
    };
};

import { GoogleGenerativeAI } from "@google/generative-ai";
import type { SajuData } from "./saju";

// API Key is managed via Vite environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;
const genAI = new GoogleGenerativeAI(API_KEY || "");

export const getAIInterpretation = async (data: SajuData): Promise<string> => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const prompt = `
      너는 전문적인 사주 명리학자야. 다음의 상세 사주 데이터를 바탕으로 사용자에게 심도 있고 현대적인 통찰을 제공해줘.
      
      [사주 데이터]
      - 사주팔자: 년주(${data.yearGanZhi}), 월주(${data.monthGanZhi}), 일주(${data.dayGanZhi}), 시주(${data.hourGanZhi})
      - 십신 구성: ${data.tenGods.map(t => `${t.pillar}(${t.ganGod}/${t.zhiGod})`).join(', ')}
      - 십이운성: ${data.twelveStages.map(s => `${s.pillar}(${s.stage})`).join(', ')}
      - 주요 신살: ${data.shinsals.join(', ') || '없음'}
      - 귀인: ${data.guiIn.join(', ') || '없음'}
      - 오행 및 음양: ${data.fiveElements.map(e => `${e.name}(${e.count})`).join(', ')} / ${data.yinYang}
      
      [응답 형식]
      반드시 다음과 같은 구조로 답변해줘:
      
      【성향 및 기질】
      (일주와 십신, 십이운성을 결합하여 사용자의 타고난 성향을 분석해줘)
      
      【운명적 특징】
      (귀인과 신살을 바탕으로 삶의 주요 특징이나 강점을 설명해줘)
      
      【현대적 조언】
      (오행의 균형과 음양의 조화를 위한 구체적인 라이프스타일 제안을 해줘)
      
      [주의사항]
      - 각 항목은 2~3문장으로 전문적이면서도 따뜻하게 작성해줘.
      - 명리학 용어는 사용하되, 현대적인 비유를 섞어서 쉽게 설명해줘.
      - 한국어로 답변해줘.
      - "#"과 같은 markdown 문법은 사용하지 말아줘.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("AI Interpretation Error:", error);
        return "사주 데이터를 분석하는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
    }
};

import { OpportunityCandidate, Playbook, AISettings } from '../types';

export const aiService = {
  analyze: async (candidate: OpportunityCandidate, settings: AISettings): Promise<Playbook | null> => {
    if (!settings.apiKey) return null;

    const chipData = candidate.event.data?.chipStructure;
    let chipContext = '';
    if (chipData) {
        chipContext = `
[筹码结构数据]
- 前10大持仓占比: ${(chipData.top10Percentage ?? 0).toFixed(2)}%
- LP占比: ${(chipData.lpPercentage ?? 0).toFixed(2) || '未知'}%
- LP锁定状态: ${chipData.isLpLocked ? '已锁定/有记录' : '未检测到锁定'}
`;
    }

    const ohlcvData = candidate.event.data?.ohlcv;
    let techContext = '';
    if (ohlcvData && ohlcvData.length > 0) {
        const klines = ohlcvData.slice(0, 5).map((k: any) => 
            `${new Date(k.t * 1000).toISOString().substring(11,16)} | O:${k.o} H:${k.h} L:${k.l} C:${k.c}`
        ).join('\n');
        techContext = `
[技术面数据 (最近 1H K线)]
${klines}
`;
    }

    const prompt = `
你是一位币圈资深投资者，同时也是一位前币圈项目方创始人。请分析以下事件并提供结构化的 JSON 响应。
Event: ${candidate.event.type}
Title: ${candidate.event.title}
Data: ${JSON.stringify(candidate.event.data)}
${chipContext}
${techContext}

请只返回一个符合以下 Schema 的 JSON 对象（Key 必须保持英文，Value 用中文）：
{
  "whatHappened": "事件简述",
  "whyItMatters": "为什么这会影响价格/市场",
  "playbook": {
    "triggers": ["触发条件1", "触发条件2"],
    "invalidation": ["失效条件1"],
    "risks": ["风险点1", "风险点2"]
  },
  "watchNext": ["关注指标1", "关注指标2"],
  "riskFlags": ["风险标签1"]
}
`;

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${settings.apiKey}`
      };

      if (settings.provider === 'OPENROUTE') {
        headers['HTTP-Referer'] = 'https://whale-watcher-mobile';
        headers['X-Title'] = 'Whale Watcher Mobile';
      }

      let messages = [
          { role: 'system', content: 'You are a helpful assistant that outputs JSON.' },
          { role: 'user', content: prompt }
      ];

      if (settings.provider === 'NVIDIA') {
          messages = [
              { role: 'user', content: `You are a helpful assistant that outputs JSON.\n\n${prompt}` }
          ];
      }

      const response = await fetch(`${settings.baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: settings.model,
          messages: messages,
          temperature: 0.3
        })
      });

      if (!response.ok) return null;
      const data = await response.json();
      let content = data.choices[0]?.message?.content;
      if (!content) return null;

      const firstBrace = content.indexOf('{');
      const lastBrace = content.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) {
          content = content.substring(firstBrace, lastBrace + 1);
      }

      return JSON.parse(content) as Playbook;
    } catch (e) {
      console.error('AI analysis failed:', e);
      return null;
    }
  },

  getTechnicalAdvice: async (symbol: string, ohlcv: any[], chipStructure: any, settings: AISettings): Promise<string | null> => {
    if (!settings.apiKey || !ohlcv || ohlcv.length === 0) return null;

    const klines = ohlcv.slice(0, 5).map((k: any) => 
        `[${new Date(k.t * 1000).getHours()}:00] C:${k.c}`
    ).join(' -> ');

    const chipInfo = chipStructure ? `Top10持仓:${(chipStructure.top10Percentage ?? 0).toFixed(0)}%` : '筹码数据缺失';

    const prompt = `
你是一位精通缠论的币圈游资操盘手。请分析 $${symbol} 的走势。
数据: ${klines}
筹码: ${chipInfo}
请给出一句简短的操作建议 (30字以内)。
`;

    try {
        const response = await fetch(`${settings.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${settings.apiKey}`
            },
            body: JSON.stringify({
                model: settings.model,
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.2
            })
        });
        if (!response.ok) return null;
        const data = await response.json();
        return data.choices[0]?.message?.content?.trim() || null;
    } catch (e) {
        return null;
    }
  },

  reviewPerformance: async (opportunities: any[], settings: AISettings): Promise<string | null> => {
    if (!settings.apiKey) return null;
    const summary = opportunities.slice(0, 10).map(o => ({
        symbol: o.symbol,
        gain: o.performance?.maxGain ? `${(o.performance.maxGain ?? 0).toFixed(1)}%` : '0%'
    }));

    const prompt = `
基于以下表现数据进行简要复盘：
数据: ${JSON.stringify(summary)}
请分析当前市场情绪并给出建议。
`;

    try {
        const response = await fetch(`${settings.baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${settings.apiKey}`
            },
            body: JSON.stringify({
                model: settings.model,
                messages: [{ role: 'user', content: prompt }]
            })
        });
        if (!response.ok) return null;
        const data = await response.json();
        return data.choices[0]?.message?.content?.trim() || null;
    } catch (e) {
        return null;
    }
  }
};

const axios = require('axios');
require('dotenv').config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

async function simplifyText(longText) {
  const prompt = `
You are a helpful legal-language simplifier. Given the following legal document text, produce:
1) A short plain-language summary (6-8 bullet points),
2) Highlight up to 6 clauses that are potentially risky or need attention (quote them and explain why),
3) Provide suggested plain-language wording for each risky clause.

DOCUMENT:
"""${longText.slice(0, 20000)}"""
---
Respond in JSON with keys: summary, risky_clauses (array of {quote, reason, suggestion}).
`;

  // Example using OpenAI Chat completions (replace with up-to-date SDK / endpoint)
  const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4o-mini', // placeholder; choose based on your access
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.2,
    max_tokens: 1000
  }, {
    headers: {
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  // parse assistant reply
  const content = resp.data.choices?.[0]?.message?.content || '';
  // try to parse JSON from content
  try {
    const parsed = JSON.parse(content);
    return parsed;
  } catch (e) {
    // fallback: wrap as text
    return { summaryText: content };
  }
}

module.exports = { simplifyText };

import { appConfig } from '@syntra/config';
import { GenerateRequest, GenerateResponse, StreamToken } from '@syntra/shared';
import fetch from 'node-fetch';

export class LLM {
  hfToken: string;
  modelId: string;

  constructor() {
    this.hfToken = appConfig.hfToken;
    this.modelId = appConfig.model.hfModelId;
  }

  async generate(req: GenerateRequest): Promise<GenerateResponse> {
    const url = `https://api-inference.huggingface.co/models/${this.modelId}`;
    const body: any = {
      inputs: req.prompt,
      parameters: {
        max_new_tokens: req.maxTokens ?? 256,
        temperature: req.temperature ?? 0.8,
      },
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.hfToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HF API error ${res.status}: ${text}`);
    }

    // HF may return an array of objects or a single object/string
    const data = await res.json();
    let text = '';
    if (Array.isArray(data) && data[0]?.generated_text) {
      text = data[0].generated_text;
    } else if (typeof data === 'object' && data.generated_text) {
      text = data.generated_text;
    } else if (typeof data === 'string') {
      text = data;
    } else {
      text = JSON.stringify(data);
    }

    return { text };
  }

  // naive streaming: fetch full result then yield small chunks as tokens
  async *stream(req: GenerateRequest): AsyncGenerator<StreamToken> {
    const resp = await this.generate(req);
    const text = resp.text;
    for (let i = 0; i < text.length; i += 8) {
      const chunk = text.slice(i, i + 8);
      yield { token: chunk, done: false };
      await new Promise((r) => setTimeout(r, 10));
    }
    yield { token: '', done: true };
  }
}

export default LLM;

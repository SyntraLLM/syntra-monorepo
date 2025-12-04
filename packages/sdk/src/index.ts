export let baseUrl = 'http://localhost:3000';
export let apiKey: string | undefined;

export function init(opts: { baseUrl?: string; apiKey?: string }) {
  if (opts.baseUrl) baseUrl = opts.baseUrl;
  if (opts.apiKey) apiKey = opts.apiKey;
}

export async function generate(prompt: string, options?: any) {
  const res = await fetch(`${baseUrl}/v1/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({ prompt, ...options }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function* stream(prompt: string, options?: any): AsyncGenerator<string> {
  const res = await fetch(`${baseUrl}/v1/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({ prompt, ...options }),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const reader = res.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let buf = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split('\n');
    buf = lines.pop() || '';
    for (const line of lines) {
      if (!line) continue;
      if (line.startsWith('data:')) {
        const payload = line.replace(/^data:\s*/, '');
        if (payload === '[DONE]') return;
        try {
          const parsed = JSON.parse(payload);
          yield parsed.token;
        } catch (e) {
          // ignore
        }
      }
    }
  }
}

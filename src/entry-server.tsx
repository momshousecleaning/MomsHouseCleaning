import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import App from './App.tsx';

// Used at build time only: returns the full HTML of one page
export async function render(path: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(<StrictMode><App path={path} /></StrictMode>, {
    progressiveChunkSize: Infinity, // keep the page text inline instead of in a hidden block
  });
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkHtml);

export async function parseMarkdown(markdown: string): Promise<string> {
  try {
    const result = await processor.process(markdown);
    return String(result);
  } catch (error) {
    console.error('Error parsing markdown:', error);
    return `<p>Error parsing markdown</p>`;
  }
}

import React from 'react';
import './MdText.css';

interface MdTextProps {
  text: string;
}

function Inline({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\*([^*\n]+)\*|`([^`]+)`/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1]) nodes.push(<strong key={key++}>{match[1]}</strong>);
    else if (match[2]) nodes.push(<em key={key++}>{match[2]}</em>);
    else if (match[3]) nodes.push(<code key={key++}>{match[3]}</code>);
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

const isUlLine = (line: string) => /^[-*•]\s+/.test(line);
const isOlLine = (line: string) => /^\d+\.\s+\S/.test(line) || /^\d+、\s*\S/.test(line);
const stripUl = (line: string) => line.replace(/^[-*•]\s+/, '');
const stripOl = (line: string) => line.replace(/^\d+\.\s+/, '').replace(/^\d+、\s*/, '');
const isTableRow = (line: string) => line.trim().startsWith('|');
const isTableSeparator = (line: string) => /^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/.test(line);
const splitRow = (line: string) =>
  line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());

type MdBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; rows: string[][] };

function parseBlocks(text: string): MdBlock[] {
  const lines = text.split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    if (isUlLine(line)) {
      const items: string[] = [];
      while (i < lines.length && isUlLine(lines[i])) {
        items.push(stripUl(lines[i]).trim());
        i += 1;
      }
      blocks.push({ type: 'ul', items: items.filter(Boolean) });
      continue;
    }
    if (isOlLine(line)) {
      const items: string[] = [];
      while (i < lines.length && isOlLine(lines[i])) {
        items.push(stripOl(lines[i]).trim());
        i += 1;
      }
      blocks.push({ type: 'ol', items: items.filter(Boolean) });
      continue;
    }
    if (isTableRow(line) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const rows: string[][] = [splitRow(line)];
      i += 2;
      while (i < lines.length && isTableRow(lines[i])) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      blocks.push({ type: 'table', rows });
      continue;
    }
    blocks.push({ type: 'p', text: line.trim() });
    i += 1;
  }
  return blocks;
}

export default function MdText({ text }: MdTextProps) {
  const blocks = parseBlocks(text);
  if (blocks.length === 0) return null;
  return (
    <div className="rd-md">
      {blocks.map((block, bi) => {
        if (block.type === 'ul') {
          return (
            <ul key={bi}>
              {block.items.map((item, ii) => (
                <li key={ii}>
                  <Inline text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === 'ol') {
          return (
            <ol key={bi}>
              {block.items.map((item, ii) => (
                <li key={ii}>
                  <Inline text={item} />
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === 'table') {
          const [head, ...body] = block.rows;
          return (
            <table key={bi}>
              <thead>
                <tr>
                  {head.map((cell, ci) => (
                    <th key={ci}>
                      <Inline text={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>
                        <Inline text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        return (
          <p key={bi}>
            <Inline text={block.text} />
          </p>
        );
      })}
    </div>
  );
}

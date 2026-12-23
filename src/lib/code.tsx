import React from 'react';
import {C, MONO} from './theme';

// Cửa sổ mã tối, cùng bảng màu với khung mã trong slide và bài đọc.
const COL = {kw: '#ff8c8c', fn: '#f6e3c8', str: '#a9d6b9', num: '#a9d6b9', com: '#8d8d95', def: '#f1edee', builtin: '#ffb38a'};
const KW = new Set(['def', 'for', 'in', 'if', 'elif', 'else', 'return', 'while', 'None', 'True', 'False', 'and', 'or', 'not', 'is', 'break', 'continue', 'import', 'from', 'class', 'pass']);
const BUILTIN = new Set(['len', 'print', 'range', 'list', 'dict', 'str', 'int', 'sorted', 'sum', 'max', 'min']);

type Tok = {t: string; c: string};

export const highlightLine = (line: string): Tok[] => {
  const out: Tok[] = [];
  const re = /(#.*$)|("[^"]*"|'[^']*')|(\b\d+\b)|([A-Za-z_]\w*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let prev = '';
  while ((m = re.exec(line))) {
    const [tok, com, str, num, ident] = m;
    let c = COL.def;
    if (com) c = COL.com;
    else if (str) c = COL.str;
    else if (num) c = COL.num;
    else if (ident) {
      if (KW.has(ident)) c = COL.kw;
      else if (prev === 'def') c = COL.fn;
      else if (BUILTIN.has(ident)) c = COL.builtin;
    }
    out.push({t: tok, c});
    if (ident) prev = ident;
  }
  return out;
};

// HTML: thẻ đỏ nhạt, thuộc tính màu kem, giá trị xanh lá, dấu ngoặc xám. Trạng thái "đang trong thẻ" giữ qua các token của một dòng.
const HCOL = {tag: '#ff8c8c', attr: '#f6e3c8', str: '#a9d6b9', punct: '#8d8d95', doctype: '#ffb38a'};
export const highlightHtmlLine = (line: string): Tok[] => {
  const out: Tok[] = [];
  const re = /(<!--.*?-->)|(<!DOCTYPE[^>]*>)|(<\/?)([A-Za-z][\w-]*)|(\/?>)|("[^"]*")|(=)|(\s+)|([^<>"=\s]+)/gi;
  let m: RegExpExecArray | null;
  let inTag = false;
  while ((m = re.exec(line))) {
    const [tok, com, doctype, open, name, close, str, eq, , word] = m;
    if (com) out.push({t: tok, c: COL.com});
    else if (doctype) out.push({t: tok, c: HCOL.doctype});
    else if (open) {
      out.push({t: open, c: HCOL.punct}, {t: name, c: HCOL.tag});
      inTag = true;
    } else if (close) {
      out.push({t: tok, c: HCOL.punct});
      inTag = false;
    } else if (str) out.push({t: tok, c: inTag ? HCOL.str : COL.def});
    else if (eq) out.push({t: tok, c: inTag ? HCOL.punct : COL.def});
    else if (word) out.push({t: tok, c: inTag ? HCOL.attr : COL.def});
    else out.push({t: tok, c: COL.def});
  }
  return out;
};

// CSS: bộ chọn và @media màu cam, thuộc tính màu kem, giá trị xanh lá.
export const highlightCssLine = (line: string): Tok[] => {
  const t = line.trim();
  if (t.startsWith('/*')) return [{t: line, c: COL.com}];
  if (t === '}' || t === '') return [{t: line, c: HCOL.punct}];
  if (t.endsWith('{') || t.endsWith(',') || t.startsWith('@')) {
    const i = line.lastIndexOf('{');
    return i < 0 ? [{t: line, c: HCOL.doctype}] : [{t: line.slice(0, i), c: HCOL.doctype}, {t: line.slice(i), c: HCOL.punct}];
  }
  const k = line.indexOf(':');
  if (k < 0) return [{t: line, c: COL.def}];
  const semi = line.trimEnd().endsWith(';');
  const end = semi ? line.lastIndexOf(';') : line.length;
  const out: Tok[] = [{t: line.slice(0, k), c: HCOL.attr}, {t: ':', c: HCOL.punct}, {t: line.slice(k + 1, end), c: HCOL.str}];
  if (semi) out.push({t: line.slice(end), c: HCOL.punct});
  return out;
};


// JavaScript: từ khóa đỏ nhạt, chuỗi (kể cả `...`) xanh lá, chú thích // xám, hàm có sẵn màu cam.
const JKW = new Set(['const', 'let', 'var', 'function', 'return', 'new', 'if', 'else', 'for', 'of', 'in', 'true', 'false', 'null', 'undefined', 'while', 'await', 'async', 'import', 'from', 'export']);
const JBUILTIN = new Set(['String', 'Date', 'Number', 'Math', 'console', 'JSON', 'Array', 'Object']);
export const highlightJsLine = (line: string): Tok[] => {
  const out: Tok[] = [];
  const re = /(\/\/.*$)|("[^"]*"|'[^']*'|`[^`]*`)|(\b\d+\b)|([A-Za-z_$][\w$]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let prev = '';
  while ((m = re.exec(line))) {
    const [tok, com, str, num, ident] = m;
    let c = COL.def;
    if (com) c = COL.com;
    else if (str) c = COL.str;
    else if (num) c = COL.num;
    else if (ident) {
      if (JKW.has(ident)) c = COL.kw;
      else if (prev === 'function') c = COL.fn;
      else if (JBUILTIN.has(ident)) c = COL.builtin;
    }
    out.push({t: tok, c});
    if (ident) prev = ident;
  }
  return out;
};

export type CodeLang = 'python' | 'html' | 'css' | 'js';
const HIGHLIGHTERS: Record<CodeLang, (line: string) => Tok[]> = {python: highlightLine, html: highlightHtmlLine, css: highlightCssLine, js: highlightJsLine};

const Dots: React.FC = () => (
  <span style={{display: 'flex', gap: 8}}>
    {[0, 1, 2].map((k) => <i key={k} style={{width: 12, height: 12, borderRadius: 99, background: '#4a474d', display: 'block'}} />)}
  </span>
);

/** Khối mã tô màu (lang: python mặc định, html, css). hl: các dòng (0-based) đang nói. dim: làm mờ các dòng còn lại khi có hl. */
export const CodeView: React.FC<{code: string; hl?: number[]; bad?: boolean; title?: string; size?: number; dim?: boolean; lang?: CodeLang}> = ({code, hl = [], bad, title, size = 32, dim = true, lang = 'python'}) => (
  <div style={{borderRadius: 22, overflow: 'hidden', background: C.codeBg, border: `3px solid ${bad ? C.red : C.codeBg}`, boxShadow: '0 24px 55px rgba(23, 23, 25, 0.18)'}}>
    <div style={{padding: '14px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: bad ? '#3a1518' : C.codeHead, borderBottom: '1px solid #2f2d33'}}>
      <span style={{fontFamily: MONO, fontSize: 22, fontWeight: 600, color: bad ? '#ff8c8c' : '#b9b3b6', letterSpacing: '0.02em'}}>{title ?? ''}</span>
      <Dots />
    </div>
    <div style={{padding: '20px 0'}}>
      {code.split('\n').map((ln, i) => {
        const on = hl.includes(i);
        const faded = dim && hl.length > 0 && !on;
        return (
          <div key={i} style={{display: 'flex', fontFamily: MONO, fontSize: size, lineHeight: 1.6, whiteSpace: 'pre', fontVariantLigatures: 'none', padding: '0 28px 0 0', background: on ? 'rgba(255,140,140,0.13)' : 'transparent', borderLeft: `6px solid ${on ? C.red : 'transparent'}`, opacity: faded ? 0.4 : 1}}>
            <span style={{width: 60, flexShrink: 0, textAlign: 'right', paddingRight: 22, color: '#5d5a60', fontSize: size * 0.8}}>{i + 1}</span>
            <span style={{fontWeight: on ? 700 : 500}}>{HIGHLIGHTERS[lang](ln).map((tk, k) => <span key={k} style={{color: tk.c}}>{tk.t}</span>)}</span>
          </div>
        );
      })}
    </div>
  </div>
);

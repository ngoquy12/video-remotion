import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './lib/theme';
import {CodeView} from './lib/code';
import {BrowserFrame, DomTree, NestBox, PhoneFrame, TagAnatomy} from './lib/web';

// Tấm thử các khối hình web: `npx remotion still WebTest out/webtest.png`
const HTML = `<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8">
    <title>Tiệm Sách Hiên</title>
  </head>
  <body>
    <h1 class="book-title">Sách mới</h1> <!-- chú thích -->
  </body>
</html>`;
const CSS = `/* thẻ sách */
.book-card {
  padding: 16px;
  color: #be111c;
}
@media (min-width: 768px) {
  .book-card { width: 50%; }
}`;
const Page = (
  <>
    <h1 style={{fontSize: 32, margin: '10px 0'}}>Sách mới</h1>
    <p style={{margin: '10px 0'}}>Chào mừng bạn đến với tiệm sách.</p>
  </>
);

export const WebTest: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily: FONT, padding: 40, display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: 30, alignContent: 'flex-start'}}>
    <div style={{width: 760}}><CodeView code={HTML} lang="html" title="index.html · trang khung" size={24} hl={[3]} /></div>
    <BrowserFrame title="Tiệm Sách Hiên" hotTab width={620} height={260}>{Page}</BrowserFrame>
    <PhoneFrame pageWidth={980} label="980 px · chữ nhỏ" tone="bad" height={330} width={240}>{Page}</PhoneFrame>
    <div style={{width: 560}}><CodeView code={CSS} lang="css" title="style.css" size={22} /></div>
    <DomTree hot={['title']} tones={{body: 'sky'}} root={{id: 'html', tag: 'html', children: [
      {id: 'head', tag: 'head', note: 'thông tin cho trình duyệt', children: [{id: 'meta', tag: 'meta'}, {id: 'title', tag: 'title'}]},
      {id: 'body', tag: 'body', note: 'phần người xem thấy', children: [{id: 'h1', tag: 'h1'}]},
    ]}} />
    <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
      <TagAnatomy size={32} parts={[
        {text: '<html', label: 'thẻ mở', tone: 'hot'}, {text: ' '}, {text: 'lang', label: 'thuộc tính', tone: 'amber'}, {text: '='},
        {text: '"vi"', label: 'giá trị', tone: 'ok'}, {text: '>'}, {text: ' … ', label: 'nội dung', tone: 'sky', show: false}, {text: '</html>', label: 'thẻ đóng', tone: 'hot'},
      ]} />
      <NestBox tag="html" style={{width: 520}}>
        <NestBox tag="head" note="không hiện trên trang" tone="amber" />
        <div style={{height: 10}} />
        <NestBox tag="body" note="hiện trên trang" tone="ok" />
      </NestBox>
    </div>
  </AbsoluteFill>
);

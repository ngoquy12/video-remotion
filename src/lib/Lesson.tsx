import React from 'react';
import {AbsoluteFill, CalculateMetadataFunction, Html5Audio, Sequence, staticFile} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {PlainFrame, SceneFrame} from './ui';
import {SceneProvider, Timeline} from './timeline';
import {META, SCENES} from '../current/script';
import * as CURRENT from '../current/scenes';
import {ScreenFrame} from './screen';
import {PhoneFrame} from './phone';

const {PLAIN, SCENE_COMPONENTS, SECTION_LABELS} = CURRENT;
// FULL (tùy chọn): chỉ số các cảnh quay màn hình thật, dùng ScreenFrame toàn khung thay cho SceneFrame.
const FULL: Set<number> = (CURRENT as {FULL?: Set<number>}).FULL ?? new Set<number>();
// PHONE (tùy chọn): cảnh quay màn hình điện thoại (khung điện thoại bên trái, tiêu đề và ý ở cột phải).
const PHONE: Set<number> = (CURRENT as {PHONE?: Set<number>}).PHONE ?? new Set<number>();
// LOGO_ONLY (tùy chọn): đầu trang chỉ còn logo — bỏ nhãn môn, bộ đếm cảnh và số mờ.
const HEADER = (CURRENT as {LOGO_ONLY?: boolean}).LOGO_ONLY ? '' : META.header;

export const FPS = 30;
const TAIL = 1.0; // giây nghỉ sau lời đọc của mỗi cảnh
const T = 12; // số frame chuyển cảnh (mờ dần)
// Giọng và timeline.json nằm ở thư mục voice/ của lesson, truyền vào bằng --public-dir khi dựng.

export type LessonProps = {timeline: Timeline};

const sceneFrames = (tl: Timeline) => SCENES.map((s) => Math.ceil(((tl[s.id]?.duration ?? 5) + TAIL) * FPS));

export const calcLesson: CalculateMetadataFunction<LessonProps> = async () => {
  const res = await fetch(staticFile('timeline.json'));
  if (!res.ok) {
    throw new Error(`Chưa có voice/timeline.json. Chạy scripts/tao_giong.py trước.`);
  }
  const timeline = (await res.json()) as Timeline;
  const total = sceneFrames(timeline).reduce((a, b) => a + b, 0);
  return {durationInFrames: total, props: {timeline}};
};

export const Lesson: React.FC<LessonProps> = ({timeline}) => {
  const frames = sceneFrames(timeline);
  const starts = frames.map((_, i) => frames.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <AbsoluteFill>
      {/* Hình: mỗi cảnh (trừ cảnh cuối) kéo dài thêm T frame để phần chuyển cảnh nằm trong khoảng nghỉ,
          nhờ vậy cảnh i bắt đầu đúng lúc giọng của cảnh i bắt đầu. */}
      <TransitionSeries>
        {SCENES.map((sc, i) => {
          const Comp = SCENE_COMPONENTS[i];
          const tl = timeline[sc.id] ?? {duration: 5, sentences: [{text: sc.text, start: 0, end: 5}]};
          const len = frames[i] + (i < SCENES.length - 1 ? T : 0);
          const body = PHONE.has(i) ? (
            <PhoneFrame index={i} total={SCENES.length} header={HEADER} section={SECTION_LABELS[i]} title={sc.title}><Comp /></PhoneFrame>
          ) : FULL.has(i) ? (
            <ScreenFrame index={i} total={SCENES.length} header={HEADER} title={sc.title}><Comp /></ScreenFrame>
          ) : PLAIN.has(i) ? (
            <PlainFrame index={i} total={SCENES.length} header={HEADER} mark={META.lesson.replace(/\D/g, "")}><Comp /></PlainFrame>
          ) : (
            <SceneFrame section={SECTION_LABELS[i]} title={sc.title} header={HEADER} index={i} total={SCENES.length}><Comp /></SceneFrame>
          );
          return (
            <React.Fragment key={sc.id}>
              <TransitionSeries.Sequence durationInFrames={len} name={`${sc.id} ${sc.title}`}>
                <SceneProvider value={tl}>{body}</SceneProvider>
              </TransitionSeries.Sequence>
              {i < SCENES.length - 1 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: T})} /> : null}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
      {/* Giọng: đặt theo mốc tuyệt đối, không bị chồng khi chuyển cảnh. */}
      {SCENES.map((sc, i) => (
        <Sequence key={`a-${sc.id}`} from={starts[i]} durationInFrames={frames[i]} layout="none">
          <Html5Audio src={staticFile(`${sc.id}.wav`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

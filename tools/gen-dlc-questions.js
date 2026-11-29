#!/usr/bin/env node
/**
 * DLC 題庫產生器：讀 tools/dlc-questions/n4.js～n1.js，產生 data/questions/dlc-n4.js～dlc-n1.js
 *   node tools/gen-dlc-questions.js
 * 產生後請跑 node tools/validate-questions.js 與測試。
 *
 * 每題的簡寫格式（t = 題型）：
 *   共用：r 區域、e 解說、w 錯誤原因、h 提示；{漢字|かな} 會轉成注音假名
 *   reading     s: 句子，考點寫成 [[漢字|かな]]；o: 4 個假名選項；a: 正解序號
 *   particle /
 *   conjugation /
 *   grammar     s: 句子，空格寫成 __；o: 4 個選項（可用 {漢字|かな}）；a: 正解序號（會填回空格做成完整句）
 *   unnatural   s: 主題（標題）；o: 4 個句子；a: 不自然那句的序號；fix: 改正後的句子
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEVELS = [['n4', 'N4', 1], ['n3', 'N3', 2], ['n2', 'N2', 3], ['n1', 'N1', 4]];
const LABEL = { reading: '漢字讀音', particle: '助詞辨析', conjugation: '動詞活用', grammar: '文法', unnatural: '找出不自然表達' };
const ZH = {
  reading: '請選出畫線漢字的正確讀音。',
  particle: '請選出最適合填入空格的助詞。',
  conjugation: '請選出最適合填入空格的動詞形式。',
  grammar: '請選出最適合填入空格的文法。',
  unnatural: '請找出下列句子中「文法或用法不自然」的一項。'
};

const ruby = (s) => s.replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
const plain = (s) => s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$1').replace(/\{([^|}]+)\|([^}]+)\}/g, '$1');
const kana = (s) => s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2').replace(/\{([^|}]+)\|([^}]+)\}/g, '$2');

function build(q, id, jlpt, difficulty) {
  if (!LABEL[q.t]) throw new Error(`${id}: unknown type ${q.t}`);
  if (!Array.isArray(q.o) || q.o.length !== 4) throw new Error(`${id}: needs 4 options`);
  if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) throw new Error(`${id}: bad answer index`);
  const out = {
    id, regionId: q.r, jlpt, difficulty, type: q.t, typeLabel: LABEL[q.t], promptZh: q.zh || ZH[q.t],
    promptJp: '', fullRubyJp: '', tts: '', options: q.o.map(ruby), answerIndex: q.a,
    kanaReading: '', correctDisplay: '', wrongReason: q.w, explanation: q.e, hint: q.h
  };
  if (q.t === 'reading') {
    if (!/\[\[/.test(q.s)) throw new Error(`${id}: reading needs [[target|kana]]`);
    const target = q.s.match(/\[\[([^|\]]+)\|([^\]]+)\]\]/);
    if (target[2] !== q.o[q.a]) throw new Error(`${id}: answer option "${q.o[q.a]}" != target reading "${target[2]}"`);
    out.promptJp = ruby(q.s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<span class="q-target">$1</span>'));
    out.fullRubyJp = ruby(q.s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '{$1|$2}'));
    out.tts = plain(q.s);
    out.kanaReading = target[2];
    out.correctDisplay = `${target[1]}（${target[2]}）`;
  } else if (q.t === 'unnatural') {
    if (!q.fix) throw new Error(`${id}: unnatural needs fix`);
    out.promptJp = ruby(q.s);
    out.fullRubyJp = ruby(q.fix);
    out.tts = plain(q.fix);
    out.kanaReading = kana(q.o[q.a]);
    out.correctDisplay = plain(q.o[q.a]);
  } else {
    if ((q.s.match(/__/g) || []).length !== 1) throw new Error(`${id}: needs exactly one __ blank`);
    const ans = q.o[q.a];
    out.promptJp = ruby(q.s.replace('__', '<span class="q-blank">（　）</span>'));
    out.fullRubyJp = ruby(q.s.replace('__', `<span class="q-answer">${ans}</span>`));
    out.tts = plain(q.s.replace('__', ans));
    out.kanaReading = kana(ans);
    out.correctDisplay = plain(ans);
  }
  return out;
}

LEVELS.forEach(([key, jlpt, difficulty]) => {
  const src = path.join(__dirname, 'dlc-questions', `${key}.js`);
  if (!fs.existsSync(src)) { console.log(`skip ${key}（尚未建立 ${src}）`); return; }
  const list = require(src);
  const items = list.map((q, i) => build(q, `q_dlc_${key}_${String(i + 1).padStart(3, '0')}`, jlpt, difficulty));
  const body = JSON.stringify(items, null, 2).split('\n').map((l, i) => (i === 0 ? l : '  ' + l)).join('\n');
  const out = `/* 《言霊の旅》DLC 擴充題庫 ${jlpt}（${items.length} 題）— 由 tools/gen-dlc-questions.js 產生，請改 tools/dlc-questions/${key}.js */\n` +
    `(window.KOTODAMA_QUESTION_PARTS = window.KOTODAMA_QUESTION_PARTS || {})['dlc-${key}'] = ${body};\n`;
  fs.writeFileSync(path.join(ROOT, 'data', 'questions', `dlc-${key}.js`), out);
  const byRegion = {};
  items.forEach((q) => { byRegion[q.regionId] = (byRegion[q.regionId] || 0) + 1; });
  console.log(`dlc-${key}: ${items.length} 題`, JSON.stringify(byRegion));
});

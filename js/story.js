/**
 * 《言霊の旅》區域劇情播放器（js/story.js）
 * 每個區域三段劇情：第一次抵達（arrive）、第一次挑戰首領前（preboss）、第一次擊敗首領後（clear）。
 * 劇情內容在 data/story.js（GAME_DATA.STORY）。點擊／Enter／空白鍵前進，「跳過」或 Esc 直接結束。
 */
'use strict';

  const STORY_MOMENTS = ['arrive', 'preboss', 'clear'];
  const STORY_MOMENT_LABELS = { arrive: '抵達', preboss: '首領戰前', clear: '首領討伐後' };
  const story = { active: false, lines: [], idx: 0, regionId: null, moment: null, onDone: null, typing: false };

  function getStoryData() {
    const d = getData();
    return d && d.STORY && typeof d.STORY === 'object' ? d.STORY : {};
  }

  function getStoryLines(regionId, moment) {
    const r = getStoryData()[regionId];
    return r && Array.isArray(r[moment]) ? r[moment] : [];
  }

  // Valid scene ids ("r1:arrive" …) — also used by the save sanitizer
  function getAllStoryIds() {
    const ids = [];
    Object.keys(getStoryData()).forEach((rid) => {
      STORY_MOMENTS.forEach((m) => { if (getStoryLines(rid, m).length) ids.push(`${rid}:${m}`); });
    });
    return ids;
  }

  function hasSeenStory(id) {
    return Boolean(state && state.progress && Array.isArray(state.progress.seenStories) && state.progress.seenStories.includes(id));
  }

  function markStorySeen(id) {
    if (!state || !state.progress) return;
    if (!Array.isArray(state.progress.seenStories)) state.progress.seenStories = [];
    if (!state.progress.seenStories.includes(id)) state.progress.seenStories.push(id);
  }

  function isStoryEnabled() {
    return !(state && state.settings && state.settings.storyEnabled === false);
  }

  // Plays a scene the first time only. onDone always runs (right away when nothing plays).
  function maybePlayStory(regionId, moment, onDone) {
    const id = `${regionId}:${moment}`;
    const lines = getStoryLines(regionId, moment);
    if (!hasActiveSession || story.active || !lines.length || hasSeenStory(id) || !isStoryEnabled()) {
      if (typeof onDone === 'function') onDone();
      return false;
    }
    markStorySeen(id);
    autoSave();
    playStory(regionId, moment, onDone);
    return true;
  }

  // ---- rendering ----
  function storyRuby(text) {
    const name = escapeHtml((state && state.player && state.player.name) || '旅人');
    return String(text || '')
      .replace(/\{name\}/g, name)
      .replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
  }

  function storyZh(text) {
    const name = (state && state.player && state.player.name) || '旅人';
    return String(text || '').replace(/\{name\}/g, name);
  }

  function storySpeaker(line, regionId) {
    const s = line.s;
    if (s === 'hero') {
      return { name: (state.player && state.player.name) || '旅人', art: Art.hero(state.player.jobId, 'idle') };
    }
    if (s === 'kotoha') return { name: 'コトハ', art: renderGuidePortraitImg('story-guide-img') };
    if (s === 'boss') {
      const boss = getRegionBoss(regionId);
      return boss ? { name: boss.name, art: Art.enemy(boss.id, true, 'idle') } : { name: '？？？', art: '' };
    }
    const npc = getNPCById(s);
    if (npc) return { name: npc.name, art: Art.npc(npc.id, 'neutral') };
    return { name: '', art: '' }; // narration
  }

  function renderStoryLine() {
    const line = story.lines[story.idx];
    if (!line) { endStory(); return; }
    const sp = storySpeaker(line, story.regionId);
    const box = $('story-overlay');
    if (box) box.classList.toggle('is-narration', line.s === 'narr');
    const portrait = $('story-portrait');
    if (portrait) {
      setArtHtml(portrait, sp.art || '');
      portrait.classList.toggle('hidden', !sp.art);
      portrait.setAttribute('data-speaker', line.s);
    }
    if ($('story-speaker')) $('story-speaker').textContent = sp.name;
    if ($('story-zh')) $('story-zh').textContent = storyZh(line.zh);
    resetZhPeekWrap($('story-zh-wrap'));
    if ($('story-progress')) $('story-progress').textContent = `${story.idx + 1} / ${story.lines.length}`;
    const jpEl = $('story-jp');
    story.typing = true;
    typewriterSpeak(jpEl, storyRuby(line.jp), 26, () => { story.typing = false; });
  }

  function advanceStory() {
    if (!story.active) return;
    const jpEl = $('story-jp');
    if (story.typing && jpEl) {
      // First tap finishes the current line instantly
      if (jpEl._typewriterTimer) { clearInterval(jpEl._typewriterTimer); jpEl._typewriterTimer = null; }
      jpEl.innerHTML = storyRuby(story.lines[story.idx].jp);
      story.typing = false;
      return;
    }
    story.idx += 1;
    if (story.idx >= story.lines.length) endStory();
    else { Sound.playSFX('click'); renderStoryLine(); }
  }

  function playStory(regionId, moment, onDone) {
    const lines = getStoryLines(regionId, moment);
    if (!lines.length) { if (typeof onDone === 'function') onDone(); return false; }
    Object.assign(story, { active: true, lines, idx: 0, regionId, moment, onDone: onDone || null, typing: false });
    const data = getStoryData()[regionId] || {};
    if ($('story-chapter')) $('story-chapter').textContent = `${data.title || regionId}・${STORY_MOMENT_LABELS[moment] || ''}`;
    const box = $('story-overlay');
    if (box) box.classList.remove('hidden');
    Sound.stopSpeak();
    renderStoryLine();
    return true;
  }

  function endStory() {
    if (!story.active) return;
    const jpEl = $('story-jp');
    if (jpEl && jpEl._typewriterTimer) { clearInterval(jpEl._typewriterTimer); jpEl._typewriterTimer = null; }
    story.active = false;
    const box = $('story-overlay');
    if (box) box.classList.add('hidden');
    const cb = story.onDone;
    story.onDone = null;
    if (typeof cb === 'function') cb();
  }

  function setStoryEnabled(on) {
    if (!state || !state.settings) return;
    state.settings.storyEnabled = Boolean(on);
    autoSave();
    syncStoryToggle();
    showToast(on ? '📖 劇情對話：開啟' : '📖 劇情對話：關閉（之後可在 ⚙ 重新開啟，或到圖鑑重看）', 'info');
  }

  function syncStoryToggle() {
    const btn = $('btn-toggle-story');
    if (btn) {
      const on = isStoryEnabled();
      btn.textContent = on ? '📖 劇情：開' : '📖 劇情：關';
      btn.classList.toggle('btn-muted', !on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  // Codex tab: replay scenes already seen
  function renderStoryReplayHtml() {
    const data = getStoryData();
    const rows = getRegions().filter((r) => data[r.id]).map((r) => {
      const moments = STORY_MOMENTS.filter((m) => getStoryLines(r.id, m).length).map((m) => {
        const id = `${r.id}:${m}`;
        const seen = hasSeenStory(id);
        return seen
          ? `<button type="button" class="btn btn-secondary btn-sm" data-story-replay="${escapeHtml(id)}">▶ ${STORY_MOMENT_LABELS[m]}</button>`
          : `<button type="button" class="btn btn-secondary btn-sm" disabled title="尚未解鎖">🔒 ${STORY_MOMENT_LABELS[m]}</button>`;
      }).join('');
      return `<div class="story-replay-row panel-card"><div class="story-replay-title">${escapeHtml(data[r.id].title || r.name)}</div><div class="story-replay-btns">${moments}</div></div>`;
    }).join('');
    return `<div class="story-replay-list">${rows}</div>`;
  }

  function bindStoryReplayButtons(container) {
    if (!container) return;
    container.querySelectorAll('[data-story-replay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [rid, moment] = btn.getAttribute('data-story-replay').split(':');
        Sound.playSFX('confirm');
        playStory(rid, moment, null);
      });
    });
  }

  function initStory() {
    const overlay = $('story-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target.closest('#btn-story-skip, .btn-peek-zh')) return;
        advanceStory();
      });
    }
    if ($('btn-story-skip')) {
      $('btn-story-skip').addEventListener('click', (e) => {
        e.stopPropagation();
        Sound.playSFX('click');
        endStory();
      });
    }
    if ($('btn-story-peek')) {
      $('btn-story-peek').addEventListener('click', (e) => {
        e.stopPropagation();
        const wrap = $('story-zh-wrap');
        setZhPeekState(wrap, !(wrap && wrap.classList.contains('zh-revealed')));
      });
    }
    if ($('btn-toggle-story')) {
      $('btn-toggle-story').addEventListener('click', () => setStoryEnabled(!isStoryEnabled()));
    }
    document.addEventListener('keydown', (e) => {
      if (!story.active) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); endStory(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); advanceStory(); }
    }, true);
    syncStoryToggle();
  }

// options.js - Options Page Script for FlexPaste-Solo
import { DEFAULT_DATA, DEFAULT_SETTINGS, getMessage, resolveVariables, restoreCategoriesFromSync, runInLocalSyncMutex, saveCategoriesToSync, syncFromCloudIfNeeded } from './utils.js';

/**
 * 利用可能な動的変数と表示情報の対応表を返す。
 *
 * @returns {Object<string, {label: string, icon: string}>} 動的変数の表示情報。
 */
function getVariableMap() {
  return {
    '{{clipboard}}': { label: getMessage('chipTag_clipboard'), icon: 'content_paste' },
    '{{clipboard_numbered}}': { label: getMessage('chipTag_clipboard_numbered'), icon: 'format_list_numbered' },
    '{{clipboard_quote}}': { label: getMessage('chipTag_clipboard_quote'), icon: 'format_quote' },
    '{{clipboard_trim}}': { label: getMessage('chipTag_clipboard_trim'), icon: 'content_cut' },
    '{{clipboard_single_line}}': { label: getMessage('chipTag_clipboard_single_line'), icon: 'link' },
    '{{clipboard_codeblock}}': { label: getMessage('chipTag_clipboard_codeblock'), icon: 'code' },

    '{{prompt}}': { label: getMessage('chipTag_prompt'), icon: 'edit' },
    '{{prompt_multiline}}': { label: getMessage('chipTag_prompt_multiline'), icon: 'description' },
    '{{prompt_date}}': { label: getMessage('chipTag_prompt_date'), icon: 'calendar_month' },
    '{{prompt_time}}': { label: getMessage('chipTag_prompt_time'), icon: 'schedule' },
    '{{prompt_datetime}}': { label: getMessage('chipTag_prompt_datetime'), icon: 'event' },

    '{{date}}': { label: getMessage('chipTag_date'), icon: 'calendar_today' },
    '{{date_short}}': { label: getMessage('chipTag_date_short'), icon: 'calendar_today' },
    '{{date_with_day}}': { label: getMessage('chipTag_date_with_day'), icon: 'calendar_today' },
    '{{date_short_with_day}}': { label: getMessage('chipTag_date_short_with_day'), icon: 'calendar_today' },

    '{{tomorrow}}': { label: getMessage('chipTag_tomorrow'), icon: 'arrow_forward' },
    '{{tomorrow_short}}': { label: getMessage('chipTag_tomorrow_short'), icon: 'arrow_forward' },
    '{{tomorrow_with_day}}': { label: getMessage('chipTag_tomorrow_with_day'), icon: 'arrow_forward' },
    '{{tomorrow_short_with_day}}': { label: getMessage('chipTag_tomorrow_short_with_day'), icon: 'arrow_forward' },

    '{{yesterday}}': { label: getMessage('chipTag_yesterday'), icon: 'arrow_back' },
    '{{yesterday_short}}': { label: getMessage('chipTag_yesterday_short'), icon: 'arrow_back' },
    '{{yesterday_with_day}}': { label: getMessage('chipTag_yesterday_with_day'), icon: 'arrow_back' },
    '{{yesterday_short_with_day}}': { label: getMessage('chipTag_yesterday_short_with_day'), icon: 'arrow_back' },

    '{{next_workday}}': { label: getMessage('chipTag_next_workday'), icon: 'work' },
    '{{next_workday_short}}': { label: getMessage('chipTag_next_workday_short'), icon: 'work' },
    '{{next_workday_with_day}}': { label: getMessage('chipTag_next_workday_with_day'), icon: 'work' },
    '{{next_workday_short_with_day}}': { label: getMessage('chipTag_next_workday_short_with_day'), icon: 'work' },

    '{{next_week}}': { label: getMessage('chipTag_next_week'), icon: 'fast_forward' },
    '{{next_week_short}}': { label: getMessage('chipTag_next_week_short'), icon: 'fast_forward' },
    '{{next_week_with_day}}': { label: getMessage('chipTag_next_week_with_day'), icon: 'fast_forward' },
    '{{next_week_short_with_day}}': { label: getMessage('chipTag_next_week_short_with_day'), icon: 'fast_forward' },

    '{{month_end}}': { label: getMessage('chipTag_month_end'), icon: 'calendar_month' },
    '{{month_end_short}}': { label: getMessage('chipTag_month_end_short'), icon: 'calendar_month' },
    '{{month_end_with_day}}': { label: getMessage('chipTag_month_end_with_day'), icon: 'calendar_month' },
    '{{month_end_short_with_day}}': { label: getMessage('chipTag_month_end_short_with_day'), icon: 'calendar_month' },

    '{{month_last_workday}}': { label: getMessage('chipTag_month_last_workday'), icon: 'domain' },
    '{{month_last_workday_short}}': { label: getMessage('chipTag_month_last_workday_short'), icon: 'domain' },
    '{{month_last_workday_with_day}}': { label: getMessage('chipTag_month_last_workday_with_day'), icon: 'domain' },
    '{{month_last_workday_short_with_day}}': { label: getMessage('chipTag_month_last_workday_short_with_day'), icon: 'domain' },

    '{{next_week_monday_with_day}}': { label: getMessage('chipTag_next_week_monday_with_day'), icon: 'event' },
    '{{next_week_monday_short_with_day}}': { label: getMessage('chipTag_next_week_monday_short_with_day'), icon: 'event' },
    '{{next_week_tuesday_with_day}}': { label: getMessage('chipTag_next_week_tuesday_with_day'), icon: 'event' },
    '{{next_week_tuesday_short_with_day}}': { label: getMessage('chipTag_next_week_tuesday_short_with_day'), icon: 'event' },
    '{{next_week_wednesday_with_day}}': { label: getMessage('chipTag_next_week_wednesday_with_day'), icon: 'event' },
    '{{next_week_wednesday_short_with_day}}': { label: getMessage('chipTag_next_week_wednesday_short_with_day'), icon: 'event' },
    '{{next_week_thursday_with_day}}': { label: getMessage('chipTag_next_week_thursday_with_day'), icon: 'event' },
    '{{next_week_thursday_short_with_day}}': { label: getMessage('chipTag_next_week_thursday_short_with_day'), icon: 'event' },
    '{{next_week_friday_with_day}}': { label: getMessage('chipTag_next_week_friday_with_day'), icon: 'event' },
    '{{next_week_friday_short_with_day}}': { label: getMessage('chipTag_next_week_friday_short_with_day'), icon: 'event' },
    '{{next_week_saturday_with_day}}': { label: getMessage('chipTag_next_week_saturday_with_day'), icon: 'event' },
    '{{next_week_saturday_short_with_day}}': { label: getMessage('chipTag_next_week_saturday_short_with_day'), icon: 'event' },
    '{{next_week_sunday_with_day}}': { label: getMessage('chipTag_next_week_sunday_with_day'), icon: 'event' },
    '{{next_week_sunday_short_with_day}}': { label: getMessage('chipTag_next_week_sunday_short_with_day'), icon: 'event' },

    '{{time}}': { label: getMessage('chipTag_time'), icon: 'schedule' },
    '{{time_adj}}': { label: getMessage('chipTag_time_adj'), icon: 'schedule' },
    '{{time_prev_adj}}': { label: getMessage('chipTag_time_prev_adj'), icon: 'schedule' },
    '{{time_next_adj}}': { label: getMessage('chipTag_time_next_adj'), icon: 'schedule' },
    '{{in_one_hour}}': { label: getMessage('chipTag_in_one_hour'), icon: 'schedule' },
    '{{in_one_hour_adj}}': { label: getMessage('chipTag_in_one_hour_adj'), icon: 'schedule' },
    '{{in_one_hour_prev_adj}}': { label: getMessage('chipTag_in_one_hour_prev_adj'), icon: 'schedule' },
    '{{in_one_hour_next_adj}}': { label: getMessage('chipTag_in_one_hour_next_adj'), icon: 'schedule' },

    '{{def_1}}': { label: getMessage('chipTag_def_1'), icon: 'edit_note' },
    '{{def_2}}': { label: getMessage('chipTag_def_2'), icon: 'edit_note' },
    '{{def_3}}': { label: getMessage('chipTag_def_3'), icon: 'edit_note' }
  };
}

let appState = {
  settings: { workdays: [1, 2, 3, 4, 5], syncEnabled: false },
  categories: [],
  selectedCategoryId: null
};

let lastFocusedEditor = null;
let isComposing = false;
let pendingRemoteSync = false;
let isLocalSaving = false;

if (typeof document !== 'undefined') {
  document.addEventListener('compositionstart', () => {
    isComposing = true;
  }, true);

  document.addEventListener('compositionend', () => {
    isComposing = false;
    handleDeferredUpdatesIfIdle();
  }, true);

  document.addEventListener('focusout', () => {
    setTimeout(() => {
      handleDeferredUpdatesIfIdle();
    }, 50);
  }, true);
}

function isEditing() {
  if (isComposing) return true;
  const active = document.activeElement;
  if (!active) return false;
  const tagName = active.tagName;
  if (tagName === 'INPUT' || tagName === 'TEXTAREA' || active.isContentEditable || active.classList?.contains('tpl-content-editor')) {
    return true;
  }
  return false;
}

function handleDeferredUpdatesIfIdle() {
  if (pendingRemoteSync && !isEditing()) {
    pendingRemoteSync = false;
    renderWorkdays();
    renderSyncControls();
    renderCategoryList();
    renderCategoryEditor();
  }
}

// Helper: Create inline variable chip element
function createChipNode(tag) {
  const trimmedTag = typeof tag === 'string' ? tag.trim() : '';
  // Security: Validate Mustache tag syntax to prevent DOM injection or malformed chip insertion
  if (!/^\{\{[a-zA-Z0-9_]{1,100}\}\}$/.test(trimmedTag)) {
    return document.createTextNode('');
  }

  const safeTag = trimmedTag;
  const varMap = getVariableMap();
  const meta = varMap[safeTag] || { label: safeTag.replace(/[\{\}]/g, ''), icon: 'code' };
  const span = document.createElement('span');
  span.className = 'tpl-chip';
  span.contentEditable = 'false';
  span.dataset.tag = safeTag;

  span.innerHTML = `
    <span class="material-symbols-outlined tpl-chip-icon">${meta.icon}</span>
    <span class="tpl-chip-label">${escapeHtml(meta.label)}</span>
    <button type="button" class="tpl-chip-remove" title="×" aria-label="${escapeHtml(getMessage('deleteChipAriaLabel', meta.label))}">×</button>
  `;

  return span;
}

// Helper: Convert raw template content text (containing {{variable}}) into DOM nodes with inline chips
export function populateEditorFromText(container, text) {
  container.innerHTML = '';
  if (typeof text !== 'string' || !text) return;

  // Split trailing newlines so they can be rendered as <br> elements,
  // preventing Blink/WebKit contenteditable from collapsing trailing empty lines.
  let mainText = text;
  let trailingNewlineCount = 0;
  const matchTrailing = text.match(/(\r?\n)+$/);
  if (matchTrailing) {
    const trailingStr = matchTrailing[0];
    trailingNewlineCount = (trailingStr.match(/\n/g) || []).length;
    mainText = text.slice(0, text.length - trailingStr.length);
  }

  if (mainText) {
    const regex = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(mainText)) !== null) {
      if (match.index > lastIndex) {
        const textNode = document.createTextNode(mainText.substring(lastIndex, match.index));
        container.appendChild(textNode);
      }
      const fullTag = `{{${match[1]}}}`;
      const chipNode = createChipNode(fullTag);
      container.appendChild(chipNode);
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < mainText.length) {
      const textNode = document.createTextNode(mainText.substring(lastIndex));
      container.appendChild(textNode);
    }
  }

  for (let i = 0; i < trailingNewlineCount; i++) {
    container.appendChild(document.createElement('br'));
  }
}

// Helper: Convert contenteditable element's DOM back to raw template text string (with {{variable}})
export function getEditorContentString(container) {
  let result = '';

  function checkIsBlockEmpty(n) {
    if (!n || n.nodeType !== 1 /* Node.ELEMENT_NODE */) return false;
    const tag = n.tagName ? n.tagName.toUpperCase() : '';
    if (tag !== 'DIV' && tag !== 'P') return false;
    const children = Array.from(n.childNodes);
    return children.length === 0 || (children.length === 1 && children[0].tagName === 'BR');
  }

  function hasNonEmptyFollowingSibling(node) {
    let curr = node.nextSibling;
    while (curr) {
      if (!checkIsBlockEmpty(curr)) {
        return true;
      }
      curr = curr.nextSibling;
    }
    return false;
  }

  function processNode(node) {
    if (node.nodeType === 3 /* Node.TEXT_NODE */) {
      result += node.nodeValue;
    } else if (node.nodeType === 1 /* Node.ELEMENT_NODE */) {
      if (node.classList && node.classList.contains('tpl-chip')) {
        result += node.dataset.tag || '';
      } else if (node.tagName === 'BR') {
        result += '\n';
      } else if (node.tagName === 'DIV' || node.tagName === 'P') {
        let addedPrefixNewline = false;
        if (result.length > 0 && !result.endsWith('\n')) {
          result += '\n';
          addedPrefixNewline = true;
        }
        const children = Array.from(node.childNodes);
        const isBlockEmpty = checkIsBlockEmpty(node);
        if (isBlockEmpty) {
          if (!addedPrefixNewline || hasNonEmptyFollowingSibling(node)) {
            result += '\n';
          }
        } else {
          for (const child of children) {
            processNode(child);
          }
        }
      } else {
        for (const child of node.childNodes) {
          processNode(child);
        }
      }
    }
  }

  for (const child of container.childNodes) {
    processNode(child);
  }

  return result;
}

let saveDebounceTimer = null;

const CLIPBOARD_PERMISSIONS = ['clipboardWrite', 'clipboardRead'];

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2500);
}

let confirmDialogQueue = Promise.resolve();

/**
 * ブラウザ標準の confirm() / alert() の代わりに、自前のモーダルダイアログを表示する。
 * 確認型では確定で true、キャンセル・背景クリック・Escapeで false を返す。
 * 通知型（showCancel=false）では閉じるボタンだけを表示する。
 * 同時に複数呼ばれた場合は順番に表示する。
 *
 * @param {string} message 表示するメッセージ。
 * @param {{showCancel?: boolean}} [options] キャンセルボタンを表示するか。
 * @returns {Promise<boolean>} 確定されたかどうか。
 */
function showConfirmDialog(message, { showCancel = true } = {}) {
  const run = () => new Promise((resolve) => {
    const scrim = document.getElementById('confirm-dialog-scrim');
    const messageEl = document.getElementById('confirm-dialog-message');
    const cancelBtn = document.getElementById('confirm-dialog-cancel-btn');
    const okBtn = document.getElementById('confirm-dialog-ok-btn');
    if (!scrim || !messageEl || !cancelBtn || !okBtn) {
      resolve(false);
      return;
    }
    const trigger = document.activeElement;
    messageEl.textContent = message;
    cancelBtn.textContent = getMessage('cancel');
    cancelBtn.style.display = showCancel ? '' : 'none';
    okBtn.textContent = getMessage(showCancel ? 'confirm' : 'closeBtn');
    scrim.style.display = 'flex';

    const buttons = showCancel ? [cancelBtn, okBtn] : [okBtn];
    const finish = (result) => {
      scrim.style.display = 'none';
      cancelBtn.onclick = null;
      okBtn.onclick = null;
      scrim.onclick = null;
      scrim.onkeydown = null;
      if (trigger && typeof trigger.focus === 'function' && trigger.isConnected) {
        trigger.focus();
      }
      resolve(result);
    };
    cancelBtn.onclick = () => finish(false);
    okBtn.onclick = () => finish(true);
    scrim.onclick = (e) => {
      if (e.target === scrim) finish(false);
    };
    scrim.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finish(false);
      } else if (e.key === 'Tab') {
        const index = buttons.indexOf(document.activeElement);
        const next = e.shiftKey
          ? buttons[(index - 1 + buttons.length) % buttons.length]
          : buttons[(index + 1) % buttons.length];
        e.preventDefault();
        next.focus();
      }
    };
    // 破壊的な操作の誤確定を防ぐため、確認型ではキャンセル側に初期フォーカスする。
    (showCancel ? cancelBtn : okBtn).focus();
  });
  const result = confirmDialogQueue.then(run, run);
  confirmDialogQueue = result.then(() => {}, () => {});
  return result;
}

/**
 * ブラウザ標準の alert() の代わりに、閉じるボタンだけの自前ダイアログを表示する。
 *
 * @param {string} message 表示するメッセージ。
 * @returns {Promise<boolean>} 閉じられたら解決する。
 */
function showAlertDialog(message) {
  return showConfirmDialog(message, { showCancel: false });
}

/** 同期方法を選択するモーダルを初期状態で開く。 */
function openSyncModal() {
  const syncModalScrim = document.getElementById('sync-modal-scrim');
  const confirmBtn = document.getElementById('confirm-sync-btn');

  document.querySelectorAll('input[name="sync-settings-option"]').forEach(r => r.checked = false);
  document.querySelectorAll('input[name="sync-categories-option"]').forEach(r => r.checked = false);

  if (confirmBtn) confirmBtn.classList.add('disabled');
  if (syncModalScrim) syncModalScrim.style.display = 'flex';
}

/** 同期方法を選択するモーダルを閉じる。 */
function closeSyncModal() {
  const syncModalScrim = document.getElementById('sync-modal-scrim');
  if (syncModalScrim) syncModalScrim.style.display = 'none';
}

/** Soloシリーズダイアログを開く。 */
function openSoloModal() {
  const soloModalScrim = document.getElementById('solo-modal-scrim');
  if (soloModalScrim) {
    soloModalScrim.style.display = 'flex';
    const closeSoloModalBtn = document.getElementById('close-solo-modal-btn');
    if (closeSoloModalBtn) closeSoloModalBtn.focus();
  }
}

/** Soloシリーズダイアログを閉じる。 */
function closeSoloModal() {
  const soloModalScrim = document.getElementById('solo-modal-scrim');
  if (soloModalScrim) soloModalScrim.style.display = 'none';
}

/** 同期方法が両方選択されている場合のみ確定ボタンを有効にする。 */
function checkSyncFormValidation() {
  const settingsOpt = document.querySelector('input[name="sync-settings-option"]:checked');
  const categoriesOpt = document.querySelector('input[name="sync-categories-option"]:checked');
  const confirmBtn = document.getElementById('confirm-sync-btn');

  if (confirmBtn) {
    if (settingsOpt && categoriesOpt) {
      confirmBtn.classList.remove('disabled');
    } else {
      confirmBtn.classList.add('disabled');
    }
  }
}

/**
 * 同期データを反映してからローカルストレージを読み込む。
 *
 * @param {Function} [callback] 読み込み完了後に呼び出すコールバック。
 */
function loadStorage(callback) {
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && typeof chrome.storage.local.get === 'function') {
    syncFromCloudIfNeeded().then(() => {
      chrome.storage.local.get(['categories', 'settings'], (result) => {
        appState.settings = { ...DEFAULT_SETTINGS, ...(result.settings || DEFAULT_DATA.settings) };
        appState.categories = Array.isArray(result.categories)
          ? result.categories
          : JSON.parse(JSON.stringify(DEFAULT_DATA.categories));
        if (!appState.selectedCategoryId && appState.categories.length > 0) {
          appState.selectedCategoryId = appState.categories[0].id;
        }
        if (callback) callback();
      });
    });
  } else {
    // Fallback for standalone/local testing
    appState.settings = { ...DEFAULT_SETTINGS, ...JSON.parse(JSON.stringify(DEFAULT_DATA.settings)) };
    appState.categories = JSON.parse(JSON.stringify(DEFAULT_DATA.categories));
    appState.selectedCategoryId = appState.categories[0].id;
    if (callback) callback();
  }
}

function saveCategories(categories) {
  if (appState.settings.syncEnabled) {
    return saveCategoriesToSync(categories).catch(e => {
      console.warn('Failed to sync categories to chrome.storage.sync:', e);
      throw e;
    });
  }
  return Promise.resolve();
}

/**
 * 同期が有効な場合に端末固有値を除いた設定を同期ストレージへ保存する。
 *
 * @param {Object} settings 保存対象の設定。
 */
function saveSettings(settings) {
  if (appState.settings.syncEnabled && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    const { syncEnabled, ...syncableSettings } = appState.settings;
    return chrome.storage.sync.set({ settings: syncableSettings }).catch(e => {
      console.warn('Failed to sync settings to chrome.storage.sync:', e);
      throw e;
    });
  }
  return Promise.resolve();
}

/**
 * 現在の設定とカテゴリをローカルおよび同期ストレージへ保存する。
 *
 * @param {boolean} [showNotification=true] 保存完了通知を表示するかどうか。
 */
function saveStorage(showNotification = true) {
  isLocalSaving = true;
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && typeof chrome.storage.local.set === 'function') {
    const savePromise = runInLocalSyncMutex(async () => {
      const isSyncEnabled = Boolean(appState.settings.syncEnabled);
      const localData = {
        settings: appState.settings,
        categories: appState.categories
      };

      if (isSyncEnabled) {
        localData.local_sync_pending = true;
      }

      await new Promise((resolve, reject) => {
        chrome.storage.local.set(localData, () => {
          const lastError = chrome.runtime && chrome.runtime.lastError;
          if (lastError) {
            console.warn('Failed to save to chrome.storage.local:', lastError);
            reject(lastError);
            return;
          }
          resolve();
        });
      });

      if (isSyncEnabled) {
        try {
          await Promise.all([
            saveSettings(appState.settings),
            saveCategories(appState.categories)
          ]);
          await chrome.storage.local.set({ local_sync_pending: false });
        } catch (e) {
          console.warn('Cloud transmission failed, local_sync_pending flag preserved for recovery:', e);
        }
      }

      if (showNotification) showToast(getMessage('toastSaved'));
    });

    savePromise.then(
      () => setTimeout(() => { isLocalSaving = false; }, 100),
      () => setTimeout(() => { isLocalSaving = false; }, 100)
    );
    return savePromise;
  } else {
    if (showNotification) showToast(getMessage('toastSaved'));
    setTimeout(() => { isLocalSaving = false; }, 100);
  }
}

function debouncedSaveStorage(delay = 300) {
  if (saveDebounceTimer) {
    clearTimeout(saveDebounceTimer);
  }
  saveDebounceTimer = setTimeout(() => {
    saveStorage(false);
  }, delay);
}

function hasPermissionsMethod(method) {
  return typeof chrome !== 'undefined'
    && chrome.permissions
    && typeof chrome.permissions[method] === 'function';
}

/** 現在の設定に合わせて同期スイッチと同期中表示を更新する。 */
function renderSyncControls() {
  const syncEnabledSwitch = document.getElementById('sync-enabled-switch');
  const syncIndicator = document.getElementById('sync-indicator');

  if (syncEnabledSwitch) {
    syncEnabledSwitch.checked = Boolean(appState.settings.syncEnabled);
  }
  if (syncIndicator) {
    syncIndicator.classList.toggle('hidden', !appState.settings.syncEnabled);
  }
}

function updateSelectedUsePasteCheckbox() {
  const checkbox = document.getElementById('current-cat-use-paste');
  const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
  if (checkbox && currentCat) {
    checkbox.checked = Boolean(currentCat.use_paste);
  }
}

let clipboardPermissionSyncGeneration = 0;

/**
 * 全カテゴリのペースト入力の使用状況に合わせてオプショナル権限（クリップボード権限）を同期する。
 */
function syncClipboardPermissions() {
  const generation = ++clipboardPermissionSyncGeneration;
  if (!hasPermissionsMethod('contains')) return;

  const needsPermissions = appState.categories.some(c => Boolean(c.use_paste));

  if (!needsPermissions && hasPermissionsMethod('remove')) {
    chrome.permissions.contains({ permissions: CLIPBOARD_PERMISSIONS }, (hasPerms) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      if (generation !== clipboardPermissionSyncGeneration) return;
      if (hasPerms) {
        chrome.permissions.remove({ permissions: CLIPBOARD_PERMISSIONS }, () => {
          if (chrome.runtime && chrome.runtime.lastError) {
            // Ignore error on optional permission removal
          }
        });
      }
    });
  } else if (needsPermissions && hasPermissionsMethod('contains')) {
    chrome.permissions.contains({ permissions: CLIPBOARD_PERMISSIONS }, (hasPerms) => {
      if (chrome.runtime && chrome.runtime.lastError) return;
      if (generation !== clipboardPermissionSyncGeneration) return;
      if (!hasPerms) {
        let changed = false;
        appState.categories.forEach(c => {
          if (c.use_paste) {
            c.use_paste = false;
            changed = true;
          }
        });
        if (changed) {
          updateSelectedUsePasteCheckbox();
          saveStorage(false);
        }
      }
    });
  }
}

function invalidateClipboardPermissionSync() {
  clipboardPermissionSyncGeneration++;
}

// Helper: Update scroll shadows on templates scroll area boundaries
function updateTemplateScrollShadows() {
  const scrollArea = document.querySelector('.templates-scroll-area');
  const scrollWrapper = document.querySelector('.templates-scroll-wrapper');
  if (!scrollArea || !scrollWrapper) return;

  const isScrollable = scrollArea.scrollHeight > scrollArea.clientHeight + 1;
  const canScrollUp = scrollArea.scrollTop > 2;
  const canScrollDown = scrollArea.scrollTop + scrollArea.clientHeight < scrollArea.scrollHeight - 2;

  scrollWrapper.classList.toggle('has-top-shadow', isScrollable && canScrollUp);
  scrollWrapper.classList.toggle('has-bottom-shadow', isScrollable && canScrollDown);
}

// Helper to update all previews without re-rendering template cards
function updateAllPreviews() {
  const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
  if (!currentCat || !currentCat.templates) return;

  const cards = document.querySelectorAll('#templates-container .template-card');
  cards.forEach(card => {
    const tplId = card.dataset.id;
    const tpl = currentCat.templates.find(t => t.id === tplId);
    if (!tpl) return;
    const previewEl = card.querySelector('.preview-content');
    if (previewEl) {
      previewEl.textContent = resolveVariables(tpl.content || '', {
        workdays: appState.settings.workdays,
        time_adj_interval: currentCat.time_adj_interval || 0,
        def_1: currentCat.def_1 || '',
        def_2: currentCat.def_2 || '',
        def_3: currentCat.def_3 || ''
      });
    }
  });
}

/** 静的な設定画面の文言とツールチップを現在の言語にローカライズする。 */
function localizeStaticUI() {
  document.title = getMessage('optionsTitle');

  const elemSubtitle = document.getElementById('i18n-header-subtitle');
  if (elemSubtitle) elemSubtitle.textContent = getMessage('headerSubtitle');

  const elemWorkdays = document.getElementById('i18n-workdays-label');
  if (elemWorkdays) elemWorkdays.textContent = getMessage('workdaysLabel');

  const elemDeviceSyncLabel = document.getElementById('i18n-device-sync-label');
  if (elemDeviceSyncLabel) elemDeviceSyncLabel.textContent = getMessage('deviceSyncLabel');

  const containerDeviceSync = document.getElementById('container-device-sync');
  if (containerDeviceSync) containerDeviceSync.title = getMessage('deviceSyncTooltip');

  const syncIndicator = document.getElementById('sync-indicator');
  if (syncIndicator) syncIndicator.title = getMessage('syncActiveTooltip');

  const elemSyncModalTitle = document.getElementById('i18n-sync-modal-title');
  if (elemSyncModalTitle) elemSyncModalTitle.textContent = getMessage('syncModalTitle');

  const elemSyncModalNote = document.getElementById('i18n-sync-modal-note');
  if (elemSyncModalNote) elemSyncModalNote.textContent = getMessage('syncModalNote');

  const elemSyncModalSettingsTitle = document.getElementById('i18n-sync-modal-settings-title');
  if (elemSyncModalSettingsTitle) elemSyncModalSettingsTitle.textContent = getMessage('syncModalSettingsTitle');

  const elemSyncOptSettingsFromSync = document.getElementById('i18n-sync-option-settings-from-sync');
  if (elemSyncOptSettingsFromSync) elemSyncOptSettingsFromSync.textContent = getMessage('syncOptionSettingsFromSync');

  const elemSyncOptSettingsToSync = document.getElementById('i18n-sync-option-settings-to-sync');
  if (elemSyncOptSettingsToSync) elemSyncOptSettingsToSync.textContent = getMessage('syncOptionSettingsToSync');

  const elemSyncModalCategoriesTitle = document.getElementById('i18n-sync-modal-categories-title');
  if (elemSyncModalCategoriesTitle) elemSyncModalCategoriesTitle.textContent = getMessage('syncModalCategoriesTitle');

  const elemSyncOptCategoriesFromSync = document.getElementById('i18n-sync-option-categories-from-sync');
  if (elemSyncOptCategoriesFromSync) elemSyncOptCategoriesFromSync.textContent = getMessage('syncOptionCategoriesFromSync');

  const elemSyncOptCategoriesToSync = document.getElementById('i18n-sync-option-categories-to-sync');
  if (elemSyncOptCategoriesToSync) elemSyncOptCategoriesToSync.textContent = getMessage('syncOptionCategoriesToSync');

  const btnSoloSeries = document.getElementById('btn-solo-series');
  if (btnSoloSeries) {
    btnSoloSeries.title = getMessage('soloBtnTitle');
    btnSoloSeries.setAttribute('aria-label', getMessage('soloBtnTitle'));
  }

  const elemSoloModalTitle = document.getElementById('i18n-solo-modal-title');
  if (elemSoloModalTitle) elemSoloModalTitle.textContent = getMessage('soloModalTitle');

  const elemSoloCatProductivity = document.getElementById('i18n-solo-cat-productivity');
  if (elemSoloCatProductivity) elemSoloCatProductivity.textContent = getMessage('soloCategoryProductivity');

  const elemSoloCatCollaboration = document.getElementById('i18n-solo-cat-collaboration');
  if (elemSoloCatCollaboration) elemSoloCatCollaboration.textContent = getMessage('soloCategoryCollaboration');

  const elemSoloCatDeveloper = document.getElementById('i18n-solo-cat-developer');
  if (elemSoloCatDeveloper) elemSoloCatDeveloper.textContent = getMessage('soloCategoryDeveloper');

  const elemSoloCatEditor = document.getElementById('i18n-solo-cat-editor');
  if (elemSoloCatEditor) elemSoloCatEditor.textContent = getMessage('soloCategoryEditor');

  const btnCloseSoloModal = document.getElementById('close-solo-modal-btn');
  if (btnCloseSoloModal) {
    btnCloseSoloModal.title = getMessage('closeBtn');
    btnCloseSoloModal.setAttribute('aria-label', getMessage('closeBtn'));
  }

  const btnCancelSync = document.getElementById('cancel-sync-btn');
  if (btnCancelSync) btnCancelSync.textContent = getMessage('cancel');

  const btnConfirmSync = document.getElementById('confirm-sync-btn');
  if (btnConfirmSync) btnConfirmSync.textContent = getMessage('confirm');

  const daysMap = {
    'pill-sun': { text: 'sun', full: 'sunFull' },
    'pill-mon': { text: 'mon', full: 'monFull' },
    'pill-tue': { text: 'tue', full: 'tueFull' },
    'pill-wed': { text: 'wed', full: 'wedFull' },
    'pill-thu': { text: 'thu', full: 'thuFull' },
    'pill-fri': { text: 'fri', full: 'friFull' },
    'pill-sat': { text: 'sat', full: 'satFull' }
  };
  Object.keys(daysMap).forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.textContent = getMessage(daysMap[id].text);
      btn.title = getMessage(daysMap[id].full);
    }
  });

  const btnExport = document.getElementById('btn-export');
  if (btnExport) {
    btnExport.title = getMessage('exportBtn');
    btnExport.setAttribute('aria-label', getMessage('exportBtn'));
  }

  const btnImport = document.getElementById('btn-import');
  if (btnImport) {
    btnImport.title = getMessage('importBtn');
    btnImport.setAttribute('aria-label', getMessage('importBtn'));
  }

  const btnReset = document.getElementById('btn-reset');
  if (btnReset) {
    btnReset.title = getMessage('resetBtn');
    btnReset.setAttribute('aria-label', getMessage('resetBtn'));
  }

  const elemCatHeader = document.getElementById('i18n-categories-header');
  if (elemCatHeader) elemCatHeader.textContent = getMessage('categoriesHeader');

  const btnAddCat = document.getElementById('btn-add-category');
  if (btnAddCat) btnAddCat.title = getMessage('addCategoryBtn');

  const elemCatNameLabel = document.getElementById('i18n-cat-name-label');
  if (elemCatNameLabel) elemCatNameLabel.textContent = getMessage('categoryNameLabel');

  const inputCatTitle = document.getElementById('current-cat-title');
  if (inputCatTitle) inputCatTitle.placeholder = getMessage('categoryNamePlaceholder');

  const elemTimeAdjLabel = document.getElementById('i18n-time-adj-label');
  if (elemTimeAdjLabel) elemTimeAdjLabel.textContent = getMessage('timeAdjIntervalLabel');

  const elemPasteInputLabel = document.getElementById('i18n-paste-input-label');
  if (elemPasteInputLabel) elemPasteInputLabel.textContent = getMessage('pasteInputLabel');

  const pasteInputContainer = document.getElementById('container-paste-input');
  if (pasteInputContainer) pasteInputContainer.title = getMessage('pasteInputTooltip');

  const opt0 = document.getElementById('opt-adj-0');
  if (opt0) opt0.textContent = getMessage('adjNone');

  [5, 10, 15, 30].forEach(m => {
    const opt = document.getElementById(`opt-adj-${m}`);
    if (opt) opt.textContent = getMessage('adjMin', String(m));
  });

  const btnDelCat = document.getElementById('btn-delete-category');
  if (btnDelCat) {
    btnDelCat.title = getMessage('deleteCategoryBtn');
    btnDelCat.setAttribute('aria-label', getMessage('deleteCategoryBtn'));
  }

  const elemChipsHeader = document.getElementById('i18n-chips-header');
  if (elemChipsHeader) elemChipsHeader.textContent = getMessage('chipsToggleTitle');

  const elemDefsTitle = document.getElementById('i18n-definitions-title');
  if (elemDefsTitle) elemDefsTitle.textContent = getMessage('definitionsToggleTitle');

  const btnToggleDefs = document.getElementById('btn-toggle-definitions');
  if (btnToggleDefs) btnToggleDefs.title = getMessage('definitionsToggleTitle');

  const elemDefsStatus = document.getElementById('i18n-definitions-toggle-status');
  if (elemDefsStatus) elemDefsStatus.textContent = getMessage('clickToOpen');

  [1, 2, 3].forEach(n => {
    const lbl = document.getElementById(`i18n-def${n}-label`);
    if (lbl) lbl.textContent = getMessage(`def${n}Label`);
    const input = document.getElementById(`current-cat-def-${n}`);
    if (input) input.placeholder = getMessage('defPlaceholder');
  });

  const btnAddTpl = document.getElementById('btn-add-template');
  if (btnAddTpl) {
    btnAddTpl.title = getMessage('addTemplateBtn');
    btnAddTpl.setAttribute('aria-label', getMessage('addTemplateBtn'));
  }

  // Localize chips text
  const varMap = getVariableMap();
  document.querySelectorAll('.chips-container .chip').forEach(chip => {
    const tag = chip.dataset.tag;
    if (tag && varMap[tag]) {
      const iconEl = chip.querySelector('.chip-icon');
      chip.innerHTML = '';
      if (iconEl) chip.appendChild(iconEl);
      chip.appendChild(document.createTextNode(varMap[tag].label));
    }
  });
}

// Render Functions
function renderWorkdays() {
  const pills = document.querySelectorAll('.workday-pill');
  const activeDays = appState.settings.workdays || [1, 2, 3, 4, 5];
  pills.forEach(pill => {
    const val = parseInt(pill.dataset.value, 10);
    const isActive = activeDays.includes(val);
    if (isActive) {
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
    } else {
      pill.classList.remove('active');
      pill.setAttribute('aria-pressed', 'false');
    }
  });
}

function renderCategoryList() {
  const container = document.getElementById('category-list');
  container.innerHTML = '';

  if (!Array.isArray(appState.categories)) {
    appState.categories = [];
  }

  appState.categories.forEach((cat, index) => {
    const item = document.createElement('div');
    item.className = `category-item ${cat.id === appState.selectedCategoryId ? 'active' : ''}`;
    item.dataset.id = cat.id;
    item.dataset.index = index;
    item.draggable = true;

    item.innerHTML = `
      <div class="category-item-content">
        <span class="material-symbols-outlined drag-handle">drag_indicator</span>
        <span class="category-title">${escapeHtml(cat.title || getMessage('untitledCategory'))}</span>
      </div>
    `;

    item.addEventListener('click', () => {
      appState.selectedCategoryId = cat.id;
      renderCategoryList();
      renderCategoryEditor();
    });

    // Category Drag & Drop Reordering
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'category', index }));
      item.classList.add('dragging');
    });

    item.addEventListener('dragend', () => {
      item.classList.remove('dragging');
    });

    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      item.classList.add('drag-over');
    });

    item.addEventListener('dragleave', () => {
      item.classList.remove('drag-over');
    });

    item.addEventListener('drop', (e) => {
      e.preventDefault();
      item.classList.remove('drag-over');
      try {
        const data = JSON.parse(e.dataTransfer.getData('text/plain'));
        if (
          data.type === 'category' &&
          Number.isInteger(data.index) &&
          data.index >= 0 &&
          data.index < appState.categories.length &&
          data.index !== index
        ) {
          const movedCat = appState.categories.splice(data.index, 1)[0];
          appState.categories.splice(index, 0, movedCat);
          saveStorage(false);
          renderCategoryList();
        }
      } catch (err) {
        // Not a category drag
      }
    });

    container.appendChild(item);
  });
}

function renderCategoryEditor() {
  const editorArea = document.getElementById('category-editor');
  if (!Array.isArray(appState.categories)) {
    appState.categories = [];
  }

  const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);

  if (!currentCat) {
    editorArea.style.display = 'none';
    return;
  }

  editorArea.style.display = 'flex';

  // Category Title
  const titleInput = document.getElementById('current-cat-title');
  titleInput.value = currentCat.title || '';

  // Category Time Adjustment Interval
  const timeAdjSelect = document.getElementById('current-cat-time-adj');
  if (timeAdjSelect) {
    timeAdjSelect.value = String(currentCat.time_adj_interval || 0);
  }

  // Category Paste Input Toggle
  const usePasteCheckbox = document.getElementById('current-cat-use-paste');
  if (usePasteCheckbox) {
    usePasteCheckbox.checked = Boolean(currentCat.use_paste);
  }

  // Category Definitions
  [1, 2, 3].forEach(n => {
    const input = document.getElementById(`current-cat-def-${n}`);
    if (input) {
      input.value = currentCat[`def_${n}`] || '';
    }
  });

  // Render Templates
  const templatesContainer = document.getElementById('templates-container');
  templatesContainer.innerHTML = '';

  if (!currentCat.templates || currentCat.templates.length === 0) {
    templatesContainer.innerHTML = `<p class="setting-desc">${escapeHtml(getMessage('noTemplatesDesc'))}</p>`;
    requestAnimationFrame(updateTemplateScrollShadows);
    return;
  }

  currentCat.templates.forEach((tpl, tplIndex) => {
    const card = document.createElement('div');
    card.className = 'template-card';
    card.dataset.id = tpl.id;
    card.dataset.index = tplIndex;

    const previewResolved = resolveVariables(tpl.content || '', {
      workdays: appState.settings.workdays,
      time_adj_interval: currentCat.time_adj_interval || 0,
      def_1: currentCat.def_1 || '',
      def_2: currentCat.def_2 || '',
      def_3: currentCat.def_3 || ''
    });

    card.innerHTML = `
      <div class="template-card-header">
        <span class="material-symbols-outlined tpl-drag-handle" draggable="true" title="${escapeHtml(getMessage('dragToReorder'))}">drag_indicator</span>
        <div class="input-field template-title-input">
          <input type="text" class="tpl-title-val" value="${escapeHtml(tpl.title || '')}" placeholder="${escapeHtml(getMessage('templateTitlePlaceholder'))}">
        </div>
        <button class="btn btn-outlined text-danger icon-btn btn-delete-tpl" title="${escapeHtml(getMessage('deleteTemplateBtn'))}" aria-label="${escapeHtml(getMessage('deleteTemplateBtn'))}">
          <span class="material-symbols-outlined">delete</span>
        </button>
      </div>
      <div class="input-field template-content-field">
        <label>${escapeHtml(getMessage('templateContentLabel'))}</label>
        <div class="tpl-content-editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${escapeHtml(getMessage('templateContentLabel'))}" aria-placeholder="${escapeHtml(getMessage('templateContentPlaceholder'))}"></div>
      </div>
      <div class="template-preview-field">
        <button type="button" class="preview-toggle-btn" aria-expanded="false" title="${escapeHtml(getMessage('previewToggleTitle'))}">
          <span class="material-symbols-outlined toggle-icon">chevron_right</span>
          <span class="preview-field-label">${escapeHtml(getMessage('previewLabel'))}</span>
          <span class="toggle-status">${escapeHtml(getMessage('clickToOpen'))}</span>
        </button>
        <div class="preview-box hidden">
          <div class="preview-content">${escapeHtml(previewResolved)}</div>
        </div>
      </div>
    `;

    const previewToggleBtn = card.querySelector('.preview-toggle-btn');
    const previewBox = card.querySelector('.preview-box');
    const toggleIcon = card.querySelector('.toggle-icon');
    const toggleStatus = card.querySelector('.toggle-status');

    previewToggleBtn.addEventListener('click', () => {
      const isHidden = previewBox.classList.contains('hidden');
      if (isHidden) {
        previewBox.classList.remove('hidden');
        previewToggleBtn.setAttribute('aria-expanded', 'true');
        toggleIcon.textContent = 'expand_more';
        toggleStatus.textContent = getMessage('clickToClose');
      } else {
        previewBox.classList.add('hidden');
        previewToggleBtn.setAttribute('aria-expanded', 'false');
        toggleIcon.textContent = 'chevron_right';
        toggleStatus.textContent = getMessage('clickToOpen');
      }
    });

    const handleEl = card.querySelector('.tpl-drag-handle');
    const titleEl = card.querySelector('.tpl-title-val');
    const contentEl = card.querySelector('.tpl-content-editor');
    const previewEl = card.querySelector('.preview-content');
    const deleteBtn = card.querySelector('.btn-delete-tpl');

    // Populate contenteditable editor with text and chips
    populateEditorFromText(contentEl, tpl.content || '');

    // Title edit with debounced save
    titleEl.addEventListener('input', (e) => {
      tpl.title = e.target.value;
      debouncedSaveStorage();
    });

    // Track focused content editor
    const trackFocus = () => {
      lastFocusedEditor = contentEl;
    };
    contentEl.addEventListener('focus', trackFocus);
    contentEl.addEventListener('click', trackFocus);
    contentEl.addEventListener('keyup', trackFocus);

    // Update model and preview from contenteditable editor
    const updateContent = () => {
      tpl.content = getEditorContentString(contentEl);
      previewEl.textContent = resolveVariables(tpl.content, {
        workdays: appState.settings.workdays,
        time_adj_interval: currentCat.time_adj_interval || 0,
        def_1: currentCat.def_1 || '',
        def_2: currentCat.def_2 || '',
        def_3: currentCat.def_3 || ''
      });
      debouncedSaveStorage();
    };

    contentEl.addEventListener('input', updateContent);

    // Handle click on chip 'x' remove button
    contentEl.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('.tpl-chip-remove');
      if (removeBtn) {
        const chip = removeBtn.closest('.tpl-chip');
        if (chip) {
          chip.remove();
          updateContent();
        }
      }
    });

    // Handle keydown for explicit Backspace/Delete removal of adjacent chips
    contentEl.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' || e.key === 'Delete') {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);

        if (range.collapsed) {
          const container = range.startContainer;
          const offset = range.startOffset;

          if (e.key === 'Backspace') {
            if (container.nodeType === 1 /* Node.ELEMENT_NODE */) {
              const prevChild = container.childNodes[offset - 1];
              if (prevChild && prevChild.nodeType === 1 && prevChild.classList.contains('tpl-chip')) {
                e.preventDefault();
                prevChild.remove();
                updateContent();
              }
            } else if (container.nodeType === 3 /* Node.TEXT_NODE */ && offset === 0) {
              let prevNode = container.previousSibling;
              if (prevNode && prevNode.nodeType === 1 && prevNode.classList.contains('tpl-chip')) {
                e.preventDefault();
                prevNode.remove();
                updateContent();
              }
            }
          } else if (e.key === 'Delete') {
            if (container.nodeType === 1 /* Node.ELEMENT_NODE */) {
              const nextChild = container.childNodes[offset];
              if (nextChild && nextChild.nodeType === 1 && nextChild.classList.contains('tpl-chip')) {
                e.preventDefault();
                nextChild.remove();
                updateContent();
              }
            } else if (container.nodeType === 3 /* Node.TEXT_NODE */ && offset === container.nodeValue.length) {
              let nextNode = container.nextSibling;
              if (nextNode && nextNode.nodeType === 1 && nextNode.classList.contains('tpl-chip')) {
                e.preventDefault();
                nextNode.remove();
                updateContent();
              }
            }
          }
        }
      }
    });

    // Handle paste event in contenteditable: convert plain text Mustache tags to chips automatically
    contentEl.addEventListener('paste', (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text/plain');
      if (!text) return;

      const sel = window.getSelection();
      if (!sel.rangeCount) return;
      sel.deleteFromDocument();
      const range = sel.getRangeAt(0);

      const tempDiv = document.createElement('div');
      populateEditorFromText(tempDiv, text);

      const frag = document.createDocumentFragment();
      let lastNode = null;
      while (tempDiv.firstChild) {
        lastNode = tempDiv.firstChild;
        frag.appendChild(lastNode);
      }

      range.insertNode(frag);
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      updateContent();
    });

    // Allow drop on contenteditable editor for variable chips
    contentEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      contentEl.classList.add('drag-over');
    });

    contentEl.addEventListener('dragleave', () => {
      contentEl.classList.remove('drag-over');
    });

    contentEl.addEventListener('drop', (e) => {
      e.preventDefault();
      contentEl.classList.remove('drag-over');
      try {
        const data = JSON.parse(e.dataTransfer.getData('text/plain'));
        if (data.type === 'chip' && typeof data.tag === 'string' && data.tag) {
          insertTagAtCursor(contentEl, data.tag);
          updateContent();
        }
      } catch (err) {
        // Not a chip drag
      }
    });

    // Delete Template
    deleteBtn.addEventListener('click', async () => {
      const prompt = getMessage('confirmDeleteTemplate', tpl.title || getMessage('untitledTemplate'));
      if (await showConfirmDialog(prompt)) {
        const index = currentCat.templates.indexOf(tpl);
        if (index === -1) return;
        currentCat.templates.splice(index, 1);
        saveStorage(true);
        renderCategoryEditor();
      }
    });

    // Template Drag & Drop Reordering (Initiated strictly from the handle)
    handleEl.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'template', index: tplIndex }));
      card.classList.add('dragging');
    });

    handleEl.addEventListener('dragend', () => {
      card.classList.remove('dragging');
    });

    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      card.classList.add('drag-over');
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      try {
        const data = JSON.parse(e.dataTransfer.getData('text/plain'));
        if (
          data.type === 'template' &&
          Number.isInteger(data.index) &&
          data.index >= 0 &&
          data.index < currentCat.templates.length &&
          data.index !== tplIndex
        ) {
          const movedTpl = currentCat.templates.splice(data.index, 1)[0];
          currentCat.templates.splice(tplIndex, 0, movedTpl);
          saveStorage(false);
          renderCategoryEditor();
        }
      } catch (err) {
        // Not a template drag
      }
    });

    templatesContainer.appendChild(card);
  });

  requestAnimationFrame(updateTemplateScrollShadows);
}

// Cursor Insertion Helper for contenteditable editor
function insertTagAtCursor(editor, tag) {
  if (!editor || typeof tag !== 'string' || !/^\{\{[a-zA-Z0-9_]{1,100}\}\}$/.test(tag.trim())) return;

  editor.focus();
  const chipNode = createChipNode(tag);
  if (!chipNode || chipNode.nodeType === 3 /* Node.TEXT_NODE */) return;
  const sel = window.getSelection();

  if (sel && sel.rangeCount > 0 && editor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(chipNode);
    range.setStartAfter(chipNode);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
  } else {
    editor.appendChild(chipNode);
    const range = document.createRange();
    range.setStartAfter(chipNode);
    range.collapse(true);
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  editor.dispatchEvent(new Event('input', { bubbles: true }));
}

// Utility
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
}

// Normalize and validate imported data with strict upper bounds to prevent DoS / storage overflow
export function validateAndNormalizeBackup(data) {
  if (!data || typeof data !== 'object') return null;

  const MAX_CATEGORIES = 100;
  const MAX_TEMPLATES = 100;
  const MAX_TITLE_LEN = 200;
  const MAX_CONTENT_LEN = 10000;

  // Security: Sanitize strings by stripping harmful ASCII control characters (preserving tab, LF, CR)
  const sanitizeStr = (str, maxLen) => {
    if (typeof str !== 'string') return '';
    return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').slice(0, maxLen);
  };

  const validData = {
    settings: { workdays: [1, 2, 3, 4, 5] },
    categories: []
  };

  // Validate workdays
  if (data.settings && Array.isArray(data.settings.workdays)) {
    const workdays = data.settings.workdays
      .map(d => Number(d))
      .filter(d => Number.isInteger(d) && d >= 1 && d <= 7);
    validData.settings.workdays = workdays.length > 0 ? Array.from(new Set(workdays)) : [1, 2, 3, 4, 5];
  } else if (typeof appState !== 'undefined' && appState.settings && Array.isArray(appState.settings.workdays)) {
    validData.settings.workdays = [...appState.settings.workdays];
  }

  // Validate categories with limits and unique ID enforcement
  if (Array.isArray(data.categories)) {
    const seenCatIds = new Set();
    const seenTplIds = new Set();

    validData.categories = data.categories.slice(0, MAX_CATEGORIES).map((cat, catIdx) => {
      let catId = typeof cat?.id === 'string' && cat.id ? sanitizeStr(cat.id, 100) : generateId('cat');
      if (!catId || seenCatIds.has(catId)) {
        catId = generateId('cat');
      }
      seenCatIds.add(catId);

      const catTitle = typeof cat?.title === 'string' ? sanitizeStr(cat.title, MAX_TITLE_LEN) : `Category ${catIdx + 1}`;
      const timeAdjInterval = [0, 5, 10, 15, 30].includes(Number(cat?.time_adj_interval)) ? Number(cat.time_adj_interval) : 0;
      const usePaste = typeof cat?.use_paste === 'boolean' ? cat.use_paste : cat?.use_paste === 'true';
      const def1 = typeof cat?.def_1 === 'string' ? sanitizeStr(cat.def_1, MAX_TITLE_LEN) : '';
      const def2 = typeof cat?.def_2 === 'string' ? sanitizeStr(cat.def_2, MAX_TITLE_LEN) : '';
      const def3 = typeof cat?.def_3 === 'string' ? sanitizeStr(cat.def_3, MAX_TITLE_LEN) : '';

      const templates = Array.isArray(cat?.templates) ? cat.templates.slice(0, MAX_TEMPLATES).map((tpl, tplIdx) => {
        let tplId = typeof tpl?.id === 'string' && tpl.id ? sanitizeStr(tpl.id, 100) : generateId('tpl');
        if (!tplId || seenTplIds.has(tplId)) {
          tplId = generateId('tpl');
        }
        seenTplIds.add(tplId);

        return {
          id: tplId,
          title: typeof tpl?.title === 'string' ? sanitizeStr(tpl.title, MAX_TITLE_LEN) : `Template ${tplIdx + 1}`,
          content: typeof tpl?.content === 'string' ? sanitizeStr(tpl.content, MAX_CONTENT_LEN) : ''
        };
      }) : [];

      return {
        id: catId,
        title: catTitle,
        time_adj_interval: timeAdjInterval,
        use_paste: usePaste,
        def_1: def1,
        def_2: def2,
        def_3: def3,
        templates
      };
    });
  } else if ('categories' in data) {
    return null;
  }

  return validData;
}

/** 設定画面の操作に必要なイベントハンドラーを登録する。 */
function setupEventHandlers() {
  // Solo Series Modal Event Handlers
  const btnSoloSeries = document.getElementById('btn-solo-series');
  if (btnSoloSeries) {
    btnSoloSeries.addEventListener('click', openSoloModal);
  }

  const closeSoloModalBtn = document.getElementById('close-solo-modal-btn');
  if (closeSoloModalBtn) {
    closeSoloModalBtn.addEventListener('click', closeSoloModal);
  }

  const soloModalScrim = document.getElementById('solo-modal-scrim');
  if (soloModalScrim) {
    soloModalScrim.addEventListener('click', (e) => {
      if (e.target === soloModalScrim) {
        closeSoloModal();
      }
    });
  }

  // Device Sync Switch Handler
  const syncEnabledSwitch = document.getElementById('sync-enabled-switch');
  if (syncEnabledSwitch) {
    syncEnabledSwitch.addEventListener('click', (e) => {
      if (!appState.settings.syncEnabled) {
        e.preventDefault();
        openSyncModal();
      } else {
        appState.settings.syncEnabled = false;
        saveStorage(true);
        renderSyncControls();
      }
    });
  }

  // Sync Modal Options Change
  document.querySelectorAll('input[name="sync-settings-option"], input[name="sync-categories-option"]').forEach(r => {
    r.addEventListener('change', checkSyncFormValidation);
  });

  // Cancel Sync Modal
  const cancelSyncBtn = document.getElementById('cancel-sync-btn');
  if (cancelSyncBtn) {
    cancelSyncBtn.addEventListener('click', closeSyncModal);
  }

  // Confirm Sync Modal
  const confirmSyncBtn = document.getElementById('confirm-sync-btn');
  if (confirmSyncBtn) {
    confirmSyncBtn.addEventListener('click', async () => {
      const settingsOpt = document.querySelector('input[name="sync-settings-option"]:checked')?.value;
      const categoriesOpt = document.querySelector('input[name="sync-categories-option"]:checked')?.value;

      if (!settingsOpt || !categoriesOpt) return;

      let newSettings = { ...appState.settings, syncEnabled: true };
      let newCategories = [...appState.categories];

      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
        try {
          const allSync = await chrome.storage.sync.get(null);

          // Handle Settings Sync
          if (settingsOpt === 'from_sync') {
            if (allSync.settings && typeof allSync.settings === 'object') {
              const normalized = validateAndNormalizeBackup({ settings: allSync.settings });
              const safeSettings = normalized ? normalized.settings : allSync.settings;
              const { syncEnabled, ...cloudSettings } = safeSettings;
              newSettings = {
                ...DEFAULT_SETTINGS,
                ...cloudSettings,
                syncEnabled: true
              };
            }
          } else {
            const { syncEnabled, ...syncableSettings } = newSettings;
            await chrome.storage.sync.set({ settings: syncableSettings });
          }

          // Handle Categories Sync
          if (categoriesOpt === 'from_sync') {
            const categoriesFromSync = restoreCategoriesFromSync(
              allSync,
              'Failed to parse chunked categories in modal confirm:'
            );

            if (categoriesFromSync) {
              const normalized = validateAndNormalizeBackup({ categories: categoriesFromSync });
              if (normalized && Array.isArray(normalized.categories)) {
                newCategories = normalized.categories;
              } else {
                newCategories = categoriesFromSync;
              }
            }
          } else {
            await saveCategoriesToSync(newCategories, true);
          }
        } catch (e) {
          console.warn('Sync conflict resolution error:', e);
          showToast('同期の設定処理に失敗しました');
          return; // Stop and keep modal open without modifying appState or saving
        }
      }

      // Update state only after all sync operations succeed
      appState.settings = newSettings;
      appState.categories = newCategories;
      if (!appState.categories.some(c => c.id === appState.selectedCategoryId) && appState.categories.length > 0) {
        appState.selectedCategoryId = appState.categories[0].id;
      }

      // Save to local storage
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local && typeof chrome.storage.local.set === 'function') {
        chrome.storage.local.set({
          settings: appState.settings,
          categories: appState.categories
        }, () => {
          showToast(getMessage('toastSaved'));
        });
      } else {
        showToast(getMessage('toastSaved'));
      }

      closeSyncModal();
      renderWorkdays();
      renderSyncControls();
      renderCategoryList();
      renderCategoryEditor();
    });
  }

  // Category Title Change
  document.getElementById('current-cat-title').addEventListener('input', (e) => {
    const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
    if (currentCat) {
      currentCat.title = e.target.value;
      debouncedSaveStorage();
      renderCategoryList();
    }
  });

  // Category Time Adjustment Interval Change
  document.getElementById('current-cat-time-adj').addEventListener('change', (e) => {
    const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
    if (currentCat) {
      currentCat.time_adj_interval = Number(e.target.value) || 0;
      saveStorage(true);
      updateAllPreviews();
    }
  });

  // Category Paste Input Change
  document.getElementById('current-cat-use-paste').addEventListener('change', (e) => {
    const checkbox = e.target;
    const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);

    if (!currentCat) return;

    const desiredUsePaste = checkbox.checked;
    const categoryId = currentCat.id;
    invalidateClipboardPermissionSync();

    if (desiredUsePaste) {
      if (hasPermissionsMethod('request')) {
        chrome.permissions.request({
          permissions: CLIPBOARD_PERMISSIONS
        }, (granted) => {
          const lastError = chrome.runtime && chrome.runtime.lastError;
          const category = appState.categories.find(c => c.id === categoryId);
          if (!category) return;
          invalidateClipboardPermissionSync();
          if (lastError || !granted) {
            category.use_paste = false;
            updateSelectedUsePasteCheckbox();
            showToast(getMessage('toastPermissionDenied'));
            saveStorage(false);
          } else {
            category.use_paste = true;
            updateSelectedUsePasteCheckbox();
            saveStorage(true);
          }
        });
      } else {
        currentCat.use_paste = true;
        saveStorage(true);
      }
    } else {
      currentCat.use_paste = false;
      saveStorage(true);
      syncClipboardPermissions();
    }
  });

  // Category Definitions Changes
  [1, 2, 3].forEach(n => {
    const input = document.getElementById(`current-cat-def-${n}`);
    if (input) {
      input.addEventListener('input', (e) => {
        const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
        if (currentCat) {
          currentCat[`def_${n}`] = e.target.value;
          debouncedSaveStorage();
          updateAllPreviews();
        }
      });
    }
  });

  // Add Category
  document.getElementById('btn-add-category').addEventListener('click', () => {
    if (!Array.isArray(appState.categories)) {
      appState.categories = [];
    }
    const newCat = {
      id: generateId('cat'),
      title: getMessage('newCategoryTitle'),
      time_adj_interval: 0,
      use_paste: false,
      def_1: '',
      def_2: '',
      def_3: '',
      templates: []
    };
    appState.categories.push(newCat);
    appState.selectedCategoryId = newCat.id;
    saveStorage(true);
    renderCategoryList();
    renderCategoryEditor();
  });

  // Delete Category
  document.getElementById('btn-delete-category').addEventListener('click', async () => {
    const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
    if (!currentCat) return;

    const prompt = getMessage('confirmDeleteCategory', currentCat.title || getMessage('untitledCategory'));
    if (await showConfirmDialog(prompt)) {
      if (!appState.categories.some(c => c.id === currentCat.id)) return;
      invalidateClipboardPermissionSync(currentCat.id);
      appState.categories = appState.categories.filter(c => c.id !== currentCat.id);
      if (appState.selectedCategoryId === currentCat.id) {
        appState.selectedCategoryId = appState.categories.length > 0 ? appState.categories[0].id : null;
      }
      saveStorage(true);
      syncClipboardPermissions();
      renderCategoryList();
      renderCategoryEditor();
    }
  });

  // Add Template
  document.getElementById('btn-add-template').addEventListener('click', () => {
    const currentCat = appState.categories.find(c => c.id === appState.selectedCategoryId);
    if (!currentCat) return;

    if (!Array.isArray(currentCat.templates)) {
      currentCat.templates = [];
    }

    const newTpl = {
      id: generateId('tpl'),
      title: getMessage('newTemplateTitle'),
      content: ''
    };
    currentCat.templates.push(newTpl);
    saveStorage(true);
    renderCategoryEditor();

    // Scroll to newly created template card
    setTimeout(() => {
      const lastCard = document.querySelector(`.template-card[data-id="${newTpl.id}"]`);
      if (lastCard) {
        lastCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        const scrollArea = document.querySelector('.templates-scroll-area');
        if (scrollArea) {
          scrollArea.scrollTo({
            top: scrollArea.scrollHeight,
            behavior: 'smooth'
          });
        }
      }
    }, 0);
  });

  // Workday Pills
  document.querySelectorAll('.workday-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const val = parseInt(pill.dataset.value, 10);
      let activeDays = [...(appState.settings.workdays || [1, 2, 3, 4, 5])];
      if (activeDays.includes(val)) {
        activeDays = activeDays.filter(d => d !== val);
      } else {
        activeDays.push(val);
      }
      appState.settings.workdays = activeDays;
      saveStorage(true);
      renderWorkdays();
      updateAllPreviews();
    });
  });


  // Definitions Toolbar Toggle
  const btnToggleDefs = document.getElementById('btn-toggle-definitions');
  const defsContainer = document.getElementById('definitions-container');
  if (btnToggleDefs && defsContainer) {
    btnToggleDefs.addEventListener('click', () => {
      const isHidden = defsContainer.classList.contains('hidden');
      const toggleIcon = btnToggleDefs.querySelector('.toggle-icon');
      const toggleStatus = btnToggleDefs.querySelector('.toggle-status');

      if (isHidden) {
        defsContainer.classList.remove('hidden');
        btnToggleDefs.setAttribute('aria-expanded', 'true');
        if (toggleIcon) toggleIcon.textContent = 'expand_more';
        if (toggleStatus) toggleStatus.textContent = getMessage('clickToClose');
      } else {
        defsContainer.classList.add('hidden');
        btnToggleDefs.setAttribute('aria-expanded', 'false');
        if (toggleIcon) toggleIcon.textContent = 'chevron_right';
        if (toggleStatus) toggleStatus.textContent = getMessage('clickToOpen');
      }
    });
  }

  // Custom Tooltip for Variable Chips
  const chipTooltip = document.getElementById('chip-tooltip');

  function showChipTooltip(chip) {
    if (!chipTooltip) return;
    const tag = chip.dataset.tag;
    if (!tag) return;
    const key = tag.replace(/[\{\}]/g, '');
    const desc = getMessage(`chipDesc_${key}`);
    const ex = getMessage(`chipEx_${key}`);
    const exLabel = getMessage('chipExampleLabel');

    if (!desc) return;

    let content = escapeHtml(desc);
    if (ex) {
      content += `<br><span>${escapeHtml(exLabel)}<strong>${escapeHtml(ex)}</strong></span>`;
    }

    chipTooltip.innerHTML = content;
    chipTooltip.classList.remove('hidden');

    const rect = chip.getBoundingClientRect();
    const tooltipRect = chipTooltip.getBoundingClientRect();

    let top = rect.top - tooltipRect.height - 8;
    if (top < 8) {
      top = rect.bottom + 8;
    }

    let left = rect.left + (rect.width - tooltipRect.width) / 2;
    if (left < 8) left = 8;
    if (left + tooltipRect.width > window.innerWidth - 8) {
      left = window.innerWidth - tooltipRect.width - 8;
    }

    chipTooltip.style.top = `${top}px`;
    chipTooltip.style.left = `${left}px`;
  }

  function hideChipTooltip() {
    if (chipTooltip) {
      chipTooltip.classList.add('hidden');
    }
  }

  // Variable Chips (Click, Drag, & Tooltip Hover)
  document.querySelectorAll('.chip').forEach(chip => {
    const tag = chip.dataset.tag;

    chip.addEventListener('mouseenter', () => showChipTooltip(chip));
    chip.addEventListener('mouseleave', hideChipTooltip);

    chip.addEventListener('click', () => {
      hideChipTooltip();
      const activeEl = document.activeElement;
      let targetEditor = null;

      if (activeEl && activeEl.classList && activeEl.classList.contains('tpl-content-editor')) {
        targetEditor = activeEl;
      } else if (lastFocusedEditor && document.body.contains(lastFocusedEditor)) {
        targetEditor = lastFocusedEditor;
      } else {
        targetEditor = document.querySelector('.tpl-content-editor');
      }

      if (targetEditor) {
        insertTagAtCursor(targetEditor, tag);
      } else {
        showToast(getMessage('toastCursorFocusPrompt'));
      }
    });

    chip.addEventListener('dragstart', (e) => {
      hideChipTooltip();
      e.dataTransfer.setData('text/plain', JSON.stringify({ type: 'chip', tag }));
    });
  });

  const chipsContainer = document.getElementById('chips-container');
  if (chipsContainer) {
    chipsContainer.addEventListener('scroll', hideChipTooltip, { passive: true });
  }

  // Touchscreen & Tablet Mode Safeguards: Immediately dismiss tooltips on scroll, touchmove, or touching outside chips
  window.addEventListener('scroll', hideChipTooltip, { passive: true });
  window.addEventListener('touchmove', hideChipTooltip, { passive: true });
  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.chip')) {
      hideChipTooltip();
    }
  }, { passive: true });

  // Backup Export
  document.getElementById('btn-export').addEventListener('click', () => {
    const exportData = {
      settings: appState.settings,
      categories: appState.categories
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FlexPaste_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(getMessage('toastExported'));
  });

  // Backup Import
  const fileInput = document.getElementById('file-import');
  document.getElementById('btn-import').addEventListener('click', () => {
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB limit to prevent DoS
    if (file.size > MAX_FILE_SIZE) {
      showAlertDialog(getMessage('alertImportFailed', 'File too large (max 5MB)'));
      fileInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const rawData = JSON.parse(event.target.result);
        const normalized = validateAndNormalizeBackup(rawData);

        if (normalized) {
          invalidateClipboardPermissionSync();
          const currentSyncEnabled = appState.settings.syncEnabled;
          appState.settings = { ...normalized.settings, syncEnabled: currentSyncEnabled };
          appState.categories = normalized.categories;
          appState.selectedCategoryId = appState.categories.length > 0 ? appState.categories[0].id : null;
          saveStorage(true);
          syncClipboardPermissions();
          renderWorkdays();
          renderCategoryList();
          renderCategoryEditor();
          showToast(getMessage('toastRestored'));
        } else {
          showAlertDialog(getMessage('alertInvalidImport'));
        }
      } catch (err) {
        showAlertDialog(getMessage('alertImportFailed', err.message));
      }
    };
    reader.readAsText(file);
    fileInput.value = '';
  });

  // Templates Scroll Area Shadow Updates
  const scrollArea = document.querySelector('.templates-scroll-area');
  if (scrollArea) {
    scrollArea.addEventListener('scroll', updateTemplateScrollShadows, { passive: true });
  }
  window.addEventListener('resize', updateTemplateScrollShadows);

  // Reset to Defaults
  document.getElementById('btn-reset').addEventListener('click', async () => {
    if (await showConfirmDialog(getMessage('confirmReset'))) {
      invalidateClipboardPermissionSync();
      appState.settings = JSON.parse(JSON.stringify(DEFAULT_DATA.settings));
      appState.categories = JSON.parse(JSON.stringify(DEFAULT_DATA.categories));
      appState.selectedCategoryId = appState.categories[0].id;
      saveStorage(true);
      syncClipboardPermissions();
      renderWorkdays();
      renderCategoryList();
      renderCategoryEditor();
      showToast(getMessage('toastReset'));
    }
  });
}

// Initialization
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    localizeStaticUI();
    loadStorage(() => {
      renderWorkdays();
      renderSyncControls();
      renderCategoryList();
      renderCategoryEditor();
      setupEventHandlers();
      syncClipboardPermissions();
    });
  });

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local' && appState.settings.syncEnabled) {
        if (isLocalSaving) {
          return;
        }

        if (isEditing()) {
          pendingRemoteSync = true;
          if (changes.settings?.newValue) {
            appState.settings = { ...DEFAULT_SETTINGS, ...changes.settings.newValue };
          }
          if (changes.categories?.newValue) {
            invalidateClipboardPermissionSync();
            appState.categories = changes.categories.newValue;
            if (!appState.categories.some(c => c.id === appState.selectedCategoryId) && appState.categories.length > 0) {
              appState.selectedCategoryId = appState.categories[0].id;
            }
            syncClipboardPermissions();
          }
          return;
        }

        let shouldReRender = false;
        if (changes.settings?.newValue) {
          const normalized = validateAndNormalizeBackup({ settings: changes.settings.newValue });
          const safeSettings = normalized ? normalized.settings : changes.settings.newValue;
          appState.settings = { ...DEFAULT_SETTINGS, ...safeSettings };
          renderWorkdays();
          updateAllPreviews();
          renderSyncControls();
        }
        if (changes.categories?.newValue) {
          invalidateClipboardPermissionSync();
          appState.categories = changes.categories.newValue;
          if (!appState.categories.some(c => c.id === appState.selectedCategoryId) && appState.categories.length > 0) {
            appState.selectedCategoryId = appState.categories[0].id;
          }
          syncClipboardPermissions();
          shouldReRender = true;
        }
        if (shouldReRender) {
          renderCategoryList();
          renderCategoryEditor();
        }
      } else if (areaName === 'sync' && appState.settings.syncEnabled) {
        syncFromCloudIfNeeded();
      }
    });
  }
}

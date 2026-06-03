const DESIGN_WIDTH = 941;
const DESIGN_HEIGHT = 1672;

const modes = {
  story: {
    background: "./故事模式-背景图-2.png",
    symbol: "📖",
    title: "故事模式",
    subtitle: "会讲故事的好伙伴",
    prompt: "想听什么故事？",
    playTitle: "星星城堡历险记",
    playSubtitle: "随机讲一个睡前故事",
    playOptions: [
      { title: "星星城堡历险记", subtitle: "随机讲一个睡前故事" },
      { title: "云朵小船去旅行", subtitle: "温柔开启一个奇妙冒险" },
      { title: "会发光的小鲸鱼", subtitle: "听一段海底晚安故事" },
      { title: "森林邮递员", subtitle: "随机讲一个暖心童话" },
    ],
    dot: 0,
  },
  music: {
    background: "./音乐模式-背景图-2.png",
    symbol: "♪",
    title: "儿歌模式",
    subtitle: "唱唱跳跳真开心",
    prompt: "想听什么儿歌呢？",
    playTitle: "小星星合唱会",
    playSubtitle: "随机播放一首欢快儿歌",
    playOptions: [
      { title: "小星星合唱会", subtitle: "随机播放一首欢快儿歌" },
      { title: "彩虹节拍操", subtitle: "一起唱唱跳跳动起来" },
      { title: "小兔子的铃铛歌", subtitle: "播放一首轻快儿歌" },
      { title: "太阳公公早安曲", subtitle: "随机开启一段快乐旋律" },
    ],
    dot: 0,
  },
  sleep: {
    background: "./睡眠模式-背景图-2.png",
    symbol: "🌙",
    title: "睡眠模式",
    subtitle: "乖乖入睡好梦来",
    prompt: "想听什么睡前内容？",
    playTitle: "月亮海晚安曲",
    playSubtitle: "随机开启轻柔助眠内容",
    playOptions: [
      { title: "月亮海晚安曲", subtitle: "随机开启轻柔助眠内容" },
      { title: "星光呼吸练习", subtitle: "跟着轻声慢慢放松" },
      { title: "云朵摇篮曲", subtitle: "播放一段安静助眠旋律" },
      { title: "晚安小森林", subtitle: "随机开启睡前陪伴内容" },
    ],
    dot: 1,
  },
  parent: {
    background: "./亲子模式-背景图-2.png",
    symbol: "👥",
    title: "亲子模式",
    subtitle: "一起玩真开心",
    prompt: "想来点什么亲子内容？",
    playTitle: "影子猜猜看",
    playSubtitle: "随机开始一个亲子互动",
    playOptions: [
      { title: "影子猜猜看", subtitle: "随机开始一个亲子互动" },
      { title: "一起找星星", subtitle: "开启一个亲子观察小游戏" },
      { title: "睡前悄悄话", subtitle: "随机生成一段亲子问答" },
      { title: "手影动物园", subtitle: "一起玩一个投影互动" },
    ],
    dot: 2,
  },
};

const lightEffectLabels = {
  crossfade: "渐变灯",
  marquee: "跑马灯",
  breathe: "呼吸灯",
  steady: "长亮",
};

const rotationSpeedLabels = {
  0: "已停转",
  1: "低速",
  2: "中速",
  3: "高速",
};

const modeDeviceDefaults = {
  story: {
    lightEffect: "crossfade",
    speedMs: 800,
    intensity: 65,
    rotationSpeed: 1,
    toast: "已切换故事模式，渐变灯会轻轻转动",
  },
  music: {
    lightEffect: "marquee",
    speedMs: 300,
    intensity: 90,
    rotationSpeed: 3,
    toast: "已切换儿歌模式，灯光和投影更有律动",
  },
  sleep: {
    lightEffect: "breathe",
    speedMs: 1200,
    intensity: 35,
    rotationSpeed: 1,
    toast: "已切换睡眠模式，灯光会慢慢呼吸",
  },
  parent: {
    lightEffect: "crossfade",
    speedMs: 500,
    intensity: 80,
    rotationSpeed: 2,
    toast: "已切换亲子模式，灯光更明亮一些",
  },
};

const stageShell = document.getElementById("stageShell");
const app = document.getElementById("app");
const sceneBg = document.getElementById("sceneBg");
const sceneBgNext = document.getElementById("sceneBgNext");
const modeEffects = document.getElementById("modeEffects");
const modeSymbol = document.getElementById("modeSymbol");
const modeTitle = document.getElementById("modeTitle");
const modeSubtitle = document.getElementById("modeSubtitle");
const playTitle = document.getElementById("playTitle");
const playSubtitle = document.getElementById("playSubtitle");
const aiPrompt = document.getElementById("aiPrompt");
const randomButton = document.getElementById("randomButton");
const stopPlayButton = document.getElementById("stopPlayButton");
const generateButton = document.getElementById("generateButton");
const deviceSwitcherButton = document.getElementById("deviceSwitcherButton");
const deviceMenu = document.getElementById("deviceMenu");
const deviceNameText = document.getElementById("deviceNameText");
const deviceStatusText = document.getElementById("deviceStatusText");
const deviceMenuHint = document.getElementById("deviceMenuHint");
const deviceOptions = document.querySelectorAll(".device-option");
const deviceAddButton = document.querySelector("[data-device-add]");
const radialPopover = document.getElementById("radialPopover");
const radialLabel = document.getElementById("radialLabel");
const radialValue = document.getElementById("radialValue");
const radialMeter = document.getElementById("radialMeter");
const brightnessRange = document.getElementById("brightnessRange");
const controlToast = document.getElementById("controlToast");
const lightControlPanel = document.getElementById("lightControlPanel");
const rotationControlPanel = document.getElementById("rotationControlPanel");
const lightPanelHint = document.getElementById("lightPanelHint");
const rotationPanelHint = document.getElementById("rotationPanelHint");
const lightModeStatus = document.getElementById("lightModeStatus");
const projectionMotionStatus = document.getElementById("projectionMotionStatus");
const lightEffectButtons = document.querySelectorAll("[data-light-effect]");
const rotationSpeedButtons = document.querySelectorAll("[data-rotation-speed]");
const closeLightPanelButton = document.getElementById("closeLightPanelButton");
const closeRotationPanelButton = document.getElementById("closeRotationPanelButton");
const turnOffSceneEffectsButton = document.getElementById("turnOffSceneEffectsButton");
const sceneEffectOnButton = document.getElementById("sceneEffectOnButton");
const sceneEffectOffButton = document.getElementById("sceneEffectOffButton");
const effectSpeedRange = document.getElementById("effectSpeedRange");
const lightIntensityRange = document.getElementById("lightIntensityRange");
const effectSpeedValue = document.getElementById("effectSpeedValue");
const lightIntensityValue = document.getElementById("lightIntensityValue");
const steadyRedRange = document.getElementById("steadyRedRange");
const steadyYellowRange = document.getElementById("steadyYellowRange");
const steadyBlueRange = document.getElementById("steadyBlueRange");
const steadyRedValue = document.getElementById("steadyRedValue");
const steadyYellowValue = document.getElementById("steadyYellowValue");
const steadyBlueValue = document.getElementById("steadyBlueValue");
const lightQuickValue = document.getElementById("lightQuickValue");
const rotationQuickValue = document.getElementById("rotationQuickValue");
const lightSceneButton = document.querySelector('[data-control="light"]');
const rotationControlButton = document.querySelector('[data-control="rotation"]');
const nightLightControlButton = document.querySelector('[data-control="night-light"]');
const voiceButton = document.querySelector('[data-control="voice"]');
const voiceRecordBadge = document.getElementById("voiceRecordBadge");
const voiceReviewPanel = document.getElementById("voiceReviewPanel");
const voicePanelTitle = document.getElementById("voicePanelTitle");
const voicePanelHint = document.getElementById("voicePanelHint");
const voiceDuration = document.getElementById("voiceDuration");
const voicePlayback = document.getElementById("voicePlayback");
const voicePlayButton = document.getElementById("voicePlayButton");
const closeVoiceReviewButton = document.getElementById("closeVoiceReviewButton");
const sendVoiceButton = document.getElementById("sendVoiceButton");
const sideMenu = document.getElementById("sideMenu");
const avatarButton = document.getElementById("avatarButton");
const menuBackdrop = document.getElementById("menuBackdrop");
const menuCloseButton = document.querySelector(".menu-close");
const menuActionButtons = document.querySelectorAll(".menu-action[data-menu-action]");
const playHistoryPanel = document.getElementById("playHistoryPanel");
const playHistoryList = document.getElementById("playHistoryList");
const playHistoryEmpty = document.getElementById("playHistoryEmpty");
const playHistoryHint = document.getElementById("playHistoryHint");
const closePlayHistoryButton = document.getElementById("closePlayHistoryButton");
const musicPlatformQuickEntry = document.getElementById("musicPlatformQuickEntry");
const musicPlatformQuickTitle = document.getElementById("musicPlatformQuickTitle");
const musicPlatformQuickSubtitle = document.getElementById("musicPlatformQuickSubtitle");
const musicProviderStatus = document.getElementById("musicProviderStatus");
const musicAccountPanel = document.getElementById("musicAccountPanel");
const closeMusicAccountButton = document.getElementById("closeMusicAccountButton");
const musicAccountBadge = document.getElementById("musicAccountBadge");
const musicAccountLogo = document.getElementById("musicAccountLogo");
const musicAccountTitle = document.getElementById("musicAccountTitle");
const musicAccountSubtitle = document.getElementById("musicAccountSubtitle");
const authorizeMusicButton = document.getElementById("authorizeMusicButton");
const expireMusicButton = document.getElementById("expireMusicButton");
const disconnectMusicButton = document.getElementById("disconnectMusicButton");
const musicAccountLibraryLink = document.getElementById("musicAccountLibraryLink");
const musicAccountHint = document.getElementById("musicAccountHint");
const modalBackdrop = document.getElementById("modalBackdrop");
const appModal = document.getElementById("appModal");
const randomThemeTitle = document.getElementById("randomThemeTitle");
const randomThemeSubtitle = document.getElementById("randomThemeSubtitle");
const randomPreviewButton = document.getElementById("randomPreviewButton");
const randomPreviewPlayback = document.getElementById("randomPreviewPlayback");
const swapRandomButton = document.getElementById("swapRandomButton");
const cancelRandomButton = document.getElementById("cancelRandomButton");
const sendRandomButton = document.getElementById("sendRandomButton");
const generateInput = document.getElementById("generateInput");
const generateError = document.getElementById("generateError");
const cancelGenerateButton = document.getElementById("cancelGenerateButton");
const submitGenerateButton = document.getElementById("submitGenerateButton");
const generatedTranscriptInput = document.getElementById("generatedTranscriptInput");
const transcriptError = document.getElementById("transcriptError");
const backToGenerateButton = document.getElementById("backToGenerateButton");
const regenerateTranscriptButton = document.getElementById("regenerateTranscriptButton");
const confirmTranscriptButton = document.getElementById("confirmTranscriptButton");
const cancelAiLoadingButton = document.getElementById("cancelAiLoadingButton");
const loadingStage = document.getElementById("loadingStage");
const aiAudioCard = document.getElementById("aiAudioCard");
const aiAudioTitle = document.getElementById("aiAudioTitle");
const aiAudioPromptPreview = document.getElementById("aiAudioPromptPreview");
const aiAudioPlayback = document.getElementById("aiAudioPlayback");
const playGeneratedAudioButton = document.getElementById("playGeneratedAudioButton");
const aiAudioProgressBar = document.getElementById("aiAudioProgressBar");
const aiAudioCurrentTime = document.getElementById("aiAudioCurrentTime");
const aiAudioDurationTime = document.getElementById("aiAudioDurationTime");
const aiAudioStreamStatus = document.getElementById("aiAudioStreamStatus");
const aiTranscriptText = document.getElementById("aiTranscriptText");
const editTranscriptButton = document.getElementById("editTranscriptButton");
const regenerateAudioButton = document.getElementById("regenerateAudioButton");
const closeAudioPreviewButton = document.getElementById("closeAudioPreviewButton");
const sendGeneratedAudioButton = document.getElementById("sendGeneratedAudioButton");
const sendingStage = document.getElementById("sendingStage");
const sendingHint = document.getElementById("sendingHint");
const successModalTitle = document.getElementById("successModalTitle");
const successCopy = document.getElementById("successCopy");
const finishGenerateButton = document.getElementById("finishGenerateButton");
const isOffline = app.dataset.deviceStatus === "offline";
const loadingStages = ["已收到生成要求", "正在理解你的需求", "正在准备音频流", "即将开始传输"];
const modeEffectsConfig = {
  story: [
    { symbol: "✦", type: "star", x: "12%", y: "17%", size: "42px", delay: "0s", duration: "2.6s", opacity: "0.82", drift: "-12px" },
    { symbol: "✧", type: "star", x: "74%", y: "15%", size: "34px", delay: "0.35s", duration: "3.1s", opacity: "0.68", drift: "10px" },
    { symbol: "★", type: "star", x: "58%", y: "29%", size: "28px", delay: "0.8s", duration: "2.9s", opacity: "0.56", drift: "-9px" },
    { symbol: "✦", type: "star", x: "86%", y: "36%", size: "48px", delay: "1.15s", duration: "3.4s", opacity: "0.64", drift: "12px" },
    { symbol: "✧", type: "star", x: "18%", y: "42%", size: "31px", delay: "1.55s", duration: "3.2s", opacity: "0.5", drift: "-10px" },
    { symbol: "✦", type: "star", x: "45%", y: "20%", size: "24px", delay: "2.05s", duration: "2.7s", opacity: "0.6", drift: "8px" },
  ],
  music: [
    { symbol: "♪", type: "note", x: "15%", y: "24%", size: "52px", delay: "0s", duration: "2.2s", opacity: "0.76", drift: "-15px", driftX: "8px", spin: "8deg" },
    { symbol: "♫", type: "note", x: "78%", y: "21%", size: "48px", delay: "0.28s", duration: "2.6s", opacity: "0.68", drift: "13px", driftX: "-7px", spin: "-7deg" },
    { symbol: "♬", type: "note", x: "62%", y: "38%", size: "42px", delay: "0.74s", duration: "2.4s", opacity: "0.58", drift: "-12px", driftX: "9px", spin: "10deg" },
    { symbol: "♪", type: "note", x: "28%", y: "37%", size: "36px", delay: "1.05s", duration: "2.8s", opacity: "0.62", drift: "14px", driftX: "-6px", spin: "-6deg" },
    { symbol: "♫", type: "note", x: "86%", y: "44%", size: "34px", delay: "1.42s", duration: "2.5s", opacity: "0.48", drift: "-10px", driftX: "7px", spin: "7deg" },
    { symbol: "♪", type: "note", x: "47%", y: "17%", size: "30px", delay: "1.9s", duration: "2.3s", opacity: "0.54", drift: "9px", driftX: "-5px", spin: "-5deg" },
  ],
  sleep: [
    { symbol: "☾", type: "moon", x: "78%", y: "18%", size: "58px", delay: "0s", duration: "4.6s", opacity: "0.72", drift: "-8px" },
    { symbol: "✦", type: "moon", x: "17%", y: "24%", size: "30px", delay: "0.8s", duration: "5.2s", opacity: "0.46", drift: "7px" },
    { symbol: "·", type: "moon", x: "58%", y: "31%", size: "70px", delay: "1.4s", duration: "5.6s", opacity: "0.38", drift: "-6px" },
    { symbol: "Z", type: "moon", x: "29%", y: "42%", size: "28px", delay: "2s", duration: "5.1s", opacity: "0.42", drift: "-10px" },
    { symbol: "✧", type: "moon", x: "87%", y: "39%", size: "27px", delay: "2.7s", duration: "4.9s", opacity: "0.36", drift: "8px" },
  ],
  parent: [
    { symbol: "♡", type: "heart", x: "15%", y: "23%", size: "46px", delay: "0s", duration: "3.4s", opacity: "0.64", drift: "-9px" },
    { symbol: "❤", type: "heart", x: "78%", y: "26%", size: "38px", delay: "0.45s", duration: "3.7s", opacity: "0.56", drift: "10px" },
    { symbol: "✦", type: "heart", x: "55%", y: "18%", size: "31px", delay: "0.95s", duration: "3.2s", opacity: "0.58", drift: "-8px" },
    { symbol: "♡", type: "heart", x: "30%", y: "39%", size: "34px", delay: "1.3s", duration: "3.9s", opacity: "0.48", drift: "12px" },
    { symbol: "✧", type: "heart", x: "88%", y: "42%", size: "29px", delay: "1.8s", duration: "3.5s", opacity: "0.44", drift: "-10px" },
    { symbol: "❤", type: "heart", x: "68%", y: "44%", size: "26px", delay: "2.15s", duration: "4.1s", opacity: "0.42", drift: "8px" },
  ],
};
const modalTitleIds = {
  random: "randomModalTitle",
  generate: "generateModalTitle",
  "text-preview": "transcriptPreviewModalTitle",
  loading: "loadingModalTitle",
  "audio-preview": "audioPreviewModalTitle",
  sending: "sendingModalTitle",
  success: "successModalTitle",
};
let currentModalPanel = "random";
let currentRandomItem = null;
let randomPreviewUrl = "";
let lastFocusedElement = null;
let generateTimer = null;
let loadingStageTimer = null;
let aiStreamTimer = null;
let sendTimer = null;
let pendingSendItem = null;
let generatedPrompt = "";
let generatedTranscript = "";
let confirmedTranscript = "";
let transcriptVersion = 0;
let aiAudioUrl = "";
let aiAudioBlob = null;
let aiAudioDurationMs = 0;
let aiStreamedDurationMs = 0;
let aiAudioState = "idle";
let brightnessValue = Number(brightnessRange?.value || 72);
let brightnessCloseTimer = null;
let controlToastTimer = null;
let voiceArmTimer = null;
let voiceTimer = null;
let voiceMaxTimer = null;
let voiceBlob = null;
let voiceUrl = "";
let voiceStartedAt = 0;
let voiceDurationMs = 0;
let isVoiceArming = false;
let isVoiceRecording = false;
let isVoiceKeyboardActive = false;
let hasRenderedMode = false;
let modeTransitionTimer = null;
let modeBackgroundTimer = null;
let modeCardPulseTimer = null;
let playHistoryRecords = [];
let contentLibraryState = { favoriteOfficialIds: [], myItems: [] };
let musicAuthMemoryState = null;
let deviceControlState = {
  lightsOn: true,
  lightEffect: "crossfade",
  speedMs: 800,
  intensity: 65,
  steadyChannels: { red: 65, yellow: 65, blue: 65 },
  rotationOn: true,
  rotationSpeed: 1,
  lastPayload: null,
};

const VOICE_HOLD_DELAY = 1500;
const MIN_VOICE_DURATION = 800;
const MAX_VOICE_DURATION = 60000;
const AI_GENERATION_DELAY_MS = 5000;
const AI_AUDIO_DURATION_MS = 20000;
const AI_STREAM_TICK_MS = 520;
const AI_STREAM_INCREMENT_MS = 1500;
const AI_PREVIEW_MIN_DURATION_MS = 1200;
const RANDOM_PREVIEW_DURATION_MS = 8000;
const MODE_BACKGROUND_TRANSITION_MS = 360;
const MODE_CONTENT_TRANSITION_MS = 320;
const PLAY_HISTORY_STORAGE_KEY = "ai-projector-play-history-v1";
const CONTENT_LIBRARY_STORAGE_KEY = "ai-projector-content-library-v1";
const MUSIC_ACCOUNT_STORAGE_KEY = "ai-projector-music-account-v1";
const PLAY_HISTORY_MAX_RECORDS = 20;
const musicProviderConfig = {
  qq: { name: "QQ音乐", shortName: "QQ", entitlement: "豪华绿钻 · 可播会员曲库" },
  kugou: { name: "酷狗音乐", shortName: "KG", entitlement: "VIP 账号 · 可播曲库组件" },
  netease: { name: "网易云音乐", shortName: "NE", entitlement: "待接入 / 商务授权中" },
};
const playHistoryTypeLabels = {
  random: "随机播放",
  ai: "AI 生成",
  voice: "语音留言",
  library: "内容库",
  platform: "平台曲库",
};

function resizeStage() {
  const scale = Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
  stageShell.style.width = `${DESIGN_WIDTH * scale}px`;
  stageShell.style.height = `${DESIGN_HEIGHT * scale}px`;
  app.style.transform = `scale(${scale})`;
}

function setDeviceMenuOpen(isOpen) {
  if (!deviceSwitcherButton || !deviceMenu) return;

  app.classList.toggle("device-menu-open", isOpen);
  deviceSwitcherButton.setAttribute("aria-expanded", String(isOpen));
  deviceMenu.setAttribute("aria-hidden", String(!isOpen));

  if (!isOpen && deviceMenuHint) {
    deviceMenuHint.textContent = "";
  }
}

function toggleDeviceMenu(event) {
  event.stopPropagation();
  closeBrightnessPopover();
  closeSceneControlPanel();
  closeVoiceReviewPanel(false);
  setDeviceMenuOpen(!app.classList.contains("device-menu-open"));
}

function selectDevice(option) {
  const isDeviceOffline = option.dataset.deviceStatus === "offline";

  deviceNameText.textContent = option.dataset.deviceName || "宝宝投影灯";
  deviceStatusText.textContent = isDeviceOffline ? "设备不在线" : "设备在线";
  deviceStatusText.classList.toggle("is-device-offline", isDeviceOffline);
  deviceSwitcherButton.classList.toggle("is-device-offline", isDeviceOffline);
  deviceSwitcherButton.querySelector(".online-dot")?.setAttribute("aria-label", isDeviceOffline ? "不在线" : "在线");

  deviceOptions.forEach((button) => {
    const isSelected = button === option;
    button.classList.toggle("is-active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  setDeviceMenuOpen(false);
}

function showAddDeviceFeedback(event) {
  event.stopPropagation();
  if (deviceMenuHint) {
    deviceMenuHint.textContent = "添加设备入口已打开，当前原型不跳转";
  }
}

function updateBrightness(value) {
  brightnessValue = Math.max(1, Math.min(100, Number(value) || 72));
  const angle = Math.round(brightnessValue * 3.6);

  if (brightnessRange) {
    brightnessRange.value = String(brightnessValue);
  }

  if (radialValue) {
    radialValue.textContent = `${brightnessValue}%`;
  }

  if (radialMeter) {
    radialMeter.style.setProperty("--brightness-angle", `${angle}deg`);
  }
}

function closeBrightnessPopover() {
  clearTimeout(brightnessCloseTimer);
  brightnessCloseTimer = null;

  if (!radialPopover) return;

  radialPopover.classList.remove("is-open");
  radialPopover.setAttribute("aria-hidden", "true");
}

function scheduleBrightnessClose(delay = 3200) {
  clearTimeout(brightnessCloseTimer);
  brightnessCloseTimer = setTimeout(closeBrightnessPopover, delay);
}

function openBrightnessPopover(event) {
  event.stopPropagation();
  setDeviceMenuOpen(false);
  closeVoiceReviewPanel(false);
  radialLabel.textContent = "投影亮度";
  updateBrightness(brightnessValue);
  radialPopover.classList.add("is-open");
  radialPopover.setAttribute("aria-hidden", "false");
  scheduleBrightnessClose();
}

function showControlToast(message) {
  if (!controlToast) return;

  controlToast.textContent = message;
  controlToast.classList.add("is-open");
  controlToast.setAttribute("aria-hidden", "false");
  clearTimeout(controlToastTimer);
  controlToastTimer = setTimeout(() => {
    controlToast.classList.remove("is-open");
    controlToast.setAttribute("aria-hidden", "true");
  }, 1800);
}

function clampNumber(value, min, max, fallback) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) return fallback;
  return Math.max(min, Math.min(max, numberValue));
}

function getModeDeviceDefault(modeName = app.dataset.mode) {
  return modeDeviceDefaults[modeName] || modeDeviceDefaults.story;
}

function getChannelValues(intensity) {
  const value = clampNumber(intensity, 0, 100, 65);
  return { white: value, yellow: value, blue: value };
}

function getSteadyChannelsFromIntensity(intensity) {
  const value = Math.round(clampNumber(intensity, 0, 100, 65));
  return { red: value, yellow: value, blue: value };
}

function normalizeSteadyChannels(channels = deviceControlState.steadyChannels, fallbackIntensity = deviceControlState.intensity) {
  const fallback = Math.round(clampNumber(fallbackIntensity, 0, 100, 65));
  return {
    red: Math.round(clampNumber(channels?.red, 0, 100, fallback)),
    yellow: Math.round(clampNumber(channels?.yellow, 0, 100, fallback)),
    blue: Math.round(clampNumber(channels?.blue, 0, 100, fallback)),
  };
}

function getSteadyChannelValues(channels = deviceControlState.steadyChannels) {
  const normalizedChannels = normalizeSteadyChannels(channels);
  return {
    white: normalizedChannels.red,
    yellow: normalizedChannels.yellow,
    blue: normalizedChannels.blue,
  };
}

function getSteadyChannelAverage(channels = deviceControlState.steadyChannels) {
  const normalizedChannels = normalizeSteadyChannels(channels);
  return Math.round((normalizedChannels.red + normalizedChannels.yellow + normalizedChannels.blue) / 3);
}

function createMcpPayload(id, name, args = {}) {
  return {
    type: "mcp",
    payload: {
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: { name, arguments: args },
    },
  };
}

function cloneDevicePayload(payload) {
  if (!payload) return null;

  try {
    return JSON.parse(JSON.stringify(payload));
  } catch (error) {
    return null;
  }
}

function buildPlayContentPayload(type, title, modeName = app.dataset.mode) {
  return createMcpPayload(`prototype-play-${type}`, "self.wby_audio.play", {
    type,
    title,
    mode: modeName,
  });
}

function createPlayHistoryId(type) {
  return `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createContentLibraryId(kind) {
  return `${kind}-content-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getContentSubcategory(item = {}) {
  const source = `${item.title || ""} ${item.subtitle || ""} ${item.transcript || ""} ${item.audioLabel || ""}`.toLowerCase();

  if (/晚安|睡|月亮|摇篮|呼吸|安静|梦|放松|goodnight|sleep/.test(source)) {
    return "goodnight";
  }
  if (/儿歌|星星|合唱|节拍|铃铛|太阳|歌|曲|唱|跳|rhythm|music/.test(source)) {
    return "rhythm";
  }
  if (/亲子|一起|猜|找|问答|手影|互动|悄悄话|interaction|parent/.test(source)) {
    return "interaction";
  }

  return "adventure";
}

function normalizeContentLibraryItem(item = {}, index = 0) {
  const kind = item.kind === "ai" ? "ai" : "official";
  const modeName = modes[item.mode] ? item.mode : "story";
  const modeTitle = modes[modeName]?.title || "故事模式";
  const fallbackTitle = kind === "ai" ? "AI 生成内容" : "官方精选内容";
  const title = String(item.title || fallbackTitle).trim() || fallbackTitle;
  const id = String(item.id || (kind === "official" ? `official-${modeName}-${index}` : createContentLibraryId(kind)));
  const normalizedBase = {
    title,
    subtitle: String(item.subtitle || (kind === "ai" ? "AI 生成内容" : `${modeTitle}推荐内容`)).trim(),
    transcript: String(item.transcript || "").trim(),
    audioLabel: String(item.audioLabel || title).trim(),
  };

  return {
    id,
    kind,
    title: normalizedBase.title,
    subtitle: normalizedBase.subtitle,
    mode: modeName,
    durationText: String(item.durationText || (kind === "ai" ? formatVoiceTime(AI_AUDIO_DURATION_MS) : formatVoiceTime(RANDOM_PREVIEW_DURATION_MS))).trim(),
    source: String(item.source || (kind === "ai" ? "AI 创作" : "官方内容")).trim(),
    subcategory: item.subcategory || getContentSubcategory(normalizedBase),
    transcript: normalizedBase.transcript,
    audioLabel: normalizedBase.audioLabel,
    devicePayload: cloneDevicePayload(item.devicePayload) || buildPlayContentPayload(kind === "ai" ? "ai" : "library", title, modeName),
  };
}

function getOfficialContentItems() {
  return Object.entries(modes).flatMap(([modeName, mode]) =>
    (mode.playOptions || []).map((item, index) =>
      normalizeContentLibraryItem(
        {
          id: `official-${modeName}-${index}`,
          kind: "official",
          title: item.title,
          subtitle: item.subtitle,
          mode: modeName,
          source: "官方内容",
          transcript: `${mode.title}精选内容：${item.title}`,
          audioLabel: item.subtitle,
          devicePayload: buildPlayContentPayload("library", item.title, modeName),
        },
        index,
      ),
    ),
  );
}

function normalizeContentLibraryState(state = {}) {
  const officialIds = new Set(getOfficialContentItems().map((item) => item.id));
  const favoriteOfficialIds = Array.isArray(state.favoriteOfficialIds)
    ? [...new Set(state.favoriteOfficialIds.map(String))].filter((id) => officialIds.has(id))
    : [];
  const myItems = Array.isArray(state.myItems)
    ? state.myItems
        .map((item, index) => normalizeContentLibraryItem({ ...item, kind: "ai" }, index))
        .filter((item) => item.kind === "ai")
        .slice(0, 20)
    : [];

  return { favoriteOfficialIds, myItems };
}

function loadContentLibraryState() {
  let storedState = null;

  try {
    storedState = window.localStorage?.getItem(CONTENT_LIBRARY_STORAGE_KEY) ?? null;
  } catch (error) {
    storedState = null;
  }

  if (storedState === null) {
    return normalizeContentLibraryState();
  }

  try {
    return normalizeContentLibraryState(JSON.parse(storedState));
  } catch (error) {
    return normalizeContentLibraryState();
  }
}

function saveContentLibraryState() {
  try {
    window.localStorage?.setItem(CONTENT_LIBRARY_STORAGE_KEY, JSON.stringify(contentLibraryState));
  } catch (error) {
    // Local storage can be unavailable in strict browser modes; the prototype can continue without persistence.
  }
}

function addContentLibraryItem(kind, details = {}) {
  if (kind !== "ai") return null;

  const item = normalizeContentLibraryItem({
    id: createContentLibraryId(kind),
    kind,
    title: details.title,
    subtitle: details.subtitle || "AI 生成内容 · 已发送到设备",
    mode: details.mode,
    durationText: details.durationText || formatVoiceTime(AI_AUDIO_DURATION_MS),
    source: details.source || "AI 创作",
    transcript: details.transcript,
    audioLabel: details.audioLabel,
    devicePayload: details.devicePayload,
  });

  contentLibraryState.myItems = [item, ...contentLibraryState.myItems.filter((existingItem) => existingItem.id !== item.id)].slice(0, 20);
  saveContentLibraryState();
  return item;
}

function getDefaultPlayHistoryRecords() {
  const now = Date.now();
  return [
    {
      id: "demo-ai-moon",
      type: "ai",
      title: "月亮小火车晚安故事",
      subtitle: "AI 生成内容 · 已发送到设备",
      mode: "sleep",
      durationText: "00:20",
      createdAt: new Date(now - 1000 * 60 * 24).toISOString(),
      source: "AI 创作",
      transcript: "月亮小火车穿过云朵，把晚安星星送到每一扇小窗前。",
      audioLabel: "睡前故事音频",
      devicePayload: buildPlayContentPayload("ai", "月亮小火车晚安故事", "sleep"),
    },
    {
      id: "demo-random-stars",
      type: "random",
      title: "小星星合唱会",
      subtitle: "随机播放一首欢快儿歌",
      mode: "music",
      durationText: "00:08",
      createdAt: new Date(now - 1000 * 60 * 92).toISOString(),
      source: "随机播放",
      transcript: "",
      audioLabel: "随机主题片段",
      devicePayload: buildPlayContentPayload("random", "小星星合唱会", "music"),
    },
    {
      id: "demo-voice-goodnight",
      type: "voice",
      title: "宝宝语音留言",
      subtitle: "录音 00:12 · 已发送到设备",
      mode: "story",
      durationText: "00:12",
      createdAt: new Date(now - 1000 * 60 * 60 * 22).toISOString(),
      source: "语音留言",
      transcript: "",
      audioLabel: "家长语音录音",
      devicePayload: buildPlayContentPayload("voice", "宝宝语音留言", "story"),
    },
  ].map((record, index) => normalizePlayHistoryRecord(record, index));
}

function normalizePlayHistoryRecord(record = {}, index = 0) {
  const allowedTypes = Object.keys(playHistoryTypeLabels);
  const type = allowedTypes.includes(record.type) ? record.type : "random";
  const modeName = modes[record.mode] ? record.mode : "story";
  const createdAt = new Date(record.createdAt);
  const fallbackTitle = playHistoryTypeLabels[type] || "播放内容";
  const title = String(record.title || fallbackTitle).trim() || fallbackTitle;

  return {
    id: String(record.id || createPlayHistoryId(type) || `history-${index}`),
    type,
    title,
    subtitle: String(record.subtitle || "").trim(),
    mode: modeName,
    durationText: String(record.durationText || "--").trim(),
    createdAt: Number.isNaN(createdAt.getTime()) ? new Date().toISOString() : createdAt.toISOString(),
    source: String(record.source || playHistoryTypeLabels[type]).trim(),
    transcript: String(record.transcript || "").trim(),
    audioLabel: String(record.audioLabel || "").trim(),
    devicePayload: cloneDevicePayload(record.devicePayload),
  };
}

function loadPlayHistoryRecords() {
  let storedRecords = null;

  try {
    storedRecords = window.localStorage?.getItem(PLAY_HISTORY_STORAGE_KEY) ?? null;
  } catch (error) {
    storedRecords = null;
  }

  if (storedRecords === null) {
    return getDefaultPlayHistoryRecords();
  }

  try {
    const parsedRecords = JSON.parse(storedRecords);
    if (!Array.isArray(parsedRecords)) return [];
    return parsedRecords.map(normalizePlayHistoryRecord).slice(0, PLAY_HISTORY_MAX_RECORDS);
  } catch (error) {
    return getDefaultPlayHistoryRecords();
  }
}

function savePlayHistoryRecords() {
  try {
    window.localStorage?.setItem(PLAY_HISTORY_STORAGE_KEY, JSON.stringify(playHistoryRecords));
  } catch (error) {
    showPlayHistoryHint("当前浏览器暂时无法保存播放记录");
  }
}

function formatHistoryCreatedAt(createdAt) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return "刚刚";

  const now = new Date();
  const sameYear = date.getFullYear() === now.getFullYear();
  const sameMonth = date.getMonth() === now.getMonth();
  const sameDay = date.getDate() === now.getDate();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  if (sameYear && sameMonth && sameDay) {
    return `今天 ${hours}:${minutes}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (sameYear && date.getMonth() === yesterday.getMonth() && date.getDate() === yesterday.getDate()) {
    return `昨天 ${hours}:${minutes}`;
  }

  return `${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${hours}:${minutes}`;
}

function showPlayHistoryHint(message) {
  if (!playHistoryHint) return;

  playHistoryHint.textContent = message;
  if (!message) return;

  clearTimeout(showPlayHistoryHint.timer);
  showPlayHistoryHint.timer = setTimeout(() => {
    playHistoryHint.textContent = "";
  }, 2200);
}

function normalizeMusicAuthState(state = {}) {
  const provider = musicProviderConfig[state.provider] ? state.provider : "qq";
  const providerConfig = musicProviderConfig[provider];
  const rawStatus = ["connected", "expired"].includes(state.status) ? state.status : "disconnected";

  return {
    provider,
    status: provider === "netease" ? "disconnected" : rawStatus,
    displayName: String(state.displayName || "小宇宙家长").trim(),
    maskedId: String(state.maskedId || "138****8888").trim(),
    entitlement: String(state.entitlement || providerConfig.entitlement).trim(),
    updatedAt: state.updatedAt || new Date().toISOString(),
  };
}

function getMusicAuthStatus() {
  let storedState = null;

  try {
    storedState = window.localStorage?.getItem(MUSIC_ACCOUNT_STORAGE_KEY) ?? null;
  } catch (error) {
    storedState = null;
  }

  if (storedState === null) {
    return musicAuthMemoryState ? normalizeMusicAuthState(musicAuthMemoryState) : normalizeMusicAuthState();
  }

  try {
    return normalizeMusicAuthState(JSON.parse(storedState));
  } catch (error) {
    return normalizeMusicAuthState();
  }
}

function saveMusicAuthStatus(state) {
  musicAuthMemoryState = normalizeMusicAuthState(state);
  try {
    window.localStorage?.setItem(MUSIC_ACCOUNT_STORAGE_KEY, JSON.stringify(musicAuthMemoryState));
  } catch (error) {
    showMusicAccountHint("当前浏览器暂时无法保存音乐账号状态");
  }
}

function authorizeMusicProvider(provider = "qq") {
  const providerKey = musicProviderConfig[provider] && provider !== "netease" ? provider : "qq";
  const providerConfig = musicProviderConfig[providerKey];
  saveMusicAuthStatus({
    provider: providerKey,
    status: "connected",
    displayName: providerKey === "kugou" ? "酷狗宝宝会员" : "小宇宙家长",
    maskedId: providerKey === "kugou" ? "kg****2026" : "138****8888",
    entitlement: providerConfig.entitlement,
    updatedAt: new Date().toISOString(),
  });
  renderMusicAccountPanel();
  updateMusicPlatformQuickEntry();
  showMusicAccountHint(`已连接${providerConfig.name}，可以去平台曲库搜索`);
}

function expireMusicProvider() {
  const authStatus = getMusicAuthStatus();
  saveMusicAuthStatus({
    ...authStatus,
    status: "expired",
    updatedAt: new Date().toISOString(),
  });
  renderMusicAccountPanel();
  updateMusicPlatformQuickEntry();
  showMusicAccountHint("已模拟授权过期，需要重新授权");
}

function disconnectMusicProvider() {
  musicAuthMemoryState = null;
  try {
    window.localStorage?.removeItem(MUSIC_ACCOUNT_STORAGE_KEY);
  } catch (error) {
    showMusicAccountHint("当前浏览器暂时无法解绑音乐账号");
  }
  renderMusicAccountPanel();
  updateMusicPlatformQuickEntry();
  showMusicAccountHint("已解绑音乐账号");
}

function showMusicAccountHint(message) {
  if (!musicAccountHint) return;

  musicAccountHint.textContent = message || "";
  if (!message) return;

  clearTimeout(showMusicAccountHint.timer);
  showMusicAccountHint.timer = setTimeout(() => {
    musicAccountHint.textContent = "";
  }, 2400);
}

function renderMusicAccountPanel() {
  const authStatus = getMusicAuthStatus();
  const provider = musicProviderConfig[authStatus.provider] || musicProviderConfig.qq;
  const isConnected = authStatus.status === "connected";
  const isExpired = authStatus.status === "expired";
  const statusCopy = isConnected ? `${provider.name}已连接` : isExpired ? `${provider.name}授权过期` : "未连接平台账号";

  if (musicProviderStatus) musicProviderStatus.textContent = statusCopy;
  if (musicAccountBadge) {
    musicAccountBadge.textContent = isConnected ? "已连接" : isExpired ? "已过期" : "未连接";
    musicAccountBadge.classList.toggle("is-offline", !isConnected);
  }
  if (musicAccountLogo) musicAccountLogo.textContent = provider.shortName;
  if (musicAccountTitle) {
    musicAccountTitle.textContent = isConnected ? `${provider.name} · ${authStatus.displayName}` : isExpired ? `${provider.name}需要重新授权` : "连接 QQ音乐账号";
  }
  if (musicAccountSubtitle) {
    musicAccountSubtitle.textContent = isConnected
      ? `${authStatus.maskedId} · ${authStatus.entitlement}`
      : isExpired
        ? "授权已过期，重新授权后可继续搜索平台曲库"
        : "首版优先支持 TME/酷狗链路；网易云音乐作为待接入预留";
  }
  if (authorizeMusicButton) {
    authorizeMusicButton.textContent = isExpired ? `重新授权${provider.name}` : "模拟授权 QQ音乐";
  }
  if (expireMusicButton) {
    expireMusicButton.disabled = !isConnected;
    expireMusicButton.setAttribute("aria-disabled", String(!isConnected));
  }
  if (disconnectMusicButton) {
    disconnectMusicButton.disabled = !isConnected && !isExpired;
    disconnectMusicButton.setAttribute("aria-disabled", String(!isConnected && !isExpired));
  }
  if (musicAccountLibraryLink) {
    musicAccountLibraryLink.href = `./content-library.html?device=${isOffline ? "offline" : "online"}&tab=platform`;
    musicAccountLibraryLink.textContent = isConnected ? "去平台曲库" : "去连接平台曲库";
  }
}

function updateMusicPlatformQuickEntry() {
  if (!musicPlatformQuickEntry) return;

  const isMusicMode = app.dataset.mode === "music";
  musicPlatformQuickEntry.hidden = !isMusicMode;
  if (!isMusicMode) return;

  const authStatus = getMusicAuthStatus();
  const provider = musicProviderConfig[authStatus.provider] || musicProviderConfig.qq;
  const isConnected = authStatus.status === "connected";
  const isExpired = authStatus.status === "expired";

  musicPlatformQuickEntry.href = `./content-library.html?device=${isOffline ? "offline" : "online"}&tab=platform`;
  if (musicPlatformQuickTitle) {
    musicPlatformQuickTitle.textContent = isConnected ? `${provider.name}已连接` : isExpired ? "音乐授权过期" : "连接音乐账号";
  }
  if (musicPlatformQuickSubtitle) {
    musicPlatformQuickSubtitle.textContent = isConnected
      ? isOffline
        ? "设备在线后可发送"
        : "去平台曲库"
      : isExpired
        ? "重新授权后可搜索"
        : "搜索QQ音乐/酷狗";
  }
}

function setPlayHistoryPanelOpen(isOpen) {
  if (!playHistoryPanel || !sideMenu) return;

  sideMenu.classList.toggle("is-history-open", isOpen);
  playHistoryPanel.classList.toggle("is-open", isOpen);
  playHistoryPanel.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    renderPlayHistory();
    requestAnimationFrame(() => closePlayHistoryButton?.focus());
  } else {
    showPlayHistoryHint("");
  }
}

function setMusicAccountPanelOpen(isOpen) {
  if (!musicAccountPanel || !sideMenu) return;

  sideMenu.classList.toggle("is-music-account-open", isOpen);
  musicAccountPanel.classList.toggle("is-open", isOpen);
  musicAccountPanel.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    renderMusicAccountPanel();
    requestAnimationFrame(() => closeMusicAccountButton?.focus());
  } else {
    showMusicAccountHint("");
  }
}

function openPlayHistoryPanel() {
  setMusicAccountPanelOpen(false);
  setPlayHistoryPanelOpen(true);
}

function closePlayHistoryPanel() {
  setPlayHistoryPanelOpen(false);
  menuActionButtons.forEach((button) => {
    button.classList.remove("is-selected");
  });
}

function openMusicAccountPanel() {
  setPlayHistoryPanelOpen(false);
  setMusicAccountPanelOpen(true);
}

function closeMusicAccountPanel() {
  setMusicAccountPanelOpen(false);
  menuActionButtons.forEach((button) => {
    button.classList.remove("is-selected");
  });
}

function createHistoryMetaItem(text) {
  const item = document.createElement("span");
  item.textContent = text;
  return item;
}

function renderPlayHistory() {
  if (!playHistoryList || !playHistoryEmpty) return;

  playHistoryList.replaceChildren();
  playHistoryEmpty.hidden = playHistoryRecords.length > 0;

  playHistoryRecords.forEach((record) => {
    const item = document.createElement("article");
    item.className = "history-record";
    item.setAttribute("role", "listitem");
    item.dataset.historyId = record.id;

    const head = document.createElement("div");
    head.className = "history-record-head";

    const titleBlock = document.createElement("div");
    titleBlock.className = "history-record-title";

    const title = document.createElement("p");
    title.textContent = record.title;
    titleBlock.append(title);

    const subtitle = document.createElement("small");
    subtitle.textContent = record.subtitle || record.audioLabel || playHistoryTypeLabels[record.type];
    titleBlock.append(subtitle);

    const badge = document.createElement("span");
    badge.className = `history-type history-type--${record.type}`;
    badge.textContent = playHistoryTypeLabels[record.type] || "播放内容";

    head.append(titleBlock, badge);

    const meta = document.createElement("div");
    meta.className = "history-record-meta";
    meta.append(
      createHistoryMetaItem(modes[record.mode]?.title || "故事模式"),
      createHistoryMetaItem(record.source || playHistoryTypeLabels[record.type]),
      createHistoryMetaItem(record.durationText || "--"),
      createHistoryMetaItem(formatHistoryCreatedAt(record.createdAt)),
    );

    const transcript = document.createElement("p");
    transcript.className = "history-record-transcript";
    transcript.textContent = record.transcript || record.audioLabel || "暂无文本，仅保留播放记录";

    const replayButton = document.createElement("button");
    replayButton.className = "history-replay-button";
    replayButton.type = "button";
    replayButton.textContent = isOffline ? "设备离线" : "再次播放";
    replayButton.disabled = isOffline;
    replayButton.setAttribute("aria-disabled", String(isOffline));
    replayButton.addEventListener("click", () => replayPlayHistoryRecord(record.id));

    item.append(head, meta, transcript, replayButton);
    playHistoryList.append(item);
  });
}

function addPlayHistoryRecord(type, details = {}) {
  const modeName = modes[details.mode] ? details.mode : app.dataset.mode || "story";
  const title = String(details.title || playHistoryTypeLabels[type] || "播放内容").trim();
  const record = normalizePlayHistoryRecord({
    id: createPlayHistoryId(type),
    type,
    title,
    subtitle: details.subtitle || "",
    mode: modeName,
    durationText: details.durationText || "--",
    createdAt: new Date().toISOString(),
    source: details.source || playHistoryTypeLabels[type],
    transcript: details.transcript || "",
    audioLabel: details.audioLabel || "",
    devicePayload: details.devicePayload || buildPlayContentPayload(type, title, modeName),
  });

  playHistoryRecords = [record, ...playHistoryRecords.filter((item) => item.id !== record.id)].slice(0, PLAY_HISTORY_MAX_RECORDS);
  savePlayHistoryRecords();
  renderPlayHistory();
}

function replayPlayHistoryRecord(recordId) {
  const record = playHistoryRecords.find((item) => item.id === recordId);
  if (!record) return;

  if (isOffline) {
    showPlayHistoryHint("设备离线，暂时不能再次播放");
    return;
  }

  lastFocusedElement = avatarButton;
  closeMenu();
  startSendToDevice({
    title: record.title,
    subtitle: record.subtitle || `${playHistoryTypeLabels[record.type]} · 再次播放`,
    sendingStage: "正在再次发送到宝宝投影灯",
    sendingHint: "请保持设备在线，内容马上开始播放",
    successTitle: "再次播放成功",
    successCopy: "已发送到投影灯，马上开始播放",
    skipHistory: true,
  });
}

function buildBrightnessPayload(intensity = deviceControlState.intensity, channels = null) {
  const channelValues = channels ? getSteadyChannelValues(channels) : getChannelValues(intensity);
  return createMcpPayload("prototype-brightness", "self.wby_rgb.set_channels", channelValues);
}

function buildLightPayload() {
  if (deviceControlState.lightEffect === "steady") {
    return [buildBrightnessPayload(deviceControlState.intensity, deviceControlState.steadyChannels)];
  }

  return [
    createMcpPayload("prototype-effect", "self.wby_rgb.set_effect", {
      effect: deviceControlState.lightEffect,
      speed_ms: deviceControlState.speedMs,
      intensity: deviceControlState.intensity,
    }),
    buildBrightnessPayload(),
  ];
}

function buildPrototypeDevicePayload(action = "state") {
  if (action === "all-off") {
    return [
      createMcpPayload("prototype-lights-off", "self.wby_rgb.off"),
      createMcpPayload("prototype-motor-stop", "self.motor.stop"),
    ];
  }

  if (action === "rotation-stop") {
    return createMcpPayload("prototype-motor-stop", "self.motor.stop");
  }

  const payloads = [];

  if (deviceControlState.lightsOn) {
    payloads.push(...buildLightPayload());
  } else {
    payloads.push(createMcpPayload("prototype-lights-off", "self.wby_rgb.off"));
  }

  if (deviceControlState.rotationOn) {
    payloads.push(
      createMcpPayload("prototype-motor-start", "self.motor.start"),
      createMcpPayload("prototype-motor-speed", "self.motor.adjust_speed", { speed: deviceControlState.rotationSpeed }),
    );
  } else {
    payloads.push(createMcpPayload("prototype-motor-stop", "self.motor.stop"));
  }

  return payloads;
}

function setLightPanelOpen(isOpen) {
  if (!lightControlPanel) return;

  lightControlPanel.classList.toggle("is-open", isOpen);
  lightControlPanel.setAttribute("aria-hidden", String(!isOpen));
}

function setRotationPanelOpen(isOpen) {
  if (!rotationControlPanel) return;

  rotationControlPanel.classList.toggle("is-open", isOpen);
  rotationControlPanel.setAttribute("aria-hidden", String(!isOpen));
}

function closeSceneControlPanel() {
  setLightPanelOpen(false);
  setRotationPanelOpen(false);
}

function updateDeviceControlUi() {
  const lightLabel = deviceControlState.lightsOn ? lightEffectLabels[deviceControlState.lightEffect] : "已关闭";
  const rotationLabel = deviceControlState.rotationOn ? rotationSpeedLabels[deviceControlState.rotationSpeed] : rotationSpeedLabels[0];
  const steadyChannels = normalizeSteadyChannels(deviceControlState.steadyChannels);

  app.dataset.lightScene = deviceControlState.lightsOn ? deviceControlState.lightEffect : "lights-off";
  app.dataset.rotationState = deviceControlState.rotationOn ? String(deviceControlState.rotationSpeed) : "stopped";

  lightEffectButtons.forEach((button) => {
    const isActive = deviceControlState.lightsOn && button.dataset.lightEffect === deviceControlState.lightEffect;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  rotationSpeedButtons.forEach((button) => {
    const isActive = button.dataset.rotationSpeed === (deviceControlState.rotationOn ? String(deviceControlState.rotationSpeed) : "0");
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (effectSpeedRange) effectSpeedRange.value = String(deviceControlState.speedMs);
  if (lightIntensityRange) lightIntensityRange.value = String(deviceControlState.intensity);
  if (steadyRedRange) steadyRedRange.value = String(steadyChannels.red);
  if (steadyYellowRange) steadyYellowRange.value = String(steadyChannels.yellow);
  if (steadyBlueRange) steadyBlueRange.value = String(steadyChannels.blue);
  if (effectSpeedValue) effectSpeedValue.textContent = `${deviceControlState.speedMs}ms`;
  if (lightIntensityValue) lightIntensityValue.textContent = `${deviceControlState.intensity}%`;
  if (steadyRedValue) steadyRedValue.textContent = `${steadyChannels.red}%`;
  if (steadyYellowValue) steadyYellowValue.textContent = `${steadyChannels.yellow}%`;
  if (steadyBlueValue) steadyBlueValue.textContent = `${steadyChannels.blue}%`;
  if (lightQuickValue) lightQuickValue.textContent = lightLabel;
  if (rotationQuickValue) rotationQuickValue.textContent = rotationLabel;
  if (lightModeStatus) lightModeStatus.textContent = lightLabel;
  if (projectionMotionStatus) projectionMotionStatus.textContent = rotationLabel;

  if (lightPanelHint) {
    if (!deviceControlState.lightsOn) {
      lightPanelHint.textContent = "灯光已关闭，可点击开启场景效果恢复当前模式默认值";
    } else if (deviceControlState.lightEffect === "steady") {
      lightPanelHint.textContent = "当前为长亮，可分别调节红黄蓝亮度";
    } else {
      lightPanelHint.textContent = `当前为${lightLabel}，亮度 ${deviceControlState.intensity}%`;
    }
  }
  if (rotationPanelHint) {
    rotationPanelHint.textContent = deviceControlState.rotationOn ? `当前投影旋转为${rotationLabel}` : "投影旋转已停止，灯光保持当前状态";
  }

  lightSceneButton?.classList.toggle("is-on", deviceControlState.lightsOn);
  rotationControlButton?.classList.toggle("is-on", deviceControlState.rotationOn);
  sceneEffectOnButton?.classList.toggle("is-on", deviceControlState.lightsOn && deviceControlState.rotationOn);
  sceneEffectOffButton?.classList.toggle("is-on", !deviceControlState.lightsOn && !deviceControlState.rotationOn);
}

function applyModeDeviceDefaults(modeName = app.dataset.mode, options = {}) {
  const defaults = getModeDeviceDefault(modeName);

  deviceControlState = {
    ...deviceControlState,
    lightsOn: true,
    lightEffect: defaults.lightEffect,
    speedMs: defaults.speedMs,
    intensity: defaults.intensity,
    steadyChannels: getSteadyChannelsFromIntensity(defaults.intensity),
    rotationOn: true,
    rotationSpeed: defaults.rotationSpeed,
  };
  deviceControlState.lastPayload = buildPrototypeDevicePayload();
  updateDeviceControlUi();

  if (!options.silent) {
    showControlToast(options.message || defaults.toast);
  }
}

function openLightControlPanel(event) {
  event?.stopPropagation();
  setDeviceMenuOpen(false);
  closeVoiceReviewPanel(false);
  closeMenu();
  setRotationPanelOpen(false);
  setLightPanelOpen(true);
}

function openRotationControlPanel(event) {
  event?.stopPropagation();
  setDeviceMenuOpen(false);
  closeVoiceReviewPanel(false);
  closeMenu();
  setLightPanelOpen(false);
  setRotationPanelOpen(true);
}

function updateLightEffect(effectName) {
  if (!lightEffectLabels[effectName] || isOffline) return;

  deviceControlState = {
    ...deviceControlState,
    lightsOn: true,
    lightEffect: effectName,
    steadyChannels:
      effectName === "steady"
        ? normalizeSteadyChannels(deviceControlState.steadyChannels, deviceControlState.intensity)
        : deviceControlState.steadyChannels,
  };
  deviceControlState.lastPayload = buildPrototypeDevicePayload();
  updateDeviceControlUi();
  showControlToast(`已切换${lightEffectLabels[effectName]}`);
}

function updateEffectSpeed(value) {
  if (isOffline) return;

  deviceControlState = {
    ...deviceControlState,
    lightsOn: true,
    speedMs: Math.round(clampNumber(value, 50, 2000, 800)),
  };
  deviceControlState.lastPayload = buildPrototypeDevicePayload();
  updateDeviceControlUi();
}

function updateLightIntensity(value) {
  if (isOffline) return;

  const intensity = Math.round(clampNumber(value, 1, 100, 65));
  deviceControlState = {
    ...deviceControlState,
    lightsOn: true,
    intensity,
    steadyChannels:
      deviceControlState.lightEffect === "steady"
        ? getSteadyChannelsFromIntensity(intensity)
        : deviceControlState.steadyChannels,
  };
  deviceControlState.lastPayload =
    deviceControlState.lightEffect === "steady"
      ? buildBrightnessPayload(deviceControlState.intensity, deviceControlState.steadyChannels)
      : buildBrightnessPayload(deviceControlState.intensity);
  updateDeviceControlUi();
}

function updateSteadyChannel(channelName, value) {
  if (isOffline || !["red", "yellow", "blue"].includes(channelName)) return;

  const steadyChannels = normalizeSteadyChannels(deviceControlState.steadyChannels);
  steadyChannels[channelName] = Math.round(clampNumber(value, 0, 100, steadyChannels[channelName]));
  deviceControlState = {
    ...deviceControlState,
    lightsOn: true,
    lightEffect: "steady",
    steadyChannels,
    intensity: getSteadyChannelAverage(steadyChannels),
  };
  deviceControlState.lastPayload = buildBrightnessPayload(deviceControlState.intensity, steadyChannels);
  updateDeviceControlUi();
}

function updateRotationSpeed(speed) {
  if (isOffline) return;

  const numericSpeed = Math.round(clampNumber(speed, 0, 3, 1));
  deviceControlState = {
    ...deviceControlState,
    rotationOn: numericSpeed > 0,
    rotationSpeed: numericSpeed > 0 ? numericSpeed : deviceControlState.rotationSpeed,
  };
  deviceControlState.lastPayload = numericSpeed > 0 ? buildPrototypeDevicePayload() : buildPrototypeDevicePayload("rotation-stop");
  updateDeviceControlUi();
  showControlToast(numericSpeed > 0 ? `投影旋转已切换为${rotationSpeedLabels[numericSpeed]}` : "投影旋转已停止");
}

function stopProjectionRotation() {
  updateRotationSpeed(0);
}

function turnOffSceneEffects() {
  if (isOffline) return;

  deviceControlState = {
    ...deviceControlState,
    lightsOn: false,
    rotationOn: false,
  };
  deviceControlState.lastPayload = buildPrototypeDevicePayload("all-off");
  updateDeviceControlUi();
  showControlToast("场景效果已关闭");
}

function restoreSceneEffects() {
  if (isOffline) return;

  applyModeDeviceDefaults(app.dataset.mode, { message: "已开启当前模式场景效果" });
}

function stopDevicePlayback() {
  showControlToast("已停止播放");
}

function formatVoiceTime(durationMs) {
  const totalSeconds = Math.max(0, Math.floor(durationMs / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function setVoiceBadge(text) {
  if (voiceRecordBadge) {
    voiceRecordBadge.textContent = text;
  }
}

function setVoicePanelOpen(isOpen) {
  if (!voiceReviewPanel) return;

  voiceReviewPanel.classList.toggle("is-open", isOpen);
  voiceReviewPanel.setAttribute("aria-hidden", String(!isOpen));
}

function updateVoiceTimer() {
  const durationNode = document.getElementById("voiceDuration") || voiceDuration;
  if (!durationNode) return;

  const elapsed = voiceStartedAt ? Date.now() - voiceStartedAt : voiceDurationMs;
  durationNode.textContent = formatVoiceTime(elapsed);
  setVoiceBadge(formatVoiceTime(elapsed));
}

function clearVoiceTimers() {
  clearTimeout(voiceArmTimer);
  clearInterval(voiceTimer);
  clearTimeout(voiceMaxTimer);
  voiceArmTimer = null;
  voiceTimer = null;
  voiceMaxTimer = null;
}

function clearVoicePlayback() {
  if (voicePlayback) {
    voicePlayback.pause();
    voicePlayback.removeAttribute("src");
    voicePlayback.load();
  }

  if (voiceUrl) {
    URL.revokeObjectURL(voiceUrl);
    voiceUrl = "";
  }

  voiceBlob = null;
  if (voicePlayButton) {
    voicePlayButton.textContent = "试听";
    voicePlayButton.disabled = true;
  }
  if (sendVoiceButton) {
    sendVoiceButton.disabled = true;
  }
}

function resetVoiceUi() {
  clearVoiceTimers();
  isVoiceArming = false;
  isVoiceRecording = false;
  isVoiceKeyboardActive = false;
  voiceButton?.classList.remove("is-arming", "is-recording");
  setVoiceBadge("按住");
}

function closeVoiceReviewPanel(clearRecording = false) {
  setVoicePanelOpen(false);
  voiceReviewPanel?.classList.remove("is-recording", "is-recorded");

  if (clearRecording) {
    clearVoicePlayback();
    voiceDurationMs = 0;
    const durationNode = document.getElementById("voiceDuration") || voiceDuration;
    if (durationNode) {
      durationNode.textContent = "00:00";
    }
  }
}

function setVoicePanelRecording(hint = "松开结束录制") {
  if (!voiceReviewPanel) return;

  voiceReviewPanel.classList.add("is-recording");
  voiceReviewPanel.classList.remove("is-recorded");
  voicePanelTitle.textContent = "正在录音";
  voicePanelHint.innerHTML = `${hint} · <span id="voiceDuration">00:00</span>`;
  setVoicePanelOpen(true);
}

function writeWavText(view, offset, text) {
  for (let index = 0; index < text.length; index += 1) {
    view.setUint8(offset + index, text.charCodeAt(index));
  }
}

function createPrototypeVoiceBlob(durationMs) {
  const sampleRate = 16000;
  const seconds = Math.max(1, Math.min(60, Math.ceil(durationMs / 1000)));
  const sampleCount = sampleRate * seconds;
  const dataSize = sampleCount * 2;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  writeWavText(view, 0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeWavText(view, 8, "WAVE");
  writeWavText(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeWavText(view, 36, "data");
  view.setUint32(40, dataSize, true);

  for (let index = 0; index < sampleCount; index += 1) {
    const time = index / sampleRate;
    const envelope = Math.min(1, index / 1400, (sampleCount - index) / 1400);
    const pulse = 0.58 + 0.42 * Math.sin(2 * Math.PI * 2.2 * time);
    const tone = Math.sin(2 * Math.PI * 440 * time) * 0.12 + Math.sin(2 * Math.PI * 660 * time) * 0.05;
    const sample = Math.max(-1, Math.min(1, tone * pulse * envelope));
    view.setInt16(44 + index * 2, sample * 32767, true);
  }

  return new Blob([view], { type: "audio/wav" });
}

function createPrototypeAiAudioBlob(durationMs) {
  return createPrototypeVoiceBlob(durationMs);
}

function beginVoiceRecording() {
  if (!voiceButton || isOffline) return;

  isVoiceArming = false;
  isVoiceRecording = true;
  voiceButton.classList.remove("is-arming");
  voiceButton.classList.add("is-recording");
  setVoiceBadge("00:00");
  closeBrightnessPopover();
  setDeviceMenuOpen(false);
  closeMenu();
  voiceStartedAt = Date.now();
  voiceDurationMs = 0;
  clearVoicePlayback();
  setVoicePanelRecording();
  voiceTimer = setInterval(updateVoiceTimer, 250);
  voiceMaxTimer = setTimeout(() => {
    stopVoiceRecording();
    showControlToast("已达到 60 秒上限");
  }, MAX_VOICE_DURATION);
  updateVoiceTimer();
}

function cancelVoiceArming(showHint = false) {
  if (!isVoiceArming) return;

  clearTimeout(voiceArmTimer);
  voiceArmTimer = null;
  isVoiceArming = false;
  isVoiceKeyboardActive = false;
  voiceButton?.classList.remove("is-arming");
  setVoiceBadge("按住");

  if (showHint) {
    showControlToast("长按 1.5 秒开始录音");
  }
}

function armVoiceRecording(event) {
  if (!voiceButton || voiceButton.disabled || isOffline) return;
  if (event?.button !== undefined && event.button !== 0) return;
  if (isVoiceArming || isVoiceRecording) return;

  event?.preventDefault();
  closeVoiceReviewPanel(false);
  closeBrightnessPopover();
  closeSceneControlPanel();
  setDeviceMenuOpen(false);
  closeMenu();
  isVoiceArming = true;
  voiceButton.classList.add("is-arming");
  setVoiceBadge("1.5s");
  voiceArmTimer = setTimeout(beginVoiceRecording, VOICE_HOLD_DELAY);

  try {
    if (event?.pointerId !== undefined) {
      voiceButton.setPointerCapture(event.pointerId);
    }
  } catch (error) {
    // Some browsers refuse pointer capture on synthetic or cancelled events.
  }
}

function stopVoiceRecording(event) {
  if (!isVoiceArming && !isVoiceRecording) return;

  event?.preventDefault();

  if (isVoiceArming) {
    cancelVoiceArming(true);
    return;
  }

  voiceDurationMs = Date.now() - voiceStartedAt;
  completeVoiceRecording();
}

function completeVoiceRecording() {
  clearVoiceTimers();
  voiceButton?.classList.remove("is-arming", "is-recording");
  setVoiceBadge("按住");
  isVoiceArming = false;
  isVoiceRecording = false;
  isVoiceKeyboardActive = false;

  if (!voiceDurationMs && voiceStartedAt) {
    voiceDurationMs = Date.now() - voiceStartedAt;
  }

  if (voiceDurationMs < MIN_VOICE_DURATION) {
    closeVoiceReviewPanel(true);
    showControlToast("录音时间太短");
    return;
  }

  voiceBlob = createPrototypeVoiceBlob(voiceDurationMs);
  if (voiceUrl) {
    URL.revokeObjectURL(voiceUrl);
  }
  voiceUrl = URL.createObjectURL(voiceBlob);

  if (voicePlayback) {
    voicePlayback.src = voiceUrl;
    voicePlayback.controls = true;
  }

  voiceReviewPanel?.classList.remove("is-recording");
  voiceReviewPanel?.classList.add("is-recorded");
  setVoicePanelOpen(true);
  voicePanelTitle.textContent = "录音已完成";
  voicePanelHint.innerHTML = `共 <span id="voiceDuration">${formatVoiceTime(voiceDurationMs)}</span>，可以试听后发送`;
  if (voicePlayButton) {
    voicePlayButton.textContent = "试听";
    voicePlayButton.disabled = false;
  }
  if (sendVoiceButton) {
    sendVoiceButton.disabled = false;
    sendVoiceButton.focus();
  }
}

async function toggleVoicePlayback() {
  if (!voicePlayback?.src) return;

  try {
    if (voicePlayback.paused) {
      await voicePlayback.play();
      voicePlayButton.textContent = "暂停";
    } else {
      voicePlayback.pause();
      voicePlayButton.textContent = "试听";
    }
  } catch (error) {
    showControlToast("录音暂时无法播放");
  }
}

function dismissVoiceReviewPanel() {
  voicePlayback?.pause();
  closeVoiceReviewPanel(true);
  resetVoiceUi();
  voiceButton?.focus();
}

function sendVoiceToDevice() {
  if (!voiceBlob || voiceDurationMs < MIN_VOICE_DURATION) {
    showControlToast("请先完成一段录音");
    return;
  }

  const durationText = formatVoiceTime(voiceDurationMs);
  const modeName = app.dataset.mode || "story";
  voicePlayback?.pause();
  closeVoiceReviewPanel(true);
  lastFocusedElement = voiceButton;
  startSendToDevice({
    title: "宝宝语音留言",
    subtitle: `录音 ${durationText} · 已发送到设备`,
    sendingStage: "正在发送语音到宝宝投影灯",
    sendingHint: "请保持设备在线，语音马上播放",
    successTitle: "语音发送成功",
    successCopy: "宝宝语音留言已发送到投影灯，马上开始播放",
    historyOnSuccess: () =>
      addPlayHistoryRecord("voice", {
        title: "宝宝语音留言",
        subtitle: `录音 ${durationText} · 已发送到设备`,
        mode: modeName,
        durationText,
        source: "语音留言",
        transcript: "",
        audioLabel: "家长语音录音",
        devicePayload: buildPlayContentPayload("voice", "宝宝语音留言", modeName),
      }),
  });
}

function clearModeEffects() {
  if (!modeEffects) return;

  modeEffects.replaceChildren();
}

function createModeEffectItem(effect) {
  const item = document.createElement("span");
  item.className = `mode-effect mode-effect--${effect.type}`;
  item.textContent = effect.symbol;
  item.style.setProperty("--x", effect.x);
  item.style.setProperty("--y", effect.y);
  item.style.setProperty("--size", effect.size);
  item.style.setProperty("--delay", effect.delay);
  item.style.setProperty("--duration", effect.duration);
  item.style.setProperty("--effect-opacity", effect.opacity);
  item.style.setProperty("--drift-y", effect.drift);
  item.style.setProperty("--drift-x", effect.driftX || "0px");
  item.style.setProperty("--spin", effect.spin || "0deg");
  return item;
}

function renderModeEffects(modeName) {
  if (!modeEffects) return;

  const effects = modeEffectsConfig[modeName] || modeEffectsConfig.story;
  clearModeEffects();
  modeEffects.append(...effects.map(createModeEffectItem));
}

function setModeBackground(background, shouldAnimate) {
  if (!sceneBgNext || !shouldAnimate) {
    sceneBg.style.backgroundImage = `url("${background}")`;
    sceneBgNext?.classList.remove("is-visible");
    sceneBg.classList.remove("is-dimming");
    return;
  }

  clearTimeout(modeBackgroundTimer);
  sceneBgNext.style.backgroundImage = `url("${background}")`;
  sceneBgNext.classList.remove("is-visible");
  sceneBgNext.offsetWidth;
  sceneBgNext.classList.add("is-visible");
  sceneBg.classList.add("is-dimming");
  modeBackgroundTimer = setTimeout(() => {
    sceneBg.style.backgroundImage = `url("${background}")`;
    sceneBgNext.classList.remove("is-visible");
    sceneBg.classList.remove("is-dimming");
  }, MODE_BACKGROUND_TRANSITION_MS);
}

function pulseModeCard(modeName, className = "is-reselected") {
  const card = document.querySelector(`.mode-card[data-mode="${modeName}"]`);
  if (!card) return;

  clearTimeout(modeCardPulseTimer);
  document.querySelectorAll(".mode-card").forEach((item) => {
    item.classList.remove("is-just-selected", "is-reselected");
  });
  card.offsetWidth;
  card.classList.add(className);
  modeCardPulseTimer = setTimeout(() => {
    document.querySelectorAll(".mode-card").forEach((item) => {
      item.classList.remove("is-just-selected", "is-reselected");
    });
  }, MODE_CONTENT_TRANSITION_MS);
}

function triggerModeSwitchMotion(modeName) {
  clearTimeout(modeTransitionTimer);
  app.classList.remove("is-mode-switching", "is-mode-entering");
  app.offsetWidth;
  app.classList.add("is-mode-switching");
  requestAnimationFrame(() => {
    app.classList.add("is-mode-entering");
  });
  modeTransitionTimer = setTimeout(() => {
    app.classList.remove("is-mode-switching", "is-mode-entering");
  }, MODE_CONTENT_TRANSITION_MS);
  pulseModeCard(modeName, "is-just-selected");
}

function setActiveMode(modeName) {
  const mode = modes[modeName];
  if (!mode) return;

  const previousMode = app.dataset.mode;
  const isSameMode = hasRenderedMode && previousMode === modeName;

  if (isSameMode) {
    pulseModeCard(modeName);
    showControlToast(`当前已是${mode.title}`);
    return;
  }

  app.dataset.mode = modeName;
  setModeBackground(mode.background, hasRenderedMode);
  modeSymbol.textContent = mode.symbol;
  modeTitle.textContent = mode.title;
  modeSubtitle.textContent = mode.subtitle;
  playTitle.textContent = mode.playTitle;
  playSubtitle.textContent = mode.playSubtitle;
  aiPrompt.textContent = mode.prompt;
  renderModeEffects(modeName);

  document.querySelectorAll(".mode-card").forEach((card) => {
    card.classList.toggle("is-active", card.dataset.mode === modeName);
  });

  document.querySelectorAll(".page-dots span").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === mode.dot);
  });

  applyModeDeviceDefaults(modeName, { silent: !hasRenderedMode });
  updateMusicPlatformQuickEntry();

  if (hasRenderedMode) {
    triggerModeSwitchMotion(modeName);
  }

  hasRenderedMode = true;
}

function openMenu() {
  setDeviceMenuOpen(false);
  closeBrightnessPopover();
  closeSceneControlPanel();
  closeVoiceReviewPanel(false);
  setPlayHistoryPanelOpen(false);
  setMusicAccountPanelOpen(false);
  renderMusicAccountPanel();
  updateMusicPlatformQuickEntry();
  app.classList.add("menu-open");
  sideMenu.setAttribute("aria-hidden", "false");
  avatarButton.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  setPlayHistoryPanelOpen(false);
  setMusicAccountPanelOpen(false);
  menuActionButtons.forEach((button) => {
    button.classList.remove("is-selected");
  });
  app.classList.remove("menu-open");
  sideMenu.setAttribute("aria-hidden", "true");
  avatarButton.setAttribute("aria-expanded", "false");
}

function selectMenuAction(actionName) {
  menuActionButtons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.menuAction === actionName);
  });

  if (actionName === "play-history") {
    openPlayHistoryPanel();
    return;
  }

  if (actionName === "music-account") {
    openMusicAccountPanel();
    return;
  }

  setPlayHistoryPanelOpen(false);
  setMusicAccountPanelOpen(false);
}

function getActiveMode() {
  return modes[app.dataset.mode] || modes.story;
}

function pickRandomPlayItem(modeName, excludeTitle) {
  const options = getActiveMode().playOptions || modes[modeName]?.playOptions || modes.story.playOptions;
  const availableOptions = options.filter((item) => item.title !== excludeTitle);
  const candidates = availableOptions.length ? availableOptions : options;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function clearRandomPreview() {
  if (randomPreviewPlayback) {
    randomPreviewPlayback.pause();
    randomPreviewPlayback.removeAttribute("src");
    randomPreviewPlayback.load();
  }

  if (randomPreviewUrl) {
    URL.revokeObjectURL(randomPreviewUrl);
    randomPreviewUrl = "";
  }

  if (randomPreviewButton) {
    randomPreviewButton.textContent = "试听";
    randomPreviewButton.disabled = !currentRandomItem;
  }
}

async function toggleRandomPreviewPlayback() {
  if (!currentRandomItem || !randomPreviewPlayback || !randomPreviewButton) return;

  try {
    if (randomPreviewPlayback.paused) {
      if (!randomPreviewPlayback.src) {
        const previewBlob = createPrototypeAiAudioBlob(RANDOM_PREVIEW_DURATION_MS);
        randomPreviewUrl = URL.createObjectURL(previewBlob);
        randomPreviewPlayback.src = randomPreviewUrl;
        randomPreviewPlayback.load();
      }
      await randomPreviewPlayback.play();
      randomPreviewButton.textContent = "暂停";
    } else {
      randomPreviewPlayback.pause();
      randomPreviewButton.textContent = "试听";
    }
  } catch (error) {
    randomPreviewButton.textContent = "试听";
    showControlToast("试听暂时无法播放");
  }
}

function showModalPanel(panelName) {
  if (!appModal) return;

  currentModalPanel = panelName;
  appModal.dataset.panel = panelName;
  appModal.setAttribute("aria-labelledby", modalTitleIds[panelName] || "");

  appModal.querySelectorAll(".modal-panel").forEach((panel) => {
    const isActive = panel.dataset.panel === panelName;
    panel.classList.toggle("is-active", isActive);
    panel.setAttribute("aria-hidden", String(!isActive));
  });
}

function openModal(panelName, triggerElement) {
  if (!appModal || !modalBackdrop) return;

  closeMenu();
  closeSceneControlPanel();
  closeVoiceReviewPanel(false);
  lastFocusedElement = triggerElement || document.activeElement;
  showModalPanel(panelName);
  app.classList.add("modal-open");
  appModal.setAttribute("aria-hidden", "false");
  modalBackdrop.setAttribute("aria-hidden", "false");

  requestAnimationFrame(() => {
    const focusTarget = appModal.querySelector(".modal-panel.is-active textarea, .modal-panel.is-active button") || appModal;
    focusTarget.focus();
  });
}

function getTranscriptModeName() {
  const mode = modes[app.dataset.mode] || modes.story;
  return mode.title.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+/, "").trim() || "故事模式";
}

function getTranscriptTopic(prompt) {
  const source = prompt.replace(/\s+/g, " ").trim() || "一段温暖的睡前陪伴";
  return source.length > 20 ? `${source.slice(0, 20)}...` : source;
}

function buildPrototypeTranscript(prompt, version = 0) {
  const topic = getTranscriptTopic(prompt);
  const modeName = getTranscriptModeName();
  const variants = [
    `开场：今晚的小投影灯亮起来啦，我们要听的是“${topic}”。\n\n第一段：宝宝先深呼吸一下，看着墙上的小星星慢慢变亮。故事里的小伙伴也准备出发，它带着一点勇气、一点好奇，还有一颗想回家的温柔心。\n\n第二段：路上有轻轻的风、会发光的云，还有一扇只为好孩子打开的小门。每走一步，小伙伴都会想起宝宝的笑声，于是它不害怕了。\n\n结尾：最后，星星把路照亮，月亮把晚安送到枕边。小伙伴找到答案，也把一个甜甜的梦留给宝宝。晚安，我们明天再继续。`,
    `开场：现在进入${modeName}，这次的主题是“${topic}”。\n\n第一段：灯光轻轻转动，像把房间变成一个小小舞台。宝宝可以闭上眼睛，听见远处有一串暖暖的脚步声，正朝着月亮的方向走来。\n\n第二段：它遇见会唱歌的小路、会眨眼的窗户，还有愿意分享光芒的小星星。每一个朋友都说，慢慢来，最好的答案会在安静里出现。\n\n结尾：当最后一束光落在被角上，故事也轻轻停下。愿宝宝带着这份安心，睡进一个软软的好梦里。`,
    `开场：投影灯收到宝宝的愿望啦，这段音频会围绕“${topic}”展开。\n\n第一段：我们先把声音放轻，把心情放慢。想象一只小小的光点从天花板出发，绕过星河，来到宝宝身边。\n\n第二段：光点讲了一个秘密：勇敢不是跑得最快，而是在想念家的时候，还记得向前走一点点。宝宝听着听着，也会发现自己心里有一盏亮亮的小灯。\n\n结尾：现在，小灯陪宝宝安静下来。故事到这里先说晚安，剩下的美梦，就交给月亮继续播放。`,
  ];

  return variants[version % variants.length];
}

function syncTranscriptPreview() {
  if (generatedTranscriptInput) {
    generatedTranscriptInput.value = generatedTranscript;
  }
  if (aiTranscriptText) {
    aiTranscriptText.textContent = confirmedTranscript || generatedTranscript || "确认文案后会显示在这里。";
  }
}

function getTranscriptForAudio() {
  return confirmedTranscript.trim() || generatedTranscript.trim() || generatedPrompt.trim();
}

function getGeneratedAudioTitle() {
  const source = getTranscriptForAudio();
  return source.length > 12 ? `${source.slice(0, 12)}…` : source || "AI 内容";
}

function getGeneratedPromptPreview() {
  const source = getTranscriptForAudio();
  return source.length > 36 ? `音频文本：${source.slice(0, 36)}…` : `音频文本：${source || "AI 创作内容"}`;
}

function getAiPlayButtonIdleText() {
  if (aiAudioState === "stream-complete") return "播放试听";
  if (aiAudioState === "streaming" && aiStreamedDurationMs > 0) return "试听片段";
  return "等待音频流";
}

function setAiAudioState(state) {
  aiAudioState = state;
  aiAudioCard?.setAttribute("data-stream-state", state);
}

function setAiAudioProgress(durationMs) {
  aiStreamedDurationMs = Math.max(0, Math.min(AI_AUDIO_DURATION_MS, durationMs));
  const progress = Math.round((aiStreamedDurationMs / AI_AUDIO_DURATION_MS) * 100);

  if (aiAudioProgressBar) {
    aiAudioProgressBar.style.width = `${progress}%`;
  }
  if (aiAudioCurrentTime) {
    aiAudioCurrentTime.textContent = formatVoiceTime(aiStreamedDurationMs);
  }
  if (aiAudioDurationTime) {
    aiAudioDurationTime.textContent = formatVoiceTime(AI_AUDIO_DURATION_MS);
  }
}

function stopGeneratedAudioPlayback() {
  if (!aiAudioPlayback) return;

  aiAudioPlayback.pause();
  aiAudioPlayback.currentTime = 0;
  if (playGeneratedAudioButton) {
    playGeneratedAudioButton.textContent = getAiPlayButtonIdleText();
  }
}

function revokeAiAudioUrl() {
  if (!aiAudioUrl) return;

  URL.revokeObjectURL(aiAudioUrl);
  aiAudioUrl = "";
}

function loadAiAudioPlaybackBlob(blob) {
  if (!aiAudioPlayback || !blob) return;

  aiAudioPlayback.pause();
  revokeAiAudioUrl();
  aiAudioUrl = URL.createObjectURL(blob);
  aiAudioPlayback.src = aiAudioUrl;
  aiAudioPlayback.load();
}

function updateAiAudioTime() {
  if (!aiAudioPlayback || aiAudioState !== "stream-complete") return;

  const duration = Number.isFinite(aiAudioPlayback.duration) ? aiAudioPlayback.duration : AI_AUDIO_DURATION_MS / 1000;
  const current = Number.isFinite(aiAudioPlayback.currentTime) ? aiAudioPlayback.currentTime : 0;
  const progress = duration > 0 ? Math.min(100, Math.round((current / duration) * 100)) : 100;

  if (aiAudioProgressBar) {
    aiAudioProgressBar.style.width = `${progress}%`;
  }
  if (aiAudioCurrentTime) {
    aiAudioCurrentTime.textContent = formatVoiceTime(current * 1000);
  }
  if (aiAudioDurationTime) {
    aiAudioDurationTime.textContent = formatVoiceTime(duration * 1000);
  }
}

function updateAiAudioCopy(statusText) {
  if (aiAudioTitle) {
    aiAudioTitle.textContent = getGeneratedAudioTitle();
    aiAudioTitle.title = getTranscriptForAudio();
  }
  if (aiAudioPromptPreview) {
    aiAudioPromptPreview.textContent = getGeneratedPromptPreview();
    aiAudioPromptPreview.title = `音频文本：${getTranscriptForAudio()}`;
  }
  if (aiAudioStreamStatus) {
    aiAudioStreamStatus.textContent = statusText;
  }
  syncTranscriptPreview();
}

function clearAiAudioPreview(resetPrompt = false) {
  clearInterval(aiStreamTimer);
  aiStreamTimer = null;
  aiAudioDurationMs = 0;
  aiStreamedDurationMs = 0;
  setAiAudioState("idle");

  if (aiAudioPlayback) {
    aiAudioPlayback.pause();
    aiAudioPlayback.removeAttribute("src");
    aiAudioPlayback.load();
  }
  revokeAiAudioUrl();

  aiAudioBlob = null;
  setAiAudioProgress(0);
  if (aiAudioTitle) {
    aiAudioTitle.textContent = "AI 内容正在生成";
    aiAudioTitle.removeAttribute("title");
  }
  if (aiAudioPromptPreview) {
    aiAudioPromptPreview.textContent = "音频流准备开始传输";
    aiAudioPromptPreview.removeAttribute("title");
  }
  if (aiAudioStreamStatus) {
    aiAudioStreamStatus.textContent = "正在等待后端开始传输音频流";
  }
  syncTranscriptPreview();
  if (playGeneratedAudioButton) {
    playGeneratedAudioButton.textContent = "等待音频流";
    playGeneratedAudioButton.disabled = true;
  }
  if (sendGeneratedAudioButton) {
    sendGeneratedAudioButton.disabled = true;
  }

  if (resetPrompt) {
    generatedPrompt = "";
    generatedTranscript = "";
    confirmedTranscript = "";
    transcriptVersion = 0;
    if (generateInput) {
      generateInput.value = "";
    }
    if (generatedTranscriptInput) {
      generatedTranscriptInput.value = "";
    }
    if (transcriptError) {
      transcriptError.textContent = "";
    }
    syncTranscriptPreview();
  }
}

function clearGenerateSimulation(options = {}) {
  const { resetAudio = true, resetPrompt = false } = options;

  clearTimeout(generateTimer);
  clearInterval(loadingStageTimer);
  clearInterval(aiStreamTimer);
  generateTimer = null;
  loadingStageTimer = null;
  aiStreamTimer = null;
  generateButton?.classList.remove("is-thinking");
  if (submitGenerateButton) {
    submitGenerateButton.disabled = false;
  }
  if (resetAudio) {
    clearAiAudioPreview(resetPrompt);
  } else if (resetPrompt) {
    generatedPrompt = "";
    if (generateInput) {
      generateInput.value = "";
    }
  }
}

function clearSendSimulation() {
  clearTimeout(sendTimer);
  sendTimer = null;
}

function completeSendToDevice() {
  clearSendSimulation();

  if (pendingSendItem) {
    playTitle.textContent = pendingSendItem.title;
    playSubtitle.textContent = pendingSendItem.subtitle;
    if (!pendingSendItem.skipHistory && typeof pendingSendItem.historyOnSuccess === "function") {
      pendingSendItem.historyOnSuccess();
    }
  }

  successModalTitle.textContent = pendingSendItem?.successTitle || "发送成功";
  successCopy.textContent = pendingSendItem?.successCopy || "内容已发送到宝宝投影灯，马上开始播放";
  showModalPanel("success");
  finishGenerateButton.focus();
}

function startSendToDevice(item) {
  pendingSendItem = item;
  clearRandomPreview();
  clearGenerateSimulation();
  clearSendSimulation();
  sendingStage.textContent = item?.sendingStage || "正在发送到宝宝投影灯";
  sendingHint.textContent = item?.sendingHint || "请保持设备在线，马上就好";
  app.classList.add("modal-open");
  appModal.setAttribute("aria-hidden", "false");
  modalBackdrop.setAttribute("aria-hidden", "false");
  showModalPanel("sending");
  appModal.focus();
  sendTimer = setTimeout(completeSendToDevice, 1400);
}

function closeModal() {
  if (currentModalPanel === "loading" || currentModalPanel === "sending") return;

  const shouldResetGenerate = currentModalPanel === "generate" || currentModalPanel === "text-preview" || currentModalPanel === "audio-preview";
  clearRandomPreview();
  clearGenerateSimulation({ resetAudio: true, resetPrompt: shouldResetGenerate });
  clearSendSimulation();
  app.classList.remove("modal-open");
  appModal?.setAttribute("aria-hidden", "true");
  modalBackdrop?.setAttribute("aria-hidden", "true");
  if (generateError) {
    generateError.textContent = "";
  }

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function refreshRandomPlayCandidate() {
  clearRandomPreview();
  currentRandomItem = pickRandomPlayItem(app.dataset.mode, currentRandomItem?.title || playTitle.textContent);
  randomThemeTitle.textContent = currentRandomItem.title;
  if (randomThemeSubtitle) {
    randomThemeSubtitle.textContent = currentRandomItem.subtitle;
  }
  if (randomPreviewButton) {
    randomPreviewButton.disabled = false;
  }
}

function openRandomPlayModal(event) {
  clearRandomPreview();
  pendingSendItem = null;
  currentRandomItem = pickRandomPlayItem(app.dataset.mode, playTitle.textContent);
  randomThemeTitle.textContent = currentRandomItem.title;
  if (randomThemeSubtitle) {
    randomThemeSubtitle.textContent = currentRandomItem.subtitle;
  }
  if (randomPreviewButton) {
    randomPreviewButton.disabled = false;
  }
  openModal("random", event.currentTarget);
}

function confirmRandomPlay() {
  if (!currentRandomItem) return;

  const item = { ...currentRandomItem };
  const modeName = app.dataset.mode || "story";
  clearRandomPreview();
  startSendToDevice({
    ...item,
    historyOnSuccess: () =>
      addPlayHistoryRecord("random", {
        title: item.title,
        subtitle: item.subtitle,
        mode: modeName,
        durationText: formatVoiceTime(RANDOM_PREVIEW_DURATION_MS),
        source: "随机播放",
        transcript: "",
        audioLabel: "随机主题片段",
        devicePayload: buildPlayContentPayload("random", item.title, modeName),
      }),
  });
}

function openGenerateModal(event) {
  clearGenerateSimulation({ resetAudio: true, resetPrompt: true });
  generateInput.value = "";
  generateError.textContent = "";
  pendingSendItem = null;
  openModal("generate", event.currentTarget);
}

function openTranscriptPreview() {
  syncTranscriptPreview();
  if (transcriptError) {
    transcriptError.textContent = "";
  }
  showModalPanel("text-preview");
  requestAnimationFrame(() => {
    generatedTranscriptInput?.focus();
  });
}

function returnToGeneratePrompt() {
  clearGenerateSimulation({ resetAudio: true, resetPrompt: false });
  if (generateInput) {
    generateInput.value = generatedPrompt;
  }
  if (generateError) {
    generateError.textContent = "";
  }
  showModalPanel("generate");
  requestAnimationFrame(() => {
    generateInput?.focus();
  });
}

function regenerateTranscriptPreview() {
  const prompt = generatedPrompt.trim() || generateInput?.value.trim() || "";

  if (!prompt) {
    showModalPanel("generate");
    if (generateError) {
      generateError.textContent = "先告诉我想生成什么内容吧";
    }
    requestAnimationFrame(() => {
      generateInput?.focus();
    });
    return;
  }

  generatedPrompt = prompt;
  transcriptVersion += 1;
  generatedTranscript = buildPrototypeTranscript(generatedPrompt, transcriptVersion);
  confirmedTranscript = "";
  clearAiAudioPreview(false);
  openTranscriptPreview();
}

function confirmTranscriptAndGenerateAudio() {
  const transcript = generatedTranscriptInput?.value.trim() || "";

  if (!transcript) {
    if (transcriptError) {
      transcriptError.textContent = "对应文本不能为空";
    }
    generatedTranscriptInput?.focus();
    return;
  }

  generatedTranscript = transcript;
  confirmedTranscript = transcript;
  clearGenerateSimulation({ resetAudio: true, resetPrompt: false });
  syncTranscriptPreview();
  generateButton.classList.add("is-thinking");
  loadingStage.textContent = loadingStages[0];
  showModalPanel("loading");
  appModal.focus();
  simulateGenerateRequest();
}

function editConfirmedTranscript() {
  const editableTranscript = confirmedTranscript || generatedTranscript;

  if (!editableTranscript.trim()) {
    showControlToast("请先生成对应文本");
    return;
  }

  stopGeneratedAudioPlayback();
  generatedTranscript = editableTranscript;
  confirmedTranscript = "";
  clearAiAudioPreview(false);
  openTranscriptPreview();
}

function completeAiAudioStream() {
  clearInterval(aiStreamTimer);
  aiStreamTimer = null;
  stopGeneratedAudioPlayback();
  setAiAudioState("stream-complete");
  aiAudioDurationMs = AI_AUDIO_DURATION_MS;
  aiAudioBlob = createPrototypeAiAudioBlob(aiAudioDurationMs);
  loadAiAudioPlaybackBlob(aiAudioBlob);
  setAiAudioProgress(AI_AUDIO_DURATION_MS);
  updateAiAudioCopy("音频流接收完毕，可以试听后发送给设备播放");

  const audioPreviewTitle = document.getElementById("audioPreviewModalTitle");
  if (audioPreviewTitle) {
    audioPreviewTitle.textContent = "生成完成";
  }
  if (playGeneratedAudioButton) {
    playGeneratedAudioButton.textContent = "播放试听";
    playGeneratedAudioButton.disabled = false;
  }
  if (sendGeneratedAudioButton) {
    sendGeneratedAudioButton.disabled = false;
  }
  requestAnimationFrame(() => {
    sendGeneratedAudioButton?.focus();
  });
}

function stepAiAudioStream() {
  const nextDuration = aiStreamedDurationMs + AI_STREAM_INCREMENT_MS;
  setAiAudioProgress(nextDuration);

  if (aiAudioStreamStatus) {
    aiAudioStreamStatus.textContent = `正在流式接收音频，已收到 ${formatVoiceTime(aiStreamedDurationMs)} / ${formatVoiceTime(AI_AUDIO_DURATION_MS)}`;
  }
  if (playGeneratedAudioButton && playGeneratedAudioButton.disabled) {
    playGeneratedAudioButton.disabled = false;
    playGeneratedAudioButton.textContent = "试听片段";
  }

  if (aiStreamedDurationMs >= AI_AUDIO_DURATION_MS) {
    completeAiAudioStream();
  }
}

function beginAiAudioStream() {
  clearTimeout(generateTimer);
  clearInterval(loadingStageTimer);
  clearInterval(aiStreamTimer);
  generateTimer = null;
  loadingStageTimer = null;
  aiStreamTimer = null;
  generateButton.classList.remove("is-thinking");
  submitGenerateButton.disabled = false;
  clearAiAudioPreview(false);
  setAiAudioState("streaming");
  updateAiAudioCopy("后端已开始流式传输音频，收到片段后可以试听");

  const audioPreviewTitle = document.getElementById("audioPreviewModalTitle");
  if (audioPreviewTitle) {
    audioPreviewTitle.textContent = "正在接收音频流";
  }
  if (sendGeneratedAudioButton) {
    sendGeneratedAudioButton.disabled = true;
  }
  showModalPanel("audio-preview");
  requestAnimationFrame(() => {
    appModal.focus();
  });
  stepAiAudioStream();
  aiStreamTimer = setInterval(stepAiAudioStream, AI_STREAM_TICK_MS);
}

async function toggleGeneratedAudioPlayback() {
  if (!aiAudioPlayback || !playGeneratedAudioButton) return;

  if (aiAudioState === "streaming") {
    if (aiAudioPlayback.paused) {
      const previewDuration = Math.max(AI_PREVIEW_MIN_DURATION_MS, aiStreamedDurationMs);
      loadAiAudioPlaybackBlob(createPrototypeAiAudioBlob(previewDuration));
      try {
        await aiAudioPlayback.play();
        playGeneratedAudioButton.textContent = "暂停试听";
      } catch (error) {
        playGeneratedAudioButton.textContent = getAiPlayButtonIdleText();
        showControlToast("音频片段暂时无法播放");
      }
      return;
    }

    aiAudioPlayback.pause();
    playGeneratedAudioButton.textContent = getAiPlayButtonIdleText();
    return;
  }

  if (aiAudioState !== "stream-complete" || !aiAudioBlob) {
    showControlToast("音频流还在准备中");
    return;
  }

  try {
    if (aiAudioPlayback.paused) {
      if (!aiAudioPlayback.src) {
        loadAiAudioPlaybackBlob(aiAudioBlob);
      }
      await aiAudioPlayback.play();
      playGeneratedAudioButton.textContent = "暂停试听";
    } else {
      aiAudioPlayback.pause();
      playGeneratedAudioButton.textContent = "播放试听";
    }
  } catch (error) {
    playGeneratedAudioButton.textContent = "播放试听";
    showControlToast("音频暂时无法播放");
  }
}

function sendGeneratedAudioToDevice() {
  if (aiAudioState !== "stream-complete" || !aiAudioBlob || !confirmedTranscript.trim()) {
    showControlToast("请等待音频流传输完成");
    return;
  }

  const title = getGeneratedAudioTitle();
  const modeName = app.dataset.mode || "story";
  const transcript = confirmedTranscript;
  const prompt = generatedPrompt;
  stopGeneratedAudioPlayback();
  startSendToDevice({
    title,
    subtitle: "AI 生成内容 · 已发送到设备",
    sendingStage: "正在发送 AI 内容到宝宝投影灯",
    sendingHint: "请保持设备在线，内容马上开始播放",
    successTitle: "AI 内容发送成功",
    successCopy: "AI 生成内容已发送到投影灯，马上开始播放",
    historyOnSuccess: () => {
      addPlayHistoryRecord("ai", {
        title,
        subtitle: "AI 生成内容 · 已发送到设备",
        mode: modeName,
        durationText: formatVoiceTime(AI_AUDIO_DURATION_MS),
        source: "AI 创作",
        transcript,
        audioLabel: prompt || "AI 生成音频",
        devicePayload: buildPlayContentPayload("ai", title, modeName),
      });
      addContentLibraryItem("ai", {
        title,
        subtitle: "AI 生成内容 · 已发送到设备",
        mode: modeName,
        durationText: formatVoiceTime(AI_AUDIO_DURATION_MS),
        source: "AI 创作",
        transcript,
        audioLabel: prompt || "AI 生成音频",
        devicePayload: buildPlayContentPayload("ai", title, modeName),
      });
    },
  });
}

function simulateGenerateRequest() {
  let stageIndex = 0;

  loadingStage.textContent = loadingStages[stageIndex];
  loadingStageTimer = setInterval(() => {
    stageIndex = Math.min(stageIndex + 1, loadingStages.length - 1);
    loadingStage.textContent = loadingStages[stageIndex];
  }, Math.max(900, Math.floor(AI_GENERATION_DELAY_MS / loadingStages.length)));

  generateTimer = setTimeout(beginAiAudioStream, AI_GENERATION_DELAY_MS);
}

function cancelAiGeneration() {
  clearGenerateSimulation({ resetAudio: true, resetPrompt: false });
  if (generatedTranscript.trim()) {
    openTranscriptPreview();
    return;
  }
  showModalPanel("generate");
  requestAnimationFrame(() => {
    generateInput?.focus();
  });
}

function regenerateAiAudio() {
  if (!confirmedTranscript.trim()) {
    if (generatedTranscript.trim()) {
      openTranscriptPreview();
      return;
    }
    showModalPanel("generate");
    requestAnimationFrame(() => {
      generateInput?.focus();
    });
    return;
  }

  generateInput.value = generatedPrompt;
  clearGenerateSimulation({ resetAudio: true, resetPrompt: false });
  generateButton.classList.add("is-thinking");
  loadingStage.textContent = loadingStages[0];
  showModalPanel("loading");
  appModal.focus();
  simulateGenerateRequest();
}

function submitGeneratePrompt() {
  const prompt = generateInput.value.trim();

  if (!prompt) {
    generateError.textContent = "先告诉我想生成什么内容吧";
    generateInput.focus();
    return;
  }

  generatedPrompt = prompt;
  transcriptVersion = 0;
  generatedTranscript = buildPrototypeTranscript(generatedPrompt, transcriptVersion);
  confirmedTranscript = "";
  generateError.textContent = "";
  clearAiAudioPreview(false);
  openTranscriptPreview();
}

window.addEventListener("resize", resizeStage);
resizeStage();
updateBrightness(brightnessValue);
setActiveMode(app.dataset.mode || "story");
updateDeviceControlUi();
playHistoryRecords = loadPlayHistoryRecords();
renderPlayHistory();
contentLibraryState = loadContentLibraryState();
renderMusicAccountPanel();
updateMusicPlatformQuickEntry();

document.querySelectorAll(".mode-card").forEach((card) => {
  card.addEventListener("click", () => setActiveMode(card.dataset.mode));
});

deviceSwitcherButton?.addEventListener("click", toggleDeviceMenu);
deviceOptions.forEach((option) => {
  option.addEventListener("click", () => selectDevice(option));
});
deviceAddButton?.addEventListener("click", showAddDeviceFeedback);

avatarButton.addEventListener("click", openMenu);
menuBackdrop.addEventListener("click", closeMenu);
menuCloseButton.addEventListener("click", closeMenu);
closePlayHistoryButton?.addEventListener("click", closePlayHistoryPanel);
closeMusicAccountButton?.addEventListener("click", closeMusicAccountPanel);
modalBackdrop?.addEventListener("click", closeModal);
menuActionButtons.forEach((button) => {
  button.addEventListener("click", () => selectMenuAction(button.dataset.menuAction));
});
authorizeMusicButton?.addEventListener("click", () => {
  const authStatus = getMusicAuthStatus();
  authorizeMusicProvider(authStatus.provider && authStatus.provider !== "netease" ? authStatus.provider : "qq");
});
expireMusicButton?.addEventListener("click", expireMusicProvider);
disconnectMusicButton?.addEventListener("click", disconnectMusicProvider);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && app.classList.contains("menu-open")) {
    closeMenu();
  }

  if (event.key === "Escape" && app.classList.contains("device-menu-open")) {
    setDeviceMenuOpen(false);
    deviceSwitcherButton?.focus();
  }

  if (event.key === "Escape" && (lightControlPanel?.classList.contains("is-open") || rotationControlPanel?.classList.contains("is-open"))) {
    closeSceneControlPanel();
    lightSceneButton?.focus();
  }
});

document.addEventListener("click", (event) => {
  if (app.classList.contains("device-menu-open") && !event.target.closest(".device-copy")) {
    setDeviceMenuOpen(false);
  }

  if (radialPopover?.classList.contains("is-open") && !event.target.closest(".radial-popover") && !event.target.closest('[data-control="brightness"]')) {
    closeBrightnessPopover();
  }

  if (lightControlPanel?.classList.contains("is-open") && !event.target.closest(".light-control-panel") && !event.target.closest('[data-control="light"]')) {
    setLightPanelOpen(false);
  }

  if (rotationControlPanel?.classList.contains("is-open") && !event.target.closest(".rotation-control-panel") && !event.target.closest('[data-control="rotation"]')) {
    setRotationPanelOpen(false);
  }
});

if (!isOffline) {
  randomButton.addEventListener("click", openRandomPlayModal);
  stopPlayButton?.addEventListener("click", stopDevicePlayback);
  swapRandomButton.addEventListener("click", refreshRandomPlayCandidate);
  randomPreviewButton?.addEventListener("click", toggleRandomPreviewPlayback);
  cancelRandomButton.addEventListener("click", closeModal);
  sendRandomButton.addEventListener("click", confirmRandomPlay);
  generateButton.addEventListener("click", openGenerateModal);
  cancelGenerateButton.addEventListener("click", closeModal);
  submitGenerateButton.addEventListener("click", submitGeneratePrompt);
  backToGenerateButton?.addEventListener("click", returnToGeneratePrompt);
  regenerateTranscriptButton?.addEventListener("click", regenerateTranscriptPreview);
  confirmTranscriptButton?.addEventListener("click", confirmTranscriptAndGenerateAudio);
  cancelAiLoadingButton?.addEventListener("click", cancelAiGeneration);
  playGeneratedAudioButton?.addEventListener("click", toggleGeneratedAudioPlayback);
  editTranscriptButton?.addEventListener("click", editConfirmedTranscript);
  regenerateAudioButton?.addEventListener("click", regenerateAiAudio);
  closeAudioPreviewButton?.addEventListener("click", closeModal);
  sendGeneratedAudioButton?.addEventListener("click", sendGeneratedAudioToDevice);
  finishGenerateButton.addEventListener("click", closeModal);
  aiAudioPlayback?.addEventListener("timeupdate", updateAiAudioTime);
  aiAudioPlayback?.addEventListener("loadedmetadata", updateAiAudioTime);
  aiAudioPlayback?.addEventListener("pause", () => {
    if (playGeneratedAudioButton) {
      playGeneratedAudioButton.textContent = getAiPlayButtonIdleText();
    }
  });
  aiAudioPlayback?.addEventListener("ended", () => {
    if (playGeneratedAudioButton) {
      playGeneratedAudioButton.textContent = getAiPlayButtonIdleText();
    }
    updateAiAudioTime();
  });
  randomPreviewPlayback?.addEventListener("pause", () => {
    if (randomPreviewButton) {
      randomPreviewButton.textContent = "试听";
    }
  });
  randomPreviewPlayback?.addEventListener("ended", () => {
    if (randomPreviewButton) {
      randomPreviewButton.textContent = "试听";
    }
  });
  generateInput.addEventListener("input", () => {
    generateError.textContent = "";
  });
  generateInput.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      submitGeneratePrompt();
    }
  });
  generatedTranscriptInput?.addEventListener("input", () => {
    if (transcriptError) {
      transcriptError.textContent = "";
    }
  });
  generatedTranscriptInput?.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      confirmTranscriptAndGenerateAudio();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  lightSceneButton?.addEventListener("click", openLightControlPanel);
  closeLightPanelButton?.addEventListener("click", () => setLightPanelOpen(false));
  closeRotationPanelButton?.addEventListener("click", () => setRotationPanelOpen(false));
  turnOffSceneEffectsButton?.addEventListener("click", turnOffSceneEffects);
  sceneEffectOnButton?.addEventListener("click", restoreSceneEffects);
  sceneEffectOffButton?.addEventListener("click", turnOffSceneEffects);
  lightEffectButtons.forEach((button) => {
    button.addEventListener("click", () => updateLightEffect(button.dataset.lightEffect));
  });
  rotationSpeedButtons.forEach((button) => {
    button.addEventListener("click", () => updateRotationSpeed(button.dataset.rotationSpeed));
  });
  rotationControlButton?.addEventListener("click", openRotationControlPanel);
  effectSpeedRange?.addEventListener("input", (event) => {
    updateEffectSpeed(event.currentTarget.value);
  });
  lightIntensityRange?.addEventListener("input", (event) => {
    updateLightIntensity(event.currentTarget.value);
  });
  steadyRedRange?.addEventListener("input", (event) => {
    updateSteadyChannel("red", event.currentTarget.value);
  });
  steadyYellowRange?.addEventListener("input", (event) => {
    updateSteadyChannel("yellow", event.currentTarget.value);
  });
  steadyBlueRange?.addEventListener("input", (event) => {
    updateSteadyChannel("blue", event.currentTarget.value);
  });

  voiceButton?.addEventListener("pointerdown", armVoiceRecording);
  window.addEventListener("pointerup", stopVoiceRecording);
  window.addEventListener("pointercancel", stopVoiceRecording);
  voiceButton?.addEventListener("contextmenu", (event) => event.preventDefault());
  voiceButton?.addEventListener("click", (event) => event.preventDefault());
  voiceButton?.addEventListener("keydown", (event) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      isVoiceKeyboardActive = true;
      armVoiceRecording(event);
    }
  });
  voiceButton?.addEventListener("keyup", (event) => {
    if ((event.key === " " || event.key === "Enter") && isVoiceKeyboardActive) {
      stopVoiceRecording(event);
    }
  });
  voicePlayButton?.addEventListener("click", toggleVoicePlayback);
  closeVoiceReviewButton?.addEventListener("click", dismissVoiceReviewPanel);
  sendVoiceButton?.addEventListener("click", sendVoiceToDevice);
  voicePlayback?.addEventListener("pause", () => {
    if (voicePlayButton) {
      voicePlayButton.textContent = "试听";
    }
  });
  voicePlayback?.addEventListener("ended", () => {
    if (voicePlayButton) {
      voicePlayButton.textContent = "试听";
    }
  });

}

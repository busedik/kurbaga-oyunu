// ============================================================================
//  KÜRKÜM KİRLENMESİN: BATAKLIK ZIPLAMASI
//  Expo Snack / Expo Go + Web  |  Tek dosya: App.js  |  react-native-webview + Supabase
// ============================================================================
//  >>> SADECE BU İKİ SATIRI KENDİ DEĞERLERİNLE DEĞİŞTİR <<<
//  Supabase > Project Settings > API Keys:  Project URL  ve  Publishable key (sb_publishable_...)
//  ASLA secret / service_role anahtarını buraya yazma!
const SUPABASE_URL = "https://taifhvtwxqphfpdubtso.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_7pnTBj65HRfH4q-Go2X_ew_54dLxeWN";
// ============================================================================

import React from 'react';
import { View, StyleSheet, Platform, StatusBar, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';

let HTML_CACHE = null;

export default function App() {
  const html = getHtml();

  // Expo Snack web önizlemesi / tarayıcı: react-native-webview web'de çalışmaz,
  // bu yüzden aynı HTML oyunu bir iframe içinde gösteriyoruz.
  if (Platform.OS === 'web') {
    return (
      <View style={styles.root}>
        {React.createElement('iframe', {
          srcDoc: html,
          title: 'Kürküm Kirlenmesin',
          allow: 'autoplay',
          style: { border: 'none', width: '100%', height: '100%', flex: 1, display: 'block', backgroundColor: '#0b0610' },
        })}
      </View>
    );
  }

  // Expo Go (Android / iOS): tam ekran WebView
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0610" />
      <WebView
        source={{ html }}
        originWhitelist={['*']}
        style={styles.web}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        allowsLinkPreview={false}
        setSupportMultipleWindows={false}
        automaticallyAdjustContentInsets={false}
        contentInsetAdjustmentBehavior="never"
        mixedContentMode="always"
        textZoom={100}
        androidLayerType="hardware"
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#ffd978" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b0610' },
  web: { flex: 1, backgroundColor: '#0b0610' },
  loading: { ...StyleSheet.absoluteFillObject, backgroundColor: '#0b0610', alignItems: 'center', justifyContent: 'center' },
});

// ============================================================================
//  OYUNUN TÜM HTML + CSS + JAVASCRIPT KODU (WebView / iframe içinde çalışır)
//  Not: Bu bölümde ters tırnak (backtick) ve dolar-süslü parantez kullanılmaz,
//  çünkü kod String.raw şablonunun içindedir.
// ============================================================================
function getHtml() {
  if (HTML_CACHE) return HTML_CACHE;
  const PHOTOS_JSON = JSON.stringify(PHOTOS);
  HTML_CACHE = String.raw`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, viewport-fit=cover">
<title>Kürküm Kirlenmesin: Bataklık Zıplaması</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#0b0610;overscroll-behavior:none;touch-action:none;-webkit-user-select:none;user-select:none;font-family:"Trebuchet MS",system-ui,-apple-system,Roboto,"Segoe UI",Arial,sans-serif;color:#fff2d6}
button{font:inherit;color:inherit;cursor:pointer}
input{-webkit-user-select:text;user-select:text;touch-action:manipulation;font:inherit}
#app{position:absolute;top:0;bottom:0;left:0;right:0;margin:0 auto;width:100%;max-width:calc(100vh * 0.64);overflow:hidden;background:#1a0f26}
#c{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none}

/* ---- HUD ---- */
#hud{position:absolute;left:0;top:0;right:0;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 0 12px;display:none;pointer-events:none;z-index:6}
#hud.on{display:block}
.pill{display:inline-block;background:rgba(26,8,22,.66);border:1.5px solid rgba(243,201,105,.75);border-radius:14px;padding:4px 11px;line-height:1.1}
#hScore{font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-weight:700;font-size:26px;color:#ffe08a}
#hScore small{font-family:inherit;font-size:12px;color:#fff2d6;margin-right:5px;font-weight:400}
#hMini{margin-top:5px;font-size:13px;font-weight:700}
#hMini span{margin-right:8px}
#gbarWrap{margin-top:6px;width:128px;height:9px;border-radius:9px;background:rgba(0,0,0,.45);border:1px solid rgba(243,201,105,.7);overflow:hidden}
#gbar{height:100%;width:100%;background:linear-gradient(90deg,#f6efe6,#ffd978)}
#gbarLbl{font-size:10px;opacity:.85;margin-top:2px}
#topBtns{position:absolute;right:10px;top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;gap:6px;z-index:30}
.tb{background:rgba(26,8,22,.78);border:1.5px solid rgba(243,201,105,.8);border-radius:999px;padding:7px 11px;font-size:13px;font-weight:700;touch-action:manipulation;min-height:34px}
#bPause{display:none}
#tip{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);z-index:7;pointer-events:none;text-align:center;display:none;background:rgba(26,8,22,.78);border:1.5px solid rgba(243,201,105,.7);border-radius:16px;padding:10px 12px;font-size:14px;line-height:1.35}
#tip b{color:#ffd978}
#oopsFly{position:absolute;left:0;right:0;top:26%;z-index:8;text-align:center;pointer-events:none;display:none;padding:0 10px}
#oopsFly div{display:inline-block;font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-weight:900;font-size:38px;color:#ffe08a;text-shadow:0 3px 0 #5a1236,0 0 18px rgba(0,0,0,.7);transform:rotate(-4deg);animation:pop .35s ease-out}
@keyframes pop{0%{transform:scale(.2) rotate(-14deg);opacity:0}70%{transform:scale(1.18) rotate(-2deg);opacity:1}100%{transform:scale(1) rotate(-4deg)}}
@keyframes shake{0%,100%{transform:translateX(0) rotate(-2deg)}25%{transform:translateX(-3px) rotate(-3deg)}75%{transform:translateX(3px) rotate(-1deg)}}

/* ---- Screens ---- */
.screen{position:absolute;left:0;top:0;right:0;bottom:0;display:none;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 50px) 14px calc(env(safe-area-inset-bottom,0px) + 14px);overflow-y:auto;overflow-x:hidden;touch-action:pan-y;z-index:10;-webkit-overflow-scrolling:touch}
.screen.on{display:flex}
#sMenu,#sScores,#sHow{background:radial-gradient(120% 70% at 50% 0%,#5a1738 0%,#2a0d22 52%,#0f1f18 100%)}
#sOver,#sPause{background:rgba(18,5,14,.84)}
.logo{text-align:center;margin:0 0 2px}
.logo .l1{font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-weight:900;font-size:40px;line-height:.95;color:#ffd978;text-shadow:0 2px 0 #7c1c47,0 0 14px rgba(255,217,120,.35)}
.logo .l2{font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-weight:700;font-size:28px;line-height:1;color:#f7eee0;text-shadow:0 2px 0 #14402f}
.logo .l3{font-size:12px;letter-spacing:.5px;color:#9fe0b4;margin-top:3px}
.hint{text-align:center;font-size:13px;color:#f6c6e0;margin:6px 0 4px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 6px}
.card{position:relative;border-radius:14px;overflow:hidden;border:2px solid rgba(243,201,105,.28);background:#2a1020;padding:0;touch-action:manipulation;transition:transform .12s,border-color .12s,box-shadow .12s}
.card img{display:block;width:100%;height:auto;pointer-events:none}
.card .cn{display:block;font-size:11px;font-weight:700;padding:3px 2px 4px;text-align:center;background:linear-gradient(#3a1230,#220a1c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card.sel{border-color:#ffd978;box-shadow:0 0 0 2px rgba(255,217,120,.35),0 0 16px rgba(255,217,120,.55);transform:translateY(-2px)}
.card.sel .cn{color:#ffd978}
.detail{display:flex;gap:10px;align-items:center;background:rgba(0,0,0,.3);border:1.5px solid rgba(243,201,105,.45);border-radius:16px;padding:8px 10px;margin:4px 0 10px}
#prev{width:84px;height:112px;flex:none;border-radius:12px;background:linear-gradient(#3a1740,#7a3a50)}
#dName{font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-weight:700;font-size:21px;color:#ffd978;line-height:1.05}
#dTitle{font-size:12px;color:#f6c6e0;margin:2px 0 5px}
#dSlogan{font-size:13px;line-height:1.28;font-style:italic}
.btn{font-weight:800;font-size:17px;border:0;border-radius:999px;padding:13px 18px;color:#3a0f22;background:linear-gradient(#ffe48f,#e0a93a);box-shadow:0 3px 0 #8a5d12,0 6px 14px rgba(0,0,0,.4);touch-action:manipulation;width:100%;margin-top:8px}
.btn:active{transform:translateY(2px);box-shadow:0 1px 0 #8a5d12,0 3px 8px rgba(0,0,0,.4)}
.btn.alt{background:linear-gradient(#7d2b58,#4b1433);color:#ffe9b8;border:1.5px solid rgba(243,201,105,.65);box-shadow:0 3px 0 #230a18,0 6px 14px rgba(0,0,0,.4)}
.btn.sm{font-size:14px;padding:10px 10px}
.btn[disabled]{opacity:.5;filter:grayscale(.4)}
.row{display:flex;gap:8px}
.row .btn{flex:1;width:auto}
.cloud{text-align:center;font-size:11px;margin-top:10px;opacity:.9;line-height:1.35}
.cloud b{color:#ffd978}
h2{font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-size:28px;margin:0 0 6px;color:#ffd978;text-align:center}
.sbStatus{text-align:center;font-size:12px;min-height:18px;margin-bottom:6px;color:#f6c6e0;line-height:1.35}
.sbStatus.err{color:#ffb4a8}
ol.sb{list-style:none;margin:4px 0;padding:0}
ol.sb li{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;margin-bottom:6px;background:rgba(0,0,0,.3);border:1px solid rgba(243,201,105,.25)}
ol.sb li.me{background:rgba(243,201,105,.2);border-color:#ffd978}
.rk{width:32px;text-align:center;font-weight:800;color:#ffd978;font-size:16px}
.nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}
.nm small{display:block;font-weight:400;font-size:10px;opacity:.65}
.pt{font-weight:800;color:#ffe08a;font-size:17px}
.how{background:rgba(0,0,0,.28);border:1.5px solid rgba(243,201,105,.4);border-radius:16px;padding:10px 12px;margin:6px 0;font-size:14px;line-height:1.4}
.how p{margin:0 0 9px}
.how p:last-child{margin:0}
.oops{text-align:center;font-family:Georgia,"Palatino Linotype","Noto Serif",serif;font-style:italic;font-weight:900;font-size:36px;line-height:1.05;color:#ffe08a;text-shadow:0 3px 0 #5a1236;animation:shake .6s infinite;margin-top:6px}
#oopsSub{text-align:center;font-size:14px;font-style:italic;color:#f6c6e0;margin:6px 0 10px}
.stats{display:flex;justify-content:center;gap:10px;margin-bottom:10px}
.stat{background:rgba(0,0,0,.35);border:1.5px solid rgba(243,201,105,.5);border-radius:14px;padding:6px 12px;text-align:center;min-width:76px}
.stat b{display:block;font-size:22px;color:#ffe08a}
.stat span{font-size:11px}
#nameIn{width:100%;font-size:17px;padding:12px 14px;border-radius:14px;border:2px solid rgba(243,201,105,.7);background:#fff7e6;color:#3a0f22;outline:none}
#saveMsg{min-height:34px;font-size:12px;text-align:center;margin:6px 0 0;line-height:1.35}
#saveMsg.ok{color:#a8f0c0}
#saveMsg.err{color:#ffb4a8}
#saveMsg.warn{color:#ffe08a}
.fill{margin:auto 0}
@media (prefers-reduced-motion:reduce){.oops,#oopsFly div{animation:none}}
</style>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js"></script>
<script>window.supabase||document.write('<script src="https://unpkg.com/@supabase/supabase-js@2.120.0/dist/umd/supabase.js"><\/script>');</script>
</head>
<body>
<div id="app">
  <canvas id="c"></canvas>

  <div id="hud">
    <div class="pill" id="hScore"><small>Puan</small><span id="vScore">0</span></div>
    <div id="hMini"><span class="pill">🦪 <b id="vPearl">0</b></span><span class="pill">🪙 <b id="vGold">0</b></span><span class="pill">💎 <b id="vGem">0</b></span></div>
    <div id="gbarWrap"><div id="gbar"></div></div>
    <div id="gbarLbl">Diva Süzülüşü enerjisi</div>
  </div>

  <div id="topBtns">
    <button class="tb" id="bPause" type="button">⏸ Duraklat</button>
    <button class="tb" id="bSound" type="button">🔊 Ses Açık</button>
  </div>

  <div id="tip"><b>Dokun</b>: zıpla &bull; <b>Basılı tut</b>: daha yükseğe &bull; <b>Havada tekrar dokun</b>: Diva Süzülüşü!</div>
  <div id="oopsFly"><div>Kürküm mahvoldu!</div></div>

  <!-- Karakter seçme / ana menü -->
  <div class="screen on" id="sMenu">
    <div class="logo"><div class="l1">Kürküm</div><div class="l2">Kirlenmesin!</div><div class="l3">Bataklık Zıplaması</div></div>
    <div class="hint">Karakterini seç, tatlım:</div>
    <div class="grid" id="grid"></div>
    <div class="detail">
      <canvas id="prev" width="168" height="224"></canvas>
      <div><div id="dName"></div><div id="dTitle"></div><div id="dSlogan"></div></div>
    </div>
    <button class="btn" id="bPlay" type="button">Oyuna başla</button>
    <div class="row"><button class="btn alt sm" id="bScores" type="button">🏆 Skor Tablosu</button><button class="btn alt sm" id="bHow" type="button">❓ Nasıl Oynanır?</button></div>
    <div class="cloud" id="cloud"></div>
  </div>

  <!-- Skor tablosu -->
  <div class="screen" id="sScores">
    <h2>🏆 Skor Tablosu</h2>
    <div class="sbStatus" id="sbStatus"></div>
    <ol class="sb" id="sbList"></ol>
    <div class="row"><button class="btn alt sm" id="bRefresh" type="button">↻ Yenile</button><button class="btn sm" id="bSbPlay" type="button">Tekrar oyna</button></div>
    <button class="btn alt sm" id="bSbMenu" type="button">← Karakter seçimi</button>
  </div>

  <!-- Nasıl oynanır -->
  <div class="screen" id="sHow">
    <h2>Nasıl Oynanır?</h2>
    <div class="how">
      <p>👆 <b>Dokun</b>: zıpla. Ekranı <b>basılı tutarsan</b> daha yükseğe zıplarsın, çabuk bırakırsan küçük bir hoplama yaparsın.</p>
      <p>🪂 <b>Havadayken tekrar dokun</b>: Diva Süzülüşü! Kürküm, yelpazen ya da pelerinin paraşüt olur. Basılı tuttukça süzülürsün ama enerjisi sınırlıdır; yere inince dolar.</p>
      <p>🟤 Çamur birikintilerine düşme, çamur fıskiyelerinden ve uçan çamur toplarından kaç. Tek damla bile bulaşırsa kürk mahvolur ve oyun biter.</p>
      <p>🦪 İnci <b>+5</b>, 🪙 altın <b>+15</b>, 💎 elmas <b>+40</b> puan. Yürüdükçe de puan kazanırsın.</p>
      <p>⌨️ Bilgisayarda <b>Boşluk</b> ya da <b>↑</b> tuşu da çalışır.</p>
    </div>
    <button class="btn" id="bHowBack" type="button">Anladım, karakter seçeyim</button>
  </div>

  <!-- Duraklat -->
  <div class="screen" id="sPause">
    <div class="fill">
      <h2>Duraklatıldı</h2>
      <button class="btn" id="bResume" type="button">Devam et</button>
      <button class="btn alt" id="bPauseMenu" type="button">Karakter seçimine dön</button>
    </div>
  </div>

  <!-- Oyun bitti -->
  <div class="screen" id="sOver">
    <div class="fill">
      <div class="oops">Kürküm mahvoldu!</div>
      <div id="oopsSub"></div>
      <div class="stats">
        <div class="stat"><b id="oScore">0</b><span>Puan</span></div>
        <div class="stat"><b id="oPearl">0</b><span>Toplanan</span></div>
        <div class="stat"><b id="oDist">0</b><span>Metre</span></div>
      </div>
      <input id="nameIn" type="text" maxlength="20" placeholder="Adın (en fazla 20 harf)" autocomplete="off" autocorrect="off" spellcheck="false">
      <div id="saveMsg"></div>
      <button class="btn" id="bSave" type="button">Skoru kaydet</button>
      <button class="btn alt" id="bAgain" type="button">Tekrar oyna</button>
      <div class="row"><button class="btn alt sm" id="bOverScores" type="button">🏆 Skor Tablosu</button><button class="btn alt sm" id="bOverMenu" type="button">Karakter seç</button></div>
    </div>
  </div>
</div>
<script>
(function () {
'use strict';

/* ============================================================
   AYARLAR (App.js tarafından doldurulur)
   ============================================================ */
var SUPABASE_URL = cleanUrl(${JSON.stringify(SUPABASE_URL)});
var SUPABASE_KEY = cleanKey(${JSON.stringify(SUPABASE_KEY)});
var PHOTOS = ${PHOTOS_JSON};

var $ = function (id) { return document.getElementById(id); };
var rnd = function (a, b) { return a + Math.random() * (b - a); };
var clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
var PI2 = Math.PI * 2;

/* ============================================================
   KARAKTERLER
   ============================================================ */
var CHARS = [
  { id: 'c1', name: 'Madam Lila', title: 'Tırnak Bakımı Hanımefendisi',
    slogan: 'Tırnağıma çamur bulaşırsa bataklığı dava ederim, tatlım!',
    lament: 'Tırnağım!! Manikürüm!! Kürküüüm!!',
    quips: ['Tırnaklarım hâlâ kusursuz.', 'Bu inci bana yakışır.', 'Çamur mu? Fuuu!'],
    skin: '#86c03f', skin2: '#6ea231', belly: '#dbe8a0', shade: '#a97bd0', lip: '#8e2c5c', lash: true,
    stole: true, pearls: true, item: 'file',
    canopy: { main: '#f8f1e7', trim: '#e6d9c5', fur: true } },
  { id: 'c2', name: 'Divine Pırıltı', title: 'Bataklık Sahnesinin Yıldızı',
    slogan: 'Işıklar bana, çamur başkasına!',
    lament: 'Fondötenim akıyoooor!',
    quips: ['Aynam bile bana hayran.', 'Sahne benim, çamur sizin.', 'Pırlanta! Sonunda!'],
    skin: '#8ac444', skin2: '#6fa534', belly: '#e0eba8', shade: '#d27ab5', lip: '#a3153a', lash: true,
    stole: true, diamonds: true, earring: true, feather: true, item: 'mirror',
    canopy: { main: '#fbeff1', trim: '#e2c9cf', fur: true } },
  { id: 'c3', name: 'Leydi Yelpaze', title: 'Bataklığın Sosyete Sözcüsü',
    slogan: 'Çamur mu? Bu sezon hiç moda değil, canım.',
    lament: 'Gözlüğüm de çamurlandı, tatlım!',
    quips: ['Vıraaak... çok vasat.', 'Yelpazem yorulmaz.', 'İnciler hep benimle.'],
    skin: '#7fb93c', skin2: '#66a02e', belly: '#d8e69b', shade: '#8d7be0', lip: '#a05f7d', lash: true,
    coat: true, pearls: true, glasses: true, item: 'fan',
    canopy: { fan: true, main: '#f3e6d2', trim: '#b9794f', fur: false } },
  { id: 'c4', name: 'Sör Kadife', title: 'Bıyıklı Bataklık Beyefendisi',
    slogan: 'Bıyığım, kadifem, haysiyetim... hepsi lekesiz kalmalı.',
    lament: 'Bıyığım... Bıyığım ıslandı!',
    quips: ['Zarafet bir tutumdur.', 'Yüzüğüm parlıyor mu?', 'Kadife çamur sevmez.'],
    skin: '#82b83a', skin2: '#699f2c', belly: '#d4e498', mustache: true, jacket: true, ascot: true,
    legCol: '#7b1230', item: 'ring',
    canopy: { main: '#7b1230', trim: '#f4ece0', fur: true } },
  { id: 'c5', name: 'Kont Baston', title: 'Pelerinli Bataklık Kontu',
    slogan: 'Ben yürümem canım, süzülürüm.',
    lament: 'Pelerinim... Ha-yııır!',
    quips: ['Bastonum, servetim.', 'Şapkam bile asil.', 'Kont dediğin süzülür.'],
    skin: '#84bc3c', skin2: '#6aa22f', belly: '#dbe99f', hat: true, quiff: true, cape: true, cane: true, brooch: true,
    item: 'cane', legCol: null,
    canopy: { main: '#7b1740', trim: '#f4ece0', fur: true } },
  { id: 'c6', name: 'Paşa Zümrüt', title: 'Sabahlıklı Bataklık Paşası',
    slogan: 'Sabahlığım ipek, gururum bataklıktan derin.',
    lament: 'Sabahlığım! İpek! İİİPEK!',
    quips: ['Altın sever beni.', 'Sabah sefası bitmez.', 'Zümrüt benim rengim.'],
    skin: '#88c03f', skin2: '#6ea531', belly: '#dce8a2', robe: true, stole: true, rings: true, medallion: true, item: 'file',
    canopy: { main: '#0f8f6f', trim: '#e6b94c', fur: true } }
];
var sel = 0;

/* ============================================================
   SES (Web Audio API) - harici dosya yok
   ============================================================ */
var AC = null, master = null, noiseBuf = null, soundOn = true;

function ensureAudio() {
  if (!AC) {
    try {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      AC = new C();
      master = AC.createGain();
      master.gain.value = 0.55;
      master.connect(AC.destination);
    } catch (e) { AC = null; return; }
  }
  if (AC && AC.state === 'suspended') { try { AC.resume(); } catch (e2) {} }
}
function tone(f1, f2, dur, type, vol, delay) {
  if (!soundOn || !AC) return;
  try {
    var t0 = AC.currentTime + (delay || 0);
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f1, t0);
    if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.03);
  } catch (e) {}
}
function noise(dur, vol, ftype, f1, f2, delay) {
  if (!soundOn || !AC) return;
  try {
    if (!noiseBuf) {
      noiseBuf = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    var t0 = AC.currentTime + (delay || 0);
    var s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    var f = AC.createBiquadFilter(); f.type = ftype || 'lowpass';
    f.frequency.setValueAtTime(f1, t0);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + dur);
    var g = AC.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t0); s.stop(t0 + dur + 0.03);
  } catch (e) {}
}
var sfx = {
  click: function () { tone(620, 900, 0.07, 'square', 0.09); },
  jump: function () { tone(260, 640, 0.17, 'square', 0.1); tone(420, 980, 0.12, 'triangle', 0.07, 0.03); },
  land: function () { tone(150, 70, 0.09, 'sine', 0.14); },
  glide: function () { noise(0.42, 0.2, 'bandpass', 500, 1500); tone(560, 340, 0.32, 'sine', 0.06); },
  pearl: function () { tone(1250, 1800, 0.12, 'sine', 0.17); tone(1800, 2500, 0.15, 'sine', 0.11, 0.07); },
  gold: function () { tone(988, 988, 0.08, 'square', 0.08); tone(1319, 1319, 0.2, 'square', 0.09, 0.08); },
  gem: function () { var n = [784, 988, 1175, 1568]; for (var i = 0; i < n.length; i++) tone(n[i], n[i], 0.11, 'triangle', 0.14, i * 0.075); },
  splat: function () {
    noise(0.55, 0.38, 'lowpass', 1000, 130);
    tone(210, 55, 0.45, 'sine', 0.3);
    tone(300, 520, 0.09, 'sine', 0.1, 0.16);
    tone(240, 440, 0.1, 'sine', 0.1, 0.3);
    tone(330, 560, 0.08, 'sine', 0.08, 0.42);
  },
  dirty: function () { noise(0.3, 0.34, 'bandpass', 800, 260); tone(170, 85, 0.28, 'sawtooth', 0.14); },
  erupt: function () { noise(0.35, 0.16, 'lowpass', 700, 200); },
  fail: function () {
    tone(392, 370, 0.26, 'sawtooth', 0.11, 0.35);
    tone(370, 349, 0.26, 'sawtooth', 0.11, 0.62);
    tone(349, 330, 0.26, 'sawtooth', 0.11, 0.89);
    tone(311, 196, 0.7, 'sawtooth', 0.12, 1.16);
  }
};
function setSoundLabel() { $('bSound').textContent = soundOn ? '🔊 Ses Açık' : '🔇 Ses Kapalı'; }
function toggleSound() {
  ensureAudio();
  soundOn = !soundOn;
  setSoundLabel();
  if (soundOn) sfx.click();
}

/* ============================================================
   SUPABASE (CDN: @supabase/supabase-js)
   Yedek: kütüphane CDN'den yüklenemezse aynı tabloya doğrudan REST ile bağlanır.
   ============================================================ */
var sb = null, sbInfo = '';
var localScores = [];

function cleanUrl(u) {
  u = String(u || '').replace(/\s+/g, '').replace(/^["']+|["']+$/g, '');
  if (/^[a-z0-9-]+\.supabase\.(co|com|in|net)(\/|$)/i.test(u)) u = 'https://' + u;
  var m = u.match(/^(https?:\/\/[^\/?#]+)/i);
  return m ? m[1] : u;   /* yalnızca https://PROJEKODU.supabase.co kalır; yol, / ve /rest/v1 atılır */
}
function cleanKey(k) { return String(k || '').replace(/\s+/g, '').replace(/^["']+|["']+$/g, ''); }
function isSecretKey(k) {
  if (k.indexOf('sb_secret_') === 0) return true;
  var p = k.split('.');
  if (p.length === 3) {
    try { return atob(p[1].replace(/-/g, '+').replace(/_/g, '/')).indexOf('service_role') >= 0; } catch (e) {}
  }
  return false;
}
function configProblem() {
  if (!SUPABASE_URL || !SUPABASE_KEY || SUPABASE_URL.indexOf('BURAYA') >= 0 || SUPABASE_KEY.indexOf('BURAYA') >= 0)
    return 'Supabase ayarlanmadı: App.js üstündeki SUPABASE_URL ve SUPABASE_KEY değerlerini doldur.';
  if (!/^https?:\/\//.test(SUPABASE_URL))
    return 'SUPABASE_URL "https://" ile başlamalı (Project URL değerini aynen yapıştır).';
  if (isSecretKey(SUPABASE_KEY))
    return 'Bu bir SECRET / service_role anahtarı! Güvenlik için kullanılmadı. Publishable (anon) anahtarı yaz.';
  return '';
}
function sbConfigured() { return configProblem() === ''; }
function initSupabase() {
  if (sb) return true;
  var prob = configProblem();
  if (prob) { sbInfo = prob; return false; }
  if (!window.supabase || !window.supabase.createClient) { sbInfo = 'Supabase kütüphanesi yüklenemedi, doğrudan REST ile bağlanılıyor.'; return false; }
  try {
    sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    sbInfo = 'ok';
    return true;
  } catch (e) {
    sbInfo = 'Supabase başlatılamadı: ' + (e && e.message ? e.message : e);
    return false;
  }
}
function friendlyError(err) {
  var m = (err && (err.message || err.details || err.hint)) ? String(err.message || err.details || err.hint) : String(err || 'bilinmeyen hata');
  var code = err && err.code ? String(err.code) : '';
  var low = m.toLowerCase();
  if (code === '42501' || low.indexOf('permission denied') >= 0 || low.indexOf('row-level security') >= 0)
    return 'İzin hatası: Supabase SQL Editor\'de grant ve policy komutlarını çalıştırdın mı? (' + m + ')';
  if (code === 'PGRST205' || code === '42P01' || low.indexOf('does not exist') >= 0 || low.indexOf('could not find the table') >= 0)
    return '"skorlar" tablosu bulunamadı. SQL ile tabloyu oluşturdun mu? (' + m + ')';
  if (low.indexOf('failed to fetch') >= 0 || low.indexOf('networkerror') >= 0 || low.indexOf('load failed') >= 0 || low.indexOf('network request failed') >= 0)
    return 'Sunucuya ulaşılamadı: internetini ve SUPABASE_URL değerini kontrol et.';
  if (low.indexOf('invalid path') >= 0)
    return 'Adres hatası: SUPABASE_URL sadece "https://PROJEKODU.supabase.co" biçiminde olmalı. Şu an kullanılan adres: ' + SUPABASE_URL;
  if (low.indexOf('invalid api key') >= 0 || code === 'PGRST301' || low.indexOf('jwt') >= 0)
    return 'API anahtarı geçersiz: SUPABASE_KEY (publishable) değerini kontrol et. (' + m + ')';
  return m + (code ? ' (kod: ' + code + ')' : '');
}

/* --- REST yedeği (supabase-js yüklenemezse) --- */
function restHeaders(extra) {
  var h = { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' };
  if (SUPABASE_KEY.indexOf('eyJ') === 0) h['Authorization'] = 'Bearer ' + SUPABASE_KEY;
  for (var k in extra) { if (extra.hasOwnProperty(k)) h[k] = extra[k]; }
  return h;
}
function restCall(url, opts) {
  return fetch(url, opts).then(function (res) {
    return res.text().then(function (txt) {
      var data = null;
      try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = null; }
      if (!res.ok) {
        var err = (data && typeof data === 'object') ? data : { message: 'HTTP ' + res.status };
        if (!err.message) err.message = 'HTTP ' + res.status;
        throw err;
      }
      return data;
    });
  });
}

function insertScore(name, puan) {
  return new Promise(function (resolve) {
    var viaSdk = initSupabase();
    if (!viaSdk && !sbConfigured()) {
      localScores.push({ id: 'l' + Date.now(), oyuncu_adi: name, puan: puan, created_at: new Date().toISOString() });
      resolve({ local: true, error: null });
      return;
    }
    var row = { oyuncu_adi: name, puan: puan };
    var job = viaSdk
      ? Promise.resolve(sb.from('skorlar').insert([row])).then(function (res) { if (res.error) throw res.error; })
      : restCall(SUPABASE_URL + '/rest/v1/skorlar', { method: 'POST', headers: restHeaders({ 'Prefer': 'return=minimal' }), body: JSON.stringify(row) });
    job.then(function () { resolve({ error: null }); }).catch(function (e) { resolve({ error: e }); });
  });
}
function fetchScores(limit) {
  return new Promise(function (resolve) {
    var viaSdk = initSupabase();
    if (!viaSdk && !sbConfigured()) {
      var arr = localScores.slice().sort(function (a, b) { return b.puan - a.puan; }).slice(0, limit);
      resolve({ local: true, rows: arr, error: null });
      return;
    }
    var job = viaSdk
      ? Promise.resolve(sb.from('skorlar').select('id,oyuncu_adi,puan,created_at')
          .order('puan', { ascending: false }).order('created_at', { ascending: true }).limit(limit))
          .then(function (res) { if (res.error) throw res.error; return res.data || []; })
      : restCall(SUPABASE_URL + '/rest/v1/skorlar?select=id,oyuncu_adi,puan,created_at&order=puan.desc,created_at.asc&limit=' + limit,
          { method: 'GET', headers: restHeaders({}) }).then(function (d) { return d || []; });
    job.then(function (rows) { resolve({ error: null, rows: rows }); }).catch(function (e) { resolve({ error: e, rows: [] }); });
  });
}

/* ============================================================
   KARAKTER ÇİZİMİ (Canvas) - ayak noktası (0,0), sağa bakar
   ============================================================ */
function ell(c, x, y, rx, ry, fill, rot) {
  c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, PI2); c.fillStyle = fill; c.fill();
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, PI2); c.fillStyle = fill; c.fill();
}
function fluff(c, x, y, r, col, sh) {
  circ(c, x + 0.8, y + 1.4, r, sh || '#d8cbb5');
  circ(c, x, y, r, col || '#f7f1e7');
  circ(c, x - r * 0.3, y - r * 0.32, r * 0.42, 'rgba(255,255,255,.75)');
}
function qpt(x0, y0, cx, cy, x1, y1, t) {
  var u = 1 - t;
  return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1 };
}
function furLine(c, x0, y0, cx, cy, x1, y1, n, r, col, sh) {
  for (var i = 0; i <= n; i++) {
    var p = qpt(x0, y0, cx, cy, x1, y1, i / n);
    fluff(c, p.x + Math.sin(i * 2.3) * 1.1, p.y + Math.cos(i * 1.7) * 1.1, r + ((i % 2) ? 0.9 : -0.3), col, sh);
  }
}
function beadLine(c, x0, y0, cx, cy, x1, y1, n, r, fill, shine) {
  for (var i = 0; i <= n; i++) {
    var p = qpt(x0, y0, cx, cy, x1, y1, i / n);
    circ(c, p.x, p.y, r, fill);
    circ(c, p.x - r * 0.35, p.y - r * 0.35, r * 0.38, shine || 'rgba(255,255,255,.9)');
  }
}

function leg(c, hip, foot, col, footCol, dir) {
  var kx = (hip.x + foot.x) / 2 + 8, ky = (hip.y + foot.y) / 2 - 2;
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = col; c.lineWidth = 10;
  c.beginPath(); c.moveTo(hip.x, hip.y); c.quadraticCurveTo(kx, ky, foot.x, foot.y - 3); c.stroke();
  ell(c, foot.x + 6 * dir, foot.y - 2, 12, 3.8, footCol, 0);
  circ(c, foot.x + 16 * dir, foot.y - 2.6, 2.5, footCol);
  circ(c, foot.x + 13 * dir, foot.y + 0.6, 2.3, footCol);
}

function eye(c, ch, ex, ey, o) {
  circ(c, ex, ey, 10, ch.skin);
  if (o.wide) {
    circ(c, ex, ey, 8.3, '#ffffff');
    circ(c, ex + 0.8, ey + 1, 3.1, '#2b1a10');
    circ(c, ex + 0.1, ey, 1, '#ffffff');
    return;
  }
  circ(c, ex, ey, 8, '#fffdf5');
  circ(c, ex + 2.6, ey + 2.4, 4.4, '#7a4a1e');
  circ(c, ex + 3, ey + 2.7, 2.2, '#1b110a');
  circ(c, ex + 1.7, ey + 1.2, 1.1, '#ffffff');
  var lid = ch.shade || ch.skin2;
  c.beginPath();
  if (o.blink) {
    c.arc(ex, ey, 8.4, 0, PI2);
  } else {
    c.moveTo(ex - 8.4, ey + 1.7);
    c.arc(ex, ey, 8.4, Math.PI, PI2);
    c.closePath();
  }
  c.fillStyle = lid; c.fill();
  if (ch.shade) { ell(c, ex - 1.5, ey - 4.2, 4.6, 1.8, 'rgba(255,255,255,.35)', -0.2); }
  c.lineWidth = 1.4; c.strokeStyle = 'rgba(40,24,10,.85)'; c.stroke();
  if (ch.lash) {
    c.lineWidth = 1.5; c.strokeStyle = '#1b110a'; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(ex + 7, ey - 1); c.lineTo(ex + 13.5, ey - 3.6);
    c.moveTo(ex + 6, ey - 4); c.lineTo(ex + 11, ey - 9.5);
    c.moveTo(ex + 3, ey - 7); c.lineTo(ex + 5, ey - 12.5);
    c.stroke();
  }
}

function drawCapeBack(c, ch, fl) {
  c.beginPath();
  c.moveTo(-17, -62); c.quadraticCurveTo(-26 - fl * 0.4, -30, -32 - fl, -4);
  c.lineTo(30 - fl * 0.2, -4); c.quadraticCurveTo(27, -30, 17, -62); c.closePath();
  var g = c.createLinearGradient(0, -62, 0, 0);
  g.addColorStop(0, '#a3245a'); g.addColorStop(1, '#5a0d31');
  c.fillStyle = g; c.fill();
  c.lineWidth = 2; c.strokeStyle = '#e6b94c'; c.stroke();
}
function drawCapeFront(c, ch, fl) {
  furLine(c, -32 - fl, -5, -2, 3, 30 - fl * 0.2, -5, 8, 6.3);
  furLine(c, -15, -62, -22 - fl * 0.3, -34, -27 - fl * 0.8, -8, 7, 6);
  furLine(c, 16, -62, 25, -34, 26, -8, 7, 6);
}
function drawRobe(c, ch) {
  c.beginPath();
  c.moveTo(-19, -63); c.quadraticCurveTo(-28, -40, -25, -12);
  c.lineTo(25, -12); c.quadraticCurveTo(28, -40, 19, -63); c.closePath();
  var g = c.createLinearGradient(-25, -63, 25, -12);
  g.addColorStop(0, '#1db089'); g.addColorStop(1, '#0a6a54');
  c.fillStyle = g; c.fill();
  c.fillStyle = 'rgba(240,200,90,.45)';
  var d = [[-15, -44], [-9, -30], [-18, -24], [12, -46], [17, -33], [9, -22], [-4, -20], [20, -22]];
  for (var i = 0; i < d.length; i++) { c.beginPath(); c.arc(d[i][0], d[i][1], 1.8, 0, PI2); c.fill(); }
  c.strokeStyle = '#e6b94c'; c.lineWidth = 4.5; c.lineJoin = 'round'; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-13, -63); c.lineTo(0, -37); c.lineTo(13, -63); c.stroke();
  c.lineWidth = 3; c.beginPath(); c.moveTo(-25, -12); c.lineTo(25, -12); c.stroke();
  c.fillStyle = '#f0c85a'; c.fillRect(-25.5, -34, 51, 6);
  ell(c, 0, -31, 6.5, 5.5, '#f6d777');
  c.lineWidth = 3; c.strokeStyle = '#e6b94c';
  c.beginPath(); c.moveTo(0, -28); c.lineTo(-7, -17); c.moveTo(0, -28); c.lineTo(7, -17); c.stroke();
}
function drawJacket(c, ch) {
  c.beginPath();
  c.moveTo(-19, -63); c.quadraticCurveTo(-27, -40, -24, -20);
  c.lineTo(24, -20); c.quadraticCurveTo(27, -40, 19, -63); c.closePath();
  var g = c.createLinearGradient(-25, -63, 25, -20);
  g.addColorStop(0, '#9a1c44'); g.addColorStop(1, '#5b0c24');
  c.fillStyle = g; c.fill();
  c.fillStyle = 'rgba(255,200,215,.12)';
  c.beginPath(); c.ellipse(-8, -44, 5, 11, 0.3, 0, PI2); c.fill();
  ell(c, 0, -62, 12, 4.5, '#fff6e8');
  furLine(c, -19, -63, -12, -42, -1, -32, 6, 6.2);
  furLine(c, 19, -63, 12, -42, 3, -32, 6, 6.2);
  circ(c, 2, -28, 3, '#fbf6ee'); circ(c, 2, -21, 3, '#fbf6ee');
  ell(c, 0, -56, 9, 7, '#e6b94c');
  ell(c, 0, -56, 6, 4.5, '#f6d777');
  c.fillStyle = 'rgba(160,100,20,.55)';
  c.beginPath(); c.arc(-2, -56, 1.2, 0, PI2); c.arc(2, -54, 1.2, 0, PI2); c.fill();
}
function drawCoat(c, ch) {
  ell(c, 0, -38, 26, 30, '#f2eadc');
  ell(c, 3, -40, 10, 22, ch.belly);
  furLine(c, -20, -63, -31, -36, -26, -10, 9, 6.6);
  furLine(c, 22, -63, 33, -36, 28, -10, 9, 6.6);
  furLine(c, -9, -62, -13, -40, -10, -12, 7, 5.8);
  furLine(c, 13, -62, 17, -40, 14, -12, 7, 5.8);
  furLine(c, -26, -9, 0, -1, 28, -9, 9, 6.2);
}
function drawStole(c) {
  furLine(c, -14, -62, -31, -52, -25, -24, 8, 7.4);
  furLine(c, 13, -62, 32, -50, 27, -24, 8, 7.4);
  furLine(c, -14, -62, 0, -55, 13, -62, 5, 6);
}

function drawArm(c, ch, hx, hy, t, pose) {
  var sx = 11, sy = -52;
  var sleeve = ch.coat ? '#f2eadc' : (ch.jacket ? '#7b1230' : (ch.cape ? '#7b1740' : (ch.robe ? '#12957a' : null)));
  var ex = (sx + hx) / 2 + 5, ey = (sy + hy) / 2 + 8;
  c.lineCap = 'round'; c.lineJoin = 'round';
  c.strokeStyle = sleeve || ch.skin; c.lineWidth = sleeve ? 11 : 8;
  c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(ex, ey, hx - 2, hy + 1); c.stroke();
  if (ch.coat || ch.jacket || ch.cape) {
    furLine(c, hx - 6, hy + 4, hx - 3, hy + 2, hx, hy - 1, 2, 5.2);
  } else if (ch.robe) {
    c.strokeStyle = '#e6b94c'; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 7, hy + 5); c.lineTo(hx - 1, hy - 2); c.stroke();
  }
  circ(c, hx + 1.5, hy, 5, ch.skin);
  c.strokeStyle = ch.skin; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(hx + 3, hy - 2); c.lineTo(hx + 8, hy - 5); c.moveTo(hx + 4, hy + 1); c.lineTo(hx + 9.5, hy + 1.5); c.stroke();
  if (ch.rings) {
    c.strokeStyle = '#e6b94c'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(hx + 5.5, hy - 3.4, 2, 0, PI2); c.stroke();
    c.beginPath(); c.arc(hx + 6.5, hy + 1.3, 2, 0, PI2); c.stroke();
  }
  var it = ch.item;
  if (it === 'file') {
    c.save(); c.translate(hx + 1, hy - 3); c.rotate(-0.7);
    c.fillStyle = '#f29bb5'; c.fillRect(-2, -3, 25, 6);
    c.fillStyle = '#d8708f'; c.fillRect(-2, 0.4, 25, 1.7);
    c.restore();
  } else if (it === 'mirror') {
    c.strokeStyle = '#a77f45'; c.lineWidth = 3.6;
    c.beginPath(); c.moveTo(hx + 1, hy - 1); c.lineTo(hx + 9, hy - 17); c.stroke();
    ell(c, hx + 10, hy - 29, 10.5, 13.5, '#b08a4c');
    ell(c, hx + 10, hy - 29, 8.4, 11.4, '#cfe3ee');
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(hx + 10, hy - 29, 6.2, 3.6, 4.6); c.stroke();
  } else if (it === 'fan') {
    c.save(); c.translate(hx + 1, hy - 2); c.rotate(-0.25 + Math.sin(t * 5) * 0.05);
    c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 32, -2.65, -0.5); c.closePath();
    c.fillStyle = '#f3e6d2'; c.fill();
    c.lineWidth = 2; c.strokeStyle = '#a8683f'; c.stroke();
    c.lineWidth = 1; c.strokeStyle = 'rgba(168,104,63,.75)';
    var cols = ['#e59bc8', '#9fc4f0', '#e59bc8', '#9fc4f0', '#e59bc8'];
    for (var k = 0; k < 5; k++) {
      var a = -2.45 + k * 0.42;
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 31, Math.sin(a) * 31); c.stroke();
      circ(c, Math.cos(a) * 22, Math.sin(a) * 22, 2, cols[k]);
    }
    c.restore();
  } else if (it === 'ring') {
    c.strokeStyle = '#e6b94c'; c.lineWidth = 2.2;
    c.beginPath(); c.arc(hx + 4.5, hy - 3.8, 2.6, 0, PI2); c.stroke();
    circ(c, hx + 4.5, hy - 6.4, 1.3, '#fff3b8');
  } else if (it === 'cane') {
    c.lineCap = 'round';
    c.strokeStyle = '#3a2216'; c.lineWidth = 4.2;
    c.beginPath(); c.moveTo(hx + 1, hy + 2); c.lineTo(hx + 3, -7); c.stroke();
    c.strokeStyle = '#e6b94c'; c.lineWidth = 4.2;
    c.beginPath(); c.moveTo(hx + 3, -8); c.lineTo(hx + 3, 0); c.stroke();
    circ(c, hx + 1, hy - 3, 5.8, '#e6b94c');
    circ(c, hx - 0.5, hy - 4.8, 2, '#fff3b8');
  }
}

function drawHead(c, ch, o) {
  ell(c, 6, -74, 28, 17, ch.skin);
  ell(c, 12, -67, 19, 8.5, ch.belly);
  c.lineCap = 'round';
  if (o.dead) {
    ell(c, 27, -67, 6, 7.2, '#4a0f1c');
    ell(c, 27, -63.5, 3.6, 2.6, '#d0556d');
  } else {
    c.strokeStyle = '#3b2615'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(-8, -67); c.quadraticCurveTo(14, -60.5, 35, -71.5); c.stroke();
    if (ch.lip) {
      ell(c, 27.5, -70.8, 8.6, 3.3, ch.lip, -0.1);
      ell(c, 26.8, -66.8, 7.6, 3.5, ch.lip, 0.06);
      ell(c, 25.5, -67.6, 3.2, 1.1, 'rgba(255,255,255,.55)');
      c.strokeStyle = 'rgba(40,0,15,.75)'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(19, -69.2); c.quadraticCurveTo(27, -68, 35.5, -70.2); c.stroke();
    }
    if (ch.mustache) {
      c.strokeStyle = '#2c1c12'; c.lineWidth = 2.8;
      c.beginPath(); c.moveTo(26, -71.5); c.quadraticCurveTo(32, -76.5, 38, -72.8); c.quadraticCurveTo(40.5, -71, 38.8, -69.2); c.stroke();
      c.beginPath(); c.moveTo(26, -71.5); c.quadraticCurveTo(20, -76, 14, -72); c.quadraticCurveTo(11.5, -70, 13.4, -68.4); c.stroke();
    }
  }
  ell(c, 31.5, -80, 1.4, 1, '#34461a');
  eye(c, ch, -4, -89, o);
  eye(c, ch, 17, -90, o);
  if (ch.earring) {
    c.strokeStyle = '#d9c9a8'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-20, -70); c.lineTo(-20, -66); c.stroke();
    circ(c, -20, -63, 3, '#fffaf2'); circ(c, -20.8, -63.8, 1, '#ffffff');
    circ(c, -20, -71, 1.8, '#dff3ff');
  }
  if (ch.hat) {
    circ(c, -17, -99, 5.2, '#5a3420'); circ(c, -22, -94.5, 4.2, '#5a3420'); circ(c, -13, -103, 4.4, '#6a3f26');
    c.save(); c.translate(3, -103); c.rotate(-0.14);
    ell(c, 0, 0, 31, 6.2, '#6c0f38');
    c.beginPath(); c.moveTo(-15, -2); c.lineTo(-12.5, -22); c.quadraticCurveTo(0, -27, 13.5, -22); c.lineTo(16, -2); c.closePath();
    c.fillStyle = '#8c1b4b'; c.fill();
    c.fillStyle = '#4a0c28'; c.fillRect(-14.5, -10, 30, 5);
    ell(c, -6, -17, 5, 2.6, 'rgba(255,255,255,.18)', -0.3);
    c.restore();
  }
  if (ch.feather) {
    c.fillStyle = '#eadccf';
    c.beginPath(); c.moveTo(-6, -104); c.bezierCurveTo(-18, -118, -22, -132, -36, -146);
    c.bezierCurveTo(-27, -128, -13, -114, -3, -100); c.closePath(); c.fill();
    c.strokeStyle = '#b9a28f'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(-5, -102); c.bezierCurveTo(-16, -116, -22, -130, -34, -143); c.stroke();
    circ(c, -5, -103, 4.6, '#f7e6f0'); circ(c, -6, -104.2, 1.6, '#ffffff'); circ(c, -5, -103, 4.6, 'rgba(210,122,181,.25)');
  }
  if (ch.glasses) {
    c.lineWidth = 2.3; c.strokeStyle = '#8a5a5a';
    c.beginPath(); c.ellipse(-4, -103.5, 9.5, 5.6, -0.25, 0, PI2); c.fillStyle = 'rgba(225,235,255,.4)'; c.fill(); c.stroke();
    c.beginPath(); c.ellipse(17, -104, 9.5, 5.6, -0.12, 0, PI2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(5, -105); c.lineTo(8, -105.4); c.moveTo(-13, -102); c.lineTo(-25, -95); c.stroke();
    circ(c, -11.5, -106.5, 1.2, '#ffffff'); circ(c, 25, -107.2, 1.2, '#ffffff'); circ(c, 8.5, -108.6, 1, '#ffffff');
  }
}

function drawFrog(c, ch, o) {
  var t = o.t || 0, pose = o.pose || 'run';
  var ph = t * 13, bob = 0, tilt = 0, dir = 1, fl = o.flutter || 0;
  var hipA = { x: -7, y: -22 }, hipB = { x: 7, y: -22 };
  var fA, fB, hand = { x: 27, y: -42 };
  if (pose === 'run') {
    bob = Math.abs(Math.sin(ph)) * 2.6;
    var sa = Math.sin(ph), sb = Math.sin(ph + Math.PI);
    fA = { x: -8 + 10 * sa, y: -Math.max(0, Math.cos(ph)) * 6 };
    fB = { x: 8 + 10 * sb, y: -Math.max(0, Math.cos(ph + Math.PI)) * 6 };
  } else if (pose === 'idle') {
    bob = Math.sin(t * 3) * 1.2;
    fA = { x: -9, y: 0 }; fB = { x: 9, y: 0 };
  } else if (pose === 'jump') {
    fA = { x: -31, y: -15 }; fB = { x: -21, y: -7 }; tilt = -0.1; dir = -1; fl = Math.max(fl, 8);
  } else if (pose === 'fall') {
    fA = { x: -6, y: -2 }; fB = { x: 10, y: -3 }; tilt = 0.07; fl = Math.max(fl, 4);
  } else if (pose === 'glide') {
    var sw = Math.sin(t * 5) * 3;
    fA = { x: -5 + sw, y: -7 }; fB = { x: 7 - sw, y: -6 }; fl = Math.max(fl, 6);
  } else {
    fA = { x: -15, y: -4 }; fB = { x: 17, y: -6 }; hand = { x: 22, y: -72 };
  }
  if (ch.item === 'mirror' && pose === 'dead') hand = { x: 20, y: -66 };
  var it = ch.item;
  if (pose !== 'dead') {
    if (it === 'mirror') hand = { x: 27, y: -44 };
    else if (it === 'fan') hand = { x: 28, y: -47 };
    else if (it === 'ring') hand = { x: 28, y: -46 };
    else if (it === 'cane') hand = { x: 27, y: -38 };
  }
  var dead = (pose === 'dead');
  var blink = !dead && (Math.sin(t * 1.7) > 0.985 || (t % 4.3) < 0.1);

  c.save();
  if (tilt) c.rotate(tilt);
  c.translate(0, -bob);
  if (ch.cape) drawCapeBack(c, ch, fl);
  var legNear = ch.legCol || ch.skin, legFar = ch.legCol ? '#5a0d24' : ch.skin2;
  leg(c, hipB, fB, legFar, ch.skin2, dir);
  leg(c, hipA, fA, legNear, ch.skin, dir);
  ell(c, 0, -42, 21, 24, ch.skin);
  ell(c, 5, -40, 13, 18, ch.belly);
  circ(c, -11, -50, 2.4, 'rgba(60,110,30,.28)'); circ(c, -6, -34, 2, 'rgba(60,110,30,.28)'); circ(c, -13, -38, 1.6, 'rgba(60,110,30,.28)');
  if (ch.robe) drawRobe(c, ch);
  if (ch.jacket) drawJacket(c, ch);
  if (ch.coat) drawCoat(c, ch);
  if (ch.stole) drawStole(c);
  if (ch.cape) drawCapeFront(c, ch, fl);
  if (ch.pearls) beadLine(c, -12, -60, 0, -43, 12, -60, 9, 2.5, '#fbf6ee');
  if (ch.diamonds) {
    beadLine(c, -12, -60, 0, -43, 12, -60, 10, 2.8, '#e9f7ff', 'rgba(255,255,255,1)');
    ell(c, 0, -48, 2.6, 4.2, '#dff3ff'); ell(c, -0.8, -49, 0.9, 1.6, '#ffffff');
  }
  if (ch.medallion) {
    c.strokeStyle = '#e6b94c'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(-9, -60); c.quadraticCurveTo(0, -42, 9, -60); c.stroke();
    circ(c, 0, -47, 5.2, '#e6b94c'); circ(c, 0, -47, 3.2, '#f8dc7c'); circ(c, -1, -48, 1, '#fff6c8');
  }
  if (ch.brooch) {
    c.strokeStyle = '#e6b94c'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-12, -60); c.lineTo(-2, -57); c.moveTo(14, -60); c.lineTo(2, -57); c.stroke();
    circ(c, 0, -56.5, 5, '#e6b94c'); circ(c, 0, -56.5, 2.8, '#f4eefa'); circ(c, -0.8, -57.2, 0.9, '#ffffff');
  }
  drawHead(c, ch, { blink: blink, wide: dead, dead: dead });
  drawArm(c, ch, hand.x, hand.y, t, pose);
  c.restore();
}

/* Diva Süzülüşü: paraşüt (kürk / yelpaze / pelerin) */
function drawCanopy(c, ch, t, k) {
  var cp = ch.canopy;
  c.save();
  c.translate(0, -112);
  c.scale(0.4 + 0.6 * k, 0.3 + 0.7 * k);
  c.rotate(Math.sin(t * 4) * 0.045);
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(230,185,76,.95)';
  var tx = [-40, -16, 16, 40];
  c.beginPath();
  c.moveTo(tx[0], -8); c.lineTo(-11, 56);
  c.moveTo(tx[1], -3); c.lineTo(-7, 56);
  c.moveTo(tx[2], -3); c.lineTo(9, 56);
  c.moveTo(tx[3], -8); c.lineTo(13, 56);
  c.stroke();
  if (cp.fan) {
    c.beginPath(); c.moveTo(0, 22); c.arc(0, 22, 66, Math.PI + 0.12, PI2 - 0.12); c.closePath();
    c.fillStyle = cp.main; c.fill();
    c.lineWidth = 2.4; c.strokeStyle = cp.trim; c.stroke();
    c.lineWidth = 1; c.strokeStyle = 'rgba(168,104,63,.8)';
    var cs = ['#e59bc8', '#9fc4f0', '#e59bc8', '#9fc4f0', '#e59bc8', '#9fc4f0', '#e59bc8'];
    for (var i = 0; i < 7; i++) {
      var a = Math.PI + 0.12 + (i + 0.5) * ((Math.PI - 0.24) / 7);
      c.beginPath(); c.moveTo(0, 22); c.lineTo(Math.cos(a) * 66, 22 + Math.sin(a) * 66); c.stroke();
      circ(c, Math.cos(a) * 48, 22 + Math.sin(a) * 48, 3, cs[i]);
    }
  } else {
    c.beginPath(); c.moveTo(-48, 4);
    c.quadraticCurveTo(-50, -44, 0, -50);
    c.quadraticCurveTo(50, -44, 48, 4);
    for (var j = 0; j < 8; j++) { c.quadraticCurveTo(42 - j * 12, 15, 36 - j * 12, 4); }
    c.closePath();
    var g = c.createLinearGradient(0, -50, 0, 6);
    g.addColorStop(0, cp.main); g.addColorStop(1, cp.main);
    c.fillStyle = g; c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)';
    c.beginPath(); c.ellipse(-16, -30, 14, 8, -0.4, 0, PI2); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.16)'; c.lineWidth = 1.2;
    c.beginPath();
    for (var r = -3; r <= 3; r++) { c.moveTo(0, -49); c.quadraticCurveTo(r * 13, -26, r * 14, 4); }
    c.stroke();
    if (cp.fur) { furLine(c, -48, 3, 0, 14, 48, 3, 11, 6.4, cp.trim, '#cdbfa8'); }
    else { c.strokeStyle = cp.trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-48, 4); c.quadraticCurveTo(0, 16, 48, 4); c.stroke(); }
  }
  c.restore();
}

/* ============================================================
   OYUN MOTORU
   ============================================================ */
var cv = $('c'), ctx = cv.getContext('2d');
var W = 360, H = 640, S = 1, DPR = 1, GY = 462, FX = 90;
var FSC = 1.25;
var START_SPEED = 225, MAX_SPEED = 470, GLIDE_FALL = 95;
var PEARL_PTS = 5, GOLD_PTS = 15, GEM_PTS = 40;
var mode = 'menu';
var G = null;
var held = false, activePtr = {}, activeCount = 0;
var lastName = '';
var bgCanvas = null;
var tipTimer = null;

function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

/* ---------- boyut / arka plan ---------- */
function resize() {
  var app = $('app');
  var cw = app.clientWidth || 360, chh = app.clientHeight || 640;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.round(cw * DPR); cv.height = Math.round(chh * DPR);
  S = chh / H; W = cw / S; FX = clamp(W * 0.27, 70, 104);
  buildBg();
}
function buildBg() {
  bgCanvas = document.createElement('canvas');
  bgCanvas.width = cv.width; bgCanvas.height = cv.height;
  var c = bgCanvas.getContext('2d');
  c.setTransform(DPR * S, 0, 0, DPR * S, 0, 0);
  var g = c.createLinearGradient(0, 0, 0, GY);
  g.addColorStop(0, '#190d30'); g.addColorStop(0.45, '#4f2358'); g.addColorStop(0.78, '#bb5560'); g.addColorStop(1, '#f2a862');
  c.fillStyle = g; c.fillRect(0, 0, W, GY + 2);
  for (var i = 0; i < 46; i++) {
    c.fillStyle = 'rgba(255,240,220,' + (0.25 + hash(i * 3.3) * 0.55) + ')';
    c.beginPath(); c.arc(hash(i) * W, hash(i + 40) * GY * 0.55, 0.6 + hash(i + 9) * 1.2, 0, PI2); c.fill();
  }
  var sx = W * 0.7, sy = GY - 175;
  var rg = c.createRadialGradient(sx, sy, 8, sx, sy, 130);
  rg.addColorStop(0, 'rgba(255,226,180,.95)'); rg.addColorStop(0.35, 'rgba(255,170,130,.35)'); rg.addColorStop(1, 'rgba(255,150,120,0)');
  c.fillStyle = rg; c.fillRect(sx - 140, sy - 140, 280, 280);
  c.fillStyle = '#ffe6c4'; c.beginPath(); c.arc(sx, sy, 38, 0, PI2); c.fill();
  c.fillStyle = 'rgba(255,190,150,.5)'; c.beginPath(); c.arc(sx - 9, sy - 6, 9, 0, PI2); c.arc(sx + 12, sy + 10, 6, 0, PI2); c.fill();
}

function drawTrees(c, off, baseY, hh, col, spacing, seed, moss, spire) {
  var k0 = Math.floor(off / spacing), n = Math.ceil(W / spacing) + 2;
  for (var i = -1; i < n; i++) {
    var k = k0 + i;
    var x = k * spacing - off + hash(k + seed) * spacing * 0.5;
    var h = hh * (0.55 + 0.45 * hash(k * 3.1 + seed));
    var w = spacing * (0.34 + 0.2 * hash(k * 7.7 + seed));
    c.fillStyle = col;
    if (spire) {
      var sw = spacing * (0.3 + 0.12 * hash(k * 5.3 + seed));
      c.fillRect(x - 2, baseY - h * 0.16, 4, h * 0.16);
      for (var ti = 0; ti < 4; ti++) {
        var ty = baseY - h * 0.1 - ti * h * 0.2, tw = sw * (1 - ti * 0.2);
        c.beginPath(); c.moveTo(x - tw * 0.5, ty); c.lineTo(x, ty - h * 0.34); c.lineTo(x + tw * 0.5, ty); c.closePath(); c.fill();
      }
      continue;
    }
    c.beginPath();
    c.moveTo(x - w * 0.16, baseY); c.lineTo(x - w * 0.1, baseY - h * 0.45);
    c.quadraticCurveTo(x - w, baseY - h * 0.55, x - w * 0.5, baseY - h * 0.8);
    c.quadraticCurveTo(x - w * 0.2, baseY - h, x, baseY - h);
    c.quadraticCurveTo(x + w * 0.2, baseY - h, x + w * 0.5, baseY - h * 0.8);
    c.quadraticCurveTo(x + w, baseY - h * 0.55, x + w * 0.1, baseY - h * 0.45);
    c.lineTo(x + w * 0.16, baseY); c.closePath(); c.fill();
    if (moss) {
      c.strokeStyle = moss; c.lineWidth = 1.6; c.beginPath();
      for (var m = 0; m < 4; m++) {
        var mx = x - w * 0.7 + m * w * 0.46, my = baseY - h * 0.58 + (m % 2) * 7;
        c.moveTo(mx, my); c.lineTo(mx + Math.sin(m + k) * 3, my + 16 + 12 * hash(k + m));
      }
      c.stroke();
    }
  }
}

/* ---------- oyun durumu ---------- */
function newGame() {
  G = {
    state: 'playing', t: 0, camX: 0, speed: START_SPEED, score: 0, bonus: 0, pearls: 0, golds: 0, gems: 0,
    f: { y: GY, vy: 0, dx: 0, rot: 0, onGround: true, holdJump: false, holdT: 0, gliding: false, glideLeft: 1, squash: 0, buffer: 0, canopyT: 0 },
    puddles: [], geysers: [], balls: [], items: [], parts: [], pops: [], bubble: null,
    nextWX: 620, deadT: 0, dead: null, shake: 0, _ds: -1, _gb: -1, bubT: 0
  };
}
function addPuddle(wx, w) { G.puddles.push({ wx: wx, w: w, seed: Math.random() * 50 }); }
function addGeyser(wx) { G.geysers.push({ wx: wx, t: 0, ph: Math.random() * 2.5, prev: 0 }); }
function addItem(wx, y, type) { G.items.push({ wx: wx, y: y, type: type, got: false, r: type === 'gem' ? 10 : 9 }); }
function gap(sp) { return sp * rnd(0.85, 1.4) + 70; }

function spawnPattern() {
  var g = G, sp = g.speed, d = g.camX, wx = g.nextWX, len = 0, i;
  var kinds = ['puddle', 'puddle'];
  if (d > 1800) kinds.push('trail');
  if (d > 2600) kinds.push('geyser');
  if (d > 6000) kinds.push('ball');
  if (d > 9000) { kinds.push('combo'); kinds.push('puddle'); }
  var k = pick(kinds);
  if (k === 'puddle') {
    var maxw = Math.max(100, Math.min(240, sp * 0.74));
    var w = d < 1500 ? rnd(80, 115) : rnd(80, maxw);
    addPuddle(wx, w);
    for (i = 0; i < 5; i++) {
      var tt = (i + 0.5) / 5;
      addItem(wx + w * tt, GY - 48 - Math.sin(Math.PI * tt) * 74, (i === 2 && w > 150) ? 'gold' : 'pearl');
    }
    if (Math.random() < 0.22) addItem(wx + w * 0.5, GY - 150, 'gem');
    len = w;
  } else if (k === 'geyser') {
    addGeyser(wx + 30);
    addItem(wx + 30, GY - 120, 'pearl'); addItem(wx + 62, GY - 122, 'pearl');
    len = 80;
  } else if (k === 'ball') {
    var low = Math.random() < 0.55;
    g.balls.push({ wx: wx + 170, y: GY - (low ? 34 : 128), v: rnd(70, 150), wob: rnd(0, 6), low: low });
    len = 260;
  } else if (k === 'trail') {
    var n = 6;
    for (i = 0; i < n; i++) addItem(wx + 20 + i * 34, GY - 22, i === n - 1 ? 'gold' : 'pearl');
    len = n * 34 + 30;
  } else {
    addGeyser(wx + 30);
    var w2 = rnd(85, Math.max(95, Math.min(150, sp * 0.5)));
    var px = wx + 30 + sp * 0.62;
    addPuddle(px, w2);
    addItem(px + w2 * 0.5, GY - 130, 'gem');
    len = px - wx + w2;
  }
  g.nextWX = wx + len + gap(sp);
}

function inPuddle(x) {
  for (var i = 0; i < G.puddles.length; i++) {
    var p = G.puddles[i], sx = p.wx - G.camX;
    if (x > sx + 7 && x < sx + p.w - 7) return true;
  }
  return false;
}
function gCycle(gs) { return (gs.t + gs.ph) % 2.5; }
function gHeight(gs) {
  var c = gCycle(gs);
  if (c < 1.3) return 0;
  if (c < 1.45) return (c - 1.3) / 0.15 * 95;
  if (c < 1.95) return 95;
  if (c < 2.15) return 95 * (1 - (c - 1.95) / 0.2);
  return 0;
}

/* ---------- parçacıklar / yazılar ---------- */
function addP(x, y, vx, vy, life, r, col, type, grav, wf) {
  if (G.parts.length > 170) G.parts.shift();
  G.parts.push({ x: x, y: y, vx: vx, vy: vy, life: life, max: life, r: r, col: col, type: type || 'mud', g: grav === undefined ? 900 : grav, wf: wf === undefined ? 0.7 : wf });
}
function splash(x, y, n) {
  for (var i = 0; i < n; i++) addP(x + rnd(-12, 12), y, rnd(-160, 160), rnd(-480, -120), rnd(0.5, 1.0), rnd(2.5, 6), pick(['#5b3a24', '#6e4a2d', '#4a2e1b']), 'mud');
}
function dustPuff() {
  for (var i = 0; i < 5; i++) addP(FX + G.f.dx + rnd(-10, 10), GY, rnd(-60, 30), rnd(-60, -10), rnd(0.3, 0.5), rnd(2, 4), 'rgba(235,215,185,.8)', 'dust', 80, 1);
}
function sparkle(x, y, col) {
  for (var i = 0; i < 9; i++) { var a = rnd(0, PI2), s = rnd(50, 150); addP(x, y, Math.cos(a) * s, Math.sin(a) * s, rnd(0.35, 0.6), rnd(2, 3.6), col, 'spark', 200, 0.2); }
}
function addPop(x, y, text, col) { G.pops.push({ x: x, y: y, text: text, col: col, life: 0.9 }); }
function say(text, dur) { if (G.bubble && G.bubT > 0.3) return; G.bubble = text; G.bubT = dur || 1.7; }

/* ---------- girdi ---------- */
function startTip() {
  var el = $('tip'); el.style.display = 'block';
  if (tipTimer) clearTimeout(tipTimer);
  tipTimer = setTimeout(function () { el.style.display = 'none'; }, 5200);
}
function doJump() {
  var f = G.f;
  f.vy = -560; f.onGround = false; f.holdJump = held; f.holdT = 0; f.gliding = false; f.buffer = 0;
  sfx.jump(); dustPuff();
}
function startGlide() {
  var f = G.f;
  if (f.gliding || f.glideLeft < 0.04) return;
  f.gliding = true; f.holdJump = false; f.canopyT = 0;
  sfx.glide();
  if (Math.random() < 0.6) say(pick(['Süzülüyorum, darling!', 'Kürküm uçuyor!', 'Paraşüt değil, moda!', 'Yerçekimi bana yakışmaz.']));
}
function pressDown() {
  ensureAudio();
  held = true;
  if (mode !== 'play' || !G || G.state !== 'playing') return;
  var f = G.f;
  if (f.onGround) { doJump(); }
  else {
    if (f.vy > 0 && GY - f.y < 34 && !f.gliding) { f.buffer = 0.14; return; }
    startGlide();
  }
}
function pressUp() {
  held = false;
  if (mode !== 'play' || !G) return;
  G.f.holdJump = false; G.f.gliding = false;
}
function bindInput() {
  var opts = { passive: false };
  function releaseAll() { activePtr = {}; activeCount = 0; pressUp(); }
  if (window.PointerEvent) {
    cv.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (!activePtr[e.pointerId]) { activePtr[e.pointerId] = 1; activeCount++; }
      pressDown();
    }, opts);
    var up = function (e) {
      if (activePtr[e.pointerId]) { delete activePtr[e.pointerId]; activeCount = Math.max(0, activeCount - 1); if (activeCount === 0) pressUp(); }
    };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  } else {
    cv.addEventListener('touchstart', function (e) { e.preventDefault(); activeCount = e.touches.length; pressDown(); }, opts);
    window.addEventListener('touchend', function (e) { activeCount = e.touches.length; if (activeCount === 0) pressUp(); });
    window.addEventListener('touchcancel', function () { activeCount = 0; pressUp(); });
    cv.addEventListener('mousedown', function (e) { e.preventDefault(); activeCount = 1; pressDown(); });
    window.addEventListener('mouseup', function () { activeCount = 0; pressUp(); });
  }
  window.addEventListener('blur', releaseAll);
  window.addEventListener('keydown', function (e) {
    var tg = e.target && e.target.tagName;
    if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp' || e.code === 'KeyW') {
      if (mode === 'play') { e.preventDefault(); if (!e.repeat) pressDown(); }
    } else if ((e.code === 'KeyP' || e.key === 'Escape') && mode === 'play') {
      pauseGame();
    }
  });
  window.addEventListener('keyup', function (e) {
    if (e.code === 'Space' || e.key === ' ' || e.key === 'ArrowUp' || e.code === 'KeyW') { if (mode === 'play') pressUp(); }
  });
}

/* ---------- güncelleme ---------- */
function update(dt) {
  var g = G;
  g.t += dt;
  if (g.shake > 0) g.shake = Math.max(0, g.shake - dt);
  if (g.state === 'playing') {
    g.speed = Math.min(MAX_SPEED, START_SPEED + g.camX * 0.0052);
    g.camX += g.speed * dt;
    g.score = Math.floor(g.camX / 22) + g.bonus;
    while (g.nextWX < g.camX + W + 300) spawnPattern();
    updateFrog(dt);
    if (g.state === 'playing') checkHits();
  } else {
    g.speed *= Math.pow(0.04, dt);
    g.camX += g.speed * dt;
    if (g.state === 'dying') updateDying(dt);
  }
  updateObjects(dt);
  updateFx(dt);
}
function updateFrog(dt) {
  var f = G.f;
  f.squash = Math.max(0, f.squash - dt * 6);
  if (f.gliding) f.canopyT += dt; else f.canopyT = 0;
  if (f.buffer > 0) f.buffer -= dt;
  if (f.onGround) {
    f.glideLeft = Math.min(1, f.glideLeft + dt * 2.2);
    f.y = GY; f.vy = 0;
    if (inPuddle(FX)) f.onGround = false;
  } else {
    var gr = 2100;
    if (f.holdJump && f.vy < 0 && f.holdT < 0.22) { gr = 900; f.holdT += dt; }
    if (f.gliding) {
      f.glideLeft -= dt / 1.25;
      if (f.glideLeft <= 0) { f.glideLeft = 0; f.gliding = false; }
      else gr = Math.min(gr, 600);
    }
    f.vy += gr * dt;
    if (f.gliding && f.vy > GLIDE_FALL) f.vy = GLIDE_FALL;
    f.y += f.vy * dt;
    if (f.y >= GY) {
      if (inPuddle(FX)) { die('mud'); return; }
      f.y = GY; f.vy = 0; f.onGround = true; f.gliding = false; f.holdJump = false; f.squash = 1;
      dustPuff(); sfx.land();
      if (f.buffer > 0 && held) doJump();
    }
  }
}
function overlap(a0, a1, b0, b1, c0, c1, d0, d1) { return a0 < c1 && a1 > c0 && b0 < d1 && b1 > d0; }
function checkHits() {
  var g = G, f = g.f, i;
  var bx0 = FX - 13, bx1 = FX + 14, by0 = f.y - 84, by1 = f.y - 5;
  for (i = 0; i < g.balls.length; i++) {
    var b = g.balls[i], x = b.wx - g.camX, y = b.y + Math.sin(b.wob) * 6;
    var cx = clamp(x, bx0, bx1), cy = clamp(y, by0, by1), dx = x - cx, dy = y - cy;
    if (dx * dx + dy * dy < 144) { die('hit'); return; }
  }
  for (i = 0; i < g.geysers.length; i++) {
    var gs = g.geysers[i], gx = gs.wx - g.camX, h = gHeight(gs);
    if (overlap(bx0, bx1, by0, by1, gx - 14, gx + 14, GY - 14, GY)) { die('hit'); return; }
    if (h > 6 && overlap(bx0, bx1, by0, by1, gx - 10, gx + 10, GY - h, GY)) { die('hit'); return; }
  }
  for (i = 0; i < g.items.length; i++) {
    var it = g.items[i];
    if (it.got) continue;
    var ix = it.wx - g.camX, ddx = ix - FX, ddy = it.y - (f.y - 48);
    if (ddx * ddx + ddy * ddy < (it.r + 30) * (it.r + 30)) collect(it, ix);
  }
}
function collect(it, ix) {
  var g = G;
  it.got = true;
  if (it.type === 'pearl') { g.pearls++; g.bonus += PEARL_PTS; sfx.pearl(); sparkle(ix, it.y, '#fffaf0'); addPop(ix, it.y - 10, '+' + PEARL_PTS, '#ffffff'); }
  else if (it.type === 'gold') { g.golds++; g.bonus += GOLD_PTS; sfx.gold(); sparkle(ix, it.y, '#ffd24a'); addPop(ix, it.y - 10, '+' + GOLD_PTS, '#ffd24a'); }
  else { g.gems++; g.bonus += GEM_PTS; sfx.gem(); sparkle(ix, it.y, '#bfeaff'); addPop(ix, it.y - 10, '+' + GEM_PTS, '#bfeaff'); }
  if (Math.random() < 0.16) say(pick(CHARS[sel].quips));
}
function die(kind) {
  var g = G, f = g.f;
  if (g.state !== 'playing') return;
  g.state = 'dying'; g.deadT = 0; g.dead = { kind: kind, dirt: 0, vy: 0, bub: 0 };
  f.gliding = false; f.holdJump = false; f.onGround = false; f.rot = 0; f.dx = 0; g.shake = 0.45; g.bubble = null;
  if (kind === 'mud') { f.vy = Math.max(f.vy, 140); g.dead.vy = Math.max(f.vy, 140); splash(FX, GY + 8, 30); sfx.splat(); }
  else { f.vy = -330; splash(FX + 10, f.y - 40, 24); sfx.dirty(); g.dead.dirt = 0.7; }
  sfx.fail();
  $('tip').style.display = 'none';
  var el = $('oopsFly'); el.style.display = 'none'; void el.offsetWidth; el.style.display = 'block';
}
function updateDying(dt) {
  var g = G, f = g.f, d = g.dead;
  g.deadT += dt;
  if (d.kind === 'mud') {
    d.vy = Math.max(28, d.vy * Math.pow(0.3, dt));
    f.y += d.vy * dt; f.rot = Math.min(0.5, f.rot + dt * 0.55);
    d.dirt = Math.min(1, g.deadT / 0.9);
    d.bub -= dt;
    if (d.bub <= 0) { d.bub = 0.11; addP(FX + rnd(-14, 14), GY + 10, rnd(-10, 10), rnd(-70, -30), rnd(0.5, 0.8), rnd(2, 5), 'rgba(205,160,110,.85)', 'bubble', -30, 0.5); }
  } else {
    f.vy += 2000 * dt; f.y += f.vy * dt;
    f.dx -= dt * 70 * Math.min(1, Math.max(0, 1 - g.deadT)); f.rot = Math.max(-1.3, f.rot - dt * 5);
    if (f.y >= GY) { f.y = GY; f.vy = -f.vy * 0.28; if (Math.abs(f.vy) < 70) f.vy = 0; }
    d.dirt = Math.min(1, d.dirt + dt * 1.2);
  }
  if (g.deadT > 1.35 && g.state === 'dying') gameOver();
}
function updateObjects(dt) {
  var g = G, i;
  for (i = 0; i < g.balls.length; i++) { var b = g.balls[i]; b.wx -= b.v * dt; b.wob += dt * 5; }
  for (i = 0; i < g.geysers.length; i++) {
    var gs = g.geysers[i]; gs.t += dt;
    var c = gCycle(gs);
    if (gs.prev < 1.3 && c >= 1.3 && Math.abs(gs.wx - g.camX - FX) < 260) sfx.erupt();
    if (c >= 1.3 && c < 1.95 && Math.random() < 0.5) addP(gs.wx - g.camX + rnd(-6, 6), GY - gHeight(gs), rnd(-60, 60), rnd(-120, -20), 0.5, rnd(2, 4), '#6b4529', 'mud', 700, 1);
    gs.prev = c;
  }
  for (i = g.puddles.length - 1; i >= 0; i--) if (g.puddles[i].wx + g.puddles[i].w - g.camX < -60) g.puddles.splice(i, 1);
  for (i = g.geysers.length - 1; i >= 0; i--) if (g.geysers[i].wx - g.camX < -80) g.geysers.splice(i, 1);
  for (i = g.balls.length - 1; i >= 0; i--) if (g.balls[i].wx - g.camX < -80) g.balls.splice(i, 1);
  for (i = g.items.length - 1; i >= 0; i--) if (g.items[i].wx - g.camX < -60 || g.items[i].got) g.items.splice(i, 1);
}
function updateFx(dt) {
  var g = G, i;
  for (i = g.parts.length - 1; i >= 0; i--) {
    var p = g.parts[i];
    p.life -= dt;
    if (p.life <= 0) { g.parts.splice(i, 1); continue; }
    p.vy += p.g * dt; p.x += p.vx * dt - g.speed * dt * p.wf; p.y += p.vy * dt;
  }
  for (i = g.pops.length - 1; i >= 0; i--) {
    var q = g.pops[i]; q.life -= dt; q.y -= 46 * dt; q.x -= g.speed * dt * 0.5;
    if (q.life <= 0) g.pops.splice(i, 1);
  }
  if (g.bubT > 0) { g.bubT -= dt; if (g.bubT <= 0) g.bubble = null; }
}

/* ---------- çizim ---------- */
function carpet(c, x0, x1) {
  if (x1 <= x0) return;
  c.save(); c.beginPath(); c.rect(x0, GY - 2, x1 - x0, 18); c.clip();
  c.fillStyle = '#2d4a21'; c.fillRect(x0, GY + 8, x1 - x0, 7);
  var g = c.createLinearGradient(0, GY, 0, GY + 9);
  g.addColorStop(0, '#b02652'); g.addColorStop(1, '#6a0f2d');
  c.fillStyle = g; c.fillRect(x0, GY, x1 - x0, 9);
  c.fillStyle = '#e8b84a'; c.fillRect(x0, GY, x1 - x0, 1.6); c.fillRect(x0, GY + 7.4, x1 - x0, 1.6);
  var off = G.camX % 44;
  c.fillStyle = 'rgba(232,184,74,.9)';
  for (var x = -off; x < W + 44; x += 44) {
    if (x + 5 < x0 || x - 5 > x1) continue;
    c.beginPath(); c.moveTo(x, GY + 1.8); c.lineTo(x + 3.2, GY + 4.6); c.lineTo(x, GY + 7.2); c.lineTo(x - 3.2, GY + 4.6); c.closePath(); c.fill();
  }
  c.restore();
}
function drawGround(c) {
  var g = c.createLinearGradient(0, GY, 0, H);
  g.addColorStop(0, '#3a2418'); g.addColorStop(1, '#140a08');
  c.fillStyle = g; c.fillRect(-10, GY, W + 20, H - GY + 10);
  var cursor = -60;
  for (var i = 0; i < G.puddles.length; i++) {
    var p = G.puddles[i], sx = p.wx - G.camX;
    carpet(c, cursor, sx);
    cursor = Math.max(cursor, sx + p.w);
  }
  carpet(c, cursor, W + 60);
}
function drawPuddle(c, p) {
  var x = p.wx - G.camX, w = p.w;
  if (x > W + 30 || x + w < -30) return;
  var top = GY + 9;
  var g = c.createLinearGradient(0, top, 0, H);
  g.addColorStop(0, '#7e5634'); g.addColorStop(0.25, '#5d3a22'); g.addColorStop(1, '#27150d');
  c.fillStyle = g;
  c.beginPath(); c.moveTo(x, top + 4);
  for (var i = 0; i <= w; i += 8) c.lineTo(x + i, top + 1 + Math.sin(G.t * 2.2 + (x + i) * 0.09) * 1.6);
  c.lineTo(x + w, top + 4); c.lineTo(x + w, H + 4); c.lineTo(x, H + 4); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(x, top, 5, H - top); c.fillRect(x + w - 5, top, 5, H - top);
  c.fillStyle = 'rgba(255,225,175,.25)';
  c.beginPath(); c.ellipse(x + w * 0.34, top + 7, Math.max(4, w * 0.16), 2.2, 0, 0, PI2); c.fill();
  c.beginPath(); c.ellipse(x + w * 0.7, top + 14, Math.max(3, w * 0.1), 1.8, 0, 0, PI2); c.fill();
  var nb = Math.max(2, Math.floor(w / 45));
  for (var b = 0; b < nb; b++) {
    var ph = (G.t * 0.9 + p.seed + b * 0.37) % 1;
    var bx = x + 10 + hash(p.seed * 10 + b) * Math.max(10, w - 20), by = top + 34 - ph * 28, r = 2 + 4 * Math.sin(ph * Math.PI);
    c.strokeStyle = 'rgba(215,175,125,.85)'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(bx, by, Math.max(1, r), 0, PI2); c.stroke();
  }
}
function drawGeyser(c, gs) {
  var x = gs.wx - G.camX;
  if (x < -40 || x > W + 40) return;
  var h = gHeight(gs), cy = gCycle(gs);
  var jx = (cy > 0.75 && cy < 1.3) ? Math.sin(G.t * 60) * 1.3 : 0;
  ell(c, x + jx, GY + 1, 21, 9, '#4a2e1b');
  ell(c, x + jx, GY - 2, 16, 6.5, '#6b4529');
  if (h > 2) {
    var g = c.createLinearGradient(0, GY - h, 0, GY);
    g.addColorStop(0, '#85593a'); g.addColorStop(1, '#4d2f1c');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(x - 11, GY - 2); c.quadraticCurveTo(x - 13, GY - h * 0.5, x - 7, GY - h);
    c.lineTo(x + 7, GY - h); c.quadraticCurveTo(x + 13, GY - h * 0.5, x + 11, GY - 2); c.closePath(); c.fill();
    circ(c, x, GY - h, 10.5, '#85593a'); circ(c, x - 8, GY - h + 3, 5.5, '#6b4529'); circ(c, x + 8, GY - h + 2, 5.5, '#6b4529');
    circ(c, x - 3, GY - h - 3, 3, 'rgba(255,225,175,.3)');
  } else if (cy > 0.75 && cy < 1.3) {
    for (var k = 0; k < 3; k++) {
      var ph = (G.t * 3 + k * 0.37) % 1;
      circ(c, x + (k - 1) * 8, GY - 6 - ph * 16, 2.6 * (1 - ph * 0.4), 'rgba(170,120,80,.95)');
    }
  }
}
function drawBall(c, b) {
  var x = b.wx - G.camX, y = b.y + Math.sin(b.wob) * 6;
  if (x < -40 || x > W + 40) return;
  for (var i = 1; i <= 3; i++) circ(c, x + i * 13, y + Math.sin(b.wob - i * 0.6) * 3, 11 - i * 2.4, 'rgba(91,58,36,' + (0.55 - 0.13 * i) + ')');
  circ(c, x, y, 14.5, '#4d2f1c'); circ(c, x, y, 13, '#5f3b24');
  circ(c, x - 4, y - 6, 4.6, 'rgba(255,225,185,.3)');
  circ(c, x - 5.5, y - 1, 3.8, '#ffffff'); circ(c, x + 3.5, y - 1, 3.8, '#ffffff');
  circ(c, x - 6.4, y - 0.6, 1.8, '#111'); circ(c, x + 2.6, y - 0.6, 1.8, '#111');
  c.strokeStyle = '#2a170d'; c.lineWidth = 1.8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 10, y - 8); c.lineTo(x - 2.5, y - 4.5); c.moveTo(x + 9, y - 8.5); c.lineTo(x + 1.5, y - 4.5); c.stroke();
  ell(c, x - 1, y + 7, 4.5, 2.2, '#2a170d');
}
function drawItem(c, it) {
  var x = it.wx - G.camX;
  if (x < -20 || x > W + 20) return;
  var y = it.y + Math.sin(G.t * 4 + it.wx * 0.05) * 2.5;
  if (it.type === 'pearl') {
    circ(c, x, y, 12, 'rgba(255,255,255,.16)');
    circ(c, x, y, 7.8, '#cfc4b4'); circ(c, x, y, 7, '#f8f3eb');
    circ(c, x - 2.4, y - 2.4, 2.6, 'rgba(255,255,255,.98)');
  } else if (it.type === 'gold') {
    circ(c, x, y, 13, 'rgba(255,210,80,.2)');
    circ(c, x, y, 9.5, '#b9841f'); circ(c, x, y, 8.4, '#f0bf45'); circ(c, x, y, 5.4, '#f9d874');
    c.strokeStyle = '#c99528'; c.lineWidth = 1.2; c.beginPath(); c.arc(x, y, 5.4, 0, PI2); c.stroke();
    circ(c, x - 3, y - 3.4, 1.8, 'rgba(255,255,255,.85)');
  } else {
    circ(c, x, y, 15, 'rgba(190,235,255,.18)');
    c.beginPath(); c.moveTo(x, y - 11); c.lineTo(x + 10, y - 3); c.lineTo(x, y + 11); c.lineTo(x - 10, y - 3); c.closePath();
    var g = c.createLinearGradient(x - 10, y - 11, x + 10, y + 11);
    g.addColorStop(0, '#f2fcff'); g.addColorStop(0.5, '#a9dcf4'); g.addColorStop(1, '#6fb4de');
    c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(x - 10, y - 3); c.lineTo(x + 10, y - 3); c.moveTo(x - 4, y - 3); c.lineTo(x, y + 11); c.moveTo(x + 4, y - 3); c.lineTo(x, y + 11);
    c.moveTo(x - 4, y - 3); c.lineTo(x, y - 11); c.moveTo(x + 4, y - 3); c.lineTo(x, y - 11); c.stroke();
    var tw = (Math.sin(G.t * 6 + it.wx) + 1) / 2;
    c.strokeStyle = 'rgba(255,255,255,' + (0.4 + tw * 0.6) + ')'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(x + 9, y - 12 - tw * 2); c.lineTo(x + 9, y - 6 + tw * 2); c.moveTo(x + 6, y - 9); c.lineTo(x + 12, y - 9); c.stroke();
  }
}

var tmpC = document.createElement('canvas');
tmpC.width = 240; tmpC.height = 360;
var tctx = tmpC.getContext('2d');
var BLOBS = [];
(function () {
  for (var i = 0; i < 46; i++) BLOBS.push({ x: rnd(-34, 40), y: rnd(-112, -2), r: rnd(4, 11) });
  BLOBS.sort(function (a, b) { return b.y - a.y; });
})();
function drawFrogDirty(c, ch, o, dirt) {
  tctx.setTransform(1, 0, 0, 1, 0, 0);
  tctx.clearRect(0, 0, 240, 360);
  tctx.setTransform(2, 0, 0, 2, 120, 300);
  drawFrog(tctx, ch, o);
  tctx.globalCompositeOperation = 'source-atop';
  var n = Math.floor(BLOBS.length * dirt);
  for (var i = 0; i < n; i++) {
    var b = BLOBS[i];
    tctx.fillStyle = (i % 3 === 0) ? '#4a2e1b' : ((i % 3 === 1) ? '#5f3d25' : '#734d2f');
    tctx.beginPath(); tctx.arc(b.x, b.y, b.r, 0, PI2); tctx.fill();
  }
  tctx.globalCompositeOperation = 'source-over';
  c.drawImage(tmpC, 0, 0, 240, 360, -60, -150, 120, 180);
}
function renderFrog(c) {
  var f = G.f, ch = CHARS[sel];
  var dead = (G.state === 'dying' || G.state === 'over');
  var pose = dead ? 'dead' : (f.onGround ? 'run' : (f.gliding ? 'glide' : (f.vy < 0 ? 'jump' : 'fall')));
  var fx = FX + f.dx;
  if (!(dead && G.dead && G.dead.kind === 'mud')) {
    var hgt = clamp((GY - f.y) / 260, 0, 0.5);
    c.fillStyle = 'rgba(0,0,0,' + (0.3 - hgt * 0.4) + ')';
    c.beginPath(); c.ellipse(fx, GY + 4, 27 * (1 - hgt), 6 * (1 - hgt), 0, 0, PI2); c.fill();
  }
  c.save();
  if (dead && G.dead && G.dead.kind === 'mud') { c.beginPath(); c.rect(-200, -400, W + 400, GY + 9 + 400); c.clip(); }
  c.translate(fx, f.y);
  if (f.rot) c.rotate(f.rot);
  c.scale(FSC, FSC);
  if (f.squash > 0.01) c.scale(1 + f.squash * 0.18, 1 - f.squash * 0.18);
  var o = { t: G.t, pose: pose, flutter: Math.min(14, Math.abs(f.vy) * 0.02) };
  if (dead && G.dead && G.dead.dirt > 0) drawFrogDirty(c, ch, o, G.dead.dirt); else drawFrog(c, ch, o);
  if (pose === 'glide') drawCanopy(c, ch, G.t, Math.min(1, f.canopyT * 9));
  c.restore();
}
function drawBubble(c, x, y, text) {
  c.font = '700 13px "Trebuchet MS",system-ui,sans-serif';
  var w = c.measureText(text).width + 20, h = 26;
  var bx = clamp(x - w / 2, 6, W - w - 6), by = y - h;
  c.fillStyle = 'rgba(255,248,232,.97)'; rr(c, bx, by, w, h, 12); c.fill();
  c.strokeStyle = '#c99528'; c.lineWidth = 1.5; c.stroke();
  c.fillStyle = 'rgba(255,248,232,.97)';
  c.beginPath(); c.moveTo(x - 5, by + h - 1); c.lineTo(x + 3, by + h + 8); c.lineTo(x + 7, by + h - 1); c.closePath(); c.fill();
  c.fillStyle = '#3a0f22'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, bx + w / 2, by + h / 2 + 1);
}
function drawStar(c, x, y, r) {
  c.beginPath();
  for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, rad = (i % 2) ? r * 0.4 : r; c.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); }
  c.closePath(); c.fill();
}
function render() {
  var c = ctx, g = G, i;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(bgCanvas, 0, 0);
  var sx = 0, sy = 0;
  if (g.shake > 0) { sx = (Math.random() - 0.5) * 16 * g.shake; sy = (Math.random() - 0.5) * 12 * g.shake; }
  c.setTransform(DPR * S, 0, 0, DPR * S, sx * DPR * S, sy * DPR * S);
  drawTrees(c, g.camX * 0.08, GY - 8, 230, '#2b1740', 70, 1, null, true);
  drawTrees(c, g.camX * 0.2, GY - 2, 165, '#15301f', 120, 7, 'rgba(130,180,130,.35)');
  var mg = c.createLinearGradient(0, GY - 70, 0, GY);
  mg.addColorStop(0, 'rgba(255,190,170,0)'); mg.addColorStop(1, 'rgba(255,200,170,.38)');
  c.fillStyle = mg; c.fillRect(0, GY - 70, W, 70);
  for (i = 0; i < 12; i++) {
    var fxp = ((hash(i * 5.1) * (W + 40) - g.camX * (0.12 + hash(i) * 0.1)) % (W + 40) + (W + 40)) % (W + 40) - 20;
    var fyp = GY - 50 - hash(i + 20) * 220 + Math.sin(g.t * 1.3 + i) * 8;
    var gl = 0.5 + 0.5 * Math.sin(g.t * 2 + i * 1.7);
    c.fillStyle = 'rgba(255,240,150,' + (0.15 + gl * 0.2) + ')'; c.beginPath(); c.arc(fxp, fyp, 5, 0, PI2); c.fill();
    c.fillStyle = 'rgba(255,250,200,' + (0.5 + gl * 0.5) + ')'; c.beginPath(); c.arc(fxp, fyp, 1.5, 0, PI2); c.fill();
  }
  drawGround(c);
  for (i = 0; i < g.items.length; i++) drawItem(c, g.items[i]);
  for (i = 0; i < g.geysers.length; i++) drawGeyser(c, g.geysers[i]);
  for (i = 0; i < g.balls.length; i++) drawBall(c, g.balls[i]);
  renderFrog(c);
  for (i = 0; i < g.puddles.length; i++) drawPuddle(c, g.puddles[i]);
  for (i = 0; i < g.parts.length; i++) {
    var p = g.parts[i], a = clamp(p.life / p.max, 0, 1);
    if (p.type === 'spark') { c.fillStyle = p.col; c.globalAlpha = a; drawStar(c, p.x, p.y, p.r * 1.6); c.globalAlpha = 1; }
    else if (p.type === 'bubble') { c.strokeStyle = p.col; c.globalAlpha = a; c.lineWidth = 1.3; c.beginPath(); c.arc(p.x, p.y, p.r, 0, PI2); c.stroke(); c.globalAlpha = 1; }
    else { c.fillStyle = p.col; c.globalAlpha = Math.min(1, a * 1.5); c.beginPath(); c.arc(p.x, p.y, p.r, 0, PI2); c.fill(); c.globalAlpha = 1; }
  }
  for (i = 0; i < 4; i++) {
    var rx = ((i * 137 - g.camX * 1.25) % (W + 160) + (W + 160)) % (W + 160) - 60;
    c.strokeStyle = '#1f3a1c'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath();
    for (var q = 0; q < 3; q++) { c.moveTo(rx + q * 9, H + 4); c.quadraticCurveTo(rx + q * 9 + 4 + Math.sin(g.t + q) * 2, H - 38, rx + q * 9 + 2, H - 62 - q * 9); }
    c.stroke();
    c.fillStyle = '#5a3320';
    for (q = 0; q < 3; q++) { c.beginPath(); c.ellipse(rx + q * 9 + 2, H - 70 - q * 9, 3, 9, 0, 0, PI2); c.fill(); }
  }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  for (i = 0; i < g.pops.length; i++) {
    var pp = g.pops[i];
    c.globalAlpha = clamp(pp.life / 0.5, 0, 1);
    c.font = '800 17px "Trebuchet MS",system-ui,sans-serif';
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(40,10,30,.85)'; c.strokeText(pp.text, pp.x, pp.y);
    c.fillStyle = pp.col; c.fillText(pp.text, pp.x, pp.y);
    c.globalAlpha = 1;
  }
  if (g.bubble && g.state === 'playing') drawBubble(c, FX + 6, g.f.y - (g.f.gliding ? 232 : 142), g.bubble);
  c.setTransform(1, 0, 0, 1, 0, 0);
  updateHud();
}
function updateHud() {
  var g = G;
  if (g.score !== g._ds) { g._ds = g.score; $('vScore').textContent = g.score; }
  if (g._pc !== g.pearls) { g._pc = g.pearls; $('vPearl').textContent = g.pearls; }
  if (g._gc !== g.golds) { g._gc = g.golds; $('vGold').textContent = g.golds; }
  if (g._mc !== g.gems) { g._mc = g.gems; $('vGem').textContent = g.gems; }
  var pc = Math.round(g.f.glideLeft * 100);
  if (pc !== g._gb) { g._gb = pc; $('gbar').style.width = pc + '%'; }
}

/* ---------- karakter önizleme ---------- */
var pv = $('prev'), pctx = pv.getContext('2d');
function drawPreview(t) {
  var c = pctx, ch = CHARS[sel];
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, pv.width, pv.height);
  var g = c.createRadialGradient(84, 130, 6, 84, 130, 120);
  g.addColorStop(0, 'rgba(255,230,170,.45)'); g.addColorStop(1, 'rgba(255,230,170,0)');
  c.fillStyle = g; c.fillRect(0, 0, pv.width, pv.height);
  var top = ch.feather ? 150 : (ch.hat ? 128 : 106);
  var sc = Math.min(1.9, 190 / top);
  c.setTransform(sc, 0, 0, sc, 76, 208);
  drawFrog(c, ch, { t: t, pose: 'idle' });
  c.setTransform(1, 0, 0, 1, 0, 0);
}

/* ============================================================
   EKRANLAR / ARAYÜZ AKIŞI
   ============================================================ */
var SCREENS = { menu: 'sMenu', scores: 'sScores', how: 'sHow', pause: 'sPause', over: 'sOver' };
var saving = false, saved = false, lastHi = null, sbReq = 0;

function setMode(m) {
  mode = m;
  for (var k in SCREENS) {
    if (SCREENS.hasOwnProperty(k)) {
      var el = $(SCREENS[k]);
      if (k === m) { el.classList.add('on'); el.scrollTop = 0; } else el.classList.remove('on');
    }
  }
  if (m === 'play') $('hud').classList.add('on'); else $('hud').classList.remove('on');
  $('bPause').style.display = (m === 'play') ? 'inline-block' : 'none';
  if (m !== 'play' && m !== 'pause' && m !== 'over') $('oopsFly').style.display = 'none';
  if (m !== 'play') $('tip').style.display = 'none';
}

function buildGrid() {
  var gEl = $('grid');
  gEl.innerHTML = '';
  CHARS.forEach(function (ch, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'card' + (i === sel ? ' sel' : '');
    b.setAttribute('aria-label', ch.name);
    var im = document.createElement('img');
    im.src = PHOTOS[ch.id]; im.alt = ch.name; im.draggable = false;
    var sp = document.createElement('span');
    sp.className = 'cn'; sp.textContent = ch.name;
    b.appendChild(im); b.appendChild(sp);
    b.addEventListener('click', function () { ensureAudio(); selectChar(i, true); });
    gEl.appendChild(b);
  });
}
function selectChar(i, withSound) {
  sel = i;
  var cards = $('grid').children;
  for (var k = 0; k < cards.length; k++) {
    if (k === i) cards[k].classList.add('sel'); else cards[k].classList.remove('sel');
  }
  var ch = CHARS[i];
  $('dName').textContent = ch.name;
  $('dTitle').textContent = ch.title;
  $('dSlogan').textContent = '“' + ch.slogan + '”';
  if (withSound) sfx.click();
  drawPreview(performance.now() / 1000);
}

function startGame() {
  ensureAudio();
  sfx.click();
  newGame();
  held = false; activePtr = {}; activeCount = 0;
  $('vScore').textContent = '0'; $('vPearl').textContent = '0'; $('vGold').textContent = '0'; $('vGem').textContent = '0';
  $('gbar').style.width = '100%';
  setMode('play');
  startTip();
}
function pauseGame() {
  if (mode !== 'play' || !G || G.state !== 'playing') return;
  G.state = 'paused';
  held = false; activePtr = {}; activeCount = 0;
  setMode('pause');
}
function resumeGame() {
  if (mode !== 'pause' || !G) return;
  sfx.click();
  G.state = 'playing';
  setMode('play');
}
function toMenu() {
  sfx.click();
  G = null;
  setMode('menu');
  refreshCloud();
}

function gameOver() {
  var g = G;
  g.state = 'over';
  $('oopsFly').style.display = 'none';
  $('oScore').textContent = g.score;
  $('oPearl').textContent = g.pearls + g.golds + g.gems;
  $('oDist').textContent = Math.floor(g.camX / 50);
  $('oopsSub').textContent = CHARS[sel].lament;
  $('nameIn').value = lastName;
  saving = false; saved = false; lastHi = null;
  setSaveMsg('', '');
  var b = $('bSave'); b.disabled = false; b.textContent = 'Skoru kaydet';
  setMode('over');
}
function setSaveMsg(t, cls) { var e = $('saveMsg'); e.textContent = t; e.className = cls || ''; }

function doSave() {
  ensureAudio();
  if (saving || saved || !G) return;
  var name = $('nameIn').value.replace(/\s+/g, ' ').trim().slice(0, 20);
  if (!name) { setSaveMsg('Önce adını yaz, divam!', 'err'); return; }
  lastName = name;
  saving = true;
  var b = $('bSave'); b.disabled = true; b.textContent = 'Kaydediliyor...';
  setSaveMsg('Skor Supabase\'e gönderiliyor...', 'warn');
  sfx.click();
  insertScore(name, G.score).then(function (res) {
    saving = false;
    if (res.error) {
      b.disabled = false; b.textContent = 'Tekrar dene';
      setSaveMsg('Kaydedilemedi: ' + friendlyError(res.error), 'err');
      return;
    }
    saved = true; b.textContent = 'Kaydedildi ✓';
    if (res.local) {
      setSaveMsg('Supabase bağlı değil, skor sadece bu oturumda tutuldu. ' + sbInfo, 'warn');
    } else {
      lastHi = { name: name, puan: G.score };
      setSaveMsg('Skorun Supabase\'e kaydedildi! 🎉', 'ok');
      sfx.gem();
      setTimeout(function () { if (mode === 'over') openScores(); }, 1000);
    }
  });
}

function fmtDate(s) {
  try {
    var d = new Date(s);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: '2-digit' });
  } catch (e) { return String(s).slice(0, 10); }
}
function openScores() {
  ensureAudio();
  setMode('scores');
  loadScores();
}
function loadScores() {
  var my = ++sbReq;
  var st = $('sbStatus'), ol = $('sbList');
  st.className = 'sbStatus'; st.textContent = 'Yükleniyor...';
  ol.innerHTML = '';
  fetchScores(10).then(function (res) {
    if (my !== sbReq) return;
    if (res.error) {
      st.className = 'sbStatus err';
      st.textContent = 'Skorlar alınamadı: ' + friendlyError(res.error);
      return;
    }
    if (res.local) {
      st.textContent = sbInfo + ' (Aşağıda yalnızca bu oturumun skorları var.)';
      st.className = 'sbStatus err';
    } else {
      st.textContent = 'Supabase\'den en yüksek 10 skor' + (sb ? '' : ' (REST yedek modu)');
    }
    if (!res.rows.length) {
      var li0 = document.createElement('li');
      li0.textContent = 'Henüz skor yok. İlk rekoru sen kır!';
      li0.style.justifyContent = 'center';
      ol.appendChild(li0);
      return;
    }
    var medals = ['🥇', '🥈', '🥉'];
    var hiDone = false;
    res.rows.forEach(function (r, i) {
      var li = document.createElement('li');
      if (!hiDone && lastHi && r.oyuncu_adi === lastHi.name && r.puan === lastHi.puan) { li.className = 'me'; hiDone = true; }
      var rk = document.createElement('span'); rk.className = 'rk'; rk.textContent = i < 3 ? medals[i] : String(i + 1);
      var nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = r.oyuncu_adi;
      var dt = document.createElement('small'); dt.textContent = fmtDate(r.created_at);
      nm.appendChild(dt);
      var pt = document.createElement('span'); pt.className = 'pt'; pt.textContent = String(r.puan);
      li.appendChild(rk); li.appendChild(nm); li.appendChild(pt);
      ol.appendChild(li);
    });
  });
}
function refreshCloud() {
  var el = $('cloud');
  if (!sbConfigured()) { el.textContent = '☁️ ' + configProblem() + ' (çevrimdışı mod: skorlar yalnızca bu oturumda tutulur)'; return; }
  el.textContent = '☁️ Supabase bağlanıyor...';
  fetchScores(1).then(function (r) {
    if (r.error) { el.textContent = '☁️ Supabase hatası: ' + friendlyError(r.error); return; }
    if (r.local) { el.textContent = '☁️ ' + sbInfo; return; }
    if (!sb) { el.textContent = '☁️ Supabase bağlı (REST yedek modu)' + (r.rows.length ? ' · Rekor: ' + r.rows[0].oyuncu_adi + ' (' + r.rows[0].puan + ')' : ''); return; }
    if (r.rows.length) { el.textContent = '🏆 Rekor: ' + r.rows[0].oyuncu_adi + ' (' + r.rows[0].puan + ' puan)'; }
    else { el.textContent = '☁️ Supabase bağlı. İlk rekoru sen kır!'; }
  });
}

/* ---------- olaylar ---------- */
function bindUi() {
  $('bSound').addEventListener('click', toggleSound);
  $('bPause').addEventListener('click', function () { ensureAudio(); sfx.click(); pauseGame(); });
  $('bPlay').addEventListener('click', startGame);
  $('bScores').addEventListener('click', function () { ensureAudio(); sfx.click(); openScores(); });
  $('bHow').addEventListener('click', function () { ensureAudio(); sfx.click(); setMode('how'); });
  $('bHowBack').addEventListener('click', function () { ensureAudio(); sfx.click(); setMode('menu'); });
  $('bRefresh').addEventListener('click', function () { ensureAudio(); sfx.click(); loadScores(); });
  $('bSbPlay').addEventListener('click', startGame);
  $('bSbMenu').addEventListener('click', toMenu);
  $('bResume').addEventListener('click', resumeGame);
  $('bPauseMenu').addEventListener('click', toMenu);
  $('bSave').addEventListener('click', doSave);
  $('bAgain').addEventListener('click', startGame);
  $('bOverScores').addEventListener('click', function () { ensureAudio(); sfx.click(); openScores(); });
  $('bOverMenu').addEventListener('click', toMenu);
  $('nameIn').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $('nameIn').blur(); doSave(); } });
  $('nameIn').addEventListener('focus', function () {
    var el = $('nameIn');
    setTimeout(function () { try { el.scrollIntoView({ block: 'center' }); } catch (e) {} }, 300);
  });
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 200); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) pauseGame(); });
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
}

/* ---------- ana döngü ---------- */
var lastTs = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  var dt = (ts - lastTs) / 1000;
  if (!(dt > 0)) dt = 0.016;
  if (dt > 0.034) dt = 0.034;
  lastTs = ts;
  if (mode === 'menu') { drawPreview(ts / 1000); }
  else if (G && (mode === 'play' || mode === 'over' || mode === 'pause')) {
    if (G.state !== 'paused') update(dt);
    render();
  }
}

/* ---------- başlangıç ---------- */
initSupabase();
buildGrid();
selectChar(0, false);
setSoundLabel();
bindUi();
bindInput();
resize();
setMode('menu');
refreshCloud();
requestAnimationFrame(frame);


})();
</script>
</body>
</html>`;
  return HTML_CACHE;
}

// ============================================================================
//  KARAKTER KART GÖRSELLERİ (küçültülmüş JPEG, base64 olarak gömülü: harici link yok)
// ============================================================================
const PHOTOS = {
  c1: 'data:image/jpeg;base64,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', // Madam Lila (tırnak törpülü, mor far, kürk şal)
  c2: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAwICQsJCAwLCgsODQwOEh4UEhEREiUbHBYeLCcuLisnKyoxN0Y7MTRCNCorPVM+QkhKTk9OLztWXFVMW0ZNTkv/2wBDAQ0ODhIQEiQUFCRLMisyS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0v/wAARCADIALADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAABAUCAwYAAQf/xAA7EAACAQMCAwYDBgUDBQEAAAABAgMABBEFIRIxQQYTIlFhcRQygSMzQpGhsWJywdHwFSThFyVDU4JS/8QAGAEAAwEBAAAAAAAAAAAAAAAAAQIDAAT/xAAiEQACAgIDAAMBAQEAAAAAAAAAAQIRITEDEkEiUWETMpH/2gAMAwEAAhEDEQA/AFOnzqp8d1cIOhTBx9DRw1a4iJBlWaLkCyYP6Vl0lIxhvyq9LnAPX3rkfGmdS5Gay3vVm2ThBPQCi/ihZuPik7sHqwK/rWYsrvqMA03fUHvozazyM8RQnhJyNhUnxpFVyNht83xUkFzauOKM5BJyCKdR9o/hbXglQ8ZH4eWazZcQhIlGFRQBQt5KWVMnqc1OLalgo4JrJDWb03s7yNzb9KRy4zR9xuCaAkwa6Ik5A7b7VURVziidNtopGkuLrPw0C8TD/wDbfhT6n9Aar4TA2gMcSyy7cfyL1YefoP3oZhTu00m/1u4M+AqOfFK2ygeQHpyAp2vYq2AAe8fi/lrdkgUYc1BhWr1DsdNCpa1m77H4SMGsxPE0TtHIpV12II5UyaehWjyIcs1TMPEfeiIhstUTfeEfxVlsV6KwNjXJ8pqXQ14nyn3ojng+YV4PvDipJ19qiPnNYxYo2NR5yH0qY+WoxDic0UaegvJyKsHOq8bj3qxRvQAE2zEEbnHWmlkSbhjvsjDP0pfZLxECvop0S1t+zk80aL3ixg8eMknrUZvwaOBCYmlYOPIVzabcSDiSJ2Rc5IUkCisrGtkHbhSTZm8t63VikAtceEAD9K5oRcpF58nVaPlk1uWlSInAJrx4YWjZmgTC7Dofzp3rqRLrBEXuQOhxvSK/uYoojEwyzrjFUVsWT9KjpkMkLSK7AAZyNxvTqHQ40sLSO4H2QUyMBsXY8vyH70ZoWn276R3nHxJIBxDljHSuub0SMdwAvIHyprehSF3dJbRKvARj5Io8jApHfXurOpFtJLwn8DcLEexFde3/AAlmeRQTyyM0sl1Ca2dZUlWWMjBGMb+1OosVs9h13UbFijsWAOeBxy9vKrdVurTW7MzoBFfRDJU/+Rev1omZIdbsRJHgSKPCTzBxy9qyz7E06yKyyH5RQ033n1oqIbLQ0o8f1orYr0QHKvV+T61wr3HhphyMfWoA+KrIx4W96rUZfHrWA/C88vpXluPCT610hwrVKAYjFFAnsf2dlAtvx3MfeBzglSeKM9MAczVF5ps1n4/vYCcLMgJU+mfOmtvbvNBxAExvsHOwf2Hl67VasaRRS280LSJIAFAbBVvME/5sKj2djCK1bhxWng1+4fTZLNsFWTHFnfArNXFu9pdSQvHJGVPyycx+VEWj5Yj+E/tWmk1Zo7NMsqS2sccgBCLn61JtYuIIu6hlZU5Y9KWxklVHmoqtgW28ia5EsnVWC+GQy3YJJJIJyfag9QsmuLsONlVQpHmfT6URZAi4PojV7eStG4CEHO/LlVY4eCUzSRSRppSLGOBSgXPU7bUrRbKzfF6/eSn/AMefCvv5mjLnhW3hQYSGFFYuVzlumD1/w0BZ6bLeBpEGFzzI3aj1bxYqXZWHPp2nanblzbROAuVwu4+orEdotKazZJIctbAlc9UPkf71udOX4WZ4AdmUnH70vntnZ5IpIwY5AVZTyIpIP+csvBzT+Lox+k3xspgSfs3GG9PWgZt2YgYyScVopezA4j3VyUA5CRc/qK617I3E04M08a2y7u65zj0BFX/rDdjdkxJaxPM0aRIzufwqCTV1xoOqr4zp9xw5zngrXjUoNNX4TQ7TJX5nVcsfc/3oOXWdUDgzxyY/mBpO83mKDloxLI0blXUqw5hhgivOSj2rb3ElprkHBcp4wNpAPGn+eVZa80ua0mMMrICBs2dmHQiqQ5O28MZSAF+7+tQh+8z5UYLVAoDzoNs5FctvaoGPxHF7CqWD6BpT4ferI9oxjyojh0/IDPMx8gMVastjHkGCVwDt4wNqN/gHl2b9kAVVUYGMD0pdcDLbedHyvjDA9aDuMHPvXOkOwLWCL62ikI+3g+zY9WXp/npXsOg3UWmvfOoWMLkAncg7cqpZitwCcePGckAfWttc6nbT9l7pY2VsxgDBB8tqzdKgozkMSraQs53YYFOrbsvLPb98XCEjZeHP50ny/wAPYTxAN3Jyy/WttY63bi04nYIcZ4ScGoxUbyys5TS+KMU9m1peyRyDB4CPekupSXFnPxiAzxdCAae9ob34m9MsRK8IwpqFhbXz24uJpT3B+UOo+0P9vWmi6yLNWrYkPacyKkd7bPFDzBU5JzyJzWjse0duLYLbyIyjy5j3HOsn2ogvNQ+HSJD9kgVkChSDwgZ9vD9KdWGhWsmjx8Zb48EkSJz+vptVpdKyS7Nb0NLOc3FybkAgZAo6Ud42QN6Gs7dreFYsZwMlh1NGRpvvXG5dmyU3bspSzUgnhVT1NKdWvu8PwluxCD52HWmmqXJjgMUZ8R5kVirrVIbWRsq0kvMqvT3qnHBOQYJXk2ehaUggw4Cg7gUp7RWyW8uEP5UvsO2l5JGsNtYI/MDMmCTzoLUtXvJiXn094/Mg8QFdcVK8l1yRIxymOYMeXnXdpYviNPiuR88D92x81bcfkQfzpf8A6hDIrLuPIY3JpjFILvSbuN8n7NXYIM8ADDmelFxqSkiU2rtGemt3WBWKnff6edWWNuZELnHAvP1z0oh5+/nKhfDy9hXI5WJbe3Us2ST6mtboes2BRwu92sQHiJxRs9tkokXiIPDnHPfnRCwd1MGQd5csOEBeQ/zzrzia2LByO85ADktbs3oXr9mraTI58qreUcjVMj43HKqu8z9akhmD3myAg9c+1Sa5MspJJLFTx5QKCcdAOlV3jZibpvVVsvg4gG4eE8zmi9GjsdWlxwxRjOxXlU5blhgA9KptICY4j0Io3TdLbUrkR8fdxqvE7kZwPT1rlpOR13UbYPYRi6vo1lGUHib1ArVScNyqhGBAGAPKgbjs+LNJJbSd5GCEMjAZx5jFUaaZbSMSzkGM9R096HJdnPN9mNU0VHHFjn61JrIRKUjAB88Zx9KFvu09pYWpkLd4+PCincn+lZQ9ub03YlPCsYP3WPCR+9ZcUpq0LHibybkWuRsKFuA8UqoqNwkElwRgHyrOf9QGMnhs41QnkWJNObHXrXVU+zPBKB4o2O/08xQlxShG2LLiaVlU0Zfdhms5rPZlbsPLbMI5m3Ibk1a1yvpVTBN6SHI4u0RoyHZfSY9NvxNdHBQknPInGAB58zTzULqxALGSNf8A6FGS2dtLvIMHqQcUFJpOmEkszk/zV1LnT2MpfhktT+H1G4SO2iGeLeXGM+gpxpWlRxk208jCKVCudiBtTEadp8Z4olw3nmrkeOMjqPWmXPbVCSTZh5bZ7PvY5VxKrlTjyFVW138OsuFBMgAz5VrO12nf7aLUE3TPdyY9flP9KxB5GuivsupXFNGitUWHTo5gD31xlmYnJ4egpffpxkMrAdDmnVxFwWtrGByt6Uy+LnSRfo8l4OQWUcD9NjVO/EQPOoWt0tzCFO0qjB9RV4j4QWccKjfLbCl0KDX+FiUDmx/StnBoVvH2SkmKL36wBmY8wTv9Kw7TLNdDizwrjAIrTTdoJP8ATZbFl+8THEDjb186WVhivURicLbWUOQpmOOI9N8f1prc3K6M4toQGL48WN2P+GktuIrmzto5jgLuCDuN6ZTxRPKLqd+LGOFjsAB0A5n3rntWX/GNUvh3oG4x1NK21D4K/mthtHniTPLhO9BSaiZXlZFVIlOw6mqyHvI5rlo3KwheKQHZc52x123+lUcbEkhlcXqmJlWKMcQ3IQA1mLkXMbNmGK4jbnlBv7jz9qZKxHhbfyPnVcgxWg3ECm46ErC1Ksv+kIGP4hxgj9ajbaZO0yyW8vwxByC78v600dajiq/0YHyX4HxTanCgDiG5/iibf8jXNqcifewyRn1U0CGYHYkVat1MvJzj1qLgn4SaLJNVQjGaBmu5Jc8HF9BRfxTt82Pyr0TjrWUUvAUKxNcI24cDzqxrxwME0XczJ3Z8OTSiVuJzTpWBuh8NTSfQrm2k3Jj2J8wcisUi8dwqD8TAfrT5IDJp0lwsiqgbHCQcmlNhHx6rAvTvRXTbrI0Fg1F8g+JgU/8ArIpBMME+hIp7q5CTW7A58J6cqQynIJ/iqUNFZlEUrwseHqMH1FGtIDHxAkpjnnf/AD0oZYxNPHHspYgZPIe9aKzs9HEQhlmld+ZYYUH2FGcktk1b0JFYmWNQcimE7Fn2HJTRB7iQCCBuOKGXKuwGcUbNpEwsJbvg+yVeeedK5JoqlQJbH/bLn/1kCp28jPGzPJngBAyemNgKvsIV+BjdzgEEUBb+C5ktycjO1c22wyfWSZZ3zLGAwDEjmatt9Xe3s5bcoWDtxgg43wBv+VVXETh+HhIbljFOdJ7MPd27m7VoRzRvSqrQXVZEWnXndOsFxnus7Meaf8U2uYO7OMggjII6itCdK0+3t0SaFJsbcRG9DapBayW6i1ARohsvQjyoSraJPJmXFVkVfJVJOKFikRtXo3qLNUTIBzomLcCvCAKFlu0j5mq0klumHCQiH8TGmSbA5JF0rBjgb0vvplh8KgM/l5e9aaz07Tu54ZJXllbm3IfSh7/st3ih7Rg7ZyeI4/KrLjrYqp7FNwbhLC3Zn/27SfLnAJG/Kg9FXvNcTyBLfpTnWdKgt9Ggl4m+KSTxgnZgTjAFK9DH/eWIGMRE0X/ll1n/AKNO0EgVICOag5/Wkk2QmOE9Dypv2kJaKMH0ApZersfcClhpGntlEMbTXMcakKznALHAH1p2LCxZ+CXUPGDkFU8GfrvS2C0eSAzlkVUO43zt9KJlbSEfLW00nEdiZT+mKXkdvBHKG9jpvdSlo5YZYguCoJBP0rWz3UDdl71WIyIgB+lYjTzbTITavMrKMiMni/5q2eR5mRHYxiRSucZ5elSzZWlgvQv8Lp5jUOvGeNfrRfZ+xh1HtG0soHcJmRwORxyH50LEO4tmVZC4VeFTw8O557U27KWDSccpfhXPiwSCR5Ui2CeZUaNYIHla4aMMeWSAaqubtowQuwHICiJZBgBRwoNgKW3JU5Jz9OtVowuv7xlRjueKkMd8099HACQM5ffko3NMtVB+ElI4s4OATSPRoStxlvmYYYj1/tQVLYHKsDS5iBzkgNk/X1FLZQVpo6PHkqRwoA+CmVIzhduajcn3oe9gihcRRyRyMYvESD4Wzty6mmUBbFbtjrQ83esmY1ONvETgAE4zk+tNJraZRKQvd8DKThMFG8t+lBTqiKUC98ylgC+6gHy686dRS2K2K5EEad68nE34QBt+vP8Abap2DvM+xJqfwzSSF5X8RO5PM020bRpTKZVACn9afshI7L7KF3cY68qe20bRY8ZJHSp2loqYDFVIo1IxCMgD+9ZSKUKu0FpHc2Heuo4k36/nisjoqhNWmJzjuuvvX0lIu+Qh18LVkdS0eXTdW7yMlo7hSq8qM8rA0Hmhfr2SEU9CMZ96W3X3ch8movVywlVZAQSwA9aDn3gl96SOkUltjvSrNbvSIu8eQtKDxEDJHMUm+DuIsd9C6IGwCwwM081OFbG0hVYo4d8DunY598mgrK0k1MypDjiRCwz1PQUidNm64KbNzbrI8Ywy7HHlmm9hLHdgLKcb8QYcwaXdn7RL6+eG5MixFGLsOYOMD65r2eJ9Kv2t2fiA3Vh1FLyLJN3VjC8PdsIiThT12J9a2eimOPSYe7GOIfnWSxHqFuASFlUeBj+x9Kc6BeyS27W86CKS3OCqjAx6VOAE7sbTsSrAN4h50G7FsA4DUVOAqYXdzuT5UKq7qTzAOcVYYC1CJTbsDjGPKlPZu3Lq8zDZnIU+YG1PNRIFu5OAAOddpdulvaxxqAAq9KnPQvp4+nd+4VMh2YE8P4sefnQQtJ3MoaXCyScTqi4yRy3+lN54zKmEkMbZyGWvLa3WFAgJIHUnc1lKlSMKZNNHzvxO+c8bnJpVqVvwNxYrXT4IwKQ6wg4OeKVyyCWjO24FxdpAoyxPQVubC1WGJUVeQrNdmbGR7x7h24YV2/mNbJCqJknA6VdIWCxZROFiAZ9lB6dK9t0Er8QAKjkPOvHYTv3ZHMA+1WMREoVU8OenMUShd30aHhxg0q7SzOmmvNGUDR7gnpVst0N8sSwPXmKz/a7Uli08xDJMp8XC26/3FVirQhmLeefU5S85BERzkCvZBm0lPvU+z4C2tw2fmJ/ao4zay+maT0sl8cjfWLs30EZjicYc4/FnahdOnuLORmKsikc22o21W6mRnjg+HdW8Heb+H1FMgmoME8MPPJPAN/0qDlWCy+xbBqKF3eJ4UkY5YnbJ96sutG1G+Jn+HZ1ZBwFCD5n+tRn0CzklaWeQRuxy2JQoz7VetnYQoEj1OUYGMI/F+wNHsvBWrVSFNrPLbzGOQMjo2GVuYNaCw1JUmXHDlxwk43xz50t1K2gdFkhaVplABJQjj9ycUBB3yzIQADnqaSrdnPKLTN5E4mYsx6VN3ZssgBzy/tSuznwgB8R5uR+1XyzsqE7gE9OlVCeTXEctu6MCpCnINQsr1WhUgjGKq1DEtszqcgjxfwms3pl4ULRhjhTtmkkrRjaC4Fem4HnSSO4JHOue5YCpmG0tyoHOker3KsMc9qrlumPM0quLgNN9pumdwOtN1sWWjYaIoOnw5UAEZ9/WjZ+HgI4iABnJpfp9w0kMRKBECghR5VHUp3Yb7dSB0FWQUM7PEaGRju5yc/pQt3fgMyRndsmh5L1RZLk7kYpDfXTRZcnAAyaZIJbqGr9zhR4plYH3HlWb18zPMk7MXhlB4GPMHqp9R/zVluktzcmaRjwE1fqk0fwM0Jwc4I9GB2P70VOnRLtkjoYxp7HzLH+lQjObeYe9XaUOHTV/lJ/WqIt45PY0PWdXiGcutwA44JWx1eYj9qFk16M7LBD/APWW/c0hER8x9BUxB6t+1bpFCd5MaHXWzlVRf5IwKok1y5Y7OwHlmgzbgDOPzJryKIPKIwVXrkij1iBykWTanPLsWP5017JwSajqOHz3cSljz3pV3IDFc5A6it72Is0t7CedUf7XbjcAZ9B6VnSWAZ9CIU4OIDZQfzNFiILtxeMgsBXNEFfvHIIXJVfM0MJGmlYZww5GpmZRfv3X2kJwsgyy9KyFs3FqTKnJia0WoXOUdjtwA5FJuz1ust60jfShfxYB9bwEqKue0LCmEES1bLEO5bhYKxXbfrUDGfls2wdjtSO5hCnL5wDk0+MmqEk/DxsOpbbNBOkly/BNaGI8uJBkUylTFmvoZw3haCJscIZQQo6DpVN3K743+YZNAh5bN2WXBGcKwORjpXTz8MatnkKus5QU8Eb+4EcQJbAB3pXPK984ckrEvL1on4Zrpe9uMpF0XqapZjNIIbdMnkAOVHt4hJSvCINL3agLtt+VJ7ycyygZ8I/U011qwnsOFJCCrAEkdaSSbSmnjGtjKNKzSWIxpy/yChoOTjG+DSJ5HjOFdl25A14lxMDhZXA96PQd8lYGaqAeVW5VRyxQEkyqxBdmPXh5VU1yANo8/wAxodbN2SGDyR+f61S7RndQeLzAoBrqTO3CvsKj30jc3b86KhQrnY1s1e4uooI42LOwA3r62kS2unw2yEeBQCa+Z9hLBrzWBKchIPEx8/Svol3cYDHPCB1NTnuhk7RVKwY+QXl70KYHUMRkE7gmqpLwRKrZ2BJGf3oS5112Uoje5qMpPSA3RK/0j41WU3Pd8XPhTNTs9LtrEgo8hwMbkUuXVGY4LmrDqQIwW3qT7vDZJyY4F0U5Rkr55r2WUyg4kkTPQEbUmTUhnG9SW7DNxZ5cqVxkBTkgu4hThy7JIeX2khyP6Ur4YracMbz7IHdVBP0zXl5bxXknGWYH8WDjipfcacndMbeVgBzUnIqkUmM5poZS3MFw7cHI/hO9eQx28XjlbiVeSk7Csxi4tXwD4egO4omCeS5BVtiD0qy434xUr0H3161zJwp8o6Cr9OtZOIMo386N0vSkkj43+g8xTyO1Mb8EaKNvLY1SNR0UUaFWtWgvNJLHIlh3518+nPBJnIJ9DX2EwqyFZFGGGDXzHXtHltNSlRVUR5ypzVv0Db0hS7d42cYxUFHiooWeObZPkBXotD/EPpWtApsGqLcq6urGKzzqSc66uogN32C+ztp5iSTnAA5Vo7jxo2T4sflXV1c8tsstCG9cE8C/KopNcy8GQDgV1dUYZIWwL4tFYqTg+YO1WrMSMhsiurqs0kZE1uGHWrBcmurqWkaj1LsjmcYqS3gZSMBc88V1dW6oUqmZZEw2+N80PYA/GBejV1dVIjR2bfSH7sIT4go3Hl5UySRgxbHhY+Anl7V1dSsuWrO4OJEGOoP9DWX7b2bB4ruFiA4wwrq6qrQvplwzLFxcYPoRXqzk81WurqmUTP/Z', // Divine Pırıltı (makyaj aynalı sahne divası)
  c3: 'data:image/jpeg;base64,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', // Leydi Yelpaze (yelpaze, gözlük, kürk manto)
  c4: 'data:image/jpeg;base64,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', // Sör Kadife (bordo kadife, bıyıklı)
  c5: 'data:image/jpeg;base64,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', // Kont Baston (şapka, baston, pelerin)
  c6: 'data:image/jpeg;base64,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', // Paşa Zümrüt (zümrüt sabahlık, kürk şal)
};

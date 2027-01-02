/* 海天の神託：全シーズン図鑑の共通ナビゲーション。
 * 新イベントは下の entries に一行追加する。id は永続・重複禁止。
 * url はイベント終了後も図鑑を直接開けるURL（archive=... 等）を指定する。
 * 新ページでもこのスクリプトを読み込み、albumTabs(id) と
 * OracleAlbums.registerLocal(id, openAlbum) を使う。
 * 保存キー・排出率・イベント期間はこの一覧では変更しない。
 */
(function(global){
 'use strict';
 const entries=Object.freeze([
  Object.freeze({id:'normal',label:'通常',url:'./?mode=normal&archive=normal'}),
  Object.freeze({id:'christmas',label:'聖夜',url:'./?mode=normal&archive=christmas'}),
  Object.freeze({id:'geishun',label:'迎春',url:'./geishun-2027.html?archive=geishun'})
 ]);
 const byId=new Map(entries.map(e=>[e.id,e])),local=new Map();
 if(byId.size!==entries.length||entries.some(e=>!e.id||!e.label||!e.url))throw Error('Invalid album registry');
 const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function albumTabs(current){
  return '<div class="bookSeasonTabs" aria-label="図鑑切り替え">'+entries.map(e=>'<button type="button" data-album-id="'+escape(e.id)+'" aria-pressed="'+(e.id===current)+'" onclick="OracleAlbums.open(this.dataset.albumId)">'+escape(e.label)+'</button>').join('')+'</div>';
 }
 function open(id){
  const entry=byId.get(id);if(!entry)return false;
  if(local.has(id)){local.get(id)();return true}
  global.location.assign(entry.url);return true;
 }
 function registerLocal(id,fn){if(!byId.has(id)||typeof fn!=='function')throw Error('Invalid local album');local.set(id,fn)}
 function revealCurrent(root){
  const row=root.querySelector('.bookSeasonTabs');if(!row)return;
  const button=row.querySelector('[aria-pressed="true"]');if(!button)return;
  row.scrollLeft=Math.max(0,button.offsetLeft-row.offsetLeft-(row.clientWidth-button.offsetWidth)/2);
 }
 global.OracleAlbums=Object.freeze({entries,albumTabs,open,registerLocal,revealCurrent});
})(window);

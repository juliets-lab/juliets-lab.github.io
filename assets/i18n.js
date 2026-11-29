/* 한국어/English 화면 전환 (JULIET'S LAB 공통)
   - 화면에 나타나는 한국어 문구를 사전(I18N_EN)에 따라 영어로 바꿉니다.
   - 사전에 없는 문구(원문·전사 결과 같은 사용자 자료)는 그대로 둡니다.
   - 언어 선택은 이 브라우저에만 저장되며, 주소에 ?lang=en / ?lang=ko 를 붙여도 바뀝니다. */
(function(){
  var KEY='jl.lang';
  function getLang(){
    try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='ko'){localStorage.setItem(KEY,q);return q;}}catch(e){}
    try{var s=localStorage.getItem(KEY);if(s==='en'||s==='ko')return s;}catch(e){}
    return 'ko';
  }
  var LANG=getLang();
  var D=window.I18N_EN||{}, P=(window.I18N_EN_PATTERNS||[]).map(function(p){return [new RegExp('^'+p[0]+'$'),p[1]];});
  var KO=/[가-힣]/;
  function norm(s){return s.replace(/\s+/g,' ').trim();}
  function tr(s){
    if(s==null)return s;var str=String(s);if(!KO.test(str))return str;
    var k=norm(str);if(Object.prototype.hasOwnProperty.call(D,k))return D[k];
    for(var i=0;i<P.length;i++){var m=k.match(P[i][0]);if(m){var r=P[i][1];return typeof r==='function'?r.apply(null,m):k.replace(P[i][0],r);}}
    // 여러 줄 메시지는 줄마다 번역
    if(/\n/.test(str)){var parts=str.split('\n'),ch=false;for(var j=0;j<parts.length;j++){var t=tr(parts[j]);if(t!==parts[j])ch=true;parts[j]=t;}if(ch)return parts.join('\n');}
    if(window.I18N_DEBUG)(window.I18N_MISS=window.I18N_MISS||new Set()).add(k);
    return str;
  }
  function trText(n){
    var v=n.nodeValue;if(!v||!KO.test(v))return;
    var p=n.parentElement;if(p&&(p.closest('script,style,textarea,[data-noi18n]')||p.isContentEditable))return;
    var t=tr(v);if(t!==v){var lead=v.match(/^\s*/)[0],tail=v.match(/\s*$/)[0];n.nodeValue=lead+t+tail;}
  }
  var ATTR=['placeholder','title','aria-label','alt','data-tip'];
  function trEl(e){
    if(e.closest&&e.closest('[data-noi18n]'))return;
    for(var i=0;i<ATTR.length;i++){var a=ATTR[i];if(e.hasAttribute&&e.hasAttribute(a)){var v=e.getAttribute(a);if(KO.test(v)){var t=tr(v);if(t!==v)e.setAttribute(a,t);}}}
    if(e.tagName==='INPUT'&&/^(button|submit|reset)$/i.test(e.type)&&KO.test(e.value)){var t2=tr(e.value);if(t2!==e.value)e.value=t2;}
  }
  function walk(root){
    if(root.nodeType===3){trText(root);return;}
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
    if(root.nodeType===1){if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(root.tagName))return;trEl(root);}
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
    while((n=w.nextNode())){if(n.nodeType===3)trText(n);else trEl(n);}
  }
  var busy=false;
  function start(){
    document.documentElement.lang='en';
    if(KO.test(document.title))document.title=tr(document.title);
    walk(document.body);
    new MutationObserver(function(ms){if(busy)return;busy=true;try{
      for(var i=0;i<ms.length;i++){var m=ms[i];
        if(m.type==='characterData')trText(m.target);
        else if(m.type==='attributes')trEl(m.target);
        else for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);}
      if(KO.test(document.title))document.title=tr(document.title);
    }finally{busy=false;}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR.concat(['value'])});
  }
  if(LANG==='en'){
    var A=window.alert,C=window.confirm,PR=window.prompt;
    window.alert=function(m){return A.call(window,tr(m));};
    window.confirm=function(m){return C.call(window,tr(m));};
    window.prompt=function(m,d){return PR.call(window,tr(m),d);};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  }
  function setLang(l){try{localStorage.setItem(KEY,l);}catch(e){}
    var u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.toString());}
  /* 전환 버튼: I18N.button(className) */
  function button(cls){
    var w=document.createElement('span');w.className='langsw '+(cls||'');w.setAttribute('data-noi18n','');
    w.setAttribute('role','group');w.setAttribute('aria-label','Language');
    [['ko','한국어','KO'],['en','English','EN']].forEach(function(x){
      var b=document.createElement('button');b.type='button';b.lang=x[0];b.innerHTML='<span class="l">'+x[1]+'</span><span class="s">'+x[2]+'</span>';b.title=x[1];
      if(x[0]===LANG){b.className='on';b.setAttribute('aria-pressed','true');}else{b.setAttribute('aria-pressed','false');b.onclick=function(){setLang(x[0]);};}
      w.appendChild(b);});
    return w;
  }
  window.I18N={lang:LANG,t:function(s){return LANG==='en'?tr(s):s;},button:button,set:setLang};
})();

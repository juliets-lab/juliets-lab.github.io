/* JULIET'S LAB 공통 화면: 머리글·메뉴·바닥글과 목록 그리기.
   글과 목록 내용은 content/site.js, content/notes.js에서 고칩니다. */
(function(){
  var L = window.LAB || {};
  var MENU = [
    ['index.html','Home'],['about.html','About'],['research.html','Research Journey'],
    ['publications.html','Publications'],['patents.html','Patents & Software'],['talktrack.html','TalkTrack'],
    ['tools.html','AI Tools']
  ];
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  window.esc = esc;
  var here = (location.pathname.split('/').pop() || 'index.html');

  function header(){
    var h = document.createElement('header'); h.className='top';
    h.innerHTML = '<a class="skip" href="#main">본문 바로가기</a><div class="wrap">'+
      '<a class="brand" href="index.html"><b>JULIET\'S LAB</b><small>Language · AI · Education</small></a>'+
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">메뉴</button>'+
      '<nav class="nav" id="nav" aria-label="주 메뉴">'+MENU.map(function(m){
        return '<a href="'+m[0]+'"'+(m[0]===here?' class="on" aria-current="page"':'')+'>'+m[1]+'</a>';}).join('')+'</nav></div>';
    if(window.I18N)h.querySelector('.wrap').appendChild(I18N.button('top'));
    document.body.insertBefore(h, document.body.firstChild);
    var b = h.querySelector('.menu-btn'), n = h.querySelector('.nav');
    b.onclick = function(){ var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
  }
  function footer(){
    var f = document.createElement('footer'); f.className='foot';
    f.innerHTML = '<div class="wrap"><b>JULIET\'S LAB</b> — 이주리애의 개인 연구·개발 홈페이지입니다.<br>'+
      '© 2026 이주리애 (이화여자대학교 통역번역대학원) · 이 사이트의 글과 도구는 <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.ko" target="_blank" rel="noopener">CC BY-NC-ND 4.0</a> 조건으로 공개합니다(출처 표시, 비영리, 변경 금지). 관련 특허권 등 다른 권리에는 적용되지 않습니다.<br>'+
      '최종 업데이트 '+esc(L.updated||'')+'</div>';
    document.body.appendChild(f);
  }

  /* ---------- 목록 그리기 ---------- */
  function doiLink(p){ return p.doi ? ' <a href="https://doi.org/'+esc(p.doi)+'" target="_blank" rel="noopener">doi:'+esc(p.doi)+'</a>' : ''; }
  function pubItem(p){
    return '<li class="pub"><div class="t">'+esc(p.title)+'</div>'+
      '<div class="v">'+[esc(p.authors), p.year?esc(p.year):'', esc(p.venue)].filter(Boolean).join(' · ')+doiLink(p)+'</div>'+
      (p.note?'<div class="v">'+esc(p.note)+'</div>':'')+
      '<div style="margin-top:6px">'+
      (p.talktrack?'<span class="badge tt">TalkTrack</span>':'')+
      (p.topic?'<span class="badge wait">'+esc(p.topic)+'</span>':'')+
      '</div></li>';
  }
  window.renderPubs = function(el, opt){
    opt = opt || {};
    var list = (L.publications||[]).filter(function(p){ return !opt.talktrack || p.talktrack; });
    if (opt.flat){ el.innerHTML = '<ul class="list">'+list.map(pubItem).join('')+'</ul>'; return; }
    var topics = ['전체'].concat(list.map(function(p){return p.topic;}).filter(function(t,i,a){return t&&a.indexOf(t)===i;}));
    var cur = '전체';
    function draw(){
      var show = list.filter(function(p){return cur==='전체'||p.topic===cur;});
      var years = show.map(function(p){return p.year;}).filter(function(y,i,a){return a.indexOf(y)===i;});
      var html = '<div class="filters" role="group" aria-label="분야">'+topics.map(function(t){return '<button type="button" class="'+(t===cur?'on':'')+'">'+esc(t)+'</button>';}).join('')+'</div>';
      years.forEach(function(y){
        html += '<div class="year">'+(y?esc(y):'연도 확인 중')+'</div><ul class="list">'+show.filter(function(p){return p.year===y;}).map(pubItem).join('')+'</ul>';
      });
      el.innerHTML = html;
      el.querySelectorAll('.filters button').forEach(function(b){ b.onclick=function(){cur=b.textContent;draw();}; });
    }
    draw();
  };
  window.renderPatents = function(el){
    el.innerHTML = '<div class="tbl"><table><thead><tr><th>#</th><th>발명의 명칭</th><th>등록번호</th><th>등록일</th><th>출원번호 (출원일)</th></tr></thead><tbody>'+
      (L.patents||[]).map(function(p,i){
        return '<tr><td class="num">'+(i+1)+'</td><td>'+esc(p.title)+'</td><td class="num">제'+esc(p.reg)+'호</td><td class="num">'+esc(p.regDate)+'</td><td class="num">'+esc(p.app)+'<br><span class="muted small">'+esc(p.appDate)+'</span></td></tr>';
      }).join('')+'</tbody></table></div>';
  };
  window.renderSoftware = function(el){
    el.innerHTML = '<p class="small muted">한국저작권위원회 컴퓨터프로그램저작물 등록 기준입니다.</p><div class="grid g2">'+(L.software||[]).map(function(s){
      return '<div class="card"><h3>'+esc(s.name)+'</h3><dl class="kv small">'+
        '<dt>등록번호</dt><dd>'+(s.number?esc(s.number):'<span class="muted">확인 중</span>')+'</dd>'+
        (s.date?'<dt>등록일자</dt><dd>'+esc(s.date)+'</dd>':'')+
        (s.change?'<dt>변경 등록</dt><dd>'+esc(s.change)+'</dd>':'')+
        (s.kind?'<dt>종류</dt><dd>'+esc(s.kind)+'</dd>':'')+
        '<dt>저작자</dt><dd>'+(s.holder?esc(s.holder):'<span class="muted">확인 중</span>')+'</dd>'+
        (s.made?'<dt>창작·공표</dt><dd>'+esc(s.made.replace('창작·공표 ',''))+'</dd>':'')+
        (s.creators?'<dt>개발 참여</dt><dd>'+esc(s.creators)+'</dd>':'')+'</dl>'+
        (s.note?'<p class="small muted">'+esc(s.note)+'</p>':'')+
        (s.check?'<p><span class="badge check">등록 정보 보완 중</span></p>':'')+'</div>';
    }).join('')+'</div>';
  };
  window.renderTools = function(el, opt){
    opt = opt || {};
    var list = (L.tools||[]).filter(function(t){ return !opt.live || t.url; });
    if (opt.limit) list = list.slice(0, opt.limit);
    var card = function(t){
      var ready = !!t.url;
      return '<div class="card tool"><div class="cat">'+esc(t.cat)+'</div><h3 style="margin-top:4px">'+esc(t.name)+'</h3>'+
        '<div><span class="badge '+(ready?'proto':'wait')+'">'+esc(t.status)+'</span>'+(t.pcOnly?'<span class="badge wait">PC 전용</span>':'')+'</div>'+
        '<p class="small">'+esc(t.desc)+'</p>'+
        (ready?'<div class="meta">버전 '+esc(t.ver)+'</div>':'')+
        '<div class="go" style="margin-top:auto;padding-top:14px">'+(ready?'<a class="btn dark" href="'+esc(t.url)+'">체험하기 →</a>':'<span class="btn disabled">준비 중</span>')+'</div></div>';
    };
    if (!opt.grouped) { el.innerHTML = '<div class="grid g3">'+list.map(card).join('')+'</div>'; return; }
    var parts = [['train','통역 연습 도구','Interpreter Training'],['cai','통역 보조 도구','Computer-Assisted Interpreting (CAI)']];
    el.innerHTML = parts.map(function(p){
      var xs = list.filter(function(t){ return (t.part||'train')===p[0]; });
      if (!xs.length) return '';
      return '<h3 style="margin:22px 0 4px">'+esc(p[1])+(window.I18N&&I18N.lang==='en'?'':' <span class="small" style="font-weight:400;color:#6b7280">'+esc(p[2])+'</span>')+'</h3><div class="grid g3 fill">'+xs.map(card).join('')+'</div>';
    }).join('');
  };
  window.renderTimeline = function(el){
    el.innerHTML = '<ol class="tl">'+(L.timeline||[]).map(function(t){
      return '<li><div class="p">'+esc(t.period)+'</div><h3>'+esc(t.title)+'</h3>'+(t.items.length?'<ul>'+t.items.map(function(x){return '<li style="margin:0">'+esc(x)+'</li>';}).join('')+'</ul>':'')+
        (t.link?'<a class="small" href="'+esc(t.link)+'">자세히 보기 →</a>':'')+'</li>';
    }).join('')+'</ol>';
  };
  window.renderNews = function(el){
    el.innerHTML = '<ul class="list">'+(L.news||[]).map(function(n){
      return '<li><span class="muted small" style="display:inline-block;min-width:104px">'+esc(n.date)+'</span>'+(n.upcoming?'<span class="badge">예정</span>':'')+esc(n.text)+'</li>';
    }).join('')+'</ul>';
  };
  window.renderMedia = function(el){
    el.innerHTML = '<ul class="list">'+(L.media||[]).map(function(m){
      return '<li><div class="muted small">'+esc(m.date)+' · '+esc(m.outlet)+'</div><a class="pub" href="'+esc(m.url)+'" target="_blank" rel="noopener"><span class="t">'+esc(m.title)+'</span></a>'+(m.note?'<div class="muted small">'+esc(m.note)+'</div>':'')+'</li>';
    }).join('')+'</ul>';
  };
  window.renderLectures = function(el){
    el.innerHTML = '<ul class="list">'+(L.lectures||[]).map(function(l){
      return '<li><div class="muted small">'+esc(l.date)+' · '+esc(l.host)+(l.upcoming?' <span class="badge">예정</span>':'')+'</div>'+
        '<div class="pub"><span class="t">'+esc(l.title)+'</span></div>'+
        '<div class="small" style="margin-top:4px">'+(l.material?'<a href="'+esc(l.material)+'">자료 보기 →</a>':'<span class="muted">공개 자료 준비 중</span>')+'</div></li>';
    }).join('')+'</ul>';
  };
  window.renderNotes = function(el){
    var N = window.LAB_NOTES || [];
    var id = new URLSearchParams(location.search).get('id');
    var post = N.filter(function(n){return n.id===id;})[0];
    if (post){
      document.title = post.title + ' — JULIET\'S LAB';
      el.innerHTML = '<p><a href="notes.html">← Lab Notes 목록</a></p><article class="post"><div class="muted small">'+esc(post.date)+' · '+esc(post.tag)+'</div><h1>'+esc(post.title)+'</h1>'+post.body+'</article>';
      return;
    }
    el.innerHTML = '<ul class="list">'+N.map(function(n){
      return '<li><div class="muted small">'+esc(n.date)+' · '+esc(n.tag)+'</div><a class="pub" href="notes.html?id='+encodeURIComponent(n.id)+'"><span class="t">'+esc(n.title)+'</span></a></li>';
    }).join('')+'</ul>';
  };

  header(); footer();
  document.querySelectorAll('[data-render]').forEach(function(el){
    var f = window['render'+el.getAttribute('data-render')];
    var o = {}; try{ o = JSON.parse(el.getAttribute('data-opt')||'{}'); }catch(e){}
    if (f) f(el, o);
  });
  document.querySelectorAll('[data-count]').forEach(function(el){
    var k = el.getAttribute('data-count');
    var v = k==='toolsLive' ? (L.tools||[]).filter(function(t){return t.url;}).length : (L[k]||[]).length;
    el.textContent = v;
  });
})();

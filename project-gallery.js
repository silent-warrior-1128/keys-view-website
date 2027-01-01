/* Keys View — real project photos grouped by project and construction stage. */
(function () {
  'use strict';
  var CATS = { new:'New Construction', remodel:'Remodeling', additions:'Additions', exterior:'Exterior Restoration', hardscape:'Driveways & Hardscape', code:'Code Resolution' };
  var LABELS = { before:'Before', after:'After', work:'Work in Progress', detail:'Project Details' };
  var STAGES = ['before','after','work','detail'];
  var PRIORITY = [
    'new--51st-street-residence--miami',
    'additions--home-addition-and-remodel--miami-shores',
    'remodel--overtown-heritage-corner--overtown-miami',
    'remodel--interior-renovation--west-park',
    'new--residential-reconstruction--opa-locka',
    'hardscape--driveway-transformation--unspecified',
    'new--residential-exterior-and-landscaping--unspecified'
  ];
  // Editorial project notes describe visible work, without inventing permit status or client claims.
  var STORIES = {
    'remodel--structural-and-interior-repairs--unspecified': {headline:'Rebuild from the structure',scope:'Concrete slab removal and preparation, reinforcement, masonry, roofing and plumbing work, followed by refreshed interiors, kitchen finishes and wood-look flooring.',service:'remodel'},
    'new--51st-street-residence--miami': {headline:'From bare lot to home',scope:'Site preparation, foundation and masonry, roof framing, and a finished residence.',service:'new'},
    'additions--home-addition-and-remodel--miami-shores': {headline:'Make room for the way you live',scope:'An addition and renovation, including structural work, a covered outdoor living area and updated finishes.',service:'additions'},
    'remodel--kitchen-bath-and-interior-renovation--unspecified': {headline:'Reimagine the interior',scope:'Shower demolition and reconstruction, cabinetry, tile, doors, flooring and refreshed interior living space.',service:'remodel'},
    'remodel--interior-renovation--west-park': {headline:'Bring an older home back to life',scope:'An interior transformation with an updated kitchen, baths and flooring.',service:'remodel'},
    'remodel--overtown-heritage-corner--overtown-miami': {headline:'Preserve the character of a neighborhood',scope:'Commercial building improvements, including exterior repairs, painting, murals and storefront details.',service:'exterior'},
    'exterior--commercial-storefront-restoration--unspecified': {headline:'Give a business a better first impression',scope:'Facade repairs, refreshed paint and coordinated storefront awnings.',service:'exterior'},
    'hardscape--driveway-transformation--unspecified': {headline:'Upgrade the approach',scope:'A redesigned concrete driveway with defined green joints and a clean, geometric pattern.',service:'hardscape'},
    'new--residential-exterior-and-landscaping--unspecified': {headline:'Bring the exterior together',scope:'Residential exterior improvements, concrete and landscaping.',service:'exterior'},
    'new--residential-reconstruction--opa-locka': {headline:'Rebuild and renew',scope:'Residential demolition and reconstruction, from site conditions to a completed exterior.',service:'new'},
    'exterior--culmer-facade-beautification--overtown-miami': {headline:'Improve homes across a community',scope:'Exterior painting, stucco restoration and other facade improvements across residential buildings.',service:'exterior'},
    'exterior--siding-and-window-restoration--coconut-grove': {headline:'Restore the building envelope',scope:'Exterior siding and window restoration, showing existing conditions and installation work.',service:'exterior'},
    'exterior--st-john-restoration--unspecified': {headline:'Repair and restore',scope:'Exterior building restoration in progress, including masonry and wall surface preparation.',service:'exterior'},
    'new--residential-construction--homestead': {headline:'Build from the foundation up',scope:'Residential construction in progress, from foundation preparation to masonry, roofing and interiors.',service:'new'},
    'remodel--bathroom-remodel-details--unspecified': {headline:'Finish with care',scope:'Bathroom fixtures, tile, vanity and shower details.',service:'remodel'},
    'remodel--bathroom-renovation-examples--unspecified': {headline:'Get the details right',scope:'Bathroom demolition, substrate preparation and renovation details.',service:'remodel'},
    'exterior--on-the-job-field-work--unspecified': {headline:'Work beneath the finish',scope:'Hands-on examples of exterior repair and preparation on active jobsites.',service:'exterior'}
  };
  var SERVICE_NAMES={new:'New construction',remodel:'Remodeling',additions:'Additions',exterior:'Exterior restoration',hardscape:'Driveways & hardscape',code:'Code violations & permits'};
  var HOME_STORIES=[
    'new--51st-street-residence--miami',
    'additions--home-addition-and-remodel--miami-shores',
    'remodel--kitchen-bath-and-interior-renovation--unspecified',
    'exterior--commercial-storefront-restoration--unspecified',
    'remodel--overtown-heritage-corner--overtown-miami',
    'hardscape--driveway-transformation--unspecified',
    'new--residential-exterior-and-landscaping--unspecified'
  ];
  // Preserve source images in the archive; omit weaker or repetitive views from public galleries.
  var OMIT = new Set([
    'images/project--remodel--overtown-heritage-corner--overtown-miami--before-03.jpg',
    'images/project--remodel--structural-and-interior-repairs--unspecified--work-05.jpg',
    'images/project--exterior--commercial-storefront-restoration--unspecified--after-02.jpg',
    'images/project--new--residential-exterior-and-landscaping--unspecified--after-03.jpg',
    'images/project--remodel--kitchen-bath-and-interior-renovation--unspecified--after-03.jpg',
    'images/project--remodel--kitchen-bath-and-interior-renovation--unspecified--after-04.jpg',
    'images/project--remodel--overtown-heritage-corner--overtown-miami--after-04.jpg',
    'images/project--remodel--overtown-heritage-corner--overtown-miami--after.jpg',
    'images/project--remodel--structural-and-interior-repairs--unspecified--after-03.jpg',
    'images/project--remodel--structural-and-interior-repairs--unspecified--after-04.jpg'
  ]);
  // Selected hero photographs lead the After group and the project card.
  var AFTER_LEAD = {
    'additions--home-addition-and-remodel--miami-shores':'images/project--additions--home-addition-and-remodel--miami-shores--after-03.jpg',
    'remodel--overtown-heritage-corner--overtown-miami':'images/project--remodel--overtown-heritage-corner--overtown-miami--after-03.jpg'
  };
  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k){ n.setAttribute(k,attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function title(s) {
    return s.split('-').map(function(w){ return w==='and'?'&':w==='ojt'?'OJT':w.charAt(0).toUpperCase()+w.slice(1); }).join(' ');
  }
  function projectsFromPaths(paths) {
    if (!Array.isArray(paths)) return [];
    var pairs=Object.create(null);
    paths.forEach(function(path){
      if(typeof path!=='string')return;
      path=path.replace(/^\//,'');
      if(OMIT.has(path))return;
      var m=path.match(/^images\/project--(new|remodel|additions|code|exterior|hardscape)--([a-z0-9]+(?:-[a-z0-9]+)*)--([a-z0-9]+(?:-[a-z0-9]+)*)--(before|after|work|detail)(?:-(\d+))?(?: \((\d+)\))?\.(jpe?g|png|webp)$/i);
      if(!m)return;
      var key=m.slice(1,4).join('--').toLowerCase();
      if(!pairs[key])pairs[key]={id:key,cat:m[1].toLowerCase(),name:title(m[2]),place:m[3]==='unspecified'?'':title(m[3]),photos:{before:[],after:[],work:[],detail:[]}};
      pairs[key].photos[m[4].toLowerCase()].push({path:path,order:Number(m[5]||m[6]||1)});
    });
    return Object.keys(pairs).map(function(key){
      var p=pairs[key];
      STAGES.forEach(function(side){
        p.photos[side].sort(function(a,b){return a.order-b.order||a.path.localeCompare(b.path);});
        p.photos[side]=p.photos[side].map(function(v){return v.path;});
      });
      // Feature the clearer storefront photograph first in the Heritage Corner 'Before' gallery.
      if(p.id==='remodel--overtown-heritage-corner--overtown-miami'){
        var good=p.photos.before.findIndex(function(path){return /--before-04\.jpg$/.test(path);});
        if(good>0)p.photos.before.unshift(p.photos.before.splice(good,1)[0]);
      }
      if(p.id==='remodel--kitchen-bath-and-interior-renovation--unspecified')p.name='Kitchen, Bath & Interior Renovation';
      var preferred=AFTER_LEAD[p.id],ai=p.photos.after.indexOf(preferred);
      if(ai>0)p.photos.after.unshift(p.photos.after.splice(ai,1)[0]);
      p.cover=p.photos.after[0]||p.photos.detail[0]||p.photos.work[0]||p.photos.before[0];
      p.completed=p.photos.after.length>0;
      return p;
    }).filter(function(p){return p.cover;}).sort(function(a,b){
      var ai=PRIORITY.indexOf(a.id),bi=PRIORITY.indexOf(b.id);
      ai=ai<0?999:ai;bi=bi<0?999:bi;
      return ai-bi||Number(b.completed)-Number(a.completed)||a.name.localeCompare(b.name);
    });
  }
  function addCard(p,link,active){
    var card=el(link?'a':'button',link?{class:'card portfolio-card',href:'projects.html?project='+encodeURIComponent(p.id)}:{type:'button',class:'pcard portfolio-card'+(active?' is-current':''),'aria-label':'View photos of '+p.name});
    var cover=el('div',{class:'portfolio-cover'});cover.appendChild(el('img',{src:p.cover,alt:p.name,loading:'lazy',decoding:'async'}));card.appendChild(cover);
    var body=el('div',{class:'portfolio-body'});
    body.appendChild(el('span',{class:'tag'+(p.cat==='code'?' tag-green':'')},CATS[p.cat]));
    body.appendChild(el('h3',null,p.name));
    if(p.place)body.appendChild(el('p',null,p.place));
    if(!link && !p.completed)body.appendChild(el('span',{class:'portfolio-stage'},'Project photos'));
    card.appendChild(body);
    return card;
  }
  function serviceLink(service){
    return el('a',{class:'story-service',href:'services.html#'+service},'Explore '+SERVICE_NAMES[service].toLowerCase()+' →');
  }
  function renderHome(P){
    var home=document.getElementById('recent-projects');if(!home)return;
    // Keep the static, accessible scope panel in the portfolio even without a valid photo-list response.
    var scope=document.getElementById('home-scope');
    if(scope&&home.contains(scope))home.insertAdjacentElement('afterend',scope);
    home.innerHTML='';
    var selected=HOME_STORIES.map(function(id){return P.find(function(p){return p.id===id&&p.completed;});}).filter(Boolean);
    if(!selected.length)selected=P.filter(function(p){return p.completed;}).slice(0,7);
    if(!selected.length){home.appendChild(el('p',null,'Explore our project experience.'));return;}
    selected.forEach(function(p,i){
      var story=STORIES[p.id]||{headline:p.name,scope:'See real photos from the project.',service:p.cat};
      var href='projects.html?project='+encodeURIComponent(p.id),lead=i===0&&p.photos.work.length;
      var card=el('article',{class:'story-card'+(lead?' story-lead':'')});
      var media=el('a',{class:'story-media'+(lead?' story-pair':''),href:href,'aria-label':'See project: '+p.name});
      if(lead){
        var progress=el('div',{class:'story-frame'});progress.appendChild(el('img',{src:p.photos.work[0],alt:p.name+' during construction',loading:'lazy',decoding:'async'}));
        progress.appendChild(el('span',{class:'story-overlay'},'IN PROGRESS'));media.appendChild(progress);
      }
      var finish=el('div',{class:'story-frame'});finish.appendChild(el('img',{src:p.cover,alt:p.name,loading:'lazy',decoding:'async'}));
      if(lead)finish.appendChild(el('span',{class:'story-overlay'},'COMPLETED'));
      media.appendChild(finish);card.appendChild(media);
      var content=el('div',{class:'story-body'});
      content.appendChild(el('span',{class:'story-kicker'},SERVICE_NAMES[story.service]||CATS[p.cat]));
      content.appendChild(el('h3',null,story.headline));
      content.appendChild(el('p',{class:'story-place'},p.name+(p.place?' · '+p.place:'')));
      content.appendChild(el('p',{class:'story-scope'},story.scope));
      var links=el('div',{class:'story-links'});links.appendChild(el('a',{class:'story-project',href:href},'View project →'));
      links.appendChild(serviceLink(story.service));content.appendChild(links);
      card.appendChild(content);home.appendChild(card);
      // Preserve the first featured project high on the page, then show our trades before the remaining projects.
      if(i===0&&scope)home.appendChild(scope);
    });
    // A link from Services may arrive before the generated stories have been laid out.
    if(scope&&window.location.hash==='#home-scope')requestAnimationFrame(function(){scope.scrollIntoView({block:'start'});});
  }
  function initGallery(P){
    var grid=document.getElementById('project-photo-grid');if(!grid)return;
    var view=document.getElementById('project-photo-view'),chips=document.getElementById('project-filters'),filter='all',feat=-1;
    // Keep the project overview symmetrical, no matter how many photos each stage contains.
    var dialog=el('dialog',{class:'gallery-dialog','aria-labelledby':'gallery-dialog-title'});
    var dialogHead=el('div',{class:'gallery-dialog-head'});
    var dialogTitle=el('h3',{id:'gallery-dialog-title'});
    var dialogClose=el('button',{type:'button',class:'gallery-close','aria-label':'Close photos'},'Close ×');
    dialogHead.appendChild(dialogTitle);dialogHead.appendChild(dialogClose);
    dialog.appendChild(dialogHead);
    var dialogPhotos=el('div',{class:'gallery-dialog-photos'});
    dialog.appendChild(dialogPhotos);document.body.appendChild(dialog);
    var opener=null;
    dialogClose.addEventListener('click',function(){dialog.close();});
    dialog.addEventListener('click',function(e){if(e.target===dialog){var r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',function(){
      document.body.classList.remove('gallery-dialog-open');
      if(opener&&opener.isConnected)opener.focus({preventScroll:true});
      dialogPhotos.replaceChildren();opener=null;
    });
    function showStage(p,side,button){
      var label=LABELS[side];opener=button;
      dialogTitle.textContent=label+' · '+p.photos[side].length+' '+(p.photos[side].length===1?'photo':'photos');
      dialogPhotos.replaceChildren();
      p.photos[side].forEach(function(path,i){
        var a=el('a',{href:path,target:'_blank',rel:'noopener','aria-label':'Open '+p.name+' '+label.toLowerCase()+' photo '+(i+1)+' at full size',class:'stage-photo'});
        a.appendChild(el('img',{src:path,alt:p.name+' — '+label.toLowerCase()+' photo '+(i+1),loading:i<4?'eager':'lazy',decoding:'async'}));
        dialogPhotos.appendChild(a);
      });
      dialog.showModal();dialog.scrollTop=0;document.body.classList.add('gallery-dialog-open');
      dialogClose.focus({preventScroll:true});
    }
    function renderPhotoView(p){
      view.innerHTML='';
      var available=STAGES.filter(function(side){return p.photos[side].length;});
      view.setAttribute('data-stage-count',available.length);
      available.forEach(function(side){
        var label=LABELS[side],count=p.photos[side].length;
        var group=el('section',{class:'photo-stage photo-stage-'+side,'aria-label':label+' photos'});
        group.appendChild(el('h3',null,label));
        var button=el('button',{type:'button',class:'stage-preview','aria-haspopup':'dialog','aria-label':'View '+(count===1?'the photo':'all '+count+' photos')+' · '+label});
        var thumb=el('div',{class:'stage-preview-image'});
        thumb.appendChild(el('img',{src:p.photos[side][0],alt:p.name+' — '+label,loading:'eager',decoding:'async'}));
        button.appendChild(thumb);
        button.appendChild(el('span',{class:'stage-preview-action'},count===1?'View photo':'View all '+count+' photos'));
        button.addEventListener('click',function(){showStage(p,side,button);});
        group.appendChild(button);view.appendChild(group);
      });
    }
    function setFeature(i,scroll){
      feat=i;var p=P[i];if(!p)return;
      document.getElementById('featured').hidden=false;
      document.getElementById('featured-h').textContent=p.name;
      document.getElementById('feat-meta').textContent=CATS[p.cat]+(p.place?' · '+p.place:'');
      var scope=document.getElementById('feat-scope'),story=STORIES[p.id];
      scope.replaceChildren();
      if(story){scope.appendChild(el('p',{class:'project-story-scope'},story.scope));scope.appendChild(serviceLink(story.service));}
      else {scope.appendChild(el('p',{class:'project-story-scope'},'Explore the photos for a closer look at the work.'));scope.appendChild(serviceLink(p.cat));}
      renderPhotoView(p);renderGrid();
      if(scroll)document.getElementById('featured').scrollIntoView({behavior:'smooth',block:'start'});
    }
    function renderGrid(){
      grid.innerHTML='';var shown=0;
      P.forEach(function(p,i){
        if(filter!=='all'&&p.cat!==filter)return;shown++;
        var card=addCard(p,false,i===feat);card.addEventListener('click',function(){setFeature(i,true);});grid.appendChild(card);
      });
      document.getElementById('project-count').textContent='Showing '+shown+(shown===1?' project':' projects');
    }
    ['all','new','remodel','additions','exterior','hardscape','code'].forEach(function(k){
      if(k!=='all'&&!P.some(function(p){return p.cat===k;}))return;
      var b=el('button',{type:'button',class:'chip','data-k':k,'aria-pressed':k==='all'?'true':'false'},k==='all'?'All':CATS[k]);
      b.addEventListener('click',function(){
        filter=k;Array.prototype.forEach.call(chips.children,function(c){c.setAttribute('aria-pressed',c.getAttribute('data-k')===k?'true':'false');});renderGrid();
      });chips.appendChild(b);
    });
    renderGrid();
    var requested=new URLSearchParams(window.location.search).get('project');
    var initial=P.findIndex(function(p){return p.id===requested;});
    if(initial>=0)setFeature(initial,false);
    else if(P.length)setFeature(0,false);
    if(initial>=0)requestAnimationFrame(function(){document.getElementById('featured').scrollIntoView({block:'start'});});
    if(!P.length)document.getElementById('project-count').textContent='Project photos are temporarily unavailable.';
  }
  if(document.getElementById('project-photo-grid')||document.getElementById('recent-projects')){
    fetch('project-photos.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('Photo list unavailable');return r.json();}).then(projectsFromPaths).catch(function(){return [];}).then(function(P){renderHome(P);initGallery(P);});
  }
})();

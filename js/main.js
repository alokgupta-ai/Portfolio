(function(){
 function $(id){return document.getElementById(id)}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
 if($("cases")){
  $("cases").innerHTML=CASES.map(function(c){return '<a class="card" href="'+c.href+'"><div class="tag">'+esc(c.tag)+'</div><h3>'+esc(c.title)+'</h3><p>'+esc(c.text)+'</p><span class="go">Read case study</span></a>'}).join('')+'<div class="card empty"><h3>Next case study</h3><p>Add your next project in js/content.js.</p></div>';
  $("thoughts").innerHTML=THOUGHTS.map(function(t){return '<li><a href="'+esc(t.url)+'">'+esc(t.title)+'</a><span class="st">'+esc(t.source)+', '+esc(t.date)+'</span></li>'}).join('');
  $("learning").innerHTML=LEARNING.map(function(l){return '<li><span>'+esc(l.name)+', '+esc(l.issuer)+'</span><span class="st">'+esc(l.status)+'</span></li>'}).join('');
 }
 var y=$("year");if(y)y.textContent=new Date().getFullYear();
})();

import{c as E,d as A}from"./chunk-HODEBU5G.js";import"./chunk-GCSMHNZD.js";import{a as e}from"./chunk-3ART6PS5.js";var N="#goell{position:absolute;inset:auto 0 0 0;height:min(62%,520px);background:rgb(24 21 19/.95);color:#e9e2d5;font:500 14px/1.5 var(--mono);z-index:9;display:flex;flex-direction:column;box-shadow:0 -10px 40px rgb(0 0 0/.35);animation:up .25s;touch-action:auto;user-select:text;-webkit-user-select:text}@keyframes up{from{transform:translateY(100%)}}#goell header{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#120f0e;color:#a99f91}#goell pre{flex:1;margin:0;padding:12px 16px 0;overflow:auto;white-space:pre-wrap;word-break:break-word;font:inherit;overscroll-behavior:contain}#goell pre b{color:#8dff9a;font-weight:600}#goell pre i{color:#ffb07a;font-style:normal}#goell pre a{color:#9fecff}#goell form{display:flex;gap:9px;padding:8px 16px calc(12px + env(safe-area-inset-bottom))}#goell label{color:#8dff9a;white-space:nowrap}#goell input{flex:1;min-width:0;background:none;border:0;outline:0;color:inherit;font:inherit;font-size:16px;caret-color:#8dff9a}#goell button{background:none;border:0;color:inherit;font:inherit;padding:8px;border-radius:6px}";function U(i,C=""){let{ui:M,data:s,save:R}=i;if(document.querySelector("#goell"))return;if(!document.querySelector("#goell-css")){let a=document.createElement("style");a.id="goell-css",a.textContent=N,document.head.append(a)}let d=document.createElement("div");d.id="goell",d.dataset.solid="",d.setAttribute("role","dialog"),d.setAttribute("aria-label","a shell"),d.innerHTML='<header><span>goell</span><button aria-label="close the shell">exit</button></header><pre aria-live="polite"></pre><form><label for="g-in">~ $</label><input id="g-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="command"></form>',M.stage.append(d);let j=d.querySelector("pre"),h=d.querySelector("input"),g=d.querySelector("label"),p="",k=[],S=0,b=null,T=!1;i.input.hold("shell"),i.audio.sfx("lever");let m=(a="")=>{a&&(j.insertAdjacentHTML("beforeend",`${a}
`),j.scrollTop=j.scrollHeight)},O=a=>m(e(a)),q=(a,o=a)=>`<a href="${e(a)}" target="_blank" rel="noopener noreferrer">${e(o)}</a>`,y=()=>{T||(T=!0,d.remove(),i.input.free("shell"))};d.querySelector("header button").onclick=y;let v=i.key,D=a=>a.company.split(/[,(]/)[0].trim().replace(/[^a-z0-9]+/g,"-").replace(/-$/,""),$={"":()=>["about.txt","links.txt","todo.txt","jobs/","projects/","posts/","books/","games/","modes/","sign.bf"],jobs:()=>[...new Set(s.experience.map(D))].map(a=>`${a}.txt`),projects:()=>s.projects.map(a=>`${v(a)}.md`),posts:()=>s.posts.map(a=>`${a.slug}.md`),books:()=>s.books.map(a=>a.title),games:()=>s.games.map(a=>a.title),modes:()=>[...i.ORDER,R.d.eggs.includes("root")?"ten":".?????"]},L=a=>{let o=a.replace(/^~?\//,"").replace(/^\.\//,""),c=p&&!o.includes("/")?`${p}/${o}`:o,[t,n]=c.includes("/")?c.split("/"):["",c],l=(n||"").replace(/\.(txt|md|bf)$/,"");if(!t){if(l==="about")return`${e(s.me.line)}.
${e(s.me.about)}`;if(l==="links")return s.links.map(r=>`${r.name.padEnd(10)}${q(r.url)}`).join(`
`);if(l==="sign")return`<b>${e(E)}</b>

try: bf sign.bf`;if(l==="todo")return`[x] build a robot
[x] give it nine modes
[ ] tell people about the tenth
[x] do not write the password down in plain text`}if(t==="projects"){let r=s.projects.find(u=>v(u)===l);if(r)return`<i>${e(r.title)}</i>
${e(r.description)}
${e(r.tags.join(", "))}
${[r.link,r.code].filter(Boolean).map(u=>q(u)).join(`
`)}

break it: raid ${l}`}if(t==="jobs"){let r=s.experience.filter(u=>D(u)===l);if(r.length)return r.map(u=>`<i>${e(u.title)}, ${e(u.company)}</i>
${e(u.period)}, ${e(u.location)}
${u.highlights.map(x=>`- ${e(x)}`).join(`
`)}`).join(`

`)}if(t==="posts"){let r=s.posts.find(u=>u.slug===l);if(r)return`<i>${e(r.title)}</i>
${e(r.date)}
${e(r.summary)}
${q(`${s.me.site}blog/${r.slug}`)}`}return null},I=a=>{let[o,c,...t]=a,n=t.join(" ");return o!=="ye"||!c?`bhai ye [command]

bhai ye dikha <path>    files aur directories dikhayega
bhai ye padh <filename> file padh ke dikhayega
bhai ye kaha            abhi kaha ho wo batayega
bhai ye bol <string>    bol ke dikhayega
bhai ye dhund <naam>    talaash karega
bhai ye saaf            terminal saaf`:(i.egg("bhai"),{dikha:()=>f(`ls ${n}`),padh:()=>f(`cat ${n}`),kaha:()=>f("pwd"),bol:()=>e(n),dhund:()=>f(`find ${n}`),saaf:()=>f("clear"),bana:()=>`${e(n)} ban gaya, bhai. sirf dil mein`,nikal:()=>`${e(n)}? bhai, soch lo. nahi nikalunga`,lechal:()=>"kidhar? sab yahi theek hai, bhai",copy:()=>"ek hi kaafi hai, bhai"}[c]?.()??`bhai ko "${e(c)}" samajh nahi aaya`)},w=(a,o)=>(setTimeout(()=>{y(),i.go(a,o)},350),`mode ${a}`);function f(a){let[o,...c]=a.trim().split(/\s+/),t=c.join(" ");if(!o)return"";switch(o.toLowerCase()){case"help":case"?":return`files      <b>ls  cd  cat  pwd  find</b>
games      <b>play &lt;mode&gt;  raid &lt;project&gt;  modes</b>
about me   <b>whoami  jobs  projects  mail</b>
my games   <b>ganimverse</b>
other      <b>bf  bhai  git  docker  kubectl  ping  date  history  clear  exit</b>
and a few that are not in this list`;case"ls":case"dir":{let n=t.replace(/^-\w+\s*/,"").replace(/^~?\/?/,"").replace(/\/$/,"")||p;return t.includes("-")&&t.includes("a")&&!n?$[""]().concat(".password.gpg").join("  "):$[n]?e($[n]().join(n&&n!=="modes"?`
`:"  ")):`ls: ${e(t)}: no such directory`}case"cd":{let n=t.replace(/^~?\/?/,"").replace(/\/$/,"");if(!n||n==="..")p="";else if($[n])p=n;else return i.ORDER.includes(n)?w(n):`cd: ${e(t)}: no such directory`;return g.textContent=`~${p?`/${p}`:""} $`,""}case"cat":case"less":case"more":case"head":return t?L(t)??`cat: ${e(t)}: no such file`:"cat: meow";case"pwd":return`/home/ganimtron_10${p?`/${p}`:""}`;case"echo":return e(t.replace(/^["']|["']$/g,""));case"find":case"grep":{let n=t.replace(/["']/g,"").toLowerCase();if(!n)return"find what?";let l=Object.entries($).flatMap(([r,u])=>u().filter(x=>x.toLowerCase().includes(n)).map(x=>r?`${r}/${x}`:x));return e(l.slice(0,20).join(`
`)||"nothing")}case"whoami":return"ganimtron_10. built by praneeth";case"who":return"you, me, and a whale";case"jobs":return e(s.experience.map(n=>`${n.period.padEnd(24)}${n.title}, ${n.company}`).join(`
`));case"projects":return p="projects",g.textContent="~/projects $",f("ls");case"modes":return e(i.ORDER.map((n,l)=>`${l+1} ${n}`).join(`
`))+`
10 ?????`;case"mail":case"contact":return q(`mailto:${s.me.email}`,s.me.email);case"play":case"open":case"start":{let n=i.ORDER.find(r=>r===t||String(i.ORDER.indexOf(r)+1)===t);if(n)return w(n);if(/^(10|ten|build)$/.test(t))return R.d.eggs.includes("root")?w("ten"):"play: permission denied. that one belongs to root";let l=s.projects.find(r=>v(r)===t);return l?w("raid",{key:v(l)}):`play what? ${i.ORDER.join(", ")}`}case"raid":return t?s.projects.some(n=>v(n)===t)?w("raid",{key:t}):`raid: no base called ${e(t)}`:w("raid");case"ganimverse":return setTimeout(()=>{y(),i.away()},700),"opening a door ...";case"date":return e(new Date().toString());case"uptime":return`up ${Math.round(i.real/60)} minutes, load average: 0.10, 0.10, 0.10`;case"history":return e(k.map((n,l)=>`${String(l+1).padStart(4)}  ${n}`).join(`
`));case"clear":case"cls":return j.textContent="","";case"exit":case"logout":case"quit":return y(),"";case"sudo":return i.egg("sudo"),t==="make me a sandwich"?"okay.":`ganimtron_10 is not in the sudoers file. this incident will be reported.
(to him. he will like it.)`;case"su":return b="pw",g.textContent="password:",h.type="password","";case"bf":try{let n=/sign/.test(t)||!t?E:t.replace(/["']/g,"");return n===E&&i.egg("bf"),`${e(A(n))}
<i>300,000 cells, 8 instructions</i>`}catch(n){return`bf: ${e(n.message)}`}case"bhai":return I(c);case"vi":case"vim":case"nano":case"emacs":return o!=="vim"&&o!=="vi"?`${o}: not here. there is vim`:(b="vim",g.textContent="",`~
~
~
~                 VIM
~
~        you are inside now
~
~
<i>"${e(t||"life.txt")}" [new]</i>`);case":q":case":q!":case":wq":return"you are not in vim. well done, actually";case"rm":return/-\w*[rf]/.test(t)&&/(\/|\*|~|\.)/.test(t)?(i.egg("rm"),i.rm?.(),setTimeout(y,700),"removing the island ..."):`rm: ${e(t||"what?")}: append only. nothing is ever removed here`;case"git":return{status:`on branch main
your branch is ahead of origin by one robot`,log:`commit a0a0a0a
    give the robot a tenth mode
commit 9999999
    nine is enough`,blame:"it was me",push:"! [rejected] main -> main (never push to main)",commit:"nothing to commit, go outside",pull:"already up to date"}[c[0]]||"git: try status, log, blame, push";case"docker":return c[0]==="ps"?`CONTAINER ID   IMAGE      STATUS
c0ffee10       whale      up 10 modes`:"docker: it works on my island";case"kubectl":case"k":return/pods?/.test(t)?`NAME                READY   STATUS             RESTARTS
robot-10            1/1     Running            10
monolith-0          0/1     Pending            0
coffee-7d9f         0/1     CrashLoopBackOff   418`:"try: kubectl get pods";case"terraform":return c[0]==="destroy"?"no.":"plan: 1024 to add, 0 to change, 0 to destroy.";case"ping":return`pong from ${e(t||"the lighthouse")}: time=10 ms`;case"make":return t==="coffee"?w("roam")&&"it is behind the letters":`make: *** no rule to make target "${e(t||"sense")}"`;case"coffee":return"418";case"man":return t?`no manual entry for ${e(t)}. just try it`:"what manual page do you want?";case"curl":return`HTTP/1.1 200 ok
server: one robot`;case"top":case"htop":return`  PID  %CPU  COMMAND
   10  99.9  robot
    1   0.1  you`;case"hello":case"hi":case"hey":case"namaste":return"hey.";case"fortune":return e(s.posts[Math.floor(Math.random()*s.posts.length)].title);case"reboot":case"shutdown":return"did you try turning the servers off and on again? they are on the island";case"goell":return"you are already in it";case"bash":case"zsh":case"sh":return"one shell is enough";default:return`goell: ${e(o)}: command not found. try help`}}d.querySelector("form").onsubmit=a=>{a.preventDefault();let o=h.value;if(h.value="",b==="pw"){b=null,h.type="text",g.textContent="~ $",o.trim().toLowerCase()==="append"?(m(`<b>welcome, root.</b>
the tenth mode is yours.`),i.egg("root"),setTimeout(()=>{y(),i.go("ten",{key:"build"})},1300)):m("su: authentication failure");return}if(b==="vim"){/^:(q!?|wq|x|qa!?)$/.test(o.trim())?(b=null,g.textContent="~ $",i.egg("vim"),m("you left vim. not everybody can say that")):/^(exit|quit|help|esc|\^c)$/i.test(o.trim())?m(`<i>E492: not an editor command: ${e(o)}</i>`):m(`${e(o)}
<i>-- INSERT --</i>`);return}m(`<b>${e(g.textContent)}</b> ${e(o)}`),o.trim()&&(k.push(o),S=k.length),i.audio.sfx("key",{i:k.length}),m(f(o))},h.addEventListener("keydown",a=>{if(a.key==="ArrowUp"||a.key==="ArrowDown")S=Math.max(0,Math.min(k.length,S+(a.key==="ArrowUp"?-1:1))),h.value=k[S]||"",a.preventDefault();else if(a.key==="Tab"){a.preventDefault();let o=h.value.match(/^(.*?)([^\s/]*)$/),c=h.value.match(/(\w+)\/[^\s/]*$/)?.[1]??p,t=($[c]||$[""])().filter(n=>n.startsWith(o[2]));t.length===1?h.value=o[1]+t[0]:t.length&&O(t.slice(0,30).join("  "))}else a.key==="Escape"&&b!=="vim"&&y();a.stopPropagation()}),m("<b>goell</b>, a very small shell. type <b>help</b>, or <b>ls</b>"),h.focus(),C&&(m(`<b>~ $</b> ${e(C)}`),m(f(C)))}export{U as shell};

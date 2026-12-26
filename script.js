// CodeAndOS static beta: no account server, no password collection or paid APIs.
const betaMemory=new Map();
let betaSessionOnly=false;
const betaStorage={
 getItem(k){if(betaMemory.has(k))return betaMemory.get(k);try{return window.localStorage.getItem(k)}catch{betaSessionOnly=true;return null}},
 setItem(k,v){try{window.localStorage.setItem(k,String(v));betaMemory.delete(k)}catch{betaSessionOnly=true;betaMemory.set(k,String(v))}},
 removeItem(k){try{window.localStorage.removeItem(k);betaMemory.delete(k)}catch{betaSessionOnly=true;betaMemory.set(k,null)}}
};
const BETA_KEY='codeandos-static-beta-v1';
function betaRead(){try{return JSON.parse(betaStorage.getItem(BETA_KEY)||'null')||{}}catch{return {}}}
function betaWrite(value){betaStorage.setItem(BETA_KEY,JSON.stringify(value));if(betaSessionOnly){const notice=document.querySelector('#betaNotice');if(notice)notice.textContent=lang==='hy'?'Դիտարկիչը չի թույլատրում մշտական պահպանում։ Արտահանիր տվյալներդ։':'Browser storage unavailable; progress lasts only for this page session. Export to keep it.'}}
function betaId(){return Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('')}
const BETA_TOPICS=["Python", "JavaScript", "TypeScript", "C", "C++", "C#", "Java", "Go", "Rust", "Swift", "Kotlin", "PHP", "Ruby", "Dart", "Lua", "R", "Scala", "Perl", "Bash", "PowerShell", "Assembly", "SQL", "HTML", "CSS", "Haskell", "Elixir", "Zig", "Solidity", "Julia", "MATLAB", "Linux", "Linux Mint", "macOS", "Ubuntu", "Debian", "Kali Linux", "Fedora", "Arch Linux", "Parrot OS", "FreeBSD", "Cybersecurity", "Networking", "DevOps", "AWS", "Docker", "Kubernetes", "Git", "GitHub", "Terraform"];
globalThis.CODEANDOS_PACKS=Object.create(null);
const packPending=new Map();
function loadPack(id){
 if(Object.hasOwn(globalThis.CODEANDOS_PACKS,id))return Promise.resolve(globalThis.CODEANDOS_PACKS[id]);
 if(packPending.has(id))return packPending.get(id);
 const promise=new Promise((resolve,reject)=>{
  const tag=document.createElement('script');tag.src='banks/'+id+'.js?v=beta1';
  tag.onload=()=>{tag.remove();const data=globalThis.CODEANDOS_PACKS[id];if(!data)reject(Error('Invalid included question pack'));else resolve(data)};
  tag.onerror=()=>{tag.remove();reject(Error('Unable to load included question pack. Check that the banks folder was copied.'))};
  document.head.append(tag);
 });
 packPending.set(id,promise);return promise.finally(()=>packPending.delete(id));
}
const BETA_UI={
 en:['Guest','Progress is saved in this browser only.','Local learning data','Export my progress','Reset local progress','Clear this browser’s CodeAndOS Beta profile, quiz history and completed practice?','Reset local progress','Reset your local progress?','Unable to save local progress.','Report saved locally; export progress to share it.'],
 hy:['Հյուր','Առաջընթացը պահպանվում է միայն այս դիտարկիչում։','Տեղային ուսումնական տվյալներ','Արտահանել առաջընթացը','Մաքրել տեղային առաջընթացը','Ջնջե՞լ այս դիտարկիչի Beta պրոֆիլը, թեստերի պատմությունն ու առաջադրանքների արդյունքները։','Մաքրել առաջընթացը','Հաստատո՞ւմ ես մաքրումը։','Չհաջողվեց պահպանել առաջընթացը։','Հաղորդումը պահվել է տեղային։ Արտահանիր տվյալները՝ կիսվելու համար։'],
 ru:['Гость','Прогресс хранится только в этом браузере.','Локальные данные','Экспорт прогресса','Сбросить прогресс','Удалить локальный профиль, историю и выполненные задания?','Сбросить прогресс','Подтвердить сброс?','Не удалось сохранить прогресс.','Отчёт сохранён локально; экспортируйте данные.'],
 pt:['Visitante','O progresso fica apenas neste navegador.','Dados locais','Exportar progresso','Redefinir progresso','Apagar perfil local, histórico e tarefas concluídas?','Redefinir progresso','Confirmar redefinição?','Falha ao salvar progresso.','Relatório salvo localmente; exporte os dados.'],
 es:['Invitado','El progreso se guarda solo en este navegador.','Datos locales','Exportar progreso','Restablecer progreso','¿Borrar perfil local, historial y ejercicios?','Restablecer progreso','¿Confirmar reinicio?','No se pudo guardar.','Informe guardado localmente; exporta los datos.'],
 fr:['Invité','La progression est conservée uniquement dans ce navigateur.','Données locales','Exporter la progression','Réinitialiser la progression','Effacer profil local, historique et exercices terminés ?','Réinitialiser','Confirmer ?','Échec de sauvegarde.','Signalement local ; exportez les données.'],
 de:['Gast','Fortschritt wird nur in diesem Browser gespeichert.','Lokale Daten','Fortschritt exportieren','Fortschritt zurücksetzen','Lokales Profil, Verlauf und gelöste Aufgaben löschen?','Zurücksetzen','Zurücksetzen bestätigen?','Speichern fehlgeschlagen.','Meldung lokal gespeichert; Daten exportieren.'],
 cs:['Host','Pokrok se ukládá pouze v tomto prohlížeči.','Místní data','Exportovat pokrok','Vymazat pokrok','Vymazat místní profil, historii a dokončené úlohy?','Vymazat pokrok','Potvrdit vymazání?','Uložení se nezdařilo.','Hlášení uloženo místně; exportujte data.'],
 zh:['访客','进度仅保存在此浏览器。','本地学习数据','导出进度','重置本地进度','清除本地个人资料、历史及已完成练习？','重置进度','确认重置？','保存失败。','报告已在本地保存；导出数据以分享。']
};
const betaText=()=>BETA_UI[lang]||BETA_UI.en;
const $ = s => document.querySelector(s), keys = Object.keys(BANK), levels = ['easy', 'medium', 'hard'];
const translations = { hy: ['Բարի գալուստ', 'Ընտրիր ուսումնական բաժինը', 'Ընտրել ֆոն', 'Դժվարության մակարդակ', 'Սկսել թեստը', 'Որոնել'], en: ['Welcome', 'Choose a subject', 'Background', 'Difficulty', 'Start quiz', 'Search'], ru: ['Добро пожаловать', 'Выберите раздел', 'Выбрать фон', 'Сложность', 'Начать тест', 'Поиск'], fr: ['Bienvenue', 'Choisir un sujet', 'Arrière-plan', 'Difficulté', 'Commencer', 'Rechercher'], de: ['Willkommen', 'Thema auswählen', 'Hintergrund', 'Schwierigkeit', 'Quiz starten', 'Suchen'], cs: ['Vítejte', 'Vyberte téma', 'Pozadí', 'Obtížnost', 'Spustit test', 'Hledat'], zh: ['欢迎', '选择学习主题', '选择背景', '难度', '开始测试', '搜索'], es: ['Bienvenido', 'Elige un tema', 'Fondo', 'Dificultad', 'Comenzar', 'Buscar'] };
translations.pt=['Boas-vindas','Escolha um tema','Plano de fundo','Dificuldade','Iniciar teste','Pesquisar'];
const trUI=k=>(UI[lang]||UI.en)[k]||UI.en[k]||k;
const levelText=l=>trUI(l);
const categoryText=c=>trUI({'Programming':'programming','Operating Systems':'os','Cybersecurity':'security','DevOps':'devops'}[c]);
const icons = { 'C++': 'cplusplus', 'C#': 'csharp', 'Go': 'go', 'HTML': 'html5', 'CSS': 'css3', 'SQL': 'azuresqldatabase', 'Linux Mint': 'linuxmint', 'macOS': 'apple', 'Kali Linux': 'kalilinux', 'Arch Linux': 'archlinux', 'Parrot OS': 'parrot', 'AWS': 'amazonwebservices', 'FreeBSD': 'freebsd', 'Assembly': '', 'Cybersecurity': '', 'Networking': '', 'DevOps': '', 'MATLAB': 'matlab' };
let cat = 'Programming', topic = 'Python', level = 'easy', questions = [], index = 0, score = 0, locked = false, user = '', lang = betaStorage.getItem('cq-lang') || 'en';
let userRole='user';
let welcomeTimer=null,welcomeRegistered=false;
function show(id) {
    if(id!=='welcomeScreen'&&welcomeTimer){clearTimeout(welcomeTimer);welcomeTimer=null;}
    if(id!=='dashboard')$('#accountCreated').hidden=true;
    for (const x of ['welcomeScreen','dashboard','quiz','result','profile','practiceScreen'])
        $('#' + x).hidden = x !== id;
    $('#user').textContent = getProfile().name||betaText()[0];
    $('#logout').hidden = true;
    $('#navAdmin').hidden=true;
    $('#navAdmin').textContent=lang==='hy'?'Ադմինի վահանակ':lang==='ru'?'Панель администратора':'Admin Panel';
    for (const [nav,section] of [['navLearn','dashboard'],['navProfile','profile']]) {
        const el=$('#'+nav);
        el.hidden=!user||id==='quiz'||id==='welcomeScreen';
        el.className=id===section?'active':'';
        el.setAttribute('aria-current',id===section?'page':'false');
    }
}
function best() {
    $('#best').textContent = getProfile().best||0;
}
function icon(k) {
    const wrap = document.createElement('span');
    wrap.className = 'tech-icon';
    const fallback = document.createElement('span');
    fallback.textContent = ({ 'Cybersecurity': '⛨', 'Networking': '⌘', 'DevOps': '∞', 'Assembly': '⚙', 'Parrot OS': '◈' })[k] || k.slice(0, 2);
    wrap.append(fallback);
    const slug = icons[k] ?? k.toLowerCase();
    if (slug) {
        const img = document.createElement('img');
        img.alt = '';
        img.src = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + slug + '/' + slug + '-original.svg';
        img.onload = () => fallback.hidden = true;
        img.onerror = () => img.remove();
        wrap.append(img);
    }
    return wrap;
}
let count = 10;
let busy = false;
let runId = 0;
const counts = [1, 3, 5, 10, 20, 30, 50, 75, 100, 150, 200, 250, 500];
function countChoices(available,source){
    const limit=source==='local'?available:500;
    if(limit<1)return [];
    const choices=counts.filter(n=>n<=limit);
    // Larger banks get extra options instead of a fixed 500-question ceiling.
    const step=limit>5000?1000:250;
    for(let n=500+step;n<=limit;n+=step)choices.push(n);
    if(!choices.includes(limit))choices.push(limit);
    return choices;
}
function renderCounts(available) {
    const choices=countChoices(available,$('#source').value);
    if(!choices.includes(count))count=choices.filter(n=>n<=count).at(-1)||choices[0]||0;
    $('#counts').replaceChildren();
    for (const n of choices) {
        const b = document.createElement('button');
        b.type='button';
        b.textContent = n;
        b.className = n === count ? 'selected' : '';
        b.setAttribute('aria-pressed', n === count);
        b.onclick = () => {
            count = n;
            selection();
        };
        $('#counts').append(b);
    }
}
const LOCALIZED_POOLS=new Map();
const LOCALE_NOTES={
 pt:['Perguntas disponíveis em português','Para mudar de idioma, é necessário iniciar um novo teste. Voltar à seleção de temas?'],
 hy:['Միայն հայերեն հասանելի հարցեր','Լեզուն փոխելու համար ընթացիկ թեստը պետք է ավարտել կամ նորից սկսել։ Վերադառնա՞լ թեմաների ընտրությանը։'],
 en:['Questions in English','Changing the language requires a new quiz. Return to the subject selection?'],
 ru:['Только доступные вопросы на русском','Для смены языка нужен новый тест. Вернуться к выбору темы?'],
 fr:['Questions disponibles en français','Changer de langue nécessite un nouveau quiz. Revenir aux thèmes ?'],
 de:['Verfügbare Fragen auf Deutsch','Ein Sprachwechsel erfordert ein neues Quiz. Zur Themenauswahl zurückkehren?'],
 cs:['Dostupné otázky v češtině','Změna jazyka vyžaduje nový test. Vrátit se k výběru tématu?'],
 zh:['仅显示可用的中文题目','切换语言需要重新开始测试。返回主题选择？'],
 es:['Preguntas disponibles en español','Cambiar de idioma requiere un nuevo test. ¿Volver a los temas?']
};
function localQuestions(subject,difficulty,language){
    const key=[subject,difficulty,language].join(':');
    if(LOCALIZED_POOLS.has(key))return LOCALIZED_POOLS.get(key);
    const refs=LOCALIZED_DATA.topics[subject]?.[difficulty]||[];
    const translated=[];
    for(const id of refs){
        const [pattern,values,options,a]=LOCALIZED_DATA.items[id];
        const applicable=Object.values(GROUPS['Operating Systems']).includes(subject)?[6,7,8,9,32,33,34]:subject==='SQL'?[10,11,35,36,37]:subject==='HTML'?[15,16,38,39,40]:subject==='CSS'?[13,14,41,42,43]:subject==='Networking'?[20,22]:[];
        if(!applicable.includes(pattern))continue;
        if(translated.filter(q=>q.concept==='applied-'+pattern).length>=2)continue;
        const template=LOCALIZED_DATA.text[pattern]?.[language];
        if(!template)continue;
        const q=template.replace(/\{(\d+)\}/g,(_,i)=>values[Number(i)]);
        let explanation='';
        // Show the actual inverted pairs in this numeric exercise, in language-neutral notation.
        if(pattern===5){
            const arr=JSON.parse(values[0]),pairs=[];
            for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)if(arr[i]>arr[j])pairs.push(arr[i]+' > '+arr[j]);
            explanation=pairs.join(' · ');
        }
        translated.push({q,options,a,explanation,source:'CodeAndOS',language,localizedId:id,concept:'applied-'+pattern});
    }
    LOCALIZED_POOLS.set(key,translated);return translated;
}
function questionLanguageOK(q,language){
    // These distinct scripts catch accidental English-only provider responses.
    if(language==='hy')return /[\u0530-\u058f]/.test(q.q);
    if(language==='ru')return /[\u0400-\u04ff]/.test(q.q);
    if(language==='zh')return /[\u3400-\u9fff]/.test(q.q);
    return true;
}
const runtimeBankCache=new Map(),runtimeBankPending=new Map();
function runtimeMode(){return typeof RUNTIME_CATALOG!=='undefined';}
function bankCount(subject,difficulty,language=lang){
    return runtimeMode()?RUNTIME_CATALOG[subject]?.langs?.[language]?.[difficulty]||0:offlinePool(subject,difficulty,[],language).length;
}
async function ensureBank(subject,language){
 const key=subject+'|'+language;
 if(runtimeBankCache.has(key)){
  // Practice data always travels with the subject.
  return;
 }
 const n=BETA_TOPICS.indexOf(subject);
 if(n<0||!Object.hasOwn(translations,language))throw Error('Unknown topic or language.');
 if(runtimeBankPending.has(key))return runtimeBankPending.get(key);
 const promise=(async()=>{
  const [bank,practice]=await Promise.all([loadPack(n+'-'+language),loadPack(n+'-practice')]);
  runtimeBankCache.set(key,bank);PRACTICE_BANK[subject]=practice;
  delete globalThis.CODEANDOS_PACKS[n+'-'+language];
  if(runtimeBankCache.size>12)runtimeBankCache.delete(runtimeBankCache.keys().next().value);
 })();
 runtimeBankPending.set(key,promise);
 try{await promise}finally{runtimeBankPending.delete(key)}
}
function offlinePool(subject,difficulty,saved=[],language=lang){
    if(runtimeMode())return runtimeBankCache.get(subject+'|'+language)?.[difficulty]||[];
    // A local quiz never gets legacy generic arithmetic or a different language's question.
    const bank=[...authoredBank(subject,difficulty,language),...localQuestions(subject,difficulty,language)];
    if(language==='en')bank.push(...sourcePool(subject,difficulty));
    bank.push(...(EXPANDED_BANK[subject]?.[difficulty]?.[language]||[]));
    const ordered=[...bank.filter(q=>!q.variant),...bank.filter(q=>q.variant)];
    return diversePool(subject,ordered.filter(q=>topicSpecific(subject,q)));
}
function selection() {
    $('#openPractice').textContent=practiceT('practice')+' · '+practiceT((runtimeMode()?RUNTIME_CATALOG[topic]?.kind:PRACTICE_BANK[topic]?.[0]?.kind)==='terminal'?'terminal':'editor')+' · '+(runtimeMode()?RUNTIME_CATALOG[topic]?.practice||0:PRACTICE_BANK[topic]?.length||0);
    $('#topicLabel').textContent = topic + ' / ' + levelText(level);
    const offline=$('#source').value!=='ai';
    const available=bankCount(topic,level);
    renderCounts(available);
    $('#start').disabled=busy||!count;
    $('#offlineInfo').hidden=!offline;
    $('#offlineInfo').textContent=offline ? (trUI('available')+': '+available+' · '+(LOCALE_NOTES[lang]||LOCALE_NOTES.en)[0]+(available<count?' · '+trUI('missing')+': '+(count-available):'')) : '';
    $('#start').textContent = translations[lang][4] + ' · ' + count + ' →';
}
function renderTopics() {
    const grid = $('#topics');
    grid.replaceChildren();
    for (const k of GROUPS[cat].filter(k => k.toLowerCase().includes($('#search').value.toLowerCase()))) {
        const b = document.createElement('button');
        b.className = 'topic' + (k === topic ? ' selected' : '');
        b.setAttribute('aria-pressed', k === topic);
        const t = document.createElement('strong');
        t.textContent = k;
        b.append(icon(k), t);
        b.onclick = () => {
            topic = k;
            dashboard();
        };
        grid.append(b);
    }
    if (!grid.children.length)
        grid.textContent = trUI('noResults');
}
function dashboard() {
    show('dashboard');
    const tr = translations[lang];
    $('#welcome').textContent = tr[0] + ', ' + (getProfile().name||betaText()[0]) + '!';
    $('#subjectLabel').textContent = tr[1];
    $('#difficultyLabel').textContent = tr[3];
    $('#search').placeholder = tr[5] + '...';
    $('#categories').replaceChildren();
    for (const [c, items] of Object.entries(GROUPS)) {
        const b = document.createElement('button');
        b.className = 'category' + (c === cat ? ' active' : '');
        b.textContent = ({ 'Programming': '</>', 'Operating Systems': '▣', 'Cybersecurity': '⛨', 'DevOps': '∞' })[c] + '  ' + categoryText(c) + ' · ' + items.length;
        b.onclick = () => {
            cat = c;
            topic = items[0];
            $('#search').value = '';
            dashboard();
        };
        $('#categories').append(b);
    }
    renderTopics();
    $('#levels').replaceChildren();
    for (const l of levels) {
        const b = document.createElement('button');
        b.className = 'level ' + l + (l === level ? ' selected' : '');
        b.innerHTML = '<strong>' + levelText(l) + '</strong><small class="available-count">' + bankCount(topic,l) + ' · '+trUI('available')+'</small>';
        b.onclick = () => {
            level = l;
            dashboard();
        };
        $('#levels').append(b);
    }
    selection();
    best();
    if(runtimeMode()&&user)ensureBank(topic,lang).catch(()=>{});
}
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
let currentQuizId="", targetCount=0, generating=false, generationError='', loadedFromCache=0, offlineFallback=false,lastCorrect=false;
function enterQuiz(pool,chosen,target){
    questions=pool; topic=chosen.topic; level=chosen.level;
    index=0; score=0; targetCount=target;
    currentQuizId=betaId();selectedAnswers=[];
    show('quiz'); render();
}
function setBusy(value){
    busy=value;
    for(const id of ['start','retry','testApi','prepareOffline','checkOffline']) $('#'+id).disabled=value;
    if(!value&&!count)$('#start').disabled=true;
}
function errorText(e){
    if(e.name==='TimeoutError'||e.name==='AbortError')return 'Question pack loading timed out.';
    if(e instanceof TypeError)return 'Unable to load the local question pack.';
    return e.message;
}
function updateQuiz(){
    if($('#quiz').hidden)return;
    const total=targetCount;
    $('#counter').textContent=trUI('question')+' '+(index+1)+' / '+total;
    $('#progress').style.width=(index+1)/total*100+'%';
    const status=generating?trUI('aiLoading')+' · '+questions.length+' / '+targetCount:generationError?trUI('incomplete')+' · '+questions.length+' / '+targetCount+' · '+generationError:offlineFallback?trUI('fallback'):'';
    $('#bufferStatus').textContent=status;
    if(index+1<questions.length){$('#next').textContent=trUI('next');$('#next').disabled=!locked;}
    else if(generating){$('#next').textContent=trUI('waiting');$('#next').disabled=true;}
    else if(questions.length<targetCount){$('#next').textContent=trUI('noQuestions');$('#next').disabled=true;}
    else{$('#next').textContent=trUI('results');$('#next').disabled=!locked;}
}
async function start(){
 if(busy||count<1)return;
 const id=++runId,requested=count,chosen={topic,level,lang};
 setBusy(true);$('#status').textContent='';generating=false;generationError='';offlineFallback=false;loadedFromCache=0;
 try{
  await ensureBank(chosen.topic,chosen.lang);
  if(id!==runId)return;
  const available=offlinePool(chosen.topic,chosen.level,[],chosen.lang);
  if(available.length<requested)throw Error('Offline: '+available.length+' / '+requested);
  enterQuiz(balancedSample(available,requested),chosen,requested);
 }catch(e){if(id===runId)$('#status').textContent=errorText(e)}
 finally{if(id===runId){setBusy(false);updateQuiz()}}
}
$('#checkOffline').onclick=async()=>{
 if(busy)return;
 const chosen={topic,level,lang},id=++runId;
 setBusy(true);
 try{
  await ensureBank(chosen.topic,chosen.lang);
  if(id===runId)$('#status').textContent='Offline · '+chosen.topic+' / '+chosen.level+' · '+offlinePool(chosen.topic,chosen.level,[],chosen.lang).length+' / '+count;
 }catch(e){if(id===runId)$('#status').textContent=errorText(e)}
 finally{if(id===runId)setBusy(false)}
};
$('#source').onchange = ()=>{$('#status').textContent='';selection();};
function render() {
    locked = false;
    const q = questions[index];
    $('#quizLabel').textContent = topic + ' / ' + levelText(level);
    $('#counter').textContent = trUI('question')+' '+(index+1)+' / '+questions.length;
    $('#score').textContent = trUI('score')+': ' + score;
    $('#progress').style.width = (index + 1) / questions.length * 100 + '%';
    const fenced=!q.code&&String(q.q).match(/\n?```[^\n]*\n([\s\S]*?)```/);
    $('#questionCode').hidden=!(q.code||fenced);
    $('#questionCode').textContent=q.code||fenced?.[1]||'';
    $('#question').textContent=q.prompt||(fenced?String(q.q).replace(fenced[0],'').trim():q.q);
    $('#feedback').textContent = '';
    $('#reportQuestion').textContent=lang==='hy'?'Հաղորդել սխալ հարցի մասին':lang==='ru'?'Сообщить об ошибке':'Report question';
    $('#reportQuestion').disabled=!q.id;
    $('#next').disabled = true;
    updateQuiz();
    $('#answers').replaceChildren();
    for (const a of shuffle(q.options)) {
        const b = document.createElement('button');
        b.textContent = a;
        b.onclick = () => {
            if (locked)
                return;
            locked = true;lastCorrect=a===q.a;selectedAnswers[index]=a;
            for (const x of $('#answers').children) {
                x.disabled = true;
                if (x.textContent === q.a)
                    x.classList.add('correct');
            }
            if (a === q.a) {
                score++;
                if(score%5===0)showStreak(score);
                $('#feedback').textContent = '✓ '+trUI('correct');
            }
            else {
                b.classList.add('wrong');
                $('#feedback').textContent = trUI('correctAnswer')+': ' + q.a;
            }
            if (q.explanation)
                $('#feedback').textContent += '\n' + q.explanation;
            $('#score').textContent = trUI('score')+': ' + score;
            updateQuiz();
        };
        $('#answers').append(b);
    }
}
$('#reportQuestion').onclick=()=>{
 const q=questions[index];if(!q?.id)return;
 const reason=window.prompt(lang==='hy'?'Նկարագրիր հարցի խնդիրը':'Describe the question issue');
 if(!reason?.trim())return;
 const state=betaRead();
 state.reports=[...(state.reports||[]),{id:q.id,topic,level,lang,reason:reason.trim().slice(0,500),date:new Date().toISOString()}].slice(-200);
 betaWrite(state);$('#reportQuestion').textContent=betaText()[9];$('#reportQuestion').disabled=true;
};
$('#next').onclick = () => {
    if (!locked || ((generating || questions.length<targetCount) && index+1>=questions.length))
        return;
    if (++index < questions.length) {
        render();
        return;
    }
    if(questions.length!==targetCount)return;
    $('#next').disabled=true;
    show('result');
    $('#resultTitle').textContent = score + ' / ' + questions.length;
    $('#resultText').textContent = topic + ' · ' + levelText(level) + ' · ' + Math.round(score / questions.length * 100) + '%' + (generationError?' · մասնակի թեստ':'') + (loadedFromCache?' · '+loadedFromCache+' cached':'');
    renderResultReview();
    recordQuiz();
};
const AVATAR_PRESETS={'preset:elliot':'elliot.webp','preset:darlene':'darlene.webp'};
const AVATAR_LABELS={
 en:['Choose your avatar','Boy','Girl','Neutral'],hy:['Ընտրիր ավատար','Տղա','Աղջիկ','Չեզոք'],
 ru:['Выберите аватар','Парень','Девушка','Нейтральный'],pt:['Escolha seu avatar','Menino','Menina','Neutro'],
 es:['Elige tu avatar','Chico','Chica','Neutral'],fr:['Choisissez votre avatar','Garçon','Fille','Neutre'],
 de:['Wähle deinen Avatar','Junge','Mädchen','Neutral'],cs:['Vyber si avatar','Chlapec','Dívka','Neutrální'],
 zh:['选择头像','男生','女生','默认']};
function avatarLabels(prefix){
 const t=AVATAR_LABELS[lang]||AVATAR_LABELS.en;
 for(const [i,id] of ['AvatarLegend','Boy','Girl','NoAvatar'].entries())$('#'+prefix+id).textContent=t[i];
}
function avatarSelection(prefix,value){
 for(const [id,key] of [['Elliot','elliot'],['Darlene','darlene'],['Neutral','']])$('#'+prefix+id).setAttribute('aria-pressed',String(value===key));
}
$('#back').onclick = ()=>{runId++;generating=false;dashboard();};
$('#home').onclick = ()=>{if(canLeaveResult())dashboard();};
$('#retry').onclick = ()=>{if(canLeaveResult())start();};
$('#start').onclick = start;
$('#search').oninput = renderTopics;
function theme(t) {
    document.body.dataset.theme = t;
    betaStorage.setItem('cqpro-theme', t);
    document.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', b.dataset.color === t));
}
document.querySelectorAll('[data-color]').forEach(b => b.onclick = () => theme(b.dataset.color));
theme(betaStorage.getItem('cqpro-theme') || 'light');
if (!translations[lang])
    lang = 'en';
document.documentElement.lang=lang;
$('#lang').value = lang;
$('#bgLabel').textContent = translations[lang][2];
$('#lang').onchange = () => {
    const nextLanguage=$('#lang').value;
    const restart=!$('#quiz').hidden||busy;
    if(restart&&!window.confirm((LOCALE_NOTES[nextLanguage]||LOCALE_NOTES.en)[1])){$('#lang').value=lang;return;}
    if(restart){runId++;generating=false;setBusy(false);show('dashboard');}
    lang = nextLanguage;
    betaStorage.setItem('cq-lang', lang);
    document.documentElement.lang = lang;
    $('#bgLabel').textContent = translations[lang][2];
    if (!$('#dashboard').hidden){$('#status').textContent='';dashboard();}
    if (!$('#profile').hidden) renderProfile();
    applyLanguage();
    if(!$('#quiz').hidden){$('#quizLabel').textContent=topic+' / '+levelText(level);$('#score').textContent=trUI('score')+': '+score;updateQuiz();
        if(locked){const q=questions[index];$('#feedback').textContent=(lastCorrect?'✓ '+trUI('correct'):trUI('correctAnswer')+': '+q.a)+(q.explanation?'\n'+q.explanation:'');}
    }
    if(!$('#result').hidden){$('#resultText').textContent=topic+' · '+levelText(level)+' · '+Math.round(score/questions.length*100)+'%';renderResultReview();}
    if(!$('#welcomeScreen').hidden)welcomeLabels();
    if(!$('#practiceScreen').hidden)renderPractice(false);
};
const profileText={
 hy:{learn:'Ուսուցում',profile:'Իմ պրոֆիլը',subtitle:'Հետևիր քո ուսումնական առաջընթացին։',edit:'Խմբագրել պրոֆիլը',xp:'Ընդհանուր XP',tests:'Ավարտված թեստեր',test:'Թեստ',accuracy:'Ճշտություն',correct:'Ճիշտ պատասխաններ',streak:'Շարունակականություն',days:'Օր անընդմեջ',history:'Թեստերի պատմություն',all:'Տեսնել բոլորը',less:'Ցուցադրել քիչ',level:'Քո մակարդակը',rule:'Յուրաքանչյուր նոր ճիշտ պատասխան՝ +10 XP, առաջին հաջող թեստ՝ +20 XP։',badges:'Նվաճումներ',topics:'Ուսումնական թեմաներ',name:'Ցուցադրվող անուն',bio:'Իմ մասին',focus:'Ուսումնական ուղղություն',photo:'Պրոֆիլի նկար',remove:'Հեռացնել նկարը',save:'Պահպանել',empty:'Դեռ թեստեր չկան։ Սկսիր առաջին թեստը։',noTopics:'Ավարտված թեստերից հետո այստեղ կհայտնվեն թեմաները։',next:'մնացել է',saved:'Պահպանված է։',error:'Չհաջողվեց պահպանել։ Ստուգիր դիտարկիչի ազատ հիշողությունը։',imageError:'Ընտրիր PNG, JPEG կամ WebP նկար՝ առավելագույնը 8 ՄԲ։',imageReady:'Նկարը պատրաստ է։ Սեղմիր Պահպանել։',logout:'Դուրս գալ',ranks:['Սկսնակ','Սովորող','Հետազոտող','Մասնագետ'],achievements:[['Առաջին քայլ','Ավարտիր 1 թեստ'],['Հետևողական','Ավարտիր 5 թեստ'],['Գերազանց արդյունք','Ստացիր 100% թեստում'],['Հազար XP','Հավաքիր 1000 XP']]},
 en:{learn:'Learn',profile:'My profile',subtitle:'Track your learning progress.',edit:'Edit profile',xp:'Total XP',tests:'Completed tests',test:'Tests',accuracy:'Accuracy',correct:'Correct answers',streak:'Learning streak',days:'Consecutive days',history:'Test history',all:'Show all',less:'Show less',level:'Your level',rule:'First correct answer to each question earns 10 XP; a 20 XP bonus is available on the first quiz.',badges:'Achievements',topics:'Learning topics',name:'Display name',bio:'About me',focus:'Learning focus',photo:'Profile photo',remove:'Remove photo',save:'Save',empty:'No tests yet. Start your first quiz.',noTopics:'Completed quiz topics will appear here.',next:'remaining',saved:'Saved.',error:'Could not save. Check browser storage.',imageError:'Choose a PNG, JPEG or WebP image up to 8 MB.',imageReady:'Photo ready. Press Save.',logout:'Log out',ranks:['Beginner','Learner','Explorer','Specialist'],achievements:[['First step','Complete 1 test'],['Consistent','Complete 5 tests'],['Perfect score','Score 100% on a test'],['1,000 XP','Earn 1,000 XP']]},
 ru:{learn:'Учёба',profile:'Мой профиль',subtitle:'Следи за своим прогрессом.',edit:'Редактировать профиль',xp:'Всего XP',tests:'Завершённые тесты',test:'Тесты',accuracy:'Точность',correct:'Верные ответы',streak:'Серия',days:'Дней подряд',history:'История тестов',all:'Показать всё',less:'Свернуть',level:'Твой уровень',rule:'Первый верный ответ на вопрос: +10 XP; бонус за первый тест: +20 XP.',badges:'Достижения',topics:'Темы обучения',name:'Имя',bio:'О себе',focus:'Направление',photo:'Фото профиля',remove:'Удалить фото',save:'Сохранить',empty:'Тестов пока нет. Начни первый тест.',noTopics:'Темы появятся после прохождения тестов.',next:'осталось',saved:'Сохранено.',error:'Не удалось сохранить. Проверь хранилище браузера.',imageError:'Выбери PNG, JPEG или WebP до 8 МБ.',imageReady:'Фото готово. Нажми «Сохранить».',logout:'Выйти',ranks:['Новичок','Ученик','Исследователь','Специалист'],achievements:[['Первый шаг','Заверши 1 тест'],['Постоянство','Заверши 5 тестов'],['Отличный результат','Набери 100% в тесте'],['1 000 XP','Набери 1 000 XP']]}
};
for(const [l,row] of Object.entries(PROFILE_ROWS)){profileText[l]={...Object.fromEntries(PROFILE_KEYS.map((k,i)=>[k,row.split('|')[i]])),ranks:PROFILE_EXTRAS[l][0],achievements:PROFILE_EXTRAS[l][1]};}
const pt=()=>profileText[lang]||profileText.en;
const DB_TEXT={
 en:['Saving in browser…','Saved in this browser.','Retry save','Unsaved result. Leave without saving?'],
 hy:['Պահպանվում է դիտարկիչում…','Պահպանված է դիտարկիչում։','Կրկին փորձել','Արդյունքը չի պահպանվել։ Դո՞ւրս գալ։'],
 ru:['Сохранение в браузере…','Сохранено в браузере.','Повторить','Результат не сохранён. Выйти?'],
 pt:['Salvando no navegador…','Salvo neste navegador.','Tentar de novo','Sair sem salvar?'],
 es:['Guardando en el navegador…','Guardado en este navegador.','Reintentar','¿Salir sin guardar?'],
 fr:['Enregistrement local…','Enregistré dans ce navigateur.','Réessayer','Quitter sans enregistrer ?'],
 de:['Speichern im Browser…','Im Browser gespeichert.','Erneut versuchen','Ohne Speichern verlassen?'],
 cs:['Ukládání v prohlížeči…','Uloženo v prohlížeči.','Zkusit znovu','Odejít bez uložení?'],
 zh:['正在保存到浏览器…','已保存在此浏览器。','重试','不保存就离开？']
};
let profileCache=null, profileOwner='',profileSaveBusy=false,pendingResult=null,savingResult=false;
function getProfile(){
    const defaults={name:user,bio:'',focus:'',avatar:'',xp:0,tests:0,correct:0,answered:0,perfect:0,best:0,days:[],history:[],topics:{}};
    return profileOwner===user&&profileCache?{...defaults,...profileCache}:defaults;
}
function blankProfile(){return {name:betaText()[0],bio:'',focus:'',avatar:'',xp:0,tests:0,correct:0,answered:0,perfect:0,best:0,days:[],history:[],topics:{}}}
async function profileRequest(path,body={}){
 const state=betaRead(),p={...blankProfile(),...(state.profile||{})};
 if(path==='save'){
  for(const k of ['name','bio','focus','avatar'])if(typeof body[k]==='string')p[k]=body[k];
 }else if(path==='quiz'){
  if(!Array.isArray(body.answers)||!body.answers.length)throw Error('No quiz');
  const finished=new Set(state.finished||[]);
  if(!finished.has(body.quiz_id)){
   const credited=new Set(state.credits||[]);
   const answered=questions.length,correct=questions.filter((q,i)=>q.id===body.answers[i]?.id&&q.a===body.answers[i]?.answer);
   let fresh=0;
   for(const q of correct)if(!credited.has(q.id)){credited.add(q.id);fresh++}
   const xp=fresh*10+(p.tests===0&&fresh?20:0);
   p.xp+=xp;p.tests++;p.correct+=correct.length;p.answered+=answered;p.perfect+=Number(correct.length===answered);p.best=Math.max(p.best,correct.length);
   const date=new Date();p.days=[...new Set([...p.days,dayKey(date)])];
   p.history=[{topic:body.topic,level:body.level,score:correct.length,total:answered,xp,date:date.toISOString()},...p.history].slice(0,100);
   const t=p.topics[body.topic]||{tests:0,correct:0,answered:0};t.tests++;t.correct+=correct.length;t.answered+=answered;p.topics[body.topic]=t;
   finished.add(body.quiz_id);state.finished=[...finished].slice(-2000);state.credits=[...credited];
  }
 }else if(path!=='get')throw Error('Unsupported local action');
 state.profile=p;betaWrite(state);
 return p;
}
async function loadProfile(){
 try{profileCache=await profileRequest('get');profileOwner=user;return true}catch{return false}
}
function canLeaveResult(){
    if(savingResult||profileSaveBusy)return false;
    if(pendingResult){
        if(!window.confirm(DB_TEXT[lang][3]))return false;
        pendingResult=null;
    }
    return true;
}
function dayKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
function streakDays(days){
    const seen=new Set(days),d=new Date(),today=dayKey(d);
    if(!seen.has(today))d.setDate(d.getDate()-1);
    let n=0;
    while(seen.has(dayKey(d))){n++;d.setDate(d.getDate()-1);}
    return n;
}
async function savePendingResult(){
    if(savingResult||!pendingResult||pendingResult.owner!==user)return;
    const pending=pendingResult,owner=user;savingResult=true;
    $('#saveResultAgain').hidden=true;$('#resultSaveStatus').textContent=DB_TEXT[lang][0];
    for(const id of ['retry','home','navLearn','navProfile'])$('#'+id).disabled=true;
    try{
        const p=await profileRequest('quiz',pending.payload);
        if(user!==owner)return;
        profileCache=p;profileOwner=owner;pendingResult=null;$('#resultSaveStatus').textContent=betaSessionOnly?(lang==='hy'?'Պահպանվել է միայն այս աշխատաշրջանում։':'Saved for this session only.'):DB_TEXT[lang][1];
    }catch(e){
        $('#resultSaveStatus').textContent=pt().error;
        $('#saveResultAgain').textContent=DB_TEXT[lang][2];$('#saveResultAgain').hidden=false;
    }finally{
        savingResult=false;
        for(const id of ['retry','home','navLearn','navProfile'])$('#'+id).disabled=false;
    }
}
function recordQuiz(){
    if(!user||!questions.length||questions.length!==targetCount)return;
    pendingResult={owner:user,payload:{quiz_id:currentQuizId,topic,level,lang,score,total:questions.length,answers:questions.map((q,i)=>({id:q.id,answer:selectedAnswers[i]}))}};
    savePendingResult();
}
$('#saveResultAgain').onclick=savePendingResult;
function updateProfileNav(){
    const t=pt();
    $('#navLearn').textContent=t.learn;$('#navProfile').textContent=t.profile;
}
let historyAll=false, profileEditToken=0, pendingAvatar='', avatarLoading=false;
function profileNode(tag,cls,text){
    const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;
}
function emptyProfile(container,text){container.append(profileNode('p','profile-empty',text));}
function privacyLabels(){
 const t=betaText();
 ['privacyHeading','exportAccount','deleteSummary','deleteWarning','deleteAccount'].forEach((id,i)=>$('#'+id).textContent=t[[2,3,4,5,6][i]]);
}
$('#exportAccount').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(betaRead(),null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='codeandos-beta-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
$('#deleteAccountForm').onsubmit=async e=>{
 e.preventDefault();if(!window.confirm(betaText()[7]))return;
 betaStorage.removeItem(BETA_KEY);practiceCompleted.clear();profileCache=null;profileOwner='';pendingResult=null;await loadProfile();renderProfile();
};
function renderProfile(){
    privacyLabels();
    const p=getProfile(),t=pt();
    const labels={profileHeading:'profile',profileSubtitle:'subtitle',editProfile:'edit',metricXPLabel:'xp',metricTestsLabel:'tests',metricTestsSub:'test',metricAccuracyLabel:'accuracy',metricAccuracySub:'correct',metricStreakLabel:'streak',metricStreakSub:'days',historyHeading:'history',levelHeading:'level',levelExplain:'rule',achievementHeading:'badges',topHeading:'topics',editHeading:'edit',nameLabel:'name',bioLabel:'bio',focusLabel:'focus',photoLabel:'photo',removeAvatar:'remove',saveProfile:'save'};
    for(const [id,k] of Object.entries(labels))$('#'+id).textContent=t[k];
    $('#profileName').textContent=p.name||user;
    $('#profileHandle').textContent=betaText()[1];
    $('#profileBio').textContent=p.bio;
    $('#profileFocus').textContent=p.focus?'◈ '+p.focus:'';
    $('#avatarInitial').textContent=(p.name||user).trim().slice(0,2).toUpperCase();
    avatarLabels('edit');
    const preset=Object.hasOwn(AVATAR_PRESETS,p.avatar)?AVATAR_PRESETS[p.avatar]:null;
    const hasPhoto=!!preset||(typeof p.avatar==='string'&&p.avatar.startsWith('data:image/jpeg;base64,'));
    $('#avatarImage').hidden=!hasPhoto;$('#avatarInitial').hidden=hasPhoto;
    if(hasPhoto)$('#avatarImage').src=preset||p.avatar;else $('#avatarImage').removeAttribute('src');
    $('#profileXP').textContent=p.xp.toLocaleString();
    $('#profileTests').textContent=p.tests.toLocaleString();
    $('#profileAccuracy').textContent=p.answered?Math.round(p.correct/p.answered*100)+'%':'—';
    $('#profileStreak').textContent=streakDays(p.days);
    const lv=1+Math.floor(p.xp/200),current=p.xp%200;
    $('#profileLevel').textContent=trUI('levels')+' '+lv;
    $('#profileRank').textContent=t.ranks[Math.min(t.ranks.length-1,Math.floor((lv-1)/3))];
    $('#profileProgress').style.width=(current/200*100)+'%';
    $('#profileLevelXP').textContent=current+' / 200 XP';
    $('#profileNextXP').textContent=(200-current)+' XP '+t.next;
    const history=$('#profileHistory');history.replaceChildren();
    $('#historyToggle').hidden=p.history.length<=5;$('#historyToggle').textContent=historyAll?t.less:t.all;
    if(!p.history.length)emptyProfile(history,t.empty);
    for(const item of p.history.slice(0,historyAll?100:5)){
        const row=profileNode('div','profile-history-row'),text=profileNode('div','profile-row-text');
        text.append(profileNode('strong','',item.topic+' · '+levelText(item.level)),profileNode('small','',new Date(item.date).toLocaleDateString(lang==='hy'?'hy-AM':lang==='ru'?'ru-RU':'en-US')+' · +'+item.xp+' XP'));
        row.append(icon(item.topic),text,profileNode('span','profile-history-score',item.score+' / '+item.total));history.append(row);
    }
    const badges=$('#profileBadges');badges.replaceChildren();
    const unlock=[p.tests>=1,p.tests>=5,p.perfect>=1,p.xp>=1000],symbols=['✓','◆','★','⚡'];
    t.achievements.forEach(([title,desc],i)=>{
        const row=profileNode('div','profile-badge'+(unlock[i]?'':' locked')),text=profileNode('div','profile-row-text');
        text.append(profileNode('strong','',title),profileNode('small','',desc));
        row.append(profileNode('span','badge-icon',unlock[i]?symbols[i]:'🔒'),text);badges.append(row);
    });
    const topics=$('#profileTopics');topics.replaceChildren();
    const items=Object.entries(p.topics).sort((a,b)=>b[1].tests-a[1].tests).slice(0,5);
    if(!items.length)emptyProfile(topics,t.noTopics);
    for(const [subject,stat] of items){
        const row=profileNode('div','profile-topic-row'),text=profileNode('div','profile-row-text');
        text.append(profileNode('strong','',subject),profileNode('small','',stat.tests+' · '+t.test));
        row.append(icon(subject),text,profileNode('span','profile-history-score',Math.round(stat.correct/stat.answered*100)+'%'));topics.append(row);
    }
}
function closeProfileEditor(){
    profileEditToken++;avatarLoading=false;$('#saveProfile').disabled=false;
    $('#profileEditor').hidden=true;$('#avatarInput').value='';
}
async function openProfile(){
    if(!user||busy||!canLeaveResult())return;
    closeProfileEditor();historyAll=false;show('profile');renderProfile();
    const owner=user;await loadProfile();if(user===owner&&!$('#profile').hidden)renderProfile();
}
$('#navLearn').onclick=()=>{if(user&&!busy&&canLeaveResult()){closeProfileEditor();dashboard();}};
$('#navProfile').onclick=openProfile;
$('#historyToggle').onclick=()=>{historyAll=!historyAll;renderProfile();};
$('#editProfile').onclick=()=>{
    const p=getProfile();profileEditToken++;avatarLoading=false;pendingAvatar=p.avatar;avatarSelection('edit',p.avatar.startsWith('preset:')?p.avatar.slice(7):p.avatar?'custom':'');
    $('#displayName').value=p.name||user;$('#bioInput').value=p.bio;$('#focusInput').value=p.focus;
    $('#avatarInput').value='';$('#editStatus').textContent='';$('#saveProfile').disabled=false;
    $('#profileEditor').hidden=false;$('#profileEditor').scrollIntoView({behavior:'smooth',block:'start'});
};
$('#closeEditor').onclick=closeProfileEditor;
for(const [id,key] of [['Elliot','elliot'],['Darlene','darlene'],['Neutral','']]){
 $('#edit'+id).onclick=()=>{if(profileSaveBusy)return;profileEditToken++;pendingAvatar=key?'preset:'+key:'';avatarSelection('edit',key);avatarLoading=false;$('#saveProfile').disabled=false;$('#avatarInput').value='';$('#editStatus').textContent=pt().imageReady;};
}
$('#removeAvatar').onclick=()=>{profileEditToken++;pendingAvatar='';avatarSelection('edit','');avatarLoading=false;$('#saveProfile').disabled=false;$('#avatarInput').value='';$('#editStatus').textContent=pt().remove+' · '+pt().save;};
$('#avatarInput').onchange=async()=>{
    const file=$('#avatarInput').files[0];if(!file)return;
    const token=++profileEditToken;
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024){avatarLoading=false;$('#saveProfile').disabled=false;$('#editStatus').textContent=pt().imageError;return;}
    avatarLoading=true;$('#saveProfile').disabled=true;
    try{
        const bitmap=await createImageBitmap(file),canvas=document.createElement('canvas');
        const size=Math.min(bitmap.width,bitmap.height),side=Math.min(size,256);
        canvas.width=canvas.height=side;canvas.getContext('2d').drawImage(bitmap,(bitmap.width-size)/2,(bitmap.height-size)/2,size,size,0,0,side,side);bitmap.close();
        if(token===profileEditToken){pendingAvatar=canvas.toDataURL('image/jpeg',.82);avatarSelection('edit','custom');$('#editStatus').textContent=pt().imageReady;}
    }catch{if(token===profileEditToken)$('#editStatus').textContent=pt().imageError;}
    finally{if(token===profileEditToken){avatarLoading=false;$('#saveProfile').disabled=false;}}
};
$('#profileForm').onsubmit=async e=>{
    e.preventDefault();if(avatarLoading||!user||profileSaveBusy)return;
    const owner=user,name=$('#displayName').value.trim();
    if(!name)return;
    profileSaveBusy=true;$('#saveProfile').disabled=true;$('#editStatus').textContent=DB_TEXT[lang][0];
    try{
        const p=await profileRequest('save',{name:name.slice(0,40),bio:$('#bioInput').value.trim().slice(0,180),focus:$('#focusInput').value,avatar:pendingAvatar});
        if(user!==owner)return;
        profileCache=p;profileOwner=owner;closeProfileEditor();renderProfile();
    }catch{$('#editStatus').textContent=pt().error;}
    finally{profileSaveBusy=false;$('#saveProfile').disabled=false;}
};
function applyLanguage(){
    const ids={heroDesc:'heroDesc',heroMeta:'heroMeta',heroTag:'heroTag',subjectStat:'subjects',levelStat:'levels',bestStat:'best',selectionLabel:'selection',sourceLabel:'source',countLabel:'count',prepareOffline:'prepare',checkOffline:'check',testApi:'test',back:'back',completeLabel:'complete',retry:'retry',home:'home'};
    for(const [id,k] of Object.entries(ids))$('#'+id).textContent=trUI(k);
    const opts=$('#source').options;
    if(opts){for(const opt of opts){if(opt.value==='ai')opt.textContent='AI';if(opt.value==='local')opt.textContent='Offline';if(opt.value==='hybrid')opt.textContent='Offline + AI';}}
    $('#betaNotice').textContent=betaText()[1];updateProfileNav();$('#saveResultAgain').textContent=DB_TEXT[lang][2];welcomeLabels();practiceLabels();
}
let selectedAnswers=[], streakTimer=null, practiceIndex=0, practiceTopic='', practiceCompleted=new Set(),practiceFeedbackKey='';
function rain(container,green=false){
    container.replaceChildren();
    for(let i=0;i<17;i++){
        const el=document.createElement('span');el.textContent='01010110010101100101011001010110010101100101';
        el.style.left=(i*6)+'%';el.style.animationDelay=(-i*.27)+'s';el.style.animationDuration=(3.4+(i%5)*.55)+'s';
        container.append(el);
    }
}
function showStreak(n){
    const el=$('#streakOverlay');
    clearTimeout(streakTimer);$('#streakMessage').textContent=n+' '+practiceT('streak')+' ✓';el.hidden=false;
    streakTimer=setTimeout(()=>{el.hidden=true;},1250);
}
function welcomeLabels(){
    $('#welcomeGreeting').textContent=translations[lang][0];$('#welcomeUsername').textContent=getProfile().name||betaText()[0];$('#letsGo').textContent=practiceT('letsGo');
}
function finishWelcome(){
    clearTimeout(welcomeTimer);welcomeTimer=null;
    if(!user||$('#welcomeScreen').hidden)return;
    dashboard();
    welcomeRegistered=false;
}
function welcomeUser(registered=false){
    clearTimeout(welcomeTimer);welcomeRegistered=registered;welcomeLabels();
    rain($('#welcomeRain'));show('welcomeScreen');
    welcomeTimer=setTimeout(finishWelcome,2500);
}
$('#letsGo').onclick=finishWelcome;
function renderResultReview(){
    $('#resultCorrectLabel').textContent=practiceT('correct');
    $('#resultWrongLabel').textContent=practiceT('wrong');
    $('#resultPercentLabel').textContent=practiceT('total');
    $('#resultCorrect').textContent=score;$('#resultWrong').textContent=questions.length-score;
    $('#resultPercent').textContent=(questions.length?Math.round(score/questions.length*100):0)+'%';
    $('#resultReviewTitle').textContent=practiceT('review')+' · '+questions.length;
    const list=$('#resultReview');list.replaceChildren();
    questions.forEach((q,i)=>{
        const answer=selectedAnswers[i]??'—',ok=answer===q.a;
        const row=profileNode('article','review-row '+(ok?'review-correct':'review-wrong'));
        row.append(profileNode('strong','review-question',(ok?'✓ ':'✕ ')+(i+1)+'. '+q.q),
          profileNode('span','',practiceT('yourAnswer')+': '+answer),
          profileNode('span','',practiceT('rightAnswer')+': '+q.a));
        if(q.explanation)row.append(profileNode('small','',q.explanation));
        list.append(row);
    });
}
function practiceLabels(){
    const ids={practiceTitle:'practice',taskListTitle:'tasks',resetCode:'reset',checkCode:'check',showSolution:'solution',nextTask:'next',terminalTitle:'terminal',downloadCode:'download'};
    for(const [id,k] of Object.entries(ids))$('#'+id).textContent=practiceT(k);
    $('#practiceBack').textContent=trUI('back');
    $('#terminalSubmit').textContent='↵';
    $('#codeEditor').setAttribute('aria-label',practiceT('editor'));$('#terminalInput').setAttribute('aria-label',practiceT('terminal'));
}
const COMPLETION_UI={
 en:['Replace ____ with the missing code. Expected result: ','Completed'],
 hy:['Փոխարինիր ____-ը բաց թողնված կոդով։ Ակնկալվող արդյունքը՝ ','Կատարված'],
 ru:['Замени ____ пропущенным кодом. Ожидаемый результат: ','Выполнено'],
 fr:['Remplacez ____ par le code manquant. Résultat attendu : ','Terminé'],
 de:['Ersetze ____ durch den fehlenden Code. Erwartetes Ergebnis: ','Erledigt'],
 cs:['Nahraď ____ chybějícím kódem. Očekávaný výsledek: ','Dokončeno'],
 zh:['用缺失的代码替换 ____。预期结果：','已完成'],
 es:['Reemplaza ____ con el código faltante. Resultado esperado: ','Completadas'],
 pt:['Substitua ____ pelo código ausente. Resultado esperado: ','Concluídas']
};
function practiceConcept(t){return t.concept? t.concept.replace(/-/g,' '):practiceT(t.project?'project':t.kind==='terminal'?'terminal':'editor');}
function taskNow(){return PRACTICE_BANK[practiceTopic]?.[practiceIndex];}
function taskKey(){return practiceTopic+':'+practiceIndex;}
function renderPractice(reset=true){
    const bank=PRACTICE_BANK[practiceTopic]||[],task=taskNow();if(!task)return;
    practiceLabels();$('#practiceTopic').textContent=practiceTopic;
    const list=$('#practiceTasks'),oldScroll=list.scrollTop||0;list.replaceChildren();
    const done=bank.filter((t,i)=>practiceCompleted.has(practiceTopic+':'+i)).length;
    const completion=COMPLETION_UI[lang]||COMPLETION_UI.en;
    $('#taskListTitle').textContent=practiceT('tasks')+' · '+bank.length+'  ('+done+'/'+bank.length+' '+completion[1]+')';
    bank.forEach((t,i)=>{
        const b=profileNode('button','practice-task-button'+(i===practiceIndex?' active':''),(practiceCompleted.has(practiceTopic+':'+i)?'✓ ':'')+(i+1)+'. '+practiceConcept(t));
        b.onclick=()=>{practiceIndex=i;renderPractice();};list.append(b);
    });
    list.scrollTop=oldScroll;
    $('#taskTitle').textContent=practiceConcept(task)+' · '+(practiceIndex+1)+'/'+bank.length+(task.level?' · '+levelText(task.level):'');
    $('#taskDescription').textContent=task.description?(task.description[lang]||task.description.en):task.goal==='completion'?((task.question?(task.question[lang]||task.question.en)+' ': '')+completion[0]+task.expected):practiceT(task.kind==='terminal'?'enterCommand':'completeCode')+' '+practiceT(task.goal)+'.'+(task.hint?' ('+task.hint+')':'');
    $('#practiceNote').textContent=practiceT(task.kind==='terminal'?'terminalNote':'codeNote');
    $('#codeWorkspace').hidden=task.kind!=='code';$('#terminalWorkspace').hidden=task.kind!=='terminal';
    $('#checkCode').hidden=task.kind!=='code';$('#nextTask').disabled=practiceIndex>=bank.length-1;
    if(reset){practiceFeedbackKey='';$('#practiceFeedback').textContent='';$('#practiceFeedback').className='';$('#codeEditor').value=task.starter||'';$('#terminalInput').value='';$('#terminalOutput').textContent='student@codeandos:~$';}
    $('#editorFile').textContent=task.file||'';
    if(!reset&&practiceFeedbackKey)$('#practiceFeedback').textContent=practiceT(practiceFeedbackKey);
}
function markPractice(ok){
    practiceFeedbackKey=ok?'success':'tryAgain';$('#practiceFeedback').textContent=practiceT(practiceFeedbackKey);
    $('#practiceFeedback').className=ok?'practice-success':'practice-error';
    if(ok){practiceCompleted.add(taskKey());const state=betaRead();state.practice=[...practiceCompleted];betaWrite(state);renderPractice(false);}
}
$('#openPractice').onclick=async()=>{if(busy)return;const chosen=topic;try{if(runtimeMode())await ensureBank(chosen,lang);if(chosen!==topic||busy)return;if(PRACTICE_BANK[topic]){practiceTopic=topic;practiceIndex=0;$('#practiceTasks').scrollTop=0;show('practiceScreen');renderPractice();}}catch(e){$('#status').textContent=errorText(e);}};
$('#practiceBack').onclick=()=>dashboard();
$('#nextTask').onclick=()=>{if(practiceIndex+1<(PRACTICE_BANK[practiceTopic]||[]).length){practiceIndex++;renderPractice();}};
$('#resetCode').onclick=()=>renderPractice();
$('#checkCode').onclick=()=>{const t=taskNow();if(t?.kind==='code')markPractice(practiceMatch(t,$('#codeEditor').value));};
$('#terminalForm').onsubmit=e=>{
    e.preventDefault();const t=taskNow();if(t?.kind!=='terminal')return;
    const cmd=$('#terminalInput').value;const ok=practiceMatch(t,cmd);
    $('#terminalOutput').textContent+=' '+cmd+'\n'+(ok?t.output:practiceT('tryAgain'))+'\nstudent@codeandos:~$';
    $('#terminalInput').value='';markPractice(ok);
};
$('#showSolution').onclick=()=>{const t=taskNow();if(t){practiceFeedbackKey='';$('#practiceFeedback').className='';$('#practiceFeedback').textContent=practiceT('solution')+':\n'+t.answers[0];}};
$('#downloadCode').onclick=()=>{
    const t=taskNow();if(!t||t.kind!=='code')return;
    const url=URL.createObjectURL(new Blob([$('#codeEditor').value],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=t.file;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
rain($('#streakRain'),true);
$('#source').value='local';
user='guest';
practiceCompleted=new Set(betaRead().practice||[]);
applyLanguage();
loadProfile().then(()=>welcomeUser(false));



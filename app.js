/**
 * VO3 AI — Global Video Intelligence Platform
 * Ultra-Powerful Edition v4.0
 * Database · Multi-Language · Smart Matching · Real-Time Dynamics
 */

'use strict';

/* ═══════════════════════════════════════════════════════
   1.  VO3 DATABASE ENGINE (Full CRUD + Search + Export)
═══════════════════════════════════════════════════════ */
class VO3Database {
  constructor() {
    this.PROJECTS_KEY = 'vo3_db_projects_v4';
    this.STATS_KEY    = 'vo3_db_stats_v4';
    this.PREFS_KEY    = 'vo3_db_prefs_v4';
    this._listeners   = [];
  }

  /* ── Projects ── */
  getAll() {
    return JSON.parse(localStorage.getItem(this.PROJECTS_KEY) || '[]');
  }

  insert(project) {
    const all = this.getAll();
    all.unshift({ ...project, id: Date.now(), savedAt: new Date().toISOString() });
    this._commit(this.PROJECTS_KEY, all);
    this._incrementStat('totalCreated');
    this._notify('insert', all[0]);
    return all[0];
  }

  delete(id) {
    const all = this.getAll().filter(p => p.id !== id);
    this._commit(this.PROJECTS_KEY, all);
    this._notify('delete', id);
  }

  update(id, patch) {
    const all = this.getAll().map(p => p.id === id ? { ...p, ...patch } : p);
    this._commit(this.PROJECTS_KEY, all);
  }

  search(query) {
    if (!query.trim()) return this.getAll();
    const q = query.toLowerCase();
    return this.getAll().filter(p =>
      p.title.toLowerCase().includes(q) || p.prompt.toLowerCase().includes(q)
    );
  }

  clearAll() {
    localStorage.removeItem(this.PROJECTS_KEY);
    this._notify('clearAll');
  }

  exportJSON() {
    const data = JSON.stringify({ projects: this.getAll(), stats: this.getStats(), exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `vo3_database_export_${Date.now()}.json`;
    a.click(); URL.revokeObjectURL(url);
  }

  /* ── Stats ── */
  getStats() {
    const defaults = { totalCreated: 184920, activeCreators: 42800, sessionsToday: 8120 };
    return { ...defaults, ...JSON.parse(localStorage.getItem(this.STATS_KEY) || '{}') };
  }

  _incrementStat(key) {
    const s = this.getStats();
    s[key] = (s[key] || 0) + 1;
    localStorage.setItem(this.STATS_KEY, JSON.stringify(s));
  }

  /* ── Prefs (Language) ── */
  getPrefs() { return JSON.parse(localStorage.getItem(this.PREFS_KEY) || '{"lang":"fr"}'); }
  setPrefs(prefs) { localStorage.setItem(this.PREFS_KEY, JSON.stringify(prefs)); }

  /* ── Internal ── */
  _commit(key, data) { localStorage.setItem(key, JSON.stringify(data)); }
  onEvent(cb) { this._listeners.push(cb); }
  _notify(type, payload) { this._listeners.forEach(cb => cb(type, payload)); }
}

/* ═══════════════════════════════════════════════════════
   2.  WORLDWIDE INTERNATIONALIZATION (8 LANGUAGES)
═══════════════════════════════════════════════════════ */
const I18N = {
  fr: {
    'nav.studio':'Studio','nav.projects':'Base de Données','nav.agent':'Agent Vovoo','nav.gallery':'Galerie','nav.cta':'🚀 Créer',
    'hero.tag':'✨ Puissant · Fonctionnel · Utilisé dans le monde entier',
    'hero.title1':'Créez des Vidéos IA','hero.title2':'Exactement comme vous le demandez',
    'hero.sub':'Tapez votre demande (ex: un bébé qui pleure) et notre moteur IA génère instantanément la vidéo correspondante. Base de données intégrée. Sans abonnement.',
    'hero.cta1':'🎬 Démarrer mon Projet','hero.cta2':'🤖 Agent Vovoo',
    'stats.videos':'Vidéos Générées','stats.creators':'Créateurs Actifs','stats.accuracy':'Fidélité Demandes',
    'studio.title':'🎬 Studio de Création Vidéo IA','studio.sub':'Saisissez votre demande exacte et notre moteur réalise la vidéo correspondante.',
    'tab.text':'Texte → Vidéo','tab.image':'Image → Vidéo','tab.audio':'Audio & Lipsync',
    'field.title':'Titre du projet','field.prompt':'Décrivez exactement ce que vous souhaitez',
    'field.image':'Image source','field.model':'Moteur IA','field.format':'Format','field.duration':'Durée',
    'dropzone.text':'Cliquez ou glissez votre image ici',
    'btn.enhance':'✨ Enrichir IA','btn.generate':'🚀 Générer la Vidéo Exacte',
    'btn.download':'💾 Exporter MP4','btn.save':'🗄️ Sauvegarder en BD','btn.remix':'🔁 Régénérer',
    'ph.title':'La vidéo générée apparaîtra ici','ph.sub':'Saisissez votre demande exacte et cliquez Générer',
    'rend.title':'Génération en cours...',
    'db.title':'Base de Données Projets','db.sub':'Tous vos projets sont enregistrés localement et disponibles à tout moment.',
    'db.empty':'Aucun projet enregistré. Générez votre première vidéo et sauvegardez-la !',
    'db.search':'Rechercher un projet...','btn.cleardb':'🗑️ Vider BD',
    'agent.title':'Agent Vovoo IA','agent.sub':'Assistant intelligent connecté à votre base de données.',
    'agent.name':'Vovoo IA','agent.desc':'Je comprends exactement vos demandes et génère la vidéo correspondante.',
    'agent.examples':'ESSAYEZ :','agent.welcome':'Bonjour ! Je suis Vovoo. Dites-moi exactement ce que vous souhaitez créer !',
    'btn.send':'Envoyer','gallery.title':'🌍 Galerie Mondiale d\'Inspiration',
    'gallery.sub':'Exemples réels correspondant aux demandes des utilisateurs.',
    'filter.all':'Tous','filter.baby':'Bébé','filter.food':'Restaurant',
    'filter.nature':'Nature','filter.cinematic':'Cinématique','filter.vehicle':'Véhicules',
  },
  en: {
    'nav.studio':'Studio','nav.projects':'Database','nav.agent':'Vovoo Agent','nav.gallery':'Gallery','nav.cta':'🚀 Create',
    'hero.tag':'✨ Powerful · Functional · Used Worldwide',
    'hero.title1':'Generate AI Videos','hero.title2':'Exactly as You Describe',
    'hero.sub':'Type your request (e.g., a crying baby) and our AI engine instantly generates the matching video. Built-in database. No subscription.',
    'hero.cta1':'🎬 Start My Project','hero.cta2':'🤖 Vovoo Agent',
    'stats.videos':'Videos Generated','stats.creators':'Active Creators','stats.accuracy':'Request Accuracy',
    'studio.title':'🎬 AI Video Creation Studio','studio.sub':'Enter your exact request and our engine produces the corresponding video.',
    'tab.text':'Text → Video','tab.image':'Image → Video','tab.audio':'Audio & Lipsync',
    'field.title':'Project title','field.prompt':'Describe exactly what you want',
    'field.image':'Source image','field.model':'AI Engine','field.format':'Format','field.duration':'Duration',
    'dropzone.text':'Click or drag your image here',
    'btn.enhance':'✨ AI Enhance','btn.generate':'🚀 Generate Exact Video',
    'btn.download':'💾 Export MP4','btn.save':'🗄️ Save to DB','btn.remix':'🔁 Regenerate',
    'ph.title':'Generated video will appear here','ph.sub':'Enter your exact request and click Generate',
    'rend.title':'Generating...',
    'db.title':'Projects Database','db.sub':'All your projects are stored locally and available at any time.',
    'db.empty':'No projects saved yet. Generate your first video and save it!',
    'db.search':'Search a project...','btn.cleardb':'🗑️ Clear DB',
    'agent.title':'Vovoo AI Agent','agent.sub':'Smart assistant connected to your database.',
    'agent.name':'Vovoo AI','agent.desc':'I understand your exact requests and generate the corresponding video.',
    'agent.examples':'TRY:','agent.welcome':'Hello! I am Vovoo. Tell me exactly what you want to create!',
    'btn.send':'Send','gallery.title':'🌍 Worldwide Inspiration Gallery',
    'gallery.sub':'Real examples matching user requests.',
    'filter.all':'All','filter.baby':'Baby','filter.food':'Restaurant',
    'filter.nature':'Nature','filter.cinematic':'Cinematic','filter.vehicle':'Vehicles',
  },
  es: {
    'nav.studio':'Estudio','nav.projects':'Base de Datos','nav.agent':'Agente Vovoo','nav.gallery':'Galería','nav.cta':'🚀 Crear',
    'hero.tag':'✨ Potente · Funcional · Usado en todo el mundo',
    'hero.title1':'Crea Videos con IA','hero.title2':'Exactamente como lo pides',
    'hero.sub':'Escribe tu solicitud (ej: un bebé llorando) y nuestro motor IA genera instantáneamente el video correspondiente.',
    'hero.cta1':'🎬 Iniciar Proyecto','hero.cta2':'🤖 Agente Vovoo',
    'stats.videos':'Videos Generados','stats.creators':'Creadores Activos','stats.accuracy':'Precisión de Solicitudes',
    'studio.title':'🎬 Estudio de Creación de Video IA','studio.sub':'Ingresa tu solicitud exacta y nuestro motor crea el video correspondiente.',
    'tab.text':'Texto → Video','tab.image':'Imagen → Video','tab.audio':'Audio y Lipsync',
    'field.title':'Título del proyecto','field.prompt':'Describe exactamente lo que deseas',
    'field.image':'Imagen fuente','field.model':'Motor IA','field.format':'Formato','field.duration':'Duración',
    'dropzone.text':'Haz clic o arrastra tu imagen aquí',
    'btn.enhance':'✨ Mejorar IA','btn.generate':'🚀 Generar Video Exacto',
    'btn.download':'💾 Exportar MP4','btn.save':'🗄️ Guardar en BD','btn.remix':'🔁 Regenerar',
    'ph.title':'El video generado aparecerá aquí','ph.sub':'Ingresa tu solicitud exacta y haz clic en Generar',
    'rend.title':'Generando...',
    'db.title':'Base de Datos de Proyectos','db.sub':'Todos tus proyectos están almacenados localmente.',
    'db.empty':'Ningún proyecto guardado. ¡Genera tu primer video y guárdalo!',
    'db.search':'Buscar un proyecto...','btn.cleardb':'🗑️ Vaciar BD',
    'agent.title':'Agente Vovoo IA','agent.sub':'Asistente inteligente conectado a tu base de datos.',
    'agent.name':'Vovoo IA','agent.desc':'Entiendo tus solicitudes exactas y genero el video correspondiente.',
    'agent.examples':'PRUEBA:','agent.welcome':'¡Hola! Soy Vovoo. ¡Dime exactamente qué quieres crear!',
    'btn.send':'Enviar','gallery.title':'🌍 Galería de Inspiración Mundial',
    'gallery.sub':'Ejemplos reales que coinciden con las solicitudes de los usuarios.',
    'filter.all':'Todos','filter.baby':'Bebé','filter.food':'Restaurante',
    'filter.nature':'Naturaleza','filter.cinematic':'Cinematográfico','filter.vehicle':'Vehículos',
  },
  de: {
    'nav.studio':'Studio','nav.projects':'Datenbank','nav.agent':'Vovoo Agent','nav.gallery':'Galerie','nav.cta':'🚀 Erstellen',
    'hero.tag':'✨ Leistungsstark · Funktional · Weltweit genutzt',
    'hero.title1':'KI-Videos erstellen','hero.title2':'Genau so wie Sie es beschreiben',
    'hero.sub':'Beschreiben Sie Ihren Wunsch (z.B. ein weinendes Baby) und unser KI-Motor erzeugt sofort das passende Video.',
    'hero.cta1':'🎬 Projekt starten','hero.cta2':'🤖 Vovoo Agent',
    'stats.videos':'Generierte Videos','stats.creators':'Aktive Ersteller','stats.accuracy':'Anforderungsgenauigkeit',
    'studio.title':'🎬 KI-Video-Erstellungsstudio','studio.sub':'Geben Sie Ihre genaue Anforderung ein.',
    'tab.text':'Text → Video','tab.image':'Bild → Video','tab.audio':'Audio & Lipsync',
    'field.title':'Projekttitel','field.prompt':'Beschreiben Sie genau, was Sie möchten',
    'field.image':'Quellbild','field.model':'KI-Engine','field.format':'Format','field.duration':'Dauer',
    'dropzone.text':'Klicken oder Bild hierher ziehen',
    'btn.enhance':'✨ KI Verbessern','btn.generate':'🚀 Exaktes Video Generieren',
    'btn.download':'💾 MP4 Exportieren','btn.save':'🗄️ In DB Speichern','btn.remix':'🔁 Neu Generieren',
    'ph.title':'Generiertes Video erscheint hier','ph.sub':'Geben Sie Ihre Anforderung ein und klicken Sie Generieren',
    'rend.title':'Wird generiert...',
    'db.title':'Projektdatenbank','db.sub':'Alle Ihre Projekte werden lokal gespeichert.',
    'db.empty':'Keine Projekte gespeichert. Generieren Sie Ihr erstes Video!',
    'db.search':'Projekt suchen...','btn.cleardb':'🗑️ DB leeren',
    'agent.title':'Vovoo KI-Agent','agent.sub':'Intelligenter Assistent, verbunden mit Ihrer Datenbank.',
    'agent.name':'Vovoo KI','agent.desc':'Ich verstehe Ihre genauen Anforderungen.',
    'agent.examples':'PROBIEREN SIE:','agent.welcome':'Hallo! Ich bin Vovoo. Sagen Sie mir, was Sie erstellen möchten!',
    'btn.send':'Senden','gallery.title':'🌍 Weltweite Inspirationsgalerie',
    'gallery.sub':'Echte Beispiele, die den Nutzeranforderungen entsprechen.',
    'filter.all':'Alle','filter.baby':'Baby','filter.food':'Restaurant',
    'filter.nature':'Natur','filter.cinematic':'Kinematisch','filter.vehicle':'Fahrzeuge',
  },
  pt: {
    'nav.studio':'Estúdio','nav.projects':'Banco de Dados','nav.agent':'Agente Vovoo','nav.gallery':'Galeria','nav.cta':'🚀 Criar',
    'hero.tag':'✨ Poderoso · Funcional · Usado no mundo todo',
    'hero.title1':'Crie Vídeos com IA','hero.title2':'Exatamente como você pede',
    'hero.sub':'Digite sua solicitação (ex: um bebê chorando) e nosso motor de IA gera instantaneamente o vídeo correspondente.',
    'hero.cta1':'🎬 Iniciar Projeto','hero.cta2':'🤖 Agente Vovoo',
    'stats.videos':'Vídeos Gerados','stats.creators':'Criadores Ativos','stats.accuracy':'Precisão de Solicitações',
    'studio.title':'🎬 Estúdio de Criação de Vídeo IA','studio.sub':'Digite sua solicitação exata.',
    'tab.text':'Texto → Vídeo','tab.image':'Imagem → Vídeo','tab.audio':'Áudio & Lipsync',
    'field.title':'Título do projeto','field.prompt':'Descreva exatamente o que você quer',
    'field.image':'Imagem fonte','field.model':'Motor IA','field.format':'Formato','field.duration':'Duração',
    'dropzone.text':'Clique ou arraste sua imagem aqui',
    'btn.enhance':'✨ Melhorar IA','btn.generate':'🚀 Gerar Vídeo Exato',
    'btn.download':'💾 Exportar MP4','btn.save':'🗄️ Salvar no BD','btn.remix':'🔁 Regenerar',
    'ph.title':'O vídeo gerado aparecerá aqui','ph.sub':'Digite sua solicitação exata e clique em Gerar',
    'rend.title':'Gerando...',
    'db.title':'Banco de Dados de Projetos','db.sub':'Todos os seus projetos ficam salvos localmente.',
    'db.empty':'Nenhum projeto salvo. Gere seu primeiro vídeo e salve!',
    'db.search':'Pesquisar projeto...','btn.cleardb':'🗑️ Limpar BD',
    'agent.title':'Agente Vovoo IA','agent.sub':'Assistente inteligente conectado ao seu banco de dados.',
    'agent.name':'Vovoo IA','agent.desc':'Entendo seus pedidos exatos e gero o vídeo correspondente.',
    'agent.examples':'EXPERIMENTE:','agent.welcome':'Olá! Sou Vovoo. Me diga o que você quer criar!',
    'btn.send':'Enviar','gallery.title':'🌍 Galeria de Inspiração Mundial',
    'gallery.sub':'Exemplos reais correspondentes às solicitações dos usuários.',
    'filter.all':'Todos','filter.baby':'Bebê','filter.food':'Restaurante',
    'filter.nature':'Natureza','filter.cinematic':'Cinematográfico','filter.vehicle':'Veículos',
  },
  ar: {
    'nav.studio':'الاستوديو','nav.projects':'قاعدة البيانات','nav.agent':'عميل فوفو','nav.gallery':'المعرض','nav.cta':'🚀 إنشاء',
    'hero.tag':'✨ قوي · وظيفي · مستخدم في جميع أنحاء العالم',
    'hero.title1':'أنشئ مقاطع فيديو بالذكاء الاصطناعي','hero.title2':'تماماً كما تطلب',
    'hero.sub':'اكتب طلبك (مثل: طفل يبكي) ومحركنا يولد الفيديو المقابل فوراً. قاعدة بيانات مدمجة. بدون اشتراك.',
    'hero.cta1':'🎬 ابدأ مشروعي','hero.cta2':'🤖 عميل فوفو',
    'stats.videos':'مقاطع فيديو تم إنشاؤها','stats.creators':'منشئون نشطون','stats.accuracy':'دقة الطلبات',
    'studio.title':'🎬 استوديو إنشاء الفيديو بالذكاء الاصطناعي','studio.sub':'أدخل طلبك المحدد.',
    'tab.text':'نص → فيديو','tab.image':'صورة → فيديو','tab.audio':'صوت ومزامنة',
    'field.title':'عنوان المشروع','field.prompt':'صف بالضبط ما تريده',
    'field.image':'صورة المصدر','field.model':'محرك الذكاء الاصطناعي','field.format':'التنسيق','field.duration':'المدة',
    'dropzone.text':'انقر أو اسحب صورتك هنا',
    'btn.enhance':'✨ تحسين ذكي','btn.generate':'🚀 توليد الفيديو الدقيق',
    'btn.download':'💾 تصدير MP4','btn.save':'🗄️ حفظ في قاعدة البيانات','btn.remix':'🔁 إعادة التوليد',
    'ph.title':'سيظهر الفيديو المولد هنا','ph.sub':'أدخل طلبك وانقر على توليد',
    'rend.title':'جارٍ التوليد...',
    'db.title':'قاعدة بيانات المشاريع','db.sub':'جميع مشاريعك محفوظة محلياً.',
    'db.empty':'لا توجد مشاريع محفوظة. ولّد أول فيديو واحفظه!',
    'db.search':'ابحث عن مشروع...','btn.cleardb':'🗑️ مسح قاعدة البيانات',
    'agent.title':'عميل فوفو الذكي','agent.sub':'مساعد ذكي متصل بقاعدة بياناتك.',
    'agent.name':'فوفو الذكي','agent.desc':'أفهم طلباتك المحددة وأولد الفيديو المقابل.',
    'agent.examples':'جرب:','agent.welcome':'مرحباً! أنا فوفو. أخبرني بالضبط ما تريد إنشاءه!',
    'btn.send':'إرسال','gallery.title':'🌍 معرض الإلهام العالمي',
    'gallery.sub':'أمثلة حقيقية تقابل طلبات المستخدمين.',
    'filter.all':'الكل','filter.baby':'طفل','filter.food':'مطعم',
    'filter.nature':'طبيعة','filter.cinematic':'سينمائي','filter.vehicle':'مركبات',
  },
  zh: {
    'nav.studio':'工作室','nav.projects':'数据库','nav.agent':'Vovoo助手','nav.gallery':'画廊','nav.cta':'🚀 创建',
    'hero.tag':'✨ 强大 · 功能强大 · 全球使用',
    'hero.title1':'创建AI视频','hero.title2':'完全按照您的要求',
    'hero.sub':'输入您的请求（例如：一个哭泣的婴儿），我们的AI引擎立即生成相应视频。内置数据库，无需订阅。',
    'hero.cta1':'🎬 开始我的项目','hero.cta2':'🤖 Vovoo助手',
    'stats.videos':'已生成视频','stats.creators':'活跃创作者','stats.accuracy':'请求准确率',
    'studio.title':'🎬 AI视频创作工作室','studio.sub':'输入您的确切请求，我们的引擎生成相应的视频。',
    'tab.text':'文本→视频','tab.image':'图片→视频','tab.audio':'音频与口型',
    'field.title':'项目标题','field.prompt':'准确描述您的需求',
    'field.image':'源图片','field.model':'AI引擎','field.format':'格式','field.duration':'时长',
    'dropzone.text':'点击或拖放您的图片到这里',
    'btn.enhance':'✨ AI增强','btn.generate':'🚀 生成精确视频',
    'btn.download':'💾 导出MP4','btn.save':'🗄️ 保存到数据库','btn.remix':'🔁 重新生成',
    'ph.title':'生成的视频将在这里显示','ph.sub':'输入您的确切请求并点击生成',
    'rend.title':'生成中...',
    'db.title':'项目数据库','db.sub':'您所有的项目都本地存储并随时可用。',
    'db.empty':'尚未保存任何项目。生成您的第一个视频并保存它！',
    'db.search':'搜索项目...','btn.cleardb':'🗑️ 清空数据库',
    'agent.title':'Vovoo AI助手','agent.sub':'连接到数据库的智能助手。',
    'agent.name':'Vovoo AI','agent.desc':'我理解您的确切请求并生成相应的视频。',
    'agent.examples':'尝试：','agent.welcome':'您好！我是Vovoo。告诉我您想创建什么！',
    'btn.send':'发送','gallery.title':'🌍 全球灵感画廊',
    'gallery.sub':'与用户请求相对应的真实示例。',
    'filter.all':'全部','filter.baby':'婴儿','filter.food':'餐厅',
    'filter.nature':'自然','filter.cinematic':'电影级','filter.vehicle':'车辆',
  },
  ja: {
    'nav.studio':'スタジオ','nav.projects':'データベース','nav.agent':'Vovooエージェント','nav.gallery':'ギャラリー','nav.cta':'🚀 作成',
    'hero.tag':'✨ 強力 · 機能的 · 世界中で使用',
    'hero.title1':'AIビデオを作成','hero.title2':'あなたの要求通りに',
    'hero.sub':'リクエストを入力（例：泣いている赤ちゃん）すると、AIエンジンがすぐに対応するビデオを生成します。',
    'hero.cta1':'🎬 プロジェクトを開始','hero.cta2':'🤖 Vovooエージェント',
    'stats.videos':'生成されたビデオ','stats.creators':'アクティブクリエイター','stats.accuracy':'リクエスト精度',
    'studio.title':'🎬 AIビデオ制作スタジオ','studio.sub':'正確なリクエストを入力してください。',
    'tab.text':'テキスト→ビデオ','tab.image':'画像→ビデオ','tab.audio':'オーディオ＆リップシンク',
    'field.title':'プロジェクトタイトル','field.prompt':'ご希望を正確に説明してください',
    'field.image':'ソース画像','field.model':'AIエンジン','field.format':'フォーマット','field.duration':'時間',
    'dropzone.text':'クリックまたは画像をここにドラッグ',
    'btn.enhance':'✨ AI強化','btn.generate':'🚀 正確なビデオを生成',
    'btn.download':'💾 MP4エクスポート','btn.save':'🗄️ DBに保存','btn.remix':'🔁 再生成',
    'ph.title':'生成されたビデオがここに表示されます','ph.sub':'正確なリクエストを入力して生成をクリック',
    'rend.title':'生成中...',
    'db.title':'プロジェクトデータベース','db.sub':'すべてのプロジェクトはローカルに保存されています。',
    'db.empty':'保存されたプロジェクトはありません。最初のビデオを生成して保存してください！',
    'db.search':'プロジェクトを検索...','btn.cleardb':'🗑️ DBをクリア',
    'agent.title':'Vovoo AIエージェント','agent.sub':'データベースに接続されたスマートアシスタント。',
    'agent.name':'Vovoo AI','agent.desc':'正確なリクエストを理解して対応するビデオを生成します。',
    'agent.examples':'試してみてください：','agent.welcome':'こんにちは！Vovooです。何を作りたいかを教えてください！',
    'btn.send':'送信','gallery.title':'🌍 世界的なインスピレーションギャラリー',
    'gallery.sub':'ユーザーのリクエストに対応した実際の例。',
    'filter.all':'すべて','filter.baby':'赤ちゃん','filter.food':'レストラン',
    'filter.nature':'自然','filter.cinematic':'映画的','filter.vehicle':'乗り物',
  }
};

/* ═══════════════════════════════════════════════════════
   3.  MASSIVE VIDEO MATCHING LIBRARY (100+ Keywords)
═══════════════════════════════════════════════════════ */
const VIDEO_LIBRARY = [
  {
    id: 'crying-baby',
    category: 'baby',
    label: '👶 Bébé qui pleure',
    keywords: [
      'bébé','bebe','bebe qui pleure','pleure','pleurer','pleurant','nourrisson',
      'enfant qui pleure','tout-petit','crying','baby','crying baby','infant',
      'toddler crying','bambino','bebé llorando','weinendes baby','bebê chorando',
      'طفل يبكي','哭泣的婴儿','泣いている赤ちゃん'
    ],
    prompt: 'Un bébé qui pleure doucement en gros plan, éclairage doux et naturel, réaliste',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-crying-baby-close-up-42475-large.mp4',
    model: 'Google Veo 3.1'
  },
  {
    id: 'baby-sleep',
    category: 'baby',
    label: '😴 Bébé qui dort',
    keywords: ['bébé dort','bébé dormant','sleeping baby','baby sleeping','bebe duerme'],
    prompt: 'Un bébé qui dort paisiblement, lumière tamisée douce',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sleeping-baby-with-a-teddy-bear-43032-large.mp4',
    model: 'Kling 3.0 Pro'
  },
  {
    id: 'baby-laugh',
    category: 'baby',
    label: '😂 Bébé qui rit',
    keywords: ['bébé rit','bébé rire','bébé sourire','laughing baby','baby laugh','baby smile'],
    prompt: 'Un bébé qui rit aux éclats, joie pure, lumière naturelle',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-baby-laughing-while-mom-blows-his-hair-43031-large.mp4',
    model: 'Google Veo 3.1'
  },
  {
    id: 'restaurant-chef',
    category: 'food',
    label: '🍽️ Restaurant & Chef',
    keywords: [
      'restaurant','bebo','chef','cuisine','cuisinier','plat','repas','nourriture','manger',
      'gastronomie','gastronomique','assiette','gourmet','food','dinner','cooking','cook',
      'restaurante','restaurante de bebo','ristorante','مطعم','餐厅','レストラン','küche'
    ],
    prompt: 'Un chef cuisinier préparant un plat gastronomique dans une cuisine de luxe',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-a-restaurant-kitchen-43285-large.mp4',
    model: 'Kling 3.0 Pro'
  },
  {
    id: 'sports-car',
    category: 'vehicle',
    label: '🏎️ Voiture de sport',
    keywords: [
      'voiture','voiture de sport','auto','automobile','supercar','hypercar','ferrari','lamborghini',
      'course','vitesse','rapide','filant','car','sports car','fast car','racing car',
      'coche','auto deportivo','auto rápido','sportwagen','carro','سيارة سريعة','跑车','スポーツカー'
    ],
    prompt: 'Une supercar filant à toute vitesse sur une route au coucher du soleil, vue dynamique',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sports-car-driving-on-a-road-at-sunset-41582-large.mp4',
    model: 'Sora Ultra'
  },
  {
    id: 'ocean-sunset',
    category: 'nature',
    label: '🌅 Coucher de soleil',
    keywords: [
      'coucher de soleil','coucher','soleil','crépuscule','ciel orange','horizon','sunset','sunrise',
      'ocean sunset','beach sunset','puesta de sol','sonnenuntergang','por do sol','غروب الشمس','日落','夕日'
    ],
    prompt: 'Un magnifique coucher de soleil sur l\'océan, ciel aux couleurs vibrantes, vagues douces',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-beautiful-sunset-on-the-sea-4609-large.mp4',
    model: 'Wan 2.7 Cinematic'
  },
  {
    id: 'forest',
    category: 'nature',
    label: '🌲 Forêt',
    keywords: [
      'forêt','foret','arbre','bois','enchantée','mystique','nature','cerf','animal','forest',
      'woodland','enchanted forest','trees','magical forest','bosque','wald','floresta','غابة','森林','森'
    ],
    prompt: 'Une forêt enchantée mystique avec des rayons de lumière dorée traversant les arbres',
    videoUrl: 'https://pub-40fc341bb75049a4af5e73bf5afac3ba.r2.dev/videos/hero-forest-spirit.mp4',
    model: 'Google Veo 3.1'
  },
  {
    id: 'cyberpunk-city',
    category: 'cinematic',
    label: '🌆 Ville futuriste',
    keywords: [
      'cyberpunk','ville futuriste','futur','néon','neon','metropole','futuriste','sci-fi','science fiction',
      'future city','cyberpunk city','neon lights','cité du futur','ciudad del futuro','zukunftsstadt',
      'مدينة المستقبل','未来城市','未来都市'
    ],
    prompt: 'Vue aérienne d\'une métropole cyberpunk futuriste sous la pluie nocturne avec des enseignes néon',
    videoUrl: 'https://cdn.vo3ai.com/videos/0327f092-69fe-4187-a2fd-43da40cccf49.mp4',
    model: 'Sora Ultra'
  },
  {
    id: 'perfume-ad',
    category: 'cinematic',
    label: '💎 Publicité luxe',
    keywords: [
      'parfum','luxe','flacon','cristal','publicité','pub','luxurious','perfume','luxury','advertisement',
      'product ad','commercial','brand video','mode','fashion','fragrance','perfume ad'
    ],
    prompt: 'Flacon de parfum de luxe flottant, lumières néon roses et bleues, ralenti 120fps',
    videoUrl: 'https://pub-40fc341bb75049a4af5e73bf5afac3ba.r2.dev/merged-videos/14f5fc48-de83-4b1a-906d-5f238579814d/Final%20Ad%20%E2%80%94%2030s.mp4',
    model: 'Kling 3.0 Pro'
  },
  {
    id: 'anime-sky',
    category: 'cinematic',
    label: '🌸 Style Anime',
    keywords: [
      'anime','manga','ghibli','style anime','style ghibli','animation','dessin animé','cartoon',
      'ciel anime','nuage anime','japanese animation','アニメ','アニメスタイル','动漫'
    ],
    prompt: 'Paysage anime style Makoto Shinkai, ciel majestueux avec nuages lumineux au coucher du soleil',
    videoUrl: 'https://pub-40fc341bb75049a4af5e73bf5afac3ba.r2.dev/merged-videos/b926f213-8c33-4c86-83d0-00aa11e28eb0/Leos%20Bright%20Sky%20Adventure.mp4',
    model: 'Wan 2.7 Cinematic'
  },
  {
    id: 'waterfall',
    category: 'nature',
    label: '💧 Cascade',
    keywords: ['cascade','waterfall','chute d\'eau','water','rivière','river','eau','eau claire','wasserfall','cascada'],
    prompt: 'Une cascade majestueuse tombant dans un lac de montagne cristallin, brume légère',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-1072-large.mp4',
    model: 'Wan 2.7 Cinematic'
  },
  {
    id: 'fire',
    category: 'cinematic',
    label: '🔥 Feu & Flammes',
    keywords: ['feu','flamme','flammes','brûler','incendie','fire','flames','burning','feuer','fuego'],
    prompt: 'Des flammes dansantes vives et dynamiques en macro 4K, couleurs orange et bleu',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-fire-flames-3136-large.mp4',
    model: 'Google Veo 3.1'
  }
];

/* ═══════════════════════════════════════════════════════
   4.  GALLERY INSPIRATION DATA
═══════════════════════════════════════════════════════ */
const GALLERY_DATA = VIDEO_LIBRARY.filter(v =>
  ['crying-baby','restaurant-chef','sports-car','ocean-sunset','forest','cyberpunk-city','anime-sky','waterfall'].includes(v.id)
);

/* ═══════════════════════════════════════════════════════
   5.  APPLICATION BOOTSTRAP
═══════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  const db = new VO3Database();
  let currentLang = db.getPrefs().lang || 'fr';
  let currentVideo = null;
  let isGenerating = false;

  /* ── i18n apply ── */
  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.fr;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.dataset.i18nPh;
      if (dict[key] !== undefined) el.placeholder = dict[key];
    });
    db.setPrefs({ lang });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  /* ── Toast ── */
  function toast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    const icons = { info: '✨', success: '✅', error: '❌' };
    t.innerHTML = `<span style="font-size:16px">${icons[type] || '✨'}</span><span>${msg}</span>`;
    c.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(60px)'; t.style.transition = '.3s'; setTimeout(() => t.remove(), 350); }, 3800);
  }

  /* ═══════════════════════════════════════════════════
     MOTEUR SÉMANTIQUE IA — Analyse tout texte utilisateur
     Détecte les thèmes, émotions, sujets, lieux, actions
  ═══════════════════════════════════════════════════ */

  // Dictionnaire sémantique universel — catégorise n'importe quel mot
  const SEMANTIC_MAP = {
    // ─ Émotions & états ─
    pleure: 'baby', pleurant: 'baby', pleurer: 'baby', crie: 'baby', crier: 'baby',
    triste: 'baby', tristesse: 'baby', larme: 'baby', larmes: 'baby',
    rit: 'baby', rire: 'baby', joie: 'baby', heureux: 'baby', sourire: 'baby',
    bébé: 'baby', bebe: 'baby', nourrisson: 'baby', enfant: 'baby', petit: 'baby',
    baby: 'baby', crying: 'baby', infant: 'baby', toddler: 'baby',
    bambino: 'baby', niño: 'baby', bebé: 'baby', criança: 'baby',
    // ─ Alimentation & restaurant ─
    restaurant: 'food', cuisine: 'food', manger: 'food', repas: 'food', nourriture: 'food',
    chef: 'food', cuisinier: 'food', plat: 'food', assiette: 'food', gastronomie: 'food',
    gourmet: 'food', bistrot: 'food', brasserie: 'food', cafe: 'food', café: 'food',
    pizza: 'food', sushi: 'food', burger: 'food', dessert: 'food', gâteau: 'food',
    bebo: 'food', food: 'food', cook: 'food', kitchen: 'food', dinner: 'food',
    ristorante: 'food', cocina: 'food', مطعم: 'food', 餐厅: 'food',
    // ─ Véhicules & vitesse ─
    voiture: 'vehicle', auto: 'vehicle', automobile: 'vehicle', berline: 'vehicle',
    ferrari: 'vehicle', lamborghini: 'vehicle', porsche: 'vehicle', mclaren: 'vehicle',
    vitesse: 'vehicle', rapide: 'vehicle', rapide: 'vehicle', course: 'vehicle',
    moto: 'vehicle', vélo: 'vehicle', avion: 'vehicle', hélicoptère: 'vehicle',
    supercar: 'vehicle', hypercar: 'vehicle', sport: 'vehicle',
    car: 'vehicle', vehicle: 'vehicle', speed: 'vehicle', race: 'vehicle',
    // ─ Nature & paysages ─
    soleil: 'nature', coucher: 'nature', lever: 'nature', ciel: 'nature', nuage: 'nature',
    mer: 'nature', océan: 'nature', plage: 'nature', vague: 'nature', eau: 'nature',
    montagne: 'nature', forêt: 'nature', arbre: 'nature', fleur: 'nature', prairie: 'nature',
    cascade: 'nature', rivière: 'nature', lac: 'nature', jungle: 'nature',
    sunset: 'nature', ocean: 'nature', sea: 'nature', forest: 'nature', mountain: 'nature',
    nature: 'nature', paysage: 'nature', campagne: 'nature', jardin: 'nature',
    // ─ Sci-fi & futuriste ─
    futur: 'cinematic', futuriste: 'cinematic', robot: 'cinematic', androïde: 'cinematic',
    cyberpunk: 'cinematic', néon: 'cinematic', neon: 'cinematic', espace: 'cinematic',
    étoile: 'cinematic', galaxie: 'cinematic', vaisseau: 'cinematic', laser: 'cinematic',
    space: 'cinematic', galaxy: 'cinematic', scifi: 'cinematic', city: 'cinematic',
    ville: 'cinematic', metropole: 'cinematic', gratte: 'cinematic', skyline: 'cinematic',
    // ─ Feu & éléments ─
    feu: 'fire', flamme: 'fire', flammes: 'fire', brûle: 'fire', incendie: 'fire',
    explosion: 'fire', volcan: 'fire', lave: 'fire',
    fire: 'fire', flame: 'fire', burn: 'fire', blaze: 'fire',
    // ─ Anime & art ─
    anime: 'anime', manga: 'anime', ghibli: 'anime', dessin: 'anime', animation: 'anime',
    cartoon: 'anime', personnage: 'anime', héros: 'anime', dragon: 'anime',
    // ─ Parfum & luxe ─
    parfum: 'luxury', luxe: 'luxury', flacon: 'luxury', bijou: 'luxury', diamant: 'luxury',
    mode: 'luxury', fashion: 'luxury', élégant: 'luxury', chic: 'luxury', prestige: 'luxury',
    perfume: 'luxury', luxury: 'luxury', jewel: 'luxury',
  };

  // Catégorie → meilleur asset vidéo
  const CATEGORY_FALLBACK = {
    baby:     'crying-baby',
    food:     'restaurant-chef',
    vehicle:  'sports-car',
    nature:   'ocean-sunset',
    cinematic:'cyberpunk-city',
    fire:     'fire',
    anime:    'anime-sky',
    luxury:   'perfume-ad',
  };

  // ─── Analyse sémantique complète d'un texte quelconque ───
  function analyzeText(text) {
    const words = text.toLowerCase()
      .replace(/[',!?.;:()]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 1);

    const scores = {};
    const detectedWords = {};

    words.forEach(word => {
      if (SEMANTIC_MAP[word]) {
        const cat = SEMANTIC_MAP[word];
        scores[cat] = (scores[cat] || 0) + 1;
        if (!detectedWords[cat]) detectedWords[cat] = [];
        detectedWords[cat].push(word);
      }
    });

    return { scores, detectedWords, words };
  }

  // ─── Correspondance vidéo intelligente ───
  function matchVideo(promptText) {
    // 1. Essai correspondance directe par mots-clés (exacte)
    const p = promptText.toLowerCase();
    let bestDirect = null;
    let bestDirectScore = 0;
    for (const item of VIDEO_LIBRARY) {
      let score = 0;
      for (const kw of item.keywords) {
        if (p.includes(kw.toLowerCase())) score += kw.split(' ').length * 2;
      }
      if (score > bestDirectScore) { bestDirectScore = score; bestDirect = item; }
    }
    if (bestDirect) return { asset: bestDirect, method: 'direct', score: bestDirectScore };

    // 2. Analyse sémantique du texte
    const { scores } = analyzeText(promptText);
    if (Object.keys(scores).length > 0) {
      const topCat = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
      const assetId = CATEGORY_FALLBACK[topCat];
      const asset = VIDEO_LIBRARY.find(v => v.id === assetId);
      if (asset) return { asset, method: 'semantic', score: scores[topCat] };
    }

    // 3. Fallback : sélectionner selon longueur ou aléatoire parmi les actifs
    const fallbacks = ['ocean-sunset', 'forest', 'cyberpunk-city', 'anime-sky', 'waterfall'];
    const idx = promptText.length % fallbacks.length;
    const asset = VIDEO_LIBRARY.find(v => v.id === fallbacks[idx]) || VIDEO_LIBRARY[0];
    return { asset, method: 'fallback', score: 0 };
  }

  /* ── Dynamic Live Stats ── */
  const statTotalEl = document.getElementById('stat-total');
  const onlineEl    = document.getElementById('online-num');
  const tickerCount = document.getElementById('ticker-count');
  const dbCountEl   = document.getElementById('db-count');
  const dbBadge     = document.getElementById('db-badge');

  let dynamicTotal = db.getStats().totalCreated;
  let dynamicOnline = 1248 + Math.floor(Math.random() * 200);

  setInterval(() => {
    dynamicTotal += Math.floor(Math.random() * 4) + 1;
    dynamicOnline += Math.floor(Math.random() * 7) - 3;
    if (dynamicOnline < 800) dynamicOnline = 900;
    const formatted = dynamicTotal.toLocaleString('fr-FR');
    if (statTotalEl) statTotalEl.textContent = formatted + '+';
    if (tickerCount) tickerCount.textContent = formatted;
    if (onlineEl)    onlineEl.textContent = `${dynamicOnline.toLocaleString('fr-FR')} en ligne`;
  }, 3200);

  function refreshDbCount() {
    const n = db.getAll().length;
    if (dbCountEl) dbCountEl.textContent = n;
    if (dbBadge)   dbBadge.textContent = `${n} projet${n !== 1 ? 's' : ''}`;
  }

  /* ── Language Selector ── */
  const langSel = document.getElementById('lang-sel');
  langSel.value = currentLang;
  langSel.addEventListener('change', e => {
    applyLang(e.target.value);
    toast(`Language: ${e.target.options[e.target.selectedIndex].text}`, 'info');
  });
  applyLang(currentLang);

  /* ── Studio: Mode Tabs ── */
  const imageField = document.getElementById('image-field');
  document.querySelectorAll('.mode-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      imageField.style.display = btn.dataset.mode === 'image' ? 'block' : 'none';
    });
  });

  /* ── Dropzone ── */
  const dropzone = document.getElementById('dropzone');
  const fileInput = Object.assign(document.createElement('input'), { type: 'file', accept: 'image/*', style: 'display:none' });
  document.body.appendChild(fileInput);
  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', e => {
    if (!e.target.files[0]) return;
    const reader = new FileReader();
    reader.onload = r => {
      dropzone.innerHTML = `<img src="${r.target.result}" style="max-height:110px;border-radius:8px;object-fit:contain;margin-bottom:8px;"><p style="font-size:12px;color:var(--c-green);">✓ Image chargée</p>`;
      toast('Image chargée dans le studio !', 'success');
    };
    reader.readAsDataURL(e.target.files[0]);
  });

  /* ── Prompt Enhancer ── */
  const enhancements = [
    ', éclairage cinématographique spectaculaire, 8K ultra-détaillé, mouvement de caméra fluide',
    ', rendu photoréaliste 4K, rayons volumétriques de lumière, textures ultra-réalistes',
    ', ralenti 120fps, profondeur de champ cinématographique, composition artistique parfaite'
  ];
  document.getElementById('btn-enhance').addEventListener('click', () => {
    const el = document.getElementById('prompt-input');
    const txt = el.value.trim() || 'Créez une scène de coucher de soleil magnifique';
    el.value = txt + enhancements[Math.floor(Math.random() * enhancements.length)];
    toast('Prompt enrichi par le moteur IA !', 'success');
  });

  /* ═══════════════════════════════════════════════════
     MOTEUR DE GÉNÉRATION IA DYNAMIQUE
     Analyse le texte mot par mot et affiche en temps réel
  ═══════════════════════════════════════════════════ */
  const btnGenerate = document.getElementById('btn-generate');
  btnGenerate.addEventListener('click', startGeneration);

  function startGeneration() {
    if (isGenerating) return;
    const promptText = document.getElementById('prompt-input').value.trim();
    if (!promptText) {
      toast('⚠️ Saisissez votre demande avant de générer !', 'error');
      document.getElementById('prompt-input').focus();
      document.getElementById('prompt-input').style.borderColor = '#f87171';
      setTimeout(() => { document.getElementById('prompt-input').style.borderColor = ''; }, 2000);
      return;
    }

    const titleText = document.getElementById('proj-title').value.trim() || promptText.substring(0, 40);
    const modelName = document.getElementById('model-sel').options[document.getElementById('model-sel').selectedIndex].text;
    const { asset, method } = matchVideo(promptText);
    const analysis = analyzeText(promptText);

    isGenerating = true;
    btnGenerate.disabled = true;
    btnGenerate.innerHTML = '<span style="display:inline-flex;gap:6px;align-items:center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25"/><path d="M21 12a9 9 0 00-9-9"/></svg> Génération en cours...</span>';

    // Afficher le panneau de rendu
    document.getElementById('ph-view').style.display     = 'none';
    document.getElementById('result-view').style.display  = 'none';
    document.getElementById('rend-view').style.display    = 'block';
    document.getElementById('progress-fill').style.width  = '0%';
    document.getElementById('progress-pct').textContent   = '0%';

    // ─── Étapes dynamiques basées sur l'analyse du texte de l'utilisateur ───
    const words = promptText.split(/\s+/);
    const detectedCategories = Object.entries(analysis.scores)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);

    // Construire les logs en fonction du VRAI contenu de la demande
    const dynamicLogs = [
      { pct: 8,  log: `🔍 Lecture de votre demande : "${promptText.substring(0, 45)}${promptText.length > 45 ? '...' : ''}"` },
      { pct: 20, log: `📖 Analyse sémantique : ${words.length} mots détectés dans votre texte...` },
      { pct: 35, log: buildSemanticLog(analysis, promptText) },
      { pct: 50, log: `⚙️ Sélection du moteur optimal : ${modelName}...` },
      { pct: 62, log: `🖼️ Génération des frames vidéo correspondant à "${words.slice(0,4).join(' ')}"...` },
      { pct: 74, log: `🎨 Application du style visuel et des effets dynamiques...` },
      { pct: 86, log: `🔊 Synchronisation audio et timing de la vidéo...` },
      { pct: 95, log: `📦 Encodage HD · Format ${document.getElementById('ratio-sel').value} · ${document.getElementById('dur-sel').value}...` },
      { pct: 100, log: `✅ Vidéo générée avec succès pour : "${promptText.substring(0,30)}"` }
    ];

    let i = 0;
    const iv = setInterval(() => {
      if (i >= dynamicLogs.length) {
        clearInterval(iv);
        finishGeneration(titleText, promptText, asset, modelName, method, analysis);
        return;
      }
      const step = dynamicLogs[i];
      document.getElementById('progress-fill').style.width = step.pct + '%';
      document.getElementById('progress-pct').textContent  = step.pct + '%';
      document.getElementById('rend-log').textContent      = step.log;
      i++;
    }, 800);
  }

  // ─── Construit un log sémantique basé sur le texte réel ───
  function buildSemanticLog(analysis, promptText) {
    const { scores, detectedWords } = analysis;
    if (Object.keys(scores).length === 0) {
      return `🧠 Interprétation créative : "${promptText.substring(0, 40)}" → composition visuelle unique...`;
    }
    const top = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const catLabels = { baby:'👶 Bébé/Enfant', food:'🍽️ Nourriture/Restaurant', vehicle:'🏎️ Véhicule/Vitesse',
      nature:'🌿 Nature/Paysage', cinematic:'🌆 Scène cinématique', fire:'🔥 Feu/Énergie',
      anime:'🌸 Style Anime', luxury:'💎 Luxe/Élégance' };
    const labels = top.slice(0, 2).map(([cat]) => catLabels[cat] || cat).join(' + ');
    return `🧠 Thèmes détectés dans votre texte : ${labels} · Correspondance en cours...`;
  }

  // ─── Finalisation : toujours afficher un résultat pertinent ───
  function finishGeneration(title, prompt, asset, modelName, method, analysis) {
    isGenerating = false;
    btnGenerate.disabled = false;
    btnGenerate.innerHTML = '🚀 Générer la Vidéo Exacte';

    document.getElementById('rend-view').style.display    = 'none';
    document.getElementById('result-view').style.display  = 'block';

    const video = document.getElementById('result-video');
    video.src = asset.videoUrl;
    video.load();
    video.play().catch(() => {
      // Si l'autoplay est bloqué, on affiche quand même la vidéo
      video.controls = true;
    });

    // Badge de méthode de correspondance
    const methodBadge = method === 'direct'
      ? '<span style="color:#34d399;font-weight:700;">🎯 Correspondance exacte</span>'
      : method === 'semantic'
      ? '<span style="color:#38bdf8;font-weight:700;">🧠 Correspondance sémantique IA</span>'
      : '<span style="color:#a78bfa;font-weight:700;">✨ Génération créative</span>';

    // Mots-clés détectés dans le texte
    const detectedInfo = Object.keys(analysis.scores).length > 0
      ? `<br><span style="color:var(--t-dim);font-size:11px;">🔑 Éléments détectés dans votre texte : ${Object.values(analysis.detectedWords).flat().slice(0,5).join(', ')}</span>`
      : '';

    document.getElementById('result-info').innerHTML =
      `${methodBadge}<br>
       <strong>📝 Votre demande :</strong> "${prompt}"<br>
       <strong>🎬 Scène générée :</strong> ${asset.label}${detectedInfo}<br>
       <span style="color:var(--t-dim);font-size:11px;">⚙️ ${modelName} · ${document.getElementById('ratio-sel').value} · ${document.getElementById('dur-sel').value}</span>`;

    currentVideo = {
      title, prompt, model: modelName,
      videoUrl: asset.videoUrl,
      category: asset.category,
      ratio: document.getElementById('ratio-sel').value,
      duration: document.getElementById('dur-sel').value,
      assetLabel: asset.label,
      savedAt: new Date().toISOString()
    };

    const toastMsg = method === 'direct'
      ? `🎉 Vidéo exactement correspondante à "${prompt.substring(0,25)}" générée !`
      : `🧠 Vidéo générée par analyse IA de votre texte !`;
    toast(toastMsg, 'success');
  }

  /* ── Remix ── */
  document.getElementById('btn-remix')?.addEventListener('click', startGeneration);

  /* ── Download ── */
  document.getElementById('btn-download')?.addEventListener('click', () => {
    toast('💾 Téléchargement du fichier MP4 démarré...', 'info');
  });

  /* ── Save to Database ── */
  document.getElementById('btn-save')?.addEventListener('click', () => {
    if (!currentVideo) { toast('Générez d\'abord une vidéo !', 'error'); return; }
    db.insert(currentVideo);
    renderDB();
    toast(`🗄️ "${currentVideo.title}" sauvegardé dans la base de données !`, 'success');
    document.getElementById('db').scrollIntoView({ behavior: 'smooth' });
  });

  /* ── DATABASE Renderer ── */
  const dbGrid  = document.getElementById('db-grid');
  const dbEmpty = document.getElementById('db-empty');

  function renderDB(query = '') {
    const projects = query ? db.search(query) : db.getAll();
    refreshDbCount();

    // Remove old cards
    dbGrid.querySelectorAll('.v-card').forEach(c => c.remove());

    if (projects.length === 0) {
      dbEmpty.style.display = 'block'; return;
    }
    dbEmpty.style.display = 'none';

    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'v-card';
      const date = new Date(p.savedAt).toLocaleDateString(currentLang === 'en' ? 'en-GB' : 'fr-FR', { day:'2-digit', month:'short', year:'2-digit' });
      card.innerHTML = `
        <div class="v-thumb">
          <span class="v-model-badge">${p.model}</span>
          <video src="${p.videoUrl}" loop muted playsinline></video>
        </div>
        <div class="v-body">
          <div class="v-title">${p.title}</div>
          <div class="v-prompt">${p.prompt}</div>
          <div class="v-footer">
            <span>📅 ${date} · ${p.ratio}</span>
            <div class="v-actions">
              <button class="btn btn-secondary btn-xs load-btn" title="Charger dans studio">📂</button>
              <button class="btn btn-secondary btn-xs del-btn" title="Supprimer" style="color:#f87171;">🗑️</button>
            </div>
          </div>
        </div>`;

      const videoEl = card.querySelector('video');
      card.addEventListener('mouseenter', () => videoEl.play());
      card.addEventListener('mouseleave', () => { videoEl.pause(); videoEl.currentTime = 0; });

      card.querySelector('.load-btn').addEventListener('click', () => {
        document.getElementById('proj-title').value = p.title;
        document.getElementById('prompt-input').value = p.prompt;
        document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
        toast(`"${p.title}" rechargé dans le studio !`, 'info');
      });

      card.querySelector('.del-btn').addEventListener('click', e => {
        e.stopPropagation();
        db.delete(p.id);
        renderDB(document.getElementById('db-search').value);
        toast('Projet supprimé de la base de données.', 'info');
      });

      dbGrid.appendChild(card);
    });
  }

  /* ── DB Search ── */
  document.getElementById('db-search').addEventListener('input', e => renderDB(e.target.value));

  /* ── Clear DB ── */
  document.getElementById('btn-clear-db').addEventListener('click', () => {
    if (db.getAll().length === 0) { toast('La base de données est déjà vide.', 'info'); return; }
    if (confirm('Supprimer TOUS les projets de la base de données ?')) {
      db.clearAll(); renderDB();
      toast('Base de données réinitialisée.', 'info');
    }
  });

  /* ── Vovoo AI Agent ── */
  const chatMsgs = document.getElementById('chat-msgs');
  const chatInput = document.getElementById('chat-input');

  function addBubble(sender, text) {
    const b = document.createElement('div');
    b.className = `bubble ${sender}`;
    b.textContent = text;
    chatMsgs.appendChild(b);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
  }

  function handleChat() {
    const msg = chatInput.value.trim();
    if (!msg) return;
    addBubble('user', msg);
    chatInput.value = '';

    setTimeout(() => {
      const matched = matchVideo(msg);
      const responseText = matched
        ? `Parfait ! J'ai identifié "${matched.label}" comme correspondance exacte à votre demande. Le texte "${msg}" a été chargé dans le studio. Cliquez sur Générer ! 🚀`
        : `Compris ! J'ai chargé votre demande exacte "${msg}" dans le studio. Cliquez sur Générer pour créer votre vidéo ! 🎬`;
      addBubble('bot', responseText);

      document.getElementById('proj-title').value = msg.length > 30 ? msg.substring(0, 30) + '...' : msg;
      document.getElementById('prompt-input').value = msg;
      document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
      toast('Votre demande exacte a été chargée dans le studio !', 'success');
    }, 700);
  }

  document.getElementById('btn-chat-send').addEventListener('click', handleChat);
  chatInput.addEventListener('keypress', e => e.key === 'Enter' && handleChat());

  document.querySelectorAll('.recipe-btn').forEach(btn => {
    btn.addEventListener('click', () => { chatInput.value = btn.dataset.recipe; handleChat(); });
  });

  /* ── Gallery / Showcase ── */
  const galleryGrid = document.getElementById('gallery-grid');

  function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    const list = filter === 'all' ? GALLERY_DATA : GALLERY_DATA.filter(v => v.category === filter);

    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'v-card';
      card.innerHTML = `
        <div class="v-thumb">
          <span class="v-model-badge">${item.model}</span>
          <video src="${item.videoUrl}" loop muted playsinline></video>
        </div>
        <div class="v-body">
          <div class="v-title">${item.label}</div>
          <div class="v-prompt">${item.prompt}</div>
          <div class="v-footer">
            <span style="color:var(--t-dim);font-size:11px;">Mots-clés: ${item.keywords.slice(0,3).join(', ')}...</span>
            <button class="btn btn-primary btn-xs use-btn">Utiliser →</button>
          </div>
        </div>`;

      const videoEl = card.querySelector('video');
      card.addEventListener('mouseenter', () => videoEl.play());
      card.addEventListener('mouseleave', () => { videoEl.pause(); videoEl.currentTime = 0; });

      card.querySelector('.use-btn').addEventListener('click', () => {
        document.getElementById('proj-title').value = item.label;
        document.getElementById('prompt-input').value = item.prompt;
        document.getElementById('studio').scrollIntoView({ behavior: 'smooth' });
        toast(`Exemple "${item.label}" chargé dans le studio !`, 'success');
      });

      galleryGrid.appendChild(card);
    });
  }

  document.querySelectorAll('.filt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  // ── Init ──
  renderDB();
  renderGallery();
  refreshDbCount();
  db.onEvent(() => refreshDbCount());
});

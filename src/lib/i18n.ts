export type UiLanguage = "en" | "ha" | "ar" | "es" | "fr" | "zh";
export const UI_LANGUAGES = [{"value":"en","label":"English","nativeLabel":"English"},{"value":"ha","label":"Hausa","nativeLabel":"Hausa"},{"value":"ar","label":"Arabic","nativeLabel":"العربية"},{"value":"es","label":"Spanish","nativeLabel":"Español"},{"value":"fr","label":"French","nativeLabel":"Français"},{"value":"zh","label":"Chinese","nativeLabel":"简体中文"}] as Array<{value:UiLanguage;label:string;nativeLabel:string}>;
const dictionaries: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"Home":"Gida","My courses":"Darussan na","Create":"Ƙirƙira","My library":"Ma'ajiyata","Offline drafts":"Ayyukan da aka ajiye a na'ura","Settings":"Saituna","Academic desk":"Shafin aiki na ilimi","Create academic work":"Ƙirƙiri aikin ilimi","Plans and AI usage":"Tsare-tsare da amfani da AI","Sign in":"Shiga","Create account":"Ƙirƙiri asusu","Full name":"Cikakken suna","Email address":"Adireshin imel","Password":"Kalmar sirri","Continue":"Ci gaba","Previous":"Na baya","Save":"Ajiye","Cancel":"Soke","Delete":"Share","Edit":"Gyara","Download":"Sauke","Back to library":"Komawa ma'ajiya","Back to courses":"Komawa darussa","Application language":"Harshen manhaja","Appearance and accessibility":"Bayyanar manhaja da sauƙin amfani","Colour theme":"Jigon launi","Accent colour":"Launin haskakawa","Light":"Haske","Dark":"Duhu","System":"Tsarin na'ura","Academic profile":"Bayanan malami","Account and privacy":"Asusu da sirri","Help and support":"Taimako da tallafi","Your academic work, in one place.":"Dukkan ayyukan iliminka a wuri guda.","What are you working on?":"Wane aiki kake yi?","Saved draft":"Aikin da aka ajiye","Continue your research":"Ci gaba da bincikenka","Create lesson plan":"Ƙirƙiri tsarin darasi","Sign out":"Fita","Privacy":"Sirri","Terms of use":"Sharuɗɗan amfani","AI generation language":"Harshen ƙirƙirar AI","Let's get to know you.":"Mu san ka sosai.","All settings":"Dukkan saituna","Pick up where you left off or start something new.":"Ci gaba daga inda ka tsaya ko fara sabon aiki.","Active courses":"Darussa masu aiki","Saved documents":"Takardun da aka ajiye","Create with AI":"Ƙirƙira da AI","Everything you've saved":"Dukkan abubuwan da ka ajiye","Your academic work":"Ayyukan iliminka","I want to create":"Ina son ƙirƙira","Course":"Darasi","Student level":"Matakin ɗalibi","Topic":"Maudu'i","Generate academic work":"Ƙirƙiri aikin ilimi","Research summary":"Taƙaitaccen bincike","Lesson plan":"Tsarin darasi","Lecture notes":"Bayanan lacca","Exam questions":"Tambayoyin jarabawa","Marking guide":"Jagorar tantancewa","Course outline":"Tsarin darasi","Search your library":"Nemo a ma'ajiyarka","Create lecture notes":"Ƙirƙiri bayanan lacca","Create exam questions":"Ƙirƙiri tambayoyin jarabawa","Create assessment":"Ƙirƙiri tantancewa","Create marking guide":"Ƙirƙiri jagorar tantancewa","Account active":"Asusu yana aiki","Offline access":"Amfani ba tare da intanet ba","Save changes":"Ajiye canje-canje","Document deleted from your library.":"An share takarda daga ma'ajiyarka."},"ar":{"Home":"الرئيسية","My courses":"مقرراتي","Create":"إنشاء","My library":"مكتبتي","Offline drafts":"المسودات دون اتصال","Settings":"الإعدادات","Academic desk":"مساحة العمل الأكاديمية","Create academic work":"إنشاء عمل أكاديمي","Plans and AI usage":"الخطط واستخدام الذكاء الاصطناعي","Sign in":"تسجيل الدخول","Create account":"إنشاء حساب","Full name":"الاسم الكامل","Email address":"البريد الإلكتروني","Password":"كلمة المرور","Continue":"متابعة","Previous":"السابق","Save":"حفظ","Cancel":"إلغاء","Delete":"حذف","Edit":"تعديل","Download":"تنزيل","Back to library":"العودة إلى المكتبة","Back to courses":"العودة إلى المقررات","Application language":"لغة التطبيق","Appearance and accessibility":"المظهر وإمكانية الوصول","Colour theme":"السمة اللونية","Accent colour":"اللون المميز","Light":"فاتح","Dark":"داكن","System":"النظام","Academic profile":"الملف الأكاديمي","Account and privacy":"الحساب والخصوصية","Help and support":"المساعدة والدعم","Your academic work, in one place.":"عملك الأكاديمي، في مكان واحد.","What are you working on?":"ما العمل الذي تريد إنجازه؟","Saved draft":"مسودة محفوظة","Continue your research":"تابع بحثك","Create lesson plan":"إنشاء خطة درس","Sign out":"تسجيل الخروج","Privacy":"الخصوصية","Terms of use":"شروط الاستخدام","AI generation language":"لغة إنشاء محتوى الذكاء الاصطناعي","Let's get to know you.":"دعنا نتعرف عليك.","All settings":"كل الإعدادات","Pick up where you left off or start something new.":"تابع من حيث توقفت أو ابدأ شيئاً جديداً.","Active courses":"المقررات النشطة","Saved documents":"المستندات المحفوظة","Create with AI":"إنشاء باستخدام الذكاء الاصطناعي","Everything you've saved":"كل ما قمت بحفظه","Your academic work":"عملك الأكاديمي","I want to create":"أريد إنشاء","Course":"المقرر","Student level":"المستوى الدراسي","Topic":"الموضوع","Generate academic work":"إنشاء عمل أكاديمي","Research summary":"ملخص البحث","Lesson plan":"خطة الدرس","Lecture notes":"ملاحظات المحاضرة","Exam questions":"أسئلة الامتحان","Marking guide":"دليل التصحيح","Course outline":"مخطط المقرر","Search your library":"ابحث في مكتبتي","Create lecture notes":"إنشاء ملاحظات المحاضرة","Create exam questions":"إنشاء أسئلة الامتحان","Create assessment":"إنشاء تقييم","Create marking guide":"إنشاء دليل التصحيح","Account active":"الحساب نشط","Offline access":"الوصول دون اتصال","Save changes":"حفظ التغييرات","Document deleted from your library.":"تم حذف المستند من مكتبتك."},"es":{"Home":"Inicio","My courses":"Mis cursos","Create":"Crear","My library":"Mi biblioteca","Offline drafts":"Borradores sin conexión","Settings":"Configuración","Academic desk":"Espacio académico","Create academic work":"Crear trabajo académico","Plans and AI usage":"Planes y uso de IA","Sign in":"Iniciar sesión","Create account":"Crear cuenta","Full name":"Nombre completo","Email address":"Correo electrónico","Password":"Contraseña","Continue":"Continuar","Previous":"Anterior","Save":"Guardar","Cancel":"Cancelar","Delete":"Eliminar","Edit":"Editar","Download":"Descargar","Back to library":"Volver a la biblioteca","Back to courses":"Volver a los cursos","Application language":"Idioma de la aplicación","Appearance and accessibility":"Apariencia y accesibilidad","Colour theme":"Tema de color","Accent colour":"Color de acento","Light":"Claro","Dark":"Oscuro","System":"Sistema","Academic profile":"Perfil académico","Account and privacy":"Cuenta y privacidad","Help and support":"Ayuda y soporte","Your academic work, in one place.":"Todo tu trabajo académico, en un solo lugar.","What are you working on?":"¿En qué estás trabajando?","Saved draft":"Borrador guardado","Continue your research":"Continúa tu investigación","Create lesson plan":"Crear plan de clase","Sign out":"Cerrar sesión","Privacy":"Privacidad","Terms of use":"Términos de uso","AI generation language":"Idioma de generación de IA","Let's get to know you.":"Vamos a conocerte.","All settings":"Todos los ajustes","Pick up where you left off or start something new.":"Continúa donde lo dejaste o empieza algo nuevo.","Active courses":"Cursos activos","Saved documents":"Documentos guardados","Create with AI":"Crear con IA","Everything you've saved":"Todo lo que has guardado","Your academic work":"Tu trabajo académico","I want to create":"Quiero crear","Course":"Curso","Student level":"Nivel del estudiante","Topic":"Tema","Generate academic work":"Generar trabajo académico","Research summary":"Resumen de investigación","Lesson plan":"Plan de clase","Lecture notes":"Apuntes de clase","Exam questions":"Preguntas de examen","Marking guide":"Guía de evaluación","Course outline":"Programa del curso","Search your library":"Buscar en mi biblioteca","Create lecture notes":"Crear apuntes de clase","Create exam questions":"Crear preguntas de examen","Create assessment":"Crear evaluación","Create marking guide":"Crear guía de evaluación","Account active":"Cuenta activa","Offline access":"Acceso sin conexión","Save changes":"Guardar cambios","Document deleted from your library.":"Documento eliminado de tu biblioteca."},"fr":{"Home":"Accueil","My courses":"Mes cours","Create":"Créer","My library":"Ma bibliothèque","Offline drafts":"Brouillons hors ligne","Settings":"Paramètres","Academic desk":"Espace académique","Create academic work":"Créer un travail académique","Plans and AI usage":"Offres et utilisation de l’IA","Sign in":"Se connecter","Create account":"Créer un compte","Full name":"Nom complet","Email address":"Adresse e-mail","Password":"Mot de passe","Continue":"Continuer","Previous":"Précédent","Save":"Enregistrer","Cancel":"Annuler","Delete":"Supprimer","Edit":"Modifier","Download":"Télécharger","Back to library":"Retour à la bibliothèque","Back to courses":"Retour aux cours","Application language":"Langue de l’application","Appearance and accessibility":"Apparence et accessibilité","Colour theme":"Thème de couleur","Accent colour":"Couleur d’accentuation","Light":"Clair","Dark":"Sombre","System":"Système","Academic profile":"Profil académique","Account and privacy":"Compte et confidentialité","Help and support":"Aide et assistance","Your academic work, in one place.":"Tout votre travail académique au même endroit.","What are you working on?":"Sur quoi travaillez-vous ?","Saved draft":"Brouillon enregistré","Continue your research":"Poursuivre votre recherche","Create lesson plan":"Créer un plan de cours","Sign out":"Se déconnecter","Privacy":"Confidentialité","Terms of use":"Conditions d’utilisation","AI generation language":"Langue de génération de l’IA","Let's get to know you.":"Faisons connaissance.","All settings":"Tous les paramètres","Pick up where you left off or start something new.":"Reprenez là où vous en étiez ou commencez quelque chose de nouveau.","Active courses":"Cours actifs","Saved documents":"Documents enregistrés","Create with AI":"Créer avec l’IA","Everything you've saved":"Tout ce que vous avez enregistré","Your academic work":"Votre travail académique","I want to create":"Je souhaite créer","Course":"Cours","Student level":"Niveau des étudiants","Topic":"Sujet","Generate academic work":"Générer un travail académique","Research summary":"Résumé de recherche","Lesson plan":"Plan de cours","Lecture notes":"Notes de cours","Exam questions":"Questions d’examen","Marking guide":"Barème de correction","Course outline":"Plan du cours","Search your library":"Rechercher dans ma bibliothèque","Create lecture notes":"Créer des notes de cours","Create exam questions":"Créer des questions d’examen","Create assessment":"Créer une évaluation","Create marking guide":"Créer un barème de correction","Account active":"Compte actif","Offline access":"Accès hors ligne","Save changes":"Enregistrer les modifications","Document deleted from your library.":"Document supprimé de votre bibliothèque."},"zh":{"Home":"首页","My courses":"我的课程","Create":"创建","My library":"我的资料库","Offline drafts":"离线草稿","Settings":"设置","Academic desk":"学术工作台","Create academic work":"创建学术内容","Plans and AI usage":"套餐与 AI 使用情况","Sign in":"登录","Create account":"创建账户","Full name":"姓名","Email address":"电子邮件地址","Password":"密码","Continue":"继续","Previous":"上一步","Save":"保存","Cancel":"取消","Delete":"删除","Edit":"编辑","Download":"下载","Back to library":"返回资料库","Back to courses":"返回课程","Application language":"应用语言","Appearance and accessibility":"外观与辅助功能","Colour theme":"颜色主题","Accent colour":"强调色","Light":"浅色","Dark":"深色","System":"跟随系统","Academic profile":"学术资料","Account and privacy":"账户与隐私","Help and support":"帮助与支持","Your academic work, in one place.":"将您的学术工作集中在一处。","What are you working on?":"您正在处理什么？","Saved draft":"已保存的草稿","Continue your research":"继续研究","Create lesson plan":"创建课程计划","Sign out":"退出登录","Privacy":"隐私","Terms of use":"使用条款","AI generation language":"AI 内容生成语言","Let's get to know you.":"让我们先了解您。","All settings":"全部设置","Pick up where you left off or start something new.":"继续之前的工作，或开始新的内容。","Active courses":"正在进行的课程","Saved documents":"已保存的文档","Create with AI":"使用 AI 创建","Everything you've saved":"您保存的所有内容","Your academic work":"您的学术工作","I want to create":"我想创建","Course":"课程","Student level":"学生级别","Topic":"主题","Generate academic work":"生成学术内容","Research summary":"研究摘要","Lesson plan":"课程计划","Lecture notes":"讲义","Exam questions":"考试题目","Marking guide":"评分指南","Course outline":"课程大纲","Search your library":"搜索资料库","Create lecture notes":"创建讲义","Create exam questions":"创建考试题目","Create assessment":"创建评估","Create marking guide":"创建评分指南","Account active":"账户已启用","Offline access":"离线访问","Save changes":"保存更改","Document deleted from your library.":"已从资料库中删除文档。"}};


const additionalUiTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Choose a country":"Zaɓi ƙasa","Search countries":"Nemo ƙasashe","Language of generated content":"Harshen abin da AI zai ƙirƙira","Choose the language for this document. This does not change your application language.":"Zaɓi harshen wannan takarda. Wannan ba zai canza harshen manhajar ba.","How to use LECTURENEX":"Yadda ake amfani da LECTURENEX","A simple guide to your academic workspace.":"Jagora mai sauƙi ga wurin aikinka na ilimi.","Complete your academic profile.":"Cika bayanan martabar iliminka.","Create or open a course.":"Ƙirƙiri ko buɗe darasi.","Choose a task in Create.":"Zaɓi aiki a sashen Ƙirƙira.","Select your generation language.":"Zaɓi harshen ƙirƙirarka.","Review every AI draft.":"Duba kowane aikin AI.","Continue an academic workflow.":"Ci gaba da tsarin aikin ilimi.","Manage your library.":"Sarrafa ma'ajiyarka.","Work offline when needed.":"Yi aiki ba tare da intanet ba idan ya zama dole.","Courses keep research, lesson plans, lecture notes and assessments organised in one place.":"Darussa suna tsara bincike, tsare-tsaren darasi, bayanan lacca da jarabawa a wuri guda.","This is independent of the language used by the application interface.":"Wannan ya bambanta da harshen da manhajar ke amfani da shi.","Open saved documents to edit, download or delete them. Your documents remain private to your account.":"Buɗe takardun da aka ajiye don gyara, saukewa ko sharewa. Takardunka na sirri ne ga asusunka.","Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.":"Za ka iya karanta abubuwan da aka daidaita da zane-zanen da aka ajiye a wannan na'ura. Ƙirƙirar AI da canje-canjen gajimare suna buƙatar intanet."
},
ar: {
"Choose a country":"اختر الدولة","Search countries":"ابحث عن دولة","Language of generated content":"لغة المحتوى المُنشأ","Choose the language for this document. This does not change your application language.":"اختر لغة هذا المستند. لن يؤدي ذلك إلى تغيير لغة التطبيق.","How to use LECTURENEX":"كيفية استخدام LECTURENEX","A simple guide to your academic workspace.":"دليل مبسط لمساحة عملك الأكاديمية.","Complete your academic profile.":"أكمل ملفك الأكاديمي.","Create or open a course.":"أنشئ مقررًا أو افتحه.","Choose a task in Create.":"اختر مهمة من قسم الإنشاء.","Select your generation language.":"اختر لغة إنشاء المحتوى.","Review every AI draft.":"راجع كل مسودة أنشأها الذكاء الاصطناعي.","Continue an academic workflow.":"تابع سير العمل الأكاديمي.","Manage your library.":"أدر مكتبتك.","Work offline when needed.":"اعمل دون اتصال عند الحاجة.","Courses keep research, lesson plans, lecture notes and assessments organised in one place.":"تنظم المقررات الأبحاث وخطط الدروس وملاحظات المحاضرات والتقييمات في مكان واحد.","This is independent of the language used by the application interface.":"هذا الإعداد مستقل عن لغة واجهة التطبيق.","Open saved documents to edit, download or delete them. Your documents remain private to your account.":"افتح المستندات المحفوظة لتعديلها أو تنزيلها أو حذفها. تظل مستنداتك خاصة بحسابك.","Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.":"يمكن قراءة المواد التي تمت مزامنتها سابقًا والمسودات دون اتصال على هذا الجهاز. يتطلب إنشاء الذكاء الاصطناعي وتغييرات السحابة اتصالًا بالإنترنت."
},
es: {
"Choose a country":"Elige un país","Search countries":"Buscar países","Language of generated content":"Idioma del contenido generado","Choose the language for this document. This does not change your application language.":"Elige el idioma de este documento. Esto no cambia el idioma de la aplicación.","How to use LECTURENEX":"Cómo usar LECTURENEX","A simple guide to your academic workspace.":"Una guía sencilla de tu espacio de trabajo académico.","Complete your academic profile.":"Completa tu perfil académico.","Create or open a course.":"Crea o abre un curso.","Choose a task in Create.":"Elige una tarea en Crear.","Select your generation language.":"Selecciona el idioma de generación.","Review every AI draft.":"Revisa cada borrador de IA.","Continue an academic workflow.":"Continúa un flujo de trabajo académico.","Manage your library.":"Administra tu biblioteca.","Work offline when needed.":"Trabaja sin conexión cuando lo necesites.","Courses keep research, lesson plans, lecture notes and assessments organised in one place.":"Los cursos organizan investigaciones, planes de clase, apuntes y evaluaciones en un solo lugar.","This is independent of the language used by the application interface.":"Esto es independiente del idioma de la interfaz de la aplicación.","Open saved documents to edit, download or delete them. Your documents remain private to your account.":"Abre los documentos guardados para editarlos, descargarlos o eliminarlos. Tus documentos son privados de tu cuenta.","Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.":"Puedes leer en este dispositivo los materiales sincronizados y borradores sin conexión. La generación con IA y los cambios en la nube requieren internet."
},
fr: {
"Choose a country":"Choisir un pays","Search countries":"Rechercher un pays","Language of generated content":"Langue du contenu généré","Choose the language for this document. This does not change your application language.":"Choisissez la langue de ce document. Cela ne change pas la langue de l’application.","How to use LECTURENEX":"Comment utiliser LECTURENEX","A simple guide to your academic workspace.":"Un guide simple de votre espace de travail académique.","Complete your academic profile.":"Complétez votre profil académique.","Create or open a course.":"Créez ou ouvrez un cours.","Choose a task in Create.":"Choisissez une tâche dans Créer.","Select your generation language.":"Sélectionnez la langue de génération.","Review every AI draft.":"Relisez chaque brouillon généré par l’IA.","Continue an academic workflow.":"Poursuivez un flux de travail académique.","Manage your library.":"Gérez votre bibliothèque.","Work offline when needed.":"Travaillez hors ligne si nécessaire.","Courses keep research, lesson plans, lecture notes and assessments organised in one place.":"Les cours regroupent recherches, plans de cours, notes et évaluations au même endroit.","This is independent of the language used by the application interface.":"Ce choix est indépendant de la langue de l’interface de l’application.","Open saved documents to edit, download or delete them. Your documents remain private to your account.":"Ouvrez les documents enregistrés pour les modifier, les télécharger ou les supprimer. Ils restent privés à votre compte.","Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.":"Les contenus synchronisés et les brouillons hors ligne restent consultables sur cet appareil. La génération IA et les modifications cloud nécessitent Internet."
},
zh: {
"Choose a country":"选择国家","Search countries":"搜索国家","Language of generated content":"生成内容的语言","Choose the language for this document. This does not change your application language.":"选择此文档的语言。此设置不会更改应用界面语言。","How to use LECTURENEX":"如何使用 LECTURENEX","A simple guide to your academic workspace.":"学术工作空间使用指南。","Complete your academic profile.":"完善您的学术资料。","Create or open a course.":"创建或打开课程。","Choose a task in Create.":"在“创建”中选择任务。","Select your generation language.":"选择生成内容的语言。","Review every AI draft.":"检查每一份 AI 草稿。","Continue an academic workflow.":"继续学术工作流程。","Manage your library.":"管理您的资料库。","Work offline when needed.":"需要时可离线工作。","Courses keep research, lesson plans, lecture notes and assessments organised in one place.":"课程可将研究、教案、讲义和评估集中整理在一起。","This is independent of the language used by the application interface.":"此设置独立于应用界面语言。","Open saved documents to edit, download or delete them. Your documents remain private to your account.":"打开已保存的文档以编辑、下载或删除。文档仅对您的账户可见。","Previously synced materials and offline drafts can be read on this device. AI generation and cloud changes require an internet connection.":"您可以在此设备上阅读已同步的资料和离线草稿。AI 生成和云端更改需要互联网连接。"
}
};
for (const language of Object.keys(additionalUiTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], additionalUiTranslations[language]);


const pageUiTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Make more room for teaching.":"Samar da ƙarin lokaci don koyarwa.",
"Prepare, organise and revisit your academic work in one place.":"Shirya, tsara da komawa ga ayyukan iliminka a wuri guda.",
"Courses you're teaching":"Darussan da kake koyarwa","Your growing academic library":"Ma'ajiyar ayyukan iliminka","Your workspace context":"Yanayin wurin aikinka","Your academic workflows":"Tsarin ayyukan iliminka","Recently saved":"Abubuwan da aka ajiye kwanan nan","Your courses":"Darussanka","Edit course details":"Gyara bayanan darasi","Course outline and learning outcomes":"Tsarin darasi da sakamakon koyo","Reuse saved course work":"Sake amfani da aikin darasin da aka ajiye","Choose a course (or continue without one)":"Zaɓi darasi (ko ci gaba ba tare da shi ba)","Topic or subject":"Maudu'i ko fanni","Level of detail":"Matakin cikakken bayani","Who is it for?":"Ga wa aka tanada?","Number of questions":"Yawan tambayoyi","Total marks":"Jimillar maki","Difficulty":"Matakin wahala","Course learning outcomes":"Sakamakon koyon darasi","Cognitive focus":"Mayar da hankali kan tunani","Question formats":"Nau'ikan tambayoyi","Lesson duration":"Tsawon lokacin darasi","Research text to analyse":"Rubutun bincike don nazari","Anything else to consider":"Akwai wani abu da ya kamata a lura da shi?","Your offline space":"Wurin aikinka ba tare da intanet ba","Write and keep private notes even when your internet connection is unavailable.":"Rubuta kuma ajiye bayanan sirri ko da babu haɗin intanet.","Capture an idea":"Ajiye ra'ayi","Note title":"Taken rubutu","Saved offline drafts":"Daftarin da aka ajiye ba tare da intanet ba","Choose one area to update. Each section opens on its own focused page.":"Zaɓi ɓangaren da kake son sabuntawa. Kowane sashe yana buɗewa a shafinsa.","Credit balance, current plan and feature limits":"Adadin credits, tsarin yanzu da iyakokin fasali","Theme, ten accent colours and readable text sizes":"Jigo, launuka goma da girman rubutu mai sauƙin karantawa","Help, support and feedback":"Taimako, tallafi da ra'ayi","Feedback type":"Nau'in ra'ayi","Report a problem":"Ba da rahoton matsala","Share your experience":"Raba kwarewarka","How useful is LECTURENEX?":"Yaya amfanin LECTURENEX?","Your feedback":"Ra'ayinka","Allowance details":"Cikakkun bayanan iyaka","Current plan":"Tsarin yanzu","Refresh usage":"Sabunta bayanan amfani","What counts as one AI credit?":"Me ake ƙirga a matsayin credit ɗaya na AI?","When do my credits refresh?":"Yaushe ake sabunta credits dina?"
},
ar: {
"Make more room for teaching.":"امنح التدريس مساحة أكبر.","Prepare, organise and revisit your academic work in one place.":"حضّر أعمالك الأكاديمية ونظّمها وارجع إليها من مكان واحد.","Courses you're teaching":"المقررات التي تدرّسها","Your growing academic library":"مكتبتك الأكاديمية المتنامية","Your workspace context":"سياق مساحة عملك","Your academic workflows":"سير العمل الأكاديمي","Recently saved":"المحفوظات الأخيرة","Your courses":"مقرراتك","Edit course details":"تعديل تفاصيل المقرر","Course outline and learning outcomes":"مخطط المقرر ومخرجات التعلم","Reuse saved course work":"إعادة استخدام أعمال المقرر المحفوظة","Choose a course (or continue without one)":"اختر مقررًا (أو تابع دون مقرر)","Topic or subject":"الموضوع أو المادة","Level of detail":"مستوى التفصيل","Who is it for?":"لمن هذا المحتوى؟","Number of questions":"عدد الأسئلة","Total marks":"مجموع الدرجات","Difficulty":"مستوى الصعوبة","Course learning outcomes":"مخرجات تعلم المقرر","Cognitive focus":"التركيز المعرفي","Question formats":"أنواع الأسئلة","Lesson duration":"مدة الدرس","Research text to analyse":"نص البحث المطلوب تحليله","Anything else to consider":"هل هناك شيء آخر يجب مراعاته؟","Your offline space":"مساحتك دون اتصال","Write and keep private notes even when your internet connection is unavailable.":"اكتب ملاحظاتك الخاصة واحتفظ بها حتى عند انقطاع اتصال الإنترنت.","Capture an idea":"دوّن فكرة","Note title":"عنوان الملاحظة","Saved offline drafts":"المسودات المحفوظة دون اتصال","Choose one area to update. Each section opens on its own focused page.":"اختر مجالًا لتحديثه. يفتح كل قسم في صفحة مستقلة.","Credit balance, current plan and feature limits":"رصيد الاعتمادات والخطة الحالية وحدود الميزات","Theme, ten accent colours and readable text sizes":"السمة وعشرة ألوان مميزة وأحجام نص سهلة القراءة","Help, support and feedback":"المساعدة والدعم والملاحظات","Feedback type":"نوع الملاحظات","Report a problem":"الإبلاغ عن مشكلة","Share your experience":"شارك تجربتك","How useful is LECTURENEX?":"ما مدى فائدة LECTURENEX؟","Your feedback":"ملاحظاتك","Allowance details":"تفاصيل الرصيد","Current plan":"الخطة الحالية","Refresh usage":"تحديث الاستخدام","What counts as one AI credit?":"ما الذي يُحتسب كاعتماد واحد للذكاء الاصطناعي؟","When do my credits refresh?":"متى يتم تحديث اعتماداتي؟"
},
es: {
"Make more room for teaching.":"Haz más espacio para enseñar.","Prepare, organise and revisit your academic work in one place.":"Prepara, organiza y consulta tu trabajo académico desde un solo lugar.","Courses you're teaching":"Cursos que impartes","Your growing academic library":"Tu biblioteca académica en crecimiento","Your workspace context":"El contexto de tu espacio de trabajo","Your academic workflows":"Tus flujos de trabajo académico","Recently saved":"Guardado recientemente","Your courses":"Tus cursos","Edit course details":"Editar los detalles del curso","Course outline and learning outcomes":"Programa del curso y resultados de aprendizaje","Reuse saved course work":"Reutilizar material guardado del curso","Choose a course (or continue without one)":"Elige un curso (o continúa sin uno)","Topic or subject":"Tema o asignatura","Level of detail":"Nivel de detalle","Who is it for?":"¿Para quién es?","Number of questions":"Número de preguntas","Total marks":"Puntuación total","Difficulty":"Dificultad","Course learning outcomes":"Resultados de aprendizaje del curso","Cognitive focus":"Enfoque cognitivo","Question formats":"Formatos de preguntas","Lesson duration":"Duración de la clase","Research text to analyse":"Texto de investigación para analizar","Anything else to consider":"¿Algo más que debamos tener en cuenta?","Your offline space":"Tu espacio sin conexión","Write and keep private notes even when your internet connection is unavailable.":"Escribe y guarda notas privadas incluso cuando no tengas conexión a internet.","Capture an idea":"Anotar una idea","Note title":"Título de la nota","Saved offline drafts":"Borradores guardados sin conexión","Choose one area to update. Each section opens on its own focused page.":"Elige un área para actualizar. Cada sección se abre en una página específica.","Credit balance, current plan and feature limits":"Saldo de créditos, plan actual y límites de funciones","Theme, ten accent colours and readable text sizes":"Tema, diez colores de acento y tamaños de texto legibles","Help, support and feedback":"Ayuda, soporte y comentarios","Feedback type":"Tipo de comentario","Report a problem":"Informar de un problema","Share your experience":"Comparte tu experiencia","How useful is LECTURENEX?":"¿Qué tan útil es LECTURENEX?","Your feedback":"Tus comentarios","Allowance details":"Detalles del límite","Current plan":"Plan actual","Refresh usage":"Actualizar uso","What counts as one AI credit?":"¿Qué cuenta como un crédito de IA?","When do my credits refresh?":"¿Cuándo se actualizan mis créditos?"
},
fr: {
"Make more room for teaching.":"Faites plus de place à l’enseignement.","Prepare, organise and revisit your academic work in one place.":"Préparez, organisez et retrouvez vos travaux académiques au même endroit.","Courses you're teaching":"Cours que vous enseignez","Your growing academic library":"Votre bibliothèque académique en pleine évolution","Your workspace context":"Le contexte de votre espace de travail","Your academic workflows":"Vos parcours de travail académique","Recently saved":"Enregistrés récemment","Your courses":"Vos cours","Edit course details":"Modifier les détails du cours","Course outline and learning outcomes":"Plan du cours et acquis d’apprentissage","Reuse saved course work":"Réutiliser les travaux de cours enregistrés","Choose a course (or continue without one)":"Choisissez un cours (ou continuez sans cours)","Topic or subject":"Sujet ou matière","Level of detail":"Niveau de détail","Who is it for?":"À qui s’adresse ce contenu ?","Number of questions":"Nombre de questions","Total marks":"Total des points","Difficulty":"Difficulté","Course learning outcomes":"Acquis d’apprentissage du cours","Cognitive focus":"Objectif cognitif","Question formats":"Formats des questions","Lesson duration":"Durée du cours","Research text to analyse":"Texte de recherche à analyser","Anything else to consider":"Un autre élément à prendre en compte ?","Your offline space":"Votre espace hors ligne","Write and keep private notes even when your internet connection is unavailable.":"Rédigez et conservez des notes privées même sans connexion Internet.","Capture an idea":"Noter une idée","Note title":"Titre de la note","Saved offline drafts":"Brouillons enregistrés hors ligne","Choose one area to update. Each section opens on its own focused page.":"Choisissez un domaine à modifier. Chaque section s’ouvre sur une page dédiée.","Credit balance, current plan and feature limits":"Solde de crédits, offre actuelle et limites des fonctionnalités","Theme, ten accent colours and readable text sizes":"Thème, dix couleurs d’accentuation et tailles de texte lisibles","Help, support and feedback":"Aide, assistance et commentaires","Feedback type":"Type de commentaire","Report a problem":"Signaler un problème","Share your experience":"Partagez votre expérience","How useful is LECTURENEX ?":"Quelle est l’utilité de LECTURENEX ?","Your feedback":"Votre commentaire","Allowance details":"Détails du quota","Current plan":"Offre actuelle","Refresh usage":"Actualiser l’utilisation","What counts as one AI credit?":"Qu’est-ce qui compte comme un crédit IA ?","When do my credits refresh?":"Quand mes crédits sont-ils renouvelés ?"
},
zh: {
"Make more room for teaching.":"为教学留出更多空间。","Prepare, organise and revisit your academic work in one place.":"在一个地方准备、整理和查阅您的学术工作。","Courses you're teaching":"您正在教授的课程","Your growing academic library":"不断丰富的学术资料库","Your workspace context":"您的工作空间背景","Your academic workflows":"您的学术工作流程","Recently saved":"最近保存","Your courses":"您的课程","Edit course details":"编辑课程详情","Course outline and learning outcomes":"课程大纲与学习成果","Reuse saved course work":"重复使用已保存的课程资料","Choose a course (or continue without one)":"选择课程（也可以不选择课程继续）","Topic or subject":"主题或学科","Level of detail":"详细程度","Who is it for?":"适用对象","Number of questions":"题目数量","Total marks":"总分","Difficulty":"难度","Course learning outcomes":"课程学习成果","Cognitive focus":"认知重点","Question formats":"题型","Lesson duration":"课程时长","Research text to analyse":"待分析的研究文本","Anything else to consider":"还有其他需要考虑的内容吗？","Your offline space":"您的离线空间","Write and keep private notes even when your internet connection is unavailable.":"即使没有网络连接，也可以撰写并保存私人笔记。","Capture an idea":"记录一个想法","Note title":"笔记标题","Saved offline drafts":"已保存的离线草稿","Choose one area to update. Each section opens on its own focused page.":"选择要更新的区域。每个部分都会在独立页面中打开。","Credit balance, current plan and feature limits":"积分余额、当前方案和功能限制","Theme, ten accent colours and readable text sizes":"主题、十种强调色和易读的文字大小","Help, support and feedback":"帮助、支持与反馈","Feedback type":"反馈类型","Report a problem":"报告问题","Share your experience":"分享您的体验","How useful is LECTURENEX?":"LECTURENEX 对您有多大帮助？","Your feedback":"您的反馈","Allowance details":"使用额度详情","Current plan":"当前方案","Refresh usage":"刷新使用情况","What counts as one AI credit?":"什么算作一个 AI 积分？","When do my credits refresh?":"我的积分何时刷新？"
}
};
for (const language of Object.keys(pageUiTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], pageUiTranslations[language]);

const greetingAndPageTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Good morning":"Ina kwana","Good afternoon":"Barka da rana","Good evening":"Barka da yamma","Good night":"Sai da safe",
"Your academic work,":"Ayyukan iliminka,","in one place.":"a wuri guda.",
"What would you like to work on?":"Wane aiki kake son yi?","Understand research":"Fahimtar bincike","Plan a lesson":"Tsara darasi","Prepare lecture notes":"Shirya bayanan lacca","No saved items yet.":"Babu wani abu da aka ajiye tukuna.","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Kowane darasi yana da wurin aiki na musamman don bincike, tsarin darasi, bayanan lacca da tantancewa.","Choose a starting point, then edit the title and details before saving.":"Zaɓi wurin farawa, sannan ka gyara take da bayanai kafin ajiyewa.","Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.":"Zaɓi aiki, ƙara ɗan bayani, LECTURENEX zai shirya maka daftari na farko don dubawa.","SAVED TO MY LIBRARY":"AN AJIYE A MA'AJIYATA","Open document":"Buɗe takarda","Research brief ready":"An shirya taƙaitaccen bincike","Course materials used":"An yi amfani da kayan darasi","Document title":"Taken takarda","Your document":"Takardarka","AVAILABLE ON THIS DEVICE":"AKWAI A WANNAN NA'URA","Only stored in this browser":"Ana ajiye shi a wannan burauzar kawai","QUICK NOTES":"GUNTUN BAYANAI","Write your idea, teaching reminder or plan…":"Rubuta ra'ayinka, tunatarwar koyarwa ko tsari…","ON THIS DEVICE":"A WANNAN NA'URA","Resume task":"Ci gaba da aiki","Preferred name":"Sunan da ka fi so","Highest qualification":"Babbar takardar shaidarka","Choose qualification":"Zaɓi takardar shaida","Academic position / rank":"Matsayin aiki na ilimi","Choose position":"Zaɓi matsayi","Main discipline":"Babban fanni","Institution and department":"Cibiyar aiki da sashe","Institution":"Cibiyar aiki","Faculty / school":"Kwaleji / makaranta","Department":"Sashe","Teaching context":"Yanayin koyarwa","Student levels you teach":"Matakan ɗaliban da kake koyarwa","Academic work you want help with":"Ayyukan ilimi da kake son taimako a kansu","Country":"Ƙasa","Time zone":"Yankin lokaci","Save academic profile":"Ajiye bayanan malami"
},
ar: {
"Good morning":"صباح الخير","Good afternoon":"طاب يومك","Good evening":"مساء الخير","Good night":"تصبح على خير",
"Your academic work,":"عملك الأكاديمي،","in one place.":"في مكان واحد.",
"What would you like to work on?":"ما الذي ترغب في العمل عليه؟","Understand research":"فهم الأبحاث","Plan a lesson":"تخطيط درس","Prepare lecture notes":"إعداد ملاحظات المحاضرة","No saved items yet.":"لا توجد عناصر محفوظة بعد.","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"لكل مقرر مساحة عمل خاصة للأبحاث وخطط الدروس وملاحظات المحاضرات والتقييمات.","Choose a starting point, then edit the title and details before saving.":"اختر نقطة بداية، ثم عدّل العنوان والتفاصيل قبل الحفظ.","Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.":"اختر مهمة وأضف بعض السياق، وسيُعد LECTURENEX مسودة أولية لمراجعتها.","SAVED TO MY LIBRARY":"تم الحفظ في مكتبتي","Open document":"فتح المستند","Research brief ready":"ملخص البحث جاهز","Course materials used":"مواد المقرر المستخدمة","Document title":"عنوان المستند","Your document":"مستندك","AVAILABLE ON THIS DEVICE":"متاح على هذا الجهاز","Only stored in this browser":"محفوظ في هذا المتصفح فقط","QUICK NOTES":"ملاحظات سريعة","Write your idea, teaching reminder or plan…":"اكتب فكرتك أو تذكيرًا تدريسيًا أو خطة…","ON THIS DEVICE":"على هذا الجهاز","Resume task":"استئناف المهمة","Preferred name":"الاسم المفضل","Highest qualification":"أعلى مؤهل علمي","Choose qualification":"اختر المؤهل","Academic position / rank":"المنصب أو الرتبة الأكاديمية","Choose position":"اختر المنصب","Main discipline":"التخصص الرئيسي","Institution and department":"المؤسسة والقسم","Institution":"المؤسسة","Faculty / school":"الكلية / المدرسة","Department":"القسم","Teaching context":"سياق التدريس","Student levels you teach":"المستويات الدراسية التي تدرّسها","Academic work you want help with":"الأعمال الأكاديمية التي تريد المساعدة فيها","Country":"الدولة","Time zone":"المنطقة الزمنية","Save academic profile":"حفظ الملف الأكاديمي"
},
es: {
"Good morning":"Buenos días","Good afternoon":"Buenas tardes","Good evening":"Buenas tardes","Good night":"Buenas noches",
"Your academic work,":"Tu trabajo académico,","in one place.":"en un solo lugar.",
"What would you like to work on?":"¿En qué te gustaría trabajar?","Understand research":"Comprender investigaciones","Plan a lesson":"Planificar una clase","Prepare lecture notes":"Preparar apuntes de clase","No saved items yet.":"Todavía no hay elementos guardados.","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Cada curso tiene su propio espacio para investigaciones, planes de clase, apuntes y evaluaciones.","Choose a starting point, then edit the title and details before saving.":"Elige un punto de partida y edita el título y los detalles antes de guardar.","Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.":"Elige una tarea, añade algo de contexto y LECTURENEX preparará un primer borrador para que lo revises.","SAVED TO MY LIBRARY":"GUARDADO EN MI BIBLIOTECA","Open document":"Abrir documento","Research brief ready":"Resumen de investigación listo","Course materials used":"Materiales del curso utilizados","Document title":"Título del documento","Your document":"Tu documento","AVAILABLE ON THIS DEVICE":"DISPONIBLE EN ESTE DISPOSITIVO","Only stored in this browser":"Guardado solo en este navegador","QUICK NOTES":"NOTAS RÁPIDAS","Write your idea, teaching reminder or plan…":"Escribe tu idea, recordatorio docente o plan…","ON THIS DEVICE":"EN ESTE DISPOSITIVO","Resume task":"Reanudar tarea","Preferred name":"Nombre preferido","Highest qualification":"Máxima titulación","Choose qualification":"Elige una titulación","Academic position / rank":"Cargo o rango académico","Choose position":"Elige un cargo","Main discipline":"Disciplina principal","Institution and department":"Institución y departamento","Institution":"Institución","Faculty / school":"Facultad / escuela","Department":"Departamento","Teaching context":"Contexto docente","Student levels you teach":"Niveles de estudiantes a los que enseñas","Academic work you want help with":"Trabajo académico en el que quieres ayuda","Country":"País","Time zone":"Zona horaria","Save academic profile":"Guardar perfil académico"
},
fr: {
"Good morning":"Bonjour","Good afternoon":"Bon après-midi","Good evening":"Bonsoir","Good night":"Bonne nuit",
"Your academic work,":"Votre travail académique,","in one place.":"au même endroit.",
"What would you like to work on ?":"Sur quoi souhaitez-vous travailler ?","Understand research":"Comprendre la recherche","Plan a lesson":"Planifier un cours","Prepare lecture notes":"Préparer des notes de cours","No saved items yet.":"Aucun élément enregistré pour le moment.","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Chaque cours dispose de son propre espace pour les recherches, plans de cours, notes et évaluations.","Choose a starting point, then edit the title and details before saving.":"Choisissez un point de départ, puis modifiez le titre et les détails avant d’enregistrer.","Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.":"Choisissez une tâche, ajoutez du contexte et LECTURENEX préparera un premier brouillon à vérifier.","SAVED TO MY LIBRARY":"ENREGISTRÉ DANS MA BIBLIOTHÈQUE","Open document":"Ouvrir le document","Research brief ready":"Le résumé de recherche est prêt","Course materials used":"Documents du cours utilisés","Document title":"Titre du document","Your document":"Votre document","AVAILABLE ON THIS DEVICE":"DISPONIBLE SUR CET APPAREIL","Only stored in this browser":"Enregistré uniquement dans ce navigateur","QUICK NOTES":"NOTES RAPIDES","Write your idea, teaching reminder or plan…":"Notez votre idée, rappel pédagogique ou plan…","ON THIS DEVICE":"SUR CET APPAREIL","Resume task":"Reprendre la tâche","Preferred name":"Nom préféré","Highest qualification":"Diplôme le plus élevé","Choose qualification":"Choisir un diplôme","Academic position / rank":"Fonction ou grade universitaire","Choose position":"Choisir une fonction","Main discipline":"Discipline principale","Institution and department":"Établissement et département","Institution":"Établissement","Faculty / school":"Faculté / école","Department":"Département","Teaching context":"Contexte pédagogique","Student levels you teach":"Niveaux d’étudiants enseignés","Academic work you want help with":"Travaux universitaires pour lesquels vous souhaitez de l’aide","Country":"Pays","Time zone":"Fuseau horaire","Save academic profile":"Enregistrer le profil académique"
},
zh: {
"Good morning":"早上好","Good afternoon":"下午好","Good evening":"晚上好","Good night":"晚安",
"Your academic work,":"您的学术工作，","in one place.":"尽在一处。",
"What would you like to work on?":"您想处理什么工作？","Understand research":"理解研究内容","Plan a lesson":"规划课程","Prepare lecture notes":"准备讲义","No saved items yet.":"暂时没有已保存的内容。","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"每门课程都有独立的工作空间，用于整理研究、教案、讲义和评估。","Choose a starting point, then edit the title and details before saving.":"选择一个起点，然后编辑标题和详细信息再保存。","Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.":"选择任务并补充一些背景，LECTURENEX 将生成初稿供您审阅。","SAVED TO MY LIBRARY":"已保存到我的资料库","Open document":"打开文档","Research brief ready":"研究摘要已准备就绪","Course materials used":"已使用的课程资料","Document title":"文档标题","Your document":"您的文档","AVAILABLE ON THIS DEVICE":"此设备上可用","Only stored in this browser":"仅保存在此浏览器中","QUICK NOTES":"快速笔记","Write your idea, teaching reminder or plan…":"写下您的想法、教学提醒或计划…","ON THIS DEVICE":"在此设备上","Resume task":"继续任务","Preferred name":"首选姓名","Highest qualification":"最高学历","Choose qualification":"选择学历","Academic position / rank":"学术职位或职级","Choose position":"选择职位","Main discipline":"主要学科","Institution and department":"机构与院系","Institution":"机构","Faculty / school":"学院 / 学校","Department":"系 / 部门","Teaching context":"教学背景","Student levels you teach":"您教授的学生层级","Academic work you want help with":"您希望获得帮助的学术工作","Country":"国家或地区","Time zone":"时区","Save academic profile":"保存学术资料"
}
};
for (const language of Object.keys(greetingAndPageTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], greetingAndPageTranslations[language]);

const feedbackAndAdminTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Thank you for your feedback.":"Mun gode da ka ba da ra'ayinka.",
"Verifying administrator access…":"Ana tabbatar da izinin mai gudanarwa…",
"Administrator access required":"Ana buƙatar izinin mai gudanarwa",
"This account is not authorised to view lecturer feedback.":"Ba a ba wannan asusu izinin duba ra'ayoyin malamai ba.",
"We couldn't load feedback":"Ba mu iya loda ra'ayoyin ba",
"Lecturer feedback submitted through the application.":"Ra'ayoyin malamai da aka aika ta manhajar.",
"No feedback yet":"Babu ra'ayi tukuna",
"New submissions will appear here after lecturers send feedback.":"Sabbin ra'ayoyi za su bayyana a nan bayan malamai sun aika su.",
"Private administrator area · Feedback content is visible only to authorised administrators.":"Wurin sirri na masu gudanarwa · Masu izini ne kawai za su iya ganin ra'ayoyin.",
"Product feedback":"Ra'ayi game da manhaja","Plans or billing question":"Tambaya game da tsare-tsare ko biyan kuɗi","Other":"Wani abu","Choose a rating":"Zaɓi ƙima","1 — Not useful yet":"1 — Bai yi amfani sosai ba","2 — Needs improvement":"2 — Yana buƙatar gyara","3 — Fair":"3 — Matsakaici","4 — Very useful":"4 — Yana da amfani sosai","5 — Excellent":"5 — Madalla","Subject":"Take"
},
ar: {
"Thank you for your feedback.":"شكرًا لك على ملاحظاتك.",
"Verifying administrator access…":"جارٍ التحقق من صلاحية المسؤول…",
"Administrator access required":"يلزم الحصول على صلاحية المسؤول",
"This account is not authorised to view lecturer feedback.":"هذا الحساب غير مخوّل لعرض ملاحظات المحاضرين.",
"We couldn't load feedback":"تعذر تحميل الملاحظات",
"Lecturer feedback submitted through the application.":"ملاحظات المحاضرين المرسلة عبر التطبيق.",
"No feedback yet":"لا توجد ملاحظات بعد",
"New submissions will appear here after lecturers send feedback.":"ستظهر المشاركات الجديدة هنا بعد إرسال المحاضرين لملاحظاتهم.",
"Private administrator area · Feedback content is visible only to authorised administrators.":"منطقة خاصة بالمسؤولين · لا يمكن الاطلاع على الملاحظات إلا للمسؤولين المخوّلين.",
"Product feedback":"ملاحظات حول المنتج","Plans or billing question":"سؤال حول الخطط أو الفوترة","Other":"أخرى","Choose a rating":"اختر تقييمًا","1 — Not useful yet":"1 — غير مفيد بعد","2 — Needs improvement":"2 — يحتاج إلى تحسين","3 — Fair":"3 — مقبول","4 — Very useful":"4 — مفيد جدًا","5 — Excellent":"5 — ممتاز","Subject":"الموضوع"
},
es: {
"Thank you for your feedback.":"Gracias por tus comentarios.",
"Verifying administrator access…":"Verificando el acceso de administrador…",
"Administrator access required":"Se requiere acceso de administrador",
"This account is not authorised to view lecturer feedback.":"Esta cuenta no está autorizada para ver los comentarios del profesorado.",
"We couldn't load feedback":"No se pudieron cargar los comentarios",
"Lecturer feedback submitted through the application.":"Comentarios del profesorado enviados desde la aplicación.",
"No feedback yet":"Aún no hay comentarios",
"New submissions will appear here after lecturers send feedback.":"Las nuevas respuestas aparecerán aquí cuando el profesorado envíe sus comentarios.",
"Private administrator area · Feedback content is visible only to authorised administrators.":"Área privada de administración · Solo los administradores autorizados pueden ver los comentarios.",
"Product feedback":"Comentarios sobre el producto","Plans or billing question":"Pregunta sobre planes o facturación","Other":"Otro","Choose a rating":"Elige una valoración","1 — Not useful yet":"1 — Aún no es útil","2 — Needs improvement":"2 — Necesita mejoras","3 — Fair":"3 — Aceptable","4 — Very useful":"4 — Muy útil","5 — Excellent":"5 — Excelente","Subject":"Asunto"
},
fr: {
"Thank you for your feedback.":"Merci pour votre commentaire.",
"Verifying administrator access…":"Vérification de l’accès administrateur…",
"Administrator access required":"Accès administrateur requis",
"This account is not authorised to view lecturer feedback.":"Ce compte n’est pas autorisé à consulter les commentaires des enseignants.",
"We couldn't load feedback":"Impossible de charger les commentaires",
"Lecturer feedback submitted through the application.":"Commentaires des enseignants envoyés depuis l’application.",
"No feedback yet":"Aucun commentaire pour le moment",
"New submissions will appear here after lecturers send feedback.":"Les nouveaux envois apparaîtront ici lorsque les enseignants transmettront leurs commentaires.",
"Private administrator area · Feedback content is visible only to authorised administrators.":"Espace privé d’administration · Seuls les administrateurs autorisés peuvent consulter les commentaires.",
"Product feedback":"Commentaire sur le produit","Plans or billing question":"Question sur les offres ou la facturation","Other":"Autre","Choose a rating":"Choisir une note","1 — Not useful yet":"1 — Pas encore utile","2 — Needs improvement":"2 — À améliorer","3 — Fair":"3 — Correct","4 — Very useful":"4 — Très utile","5 — Excellent":"5 — Excellent","Subject":"Objet"
},
zh: {
"Thank you for your feedback.":"感谢您提供反馈。",
"Verifying administrator access…":"正在验证管理员权限…",
"Administrator access required":"需要管理员权限",
"This account is not authorised to view lecturer feedback.":"此账户无权查看讲师反馈。",
"We couldn't load feedback":"无法加载反馈",
"Lecturer feedback submitted through the application.":"通过应用提交的讲师反馈。",
"No feedback yet":"暂时没有反馈",
"New submissions will appear here after lecturers send feedback.":"讲师提交反馈后，新内容将显示在这里。",
"Private administrator area · Feedback content is visible only to authorised administrators.":"管理员专属区域 · 只有获授权的管理员可以查看反馈内容。",
"Product feedback":"产品反馈","Plans or billing question":"方案或账单问题","Other":"其他","Choose a rating":"选择评分","1 — Not useful yet":"1 — 暂时没有帮助","2 — Needs improvement":"2 — 需要改进","3 — Fair":"3 — 一般","4 — Very useful":"4 — 很有帮助","5 — Excellent":"5 — 非常好","Subject":"主题"
}
};
for (const language of Object.keys(feedbackAndAdminTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], feedbackAndAdminTranslations[language]);

const offlineAndExportTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"PRIVATE · THIS DEVICE ONLY":"NA SIRRI · A WANNAN NA'URA KAWAI","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Wuri na sirri don adana ayyukan AI da ba a kammala ba da gajerun bayanan koyarwa domin ci gaba daga baya.","Online":"A kan intanet","Offline":"Ba tare da intanet ba","Saved on this device":"An ajiye a wannan na'ura","Export drafts":"Fitar da zane-zane","Import drafts":"Shigo da zane-zane","Save a task offline":"Ajiye aiki ba tare da intanet ba","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Yana ajiye saitunan aiki kawai. Ci gaba daga baya sannan ka ƙirƙira idan kana da intanet. Ajiya ba ya amfani da kuɗin AI.","Keep quick notes":"Ajiye gajerun bayanai","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Ajiye tunani da tunatarwa a sirrance. Ba sa shiga Ma'ajiyata kai tsaye.","My Library is different":"Ma'ajiyata ta bambanta","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Ana ajiye takardun da aka kammala a asusunka. Ana iya karanta abubuwan da aka daidaita a baya ba tare da intanet ba; gyaran gajimare yana buƙatar intanet.","Private local storage":"Ajiya na sirri a na'ura","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Zane-zane suna nan a wannan burauzar kuma ba a aika su zuwa AI. LECTURENEX ba ya ɓoye wannan ajiyar. Kada ka ajiye bayanan ɗalibai na sirri ko jarabawar da ba a wallafa ba. Fita daga asusu yana share zane-zanen na'urar.","YOUR LOCAL WORK":"AIKIN DA KE NA'URARKA","Saved for later":"An ajiye don daga baya","These items are not in My Library until you create and save a cloud document.":"Waɗannan abubuwa ba sa cikin Ma'ajiyata sai ka ƙirƙiri takarda ka ajiye ta a asusu.","Unfinished AI task":"Aikin AI da ba a kammala ba","settings only":"saituna kawai","Private note":"Bayanan sirri","Nothing saved offline yet":"Ba a ajiye komai a na'ura ba tukuna","Use the note box above to keep ideas on this device. You can download them later.":"Yi amfani da akwatin bayanin da ke sama don ajiye tunani a wannan na'ura. Za ka iya sauke su daga baya.","Export your academic work":"Fitar da aikin iliminka","Choose a polished format ready to present, print or share with students.":"Zaɓi tsari mai kyau da za ka iya gabatarwa, bugawa ko rabawa da ɗalibai.","Include LECTURENEX identity":"Haɗa alamar LECTURENEX","A small, discreet footer mark. Uncheck for a clean, unbranded export.":"Ƙaramar alama a ƙasan shafi. Cire alamar don fitarwa ba tare da alamar kamfani ba.","PowerPoint slide deck":"Slides na PowerPoint","Editable .pptx · 16:9 teaching slides":"Ana iya gyarawa .pptx · Slides na koyarwa 16:9","Print handout / Save as PDF":"Buga takarda / Ajiye a PDF","Paginated A4 handout for students":"Takardar A4 mai shafuka don ɗalibai","Designed HTML handout":"Takardar HTML mai tsari","Portable document you can keep or print later":"Takardar da za ka iya ajiye ko bugawa daga baya","Your content stays on this device while the file is prepared. Review academic content before sharing.":"Abubuwanka suna nan a wannan na'ura yayin shirya fayil. Duba aikin ilimi kafin rabawa.","Export and download":"Fitarwa da saukewa","Download note":"Sauke bayanin","Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.":"An ajiye aikinka a wannan na'ura kuma za ka iya ci gaba daga baya. Ƙirƙirar AI da amfani da kuɗin AI suna faruwa ne kawai idan ka ƙirƙira kana da intanet."},"ar":{"PRIVATE · THIS DEVICE ONLY":"خاص · على هذا الجهاز فقط","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"مساحة خاصة لحفظ نماذج مهام الذكاء الاصطناعي غير المكتملة وملاحظات التدريس السريعة لمتابعتها لاحقًا.","Online":"متصل","Offline":"غير متصل","Saved on this device":"محفوظ على هذا الجهاز","Export drafts":"تصدير المسودات","Import drafts":"استيراد المسودات","Save a task offline":"حفظ مهمة دون اتصال","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"يحفظ إعدادات المهمة فقط. يمكنك متابعتها وإنشاؤها عند الاتصال بالإنترنت. لا يستهلك الحفظ أرصدة الذكاء الاصطناعي.","Keep quick notes":"حفظ ملاحظات سريعة","Capture ideas and reminders privately. They do not automatically sync to My Library.":"احفظ الأفكار والتذكيرات بشكل خاص. لا تتم مزامنتها تلقائيًا مع مكتبتي.","My Library is different":"مكتبتي مختلفة","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"تُحفظ المستندات المكتملة في حسابك. يمكن قراءة عناصر المكتبة التي تمت مزامنتها سابقًا دون اتصال؛ أما تعديلات السحابة فتتطلب الإنترنت.","Private local storage":"تخزين محلي خاص","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"تبقى المسودات في هذا المتصفح ولا تُرسل إلى الذكاء الاصطناعي. لا يقوم LECTURENEX بتشفير هذا التخزين. تجنب حفظ سجلات الطلاب السرية أو الاختبارات غير المنشورة. يؤدي تسجيل الخروج إلى حذف المسودات المحلية.","YOUR LOCAL WORK":"عملك المحلي","Saved for later":"محفوظ لوقت لاحق","These items are not in My Library until you create and save a cloud document.":"لن تظهر هذه العناصر في مكتبتي حتى تنشئ مستندًا وتحفظه في حسابك.","Unfinished AI task":"مهمة ذكاء اصطناعي غير مكتملة","settings only":"الإعدادات فقط","Private note":"ملاحظة خاصة","Nothing saved offline yet":"لا توجد عناصر محفوظة دون اتصال بعد","Use the note box above to keep ideas on this device. You can download them later.":"استخدم مربع الملاحظات أعلاه لحفظ الأفكار على هذا الجهاز. يمكنك تنزيلها لاحقًا.","Export your academic work":"تصدير عملك الأكاديمي","Choose a polished format ready to present, print or share with students.":"اختر تنسيقًا أنيقًا جاهزًا للعرض أو الطباعة أو المشاركة مع الطلاب.","Include LECTURENEX identity":"إظهار هوية LECTURENEX","A small, discreet footer mark. Uncheck for a clean, unbranded export.":"علامة صغيرة في التذييل. أزل التحديد لتصدير نظيف دون علامة تجارية.","PowerPoint slide deck":"شرائح PowerPoint","Editable .pptx · 16:9 teaching slides":"ملف .pptx قابل للتحرير · شرائح تعليمية 16:9","Print handout / Save as PDF":"طباعة الملزمة / حفظ PDF","Paginated A4 handout for students":"ملزمة A4 مقسمة إلى صفحات للطلاب","Designed HTML handout":"ملزمة HTML منسقة","Portable document you can keep or print later":"مستند يمكنك الاحتفاظ به أو طباعته لاحقًا","Your content stays on this device while the file is prepared. Review academic content before sharing.":"يبقى محتواك على هذا الجهاز أثناء إعداد الملف. راجع المحتوى الأكاديمي قبل مشاركته.","Export and download":"تصدير وتنزيل","Download note":"تنزيل الملاحظة","Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.":"تم حفظ مهمتك على هذا الجهاز ويمكنك متابعتها لاحقًا. يتم إنشاء محتوى الذكاء الاصطناعي واستخدام الرصيد فقط عند الإنشاء عبر الإنترنت."},"es":{"PRIVATE · THIS DEVICE ONLY":"PRIVADO · SOLO EN ESTE DISPOSITIVO","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Un espacio privado para guardar tareas de IA sin terminar y notas docentes que quieras continuar más tarde.","Online":"En línea","Offline":"Sin conexión","Saved on this device":"Guardado en este dispositivo","Export drafts":"Exportar borradores","Import drafts":"Importar borradores","Save a task offline":"Guardar una tarea sin conexión","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Guarda solo la configuración de la tarea. Reanúdala y genérala cuando vuelvas a estar en línea. Guardarla no consume créditos de IA.","Keep quick notes":"Guardar notas rápidas","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Guarda ideas y recordatorios de forma privada. No se sincronizan automáticamente con Mi biblioteca.","My Library is different":"Mi biblioteca es diferente","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Los documentos terminados se guardan en tu cuenta. Puedes leer sin conexión los elementos sincronizados anteriormente; para editar en la nube necesitas internet.","Private local storage":"Almacenamiento local privado","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Los borradores permanecen en este navegador y no se envían a la IA. LECTURENEX no cifra este almacenamiento. Evita guardar expedientes confidenciales de estudiantes o exámenes no publicados. Al cerrar sesión se borran los borradores locales.","YOUR LOCAL WORK":"TU TRABAJO LOCAL","Saved for later":"Guardado para después","These items are not in My Library until you create and save a cloud document.":"Estos elementos no aparecen en Mi biblioteca hasta que crees y guardes un documento en la nube.","Unfinished AI task":"Tarea de IA sin terminar","settings only":"solo configuración","Private note":"Nota privada","Nothing saved offline yet":"Todavía no hay nada guardado sin conexión","Use the note box above to keep ideas on this device. You can download them later.":"Usa el cuadro de notas para guardar ideas en este dispositivo. Puedes descargarlas más tarde.","Export your academic work":"Exporta tu trabajo académico","Choose a polished format ready to present, print or share with students.":"Elige un formato cuidado, listo para presentar, imprimir o compartir con estudiantes.","Include LECTURENEX identity":"Incluir la identidad de LECTURENEX","A small, discreet footer mark. Uncheck for a clean, unbranded export.":"Una marca pequeña y discreta en el pie. Desmárcala para exportar sin marca.","PowerPoint slide deck":"Presentación de PowerPoint","Editable .pptx · 16:9 teaching slides":".pptx editable · Diapositivas docentes 16:9","Print handout / Save as PDF":"Imprimir material / Guardar como PDF","Paginated A4 handout for students":"Material A4 paginado para estudiantes","Designed HTML handout":"Material HTML diseñado","Portable document you can keep or print later":"Documento portátil para guardar o imprimir más tarde","Your content stays on this device while the file is prepared. Review academic content before sharing.":"Tu contenido permanece en este dispositivo mientras se prepara el archivo. Revisa el material académico antes de compartirlo.","Export and download":"Exportar y descargar","Download note":"Descargar nota","Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.":"La tarea se ha guardado en este dispositivo y podrás reanudarla más tarde. La generación con IA y el uso de créditos solo ocurren al generar en línea."},"fr":{"PRIVATE · THIS DEVICE ONLY":"PRIVÉ · SUR CET APPAREIL UNIQUEMENT","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Un espace privé pour conserver les tâches IA inachevées et les notes pédagogiques à reprendre plus tard.","Online":"En ligne","Offline":"Hors ligne","Saved on this device":"Enregistré sur cet appareil","Export drafts":"Exporter les brouillons","Import drafts":"Importer des brouillons","Save a task offline":"Enregistrer une tâche hors ligne","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Enregistre uniquement les paramètres de la tâche. Reprenez-la et générez le contenu lorsque vous serez en ligne. L’enregistrement ne consomme aucun crédit IA.","Keep quick notes":"Conserver des notes rapides","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Notez vos idées et rappels en privé. Ils ne sont pas synchronisés automatiquement avec Ma bibliothèque.","My Library is different":"Ma bibliothèque est différente","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Les documents terminés sont enregistrés dans votre compte. Les éléments déjà synchronisés peuvent être consultés hors ligne ; les modifications dans le cloud nécessitent Internet.","Private local storage":"Stockage local privé","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Les brouillons restent dans ce navigateur et ne sont pas envoyés à l’IA. Ce stockage n’est pas chiffré par LECTURENEX. Évitez d’y conserver des dossiers étudiants confidentiels ou des examens non publiés. La déconnexion efface les brouillons locaux.","YOUR LOCAL WORK":"VOTRE TRAVAIL LOCAL","Saved for later":"Enregistré pour plus tard","These items are not in My Library until you create and save a cloud document.":"Ces éléments ne figurent pas dans Ma bibliothèque tant que vous n’avez pas créé et enregistré un document dans le cloud.","Unfinished AI task":"Tâche IA inachevée","settings only":"paramètres uniquement","Private note":"Note privée","Nothing saved offline yet":"Aucun élément enregistré hors ligne pour le moment","Use the note box above to keep ideas on this device. You can download them later.":"Utilisez la zone de notes ci-dessus pour conserver vos idées sur cet appareil. Vous pourrez les télécharger plus tard.","Export your academic work":"Exporter votre travail académique","Choose a polished format ready to present, print or share with students.":"Choisissez un format soigné, prêt à être présenté, imprimé ou partagé avec les étudiants.","Include LECTURENEX identity":"Inclure l’identité LECTURENEX","A small, discreet footer mark. Uncheck for a clean, unbranded export.":"Une petite marque discrète en pied de page. Décochez pour un export sans marque.","PowerPoint slide deck":"Présentation PowerPoint","Editable .pptx · 16:9 teaching slides":".pptx modifiable · Diapositives pédagogiques 16:9","Print handout / Save as PDF":"Imprimer le support / Enregistrer en PDF","Paginated A4 handout for students":"Support A4 paginé pour les étudiants","Designed HTML handout":"Support HTML mis en page","Portable document you can keep or print later":"Document à conserver ou à imprimer plus tard","Your content stays on this device while the file is prepared. Review academic content before sharing.":"Votre contenu reste sur cet appareil pendant la préparation du fichier. Vérifiez le contenu académique avant de le partager.","Export and download":"Exporter et télécharger","Download note":"Télécharger la note","Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.":"Votre tâche a été enregistrée sur cet appareil et pourra être reprise plus tard. La génération IA et l’utilisation des crédits ont lieu uniquement lors d’une génération en ligne."},"zh":{"PRIVATE · THIS DEVICE ONLY":"私密 · 仅保存在此设备","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"用于保存未完成的 AI 任务表单和教学速记，方便稍后继续的私人空间。","Online":"在线","Offline":"离线","Saved on this device":"已保存在此设备","Export drafts":"导出草稿","Import drafts":"导入草稿","Save a task offline":"离线保存任务","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"仅保存任务设置。联网后可继续并生成内容。保存任务不会消耗 AI 点数。","Keep quick notes":"保存速记","Capture ideas and reminders privately. They do not automatically sync to My Library.":"私密记录想法和提醒，不会自动同步到我的资料库。","My Library is different":"我的资料库用途不同","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"完成的文档会保存到您的账户。此前同步的资料库内容可离线阅读；云端编辑需要联网。","Private local storage":"本地私密存储","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"草稿保存在此浏览器中，不会发送给 AI。LECTURENEX 不会加密此本地存储。请勿保存机密学生档案或未发布的考试内容。退出登录会清除本地草稿。","YOUR LOCAL WORK":"您的本地内容","Saved for later":"稍后继续","These items are not in My Library until you create and save a cloud document.":"这些内容不会出现在我的资料库中，除非您创建并保存为云端文档。","Unfinished AI task":"未完成的 AI 任务","settings only":"仅任务设置","Private note":"私人笔记","Nothing saved offline yet":"尚未保存离线内容","Use the note box above to keep ideas on this device. You can download them later.":"使用上方笔记框将想法保存在此设备上，稍后可以下载。","Export your academic work":"导出学术内容","Choose a polished format ready to present, print or share with students.":"选择精美格式，可用于演示、打印或分享给学生。","Include LECTURENEX identity":"包含 LECTURENEX 品牌标识","A small, discreet footer mark. Uncheck for a clean, unbranded export.":"在页脚显示小巧低调的标识。取消勾选即可导出无品牌版本。","PowerPoint slide deck":"PowerPoint 幻灯片","Editable .pptx · 16:9 teaching slides":"可编辑 .pptx · 16:9 教学幻灯片","Print handout / Save as PDF":"打印讲义 / 保存为 PDF","Paginated A4 handout for students":"适合学生的分页 A4 讲义","Designed HTML handout":"排版精美的 HTML 讲义","Portable document you can keep or print later":"可保存或稍后打印的便携文档","Your content stays on this device while the file is prepared. Review academic content before sharing.":"准备文件期间，您的内容会保留在此设备上。分享前请检查学术内容。","Export and download":"导出并下载","Download note":"下载笔记","Your task has been saved on this device and can be resumed later. AI generation and credit use happen only when you generate online.":"任务已保存在此设备上，您可以稍后继续。只有在线生成时才会使用 AI 并消耗点数。"}};
for (const language of Object.keys(offlineAndExportTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], offlineAndExportTranslations[language]);

const offlineUiDetailTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"LECTURENEX PUBLISHING":"Fitar da LECTURENEX","Unfinished AI task · settings only":"Aikin AI da ba a kammala ba · saituna kawai","Personal note":"Bayanan sirri","Stays on this device":"Yana nan a wannan na'ura","Save offline note":"Ajiye bayanin a na'ura","Update note":"Sabunta bayanin","Online · Saved on this device":"A kan intanet · An ajiye a wannan na'ura","Offline · Saved on this device":"Ba tare da intanet ba · An ajiye a wannan na'ura"},"ar":{"LECTURENEX PUBLISHING":"تصدير LECTURENEX","Unfinished AI task · settings only":"مهمة ذكاء اصطناعي غير مكتملة · الإعدادات فقط","Personal note":"ملاحظة شخصية","Stays on this device":"يبقى على هذا الجهاز","Save offline note":"حفظ الملاحظة دون اتصال","Update note":"تحديث الملاحظة","Online · Saved on this device":"متصل · محفوظ على هذا الجهاز","Offline · Saved on this device":"غير متصل · محفوظ على هذا الجهاز"},"es":{"LECTURENEX PUBLISHING":"EXPORTACIÓN DE LECTURENEX","Unfinished AI task · settings only":"Tarea de IA sin terminar · solo configuración","Personal note":"Nota personal","Stays on this device":"Permanece en este dispositivo","Save offline note":"Guardar nota sin conexión","Update note":"Actualizar nota","Online · Saved on this device":"En línea · Guardado en este dispositivo","Offline · Saved on this device":"Sin conexión · Guardado en este dispositivo"},"fr":{"LECTURENEX PUBLISHING":"EXPORTATION LECTURENEX","Unfinished AI task · settings only":"Tâche IA inachevée · paramètres uniquement","Personal note":"Note personnelle","Stays on this device":"Reste sur cet appareil","Save offline note":"Enregistrer la note hors ligne","Update note":"Mettre à jour la note","Online · Saved on this device":"En ligne · Enregistré sur cet appareil","Offline · Saved on this device":"Hors ligne · Enregistré sur cet appareil"},"zh":{"LECTURENEX PUBLISHING":"LECTURENEX 导出","Unfinished AI task · settings only":"未完成的 AI 任务 · 仅任务设置","Personal note":"个人笔记","Stays on this device":"保留在此设备上","Save offline note":"离线保存笔记","Update note":"更新笔记","Online · Saved on this device":"在线 · 已保存在此设备","Offline · Saved on this device":"离线 · 已保存在此设备"}};
for (const language of Object.keys(offlineUiDetailTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], offlineUiDetailTranslations[language]);

const offlineNavigationTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"Offline workspace":"Wurin aiki ba tare da intanet ba","Saved to My Library":"An ajiye a Ma'ajiyata"},"ar":{"Offline workspace":"مساحة العمل دون اتصال","Saved to My Library":"محفوظ في مكتبتي"},"es":{"Offline workspace":"Espacio de trabajo sin conexión","Saved to My Library":"Guardado en Mi biblioteca"},"fr":{"Offline workspace":"Espace de travail hors ligne","Saved to My Library":"Enregistré dans Ma bibliothèque"},"zh":{"Offline workspace":"离线工作区","Saved to My Library":"已保存到我的资料库"}};
for (const language of Object.keys(offlineNavigationTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], offlineNavigationTranslations[language]);

const powerpointOpenTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"Your editable PowerPoint has been downloaded. Tap Open / share to send it to PowerPoint or WPS Office, or open it from Downloads.":"An sauke PowerPoint ɗinka mai gyaruwa. Danna Buɗe / rabawa don aika shi zuwa PowerPoint ko WPS Office, ko buɗe shi daga Downloads.","This browser cannot send the PowerPoint directly to another app. Open Downloads, select the .pptx file, then choose Open with PowerPoint or WPS Office.":"Wannan burauzar ba ta iya aika PowerPoint kai tsaye zuwa wani manhaja ba. Buɗe Downloads, zaɓi fayil ɗin .pptx, sannan zaɓi Open with PowerPoint ko WPS Office.","The PowerPoint file was sent to the app you selected.":"An aika fayil ɗin PowerPoint zuwa manhajar da ka zaɓa.","The app chooser could not be opened. Your PowerPoint is still saved in Downloads.":"Ba a iya buɗe zaɓin manhaja ba. PowerPoint ɗinka yana nan a Downloads."},"ar":{"Your editable PowerPoint has been downloaded. Tap Open / share to send it to PowerPoint or WPS Office, or open it from Downloads.":"تم تنزيل عرض PowerPoint القابل للتحرير. اضغط على فتح / مشاركة لإرساله إلى PowerPoint أو WPS Office، أو افتحه من التنزيلات.","This browser cannot send the PowerPoint directly to another app. Open Downloads, select the .pptx file, then choose Open with PowerPoint or WPS Office.":"لا يمكن لهذا المتصفح إرسال PowerPoint مباشرةً إلى تطبيق آخر. افتح التنزيلات وحدد ملف .pptx ثم اختر فتح باستخدام PowerPoint أو WPS Office.","The PowerPoint file was sent to the app you selected.":"تم إرسال ملف PowerPoint إلى التطبيق الذي اخترته.","The app chooser could not be opened. Your PowerPoint is still saved in Downloads.":"تعذر فتح قائمة التطبيقات. لا يزال ملف PowerPoint محفوظًا في التنزيلات."},"es":{"Your editable PowerPoint has been downloaded. Tap Open / share to send it to PowerPoint or WPS Office, or open it from Downloads.":"Se ha descargado tu PowerPoint editable. Pulsa Abrir / compartir para enviarlo a PowerPoint o WPS Office, o ábrelo desde Descargas.","This browser cannot send the PowerPoint directly to another app. Open Downloads, select the .pptx file, then choose Open with PowerPoint or WPS Office.":"Este navegador no puede enviar el PowerPoint directamente a otra aplicación. Abre Descargas, selecciona el archivo .pptx y elige Abrir con PowerPoint o WPS Office.","The PowerPoint file was sent to the app you selected.":"El archivo PowerPoint se envió a la aplicación seleccionada.","The app chooser could not be opened. Your PowerPoint is still saved in Downloads.":"No se pudo abrir el selector de aplicaciones. Tu PowerPoint sigue guardado en Descargas."},"fr":{"Your editable PowerPoint has been downloaded. Tap Open / share to send it to PowerPoint or WPS Office, or open it from Downloads.":"Votre PowerPoint modifiable a été téléchargé. Appuyez sur Ouvrir / partager pour l’envoyer vers PowerPoint ou WPS Office, ou ouvrez-le depuis les téléchargements.","This browser cannot send the PowerPoint directly to another app. Open Downloads, select the .pptx file, then choose Open with PowerPoint or WPS Office.":"Ce navigateur ne peut pas envoyer directement le PowerPoint vers une autre application. Ouvrez les téléchargements, sélectionnez le fichier .pptx, puis choisissez Ouvrir avec PowerPoint ou WPS Office.","The PowerPoint file was sent to the app you selected.":"Le fichier PowerPoint a été envoyé à l’application sélectionnée.","The app chooser could not be opened. Your PowerPoint is still saved in Downloads.":"Impossible d’ouvrir le sélecteur d’applications. Votre PowerPoint reste enregistré dans les téléchargements."},"zh":{"Your editable PowerPoint has been downloaded. Tap Open / share to send it to PowerPoint or WPS Office, or open it from Downloads.":"可编辑的 PowerPoint 已下载。点击“打开 / 分享”将其发送到 PowerPoint 或 WPS Office，也可以从下载目录打开。","This browser cannot send the PowerPoint directly to another app. Open Downloads, select the .pptx file, then choose Open with PowerPoint or WPS Office.":"此浏览器无法将 PowerPoint 直接发送到其他应用。请打开下载目录，选择 .pptx 文件，然后选择使用 PowerPoint 或 WPS Office 打开。","The PowerPoint file was sent to the app you selected.":"PowerPoint 文件已发送到您选择的应用。","The app chooser could not be opened. Your PowerPoint is still saved in Downloads.":"无法打开应用选择器。PowerPoint 文件仍保存在下载目录中。"}};
for (const language of Object.keys(powerpointOpenTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], powerpointOpenTranslations[language]);

const powerpointActionTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"Open / share":"Buɗe / rabawa"},"ar":{"Open / share":"فتح / مشاركة"},"es":{"Open / share":"Abrir / compartir"},"fr":{"Open / share":"Ouvrir / partager"},"zh":{"Open / share":"打开 / 分享"}};
for (const language of Object.keys(powerpointActionTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], powerpointActionTranslations[language]);

const exportShareTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  "ha":{"PDF handout":"Takardar PDF","Ready to print or share with students":"A shirye take don bugawa ko rabawa da ɗalibai","Preparing PDF…":"Ana shirya PDF…","Your PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"An shirya PDF ɗin handout ɗinka. Danna alamar rabawa don aika shi zuwa WhatsApp ko wata manhaja.","Android could not open sharing here. Your file is still in Downloads; open it there and tap Share.":"Android bai iya buɗe rabawa a nan ba. Fayil ɗinka yana cikin Downloads; buɗe shi a can sannan ka danna Share.","This browser does not support the phone share menu. Your file is saved in Downloads.":"Wannan burauzar ba ta goyon bayan menu na rabawa. An ajiye fayil ɗinka a Downloads.","Your editable PowerPoint is ready. Tap Share file to send it to another app, or open it from Downloads.":"An shirya PowerPoint ɗinka mai gyaruwa. Danna Raba fayil don aika shi zuwa wata manhaja, ko buɗe shi daga Downloads.","Share file":"Raba fayil","Your file was shared with the app you selected.":"An raba fayil ɗin da manhajar da ka zaɓa.","The share menu could not be opened. Your file is still saved in Downloads.":"Ba a iya buɗe menu na rabawa ba. Fayil ɗinka yana nan a Downloads.","This browser cannot share this file directly. You can still find it in Downloads and share it from your device.":"Wannan burauzar ba ta iya raba fayil ɗin kai tsaye. Za ka iya samunsa a Downloads ka raba daga wayarka.","Your designed HTML handout has been downloaded. You can share it directly with another app.":"An sauke handout ɗin HTML. Za ka iya raba shi kai tsaye da wata manhaja."},
  "ar":{"PDF handout":"ملف PDF","Ready to print or share with students":"جاهز للطباعة أو المشاركة مع الطلاب","Preparing PDF…":"جارٍ إعداد ملف PDF…","Your PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"ملف PDF جاهز. اضغط على أيقونة المشاركة لإرساله إلى واتساب أو تطبيق آخر.","Android could not open sharing here. Your file is still in Downloads; open it there and tap Share.":"تعذر على Android فتح المشاركة هنا. لا يزال الملف في التنزيلات؛ افتحه من هناك واضغط على مشاركة.","This browser does not support the phone share menu. Your file is saved in Downloads.":"هذا المتصفح لا يدعم قائمة مشاركة الهاتف. تم حفظ الملف في التنزيلات.","Your editable PowerPoint is ready. Tap Share file to send it to another app, or open it from Downloads.":"أصبح عرض PowerPoint القابل للتحرير جاهزًا. اضغط على مشاركة الملف لإرساله إلى تطبيق آخر، أو افتحه من التنزيلات.","Share file":"مشاركة الملف","Your file was shared with the app you selected.":"تمت مشاركة الملف مع التطبيق الذي اخترته.","The share menu could not be opened. Your file is still saved in Downloads.":"تعذر فتح قائمة المشاركة. لا يزال الملف محفوظًا في التنزيلات.","This browser cannot share this file directly. You can still find it in Downloads and share it from your device.":"لا يمكن لهذا المتصفح مشاركة الملف مباشرةً. يمكنك العثور عليه في التنزيلات ومشاركته من جهازك.","Your designed HTML handout has been downloaded. You can share it directly with another app.":"تم تنزيل ملف HTML ويمكنك مشاركته مباشرةً مع تطبيق آخر."},
  "es":{"PDF handout":"Documento PDF","Ready to print or share with students":"Listo para imprimir o compartir con estudiantes","Preparing PDF…":"Preparando PDF…","Your PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Tu documento PDF está listo. Pulsa el icono de compartir para enviarlo a WhatsApp u otra aplicación.","Android could not open sharing here. Your file is still in Downloads; open it there and tap Share.":"Android no pudo abrir el menú para compartir. El archivo sigue en Descargas; ábrelo allí y pulsa Compartir.","This browser does not support the phone share menu. Your file is saved in Downloads.":"Este navegador no admite el menú para compartir del teléfono. El archivo está guardado en Descargas.","Your editable PowerPoint is ready. Tap Share file to send it to another app, or open it from Downloads.":"Tu PowerPoint editable está listo. Pulsa Compartir archivo para enviarlo a otra aplicación o ábrelo desde Descargas.","Share file":"Compartir archivo","Your file was shared with the app you selected.":"El archivo se compartió con la aplicación seleccionada.","The share menu could not be opened. Your file is still saved in Downloads.":"No se pudo abrir el menú para compartir. El archivo sigue en Descargas.","This browser cannot share this file directly. You can still find it in Downloads and share it from your device.":"Este navegador no puede compartir el archivo directamente. Puedes encontrarlo en Descargas y compartirlo desde tu dispositivo.","Your designed HTML handout has been downloaded. You can share it directly with another app.":"Se descargó el documento HTML. Puedes compartirlo directamente con otra aplicación."},
  "fr":{"PDF handout":"Document PDF","Ready to print or share with students":"Prêt à imprimer ou à partager avec les étudiants","Preparing PDF…":"Préparation du PDF…","Your PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Votre document PDF est prêt. Appuyez sur l’icône de partage pour l’envoyer sur WhatsApp ou une autre application.","Android could not open sharing here. Your file is still in Downloads; open it there and tap Share.":"Android n’a pas pu ouvrir le partage ici. Le fichier est toujours dans les téléchargements ; ouvrez-le puis appuyez sur Partager.","This browser does not support the phone share menu. Your file is saved in Downloads.":"Ce navigateur ne prend pas en charge le menu de partage du téléphone. Votre fichier est enregistré dans les téléchargements.","Your editable PowerPoint is ready. Tap Share file to send it to another app, or open it from Downloads.":"Votre PowerPoint modifiable est prêt. Appuyez sur Partager le fichier pour l’envoyer vers une autre application ou ouvrez-le depuis les téléchargements.","Share file":"Partager le fichier","Your file was shared with the app you selected.":"Le fichier a été partagé avec l’application sélectionnée.","The share menu could not be opened. Your file is still saved in Downloads.":"Le menu de partage n’a pas pu s’ouvrir. Le fichier reste dans les téléchargements.","This browser cannot share this file directly. You can still find it in Downloads and share it from your device.":"Ce navigateur ne peut pas partager directement ce fichier. Vous pouvez le retrouver dans les téléchargements et le partager depuis votre appareil.","Your designed HTML handout has been downloaded. You can share it directly with another app.":"Le document HTML a été téléchargé. Vous pouvez le partager directement avec une autre application."},
  "zh":{"PDF handout":"PDF 讲义","Ready to print or share with students":"可供打印或分享给学生","Preparing PDF…":"正在准备 PDF…","Your PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"PDF 讲义已准备好。点击分享图标即可发送到 WhatsApp 或其他应用。","Android could not open sharing here. Your file is still in Downloads; open it there and tap Share.":"Android 无法在此处打开分享菜单。文件仍保存在下载目录中；请从那里打开并点击分享。","This browser does not support the phone share menu. Your file is saved in Downloads.":"此浏览器不支持手机分享菜单。文件已保存到下载目录。","Your editable PowerPoint is ready. Tap Share file to send it to another app, or open it from Downloads.":"可编辑的 PowerPoint 已准备就绪。点击“分享文件”发送到其他应用，或从下载目录打开。","Share file":"分享文件","Your file was shared with the app you selected.":"文件已分享至您选择的应用。","The share menu could not be opened. Your file is still saved in Downloads.":"无法打开分享菜单。文件仍保存在下载目录中。","This browser cannot share this file directly. You can still find it in Downloads and share it from your device.":"此浏览器无法直接分享该文件。您仍可在下载目录中找到文件并从设备分享。","Your designed HTML handout has been downloaded. You can share it directly with another app.":"HTML 讲义已下载，您可以直接分享给其他应用。"}
};
for (const language of Object.keys(exportShareTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], exportShareTranslations[language]);


const presentationUiTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "Create a presentation":"Ƙirƙiri gabatarwa",
    "Build an editable slide deck with lecturer presenter notes and a selected visual style.":"Ƙirƙiri gabatarwar zane-zane da za a iya gyarawa, tare da bayanan jagorar malami da salon gani da aka zaɓa.",
    "Number of slides":"Adadin shafukan gabatarwa",
    "6 slides":"Shafuka 6","8 slides":"Shafuka 8","10 slides":"Shafuka 10","12 slides":"Shafuka 12",
    "Presentation style":"Salon gabatarwa","University professional":"Salon jami'a na ƙwararru","Minimal and clean":"Mai sauƙi kuma tsaf","Visual and engaging":"Mai jan hankali ta fuskar gani",
    "Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.":"Kowane shafi yana da bayanan jagora ga malami a cikin PowerPoint da za a iya gyarawa. Ana saka bayanan jami'a da na malami daga bayanan martabarka.",
    "Build a complete teaching pack":"Ƙirƙiri cikakken kunshin koyarwa",
    "Research → lesson → notes → assessment → marking guide":"Bincike → darasi → bayanan lacca → tantancewa → jagorar maki"
  },
  ar: {
    "Create a presentation":"إنشاء عرض تقديمي",
    "Build an editable slide deck with lecturer presenter notes and a selected visual style.":"أنشئ عرض شرائح قابلاً للتحرير مع ملاحظات للمحاضر ونمط بصري محدد.",
    "Number of slides":"عدد الشرائح",
    "6 slides":"6 شرائح","8 slides":"8 شرائح","10 slides":"10 شرائح","12 slides":"12 شريحة",
    "Presentation style":"نمط العرض","University professional":"أكاديمي احترافي","Minimal and clean":"بسيط ونظيف","Visual and engaging":"مرئي وجذاب",
    "Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.":"تتضمن كل شريحة ملاحظات خاصة بالمحاضر داخل ملف PowerPoint القابل للتحرير. تُضاف بيانات المؤسسة والمحاضر من ملفك الأكاديمي.",
    "Build a complete teaching pack":"إنشاء حزمة تدريس متكاملة",
    "Research → lesson → notes → assessment → marking guide":"بحث ← درس ← ملاحظات ← تقييم ← دليل التصحيح"
  },
  es: {
    "Create a presentation":"Crear una presentación",
    "Build an editable slide deck with lecturer presenter notes and a selected visual style.":"Crea una presentación editable con notas para el docente y un estilo visual elegido.",
    "Number of slides":"Número de diapositivas",
    "6 slides":"6 diapositivas","8 slides":"8 diapositivas","10 slides":"10 diapositivas","12 slides":"12 diapositivas",
    "Presentation style":"Estilo de presentación","University professional":"Académico profesional","Minimal and clean":"Minimalista y limpio","Visual and engaging":"Visual y atractivo",
    "Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.":"Cada diapositiva incluye notas para el docente en el PowerPoint editable. Los datos de la institución y del docente se añaden desde tu perfil académico.",
    "Build a complete teaching pack":"Crear un paquete docente completo",
    "Research → lesson → notes → assessment → marking guide":"Investigación → lección → apuntes → evaluación → guía de calificación"
  },
  fr: {
    "Create a presentation":"Créer une présentation",
    "Build an editable slide deck with lecturer presenter notes and a selected visual style.":"Créez un diaporama modifiable avec des notes pour l’enseignant et un style visuel choisi.",
    "Number of slides":"Nombre de diapositives",
    "6 slides":"6 diapositives","8 slides":"8 diapositives","10 slides":"10 diapositives","12 slides":"12 diapositives",
    "Presentation style":"Style de présentation","University professional":"Universitaire professionnel","Minimal and clean":"Minimaliste et épuré","Visual and engaging":"Visuel et attrayant",
    "Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.":"Chaque diapositive comprend des notes destinées à l’enseignant dans le PowerPoint modifiable. Les informations de l’établissement et de l’enseignant proviennent de votre profil académique.",
    "Build a complete teaching pack":"Créer un dossier pédagogique complet",
    "Research → lesson → notes → assessment → marking guide":"Recherche → cours → notes → évaluation → barème"
  },
  zh: {
    "Create a presentation":"创建演示文稿",
    "Build an editable slide deck with lecturer presenter notes and a selected visual style.":"创建可编辑的幻灯片，并附带讲师备注和所选视觉风格。",
    "Number of slides":"幻灯片数量",
    "6 slides":"6 张幻灯片","8 slides":"8 张幻灯片","10 slides":"10 张幻灯片","12 slides":"12 张幻灯片",
    "Presentation style":"演示风格","University professional":"专业学术风格","Minimal and clean":"简约整洁","Visual and engaging":"生动且吸引人",
    "Each slide includes lecturer-facing presenter notes in the editable PowerPoint. Your institution and lecturer details are added from your academic profile.":"每张幻灯片都在可编辑的 PowerPoint 中包含讲师备注。机构和讲师信息将从您的学术档案中添加。",
    "Build a complete teaching pack":"创建完整教学资料包",
    "Research → lesson → notes → assessment → marking guide":"研究 → 课程 → 讲义 → 评估 → 评分指南"
  }
};
for (const language of Object.keys(presentationUiTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], presentationUiTranslations[language]);


const exportDeviceGuideTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "Multi-page A4 handout · Ready to print or share":"Takardar A4 mai shafuka da yawa · A shirye take don bugawa ko rabawa",
    "Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"An shirya takardar PDF mai shafuka da yawa. Danna alamar rabawa don aika ta zuwa WhatsApp ko wata manhaja.",
    "Exporting PDF and PowerPoint":"Fitar da PDF da PowerPoint",
    "Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.":"Zaɓi PDF don takarda mai shafuka, ko PowerPoint don slides da za a iya gyarawa.",
    "Android phones and tablets":"Wayoyin Android da allunan",
    "Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.":"Buɗe Files ko Downloads ka taɓa fayil ɗin .pdf. Ya kamata ya buɗe a manhajar karanta PDF.",
    "Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.":"Buɗe Downloads ka taɓa fayil ɗin .pptx, sannan ka zaɓi Microsoft PowerPoint ko WPS Office.",
    "iPhone and iPad":"iPhone da iPad",
    "Open Files, choose Downloads and tap the PDF to read its pages.":"Buɗe Files, zaɓi Downloads sannan ka taɓa PDF don karanta shafukansa.",
    "Open the .pptx file from Files with Microsoft PowerPoint or Keynote.":"Buɗe fayil ɗin .pptx daga Files da Microsoft PowerPoint ko Keynote.",
    "Windows PCs":"Kwamfutocin Windows",
    "Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.":"Buɗe Downloads ka danna PDF sau biyu. Microsoft Edge ko Adobe Acrobat na iya buɗe shi.",
    "Open Downloads and double-click the .pptx file to launch PowerPoint.":"Buɗe Downloads ka danna fayil ɗin .pptx sau biyu don buɗe PowerPoint.",
    "Mac computers":"Kwamfutocin Mac",
    "Open Downloads and double-click the PDF to view it in Preview.":"Buɗe Downloads ka danna PDF sau biyu don duba shi a Preview.",
    "Open the .pptx file with Microsoft PowerPoint or Keynote.":"Buɗe fayil ɗin .pptx da Microsoft PowerPoint ko Keynote.",
    "Share directly from LECTURENEX":"Raba kai tsaye daga LECTURENEX",
    "After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.":"Bayan fitarwa, taɓa alamar rabawa a saƙon nasara sannan ka zaɓi WhatsApp, imel ko wata manhaja a na'urarka.",
    "If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.":"Idan PDF ba shi da shafuka ko ya bayyana babu komai, kada ka aika shi. Koma LECTURENEX ka sake fitar da shi."
  },
  ar: {
    "Multi-page A4 handout · Ready to print or share":"مذكرة A4 متعددة الصفحات · جاهزة للطباعة أو المشاركة",
    "Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"أصبحت مذكرة PDF متعددة الصفحات جاهزة. اضغط على أيقونة المشاركة لإرسالها إلى WhatsApp أو تطبيق آخر.",
    "Exporting PDF and PowerPoint":"تصدير PDF وPowerPoint",
    "Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.":"اختر PDF للحصول على مذكرة متعددة الصفحات، أو PowerPoint لشرائح تعليمية قابلة للتعديل.",
    "Android phones and tablets":"هواتف وأجهزة Android اللوحية",
    "Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.":"افتح تطبيق الملفات أو التنزيلات واضغط على ملف PDF لفتحه في قارئ PDF.",
    "Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.":"افتح التنزيلات واضغط على ملف PPTX، ثم اختر Microsoft PowerPoint أو WPS Office.",
    "iPhone and iPad":"أجهزة iPhone وiPad",
    "Open Files, choose Downloads and tap the PDF to read its pages.":"افتح الملفات، واختر التنزيلات، ثم اضغط على ملف PDF لقراءة صفحاته.",
    "Open the .pptx file from Files with Microsoft PowerPoint or Keynote.":"افتح ملف PPTX من تطبيق الملفات باستخدام Microsoft PowerPoint أو Keynote.",
    "Windows PCs":"أجهزة Windows",
    "Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.":"افتح التنزيلات وانقر مرتين على PDF. يمكنك عرضه باستخدام Microsoft Edge أو Adobe Acrobat.",
    "Open Downloads and double-click the .pptx file to launch PowerPoint.":"افتح التنزيلات وانقر مرتين على ملف PPTX لتشغيل PowerPoint.",
    "Mac computers":"أجهزة Mac",
    "Open Downloads and double-click the PDF to view it in Preview.":"افتح التنزيلات وانقر مرتين على PDF لعرضه في Preview.",
    "Open the .pptx file with Microsoft PowerPoint or Keynote.":"افتح ملف PPTX باستخدام Microsoft PowerPoint أو Keynote.",
    "Share directly from LECTURENEX":"المشاركة مباشرةً من LECTURENEX",
    "After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.":"بعد التصدير، اضغط على أيقونة المشاركة في رسالة النجاح واختر WhatsApp أو البريد الإلكتروني أو تطبيقًا آخر على جهازك.",
    "If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.":"إذا لم يحتوِ ملف PDF على صفحات أو بدا فارغًا، فلا ترسله. ارجع إلى LECTURENEX وأعد تصديره."
  },
  es: {
    "Multi-page A4 handout · Ready to print or share":"Documento A4 de varias páginas · Listo para imprimir o compartir",
    "Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Tu documento PDF de varias páginas está listo. Toca el icono de compartir para enviarlo a WhatsApp u otra aplicación.",
    "Exporting PDF and PowerPoint":"Exportar PDF y PowerPoint",
    "Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.":"Elige PDF para un documento paginado o PowerPoint para diapositivas editables.",
    "Android phones and tablets":"Teléfonos y tabletas Android",
    "Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.":"Abre Archivos o Descargas y toca el archivo PDF. Debería abrirse en tu lector de PDF.",
    "Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.":"Abre Descargas y toca el archivo PPTX; después elige Microsoft PowerPoint o WPS Office.",
    "iPhone and iPad":"iPhone y iPad",
    "Open Files, choose Downloads and tap the PDF to read its pages.":"Abre Archivos, entra en Descargas y toca el PDF para leer sus páginas.",
    "Open the .pptx file from Files with Microsoft PowerPoint or Keynote.":"Abre el archivo PPTX desde Archivos con Microsoft PowerPoint o Keynote.",
    "Windows PCs":"Ordenadores Windows",
    "Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.":"Abre Descargas y haz doble clic en el PDF. Puedes verlo con Microsoft Edge o Adobe Acrobat.",
    "Open Downloads and double-click the .pptx file to launch PowerPoint.":"Abre Descargas y haz doble clic en el archivo PPTX para iniciar PowerPoint.",
    "Mac computers":"Ordenadores Mac",
    "Open Downloads and double-click the PDF to view it in Preview.":"Abre Descargas y haz doble clic en el PDF para verlo en Vista Previa.",
    "Open the .pptx file with Microsoft PowerPoint or Keynote.":"Abre el archivo PPTX con Microsoft PowerPoint o Keynote.",
    "Share directly from LECTURENEX":"Compartir directamente desde LECTURENEX",
    "After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.":"Después de exportar, toca el icono de compartir del mensaje de confirmación y elige WhatsApp, correo u otra aplicación de tu dispositivo.",
    "If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.":"Si el PDF no tiene páginas o aparece en blanco, no lo envíes. Vuelve a LECTURENEX y expórtalo de nuevo."
  },
  fr: {
    "Multi-page A4 handout · Ready to print or share":"Document A4 de plusieurs pages · Prêt à imprimer ou partager",
    "Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Votre document PDF de plusieurs pages est prêt. Touchez l’icône de partage pour l’envoyer vers WhatsApp ou une autre application.",
    "Exporting PDF and PowerPoint":"Exporter en PDF et PowerPoint",
    "Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.":"Choisissez le PDF pour un document paginé ou PowerPoint pour des diapositives modifiables.",
    "Android phones and tablets":"Téléphones et tablettes Android",
    "Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.":"Ouvrez Fichiers ou Téléchargements et touchez le fichier PDF. Il doit s’ouvrir dans votre lecteur PDF.",
    "Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.":"Ouvrez Téléchargements et touchez le fichier PPTX, puis choisissez Microsoft PowerPoint ou WPS Office.",
    "iPhone and iPad":"iPhone et iPad",
    "Open Files, choose Downloads and tap the PDF to read its pages.":"Ouvrez Fichiers, choisissez Téléchargements et touchez le PDF pour lire ses pages.",
    "Open the .pptx file from Files with Microsoft PowerPoint or Keynote.":"Ouvrez le fichier PPTX depuis Fichiers avec Microsoft PowerPoint ou Keynote.",
    "Windows PCs":"Ordinateurs Windows",
    "Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.":"Ouvrez Téléchargements et double-cliquez sur le PDF. Microsoft Edge ou Adobe Acrobat peut l’afficher.",
    "Open Downloads and double-click the .pptx file to launch PowerPoint.":"Ouvrez Téléchargements et double-cliquez sur le fichier PPTX pour lancer PowerPoint.",
    "Mac computers":"Ordinateurs Mac",
    "Open Downloads and double-click the PDF to view it in Preview.":"Ouvrez Téléchargements et double-cliquez sur le PDF pour le voir dans Aperçu.",
    "Open the .pptx file with Microsoft PowerPoint or Keynote.":"Ouvrez le fichier PPTX avec Microsoft PowerPoint ou Keynote.",
    "Share directly from LECTURENEX":"Partager directement depuis LECTURENEX",
    "After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.":"Après l’exportation, touchez l’icône de partage dans le message de confirmation et choisissez WhatsApp, votre messagerie ou une autre application.",
    "If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.":"Si le PDF ne contient aucune page ou semble vide, ne l’envoyez pas. Revenez dans LECTURENEX et relancez l’exportation."
  },
  zh: {
    "Multi-page A4 handout · Ready to print or share":"多页 A4 讲义 · 可打印或分享",
    "Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"多页 PDF 讲义已准备就绪。点击分享图标即可发送到 WhatsApp 或其他应用。",
    "Exporting PDF and PowerPoint":"导出 PDF 和 PowerPoint",
    "Choose PDF for a page-by-page handout, or PowerPoint for editable teaching slides.":"选择 PDF 获取分页讲义，或选择 PowerPoint 获取可编辑的教学幻灯片。",
    "Android phones and tablets":"Android 手机和平板电脑",
    "Open Files or Downloads and tap the .pdf file. It should open in your PDF viewer.":"打开“文件”或“下载”，点击 PDF 文件。它应在 PDF 阅读器中打开。",
    "Open Downloads and tap the .pptx file, then choose Microsoft PowerPoint or WPS Office.":"打开“下载”，点击 PPTX 文件，然后选择 Microsoft PowerPoint 或 WPS Office。",
    "iPhone and iPad":"iPhone 和 iPad",
    "Open Files, choose Downloads and tap the PDF to read its pages.":"打开“文件”，进入“下载”，点击 PDF 阅读其中的页面。",
    "Open the .pptx file from Files with Microsoft PowerPoint or Keynote.":"在“文件”中使用 Microsoft PowerPoint 或 Keynote 打开 PPTX 文件。",
    "Windows PCs":"Windows 电脑",
    "Open Downloads and double-click the PDF. Microsoft Edge or Adobe Acrobat can display it.":"打开“下载”并双击 PDF。可使用 Microsoft Edge 或 Adobe Acrobat 查看。",
    "Open Downloads and double-click the .pptx file to launch PowerPoint.":"打开“下载”并双击 PPTX 文件以启动 PowerPoint。",
    "Mac computers":"Mac 电脑",
    "Open Downloads and double-click the PDF to view it in Preview.":"打开“下载”并双击 PDF，在“预览”中查看。",
    "Open the .pptx file with Microsoft PowerPoint or Keynote.":"使用 Microsoft PowerPoint 或 Keynote 打开 PPTX 文件。",
    "Share directly from LECTURENEX":"直接从 LECTURENEX 分享",
    "After export, tap the share icon in the success message and select WhatsApp, email or another app on your device.":"导出后，点击成功提示中的分享图标，然后选择 WhatsApp、邮件或设备上的其他应用。",
    "If a PDF has no pages or looks blank, do not send it. Return to LECTURENEX and export it again.":"如果 PDF 没有页面或显示为空白，请勿发送。返回 LECTURENEX 并重新导出。"
  }
};
for (const language of Object.keys(exportDeviceGuideTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], exportDeviceGuideTranslations[language]);


const workspaceCapacityTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "YOUR PRIVATE LIBRARY":"MA'AIYARKA TA KAI",
    "Saved library":"Takardun da aka ajiye",
    "Library storage":"Ma'ajiyar takardu",
    "Active workflows":"Ayyukan da ke gudana",
    "Saved documents":"Takardun da aka ajiye",
    "documents":"takardu",
    "of":"daga",
    "Page":"Shafi",
    "Your saved work is never automatically deleted.":"Ba za a taɓa share ayyukan da ka ajiye kai tsaye ba.",
    "Workspace capacity will appear when your account syncs.":"Ƙarfin wurin aikinka zai bayyana idan asusunka ya daidaita.",
    "No saved work matches that search.":"Babu aikin da aka ajiye da ya dace da wannan binciken.",
    "Approximate text and structured document content":"Kiyasin rubutu da tsarin bayanan takardu",
    "Your saved documents remain in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.":"Takardunka za su kasance a ma'ajiyarka har sai ka share su. Sabar ce ke aiwatar da iyakokin takardu da ajiya; buƙatun AI da suka gaza ba sa cin bashi.",
    "Capacity controls that protect your saved academic work":"Iyakoki da ke kare ayyukan iliminka da aka ajiye",
    "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.":"Ma'ajiyarka ta kai iyakar takardu. Share takardar da ba ka buƙata ko duba Tsare-tsare da Amfani don ƙarin wuri.",
    "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.":"Ma'ajiyarka ta kai iyakar ajiya. Share tsofaffin takardu ko duba Tsare-tsare da Amfani don ƙarin wuri.",
    "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.":"Ka kai iyakar ayyukan da za su iya gudana. Kammala ko dakatar da wani aiki kafin fara wani."
  },
  ar: {
    "YOUR PRIVATE LIBRARY":"مكتبتك الخاصة",
    "Saved library":"المستندات المحفوظة",
    "Library storage":"مساحة المكتبة",
    "Active workflows":"مسارات العمل النشطة",
    "Saved documents":"المستندات المحفوظة",
    "documents":"مستندات",
    "of":"من",
    "Page":"صفحة",
    "Your saved work is never automatically deleted.":"لن تُحذف أعمالك المحفوظة تلقائياً أبداً.",
    "Workspace capacity will appear when your account syncs.":"ستظهر سعة مساحة العمل بعد مزامنة حسابك.",
    "No saved work matches that search.":"لا توجد أعمال محفوظة تطابق هذا البحث.",
    "Approximate text and structured document content":"الحجم التقريبي للنصوص ومحتوى المستندات المنظم",
    "Your saved documents remain in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.":"تبقى مستنداتك في المكتبة حتى تحذفها. يفرض الخادم حدود المستندات والتخزين؛ ولا تُحتسب طلبات الذكاء الاصطناعي الفاشلة كعمليات إنشاء ناجحة.",
    "Capacity controls that protect your saved academic work":"حدود تحمي أعمالك الأكاديمية المحفوظة",
    "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.":"وصلت مكتبتك إلى حد المستندات. احذف مستنداً لا تحتاج إليه أو راجع الخطط والاستخدام للحصول على سعة إضافية.",
    "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.":"وصلت مكتبتك إلى حد التخزين. احذف مستندات قديمة أو راجع الخطط والاستخدام للحصول على سعة إضافية.",
    "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.":"وصلت إلى حد مسارات العمل النشطة في خطتك. أكمل مساراً حالياً أو أوقفه مؤقتاً قبل بدء مسار آخر."
  },
  es: {
    "YOUR PRIVATE LIBRARY":"TU BIBLIOTECA PRIVADA",
    "Saved library":"Biblioteca guardada",
    "Library storage":"Almacenamiento de biblioteca",
    "Active workflows":"Flujos de trabajo activos",
    "Saved documents":"Documentos guardados",
    "documents":"documentos",
    "of":"de",
    "Page":"Página",
    "Your saved work is never automatically deleted.":"Tus trabajos guardados nunca se eliminan automáticamente.",
    "Workspace capacity will appear when your account syncs.":"La capacidad del espacio de trabajo aparecerá cuando se sincronice tu cuenta.",
    "No saved work matches that search.":"Ningún trabajo guardado coincide con esa búsqueda.",
    "Approximate text and structured document content":"Contenido aproximado de texto y documentos estructurados",
    "Your saved documents remain in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.":"Tus documentos permanecen en la biblioteca hasta que los elimines. El servidor aplica los límites de documentos y almacenamiento; las solicitudes de IA fallidas no cuentan como generaciones exitosas.",
    "Capacity controls that protect your saved academic work":"Límites que protegen tu trabajo académico guardado",
    "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.":"Tu biblioteca alcanzó el límite de documentos. Elimina uno que ya no necesites o consulta Planes y uso para obtener más capacidad.",
    "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.":"Tu biblioteca alcanzó el límite de almacenamiento. Elimina documentos antiguos o consulta Planes y uso para obtener más capacidad.",
    "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.":"Alcanzaste el límite de flujos activos de tu plan. Completa o pausa uno antes de iniciar otro."
  },
  fr: {
    "YOUR PRIVATE LIBRARY":"VOTRE BIBLIOTHÈQUE PRIVÉE",
    "Saved library":"Bibliothèque enregistrée",
    "Library storage":"Stockage de la bibliothèque",
    "Active workflows":"Flux de travail actifs",
    "Saved documents":"Documents enregistrés",
    "documents":"documents",
    "of":"sur",
    "Page":"Page",
    "Your saved work is never automatically deleted.":"Vos travaux enregistrés ne sont jamais supprimés automatiquement.",
    "Workspace capacity will appear when your account syncs.":"La capacité de l’espace de travail apparaîtra après la synchronisation du compte.",
    "No saved work matches that search.":"Aucun travail enregistré ne correspond à cette recherche.",
    "Approximate text and structured document content":"Volume approximatif du texte et des documents structurés",
    "Your saved documents remain in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.":"Vos documents restent dans votre bibliothèque jusqu’à leur suppression. Le serveur applique les limites de documents et de stockage ; les requêtes IA échouées ne comptent pas comme des générations réussies.",
    "Capacity controls that protect your saved academic work":"Des limites qui protègent vos travaux universitaires enregistrés",
    "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.":"Votre bibliothèque a atteint sa limite de documents. Supprimez un document inutile ou consultez Offres et utilisation pour obtenir plus de capacité.",
    "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.":"Votre bibliothèque a atteint sa limite de stockage. Supprimez des documents anciens ou consultez Offres et utilisation.",
    "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.":"Vous avez atteint la limite de flux actifs de votre offre. Terminez ou mettez en pause un flux avant d’en démarrer un autre."
  },
  zh: {
    "YOUR PRIVATE LIBRARY":"您的私人资料库",
    "Saved library":"已保存资料",
    "Library storage":"资料库存储空间",
    "Active workflows":"进行中的工作流",
    "Saved documents":"已保存文档",
    "documents":"份文档",
    "of":"共",
    "Page":"第",
    "Your saved work is never automatically deleted.":"已保存的内容不会自动删除。",
    "Workspace capacity will appear when your account syncs.":"账户同步后将显示工作区容量。",
    "No saved work matches that search.":"没有找到匹配的已保存内容。",
    "Approximate text and structured document content":"文本和结构化文档内容的估算大小",
    "Your saved documents remain in your library until you delete them. The server enforces your document and storage limits; failed AI requests are not counted as successful generations.":"已保存文档会一直保留在资料库中，直到您主动删除。服务器会执行文档数量和存储限制；失败的 AI 请求不会计为成功生成。",
    "Capacity controls that protect your saved academic work":"保护已保存学术资料的容量限制",
    "Your saved library has reached its document limit. Remove a document you no longer need or review Plans & Usage for more capacity.":"资料库已达到文档数量上限。请删除不再需要的文档，或查看方案与用量以获取更多容量。",
    "Your saved library has reached its storage allowance. Remove older documents or review Plans & Usage for more capacity.":"资料库已达到存储空间上限。请删除较旧文档，或查看方案与用量。",
    "You have reached the active workflow limit for your current plan. Complete or pause an existing workflow before starting another.":"当前方案的活动工作流数量已达上限。请先完成或暂停现有工作流，再创建新的工作流。"
  }
};
for (const language of Object.keys(workspaceCapacityTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], workspaceCapacityTranslations[language]);


const platformCapacityTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {"LECTURENEX is temporarily at its saved-work capacity. Please try again later.":"LECTURENEX ya kai iyakar ajiyar bayanai na ɗan lokaci. Da fatan za a sake gwadawa daga baya."},
  ar: {"LECTURENEX is temporarily at its saved-work capacity. Please try again later.":"وصل LECTURENEX مؤقتاً إلى الحد المسموح لحفظ البيانات. يُرجى المحاولة مرة أخرى لاحقاً."},
  es: {"LECTURENEX is temporarily at its saved-work capacity. Please try again later.":"LECTURENEX alcanzó temporalmente su capacidad de almacenamiento. Inténtalo de nuevo más tarde."},
  fr: {"LECTURENEX is temporarily at its saved-work capacity. Please try again later.":"LECTURENEX a temporairement atteint sa capacité de stockage. Veuillez réessayer plus tard."},
  zh: {"LECTURENEX is temporarily at its saved-work capacity. Please try again later.":"LECTURENEX 暂时达到可用存储容量上限，请稍后重试。"}
};
for (const language of Object.keys(platformCapacityTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], platformCapacityTranslations[language]);


const cachedDocumentTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {"cached documents":"takardun da aka adana a na'ura"},
  ar: {"cached documents":"مستندات مخزنة على الجهاز"},
  es: {"cached documents":"documentos en caché"},
  fr: {"cached documents":"documents en cache"},
  zh: {"cached documents":"份缓存文档"}
};
for (const language of Object.keys(cachedDocumentTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], cachedDocumentTranslations[language]);

const restoredContextHelpTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "A simple way to begin":"Hanya mai sauƙi ta farawa",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.":"Zaɓi aiki guda da za ka shirya, ko ƙara darasi da farko idan ka fi son tsara koyarwarka bisa darussa.",
    "Keep related work together":"Ajiye ayyuka masu alaƙa tare",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.":"Ƙirƙiri darasi da sunansa da lambar darasi idan kana da ita. Za ka iya haɗa sabbin kayan koyarwa da shi yayin ƙirƙirarsu.",
    "Make the output fit its audience":"Daidaita abin da aka ƙirƙira da masu sauraro",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.":"Zaɓi Student Edition don kayan ɗalibai ko Lecturer Edition don jagorar koyarwa ta sirri. Duba sakamakon kafin rabawa.",
    "Your saved academic work":"Ayyukan ilimi da ka ajiye",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.":"Takardun da aka kammala suna bayyana a nan. Nemo ta take, buɗe takarda don gyarawa, ko fitar da kwafi idan ka shirya.",
    "What works offline":"Abin da ke aiki ba tare da intanet ba",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.":"Gajerun bayanai da saitunan ayyukan da ba a gama ba suna nan a wannan na'ura. Ƙirƙirar AI da canje-canjen gajimare suna buƙatar intanet.",
    "Your update history":"Tarihin sabuntawarka",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.":"Sanarwar cikin manhaja suna nan. Sanarwar burauza zaɓi ne, kuma tana farawa ne bayan ka zaɓi Kunna ka ba da izini.",
    "More help":"Ƙarin taimako"
  },
  ar: {
    "A simple way to begin":"طريقة بسيطة للبدء",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.":"اختر مهمة واحدة لإعدادها، أو أضف مقرراً أولاً إذا كنت تفضّل تنظيم التدريس حسب المقرر.",
    "Keep related work together":"اجمع الأعمال المرتبطة معاً",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.":"أنشئ مقرراً بعنوانه ورمزه الاختياري. يمكنك ربط المواد التعليمية الجديدة به عند إنشائها.",
    "Make the output fit its audience":"اجعل المحتوى مناسباً لجمهوره",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.":"اختر إصدار الطالب للمواد الموجهة للطلاب أو إصدار المحاضر لإرشادات التدريس الخاصة. راجع النتيجة قبل مشاركتها.",
    "Your saved academic work":"أعمالك الأكاديمية المحفوظة",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.":"تظهر المستندات المكتملة هنا. ابحث بالعنوان، أو افتح مستنداً لتعديله، أو صدّر نسخة عندما تكون مستعداً.",
    "What works offline":"ما الذي يعمل دون اتصال",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.":"تبقى الملاحظات السريعة وإعدادات المهام غير المكتملة على هذا الجهاز. يتطلب إنشاء المحتوى بالذكاء الاصطناعي وتحديثات السحابة اتصالاً بالإنترنت.",
    "Your update history":"سجل تحديثاتك",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.":"تبقى إشعارات التطبيق هنا. إشعارات المتصفح اختيارية ولا تبدأ إلا بعد اختيار التفعيل ومنح الإذن.",
    "More help":"مزيد من المساعدة"
  },
  es: {
    "A simple way to begin":"Una forma sencilla de empezar",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.":"Elige una tarea para preparar o añade primero una asignatura si prefieres organizar tu docencia por materia.",
    "Keep related work together":"Mantén unido el trabajo relacionado",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.":"Crea una asignatura con su título y, si quieres, su código. Puedes vincularle nuevos materiales docentes cuando los crees.",
    "Make the output fit its audience":"Adapta el contenido a su público",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.":"Elige Student Edition para materiales dirigidos al alumnado o Lecturer Edition para orientación docente privada. Revisa el resultado antes de compartirlo.",
    "Your saved academic work":"Tu trabajo académico guardado",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.":"Aquí aparecen los documentos terminados. Busca por título, abre un documento para editarlo o exporta una copia cuando quieras.",
    "What works offline":"Qué funciona sin conexión",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.":"Las notas rápidas y la configuración de tareas sin terminar permanecen en este dispositivo. La generación con IA y los cambios en la nube requieren conexión a internet.",
    "Your update history":"Tu historial de actualizaciones",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.":"Las notificaciones de la aplicación permanecen aquí. Las notificaciones push del navegador son opcionales y solo se activan cuando eliges Habilitar y concedes permiso.",
    "More help":"Más ayuda"
  },
  fr: {
    "A simple way to begin":"Une façon simple de commencer",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.":"Choisissez une tâche à préparer ou ajoutez d’abord un cours si vous préférez organiser votre enseignement par matière.",
    "Keep related work together":"Regroupez les travaux associés",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.":"Créez un cours avec son titre et, si vous le souhaitez, son code. Vous pourrez y associer les nouveaux supports pédagogiques au moment de leur création.",
    "Make the output fit its audience":"Adaptez le contenu à son public",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.":"Choisissez Student Edition pour les supports destinés aux étudiants ou Lecturer Edition pour les conseils pédagogiques privés. Vérifiez le résultat avant de le partager.",
    "Your saved academic work":"Vos travaux universitaires enregistrés",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.":"Les documents terminés apparaissent ici. Recherchez par titre, ouvrez un document pour le modifier ou exportez-en une copie lorsque vous êtes prêt.",
    "What works offline":"Fonctionnement hors connexion",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.":"Les notes rapides et les paramètres des tâches inachevées restent sur cet appareil. La génération par IA et les modifications dans le cloud nécessitent une connexion Internet.",
    "Your update history":"Votre historique des mises à jour",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.":"Les notifications de l’application restent ici. Les notifications push du navigateur sont facultatives et ne commencent qu’après votre activation et l’octroi de l’autorisation.",
    "More help":"Plus d’aide"
  },
  zh: {
    "A simple way to begin":"轻松开始",
    "Choose one task to prepare, or add a course first if you prefer to organise your teaching by subject.":"选择一项任务开始准备；如果你更喜欢按课程组织教学，也可以先添加课程。",
    "Keep related work together":"集中管理相关工作",
    "Create a course with its title and optional course code. You can connect new teaching materials to it when you create them.":"创建课程并填写课程名称和可选课程代码。创建新的教学材料时，可以将其关联到该课程。",
    "Make the output fit its audience":"让内容适合目标受众",
    "Choose Student Edition for student-facing material or Lecturer Edition for private teaching guidance. Review the result before sharing it.":"面向学生的材料请选择 Student Edition；私人教学指导请选择 Lecturer Edition。分享前请先检查生成结果。",
    "Your saved academic work":"已保存的学术资料",
    "Completed documents appear here. Search by title, open a document to edit it, or export a copy when you are ready.":"已完成的文档会显示在这里。你可以按标题搜索、打开文档进行编辑，或在准备好后导出副本。",
    "What works offline":"离线可用功能",
    "Quick notes and unfinished task settings stay on this device. AI generation and cloud changes need an internet connection.":"快速笔记和未完成任务的设置会保存在此设备上。AI 生成和云端更改需要互联网连接。",
    "Your update history":"更新记录",
    "In-app notifications stay here. Browser push is optional and only starts after you choose Enable and grant permission.":"应用内通知会保留在这里。浏览器推送通知为可选功能，只有在你选择启用并授予权限后才会启动。",
    "More help":"更多帮助"
  }
};
for (const language of Object.keys(restoredContextHelpTranslations) as Array<Exclude<UiLanguage,"en">>) {
  Object.assign(dictionaries[language], restoredContextHelpTranslations[language]);
}

export function translateUiText(value:string,language:UiLanguage):string { return language === "en" ? value : dictionaries[language][value] ?? value; }

const addedUiTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"Guidance & insights":"Jagora da shawarwari","A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.":"Jagora mai sauƙi mataki-mataki don ƙirƙira, ajiyewa, fitarwa da rabawa ayyukan iliminka.","Start creating":"Fara ƙirƙira","Set up your workspace":"Shirya shafin aikinka","Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.":"Cika bayanan malaminka kuma ƙara darussan da kake koyarwa. Wannan yana taimaka wa LECTURENEX tsara ayyukanka.","Create academic work":"Ƙirƙiri aikin ilimi","Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.":"Buɗe Ƙirƙira, zaɓi tsarin darasi, bayanan lacca ko tantancewa, sannan shigar da darasi, maudu'i da umarni.","Review and save":"Duba kuma ajiye","Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.":"Karanta abin da aka ƙirƙira, gyara idan ya dace, sannan ajiye shi. Takardunka suna cikin Ma'ajiyata.","Export and share":"Fitarwa da rabawa","Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.":"Buɗe Fitarwa ka zaɓi PowerPoint don gyara ko PDF don bugawa. Bayan an shirya fayil ɗin, danna alamar rabawa don buɗe manhajojin wayarka.","LECTURENEX LEARNING CENTRE":"CIBIYAR KOYON LECTURENEX","ON YOUR PHONE":"A WAYARKA","Opening and sharing PowerPoint":"Buɗe da raba PowerPoint","Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.":"Android na iya sauke fayil .pptx maimakon buɗe shi kai tsaye. Wannan al'ada ce. Sanya Microsoft PowerPoint ko WPS Office don buɗewa da gyarawa a wayarka.","To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.":"Don aika wa wani, fitar da gabatarwar, danna alamar rabawa a saƙon, sannan zaɓi WhatsApp, Gmail ko wata manhaja. Aika shi a matsayin takarda.","PDF handouts":"Takardun PDF","PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.":"PDF ya fi dacewa da bugawa da rabawa. Yana iya buɗewa a burauza ko manhajar PDF; duka al'ada ne.","PowerPoint presentations":"Gabatarwar PowerPoint","PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.":"Ana iya gyara PowerPoint. Idan mai sarrafa fayil ɗin wayarka bai buɗe shi ba, zaɓi PowerPoint ko WPS Office, ko raba fayil ɗin zuwa ɗaya daga cikinsu.","Your library and offline work":"Ma'ajiyarka da aikin ba tare da intanet ba","Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.":"Yi amfani da Ma'ajiyata don takardun ilimi. Rubutun offline suna kan wayarka; ƙirƙirar AI da daidaita bayanai suna buƙatar intanet.","Back to home":"Komawa gida","Open my library":"Buɗe ma'ajiyata","Preparing your PowerPoint presentation…":"Ana shirya gabatarwar PowerPoint…","Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.":"An shirya PowerPoint ɗinka. Danna alamar rabawa don aika shi ta WhatsApp ko wata manhaja.","Preparing your PDF handout…":"Ana shirya takardar PDF…","Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"An shirya takardar PDF mai shafuka da yawa. Danna alamar rabawa don aika ta ta WhatsApp ko wata manhaja.","This browser cannot open the phone share menu. Your file is still saved in Downloads.":"Wannan burauzar ba ta iya buɗe menu na rabawa. Fayil ɗinka yana cikin Downloads.","This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.":"Wannan burauzar ba ta iya haɗa fayil ɗin da menu na rabawa. Buɗe Downloads ka zaɓi Share ko Open with.","The phone could not open its share menu. Your file is still saved in Downloads.":"Wayar ba ta iya buɗe menu na rabawa. Fayil ɗinka yana cikin Downloads.","Your file was shared with the app you selected.":"An raba fayil ɗin da manhajar da ka zaɓa."},"ar":{"Guidance & insights":"الإرشادات والنصائح","A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.":"دليل بسيط خطوة بخطوة لإنشاء أعمالك الأكاديمية وحفظها وتصديرها ومشاركتها.","Start creating":"ابدأ الإنشاء","Set up your workspace":"إعداد مساحة العمل","Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.":"أكمل ملفك الأكاديمي وأضف المقررات التي تدرّسها لتنظيم أعمالك.","Create academic work":"إنشاء عمل أكاديمي","Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.":"افتح الإنشاء واختر خطة درس أو ملاحظات محاضرة أو تقييماً، ثم أدخل المقرر والموضوع والتعليمات.","Review and save":"راجع واحفظ","Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.":"راجع المحتوى الذي تم إنشاؤه وصححه واحفظه في مكتبتي للعودة إليه لاحقاً.","Export and share":"تصدير ومشاركة","Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.":"افتح التصدير واختر PowerPoint للشرائح القابلة للتعديل أو PDF للطباعة. بعد تجهيز الملف اضغط أيقونة المشاركة لفتح تطبيقات جهازك.","LECTURENEX LEARNING CENTRE":"مركز تعلم LECTURENEX","ON YOUR PHONE":"على هاتفك","Opening and sharing PowerPoint":"فتح ومشاركة PowerPoint","Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.":"قد يقوم Android بتنزيل ملف .pptx بدلاً من فتحه تلقائياً. هذا طبيعي. ثبّت Microsoft PowerPoint أو WPS Office لفتح العرض وتعديله على هاتفك.","To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.":"لإرساله، صدّر العرض واضغط أيقونة المشاركة في الإشعار، ثم اختر WhatsApp أو Gmail أو تطبيقاً آخر وأرسله كمرفق مستند.","PDF handouts":"مذكرات PDF","PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.":"يُعد PDF مناسباً للطباعة والمشاركة. قد يفتح في المتصفح أو قارئ PDF، وكلاهما طبيعي.","PowerPoint presentations":"عروض PowerPoint","PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.":"يمكن تعديل PowerPoint. إذا لم يفتحه مدير الملفات، اختر فتح باستخدام PowerPoint أو WPS Office أو شارك الملف مع أحدهما.","Your library and offline work":"مكتبتك والعمل دون اتصال","Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.":"استخدم مكتبتي للمستندات المحفوظة. تبقى المسودات دون اتصال على جهازك؛ ويتطلب إنشاء الذكاء الاصطناعي والمزامنة اتصالاً بالإنترنت.","Back to home":"العودة للرئيسية","Open my library":"افتح مكتبتي","Preparing your PowerPoint presentation…":"جارٍ تجهيز عرض PowerPoint…","Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.":"أصبح عرض PowerPoint جاهزاً. اضغط أيقونة المشاركة لإرساله عبر WhatsApp أو تطبيق آخر.","Preparing your PDF handout…":"جارٍ تجهيز ملف PDF…","Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"أصبح ملف PDF متعدد الصفحات جاهزاً. اضغط أيقونة المشاركة لإرساله عبر WhatsApp أو تطبيق آخر.","This browser cannot open the phone share menu. Your file is still saved in Downloads.":"لا يمكن لهذا المتصفح فتح قائمة المشاركة. لا يزال الملف محفوظاً في التنزيلات.","This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.":"لا يمكن لهذا المتصفح إرفاق الملف بقائمة المشاركة. افتح التنزيلات واختر مشاركة أو فتح باستخدام.","The phone could not open its share menu. Your file is still saved in Downloads.":"تعذر على الهاتف فتح قائمة المشاركة. لا يزال الملف محفوظاً في التنزيلات.","Your file was shared with the app you selected.":"تمت مشاركة الملف مع التطبيق الذي اخترته."},"es":{"Guidance & insights":"Guía y consejos","A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.":"Una guía sencilla, paso a paso, para crear, guardar, exportar y compartir tu trabajo académico.","Start creating":"Empezar a crear","Set up your workspace":"Configura tu espacio de trabajo","Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.":"Completa tu perfil académico y añade los cursos que impartes para mantener tu trabajo organizado.","Create academic work":"Crear trabajo académico","Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.":"Abre Crear, elige un plan de clase, apuntes o evaluación e introduce el curso, el tema y las instrucciones.","Review and save":"Revisar y guardar","Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.":"Revisa el material generado, corrígelo y guárdalo en Mi biblioteca para volver a consultarlo.","Export and share":"Exportar y compartir","Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.":"Abre Exportar y elige PowerPoint para diapositivas editables o PDF para imprimir. Cuando el archivo esté listo, toca el icono para abrir el menú de compartir del dispositivo.","LECTURENEX LEARNING CENTRE":"CENTRO DE AYUDA DE LECTURENEX","ON YOUR PHONE":"EN TU TELÉFONO","Opening and sharing PowerPoint":"Abrir y compartir PowerPoint","Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.":"Android puede descargar un archivo .pptx en lugar de abrirlo automáticamente. Es normal. Instala Microsoft PowerPoint o WPS Office para abrir y editar la presentación.","To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.":"Para enviarlo, exporta la presentación, toca el icono de compartir y elige WhatsApp, Gmail u otra aplicación. Envíalo como documento adjunto.","PDF handouts":"Documentos PDF","PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.":"PDF es ideal para imprimir y compartir. Puede abrirse en el navegador o en un lector PDF; ambas opciones son normales.","PowerPoint presentations":"Presentaciones PowerPoint","PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.":"PowerPoint se puede editar. Si el administrador de archivos no lo abre, elige PowerPoint o WPS Office en Abrir con, o comparte el archivo con una de esas aplicaciones.","Your library and offline work":"Tu biblioteca y el trabajo sin conexión","Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.":"Usa Mi biblioteca para tus documentos guardados. Los borradores sin conexión permanecen en tu dispositivo; la IA y la sincronización necesitan internet.","Back to home":"Volver al inicio","Open my library":"Abrir mi biblioteca","Preparing your PowerPoint presentation…":"Preparando tu presentación de PowerPoint…","Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.":"Tu PowerPoint editable está listo. Toca el icono de compartir para enviarlo a WhatsApp u otra aplicación.","Preparing your PDF handout…":"Preparando tu documento PDF…","Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Tu documento PDF está listo. Toca el icono de compartir para enviarlo a WhatsApp u otra aplicación.","This browser cannot open the phone share menu. Your file is still saved in Downloads.":"Este navegador no puede abrir el menú para compartir. El archivo sigue en Descargas.","This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.":"Este navegador no puede adjuntar el archivo al menú para compartir. Abre Descargas y usa Compartir o Abrir con.","The phone could not open its share menu. Your file is still saved in Downloads.":"El teléfono no pudo abrir el menú para compartir. El archivo sigue en Descargas.","Your file was shared with the app you selected.":"El archivo se compartió con la aplicación seleccionada."},"fr":{"Guidance & insights":"Guide et conseils","A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.":"Un guide simple, étape par étape, pour créer, enregistrer, exporter et partager vos travaux universitaires.","Start creating":"Commencer à créer","Set up your workspace":"Configurer votre espace de travail","Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.":"Complétez votre profil académique et ajoutez les cours que vous enseignez pour organiser votre travail.","Create academic work":"Créer un travail académique","Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.":"Ouvrez Créer, choisissez un plan de cours, des notes ou une évaluation, puis indiquez le cours, le sujet et les consignes.","Review and save":"Vérifier et enregistrer","Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.":"Relisez le contenu généré, corrigez-le et enregistrez-le dans Ma bibliothèque pour le retrouver.","Export and share":"Exporter et partager","Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.":"Ouvrez Exporter et choisissez PowerPoint pour des diapositives modifiables ou PDF pour l'impression. Une fois le fichier prêt, touchez l'icône de partage.","LECTURENEX LEARNING CENTRE":"CENTRE D'AIDE LECTURENEX","ON YOUR PHONE":"SUR VOTRE TÉLÉPHONE","Opening and sharing PowerPoint":"Ouvrir et partager PowerPoint","Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.":"Android peut télécharger un fichier .pptx au lieu de l'ouvrir automatiquement. C'est normal. Installez Microsoft PowerPoint ou WPS Office pour ouvrir et modifier la présentation.","To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.":"Pour l'envoyer, exportez la présentation, touchez l'icône de partage, puis choisissez WhatsApp, Gmail ou une autre application. Envoyez-la en pièce jointe.","PDF handouts":"Documents PDF","PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.":"Le PDF convient à l'impression et au partage. Il peut s'ouvrir dans le navigateur ou un lecteur PDF ; les deux sont normaux.","PowerPoint presentations":"Présentations PowerPoint","PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.":"PowerPoint est modifiable. Si le gestionnaire de fichiers ne l'ouvre pas, choisissez PowerPoint ou WPS Office dans Ouvrir avec, ou partagez le fichier avec l'une de ces applications.","Your library and offline work":"Votre bibliothèque et le travail hors ligne","Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.":"Utilisez Ma bibliothèque pour vos documents enregistrés. Les brouillons hors ligne restent sur votre appareil ; l'IA et la synchronisation nécessitent Internet.","Back to home":"Retour à l'accueil","Open my library":"Ouvrir ma bibliothèque","Preparing your PowerPoint presentation…":"Préparation de votre présentation PowerPoint…","Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.":"Votre PowerPoint modifiable est prêt. Touchez l'icône de partage pour l'envoyer sur WhatsApp ou une autre application.","Preparing your PDF handout…":"Préparation de votre document PDF…","Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"Votre document PDF est prêt. Touchez l'icône de partage pour l'envoyer sur WhatsApp ou une autre application.","This browser cannot open the phone share menu. Your file is still saved in Downloads.":"Ce navigateur ne peut pas ouvrir le menu de partage. Le fichier reste dans les téléchargements.","This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.":"Ce navigateur ne peut pas joindre ce fichier au menu de partage. Ouvrez les téléchargements et choisissez Partager ou Ouvrir avec.","The phone could not open its share menu. Your file is still saved in Downloads.":"Le téléphone n'a pas pu ouvrir le menu de partage. Le fichier reste dans les téléchargements.","Your file was shared with the app you selected.":"Le fichier a été partagé avec l’application sélectionnée."},"zh":{"Guidance & insights":"使用指南与建议","A simple, step-by-step guide to creating, saving, exporting and sharing your academic work.":"通过简单的分步指南，学习创建、保存、导出和分享学术资料。","Start creating":"开始创建","Set up your workspace":"设置工作区","Complete your academic profile and add the courses you teach. This helps LECTURENEX keep your work organised around your teaching.":"完善学术档案并添加您教授的课程，帮助 LECTURENEX 整理教学工作。","Create academic work":"创建学术资料","Open Create, choose a task such as a lesson plan, lecture notes or assessment, then provide the course, topic and instructions.":"打开“创建”，选择教案、讲义或测评，然后填写课程、主题和说明。","Review and save":"检查并保存","Read the generated material, make any corrections, and save it. Your saved documents are kept in My Library so you can return to them.":"检查生成的内容并进行修改，然后保存到“我的资料库”以便日后查看。","Export and share":"导出与分享","Open Export and choose PowerPoint for editable teaching slides or PDF for a print-ready handout. After the file is prepared, tap the share icon to open your device's app chooser.":"打开“导出”，选择可编辑的 PowerPoint 或适合打印的 PDF。文件准备好后，点击分享图标打开设备应用选择器。","LECTURENEX LEARNING CENTRE":"LECTURENEX 使用中心","ON YOUR PHONE":"在手机上","Opening and sharing PowerPoint":"打开和分享 PowerPoint","Android may download a .pptx file instead of opening it automatically. This is normal. Install Microsoft PowerPoint or WPS Office to open and edit the presentation on your phone.":"Android 可能会下载 .pptx 文件，而不是自动打开。这是正常的。安装 Microsoft PowerPoint 或 WPS Office 即可在手机上打开和编辑演示文稿。","To send it to someone, export the presentation, tap the share icon on the notification, then choose WhatsApp, Gmail or another app. Send it as a document attachment.":"如需发送给他人，请导出演示文稿，点击通知中的分享图标，然后选择 WhatsApp、Gmail 或其他应用，以文档附件形式发送。","PDF handouts":"PDF 讲义","PDF is best for printing and sharing a consistent handout. It may open in your browser or a PDF reader; both are normal.":"PDF 适合打印和分享。它可能在浏览器或 PDF 阅读器中打开，这都很正常。","PowerPoint presentations":"PowerPoint 演示文稿","PowerPoint is editable. If your phone's file manager cannot open it, choose Open with PowerPoint or WPS Office, or share the file to one of those apps.":"PowerPoint 可以编辑。如果文件管理器无法打开，请选择使用 PowerPoint 或 WPS Office 打开，或将文件分享给这些应用。","Your library and offline work":"资料库与离线工作","Use My Library for saved academic documents. Offline drafts remain on your device; AI generation and cloud synchronisation need an internet connection.":"在“我的资料库”中查看已保存的学术文档。离线草稿保存在设备上；AI 生成和云同步需要网络连接。","Back to home":"返回主页","Open my library":"打开我的资料库","Preparing your PowerPoint presentation…":"正在准备 PowerPoint 演示文稿…","Your editable PowerPoint is ready. Tap the share icon to send it to WhatsApp or another app.":"可编辑的 PowerPoint 已准备就绪。点击分享图标即可发送到 WhatsApp 或其他应用。","Preparing your PDF handout…":"正在准备 PDF 讲义…","Your multi-page PDF handout is ready. Tap the share icon to send it to WhatsApp or another app.":"多页 PDF 讲义已准备就绪。点击分享图标即可发送到 WhatsApp 或其他应用。","This browser cannot open the phone share menu. Your file is still saved in Downloads.":"此浏览器无法打开设备分享菜单。文件仍保存在下载目录中。","This browser cannot attach this file to its share menu. Open Downloads and use Share or Open with.":"此浏览器无法将文件添加到分享菜单。请打开下载目录并选择分享或打开方式。","The phone could not open its share menu. Your file is still saved in Downloads.":"手机无法打开分享菜单。文件仍保存在下载目录中。","Your file was shared with the app you selected.":"文件已分享至您选择的应用。"}};
for (const language of Object.keys(addedUiTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], addedUiTranslations[language]);

addedUiTranslations.ha["If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files."] = "Idan menu na rabawa bai bayyana ba, buɗe LECTURENEX a Chrome ka sake gwadawa. Wasu burauzoyin cikin manhajoji ba sa tallafa wa rabon fayiloli.";
addedUiTranslations.ar["If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files."] = "إذا لم تظهر قائمة المشاركة، افتح LECTURENEX في Chrome وحاول مرة أخرى. بعض المتصفحات داخل التطبيقات لا تدعم مشاركة الملفات.";
addedUiTranslations.es["If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files."] = "Si no aparece el menú para compartir, abre LECTURENEX en Chrome e inténtalo de nuevo. Algunos navegadores integrados no permiten compartir archivos.";
addedUiTranslations.fr["If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files."] = "Si le menu de partage n'apparaît pas, ouvrez LECTURENEX dans Chrome et réessayez. Certains navigateurs intégrés aux applications ne prennent pas en charge le partage de fichiers.";
addedUiTranslations.zh["If the share chooser does not appear, open LECTURENEX in Chrome and try again. Some in-app browsers do not support sharing files."] = "如果没有出现分享菜单，请在 Chrome 中打开 LECTURENEX 并重试。某些应用内浏览器不支持文件分享。";
const libraryNavigationTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {"ha":{"View full library":"Duba cikakkiyar ma'ajiya"},"ar":{"View full library":"عرض المكتبة كاملة"},"es":{"View full library":"Ver biblioteca completa"},"fr":{"View full library":"Voir toute la bibliothèque"},"zh":{"View full library":"查看完整资料库"}};
for (const language of Object.keys(libraryNavigationTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], libraryNavigationTranslations[language]);

for (const language of Object.keys(addedUiTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], addedUiTranslations[language]);

const planLimitTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "5 slides":"Shafukan gabatarwa 5","8 slides":"Shafukan gabatarwa 8","10 slides":"Shafukan gabatarwa 10","15 slides":"Shafukan gabatarwa 15","30 slides":"Shafukan gabatarwa 30",
    "3 questions":"Tambayoyi 3","5 questions":"Tambayoyi 5","10 questions":"Tambayoyi 10","20 questions":"Tambayoyi 20","30 questions":"Tambayoyi 30","50 questions":"Tambayoyi 50","75 questions":"Tambayoyi 75","100 questions":"Tambayoyi 100",
    "Course limit reached":"An kai iyakar darussan","Your current plan allows up to 5 slides. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 5. Zaɓuɓɓukan da ke da makulli suna nuna abin da Pro zai buɗe.",
    "Your current plan allows up to 15 slides. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 15. Zaɓuɓɓukan da ke da makulli suna nuna abin da Premium zai buɗe.",
    "Your current plan allows up to 30 slides. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 30.",
    "Your current plan allows up to 5 questions per paper. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar tambayoyi 5 a kowace takarda. Zaɓuɓɓukan da ke da makulli suna nuna abin da Pro zai buɗe.",
    "Your current plan allows up to 50 questions per paper. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar tambayoyi 50 a kowace takarda.",
    "Your current plan allows up to 100 questions per paper. Locked options show what Pro unlocks.":"Tsarin yanzu yana ba ka damar tambayoyi 100 a kowace takarda."
  },
  ar: {
    "5 slides":"5 شرائح","8 slides":"8 شرائح","10 slides":"10 شرائح","15 slides":"15 شريحة","30 slides":"30 شريحة",
    "3 questions":"3 أسئلة","5 questions":"5 أسئلة","10 questions":"10 أسئلة","20 questions":"20 سؤالًا","30 questions":"30 سؤالًا","50 questions":"50 سؤالًا","75 questions":"75 سؤالًا","100 questions":"100 سؤال",
    "Course limit reached":"تم بلوغ حد المقررات","Your current plan allows up to 5 slides. Locked options show what Pro unlocks.":"تتيح خطتك الحالية 5 شرائح. تعرض الخيارات المقفلة ما تتيحه خطة Pro.",
    "Your current plan allows up to 15 slides. Locked options show what Pro unlocks.":"تتيح خطتك الحالية 15 شريحة. تعرض الخيارات المقفلة ما تتيحه خطة Pro.",
    "Your current plan allows up to 30 slides. Locked options show what Pro unlocks.":"تتيح خطتك الحالية 30 شريحة.",
    "Your current plan allows up to 5 questions per paper. Locked options show what Pro unlocks.":"تتيح خطتك الحالية 5 أسئلة لكل اختبار. تعرض الخيارات المقفلة ما تتيحه خطة Pro.",
    "Your current plan allows up to 50 questions per paper. Locked options show what Pro unlocks.":"تتيح خطتك الحالية 50 سؤالًا لكل اختبار.",
    "Your current plan allows up to 100 questions per paper. Locked options show ما تتيحه Premium.":"تتيح خطتك الحالية 100 سؤال لكل اختبار."
  },
  es: {
    "5 slides":"5 diapositivas","8 slides":"8 diapositivas","10 slides":"10 diapositivas","15 slides":"15 diapositivas","30 slides":"30 diapositivas",
    "3 questions":"3 preguntas","5 questions":"5 preguntas","10 questions":"10 preguntas","20 questions":"20 preguntas","30 questions":"30 preguntas","50 questions":"50 preguntas","75 questions":"75 preguntas","100 questions":"100 preguntas",
    "Course limit reached":"Límite de cursos alcanzado","Your current plan allows up to 5 slides. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 5 diapositivas. Las opciones bloqueadas muestran lo que desbloquea Pro.",
    "Your current plan allows up to 15 slides. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 15 diapositivas. Las opciones bloqueadas muestran lo que desbloquea Pro.",
    "Your current plan allows up to 30 slides. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 30 diapositivas.",
    "Your current plan allows up to 5 questions per paper. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 5 preguntas por examen. Las opciones bloqueadas muestran lo que desbloquea Pro.",
    "Your current plan allows up to 50 questions per paper. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 50 preguntas por examen.",
    "Your current plan allows up to 100 questions per paper. Locked options show what Pro unlocks.":"Tu plan actual permite hasta 100 preguntas por examen."
  },
  fr: {
    "5 slides":"5 diapositives","8 slides":"8 diapositives","10 slides":"10 diapositives","15 slides":"15 diapositives","30 slides":"30 diapositives",
    "3 questions":"3 questions","5 questions":"5 questions","10 questions":"10 questions","20 questions":"20 questions","30 questions":"30 questions","50 questions":"50 questions","75 questions":"75 questions","100 questions":"100 questions",
    "Course limit reached":"Limite de cours atteinte","Your current plan allows up to 5 slides. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 5 diapositives. Les options verrouillées indiquent ce que Pro débloque.",
    "Your current plan allows up to 15 slides. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 15 diapositives. Les options verrouillées indiquent ce que Pro débloque.",
    "Your current plan allows up to 30 slides. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 30 diapositives.",
    "Your current plan allows up to 5 questions per paper. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 5 questions par sujet. Les options verrouillées indiquent ce que Pro débloque.",
    "Your current plan allows up to 50 questions per paper. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 50 questions par sujet.",
    "Your current plan allows up to 100 questions per paper. Locked options show what Pro unlocks.":"Votre offre actuelle permet jusqu’à 100 questions par sujet."
  },
  zh: {
    "5 slides":"5 张幻灯片","8 slides":"8 张幻灯片","10 slides":"10 张幻灯片","15 slides":"15 张幻灯片","30 slides":"30 张幻灯片",
    "3 questions":"3 道题","5 questions":"5 道题","10 questions":"10 道题","20 questions":"20 道题","30 questions":"30 道题","50 questions":"50 道题","75 questions":"75 道题","100 questions":"100 道题",
    "Course limit reached":"已达到课程数量上限","Your current plan allows up to 5 slides. Locked options show what Pro unlocks.":"当前方案最多支持 5 张幻灯片。锁定选项展示 Pro 可解锁的内容。",
    "Your current plan allows up to 15 slides. Locked options show what Pro unlocks.":"当前方案最多支持 15 张幻灯片。锁定选项展示 Pro 可解锁的内容。",
    "Your current plan allows up to 30 slides. Locked options show what Pro unlocks.":"当前方案最多支持 30 张幻灯片。",
    "Your current plan allows up to 5 questions per paper. Locked options show what Pro unlocks.":"当前方案每份试卷最多支持 5 道题。锁定选项展示 Pro 可解锁的内容。",
    "Your current plan allows up to 50 questions per paper. Locked options show what Pro unlocks.":"当前方案每份试卷最多支持 50 道题。",
    "Your current plan allows up to 100 questions per paper. Locked options show what Pro unlocks.":"当前方案每份试卷最多支持 100 道题。"
  }
};
for (const language of Object.keys(planLimitTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], planLimitTranslations[language]);

const planLimitCopyTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "Your current plan allows up to 5 slides. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 5. 🔒 yana nuna zaɓuɓɓukan tsarin da ya fi girma.",
    "Your current plan allows up to 15 slides. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 15. 🔒 yana nuna zaɓuɓɓukan tsarin da ya fi girma.",
    "Your current plan allows up to 30 slides. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar shafukan gabatarwa 30.",
    "Your current plan allows up to 5 questions per paper. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar tambayoyi 5 a kowace takarda. 🔒 yana nuna zaɓuɓɓukan tsarin da ya fi girma.",
    "Your current plan allows up to 50 questions per paper. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar tambayoyi 50 a kowace takarda.",
    "Your current plan allows up to 100 questions per paper. 🔒 marks options on a higher plan.":"Tsarin yanzu yana ba ka damar tambayoyi 100 a kowace takarda.",
    "Review Plans & Usage to compare workspace limits.":"Duba Tsare-tsare da Amfani don kwatanta iyakokin wurin aiki."
  },
  ar: {
    "Your current plan allows up to 5 slides. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 5 شرائح. يشير 🔒 إلى الخيارات المتاحة في خطة أعلى.",
    "Your current plan allows up to 15 slides. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 15 شريحة. يشير 🔒 إلى الخيارات المتاحة في خطة أعلى.",
    "Your current plan allows up to 30 slides. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 30 شريحة.",
    "Your current plan allows up to 5 questions per paper. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 5 أسئلة لكل اختبار. يشير 🔒 إلى الخيارات المتاحة في خطة أعلى.",
    "Your current plan allows up to 50 questions per paper. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 50 سؤالًا لكل اختبار.",
    "Your current plan allows up to 100 questions per paper. 🔒 marks options on a higher plan.":"تتيح خطتك الحالية 100 سؤال لكل اختبار.",
    "Review Plans & Usage to compare workspace limits.":"راجع الخطط والاستخدام لمقارنة حدود مساحة العمل."
  },
  es: {
    "Your current plan allows up to 5 slides. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 5 diapositivas. 🔒 indica opciones de un plan superior.",
    "Your current plan allows up to 15 slides. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 15 diapositivas. 🔒 indica opciones de un plan superior.",
    "Your current plan allows up to 30 slides. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 30 diapositivas.",
    "Your current plan allows up to 5 questions per paper. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 5 preguntas por examen. 🔒 indica opciones de un plan superior.",
    "Your current plan allows up to 50 questions per paper. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 50 preguntas por examen.",
    "Your current plan allows up to 100 questions per paper. 🔒 marks options on a higher plan.":"Tu plan actual permite hasta 100 preguntas por examen.",
    "Review Plans & Usage to compare workspace limits.":"Consulta Planes y uso para comparar los límites del espacio de trabajo."
  },
  fr: {
    "Your current plan allows up to 5 slides. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 5 diapositives. 🔒 indique les options d’une offre supérieure.",
    "Your current plan allows up to 15 slides. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 15 diapositives. 🔒 indique les options d’une offre supérieure.",
    "Your current plan allows up to 30 slides. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 30 diapositives.",
    "Your current plan allows up to 5 questions per paper. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 5 questions par sujet. 🔒 indique les options d’une offre supérieure.",
    "Your current plan allows up to 50 questions per paper. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 50 questions par sujet.",
    "Your current plan allows up to 100 questions per paper. 🔒 marks options on a higher plan.":"Votre offre actuelle permet jusqu’à 100 questions par sujet.",
    "Review Plans & Usage to compare workspace limits.":"Consultez les offres et l’utilisation pour comparer les limites de l’espace de travail."
  },
  zh: {
    "Your current plan allows up to 5 slides. 🔒 marks options on a higher plan.":"当前方案最多支持 5 张幻灯片。🔒 表示更高方案中的选项。",
    "Your current plan allows up to 15 slides. 🔒 marks options on a higher plan.":"当前方案最多支持 15 张幻灯片。🔒 表示更高方案中的选项。",
    "Your current plan allows up to 30 slides. 🔒 marks options on a higher plan.":"当前方案最多支持 30 张幻灯片。",
    "Your current plan allows up to 5 questions per paper. 🔒 marks options on a higher plan.":"当前方案每份试卷最多支持 5 道题。🔒 表示更高方案中的选项。",
    "Your current plan allows up to 50 questions per paper. 🔒 marks options on a higher plan.":"当前方案每份试卷最多支持 50 道题。",
    "Your current plan allows up to 100 questions per paper. 🔒 marks options on a higher plan.":"当前方案每份试卷最多支持 100 道题。",
    "Review Plans & Usage to compare workspace limits.":"查看方案与使用情况以比较工作区限制。"
  }
};
for (const language of Object.keys(planLimitCopyTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], planLimitCopyTranslations[language]);

const guidanceUsageTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "YOUR AI ALLOWANCE":"DAMAR AMFANI DA AI",
    "credits remaining":"damar amfani da suka rage",
    "per rolling 24 hours":"a cikin kowane sa'o'i 24 masu motsi",
    "Successful generations used":"Ƙirƙirar ayyukan da aka yi nasara a kai",
    "Next credit unlocks in":"Za a sake samun damar amfani ta gaba cikin",
    "Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.":"Duk ƙirƙirar aiki da ta yi nasara tana mayar da damar amfani guda ɗaya bayan sa'o'i 24 daga lokacin da aka yi ta. Wannan ƙidaya tana motsi bisa lokaci, ba ta sake farawa da tsakar dare ba.",
    "View all usage and plan limits":"Duba duk amfani da iyakokin tsari",
    "YOUR PRIVATE LIBRARY":"MA'AIYAR AYYUKANKA TA KAI",
    "Saved work and storage":"Ayyukan da aka ajiye da ma'ajiyarsu",
    "Saved documents":"Takardun da aka ajiye",
    "Awaiting sync":"Ana jiran daidaitawa",
    "Saved content storage":"Wurin adana abubuwan da aka ajiye",
    "These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.":"Waɗannan iyakokin ƙarfin asusunka ne, ba ƙidayar yau da kullum ko ta wata-wata ba. Ayyukan da aka ajiye za su kasance har sai ka share su ko ka canza tsari. Ma'ajiyar tana ƙididdige sunaye, rubutu da bayanan da aka tsara; ba ta ƙididdige fayilolin PDF ko PowerPoint ba.",
    "View all workspace limits":"Duba duk iyakokin wurin aiki",
    "YOUR TEACHING WORKSPACE":"WURIN AIKIN KOYARWARKA",
    "Courses and creation limits":"Darussa da iyakokin ƙirƙira",
    "Courses":"Darussa",
    "Course capacity":"Iyakar darussa",
    "Active AI workflows":"Ayyukan AI masu gudana",
    "Questions per exam":"Tambayoyi a kowace jarabawa",
    "Slides per presentation":"Zane-zane a kowace gabatarwa",
    "Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.":"Tsarinka yana kayyade waɗannan iyakokin ƙirƙira. Zaɓuɓɓuka mafi girma za su ci gaba da bayyana a cikin fom, kuma za a nuna waɗanda ke buƙatar tsari mafi girma.",
    "View complete plan limits":"Duba dukkan iyakokin tsari",
    "Usage has not synced":"Ba a daidaita bayanan amfani ba tukuna",
    "Your full allowance is available":"Dukkan damar amfani da ke cikin tsarinka suna nan",
    "Checking next unlock…":"Ana duba lokacin buɗe damar amfani ta gaba…",
    "AI credits used":"Damar AI da aka yi amfani da ita",
    "Saved document capacity":"Iyakar takardun da aka ajiye",
    "Saved content storage capacity":"Iyakar ma'ajiyar abubuwan da aka ajiye",
    "Your account limits and usage":"Iyakokin asusu da amfani"
  },
  ar: {
    "YOUR AI ALLOWANCE":"رصيد استخدام الذكاء الاصطناعي",
    "credits remaining":"رصيد متبقٍ",
    "per rolling 24 hours":"لكل فترة متحركة مدتها 24 ساعة",
    "Successful generations used":"عمليات الإنشاء الناجحة المستخدمة",
    "Next credit unlocks in":"تعود الوحدة التالية خلال",
    "Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.":"تُعاد وحدة واحدة لكل عملية إنشاء ناجحة بعد مرور 24 ساعة على تنفيذها. تُحسب المدة بصورة متحركة، ولا يُعاد ضبطها عند منتصف الليل.",
    "View all usage and plan limits":"عرض الاستخدام الكامل وحدود الخطة",
    "YOUR PRIVATE LIBRARY":"مكتبتي الخاصة",
    "Saved work and storage":"الأعمال المحفوظة ومساحة التخزين",
    "Saved documents":"المستندات المحفوظة",
    "Awaiting sync":"بانتظار المزامنة",
    "Saved content storage":"مساحة تخزين المحتوى المحفوظ",
    "These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.":"هذه حدود سعة الحساب وليست عدادات يومية أو شهرية. تبقى الأعمال المحفوظة حتى تحذفها أو تغيّر خطتك. تقيس مساحة التخزين العناوين والنصوص والمحتوى المنظم المحفوظ، ولا تشمل ملفات PDF أو PowerPoint.",
    "View all workspace limits":"عرض جميع حدود مساحة العمل",
    "YOUR TEACHING WORKSPACE":"مساحة التدريس الخاصة بك",
    "Courses and creation limits":"المقررات وحدود الإنشاء",
    "Courses":"المقررات",
    "Course capacity":"سعة المقررات",
    "Active AI workflows":"مسارات عمل الذكاء الاصطناعي النشطة",
    "Questions per exam":"الأسئلة لكل اختبار",
    "Slides per presentation":"الشرائح لكل عرض تقديمي",
    "Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.":"تحدد خطتك حدود الإنشاء هذه. تظل الخيارات الأكبر ظاهرة في النماذج، مع تمييز الخيارات التي تتطلب خطة أعلى.",
    "View complete plan limits":"عرض جميع حدود الخطة",
    "Usage has not synced":"لم تتم مزامنة الاستخدام بعد",
    "Your full allowance is available":"رصيد الاستخدام الكامل متاح",
    "Checking next unlock…":"جارٍ التحقق من موعد إتاحة الوحدة التالية…",
    "AI credits used":"رصيد الذكاء الاصطناعي المستخدم",
    "Saved document capacity":"سعة المستندات المحفوظة",
    "Saved content storage capacity":"سعة تخزين المحتوى المحفوظ",
    "Your account limits and usage":"حدود حسابك واستخدامه"
  },
  es: {
    "YOUR AI ALLOWANCE":"TU CUPO DE IA",
    "credits remaining":"créditos restantes",
    "per rolling 24 hours":"por cada período móvil de 24 horas",
    "Successful generations used":"Generaciones completadas correctamente",
    "Next credit unlocks in":"El próximo crédito estará disponible en",
    "Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.":"Cada generación completada devuelve un crédito cuando cumple 24 horas. El cálculo es continuo; no se reinicia a medianoche.",
    "View all usage and plan limits":"Ver todo el uso y los límites del plan",
    "YOUR PRIVATE LIBRARY":"TU BIBLIOTECA PRIVADA",
    "Saved work and storage":"Trabajos guardados y almacenamiento",
    "Saved documents":"Documentos guardados",
    "Awaiting sync":"Esperando sincronización",
    "Saved content storage":"Almacenamiento de contenido guardado",
    "These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.":"Estos son límites de capacidad de la cuenta, no contadores diarios ni mensuales. Los trabajos guardados permanecen hasta que los elimines o cambies de plan. El almacenamiento mide títulos, texto y contenido estructurado guardado; no incluye archivos PDF ni PowerPoint.",
    "View all workspace limits":"Ver todos los límites del espacio de trabajo",
    "YOUR TEACHING WORKSPACE":"TU ESPACIO DOCENTE",
    "Courses and creation limits":"Cursos y límites de creación",
    "Courses":"Cursos",
    "Course capacity":"Capacidad de cursos",
    "Active AI workflows":"Flujos de trabajo de IA activos",
    "Questions per exam":"Preguntas por examen",
    "Slides per presentation":"Diapositivas por presentación",
    "Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.":"Tu plan determina estos límites de creación. Las opciones superiores siguen visibles en los formularios y se marcan cuando requieren un plan superior.",
    "View complete plan limits":"Ver todos los límites del plan",
    "Usage has not synced":"El uso aún no se ha sincronizado",
    "Your full allowance is available":"Todo tu cupo está disponible",
    "Checking next unlock…":"Comprobando la próxima disponibilidad…",
    "AI credits used":"Créditos de IA utilizados",
    "Saved document capacity":"Capacidad de documentos guardados",
    "Saved content storage capacity":"Capacidad de almacenamiento del contenido guardado",
    "Your account limits and usage":"Límites y uso de tu cuenta"
  },
  fr: {
    "YOUR AI ALLOWANCE":"VOTRE QUOTA D’IA",
    "credits remaining":"crédits restants",
    "per rolling 24 hours":"par période glissante de 24 heures",
    "Successful generations used":"Générations réussies utilisées",
    "Next credit unlocks in":"Prochain crédit disponible dans",
    "Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.":"Chaque génération réussie restitue un crédit 24 heures après son exécution. Le calcul est glissant et ne se réinitialise pas à minuit.",
    "View all usage and plan limits":"Voir toute l’utilisation et les limites de l’offre",
    "YOUR PRIVATE LIBRARY":"VOTRE BIBLIOTHÈQUE PRIVÉE",
    "Saved work and storage":"Travaux enregistrés et stockage",
    "Saved documents":"Documents enregistrés",
    "Awaiting sync":"En attente de synchronisation",
    "Saved content storage":"Stockage du contenu enregistré",
    "These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.":"Il s’agit des capacités de votre compte, et non de compteurs quotidiens ou mensuels. Les travaux restent enregistrés jusqu’à leur suppression ou à un changement d’offre. Le stockage mesure les titres, textes et contenus structurés enregistrés ; il ne comprend pas les fichiers PDF ou PowerPoint.",
    "View all workspace limits":"Voir toutes les limites de l’espace de travail",
    "YOUR TEACHING WORKSPACE":"VOTRE ESPACE D’ENSEIGNEMENT",
    "Courses and creation limits":"Cours et limites de création",
    "Courses":"Cours",
    "Course capacity":"Capacité des cours",
    "Active AI workflows":"Flux de travail IA actifs",
    "Questions per exam":"Questions par examen",
    "Slides per presentation":"Diapositives par présentation",
    "Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.":"Votre offre détermine ces limites de création. Les options supérieures restent visibles dans les formulaires et sont signalées lorsqu’elles nécessitent une offre plus élevée.",
    "View complete plan limits":"Voir toutes les limites de l’offre",
    "Usage has not synced":"L’utilisation n’a pas encore été synchronisée",
    "Your full allowance is available":"Votre quota complet est disponible",
    "Checking next unlock…":"Vérification de la prochaine disponibilité…",
    "AI credits used":"Crédits IA utilisés",
    "Saved document capacity":"Capacité des documents enregistrés",
    "Saved content storage capacity":"Capacité de stockage du contenu enregistré",
    "Your account limits and usage":"Limites et utilisation de votre compte"
  },
  zh: {
    "YOUR AI ALLOWANCE":"AI 使用额度",
    "credits remaining":"剩余额度",
    "per rolling 24 hours":"每个滚动 24 小时周期",
    "Successful generations used":"已成功生成次数",
    "Next credit unlocks in":"下一个额度将在以下时间后恢复",
    "Each successful generation returns one credit when it reaches 24 hours old. This is a rolling window, not a midnight reset.":"每次成功生成会在该请求满 24 小时后返还一个额度。这是滚动时间窗口，不会在午夜统一重置。",
    "View all usage and plan limits":"查看完整使用情况和方案限制",
    "YOUR PRIVATE LIBRARY":"私人资料库",
    "Saved work and storage":"已保存内容与存储空间",
    "Saved documents":"已保存文档",
    "Awaiting sync":"等待同步",
    "Saved content storage":"已保存内容存储",
    "These are account capacity limits, not daily or monthly counters. Saved work remains until you delete it or your plan changes. Storage measures saved titles, text and structured content; it is not PDF or PowerPoint file storage.":"这些是账户容量上限，并非每日或每月重置的计数。已保存的作品会一直保留，直到你删除它或更改方案。存储统计的是标题、文本和结构化内容，不包括 PDF 或 PowerPoint 文件。",
    "View all workspace limits":"查看所有工作区限制",
    "YOUR TEACHING WORKSPACE":"教学工作区",
    "Courses and creation limits":"课程与创作限制",
    "Courses":"课程",
    "Course capacity":"课程容量",
    "Active AI workflows":"正在进行的 AI 工作流",
    "Questions per exam":"每份试卷题目数",
    "Slides per presentation":"每份演示文稿幻灯片数",
    "Your plan controls these creation limits. Larger options remain visible in the forms and are marked when they require a higher plan.":"你的方案决定这些创作上限。更高的选项仍会显示在表单中，并标明需要升级方案才能使用。",
    "View complete plan limits":"查看完整方案限制",
    "Usage has not synced":"使用情况尚未同步",
    "Your full allowance is available":"全部使用额度均可用",
    "Checking next unlock…":"正在检查下一个额度恢复时间…",
    "AI credits used":"已使用的 AI 额度",
    "Saved document capacity":"已保存文档容量",
    "Saved content storage capacity":"已保存内容存储容量",
    "Your account limits and usage":"账户限制与使用情况"
  }
};
for (const language of Object.keys(guidanceUsageTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], guidanceUsageTranslations[language]);



// Application language access is available on every plan. AI generation language
// entitlements are enforced by the selected task on the server.
const languagePolicyTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
  ha: {
    "All supported app interface languages; exam questions in English":"Dukkan harsunan manhajar da ake tallafawa; tambayoyin jarabawa da Turanci",
    "All currently supported interface and AI generation languages":"Dukkan harsunan manhaja da ƙirƙirar AI da ake tallafawa a yanzu",
    "Free accounts can generate examination questions in English. Other academic tasks support all currently available generation languages.":"Masu asusun Free za su iya ƙirƙirar tambayoyin jarabawa da Turanci. Sauran ayyukan ilimi suna tallafa wa duk harsunan ƙirƙirar da ake da su yanzu.",
    "Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Premium retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.":"Dukkan tsare-tsare suna tallafa wa harsunan manhaja guda shida: Turanci, Hausa, Larabci, Sifaniyanci, Faransanci da Sinanci. Masu Free suna ƙirƙirar tambayoyin jarabawa da Turanci; sauran ayyukan ilimi na iya amfani da duk harshen ƙirƙira da ake tallafawa. Pro da Premium suna da duk harsunan ƙirƙira, har da Yarbanci da Igbo. Ana ƙara fassarar sassa a hankali, don haka a duba duk aikin ilimi kafin amfani.",
    "Free plan: exam questions are generated in English. Other academic tasks support all available languages.":"Tsarin Free: ana ƙirƙirar tambayoyin jarabawa da Turanci. Sauran ayyukan ilimi suna tallafa wa duk harsunan da ake da su.",
    "Previous plan":"Tsarin da ya gabata","Next plan":"Tsari na gaba","Plan":"Tsari","of":"na"
  },
  ar: {
    "All supported app interface languages; exam questions in English":"جميع لغات واجهة التطبيق المدعومة؛ أسئلة الامتحان باللغة الإنجليزية",
    "All currently supported interface and AI generation languages":"جميع لغات الواجهة وتوليد الذكاء الاصطناعي المدعومة حاليًا",
    "Free accounts can generate examination questions in English. Other academic tasks support all currently available generation languages.":"يمكن للحسابات المجانية إنشاء أسئلة الامتحانات باللغة الإنجليزية. وتدعم المهام الأكاديمية الأخرى جميع لغات التوليد المتاحة حاليًا.",
    "Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Premium retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.":"يمكن لجميع الخطط استخدام لغات واجهة التطبيق الست المدعومة: الإنجليزية والهوسا والعربية والإسبانية والفرنسية والصينية. تنشئ الحسابات المجانية أسئلة الامتحانات بالإنجليزية، بينما يمكن للمهام الأكاديمية الأخرى استخدام أي لغة توليد مدعومة. وتحتفظ خطتا Pro وPremium بإمكانية استخدام جميع لغات التوليد المدعومة، بما فيها اليوروبا والإيغبو. يجري توسيع الترجمة ميزةً بعد أخرى، لذا ينبغي دائمًا مراجعة المحتوى الأكاديمي.",
    "Free plan: exam questions are generated in English. Other academic tasks support all available languages.":"الخطة المجانية: تُنشأ أسئلة الامتحانات باللغة الإنجليزية. وتدعم المهام الأكاديمية الأخرى جميع اللغات المتاحة.",
    "Previous plan":"الخطة السابقة","Next plan":"الخطة التالية","Plan":"الخطة","of":"من"
  },
  es: {
    "All supported app interface languages; exam questions in English":"Todos los idiomas compatibles de la interfaz; preguntas de examen en inglés",
    "All currently supported interface and AI generation languages":"Todos los idiomas compatibles actualmente para la interfaz y la generación con IA",
    "Free accounts can generate examination questions in English. Other academic tasks support all currently available generation languages.":"Las cuentas gratuitas pueden generar preguntas de examen en inglés. Las demás tareas académicas admiten todos los idiomas de generación disponibles.",
    "Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Premium retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.":"Todos los planes pueden usar los seis idiomas compatibles de la interfaz: inglés, hausa, árabe, español, francés y chino. Las cuentas gratuitas generan preguntas de examen en inglés; las demás tareas académicas pueden usar cualquier idioma de generación compatible. Pro y Premium mantienen el acceso a todos los idiomas de generación compatibles, incluidos yoruba e igbo. La cobertura de traducción se amplía función por función, por lo que siempre se debe revisar el contenido académico.",
    "Free plan: exam questions are generated in English. Other academic tasks support all available languages.":"Plan gratuito: las preguntas de examen se generan en inglés. Las demás tareas académicas admiten todos los idiomas disponibles.",
    "Previous plan":"Plan anterior","Next plan":"Plan siguiente","Plan":"Plan","of":"de"
  },
  fr: {
    "All supported app interface languages; exam questions in English":"Toutes les langues d’interface prises en charge ; questions d’examen en anglais",
    "All currently supported interface and AI generation languages":"Toutes les langues actuellement prises en charge pour l’interface et la génération par IA",
    "Free accounts can generate examination questions in English. Other academic tasks support all currently available generation languages.":"Les comptes gratuits peuvent générer des questions d’examen en anglais. Les autres tâches académiques prennent en charge toutes les langues de génération disponibles.",
    "Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Premium retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.":"Toutes les offres peuvent utiliser les six langues d’interface prises en charge : anglais, haoussa, arabe, espagnol, français et chinois. Les comptes gratuits génèrent les questions d’examen en anglais ; les autres tâches académiques peuvent utiliser toute langue de génération prise en charge. Pro et Premium conservent l’accès à toutes les langues de génération prises en charge, y compris le yoruba et l’igbo. La couverture de traduction s’étend fonctionnalité par fonctionnalité ; les contenus académiques doivent donc toujours être relus.",
    "Free plan: exam questions are generated in English. Other academic tasks support all available languages.":"Offre gratuite : les questions d’examen sont générées en anglais. Les autres tâches académiques prennent en charge toutes les langues disponibles.",
    "Previous plan":"Offre précédente","Next plan":"Offre suivante","Plan":"Offre","of":"sur"
  },
  zh: {
    "All supported app interface languages; exam questions in English":"支持的所有应用界面语言；考试题目使用英语",
    "All currently supported interface and AI generation languages":"目前支持的所有界面和 AI 生成语言",
    "Free accounts can generate examination questions in English. Other academic tasks support all currently available generation languages.":"免费账户可以使用英语生成考试题目。其他学术任务支持目前提供的所有生成语言。",
    "Every plan can use all six supported application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free accounts generate examination questions in English; other academic tasks can use any supported generation language. Premium retain access to all supported generation languages, including Yoruba and Igbo. Translation coverage is being expanded feature by feature, so academic output should always be reviewed.":"所有套餐均可使用六种受支持的应用界面语言：英语、豪萨语、阿拉伯语、西班牙语、法语和中文。免费账户的考试题目生成仅支持英语；其他学术任务可使用任何受支持的生成语言。Pro 和 Premium 仍可使用所有受支持的生成语言，包括约鲁巴语和伊博语。我们正在逐项扩展翻译覆盖范围，因此学术内容仍应始终由教师审核。",
    "Free plan: exam questions are generated in English. Other academic tasks support all available languages.":"免费套餐：考试题目使用英语生成。其他学术任务支持所有可用语言。",
    "Previous plan":"上一个套餐","Next plan":"下一个套餐","Plan":"套餐","of":"共"
  }
};
for (const language of Object.keys(languagePolicyTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], languagePolicyTranslations[language]);


// Expanded core-workspace translations. Existing reviewed entries are preserved.
const coreWorkspaceTranslations: Array<[string,string,string,string,string,string]> = [
  ["Academic workspace","Wurin aikin ilimi","مساحة العمل الأكاديمية","Espacio de trabajo académico","Espace de travail académique","学术工作区"],
  ["Academic discipline","Fannin ilimi","التخصص الأكاديمي","Disciplina académica","Discipline académique","学科领域"],
  ["Add a course","Ƙara kwas","إضافة مقرر","Añadir un curso","Ajouter un cours","添加课程"],
  ["Course workspace not found","Ba a sami wurin aikin kwas ba","لم يتم العثور على مساحة عمل المقرر","No se encontró el espacio del curso","Espace de cours introuvable","未找到课程工作区"],
  ["Back to My Courses","Komawa Kwas ɗina","العودة إلى مقرراتي","Volver a Mis cursos","Retour à Mes cours","返回我的课程"],
  ["Open course workspace","Buɗe wurin aikin kwas","فتح مساحة عمل المقرر","Abrir espacio del curso","Ouvrir l’espace du cours","打开课程工作区"],
  ["ACADEMIC WORK ENGINE","INJIN AIKIN ILIMI","محرك العمل الأكاديمي","MOTOR DE TRABAJO ACADÉMICO","MOTEUR DE TRAVAIL ACADÉMIQUE","学术工作引擎"],
  ["Optional","Na zaɓi","اختياري","Opcional","Facultatif","可选"],
  ["Standard","Daidaitacce","قياسي","Estándar","Standard","标准"],
  ["Detailed","Dalla-dalla","مفصل","Detallado","Détaillé","详细"],
  ["Concise","A taƙaice","موجز","Conciso","Concis","简洁"],
  ["Intermediate","Matsakaici","متوسط","Intermedio","Intermédiaire","中级"],
  ["Introductory","Gabatarwa","تمهيدي","Introductorio","Initiation","入门"],
  ["Advanced","Na gaba","متقدم","Avanzado","Avancé","高级"],
  ["Mixed","Haɗe-haɗe","مختلط","Mixto","Mixte","混合"],
  ["Recommended","An ba da shawara","موصى به","Recomendado","Recommandé","推荐"],
  ["Balanced across levels","Daidaito tsakanin matakai","متوازن بين المستويات","Equilibrado entre niveles","Équilibré entre les niveaux","各层次均衡"],
  ["Remember and understand","Tuna da fahimta","التذكر والفهم","Recordar y comprender","Mémoriser et comprendre","记忆与理解"],
  ["Apply and analyse","Aiwatar da nazari","التطبيق والتحليل","Aplicar y analizar","Appliquer et analyser","应用与分析"],
  ["Evaluate and create","Kimantawa da ƙirƙira","التقييم والإبداع","Evaluar y crear","Évaluer et créer","评价与创造"],
  ["Emphasise higher-order thinking","Jaddada tunani mai zurfi","التركيز على التفكير المتقدم","Enfatizar el pensamiento de orden superior","Mettre l’accent sur la pensée de haut niveau","强调高阶思维"],
  ["Essay","Maƙala","مقال","Ensayo","Dissertation","论述题"],
  ["Short answer","Amsa gajera","إجابة قصيرة","Respuesta corta","Réponse courte","简答题"],
  ["Multiple choice","Zaɓi daga amsoshi","اختيار من متعدد","Opción múltiple","Choix multiple","选择题"],
  ["Your work is saved to your private library.","Ana ajiye aikinka a ɗakin karatunka na sirri.","يُحفظ عملك في مكتبتك الخاصة.","Tu trabajo se guarda en tu biblioteca privada.","Votre travail est enregistré dans votre bibliothèque privée.","你的作品会保存到私人资料库。"],
  ["Save task offline","Ajiye aiki ba tare da intanet ba","حفظ المهمة دون اتصال","Guardar tarea sin conexión","Enregistrer la tâche hors ligne","离线保存任务"],
  ["Turn into lesson plan","Mayar da shi tsarin darasi","تحويله إلى خطة درس","Convertir en plan de clase","Transformer en plan de cours","转换为教案"],
  ["YOUR ACADEMIC WORK","AIKIN ILIMINKA","عملك الأكاديمي","TU TRABAJO ACADÉMICO","VOTRE TRAVAIL ACADÉMIQUE","你的学术工作"],
  ["Everything you've saved","Duk abin da ka ajiye","كل ما حفظته","Todo lo que has guardado","Tout ce que vous avez enregistré","你保存的所有内容"],
  ["MAKE LECTURENEX YOURS","KEƁANCE LECTURENEX","خصّص LECTURENEX لك","PERSONALIZA LECTURENEX","PERSONNALISEZ LECTURENEX","个性化 LECTURENEX"],
  ["Academic profile","Bayanan malami","الملف الأكاديمي","Perfil académico","Profil académique","学术档案"],
  ["Appearance and accessibility","Bayyanar manhaja da sauƙin amfani","المظهر وإمكانية الوصول","Apariencia y accesibilidad","Apparence et accessibilité","外观与无障碍"],
  ["Account and privacy","Asusu da sirri","الحساب والخصوصية","Cuenta y privacidad","Compte et confidentialité","账户与隐私"],
  ["Offline and device storage","Ajiya ba tare da intanet ba da na’ura","التخزين دون اتصال وتخزين الجهاز","Uso sin conexión y almacenamiento del dispositivo","Hors ligne et stockage de l’appareil","离线与设备存储"],
  ["Help and support","Taimako da tallafi","المساعدة والدعم","Ayuda y asistencia","Aide et assistance","帮助与支持"],
  ["Choose one area to update. Each section opens on its own focused page.","Zaɓi ɓangare guda don sabuntawa. Kowane sashe yana buɗewa a nasa shafin.","اختر مجالًا واحدًا للتحديث. يفتح كل قسم في صفحة مستقلة ومركزة.","Elige un área para actualizar. Cada sección se abre en su propia página.","Choisissez un domaine à modifier. Chaque section s’ouvre sur sa propre page dédiée.","选择一个要更新的区域。每个部分都会在独立页面中打开。"],
  ["WELCOME TO YOUR ACADEMIC SPACE","BARKA DA ZUWA FILIN AIKIN ILIMINKA","مرحبًا بك في مساحتك الأكاديمية","TE DAMOS LA BIENVENIDA A TU ESPACIO ACADÉMICO","BIENVENUE DANS VOTRE ESPACE ACADÉMIQUE","欢迎来到你的学术空间"],
  ["YOUR ACADEMIC BACKGROUND","TUSHEN ILIMINKA","خلفيتك الأكاديمية","TU FORMACIÓN ACADÉMICA","VOTRE PARCOURS ACADÉMIQUE","你的学术背景"],
  ["Tell us about your work.","Faɗa mana game da aikinka.","أخبرنا عن عملك.","Cuéntanos sobre tu trabajo.","Parlez-nous de votre travail.","介绍一下你的工作。"],
  ["Choose your qualification","Zaɓi cancantar karatunka","اختر مؤهلك العلمي","Elige tu titulación","Choisissez votre qualification","选择你的学历"],
  ["Choose your position","Zaɓi matsayinka","اختر منصبك","Elige tu cargo","Choisissez votre poste","选择你的职位"],
  ["YOUR TEACHING AND ACADEMIC WORK","KOYARWARKA DA AIKIN ILIMI","تدريسك وعملك الأكاديمي","TU DOCENCIA Y TRABAJO ACADÉMICO","VOTRE ENSEIGNEMENT ET TRAVAIL ACADÉMIQUE","你的教学与学术工作"],
  ["What do you teach?","Me kake koyarwa?","ماذا تدرّس؟","¿Qué enseñas?","Qu’enseignez-vous ?","你教授什么？"],
  ["Primary discipline","Babban fannin ilimi","التخصص الرئيسي","Disciplina principal","Discipline principale","主要学科"],
  ["MAKE YOUR WORKSPACE YOURS","KEƁANCE SHAFIN AIKINKA","خصّص مساحة عملك","PERSONALIZA TU ESPACIO DE TRABAJO","PERSONNALISEZ VOTRE ESPACE DE TRAVAIL","个性化你的工作区"],
  ["Almost ready.","Kusan an gama.","أوشكنا على الانتهاء.","Casi listo.","Presque terminé.","即将完成。"],
  ["Preferred language","Harshen da aka fi so","اللغة المفضلة","Idioma preferido","Langue préférée","首选语言"],
  ["A little about your teaching","Ƙarin bayani game da koyarwarka","نبذة عن تدريسك","Un poco sobre tu docencia","Quelques mots sur votre enseignement","简单介绍你的教学工作"],
  ["Forgot password?","Ka manta kalmar sirri?","هل نسيت كلمة المرور؟","¿Olvidaste tu contraseña?","Mot de passe oublié ?","忘记密码？"],
  ["I agree to the terms of use.","Na amince da sharuɗɗan amfani.","أوافق على شروط الاستخدام.","Acepto las condiciones de uso.","J’accepte les conditions d’utilisation.","我同意使用条款。"],
  ["SECURE ACCOUNT ACCESS","SHIGAR ASUSU MAI TSARO","دخول آمن إلى الحساب","ACCESO SEGURO A LA CUENTA","ACCÈS SÉCURISÉ AU COMPTE","安全账户访问"],
  ["Set a strong password to protect your academic workspace.","Saita kalmar sirri mai ƙarfi don kare wurin aikinka na ilimi.","أنشئ كلمة مرور قوية لحماية مساحة عملك الأكاديمية.","Establece una contraseña segura para proteger tu espacio académico.","Définissez un mot de passe robuste pour protéger votre espace académique.","设置强密码以保护你的学术工作区。"],
];
const coreLocales: Array<Exclude<UiLanguage,"en">> = ["ha","ar","es","fr","zh"];
for (const [key, ha, ar, es, fr, zh] of coreWorkspaceTranslations) {
  const values = { ha, ar, es, fr, zh };
  for (const language of coreLocales) {
    if (!dictionaries[language][key]) dictionaries[language][key] = values[language];
  }
}

export function getMissingUiTranslations(values: readonly string[], language: UiLanguage): string[] {
  if (language === "en") return [];
  return values.filter((value) => !dictionaries[language][value]);
}


// Additional translations for the Create and Offline workflows.
const createOfflineTranslations: Array<[string,string,string,string,string,string]> = [
  ["What are you working on?","Me kake son yi?","ما الذي تعمل عليه؟","¿En qué estás trabajando?","Sur quoi travaillez-vous ?","你正在处理什么？"],
  ["Choose a task, add a little context and LECTURENEX will prepare a first draft for you to review.","Zaɓi aiki, ƙara ɗan bayani, sannan LECTURENEX zai shirya daftarin farko da za ka duba.","اختر مهمة وأضف بعض السياق، وسيُعدّ LECTURENEX مسودة أولى لمراجعتها.","Elige una tarea, añade algo de contexto y LECTURENEX preparará un primer borrador para que lo revises.","Choisissez une tâche, ajoutez un peu de contexte et LECTURENEX préparera un premier brouillon à relire.","选择任务并补充一些背景信息，LECTURENEX 将准备一份供你审阅的初稿。"],
  ["I want to create","Ina son ƙirƙirar","أريد إنشاء","Quiero crear","Je souhaite créer","我想创建"],
  ["Course","Kwas","المقرر","Curso","Cours","课程"],
  ["Choose a course (or continue without one)","Zaɓi kwas (ko ci gaba ba tare da shi ba)","اختر مقررًا (أو تابع من دونه)","Elige un curso (o continúa sin uno)","Choisissez un cours (ou continuez sans cours)","选择课程（也可以不选择）"],
  ["Student level","Matakin ɗalibai","المستوى الدراسي","Nivel del alumnado","Niveau des étudiants","学生层次"],
  ["Topic or subject","Maudu'i ko fanni","الموضوع أو المادة","Tema o asignatura","Sujet ou matière","主题或学科"],
  ["Language of generated content","Harshen abubuwan da aka ƙirƙira","لغة المحتوى المُنشأ","Idioma del contenido generado","Langue du contenu généré","生成内容的语言"],
  ["Choose the language for this document. This does not change your application language.","Zaɓi harshen wannan takarda. Wannan ba zai canza harshen manhajar ba.","اختر لغة هذا المستند. لن يغيّر ذلك لغة التطبيق.","Elige el idioma de este documento. Esto no cambia el idioma de la aplicación.","Choisissez la langue de ce document. Cela ne modifie pas la langue de l’application.","选择此文档的语言。这不会更改应用界面语言。"],
  ["Level of detail","Matsayin cikakken bayani","مستوى التفصيل","Nivel de detalle","Niveau de détail","详细程度"],
  ["Who is it for?","Ga wa aka shirya?","لمن هذا المحتوى؟","¿Para quién es?","À qui s’adresse ce contenu ?","面向谁？"],
  ["Number of questions","Adadin tambayoyi","عدد الأسئلة","Número de preguntas","Nombre de questions","题目数量"],
  ["Total marks","Jimillar maki","مجموع الدرجات","Puntuación total","Total des points","总分"],
  ["The assessment and marking guide will add up to this total.","Jarabawa da jagorar tantancewa za su kai wannan jimillar maki.","سيكون مجموع درجات التقييم ودليل التصحيح مساويًا لهذا الإجمالي.","La evaluación y la guía de corrección sumarán este total.","L’évaluation et le barème totaliseront ce nombre de points.","试卷和评分指南的总分将与此数值一致。"],
  ["Difficulty","Matakin wahala","مستوى الصعوبة","Dificultad","Difficulté","难度"],
  ["Course learning outcomes","Sakamakon koyon kwas","مخرجات تعلم المقرر","Resultados de aprendizaje del curso","Résultats d’apprentissage du cours","课程学习成果"],
  ["LECTURENEX will map each question to the outcomes you provide. These are your course outcomes, not AI-invented institutional standards.","LECTURENEX zai danganta kowace tambaya da sakamakon koyon da ka bayar. Waɗannan sakamakon kwas ɗinka ne, ba ƙa'idojin makaranta da AI ta ƙirƙira ba.","سيربط LECTURENEX كل سؤال بمخرجات التعلم التي تقدمها. هذه مخرجات مقررك وليست معايير مؤسسية اخترعها الذكاء الاصطناعي.","LECTURENEX vinculará cada pregunta con los resultados que proporciones. Son los resultados de tu curso, no estándares institucionales inventados por la IA.","LECTURENEX associera chaque question aux résultats que vous fournissez. Il s’agit des résultats de votre cours, et non de normes institutionnelles inventées par l’IA.","LECTURENEX 会将每道题对应到你提供的学习成果。这些是你的课程成果，而不是 AI 虚构的机构标准。"],
  ["Cognitive focus","Mayar da hankali kan tunani","التركيز المعرفي","Enfoque cognitivo","Approche cognitive","认知重点"],
  ["Question formats","Tsarin tambayoyi","أنواع الأسئلة","Formatos de preguntas","Formats de questions","题型"],
  ["Lesson duration","Tsawon lokacin darasi","مدة الدرس","Duración de la clase","Durée du cours","课程时长"],
  ["Research text to analyse","Rubutun bincike don nazari","نص البحث للتحليل","Texto de investigación para analizar","Texte de recherche à analyser","待分析的研究文本"],
  ["At least 100 characters. LECTURENEX analyses what you provide; it does not invent citations.","Aƙalla haruffa 100. LECTURENEX yana nazarin abin da ka bayar; ba ya ƙirƙirar nassoshi.","100 حرف على الأقل. يحلل LECTURENEX ما تقدمه ولا يختلق المراجع.","Al menos 100 caracteres. LECTURENEX analiza lo que aportas; no inventa citas.","Au moins 100 caractères. LECTURENEX analyse votre texte et n’invente pas de références.","至少 100 个字符。LECTURENEX 会分析你提供的内容，不会编造引用。"],
  ["Number of slides","Adadin slides","عدد الشرائح","Número de diapositivas","Nombre de diapositives","幻灯片数量"],
  ["Presentation style","Salon gabatarwa","نمط العرض","Estilo de presentación","Style de présentation","演示风格"],
  ["University professional","Salon ƙwararrun jami'a","أسلوب جامعي احترافي","Profesional universitario","Professionnel universitaire","大学专业风格"],
  ["Minimal and clean","Mai sauƙi da tsafta","بسيط ونظيف","Minimalista y limpio","Minimaliste et épuré","简约整洁"],
  ["Visual and engaging","Mai jan hankali da hotuna","مرئي وجذاب","Visual y atractivo","Visuel et attrayant","视觉丰富且吸引人"],
  ["Anything else to consider","Wani abu da ya kamata a kula da shi","أي أمر آخر يجب مراعاته","¿Algo más que debamos tener en cuenta?","Autre élément à prendre en compte","还有其他需要考虑的事项吗？"],
  ["Add teaching preferences, examples, course expectations or other helpful context...","Ƙara abubuwan da ka fi so wajen koyarwa, misalai, bukatun kwas ko wasu bayanai masu taimako...","أضف تفضيلات التدريس أو أمثلة أو توقعات المقرر أو أي سياق مفيد آخر...","Añade preferencias docentes, ejemplos, expectativas del curso u otro contexto útil...","Ajoutez vos préférences pédagogiques, des exemples, les attentes du cours ou tout autre contexte utile...","补充教学偏好、示例、课程要求或其他有帮助的背景信息……"],
  ["Your draft is ready. Open it from your library whenever you want to review or edit it.","An shirya daftarin ka. Buɗe shi daga ɗakin karatunka duk lokacin da kake son dubawa ko gyarawa.","مسودتك جاهزة. افتحها من مكتبتك متى شئت لمراجعتها أو تعديلها.","Tu borrador está listo. Ábrelo desde tu biblioteca cuando quieras revisarlo o editarlo.","Votre brouillon est prêt. Ouvrez-le depuis votre bibliothèque pour le relire ou le modifier.","草稿已准备就绪。你可以随时从资料库中打开并审阅或编辑。"],
  ["Your offline space","Wurin aikinka ba tare da intanet ba","مساحتك دون اتصال","Tu espacio sin conexión","Votre espace hors ligne","离线空间"],
  ["A private place for unfinished AI task forms and quick teaching notes you want to continue later.","Wuri na sirri don fom ɗin ayyukan AI da ba a kammala ba da gajerun bayanan koyarwa da kake son ci gaba da su daga baya.","مكان خاص لنماذج مهام الذكاء الاصطناعي غير المكتملة وملاحظات التدريس السريعة التي تريد متابعتها لاحقًا.","Un espacio privado para formularios de tareas de IA sin terminar y notas docentes que quieras continuar más tarde.","Un espace privé pour les formulaires de tâches IA inachevés et les notes pédagogiques à reprendre plus tard.","用于保存未完成的 AI 任务表单和稍后继续处理的教学笔记的私人空间。"],
  ["Export drafts","Fitar da daftari","تصدير المسودات","Exportar borradores","Exporter les brouillons","导出草稿"],
  ["Import drafts","Shigo da daftari","استيراد المسودات","Importar borradores","Importer des brouillons","导入草稿"],
  ["Keep quick notes","Ajiye gajerun bayanai","احتفظ بملاحظات سريعة","Guardar notas rápidas","Conserver des notes rapides","保存简短笔记"],
  ["Capture ideas and reminders privately. They do not automatically sync to My Library.","Ajiye ra'ayoyi da tunatarwa cikin sirri. Ba sa haɗuwa kai tsaye da My Library.","احفظ الأفكار والتذكيرات بشكل خاص. لا تتم مزامنتها تلقائيًا مع مكتبتي.","Guarda ideas y recordatorios de forma privada. No se sincronizan automáticamente con Mi biblioteca.","Enregistrez vos idées et rappels en privé. Ils ne sont pas synchronisés automatiquement avec Ma bibliothèque.","私密保存想法和提醒。它们不会自动同步到“我的资料库”。"],
  ["My Library is different","My Library ya bambanta","مكتبتي مختلفة","Mi biblioteca es diferente","Ma bibliothèque est différente","我的资料库有所不同"],
  ["Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.","Ana ajiye takardun da aka kammala a asusunka. Ana iya karanta abubuwan Library da aka haɗa a baya ba tare da intanet ba; gyaran cloud yana buƙatar intanet.","تُحفظ المستندات المكتملة في حسابك. يمكن قراءة عناصر المكتبة التي تمت مزامنتها سابقًا دون اتصال؛ أما تعديلات السحابة فتحتاج إلى الإنترنت.","Los documentos terminados se guardan en tu cuenta. Los elementos sincronizados de la biblioteca pueden leerse sin conexión; las ediciones en la nube necesitan internet.","Les documents terminés sont enregistrés dans votre compte. Les éléments déjà synchronisés peuvent être consultés hors ligne ; les modifications dans le cloud nécessitent Internet.","已完成的文档会保存到你的账户。之前同步的资料库内容可离线阅读；云端编辑需要联网。"],
  ["Private local storage","Ajiya ta sirri a na'ura","تخزين محلي خاص","Almacenamiento local privado","Stockage local privé","私人本地存储"],
  ["Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.","Daftari suna nan a wannan burauza kuma ba a aika su ga AI. LECTURENEX ba ya ɓoye wannan ajiyar. Ka guji bayanan ɗalibai na sirri ko jarabawar da ba a fitar ba. Fita daga asusu zai share daftarin na'urar.","تبقى المسودات في هذا المتصفح ولا تُرسل إلى الذكاء الاصطناعي. لا يقوم LECTURENEX بتشفير هذا التخزين. تجنب حفظ سجلات الطلاب السرية أو الامتحانات غير المنشورة. يؤدي تسجيل الخروج إلى مسح المسودات المحلية.","Los borradores permanecen en este navegador y no se envían a la IA. LECTURENEX no cifra este almacenamiento. Evita guardar expedientes confidenciales de estudiantes o exámenes no publicados. Al cerrar sesión se borran los borradores locales.","Les brouillons restent dans ce navigateur et ne sont pas envoyés à l’IA. LECTURENEX ne chiffre pas ce stockage. Évitez les dossiers confidentiels d’étudiants ou les examens non publiés. La déconnexion efface les brouillons locaux.","草稿保留在此浏览器中，不会发送给 AI。LECTURENEX 不会加密此存储。请勿保存机密学生记录或未发布的考试内容。退出登录会清除本地草稿。"],
  ["QUICK NOTES","GUNTAYEN BAYANI","ملاحظات سريعة","NOTAS RÁPIDAS","NOTES RAPIDES","快速笔记"],
  ["Capture an idea","Ajiye ra'ayi","سجّل فكرة","Anotar una idea","Noter une idée","记录想法"],
  ["Note title","Taken bayani","عنوان الملاحظة","Título de la nota","Titre de la note","笔记标题"],
  ["Write your idea, teaching reminder or plan…","Rubuta ra'ayinka, tunatarwar koyarwa ko shiri…","اكتب فكرتك أو تذكيرك التدريسي أو خطتك…","Escribe tu idea, recordatorio docente o plan…","Écrivez votre idée, rappel pédagogique ou plan…","写下你的想法、教学提醒或计划……"],
  ["Stays on this device","Zai kasance a wannan na'urar","يبقى على هذا الجهاز","Permanece en este dispositivo","Reste sur cet appareil","仅保存在此设备上"],
  ["Save offline note","Ajiye bayani ba tare da intanet ba","حفظ ملاحظة دون اتصال","Guardar nota sin conexión","Enregistrer une note hors ligne","离线保存笔记"],
  ["YOUR LOCAL WORK","AIKIN DA KE NA'URARKA","عملك المحلي","TU TRABAJO LOCAL","VOTRE TRAVAIL LOCAL","你的本地内容"],
  ["Saved for later","An ajiye don daga baya","محفوظ لوقت لاحق","Guardado para más tarde","Enregistré pour plus tard","已保存，稍后使用"],
  ["These items are not in My Library until you create and save a cloud document.","Waɗannan abubuwan ba sa cikin My Library har sai ka ƙirƙira kuma ka ajiye takarda a cloud.","لا تظهر هذه العناصر في مكتبتي حتى تنشئ مستندًا سحابيًا وتحفظه.","Estos elementos no estarán en Mi biblioteca hasta que crees y guardes un documento en la nube.","Ces éléments n’apparaissent pas dans Ma bibliothèque tant que vous n’avez pas créé et enregistré un document dans le cloud.","在创建并保存云端文档之前，这些内容不会出现在“我的资料库”中。"],
  ["Unsent academic task","Aikin ilimi da ba a aika ba","مهمة أكاديمية غير مرسلة","Tarea académica sin enviar","Tâche académique non envoyée","未提交的学术任务"],
  ["Personal note","Bayanan kai","ملاحظة شخصية","Nota personal","Note personnelle","个人笔记"],
  ["Resume task","Ci gaba da aiki","استئناف المهمة","Reanudar tarea","Reprendre la tâche","继续任务"],
  ["Nothing saved offline yet","Ba a ajiye komai ba tukuna","لم يتم حفظ أي شيء دون اتصال بعد","Todavía no hay nada guardado sin conexión","Aucun élément enregistré hors ligne pour le moment","尚未保存任何离线内容"],
  ["Use the note box above to keep ideas on this device. You can download them later.","Yi amfani da akwatin bayanin da ke sama don ajiye ra'ayoyi a wannan na'urar. Za ka iya sauke su daga baya.","استخدم مربع الملاحظات أعلاه للاحتفاظ بالأفكار على هذا الجهاز. يمكنك تنزيلها لاحقًا.","Usa el cuadro de notas de arriba para guardar ideas en este dispositivo. Puedes descargarlas más tarde.","Utilisez la zone de notes ci-dessus pour conserver vos idées sur cet appareil. Vous pourrez les télécharger plus tard.","使用上方的笔记框在此设备上保存想法。你可以稍后下载。"],
  ["Online","Kan layi","متصل","En línea","En ligne","在线"],
  ["Offline","Ba tare da intanet ba","غير متصل","Sin conexión","Hors ligne","离线"],
  ["Saved on this device","An ajiye a wannan na'urar","محفوظ على هذا الجهاز","Guardado en este dispositivo","Enregistré sur cet appareil","已保存在此设备上"],
];
for (const [key, ha, ar, es, fr, zh] of createOfflineTranslations) {
  const values = { ha, ar, es, fr, zh };
  for (const language of coreLocales) {
    if (!dictionaries[language][key]) dictionaries[language][key] = values[language];
  }
}

const focusedPageTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha:{
"Account centre":"Cibiyar asusu","Plans, usage and account limits":"Tsare-tsare, amfani da iyakokin asusu","Choose one area to view. Each screen keeps the information focused and easy to read.":"Zaɓi ɓangaren da kake son dubawa. Kowane shafi yana nuna bayanai a sarari.",
"My AI allowance":"Adadin amfani da AI na","See credits remaining and exactly when the next credit unlocks.":"Duba ragowar ƙididdiga da lokacin da na gaba zai dawo.","Workspace limits":"Iyakokin wurin aiki","Check courses, library capacity, storage and workflow limits.":"Duba darussa, ma'ajiya, ajiya da iyakokin ayyuka.","My current plan":"Tsarina na yanzu","Review the plan assigned to this account.":"Duba tsarin da aka sanya wa wannan asusu.","View all plans":"Duba duk tsare-tsare","View billing options":"Duba zaɓuɓɓukan biyan kuɗi","Checking plan access…":"Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.":"Mayar da aikin da aka ajiye yana adana saitunan aiki kawai; ba a haɗa rubutun tushen da aka manna ba. Takardun da aka kammala suna cikin Laburare na.","Ana duba tsarin ku…","Compare Free and Premium one plan at a time.":"Kwatanta Free, Pro da Premium ɗaya bayan ɗaya.","Frequently asked questions":"Tambayoyin da ake yawan yi","Get clear answers about credits, languages and upgrades.":"Samu amsoshi game da ƙididdiga, harsuna da haɓakawa.","Back":"Komawa","Compare all plans":"Kwatanta duk tsare-tsare","View Premium plans":"Duba tsare-tsaren Pro da Premium","English is included with every plan. Other AI generation languages are available with Premium.":"Turanci yana cikin duk tsare-tsare. Sauran harsunan ƙirƙirar AI suna samuwa a Pro da Premium.","Unlock multilingual AI generation":"Buɗe ƙirƙirar AI da harsuna da yawa","Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.":"Zaɓi Turanci a Free, ko duba Pro da Premium don buɗe sauran harsunan ƙirƙira na tsarin darasi, bayanan lacca, jarabawa da duk ayyukan ilimi.","Open document in My Library":"Buɗe takarda a ma'ajiyata","SAVED AUTOMATICALLY TO MY LIBRARY":"AN AJIYE TA TA KAN MA'AJIYATA","Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.":"Takardar iliminka ta shirya kuma an adana ta. Buɗe ta don dubawa, gyarawa ko fitarwa. Za ka iya rufe wannan saƙo ka same ta daga baya a ma'ajiyata.","Compare plans":"Kwatanta tsare-tsare","Previous":"Na baya","Next":"Na gaba","Refresh allowance":"Sabunta adadin amfani","Your live generation balance and next unlock time.":"Ragowar ƙirƙirar AI da lokacin buɗewar na gaba.","Account capacity limits are separate from your rolling AI credit allowance.":"Iyakokin wurin aiki sun bambanta da adadin AI na awa 24.","Paid checkout is not active yet.":"Ba a kunna biyan kuɗi ba tukuna.","Premium are being prepared. No payment is taken from this screen; exact prices and payment terms will be shown before checkout is enabled.":"Ana shirya Pro da Premium. Ba a karɓar kuɗi a wannan shafi; za a nuna farashi da sharuɗɗa kafin kunna biyan kuɗi.","Your AI allowance uses a rolling 24-hour window, not a midnight reset.":"Adadin AI naka yana aiki ne a cikin awanni 24 masu juyawa, ba sake saitawa da tsakar dare ba."
},
ar:{
"Account centre":"مركز الحساب","Plans, usage and account limits":"الخطط والاستخدام وحدود الحساب","Choose one area to view. Each screen keeps the information focused and easy to read.":"اختر قسمًا لعرضه. تعرض كل صفحة المعلومات بوضوح وتركيز.","My AI allowance":"رصيد الذكاء الاصطناعي","See credits remaining and exactly when the next credit unlocks.":"اطّلع على الرصيد المتبقي وموعد إتاحة الرصيد التالي.","Workspace limits":"حدود مساحة العمل","Check courses, library capacity, storage and workflow limits.":"راجع حدود المقررات والمكتبة والتخزين وسير العمل.","My current plan":"خطتي الحالية","Review the plan assigned to this account.":"راجع الخطة المرتبطة بهذا الحساب.","View all plans":"عرض جميع الخطط","View billing options":"عرض خيارات الفوترة","Checking plan access…":"Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.":"يحفظ استرداد المهمة إعدادات المهمة فقط؛ ولا يتضمن النص المصدر الملصق. أما المستندات المكتملة فتوجد في مكتبتي.","جارٍ التحقق من خطتك…","Compare Free and Premium one plan at a time.":"قارن بين Free وPro وPremium خطةً تلو الأخرى.","Frequently asked questions":"الأسئلة الشائعة","Get clear answers about credits, languages and upgrades.":"احصل على إجابات واضحة حول الرصيد واللغات والترقية.","Back":"رجوع","Compare all plans":"قارن جميع الخطط","View Premium plans":"عرض خطتي Pro وPremium","English is included with every plan. Other AI generation languages are available with Premium.":"الإنجليزية متاحة في جميع الخطط. وتتوفر لغات توليد الذكاء الاصطناعي الأخرى في Pro وPremium.","Unlock multilingual AI generation":"افتح توليد المحتوى بالذكاء الاصطناعي بلغات متعددة","Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.":"اختر الإنجليزية في الخطة المجانية، أو اطّلع على Pro وPremium لفتح لغات التوليد الأخرى لجميع المهام الأكاديمية.","Open document in My Library":"افتح المستند في مكتبتي","SAVED AUTOMATICALLY TO MY LIBRARY":"حُفظ تلقائيًا في مكتبتي","Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.":"مستندك الأكاديمي جاهز ومحفوظ بأمان. افتحه للمراجعة أو التعديل أو التصدير. يمكنك إغلاق هذه الرسالة والعثور عليه لاحقًا في مكتبتي.","Compare plans":"مقارنة الخطط","Previous":"السابق","Next":"التالي","Refresh allowance":"تحديث الرصيد","Your live generation balance and next unlock time.":"رصيد التوليد الحالي وموعد إتاحة الرصيد التالي.","Account capacity limits are separate from your rolling AI credit allowance.":"حدود سعة الحساب منفصلة عن رصيد الذكاء الاصطناعي المتجدد خلال 24 ساعة.","Paid checkout is not active yet.":"الدفع غير متاح بعد.","Premium are being prepared. No payment is taken from this screen; exact prices and payment terms will be shown before checkout is enabled.":"يجري إعداد Pro وPremium. لن يتم تحصيل أي مبلغ من هذه الصفحة؛ ستظهر الأسعار وشروط الدفع قبل تفعيل الشراء."
},
es:{
"Account centre":"Centro de cuenta","Plans, usage and account limits":"Planes, uso y límites de la cuenta","Choose one area to view. Each screen keeps the information focused and easy to read.":"Elige una sección. Cada pantalla presenta la información de forma clara y sencilla.","My AI allowance":"Mi cuota de IA","See credits remaining and exactly when the next credit unlocks.":"Consulta los créditos restantes y cuándo se libera el siguiente.","Workspace limits":"Límites del espacio de trabajo","Check courses, library capacity, storage and workflow limits.":"Consulta los límites de cursos, biblioteca, almacenamiento y flujos de trabajo.","My current plan":"Mi plan actual","Review the plan assigned to this account.":"Consulta el plan asignado a esta cuenta.","View all plans":"Ver todos los planes","View billing options":"Ver opciones de facturación","Checking plan access…":"Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.":"La recuperación de tareas guarda solo la configuración; no incluye el texto fuente pegado. Los documentos terminados se guardan en Mi biblioteca.","Comprobando tu plan…","Compare Free and Premium one plan at a time.":"Compara Free, Pro y Premium, un plan cada vez.","Frequently asked questions":"Preguntas frecuentes","Get clear answers about credits, languages and upgrades.":"Obtén respuestas claras sobre créditos, idiomas y mejoras.","Back":"Volver","Compare all plans":"Comparar todos los planes","View Premium plans":"Ver los planes Pro y Premium","English is included with every plan. Other AI generation languages are available with Premium.":"El inglés está incluido en todos los planes. Los demás idiomas de generación con IA están disponibles en Pro y Premium.","Unlock multilingual AI generation":"Desbloquea la generación con IA multilingüe","Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.":"Elige inglés en Free o consulta Pro y Premium para desbloquear otros idiomas de generación en todas las tareas académicas.","Open document in My Library":"Abrir documento en Mi biblioteca","SAVED AUTOMATICALLY TO MY LIBRARY":"GUARDADO AUTOMÁTICAMENTE EN MI BIBLIOTECA","Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.":"Tu documento académico está listo y guardado de forma segura. Ábrelo para revisarlo, editarlo o exportarlo. Puedes cerrar este aviso y encontrarlo más tarde en Mi biblioteca.","Compare plans":"Comparar planes","Previous":"Anterior","Next":"Siguiente","Refresh allowance":"Actualizar cuota","Your live generation balance and next unlock time.":"Tu saldo de generación actual y la próxima liberación.","Account capacity limits are separate from your rolling AI credit allowance.":"Los límites de capacidad de la cuenta son independientes de la cuota de IA de 24 horas.","Paid checkout is not active yet.":"El pago aún no está disponible.","Premium are being prepared. No payment is taken from this screen; exact prices and payment terms will be shown before checkout is enabled.":"Estamos preparando Pro y Premium. Esta pantalla no realiza ningún cobro; mostraremos los precios y condiciones antes de activar el pago."
},
fr:{
"Account centre":"Espace du compte","Plans, usage and account limits":"Offres, utilisation et limites du compte","Choose one area to view. Each screen keeps the information focused and easy to read.":"Choisissez une rubrique. Chaque écran présente les informations de façon claire et ciblée.","My AI allowance":"Mon quota IA","See credits remaining and exactly when the next credit unlocks.":"Consultez les crédits restants et l’heure de disponibilité du prochain crédit.","Workspace limits":"Limites de l’espace de travail","Check courses, library capacity, storage and workflow limits.":"Consultez les limites des cours, de la bibliothèque, du stockage et des processus.","My current plan":"Mon offre actuelle","Review the plan assigned to this account.":"Consultez l’offre associée à ce compte.","View all plans":"Voir toutes les offres","View billing options":"Voir les options de facturation","Checking plan access…":"Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.":"La récupération d’une tâche enregistre uniquement ses paramètres ; le texte source collé n’est pas inclus. Les documents terminés se trouvent dans Ma bibliothèque.","Vérification de votre offre…","Compare Free and Premium one plan at a time.":"Comparez Free, Pro et Premium, une offre à la fois.","Frequently asked questions":"Questions fréquentes","Get clear answers about credits, languages and upgrades.":"Obtenez des réponses claires sur les crédits, les langues et les changements d’offre.","Back":"Retour","Compare all plans":"Comparer toutes les offres","View Premium plans":"Voir les offres Pro et Premium","English is included with every plan. Other AI generation languages are available with Premium.":"L’anglais est inclus dans toutes les offres. Les autres langues de génération IA sont disponibles avec Pro et Premium.","Unlock multilingual AI generation":"Débloquer la génération IA multilingue","Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.":"Choisissez l’anglais avec Free, ou consultez Pro et Premium pour débloquer les autres langues de génération pour toutes les tâches académiques.","Open document in My Library":"Ouvrir le document dans Ma bibliothèque","SAVED AUTOMATICALLY TO MY LIBRARY":"ENREGISTRÉ AUTOMATIQUEMENT DANS MA BIBLIOTHÈQUE","Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.":"Votre document académique est prêt et enregistré en toute sécurité. Ouvrez-le pour le relire, le modifier ou l’exporter. Vous pouvez fermer ce message et le retrouver plus tard dans Ma bibliothèque.","Compare plans":"Comparer les offres","Previous":"Précédent","Next":"Suivant","Refresh allowance":"Actualiser le quota","Your live generation balance and next unlock time.":"Votre solde de génération actuel et la prochaine disponibilité.","Account capacity limits are separate from your rolling AI credit allowance.":"Les limites de capacité du compte sont distinctes du quota IA glissant sur 24 heures.","Paid checkout is not active yet.":"Le paiement n’est pas encore activé.","Premium are being prepared. No payment is taken from this screen; exact prices and payment terms will be shown before checkout is enabled.":"Les offres Pro et Premium sont en préparation. Aucun paiement n’est prélevé depuis cet écran ; les prix et conditions seront affichés avant l’activation du paiement."
},
zh:{
"Account centre":"账户中心","Plans, usage and account limits":"套餐、使用情况和账户限制","Choose one area to view. Each screen keeps the information focused and easy to read.":"请选择要查看的部分。每个页面都专注展示清晰易读的信息。","My AI allowance":"我的 AI 额度","See credits remaining and exactly when the next credit unlocks.":"查看剩余额度以及下一次额度恢复的时间。","Workspace limits":"工作区限制","Check courses, library capacity, storage and workflow limits.":"查看课程、资料库容量、存储和工作流限制。","My current plan":"我的当前套餐","Review the plan assigned to this account.":"查看此账户当前使用的套餐。","View all plans":"查看全部套餐","View billing options":"查看账单选项","Checking plan access…":"Task recovery saves task settings only; pasted source text is not included. Completed documents belong in My Library.":"任务恢复只保存任务设置，不包含粘贴的源文本。已完成的文档保存在我的资料库。","正在检查您的套餐…","Compare Free and Premium one plan at a time.":"逐个比较 Free、Pro 和 Premium 套餐。","Frequently asked questions":"常见问题","Get clear answers about credits, languages and upgrades.":"了解额度、语言和升级相关问题。","Back":"返回","Compare all plans":"比较全部套餐","View Premium plans":"查看 Pro 和 Premium 套餐","English is included with every plan. Other AI generation languages are available with Premium.":"所有套餐均包含英语。其他 AI 生成语言可通过 Pro 和 Premium 使用。","Unlock multilingual AI generation":"解锁多语言 AI 生成","Choose English on Free, or view Premium to unlock the other generation languages for lesson plans, lecture notes, assessments and every academic task.":"Free 套餐使用英语；查看 Pro 和 Premium，即可为所有学术任务解锁其他生成语言。","Open document in My Library":"在我的资料库中打开文档","SAVED AUTOMATICALLY TO MY LIBRARY":"已自动保存到我的资料库","Your academic document is ready and safely saved. Open it now to review, edit or export it. You can close this message and find it later in My Library.":"学术文档已生成并安全保存。现在可以打开文档进行审核、编辑或导出。关闭此提示后，仍可在我的资料库中找到它。","Compare plans":"比较套餐","Previous":"上一项","Next":"下一项","Refresh allowance":"刷新额度","Your live generation balance and next unlock time.":"当前生成额度及下一次恢复时间。","Account capacity limits are separate from your rolling AI credit allowance.":"账户容量限制与滚动 24 小时 AI 额度相互独立。","Paid checkout is not active yet.":"付费结账尚未启用。","Premium are being prepared. No payment is taken from this screen; exact prices and payment terms will be shown before checkout is enabled.":"Pro 和 Premium 正在准备中。此页面不会收取费用；启用结账前会展示准确价格和付款条款。"
}
};
for (const language of Object.keys(focusedPageTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language],focusedPageTranslations[language]);

const accountFaqTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha:{
"When do my AI credits refresh?":"Yaushe ƙididdigar AI za ta sabunta?","Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock.":"Adadin AI naka yana aiki ne cikin awa 24 masu juyawa, ba a tsakar dare ba. Kowane nasarar ƙirƙira yana dawo da ƙididdiga ɗaya bayan awa 24. Agogon shafin adadin amfani yana nuna lokacin buɗewar na gaba.",
"What counts as one AI credit?":"Me ake ƙirga a matsayin amfani da AI ɗaya?","One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations.":"Kowane nasarar ƙirƙirar takarda ɗaya tana amfani da ƙididdiga ɗaya, kamar bayanan lacca, tsarin darasi, jarabawa, jagorar tantancewa, tsarin kwas, taƙaitaccen bincike ko gabatarwa. Ƙirƙirar da ta gaza ba ta cin ƙididdiga.",
"Does my library allowance reset?":"Shin iyakar ma'ajiya tana sake saitawa?","No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files.":"A'a. Adadin takardu da ajiyar bayanai iyakokin asusu ne, ba na rana ko wata ba. Suna nan har sai ka goge takardu ko tsarin asusunka ya canza. Ajiyar nan tana auna rubutu da bayanan takardu, ba PDF ko PowerPoint da aka fitar ba.",
"Which languages can I use?":"Wane harshe zan iya amfani da shi?","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Premium unlock the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Duk tsare-tsare suna tallafa wa harsunan manhaja shida: Turanci, Hausa, Larabci, Sifaniyanci, Faransanci da Sinanci. Free yana ƙirƙirar duk takardun ilimi da Turanci. Pro da Premium suna buɗe sauran harsunan ƙirƙira, ciki har da Yarbanci da Igbo, ga duk ayyukan ilimi.",
"Can I upgrade to Pro or Premium now?":"Zan iya haɓakawa zuwa Pro ko Premium yanzu?","The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment.":"Ana shirya iyakokin tsare-tsare da hanyoyin haɓakawa, amma ba a kunna biyan kuɗi ko tsare-tsaren biya ba tukuna. Ba za a cire maka kuɗi idan ka duba tsare-tsare ba. Za mu bayyana farashi, lokacin biya, hanyoyin biya, sabuntawa da soke biyan kuɗi kafin karɓar kuɗi.",
"What happens if an AI provider is unavailable?":"Me zai faru idan mai ba da AI bai samu ba?","LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request.":"LECTURENEX na iya gwada sauran masu ba da AI da aka saita. Idan har yanzu ba a iya kammala buƙata ba, manhajar za ta nuna kuskure mai bayani. Ba za a ƙirga aikin da bai kammala ba a matsayin nasara ko cire ƙididdiga ba.",
"Does a larger plan guarantee more accurate academic work?":"Shin babban tsari yana tabbatar da ingantaccen aikin ilimi?","No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material.":"A'a. Babban tsari yana ƙara iyaka da buɗe zaɓuɓɓukan ƙirƙira, amma ba ya tabbatar da gaskiyar bayanai. Malamai su duba tushe, manazarta, tambayoyin jarabawa da jagorar tantancewa kafin amfani ko rarraba kayan ilimi."
},
ar:{
"When do my AI credits refresh?":"متى تتجدد أرصدة الذكاء الاصطناعي؟","Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock.":"يعمل رصيد الذكاء الاصطناعي ضمن نافذة متجددة مدتها 24 ساعة، وليس عند منتصف الليل. يعود رصيد واحد بعد مرور 24 ساعة على كل عملية إنشاء ناجحة. يعرض العد التنازلي في صفحة الرصيد موعد الإتاحة التالي.",
"What counts as one AI credit?":"ما الذي يُحتسب رصيدًا واحدًا للذكاء الاصطناعي؟","One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations.":"تستهلك كل عملية إنشاء أكاديمية ناجحة رصيدًا واحدًا، سواء أنشأت ملاحظات محاضرة أو خطة درس أو تقييمًا أو دليل تصحيح أو مخطط مقرر أو ملخص بحث أو عرضًا تقديميًا. لا تُحتسب الطلبات الفاشلة كعمليات ناجحة.",
"Does my library allowance reset?":"هل يُعاد ضبط حد مكتبتي؟","No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files.":"لا. عدد المستندات المحفوظة وسعة المحتوى المحفوظ حدود لسعة الحساب وليست حصصًا يومية أو شهرية. تبقى حتى تحذف المستندات أو تتغير خطتك. تقيس السعة النصوص والمحتوى المنظم المحفوظ، وليس ملفات PDF أو PowerPoint المُصدّرة.",
"Which languages can I use?":"ما اللغات التي يمكنني استخدامها؟","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Premium unlock the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"تدعم جميع الخطط لغات واجهة التطبيق الست: الإنجليزية والهوسا والعربية والإسبانية والفرنسية والصينية. ينشئ المستخدم المجاني جميع المستندات الأكاديمية بالإنجليزية. وتفتح Pro وPremium لغات التوليد الأخرى المدعومة، بما فيها اليوروبا والإيغبو، لجميع المهام الأكاديمية.",
"Can I upgrade to Pro or Premium now?":"هل يمكنني الترقية إلى Pro أو Premium الآن؟","The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment.":"يجري إعداد حدود الخطط ومسارات الترقية، لكن الدفع وتفعيل الخطط المدفوعة غير متاحين بعد. لن يتم تحصيل أي مبلغ عند عرض الخطط. سنعلن الأسعار وفترة الفوترة وطرق الدفع وشروط التجديد والإلغاء قبل قبول المدفوعات.",
"What happens if an AI provider is unavailable?":"ماذا يحدث إذا تعذر الوصول إلى مزود الذكاء الاصطناعي؟","LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request.":"يمكن لـ LECTURENEX تجربة مزودي ذكاء اصطناعي بديلين تم إعدادهم. إذا تعذر إكمال الطلب، تعرض المنصة رسالة خطأ توضح الإجراء المطلوب. لا يجوز تسجيل التوليد غير المكتمل كنجاح أو خصم رصيد مقابل طلب فاشل.",
"Does a larger plan guarantee more accurate academic work?":"هل تضمن الخطة الأعلى دقة أكبر للمحتوى الأكاديمي؟","No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material.":"لا. تزيد الخطة الأعلى السعة وتفتح خيارات التوليد، لكنها لا تضمن صحة المعلومات. ينبغي للمحاضرين مراجعة المصادر والمراجع وأسئلة التقييم وإرشادات التصحيح قبل استخدام المواد الأكاديمية أو توزيعها."
},
es:{
"When do my AI credits refresh?":"¿Cuándo se renuevan mis créditos de IA?","Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock.":"Tu cuota de IA funciona en una ventana móvil de 24 horas, no se reinicia a medianoche. Cada generación correcta devuelve un crédito al cumplir 24 horas. La cuenta atrás de tu página de cuota muestra la próxima liberación.",
"What counts as one AI credit?":"¿Qué cuenta como un crédito de IA?","One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations.":"Cada generación académica completada consume un crédito, ya sea para apuntes, un plan de clase, una evaluación, una guía de calificación, un programa de curso, un resumen de investigación o una presentación. Las solicitudes fallidas no cuentan como generaciones completadas.",
"Does my library allowance reset?":"¿Se reinicia el límite de mi biblioteca?","No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files.":"No. El número de documentos y el almacenamiento de contenido son límites de capacidad de la cuenta, no cuotas diarias ni mensuales. Se mantienen hasta que elimines documentos o cambie tu plan. El almacenamiento mide texto y contenido estructurado guardado, no archivos PDF o PowerPoint exportados.",
"Which languages can I use?":"¿Qué idiomas puedo utilizar?","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Premium unlock the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Todos los planes pueden usar los seis idiomas de la interfaz: inglés, hausa, árabe, español, francés y chino. Free genera todos los documentos académicos en inglés. Pro y Premium desbloquean los demás idiomas de generación compatibles, incluidos yoruba e igbo, para todas las tareas académicas.",
"Can I upgrade to Pro or Premium now?":"¿Puedo pasar a Pro o Premium ahora?","The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment.":"Estamos preparando los límites y las opciones de mejora, pero el pago y la activación de planes de pago aún no están disponibles. Consultar los planes no genera ningún cargo. Publicaremos precios, periodo de facturación, métodos de pago y condiciones de renovación y cancelación antes de aceptar pagos.",
"What happens if an AI provider is unavailable?":"¿Qué ocurre si un proveedor de IA no está disponible?","LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request.":"LECTURENEX puede probar otros proveedores de IA configurados. Si el servicio no puede completar la solicitud, la aplicación debe mostrar un error con una acción clara. No debe marcar una generación incompleta como correcta ni descontar un crédito por una solicitud fallida.",
"Does a larger plan guarantee more accurate academic work?":"¿Un plan superior garantiza trabajos académicos más precisos?","No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material.":"No. Un plan superior aumenta la capacidad y desbloquea opciones de generación, pero no garantiza la exactitud de los datos. El profesorado debe revisar las fuentes, referencias, preguntas de evaluación y guías de calificación antes de utilizar o distribuir el material."
},
fr:{
"When do my AI credits refresh?":"Quand mes crédits IA sont-ils renouvelés ?","Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock.":"Votre quota IA fonctionne sur une période glissante de 24 heures, et non avec une remise à zéro à minuit. Chaque génération réussie rend un crédit après 24 heures. Le compte à rebours de votre page de quota indique la prochaine disponibilité.",
"What counts as one AI credit?":"Qu’est-ce qui compte comme un crédit IA ?","One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations.":"Chaque génération académique réussie consomme un crédit, qu’il s’agisse de notes de cours, d’un plan de leçon, d’une évaluation, d’un guide de correction, d’un plan de cours, d’un résumé de recherche ou d’une présentation. Les demandes échouées ne sont pas comptabilisées.",
"Does my library allowance reset?":"La limite de ma bibliothèque est-elle réinitialisée ?","No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files.":"Non. Le nombre de documents et le stockage du contenu sont des limites de capacité du compte, pas des quotas quotidiens ou mensuels. Ils restent en place jusqu’à la suppression de documents ou à un changement d’offre. Le stockage mesure le texte et le contenu structuré enregistrés, pas les fichiers PDF ou PowerPoint exportés.",
"Which languages can I use?":"Quelles langues puis-je utiliser ?","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Premium unlock the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Toutes les offres prennent en charge les six langues de l’interface : anglais, haoussa, arabe, espagnol, français et chinois. Free génère tous les documents académiques en anglais. Pro et Premium débloquent les autres langues de génération prises en charge, dont le yoruba et l’igbo, pour toutes les tâches académiques.",
"Can I upgrade to Pro or Premium now?":"Puis-je passer à Pro ou Premium maintenant ?","The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment.":"Les limites et les parcours de mise à niveau sont en préparation, mais le paiement et l’activation des offres payantes ne sont pas encore disponibles. Consulter les offres ne déclenche aucun paiement. Les prix, périodes de facturation, moyens de paiement et conditions de renouvellement et d’annulation seront publiés avant toute activation.",
"What happens if an AI provider is unavailable?":"Que se passe-t-il si un fournisseur d’IA est indisponible ?","LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request.":"LECTURENEX peut essayer d’autres fournisseurs d’IA configurés. Si le service ne peut toujours pas terminer la demande, l’application doit afficher une erreur indiquant la marche à suivre. Une génération inachevée ne doit pas être considérée comme réussie ni consommer un crédit.",
"Does a larger plan guarantee more accurate academic work?":"Une offre supérieure garantit-elle un travail académique plus exact ?","No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material.":"Non. Une offre supérieure augmente la capacité et débloque des options de génération, mais ne garantit pas l’exactitude des faits. Les enseignants doivent vérifier les sources, références, questions d’évaluation et consignes de correction avant d’utiliser ou de diffuser le contenu."
},
zh:{
"When do my AI credits refresh?":"我的 AI 额度何时恢复？","Your AI allowance uses a rolling 24-hour window, not a midnight reset. Each successful generation returns one credit exactly when that generation reaches 24 hours old. The countdown on your allowance page shows the next expected unlock.":"AI 额度采用滚动 24 小时窗口，而不是每天午夜重置。每次成功生成在满 24 小时后返还一个额度。额度页面的倒计时会显示下一次恢复时间。",
"What counts as one AI credit?":"什么情况会消耗一个 AI 额度？","One successful AI generation request uses one credit, whether it creates lecture notes, a lesson plan, an assessment, a marking guide, a course outline, a research summary or a presentation. Failed requests are not counted as successful generations.":"每次成功生成学术内容都会消耗一个额度，包括讲义、教案、测评、评分指南、课程大纲、研究摘要或演示文稿。失败的请求不会计为成功生成。",
"Does my library allowance reset?":"我的资料库额度会重置吗？","No. Saved-document count and saved-content storage are account capacity limits, not daily or monthly allowances. They remain until you delete saved documents or your plan changes. Storage measures saved text and structured content, not exported PDF or PowerPoint files.":"不会。已保存文档数量和内容存储空间属于账户容量限制，不是每日或每月额度。它们会一直保留，直到删除文档或套餐发生变化。存储量统计已保存的文本和结构化内容，不包括导出的 PDF 或 PowerPoint 文件。",
"Which languages can I use?":"我可以使用哪些语言？","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Premium unlock the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"所有套餐均可使用六种应用界面语言：英语、豪萨语、阿拉伯语、西班牙语、法语和中文。Free 套餐的所有学术内容均使用英语生成。Pro 和 Premium 可为教案、讲义、测评及其他学术任务解锁约鲁巴语、伊博语等受支持的生成语言。",
"Can I upgrade to Pro or Premium now?":"现在可以升级到 Pro 或 Premium 吗？","The plan limits and upgrade paths are being prepared, but paid checkout and paid-plan activation are not available yet. You will not be charged by viewing plans. We will publish the price, billing period, payment options, renewal and cancellation terms before accepting payment.":"套餐限制和升级流程正在准备中，但付费结账和付费套餐激活尚未开放。查看套餐不会产生费用。正式收款前，我们会公布价格、计费周期、付款方式以及续费和取消条款。",
"What happens if an AI provider is unavailable?":"如果 AI 服务提供商不可用，会怎样？","LECTURENEX can try configured alternative AI providers. If the service still cannot complete a request, the app should show an actionable error. It must not mark an unfinished generation as successful or charge a credit for a failed request.":"LECTURENEX 可以尝试已配置的其他 AI 服务商。如果仍无法完成请求，应用会显示明确的错误和后续操作提示。未完成的生成不会标记为成功，也不会扣除失败请求的额度。",
"Does a larger plan guarantee more accurate academic work?":"更高套餐是否保证学术内容更准确？","No. A higher plan increases available capacity and unlocks generation options; it does not guarantee factual accuracy. Lecturers should review sources, references, assessment questions and marking guidance before using or distributing academic material.":"不能。更高套餐会增加使用容量并解锁生成选项，但不保证事实准确性。教师在使用或分发学术材料前，应检查来源、参考文献、测评题目和评分指南。"
}
};
for (const language of Object.keys(accountFaqTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language],accountFaqTranslations[language]);

const websiteSettingsTranslations = {"ha":{"LECTURENEX website":"Gidan yanar gizon LECTURENEX","Explore the official product website and updates":"Duba shafin samfurinmu na hukuma da sabbin bayanai","Visit the official LECTURENEX website":"Ziyarci gidan yanar gizon LECTURENEX na hukuma","Davonium Technologies owner workspace":"Wurin aikin mai kamfani na Davonium Technologies","Private platform overview and lecturer feedback":"Bayanan dandamali na sirri da ra'ayoyin malamai"},"ar":{"LECTURENEX website":"موقع LECTURENEX","Explore the official product website and updates":"استكشف الموقع الرسمي للمنتج وآخر التحديثات","Visit the official LECTURENEX website":"زيارة موقع LECTURENEX الرسمي","Davonium Technologies owner workspace":"مساحة مالك Davonium Technologies","Private platform overview and lecturer feedback":"نظرة خاصة على المنصة وملاحظات المحاضرين"},"es":{"LECTURENEX website":"Sitio web de LECTURENEX","Explore the official product website and updates":"Explora el sitio oficial del producto y sus novedades","Visit the official LECTURENEX website":"Visitar el sitio web oficial de LECTURENEX","Davonium Technologies owner workspace":"Espacio del propietario de Davonium Technologies","Private platform overview and lecturer feedback":"Resumen privado de la plataforma y comentarios del profesorado"},"fr":{"LECTURENEX website":"Site web LECTURENEX","Explore the official product website and updates":"Découvrez le site officiel du produit et ses actualités","Visit the official LECTURENEX website":"Visiter le site officiel de LECTURENEX","Davonium Technologies owner workspace":"Espace propriétaire de Davonium Technologies","Private platform overview and lecturer feedback":"Vue privée de la plateforme et retours des enseignants"},"zh":{"LECTURENEX website":"LECTURENEX 官方网站","Explore the official product website and updates":"了解产品官方网站和最新动态","Visit the official LECTURENEX website":"访问 LECTURENEX 官方网站","Davonium Technologies owner workspace":"Davonium Technologies 所有者工作区","Private platform overview and lecturer feedback":"私密平台概览与教师反馈"}} as const;
for (const language of Object.keys(websiteSettingsTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], websiteSettingsTranslations[language]);

const ownerDashboardTranslations = {"ha":{"Owner workspace":"Wurin aikin mai kamfani","Platform activity and lecturer feedback, in one private place.":"Ayyukan dandamali da ra'ayoyin malamai a wuri guda na sirri.","Refresh data":"Sabunta bayanai","new feedback":"sabon ra'ayi","Registered accounts":"Asusun da aka yi rajista","Courses created":"Darussan da aka ƙirƙira","Saved academic documents":"Takardun ilimi da aka ajiye","AI generations":"Ƙirƙirar AI","AI generations · 7 days":"Ƙirƙirar AI · kwanaki 7","Active academic workflows":"Tsarin ayyukan ilimi masu aiki","LECTURER VOICE":"RA'AYIN MALAMAI","Feedback inbox":"Akwatin saƙonnin ra'ayi","submissions recorded":"an tattara ra'ayoyi","awaiting review":"suna jiran dubawa","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Wurin mai kamfani ne na sirri; mai kamfani da aka tabbatar ne kaɗai zai iya ganin bayanan dandamali da ra'ayoyi."},"ar":{"Owner workspace":"مساحة المالك","Platform activity and lecturer feedback, in one private place.":"نشاط المنصة وملاحظات المحاضرين في مساحة خاصة واحدة.","Refresh data":"تحديث البيانات","new feedback":"ملاحظات جديدة","Registered accounts":"الحسابات المسجلة","Courses created":"المقررات المنشأة","Saved academic documents":"المستندات الأكاديمية المحفوظة","AI generations":"عمليات إنشاء الذكاء الاصطناعي","AI generations · 7 days":"عمليات إنشاء الذكاء الاصطناعي · 7 أيام","Active academic workflows":"مسارات العمل الأكاديمية النشطة","LECTURER VOICE":"آراء المحاضرين","Feedback inbox":"صندوق الملاحظات","submissions recorded":"ملاحظة مسجلة","awaiting review":"بانتظار المراجعة","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"مساحة خاصة بالمالك؛ لا يمكن الاطلاع على مؤشرات المنصة والملاحظات إلا من حساب المالك الموثّق."},"es":{"Owner workspace":"Espacio del propietario","Platform activity and lecturer feedback, in one private place.":"Actividad de la plataforma y comentarios del profesorado en un único espacio privado.","Refresh data":"Actualizar datos","new feedback":"comentarios nuevos","Registered accounts":"Cuentas registradas","Courses created":"Cursos creados","Saved academic documents":"Documentos académicos guardados","AI generations":"Generaciones de IA","AI generations · 7 days":"Generaciones de IA · 7 días","Active academic workflows":"Flujos académicos activos","LECTURER VOICE":"VOZ DEL PROFESORADO","Feedback inbox":"Bandeja de comentarios","submissions recorded":"envíos registrados","awaiting review":"pendientes de revisión","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Espacio privado del propietario; las métricas y los comentarios solo son visibles para la cuenta verificada."},"fr":{"Owner workspace":"Espace propriétaire","Platform activity and lecturer feedback, in one private place.":"Activité de la plateforme et retours des enseignants dans un espace privé unique.","Refresh data":"Actualiser les données","new feedback":"nouveaux retours","Registered accounts":"Comptes inscrits","Courses created":"Cours créés","Saved academic documents":"Documents académiques enregistrés","AI generations":"Générations IA","AI generations · 7 days":"Générations IA · 7 jours","Active academic workflows":"Flux académiques actifs","LECTURER VOICE":"PAROLE DES ENSEIGNANTS","Feedback inbox":"Boîte de réception des retours","submissions recorded":"retours enregistrés","awaiting review":"en attente de révision","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Espace privé du propriétaire ; les indicateurs et retours sont réservés au compte propriétaire vérifié."},"zh":{"Owner workspace":"所有者工作区","Platform activity and lecturer feedback, in one private place.":"在一个私密空间中查看平台活动和教师反馈。","Refresh data":"刷新数据","new feedback":"条新反馈","Registered accounts":"注册账户","Courses created":"已创建课程","Saved academic documents":"已保存学术文档","AI generations":"AI 生成次数","AI generations · 7 days":"AI 生成次数 · 7 天","Active academic workflows":"活跃学术工作流程","LECTURER VOICE":"教师反馈","Feedback inbox":"反馈收件箱","submissions recorded":"条反馈记录","awaiting review":"等待审核","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"所有者专属私密工作区；平台汇总指标和反馈仅对经过验证的所有者账户开放。"}} as const;
for (const language of Object.keys(ownerDashboardTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], ownerDashboardTranslations[language]);

const settingsSupportTranslations = {"ha":{"Your identity, institution and teaching context.":"Bayanan ka, cibiyarka da yanayin koyarwarka.","Choose a comfortable visual style and readable text size.":"Zaɓi yanayin gani mai daɗi da girman rubutu mai sauƙin karantawa.","Review your account, privacy information and sign-in controls.":"Duba asusunka, bayanan sirri da hanyoyin shiga.","Understand what remains available when your connection is interrupted.":"Fahimci abubuwan da za ka iya amfani da su idan intanet ya katse.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Aika ra'ayi ga ƙungiyar LECTURENEX ko neman taimako kan wurin aikinka na ilimi.","Choose which LECTURENEX updates you receive and where they appear.":"Zaɓi sanarwar LECTURENEX da kake son karɓa da inda za su bayyana.","Your name, institution, discipline and teaching context":"Sunanka, cibiyarka, fannin karatu da yanayin koyarwa","Privacy notice, terms and account access":"Sanarwar sirri, sharuɗɗa da damar shiga asusu","Last-synced profile, courses, library and offline notes":"Bayanan martaba, darussa, ma'ajiya da bayanan offline da aka daidaita na ƙarshe","Send feedback or get help with LECTURENEX":"Aika ra'ayi ko neman taimako kan LECTURENEX","In-app alerts, browser push and notification preferences":"Sanarwar cikin manhaja, ta burauza da zaɓin sanarwa","Support and feedback":"Taimako da ra'ayi","Notification preferences":"Zaɓin sanarwa","Choose the updates that matter to your academic work.":"Zaɓi sanarwar da suka shafi aikinka na ilimi.","In-app notifications":"Sanarwar cikin manhaja","Outside-app push notifications":"Sanarwar turawa daga wajen manhaja","Billing and subscription":"Biyan kuɗi da rajista","Account and security":"Asusu da tsaro","Academic work":"Aikin ilimi","Academic engagement reminders":"Tunatarwar ci gaba da aikin ilimi","Product announcements":"Sabbin sanarwar samfur","Weekly digest":"Taƙaitaccen rahoton mako-mako","Read privacy notice":"Karanta sanarwar sirri","Read terms of service":"Karanta sharuɗɗan amfani","Cookies and browser storage":"Kukis da ajiyar burauza","Send feedback":"Aika ra'ayi","How useful is LECTURENEX?":"Yaya amfanin LECTURENEX?","Not useful yet":"Bai yi amfani sosai ba tukuna","Needs improvement":"Yana buƙatar ingantawa","Fair":"Matsakaici","Very useful":"Yana da amfani sosai","Excellent":"Madalla","A short description":"Takaitaccen bayani","What happened? What were you trying to do? What should we improve?":"Me ya faru? Me kake ƙoƙarin yi? Me ya kamata mu inganta?","Please do not include student names, confidential records, passwords or private examination material.":"Kada ka haɗa sunayen ɗalibai, bayanan sirri, kalmomin sirri ko kayan jarabawa na sirri."},"ar":{"Your identity, institution and teaching context.":"هويتك ومؤسستك وسياقك التدريسي.","Choose a comfortable visual style and readable text size.":"اختر مظهرًا مريحًا وحجم نص يسهل قراءته.","Review your account, privacy information and sign-in controls.":"راجع حسابك ومعلومات الخصوصية وإعدادات تسجيل الدخول.","Understand what remains available when your connection is interrupted.":"تعرّف على الميزات المتاحة عند انقطاع الاتصال بالإنترنت.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"أرسل ملاحظاتك إلى فريق LECTURENEX أو اطلب المساعدة في استخدام مساحة عملك الأكاديمية.","Choose which LECTURENEX updates you receive and where they appear.":"اختر تحديثات LECTURENEX التي تريد تلقيها ومكان ظهورها.","Your name, institution, discipline and teaching context":"اسمك ومؤسستك وتخصصك وسياقك التدريسي","Privacy notice, terms and account access":"إشعار الخصوصية والشروط والوصول إلى الحساب","Last-synced profile, courses, library and offline notes":"آخر ملف شخصي ومقررات ومكتبة وملاحظات تمت مزامنتها","Send feedback or get help with LECTURENEX":"أرسل ملاحظاتك أو احصل على مساعدة بشأن LECTURENEX","In-app alerts, browser push and notification preferences":"تنبيهات التطبيق وإشعارات المتصفح وتفضيلات الإشعارات","Support and feedback":"الدعم والملاحظات","Notification preferences":"تفضيلات الإشعارات","Choose the updates that matter to your academic work.":"اختر التحديثات المهمة لعملك الأكاديمي.","In-app notifications":"إشعارات داخل التطبيق","Outside-app push notifications":"إشعارات فورية خارج التطبيق","Billing and subscription":"الفوترة والاشتراك","Account and security":"الحساب والأمان","Academic work":"العمل الأكاديمي","Academic engagement reminders":"تذكيرات متابعة العمل الأكاديمي","Product announcements":"إعلانات المنتج","Weekly digest":"ملخص أسبوعي","Read privacy notice":"قراءة إشعار الخصوصية","Read terms of service":"قراءة شروط الاستخدام","Cookies and browser storage":"ملفات تعريف الارتباط وتخزين المتصفح","Send feedback":"إرسال ملاحظات","How useful is LECTURENEX?":"ما مدى فائدة LECTURENEX؟","Not useful yet":"غير مفيد حتى الآن","Needs improvement":"يحتاج إلى تحسين","Fair":"مقبول","Very useful":"مفيد جدًا","Excellent":"ممتاز","A short description":"وصف موجز","What happened? What were you trying to do? What should we improve?":"ماذا حدث؟ ما الذي كنت تحاول القيام به؟ وما الذي ينبغي تحسينه؟","Please do not include student names, confidential records, passwords or private examination material.":"يرجى عدم تضمين أسماء الطلاب أو السجلات السرية أو كلمات المرور أو مواد الامتحانات الخاصة."},"es":{"Your identity, institution and teaching context.":"Tu identidad, institución y contexto docente.","Choose a comfortable visual style and readable text size.":"Elige un estilo visual cómodo y un tamaño de texto legible.","Review your account, privacy information and sign-in controls.":"Revisa tu cuenta, la información de privacidad y los controles de acceso.","Understand what remains available when your connection is interrupted.":"Conoce qué funciones siguen disponibles cuando se interrumpe la conexión.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Comparte tus comentarios con el equipo de LECTURENEX o solicita ayuda para usar tu espacio académico.","Choose which LECTURENEX updates you receive and where they appear.":"Elige qué novedades de LECTURENEX recibes y dónde aparecen.","Your name, institution, discipline and teaching context":"Tu nombre, institución, disciplina y contexto docente","Privacy notice, terms and account access":"Aviso de privacidad, condiciones y acceso a la cuenta","Last-synced profile, courses, library and offline notes":"Perfil, cursos, biblioteca y notas sin conexión de la última sincronización","Send feedback or get help with LECTURENEX":"Enviar comentarios u obtener ayuda con LECTURENEX","In-app alerts, browser push and notification preferences":"Alertas en la aplicación, notificaciones del navegador y preferencias","Support and feedback":"Ayuda y comentarios","Notification preferences":"Preferencias de notificaciones","Choose the updates that matter to your academic work.":"Elige las novedades importantes para tu trabajo académico.","In-app notifications":"Notificaciones en la aplicación","Outside-app push notifications":"Notificaciones push externas","Billing and subscription":"Facturación y suscripción","Account and security":"Cuenta y seguridad","Academic work":"Trabajo académico","Academic engagement reminders":"Recordatorios de actividad académica","Product announcements":"Anuncios del producto","Weekly digest":"Resumen semanal","Read privacy notice":"Leer el aviso de privacidad","Read terms of service":"Leer las condiciones del servicio","Cookies and browser storage":"Cookies y almacenamiento del navegador","Send feedback":"Enviar comentarios","How useful is LECTURENEX?":"¿Qué utilidad tiene LECTURENEX?","Not useful yet":"Todavía no es útil","Needs improvement":"Necesita mejoras","Fair":"Aceptable","Very useful":"Muy útil","Excellent":"Excelente","A short description":"Una breve descripción","What happened? What were you trying to do? What should we improve?":"¿Qué ocurrió? ¿Qué intentabas hacer? ¿Qué deberíamos mejorar?","Please do not include student names, confidential records, passwords or private examination material.":"No incluyas nombres de estudiantes, expedientes confidenciales, contraseñas ni material de exámenes privado."},"fr":{"Your identity, institution and teaching context.":"Votre identité, votre établissement et votre contexte pédagogique.","Choose a comfortable visual style and readable text size.":"Choisissez un style visuel confortable et une taille de texte lisible.","Review your account, privacy information and sign-in controls.":"Consultez votre compte, les informations de confidentialité et les paramètres de connexion.","Understand what remains available when your connection is interrupted.":"Découvrez les fonctions qui restent disponibles en cas de coupure de connexion.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Envoyez vos retours à l’équipe LECTURENEX ou demandez de l’aide pour utiliser votre espace académique.","Choose which LECTURENEX updates you receive and where they appear.":"Choisissez les actualités LECTURENEX que vous recevez et leur emplacement.","Your name, institution, discipline and teaching context":"Votre nom, établissement, discipline et contexte pédagogique","Privacy notice, terms and account access":"Avis de confidentialité, conditions et accès au compte","Last-synced profile, courses, library and offline notes":"Profil, cours, bibliothèque et notes hors ligne de la dernière synchronisation","Send feedback or get help with LECTURENEX":"Envoyer un retour ou obtenir de l’aide sur LECTURENEX","In-app alerts, browser push and notification preferences":"Alertes dans l’application, notifications du navigateur et préférences","Support and feedback":"Assistance et retours","Notification preferences":"Préférences de notification","Choose the updates that matter to your academic work.":"Choisissez les actualités utiles à votre travail académique.","In-app notifications":"Notifications dans l’application","Outside-app push notifications":"Notifications push externes","Billing and subscription":"Facturation et abonnement","Account and security":"Compte et sécurité","Academic work":"Travail académique","Academic engagement reminders":"Rappels de suivi du travail académique","Product announcements":"Annonces du produit","Weekly digest":"Résumé hebdomadaire","Read privacy notice":"Lire l’avis de confidentialité","Read terms of service":"Lire les conditions d’utilisation","Cookies and browser storage":"Cookies et stockage du navigateur","Send feedback":"Envoyer un retour","How useful is LECTURENEX?":"Quelle est l’utilité de LECTURENEX ?","Not useful yet":"Pas encore utile","Needs improvement":"À améliorer","Fair":"Correct","Very useful":"Très utile","Excellent":"Excellent","A short description":"Une brève description","What happened? What were you trying to do? What should we improve?":"Que s’est-il passé ? Que tentiez-vous de faire ? Que devrions-nous améliorer ?","Please do not include student names, confidential records, passwords or private examination material.":"N’incluez pas de noms d’étudiants, de dossiers confidentiels, de mots de passe ni de sujets d’examen privés."},"zh":{"Your identity, institution and teaching context.":"你的身份、机构和教学背景。","Choose a comfortable visual style and readable text size.":"选择舒适的视觉样式和易读的文字大小。","Review your account, privacy information and sign-in controls.":"查看账户、隐私信息和登录设置。","Understand what remains available when your connection is interrupted.":"了解网络中断时仍可使用的功能。","Share feedback with the LECTURENEX team or get help using your academic workspace.":"向 LECTURENEX 团队反馈意见，或获取学术工作区使用帮助。","Choose which LECTURENEX updates you receive and where they appear.":"选择要接收的 LECTURENEX 更新及其显示位置。","Your name, institution, discipline and teaching context":"姓名、机构、学科和教学背景","Privacy notice, terms and account access":"隐私声明、使用条款和账户访问","Last-synced profile, courses, library and offline notes":"上次同步的个人资料、课程、资料库和离线笔记","Send feedback or get help with LECTURENEX":"提交反馈或获取 LECTURENEX 帮助","In-app alerts, browser push and notification preferences":"应用内提醒、浏览器推送和通知偏好设置","Support and feedback":"支持与反馈","Notification preferences":"通知偏好设置","Choose the updates that matter to your academic work.":"选择与你的学术工作相关的更新。","In-app notifications":"应用内通知","Outside-app push notifications":"应用外推送通知","Billing and subscription":"账单与订阅","Account and security":"账户与安全","Academic work":"学术工作","Academic engagement reminders":"学术工作提醒","Product announcements":"产品公告","Weekly digest":"每周摘要","Read privacy notice":"阅读隐私声明","Read terms of service":"阅读服务条款","Cookies and browser storage":"Cookie 和浏览器存储","Send feedback":"发送反馈","How useful is LECTURENEX?":"LECTURENEX 对你有多大帮助？","Not useful yet":"目前帮助不大","Needs improvement":"需要改进","Fair":"一般","Very useful":"非常有用","Excellent":"非常好","A short description":"简短描述","What happened? What were you trying to do? What should we improve?":"发生了什么？你原本想完成什么？我们应该改进什么？","Please do not include student names, confidential records, passwords or private examination material.":"请勿填写学生姓名、机密记录、密码或未公开的考试材料。"}} as const;
for (const language of Object.keys(settingsSupportTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], settingsSupportTranslations[language]);

const usagePageTranslations = {"ha":{"Explore the academic workspace and build a consistent teaching workflow.":"Binciki wurin aikin ilimi kuma gina tsarin koyarwa mai tsari.","For lecturers who prepare academic material regularly throughout the week.":"Ga malamai da ke shirya kayan ilimi akai-akai a cikin mako.","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Duk tsare-tsare suna tallafa wa harsunan manhaja shida: Turanci, Hausa, Larabci, Sifaniyanci, Faransanci da Sinanci. Free yana ƙirƙirar aikin AI da Turanci. Pro yana buɗe sauran harsunan ƙirƙirar AI da ake tallafawa, ciki har da Yarbanci da Igbo, a duk ayyukan ilimi.","Can I upgrade to Pro now?":"Zan iya haɓaka zuwa Pro yanzu?","AI credit usage":"Amfani da credits na AI","successful generations used":"ƙirƙirorin nasara da aka yi amfani da su","English AI generation":"Ƙirƙirar AI da Turanci","All supported AI generation languages":"Duk harsunan ƙirƙirar AI da ake tallafawa","Free access is available now.":"Ana samun damar Free yanzu.","Paid activation is not available yet.":"Ba a kunna tsarin biyan kuɗi ba tukuna.","Compare Free and Pro together on one page.":"Kwatanta Free da Pro a shafi guda.","Review your credits, plan and workspace limits.":"Duba credits, tsarinka da iyakokin wurin aikinka.","Saved courses in your workspace.":"Darussan da aka ajiye a wurin aikinka.","Maximum documents stored at one time; this does not reset.":"Mafi yawan takardun da za a iya ajiyewa lokaci guda; wannan ba ya sake farawa.","Approximate saved text and structured content, not PDF/PPT exports.":"Kiyasin rubutu da bayanan da aka ajiye, ba fayilolin PDF/PPT da aka fitar ba.","Workflows currently in progress.":"Ayyukan da ake ci gaba da yi yanzu.","Maximum questions in one generated paper.":"Mafi yawan tambayoyi a takarda guda.","Presentation slides":"Shafukan gabatarwa","Maximum slides in one generated deck.":"Mafi yawan shafuka a gabatarwa guda.","The plan currently assigned to your account.":"Tsarin da aka sanya wa asusunka a yanzu.","Compare Free and Pro together. Scroll this page to review every feature and limit.":"Kwatanta Free da Pro. Gungura wannan shafi don duba duk fasali da iyakoki.","Choose a question to read a focused answer.":"Zaɓi tambaya don karanta amsa kai tsaye.","Account guidance and plan information.":"Jagorar asusu da bayanan tsare-tsare.","Usage has not synced":"Ba a daidaita bayanan amfani ba","Your full allowance is available":"Dukkan iyakarka tana nan","Checking next unlock…":"Ana duba lokacin buɗewa na gaba…","credits remaining":"credits sun rage","Next credit unlocks in":"Credit na gaba zai buɗe cikin","Refresh allowance":"Sabunta iyaka","Each successful AI generation uses one credit. The allowance rolls over request by request.":"Kowane ƙirƙirar AI mai nasara yana amfani da credit ɗaya. Ana dawo da iyakar kowace buƙata bisa lokacin da ta cika.","Account capacity limits are separate from your rolling AI credit allowance.":"Iyakokin ƙarfin asusu sun bambanta da iyakar credits na AI mai juyawa."},"ar":{"Explore the academic workspace and build a consistent teaching workflow.":"استكشف مساحة العمل الأكاديمية وأنشئ سير عمل تدريسيًا منتظمًا.","For lecturers who prepare academic material regularly throughout the week.":"للمحاضرين الذين يعدّون المواد الأكاديمية بانتظام طوال الأسبوع.","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"تدعم جميع الخطط لغات واجهة التطبيق الست: الإنجليزية والهوسا والعربية والإسبانية والفرنسية والصينية. ينشئ Free محتوى الذكاء الاصطناعي باللغة الإنجليزية. تتيح Pro لغات إنشاء المحتوى الأخرى المدعومة، بما فيها اليوروبا والإيغبو، في خطط الدروس وملاحظات المحاضرات والتقييمات وسائر المهام الأكاديمية.","Can I upgrade to Pro now?":"هل يمكنني الترقية إلى Pro الآن؟","AI credit usage":"استخدام أرصدة الذكاء الاصطناعي","successful generations used":"عمليات إنشاء ناجحة مستخدمة","English AI generation":"إنشاء محتوى الذكاء الاصطناعي بالإنجليزية","All supported AI generation languages":"جميع لغات إنشاء المحتوى المدعومة","Free access is available now.":"الخطة المجانية متاحة الآن.","Paid activation is not available yet.":"تفعيل الاشتراك المدفوع غير متاح بعد.","Compare Free and Pro together on one page.":"قارن بين Free وPro في صفحة واحدة.","Review your credits, plan and workspace limits.":"راجع أرصدتك وخطتك وحدود مساحة العمل.","Saved courses in your workspace.":"المقررات المحفوظة في مساحة عملك.","Maximum documents stored at one time; this does not reset.":"الحد الأقصى للمستندات المخزنة في الوقت نفسه؛ ولا يُعاد ضبطه.","Approximate saved text and structured content, not PDF/PPT exports.":"حجم تقريبي للنصوص والمحتوى المنظم المحفوظ، وليس ملفات PDF أو PPT المُصدّرة.","Workflows currently in progress.":"مسارات العمل الجاري تنفيذها حاليًا.","Maximum questions in one generated paper.":"الحد الأقصى للأسئلة في ورقة واحدة يتم إنشاؤها.","Presentation slides":"شرائح العرض التقديمي","Maximum slides in one generated deck.":"الحد الأقصى للشرائح في عرض تقديمي واحد.","The plan currently assigned to your account.":"الخطة المعيّنة لحسابك حاليًا.","Compare Free and Pro together. Scroll this page to review every feature and limit.":"قارن بين Free وPro. مرّر الصفحة لمراجعة جميع الميزات والحدود.","Choose a question to read a focused answer.":"اختر سؤالًا لقراءة إجابة محددة.","Account guidance and plan information.":"إرشادات الحساب ومعلومات الخطط.","Usage has not synced":"لم تتم مزامنة الاستخدام","Your full allowance is available":"رصيدك الكامل متاح","Checking next unlock…":"جارٍ التحقق من موعد الإتاحة التالي…","credits remaining":"رصيد متبقٍ","Next credit unlocks in":"يتاح الرصيد التالي خلال","Refresh allowance":"تحديث الرصيد","Each successful AI generation uses one credit. The allowance rolls over request by request.":"تستهلك كل عملية إنشاء ناجحة رصيدًا واحدًا. يتجدد الرصيد لكل طلب على حدة.","Account capacity limits are separate from your rolling AI credit allowance.":"حدود سعة الحساب منفصلة عن رصيد الذكاء الاصطناعي المتجدد."},"es":{"Explore the academic workspace and build a consistent teaching workflow.":"Explora el espacio académico y crea un flujo de trabajo docente constante.","For lecturers who prepare academic material regularly throughout the week.":"Para docentes que preparan material académico con regularidad durante la semana.","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Todos los planes pueden usar los seis idiomas de la interfaz: inglés, hausa, árabe, español, francés y chino. Free genera contenido de IA en inglés. Pro desbloquea los demás idiomas de generación compatibles, incluidos yoruba e igbo, para planes de clase, apuntes, evaluaciones y otras tareas académicas.","Can I upgrade to Pro now?":"¿Puedo pasar a Pro ahora?","AI credit usage":"Uso de créditos de IA","successful generations used":"generaciones correctas utilizadas","English AI generation":"Generación de IA en inglés","All supported AI generation languages":"Todos los idiomas de generación de IA compatibles","Free access is available now.":"El acceso gratuito está disponible ahora.","Paid activation is not available yet.":"La activación de pago aún no está disponible.","Compare Free and Pro together on one page.":"Compara Free y Pro en una sola página.","Review your credits, plan and workspace limits.":"Revisa tus créditos, plan y límites del espacio de trabajo.","Saved courses in your workspace.":"Cursos guardados en tu espacio de trabajo.","Maximum documents stored at one time; this does not reset.":"Número máximo de documentos almacenados a la vez; no se reinicia.","Approximate saved text and structured content, not PDF/PPT exports.":"Contenido de texto y datos estructurados guardados, no exportaciones PDF/PPT.","Workflows currently in progress.":"Flujos de trabajo actualmente en curso.","Maximum questions in one generated paper.":"Número máximo de preguntas en un examen generado.","Presentation slides":"Diapositivas de presentación","Maximum slides in one generated deck.":"Número máximo de diapositivas en una presentación.","The plan currently assigned to your account.":"El plan asignado actualmente a tu cuenta.","Compare Free and Pro together. Scroll this page to review every feature and limit.":"Compara Free y Pro. Desplázate por esta página para revisar todas las funciones y límites.","Choose a question to read a focused answer.":"Elige una pregunta para leer una respuesta concreta.","Account guidance and plan information.":"Guía de la cuenta e información de los planes.","Usage has not synced":"El uso aún no se ha sincronizado","Your full allowance is available":"Tienes disponible toda tu cuota","Checking next unlock…":"Comprobando la próxima disponibilidad…","credits remaining":"créditos restantes","Next credit unlocks in":"El próximo crédito estará disponible en","Refresh allowance":"Actualizar cuota","Each successful AI generation uses one credit. The allowance rolls over request by request.":"Cada generación de IA completada consume un crédito. La cuota se renueva solicitud por solicitud.","Account capacity limits are separate from your rolling AI credit allowance.":"Los límites de capacidad de la cuenta son independientes de la cuota móvil de créditos de IA."},"fr":{"Explore the academic workspace and build a consistent teaching workflow.":"Explorez l’espace académique et construisez un flux de travail pédagogique régulier.","For lecturers who prepare academic material regularly throughout the week.":"Pour les enseignants qui préparent régulièrement des contenus académiques tout au long de la semaine.","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"Toutes les offres prennent en charge les six langues de l’interface : anglais, haoussa, arabe, espagnol, français et chinois. Free génère les contenus IA en anglais. Pro débloque les autres langues de génération prises en charge, dont le yoruba et l’igbo, pour les plans de cours, notes, évaluations et autres tâches académiques.","Can I upgrade to Pro now?":"Puis-je passer à Pro maintenant ?","AI credit usage":"Utilisation des crédits IA","successful generations used":"générations réussies utilisées","English AI generation":"Génération IA en anglais","All supported AI generation languages":"Toutes les langues de génération IA prises en charge","Free access is available now.":"L’accès gratuit est disponible dès maintenant.","Paid activation is not available yet.":"L’activation payante n’est pas encore disponible.","Compare Free and Pro together on one page.":"Comparez Free et Pro sur une seule page.","Review your credits, plan and workspace limits.":"Consultez vos crédits, votre offre et les limites de votre espace.","Saved courses in your workspace.":"Cours enregistrés dans votre espace de travail.","Maximum documents stored at one time; this does not reset.":"Nombre maximal de documents stockés à la fois ; cette limite ne se réinitialise pas.","Approximate saved text and structured content, not PDF/PPT exports.":"Estimation du texte et du contenu structuré enregistrés, hors exportations PDF/PPT.","Workflows currently in progress.":"Flux de travail actuellement en cours.","Maximum questions in one generated paper.":"Nombre maximal de questions dans un sujet généré.","Presentation slides":"Diapositives de présentation","Maximum slides in one generated deck.":"Nombre maximal de diapositives dans une présentation.","The plan currently assigned to your account.":"L’offre actuellement attribuée à votre compte.","Compare Free and Pro together. Scroll this page to review every feature and limit.":"Comparez Free et Pro. Faites défiler cette page pour examiner chaque fonctionnalité et limite.","Choose a question to read a focused answer.":"Choisissez une question pour lire une réponse ciblée.","Account guidance and plan information.":"Guide du compte et informations sur les offres.","Usage has not synced":"L’utilisation n’a pas été synchronisée","Your full allowance is available":"Votre quota complet est disponible","Checking next unlock…":"Vérification du prochain crédit disponible…","credits remaining":"crédits restants","Next credit unlocks in":"Prochain crédit disponible dans","Refresh allowance":"Actualiser le quota","Each successful AI generation uses one credit. The allowance rolls over request by request.":"Chaque génération IA réussie utilise un crédit. Le quota se renouvelle demande par demande.","Account capacity limits are separate from your rolling AI credit allowance.":"Les limites de capacité du compte sont distinctes de votre quota de crédits IA glissant."},"zh":{"Explore the academic workspace and build a consistent teaching workflow.":"探索学术工作区，建立稳定的教学工作流程。","For lecturers who prepare academic material regularly throughout the week.":"适合每周定期准备学术材料的教师。","Every plan can use all six application-interface languages: English, Hausa, Arabic, Spanish, French and Chinese. Free AI generation is in English. Pro unlocks the other supported AI generation languages, including Yoruba and Igbo, across lesson plans, lecture notes, assessments and all other academic tasks.":"所有套餐均支持六种应用界面语言：英语、豪萨语、阿拉伯语、西班牙语、法语和中文。Free 使用英语生成 AI 内容。Pro 可为教案、讲义、评估及其他学术任务解锁约鲁巴语、伊博语等受支持的 AI 生成语言。","Can I upgrade to Pro now?":"现在可以升级到 Pro 吗？","AI credit usage":"AI 额度使用情况","successful generations used":"次成功生成已使用","English AI generation":"英语 AI 生成","All supported AI generation languages":"所有受支持的 AI 生成语言","Free access is available now.":"目前可使用免费套餐。","Paid activation is not available yet.":"付费套餐尚未开放激活。","Compare Free and Pro together on one page.":"在同一页面比较 Free 和 Pro。","Review your credits, plan and workspace limits.":"查看你的额度、套餐和工作区限制。","Saved courses in your workspace.":"工作区中已保存的课程。","Maximum documents stored at one time; this does not reset.":"同时可保存的文档上限；该限制不会自动重置。","Approximate saved text and structured content, not PDF/PPT exports.":"已保存文本和结构化内容的估算量，不包括 PDF/PPT 导出文件。","Workflows currently in progress.":"当前正在进行的工作流程。","Maximum questions in one generated paper.":"单份生成试卷的题目上限。","Presentation slides":"演示文稿幻灯片","Maximum slides in one generated deck.":"单个演示文稿的幻灯片上限。","The plan currently assigned to your account.":"当前分配给你账户的套餐。","Compare Free and Pro together. Scroll this page to review every feature and limit.":"比较 Free 和 Pro。滚动此页面查看所有功能和限制。","Choose a question to read a focused answer.":"选择一个问题以查看对应答案。","Account guidance and plan information.":"账户指南和套餐信息。","Usage has not synced":"使用情况尚未同步","Your full allowance is available":"你的全部额度均可使用","Checking next unlock…":"正在检查下次额度恢复时间…","credits remaining":"剩余额度","Next credit unlocks in":"下一个额度将在","Refresh allowance":"刷新额度","Each successful AI generation uses one credit. The allowance rolls over request by request.":"每次成功的 AI 生成消耗一个额度。额度按每次请求分别滚动恢复。","Account capacity limits are separate from your rolling AI credit allowance.":"账户容量限制与滚动 AI 额度是分开计算的。"}} as const;
for (const language of Object.keys(usagePageTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], usagePageTranslations[language]);


// Owner workspace and usage analytics: labels are kept in the same six-language
// interface dictionary so this private area follows the selected app language.
const ownerAnalyticsTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Verifying administrator access…":"Ana tabbatar da damar mai gudanarwa…","Administrator access required":"Ana buƙatar damar mai gudanarwa","This account is not authorised to view lecturer feedback.":"Ba a ba wannan asusu izinin duba ra'ayoyin malamai ba.","Owner workspace":"Wurin aikin mai shi","We couldn't load feedback":"Ba mu iya loda ra'ayoyi ba","Please try again.":"A sake gwadawa.","Try again":"Sake gwadawa","Platform activity and lecturer feedback, in one private place.":"Ayyukan dandali da ra'ayoyin malamai a wuri guda na sirri.","new feedback":"sabbin ra'ayoyi","Refresh data":"Sabunta bayanai","Owner workspace navigation":"Kewayawa a wurin aikin mai shi","WORKSPACE":"WURIN AIKI","Overview":"Taƙaitaccen bayani","Usage analytics":"Nazarin amfani","Feedback inbox":"Akwatin ra'ayoyi","Platform overview":"Taƙaitaccen bayani kan dandali","Registered accounts":"Asusun da aka yi rajista","Courses created":"Darussan da aka ƙirƙira","Saved academic documents":"Takardun ilimi da aka ajiye","AI generations":"Abubuwan da AI ta ƙirƙira","AI generations · 7 days":"Abubuwan AI · kwanaki 7","Active academic workflows":"Ayyukan ilimi masu gudana","PLATFORM USAGE":"AMFANI DA DANDALI","Daily successful AI generations over the last 30 days.":"Yawan nasarar ƙirƙirar AI a kowace rana cikin kwanaki 30 da suka gabata.","Last 30 days":"Kwanaki 30 da suka gabata","Successful generations":"Abubuwan da aka ƙirƙira cikin nasara","Tokens processed":"Adadin tokens da aka sarrafa","Estimated AI cost · 30 days":"Ƙiyasin kuɗin AI · kwanaki 30","AI generation activity":"Ayyukan ƙirƙirar AI","Daily usage trend · successful requests":"Yanayin amfani na yau da kullum · buƙatun da suka yi nasara","Generations":"Abubuwan da aka ƙirƙira","No successful AI generations have been recorded in this period.":"Ba a yi nasarar ƙirƙirar AI ba a wannan lokaci.","Usage by task":"Amfani bisa aiki","No task usage recorded yet.":"Ba a rubuta amfani da wani aiki ba tukuna.","LECTURER VOICE":"RA'AYIN MALAMAI","submissions recorded":"an rubuta ra'ayoyi","awaiting review":"suna jiran dubawa","Submitted feedback":"Ra'ayoyin da aka aiko","No rating":"Babu maki","Rating":"Maki","Screen":"Shafi","Status":"Matsayi","No feedback yet":"Babu ra'ayi tukuna","New submissions will appear here after lecturers send feedback.":"Sabbin ra'ayoyi za su bayyana a nan bayan malamai sun aiko da su.","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Wurin aikin mai shi na sirri · Mai asusun da aka tabbatar ne kawai zai iya ganin kididdiga da ra'ayoyi."
},
ar: {
"Verifying administrator access…":"جارٍ التحقق من صلاحيات المسؤول…","Administrator access required":"يلزم توفر صلاحية المسؤول","This account is not authorised to view lecturer feedback.":"هذا الحساب غير مخوّل بعرض ملاحظات المحاضرين.","Owner workspace":"مساحة عمل المالك","We couldn't load feedback":"تعذّر تحميل الملاحظات","Please try again.":"يرجى المحاولة مرة أخرى.","Try again":"حاول مرة أخرى","Platform activity and lecturer feedback, in one private place.":"نشاط المنصة وملاحظات المحاضرين في مساحة خاصة واحدة.","new feedback":"ملاحظات جديدة","Refresh data":"تحديث البيانات","Owner workspace navigation":"التنقل في مساحة عمل المالك","WORKSPACE":"مساحة العمل","Overview":"نظرة عامة","Usage analytics":"تحليلات الاستخدام","Feedback inbox":"صندوق الملاحظات","Platform overview":"نظرة عامة على المنصة","Registered accounts":"الحسابات المسجلة","Courses created":"المقررات المنشأة","Saved academic documents":"المستندات الأكاديمية المحفوظة","AI generations":"عمليات إنشاء الذكاء الاصطناعي","AI generations · 7 days":"عمليات إنشاء الذكاء الاصطناعي · 7 أيام","Active academic workflows":"سير العمل الأكاديمي النشط","PLATFORM USAGE":"استخدام المنصة","Daily successful AI generations over the last 30 days.":"عمليات إنشاء الذكاء الاصطناعي الناجحة يومياً خلال آخر 30 يوماً.","Last 30 days":"آخر 30 يوماً","Successful generations":"عمليات الإنشاء الناجحة","Tokens processed":"الرموز التي تمت معالجتها","Estimated AI cost · 30 days":"تكلفة الذكاء الاصطناعي المقدرة · 30 يوماً","AI generation activity":"نشاط إنشاء الذكاء الاصطناعي","Daily usage trend · successful requests":"اتجاه الاستخدام اليومي · الطلبات الناجحة","Generations":"عمليات الإنشاء","No successful AI generations have been recorded in this period.":"لم يتم تسجيل عمليات إنشاء ناجحة للذكاء الاصطناعي خلال هذه الفترة.","Usage by task":"الاستخدام حسب المهمة","No task usage recorded yet.":"لم يتم تسجيل استخدام للمهام بعد.","LECTURER VOICE":"آراء المحاضرين","submissions recorded":"ملاحظات مسجلة","awaiting review":"بانتظار المراجعة","Submitted feedback":"الملاحظات المرسلة","No rating":"لا يوجد تقييم","Rating":"التقييم","Screen":"الصفحة","Status":"الحالة","No feedback yet":"لا توجد ملاحظات بعد","New submissions will appear here after lecturers send feedback.":"ستظهر الملاحظات الجديدة هنا بعد إرسالها من المحاضرين.","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"مساحة عمل خاصة بالمالك · لا يمكن الاطلاع على إحصاءات المنصة وملاحظات المحاضرين إلا من حساب المالك المعتمد."
},
es: {
"Verifying administrator access…":"Verificando el acceso de administrador…","Administrator access required":"Se requiere acceso de administrador","This account is not authorised to view lecturer feedback.":"Esta cuenta no está autorizada para ver los comentarios de los docentes.","Owner workspace":"Espacio de trabajo del propietario","We couldn't load feedback":"No se pudieron cargar los comentarios","Please try again.":"Inténtalo de nuevo.","Try again":"Volver a intentar","Platform activity and lecturer feedback, in one private place.":"Actividad de la plataforma y comentarios de docentes en un espacio privado.","new feedback":"comentarios nuevos","Refresh data":"Actualizar datos","Owner workspace navigation":"Navegación del espacio del propietario","WORKSPACE":"ESPACIO DE TRABAJO","Overview":"Resumen","Usage analytics":"Analítica de uso","Feedback inbox":"Bandeja de comentarios","Platform overview":"Resumen de la plataforma","Registered accounts":"Cuentas registradas","Courses created":"Cursos creados","Saved academic documents":"Documentos académicos guardados","AI generations":"Generaciones de IA","AI generations · 7 days":"Generaciones de IA · 7 días","Active academic workflows":"Flujos académicos activos","PLATFORM USAGE":"USO DE LA PLATAFORMA","Daily successful AI generations over the last 30 days.":"Generaciones diarias de IA completadas correctamente durante los últimos 30 días.","Last 30 days":"Últimos 30 días","Successful generations":"Generaciones completadas","Tokens processed":"Tokens procesados","Estimated AI cost · 30 days":"Coste estimado de IA · 30 días","AI generation activity":"Actividad de generación de IA","Daily usage trend · successful requests":"Tendencia diaria de uso · solicitudes correctas","Generations":"Generaciones","No successful AI generations have been recorded in this period.":"No se han registrado generaciones de IA correctas en este periodo.","Usage by task":"Uso por tarea","No task usage recorded yet.":"Todavía no hay uso de tareas registrado.","LECTURER VOICE":"OPINIÓN DOCENTE","submissions recorded":"comentarios registrados","awaiting review":"pendientes de revisión","Submitted feedback":"Comentarios enviados","No rating":"Sin valoración","Rating":"Valoración","Screen":"Pantalla","Status":"Estado","No feedback yet":"Todavía no hay comentarios","New submissions will appear here after lecturers send feedback.":"Los nuevos comentarios aparecerán aquí cuando los docentes los envíen.","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Espacio privado del propietario · Solo la cuenta verificada puede ver las métricas agregadas y los comentarios."
},
fr: {
"Verifying administrator access…":"Vérification des droits administrateur…","Administrator access required":"Accès administrateur requis","This account is not authorised to view lecturer feedback.":"Ce compte n’est pas autorisé à consulter les retours des enseignants.","Owner workspace":"Espace du propriétaire","We couldn't load feedback":"Impossible de charger les retours","Please try again.":"Veuillez réessayer.","Try again":"Réessayer","Platform activity and lecturer feedback, in one private place.":"Activité de la plateforme et retours des enseignants dans un espace privé.","new feedback":"nouveaux retours","Refresh data":"Actualiser les données","Owner workspace navigation":"Navigation de l’espace propriétaire","WORKSPACE":"ESPACE DE TRAVAIL","Overview":"Vue d’ensemble","Usage analytics":"Analyses d’utilisation","Feedback inbox":"Boîte de retours","Platform overview":"Vue d’ensemble de la plateforme","Registered accounts":"Comptes inscrits","Courses created":"Cours créés","Saved academic documents":"Documents académiques enregistrés","AI generations":"Générations IA","AI generations · 7 days":"Générations IA · 7 jours","Active academic workflows":"Flux académiques actifs","PLATFORM USAGE":"UTILISATION DE LA PLATEFORME","Daily successful AI generations over the last 30 days.":"Générations IA quotidiennes réussies au cours des 30 derniers jours.","Last 30 days":"30 derniers jours","Successful generations":"Générations réussies","Tokens processed":"Jetons traités","Estimated AI cost · 30 days":"Coût IA estimé · 30 jours","AI generation activity":"Activité de génération IA","Daily usage trend · successful requests":"Tendance quotidienne · demandes réussies","Generations":"Générations","No successful AI generations have been recorded in this period.":"Aucune génération IA réussie n’a été enregistrée sur cette période.","Usage by task":"Utilisation par tâche","No task usage recorded yet.":"Aucune utilisation de tâche enregistrée pour le moment.","LECTURER VOICE":"AVIS DES ENSEIGNANTS","submissions recorded":"retours enregistrés","awaiting review":"en attente d’examen","Submitted feedback":"Retours envoyés","No rating":"Aucune note","Rating":"Note","Screen":"Écran","Status":"Statut","No feedback yet":"Aucun retour pour le moment","New submissions will appear here after lecturers send feedback.":"Les nouveaux retours apparaîtront ici après leur envoi par les enseignants.","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"Espace privé du propriétaire · Seul le compte propriétaire vérifié peut consulter les indicateurs agrégés et les retours."
},
zh: {
"Verifying administrator access…":"正在验证管理员权限…","Administrator access required":"需要管理员权限","This account is not authorised to view lecturer feedback.":"此账户无权查看教师反馈。","Owner workspace":"所有者工作区","We couldn't load feedback":"无法加载反馈","Please try again.":"请重试。","Try again":"重试","Platform activity and lecturer feedback, in one private place.":"在一个私密空间中查看平台活动和教师反馈。","new feedback":"条新反馈","Refresh data":"刷新数据","Owner workspace navigation":"所有者工作区导航","WORKSPACE":"工作区","Overview":"概览","Usage analytics":"使用分析","Feedback inbox":"反馈收件箱","Platform overview":"平台概览","Registered accounts":"注册账户","Courses created":"已创建课程","Saved academic documents":"已保存学术文档","AI generations":"AI 生成次数","AI generations · 7 days":"AI 生成次数 · 7 天","Active academic workflows":"进行中的学术工作流","PLATFORM USAGE":"平台使用情况","Daily successful AI generations over the last 30 days.":"过去 30 天每日成功的 AI 生成次数。","Last 30 days":"最近 30 天","Successful generations":"成功生成次数","Tokens processed":"已处理 Token","Estimated AI cost · 30 days":"预计 AI 成本 · 30 天","AI generation activity":"AI 生成活动","Daily usage trend · successful requests":"每日使用趋势 · 成功请求","Generations":"生成次数","No successful AI generations have been recorded in this period.":"此期间没有成功的 AI 生成记录。","Usage by task":"按任务统计使用情况","No task usage recorded yet.":"尚无任务使用记录。","LECTURER VOICE":"教师反馈","submissions recorded":"条反馈记录","awaiting review":"条待审核","Submitted feedback":"已提交的反馈","No rating":"无评分","Rating":"评分","Screen":"页面","Status":"状态","No feedback yet":"暂无反馈","New submissions will appear here after lecturers send feedback.":"教师提交新反馈后会显示在这里。","Private owner workspace · Aggregate platform metrics and feedback are visible only to the verified owner account.":"所有者专属工作区 · 只有经过验证的所有者账户才能查看汇总平台指标和反馈。"
}
};
for (const language of Object.keys(ownerAnalyticsTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], ownerAnalyticsTranslations[language]);


const authOnboardingTranslations: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha:{"YOUR ACADEMIC WORKSPACE":"WURIN AIKIN ILIMINKA","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Wurin aiki guda mai tsari don darussanka, kayan koyarwa, tantancewa da bincike.","Keep your courses organised":"Tsara darussanka","Prepare academic work with AI":"Shirya ayyukan ilimi da AI","Find your saved work when you need it":"Nemo ayyukan da ka ajiye idan kana buƙata","WELCOME BACK":"BARKA DA DAWOWA","CREATE YOUR ACCOUNT":"ƘIRƘIRI ASUSUNKA","Sign in to your workspace":"Shiga wurin aikinka","Start organising your academic work in one place.":"Fara tsara ayyukan iliminka a wuri guda.","Your courses and saved work are waiting for you.":"Darussanka da ayyukan da ka ajiye suna jiranka.","Forgot password?":"Ka manta kalmar sirri?","I agree to the terms of use.":"Na amince da sharuɗɗan amfani.","Read terms":"Karanta sharuɗɗa","Already have an account?":"Kana da asusu?","New to LECTURENEX?":"Sabon mai amfani da LECTURENEX?","Create an account":"Ƙirƙiri asusu","Support":"Tallafi","A QUICK PERSONAL SETUP":"SAITIN FARKO NA KAI","Let's make your workspace yours.":"Mu tsara wurin aikinka yadda kake so.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Kafin ka fara, za mu yi wasu gajerun tambayoyi game da aikinka na ilimi, koyarwa da abubuwan da ka fi so.","Tell us about your academic background.":"Faɗa mana game da tarihin karatunka.","Choose the teaching and academic tasks you want help with.":"Zaɓi ayyukan koyarwa da ilimi da kake son taimako a kansu.","Set your language and regional preferences.":"Saita harshenka da zaɓuɓɓukan yankinka.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Kowane batu yana da shafinsa. Ana ajiye amsoshinka a bayanan sirrinka kuma za ka iya canza su daga baya a Saituna.","Name you prefer":"Sunan da ka fi so","How should we address you?":"Yaya za mu kira ka?","Choose the title you use professionally. We will not guess it from your name or gender.":"Zaɓi lakabin da kake amfani da shi a aiki. Ba za mu yi hasashe daga sunanka ko jinsi ba.","MAKE YOUR WORKSPACE YOURS":"KEƁANCE WURIN AIKINKA","Almost ready.":"Kusan an gama.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Saita harshenka da yankinka. Za ka iya canza bayyanar da sauƙin amfani a Saituna a kowane lokaci.","A little about your teaching":"Ɗan bayani game da koyarwarka","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Bayanan martabarka na sirri ne. Za ka iya gyara su daga baya, kuma kai ne ke da alhakin duba aikin ilimi da AI ta ƙirƙira.","Finish setup":"Kammala saitin","You can update your academic profile and preferences at any time in Settings.":"Za ka iya sabunta bayanan iliminka da zaɓuɓɓukanka a Saituna a kowane lokaci."},
ar:{"YOUR ACADEMIC WORKSPACE":"مساحة عملك الأكاديمية","One thoughtful workspace for your courses, teaching materials, assessments and research.":"مساحة عمل منظمة لمقرراتك وموادك التعليمية وتقييماتك وأبحاثك.","Keep your courses organised":"نظّم مقرراتك","Prepare academic work with AI":"أعد الأعمال الأكاديمية باستخدام الذكاء الاصطناعي","Find your saved work when you need it":"اعثر على أعمالك المحفوظة عند الحاجة","WELCOME BACK":"مرحبًا بعودتك","CREATE YOUR ACCOUNT":"أنشئ حسابك","Sign in to your workspace":"سجّل الدخول إلى مساحة عملك","Start organising your academic work in one place.":"ابدأ بتنظيم أعمالك الأكاديمية في مكان واحد.","Your courses and saved work are waiting for you.":"مقرراتك وأعمالك المحفوظة بانتظارك.","Forgot password?":"هل نسيت كلمة المرور؟","I agree to the terms of use.":"أوافق على شروط الاستخدام.","Read terms":"اقرأ الشروط","Already have an account?":"لديك حساب بالفعل؟","New to LECTURENEX?":"هل أنت جديد في LECTURENEX؟","Create an account":"إنشاء حساب","Support":"الدعم","A QUICK PERSONAL SETUP":"إعداد شخصي سريع","Let's make your workspace yours.":"لنخصص مساحة العمل لتناسبك.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"قبل البدء، سنطرح بعض الأسئلة القصيرة حول عملك الأكاديمي وسياق التدريس وتفضيلاتك.","Tell us about your academic background.":"أخبرنا عن خلفيتك الأكاديمية.","Choose the teaching and academic tasks you want help with.":"اختر مهام التدريس والعمل الأكاديمي التي تحتاج إلى المساعدة فيها.","Set your language and regional preferences.":"حدد اللغة والتفضيلات الإقليمية.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"لكل موضوع صفحة مستقلة. تُحفظ إجاباتك في ملفك الخاص ويمكنك تعديلها لاحقًا من الإعدادات.","Name you prefer":"الاسم الذي تفضله","How should we address you?":"كيف تفضل أن نخاطبك؟","Choose the title you use professionally. We will not guess it from your name or gender.":"اختر اللقب الذي تستخدمه مهنيًا. لن نستنتجه من اسمك أو جنسك.","MAKE YOUR WORKSPACE YOURS":"خصص مساحة عملك","Almost ready.":"أوشكنا على الانتهاء.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"حدد اللغة والتفضيلات الإقليمية. يمكنك تغيير المظهر وإمكانية الوصول في الإعدادات في أي وقت.","A little about your teaching":"نبذة عن تدريسك","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"ملفك خاص بحسابك. يمكنك تعديله لاحقًا، وتظل مسؤولًا عن مراجعة الأعمال الأكاديمية التي ينشئها الذكاء الاصطناعي.","Finish setup":"إنهاء الإعداد","You can update your academic profile and preferences at any time in Settings.":"يمكنك تحديث ملفك الأكاديمي وتفضيلاتك في الإعدادات في أي وقت."},
es:{"YOUR ACADEMIC WORKSPACE":"TU ESPACIO DE TRABAJO ACADÉMICO","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Un espacio organizado para tus cursos, materiales docentes, evaluaciones e investigaciones.","Keep your courses organised":"Organiza tus cursos","Prepare academic work with AI":"Prepara trabajo académico con IA","Find your saved work when you need it":"Encuentra tus trabajos guardados cuando los necesites","WELCOME BACK":"TE DAMOS LA BIENVENIDA","CREATE YOUR ACCOUNT":"CREA TU CUENTA","Sign in to your workspace":"Entra en tu espacio de trabajo","Start organising your academic work in one place.":"Empieza a organizar tu trabajo académico en un solo lugar.","Your courses and saved work are waiting for you.":"Tus cursos y trabajos guardados te esperan.","Forgot password?":"¿Olvidaste tu contraseña?","I agree to the terms of use.":"Acepto las condiciones de uso.","Read terms":"Leer condiciones","Already have an account?":"¿Ya tienes una cuenta?","New to LECTURENEX?":"¿Nuevo en LECTURENEX?","Create an account":"Crear una cuenta","Support":"Soporte","A QUICK PERSONAL SETUP":"CONFIGURACIÓN PERSONAL RÁPIDA","Let's make your workspace yours.":"Hagamos que tu espacio sea tuyo.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Antes de empezar, te haremos unas preguntas breves sobre tu trabajo académico, contexto docente y preferencias.","Tell us about your academic background.":"Cuéntanos tu trayectoria académica.","Choose the teaching and academic tasks you want help with.":"Elige las tareas docentes y académicas en las que necesitas ayuda.","Set your language and regional preferences.":"Configura tus preferencias de idioma y región.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Cada tema tiene su propia página. Tus respuestas se guardan en tu perfil privado y podrás cambiarlas en Configuración.","Name you prefer":"Nombre preferido","How should we address you?":"¿Cómo debemos dirigirnos a ti?","Choose the title you use professionally. We will not guess it from your name or gender.":"Elige el tratamiento que utilizas profesionalmente. No lo deduciremos de tu nombre ni de tu género.","MAKE YOUR WORKSPACE YOURS":"PERSONALIZA TU ESPACIO","Almost ready.":"Ya casi está.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Configura el idioma y las preferencias regionales. Puedes cambiar la apariencia y accesibilidad en Configuración cuando quieras.","A little about your teaching":"Un poco sobre tu docencia","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Tu perfil es privado. Puedes editarlo más adelante y sigues siendo responsable de revisar el trabajo académico generado por IA.","Finish setup":"Finalizar configuración","You can update your academic profile and preferences at any time in Settings.":"Puedes actualizar tu perfil académico y tus preferencias en Configuración cuando quieras."},
fr:{"YOUR ACADEMIC WORKSPACE":"VOTRE ESPACE DE TRAVAIL ACADÉMIQUE","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Un espace organisé pour vos cours, supports pédagogiques, évaluations et recherches.","Keep your courses organised":"Organisez vos cours","Prepare academic work with AI":"Préparez vos travaux académiques avec l’IA","Find your saved work when you need it":"Retrouvez vos travaux enregistrés quand vous en avez besoin","WELCOME BACK":"HEUREUX DE VOUS REVOIR","CREATE YOUR ACCOUNT":"CRÉEZ VOTRE COMPTE","Sign in to your workspace":"Connectez-vous à votre espace","Start organising your academic work in one place.":"Commencez à organiser votre travail académique au même endroit.","Your courses and saved work are waiting for you.":"Vos cours et vos travaux enregistrés vous attendent.","Forgot password?":"Mot de passe oublié ?","I agree to the terms of use.":"J’accepte les conditions d’utilisation.","Read terms":"Lire les conditions","Already have an account?":"Vous avez déjà un compte ?","New to LECTURENEX?":"Vous découvrez LECTURENEX ?","Create an account":"Créer un compte","Support":"Assistance","A QUICK PERSONAL SETUP":"CONFIGURATION PERSONNELLE RAPIDE","Let's make your workspace yours.":"Personnalisons votre espace de travail.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Avant de commencer, nous vous poserons quelques questions sur votre travail académique, votre contexte pédagogique et vos préférences.","Tell us about your academic background.":"Présentez votre parcours académique.","Choose the teaching and academic tasks you want help with.":"Choisissez les tâches pédagogiques et académiques pour lesquelles vous souhaitez de l’aide.","Set your language and regional preferences.":"Définissez vos préférences linguistiques et régionales.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Chaque sujet dispose de sa propre page. Vos réponses sont enregistrées dans votre profil privé et pourront être modifiées dans les paramètres.","Name you prefer":"Nom préféré","How should we address you?":"Comment souhaitez-vous que nous nous adressions à vous ?","Choose the title you use professionally. We will not guess it from your name or gender.":"Choisissez le titre que vous utilisez professionnellement. Nous ne le déduirons ni de votre nom ni de votre genre.","MAKE YOUR WORKSPACE YOURS":"PERSONNALISEZ VOTRE ESPACE","Almost ready.":"Presque terminé.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Définissez vos préférences linguistiques et régionales. Vous pourrez modifier l’apparence et l’accessibilité dans les paramètres à tout moment.","A little about your teaching":"Quelques mots sur votre enseignement","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Votre profil est privé. Vous pourrez le modifier ultérieurement et restez responsable de la vérification des travaux académiques générés par l’IA.","Finish setup":"Terminer la configuration","You can update your academic profile and preferences at any time in Settings.":"Vous pouvez mettre à jour votre profil académique et vos préférences dans les paramètres à tout moment."},
zh:{"YOUR ACADEMIC WORKSPACE":"您的学术工作空间","One thoughtful workspace for your courses, teaching materials, assessments and research.":"一个井然有序的空间，集中管理课程、教学材料、评估和研究。","Keep your courses organised":"整理您的课程","Prepare academic work with AI":"使用 AI 准备学术工作","Find your saved work when you need it":"需要时查找已保存的工作","WELCOME BACK":"欢迎回来","CREATE YOUR ACCOUNT":"创建您的账户","Sign in to your workspace":"登录您的工作空间","Start organising your academic work in one place.":"开始在一个地方整理您的学术工作。","Your courses and saved work are waiting for you.":"您的课程和已保存的工作正等待您。","Forgot password?":"忘记密码？","I agree to the terms of use.":"我同意使用条款。","Read terms":"阅读条款","Already have an account?":"已有账户？","New to LECTURENEX?":"刚开始使用 LECTURENEX？","Create an account":"创建账户","Support":"支持","A QUICK PERSONAL SETUP":"快速个性化设置","Let's make your workspace yours.":"让我们打造适合您的工作空间。","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"开始前，我们会询问一些有关学术工作、教学背景和偏好的简短问题。","Tell us about your academic background.":"介绍您的学术背景。","Choose the teaching and academic tasks you want help with.":"选择您希望获得帮助的教学和学术任务。","Set your language and regional preferences.":"设置语言和地区偏好。","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"每个主题都有独立页面。您的回答会保存到私人资料中，之后可在设置中修改。","Name you prefer":"您偏好的称呼","How should we address you?":"我们应该如何称呼您？","Choose the title you use professionally. We will not guess it from your name or gender.":"请选择您在职业场合使用的称谓。我们不会根据姓名或性别进行猜测。","MAKE YOUR WORKSPACE YOURS":"个性化您的工作空间","Almost ready.":"即将完成。","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"设置语言和地区偏好。您随时可以在设置中更改外观和辅助功能。","A little about your teaching":"介绍您的教学情况","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"您的资料仅对账户本人可见。您可以稍后编辑，并负责审核 AI 生成的学术内容。","Finish setup":"完成设置","You can update your academic profile and preferences at any time in Settings.":"您随时可以在设置中更新学术资料和偏好。"}
};
for (const language of Object.keys(authOnboardingTranslations) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], authOnboardingTranslations[language]);



// Remaining first-run and account-access copy: kept in the same six-language UI
// dictionary so the complete pre-authentication and onboarding journey can switch
// language without leaving English labels behind.
const authJourneyRemainder: Record<Exclude<UiLanguage,"en">,Record<string,string>> = {
ha: {
"Full name":"Cikakken suna","Email address":"Adireshin imel","Create password":"Ƙirƙiri kalmar sirri","Password":"Kalmar sirri","Sign in":"Shiga","Create account":"Ƙirƙiri asusu","Make more room":"Samar da ƙarin lokaci","for":"don","great teaching.":"kyakkyawar koyarwa.","A clearer space for academic work.":"Wuri mafi sauƙi don ayyukan ilimi.","Choose sign-in or account creation":"Zaɓi shiga ko ƙirƙirar asusu","By continuing, you agree to use AI-generated work responsibly.":"Ta ci gaba, ka amince da amfani da aikin AI cikin kulawa.","Privacy":"Sirri","Terms":"Sharuɗɗa","SECURE ACCOUNT ACCESS":"AMINTACCEN SHIGA ASUSU","Choose a new":"Zaɓi sabuwar","password.":"kalmar sirri.","Set a strong password to protect your academic workspace.":"Saita kalmar sirri mai ƙarfi don kare wurin aikinka na ilimi.","PASSWORD RECOVERY":"MAYAR DA KALMAR SIRRI","Set a new password":"Saita sabuwar kalmar sirri","Choose at least 8 characters. Use a password you do not use on another website.":"Zaɓi aƙalla haruffa 8. Yi amfani da kalmar sirri da ba ka amfani da ita a wani shafi.","New password":"Sabuwar kalmar sirri","At least 8 characters":"Aƙalla haruffa 8","Confirm new password":"Tabbatar da sabuwar kalmar sirri","Enter it again":"Sake shigar da ita","Updating…":"Ana sabuntawa…","Update password":"Sabunta kalmar sirri","STEP 1 OF 5":"MATAKI 1 NA 5","About you":"Game da kai","Your name and how we should address you":"Sunanka da yadda za mu kira ka","Academic background":"Tarihin ilimi","Your qualification and institution":"Takardar shaidarka da cibiyarka","Teaching context":"Yanayin koyarwa","Your disciplines and student levels":"Fannoninka da matakan ɗalibai","Academic work":"Aikin ilimi","Choose the work you want help with":"Zaɓi aikin da kake son taimako a kai","Your preferences":"Zaɓuɓɓukanka","Language and workspace defaults":"Harshe da saitunan wurin aiki","WELCOME TO YOUR ACADEMIC SPACE":"BARKA DA ZUWA WURIN AIKINKA NA ILIMI","Let's get to know you.":"Mu san ka sosai.","These details personalise your workspace and the way LECTURENEX addresses you.":"Waɗannan bayanai za su keɓance wurin aikinka da yadda LECTURENEX ke kiranka.","Your full name":"Cikakken sunanka","What should we call you?":"Me ya kamata mu kira ka?","Tell us about your work.":"Faɗa mana game da aikinka.","This helps us adapt teaching and research materials to your role.":"Wannan yana taimaka mana daidaita kayan koyarwa da bincike da aikinka.","Choose your qualification":"Zaɓi takardar shaidarka","Choose your position":"Zaɓi matsayinka","University, college or institution":"Jami'a, kwaleji ko cibiyar ilimi","Faculty or school":"Kwaleji ko makaranta","Department":"Sashe","What do you teach?":"Me kake koyarwa?","Select your main field and the levels you teach. Your academic tasks have a separate page.":"Zaɓi babban fanninka da matakan da kake koyarwa. Ayyukan iliminka suna da wani shafi dabam.","Primary discipline":"Babban fanni","e.g. Political Science":"misali Kimiyyar Siyasa","Other disciplines":"Sauran fannoni","Optional, separated by commas":"Na zaɓi, a raba da waƙafi","Student levels you teach":"Matakan ɗaliban da kake koyarwa","What would you like help with?":"A wane abu kake son taimako?","Choose the tasks that would save you time. You can select more than one.":"Zaɓi ayyukan da za su rage maka lokaci. Za ka iya zaɓar fiye da ɗaya.","Preferred language":"Harshen da ka fi so","Country":"Ƙasa","Time zone":"Yankin lokaci","e.g. Africa/Lagos":"misali Africa/Lagos","Optional":"Na zaɓi","Your teaching interests, approach or academic focus":"Abubuwan da kake sha'awar koyarwa, salonka ko fannin iliminka","Back":"Baya","Continue":"Ci gaba","Saving…":"Ana ajiyewa…","Finish setup":"Kammala saitin","Academic workspace":"Wurin aikin ilimi"
},
ar: {
"Full name":"الاسم الكامل","Email address":"عنوان البريد الإلكتروني","Create password":"إنشاء كلمة مرور","Password":"كلمة المرور","Sign in":"تسجيل الدخول","Create account":"إنشاء حساب","Make more room":"امنح نفسك مساحة أكبر","for":"من أجل","great teaching.":"تدريس متميز.","A clearer space for academic work.":"مساحة أوضح للعمل الأكاديمي.","Choose sign-in or account creation":"اختر تسجيل الدخول أو إنشاء حساب","By continuing, you agree to use AI-generated work responsibly.":"بالمتابعة، توافق على استخدام الأعمال التي ينشئها الذكاء الاصطناعي بمسؤولية.","Privacy":"الخصوصية","Terms":"الشروط","SECURE ACCOUNT ACCESS":"دخول آمن إلى الحساب","Choose a new":"اختر كلمة مرور","password.":"جديدة.","Set a strong password to protect your academic workspace.":"أنشئ كلمة مرور قوية لحماية مساحة عملك الأكاديمية.","PASSWORD RECOVERY":"استعادة كلمة المرور","Set a new password":"تعيين كلمة مرور جديدة","Choose at least 8 characters. Use a password you do not use on another website.":"اختر 8 أحرف على الأقل. استخدم كلمة مرور لا تستعملها في موقع آخر.","New password":"كلمة المرور الجديدة","At least 8 characters":"8 أحرف على الأقل","Confirm new password":"تأكيد كلمة المرور الجديدة","Enter it again":"أعد إدخالها","Updating…":"جارٍ التحديث…","Update password":"تحديث كلمة المرور","STEP 1 OF 5":"الخطوة 1 من 5","About you":"نبذة عنك","Your name and how we should address you":"اسمك وكيفية مخاطبتك","Academic background":"الخلفية الأكاديمية","Your qualification and institution":"مؤهلك ومؤسستك","Teaching context":"سياق التدريس","Your disciplines and student levels":"تخصصاتك والمستويات الدراسية","Academic work":"العمل الأكاديمي","Choose the work you want help with":"اختر العمل الذي تحتاج إلى مساعدة فيه","Your preferences":"تفضيلاتك","Language and workspace defaults":"اللغة والإعدادات الافتراضية لمساحة العمل","WELCOME TO YOUR ACADEMIC SPACE":"مرحبًا بك في مساحتك الأكاديمية","Let's get to know you.":"دعنا نتعرف عليك.","These details personalise your workspace and the way LECTURENEX addresses you.":"تساعد هذه التفاصيل في تخصيص مساحة عملك وطريقة مخاطبة LECTURENEX لك.","Your full name":"اسمك الكامل","What should we call you?":"كيف نُناديك؟","Tell us about your work.":"أخبرنا عن عملك.","This helps us adapt teaching and research materials to your role.":"يساعدنا ذلك على تكييف المواد التعليمية والبحثية مع دورك.","Choose your qualification":"اختر مؤهلك","Choose your position":"اختر منصبك","University, college or institution":"جامعة أو كلية أو مؤسسة","Faculty or school":"الكلية أو المدرسة","Department":"القسم","What do you teach?":"ماذا تُدرّس؟","Select your main field and the levels you teach. Your academic tasks have a separate page.":"اختر تخصصك الرئيسي والمستويات التي تدرّسها. للمهام الأكاديمية صفحة مستقلة.","Primary discipline":"التخصص الرئيسي","e.g. Political Science":"مثال: العلوم السياسية","Other disciplines":"تخصصات أخرى","Optional, separated by commas":"اختياري، افصل بينها بفواصل","Student levels you teach":"المستويات الدراسية التي تدرّسها","What would you like help with?":"فيما تحتاج إلى مساعدة؟","Choose the tasks that would save you time. You can select more than one.":"اختر المهام التي توفر وقتك. يمكنك اختيار أكثر من مهمة.","Preferred language":"اللغة المفضلة","Country":"الدولة","Time zone":"المنطقة الزمنية","e.g. Africa/Lagos":"مثال: Africa/Lagos","Optional":"اختياري","Your teaching interests, approach or academic focus":"اهتماماتك التعليمية أو منهجك أو تركيزك الأكاديمي","Back":"رجوع","Continue":"متابعة","Saving…":"جارٍ الحفظ…","Finish setup":"إنهاء الإعداد","Academic workspace":"مساحة العمل الأكاديمية"
},
es: {
"Full name":"Nombre completo","Email address":"Correo electrónico","Create password":"Crear contraseña","Password":"Contraseña","Sign in":"Iniciar sesión","Create account":"Crear cuenta","Make more room":"Haz más espacio","for":"para","great teaching.":"una enseñanza excelente.","A clearer space for academic work.":"Un espacio más claro para el trabajo académico.","Choose sign-in or account creation":"Elige iniciar sesión o crear una cuenta","By continuing, you agree to use AI-generated work responsibly.":"Al continuar, aceptas utilizar responsablemente el contenido generado por IA.","Privacy":"Privacidad","Terms":"Condiciones","SECURE ACCOUNT ACCESS":"ACCESO SEGURO A LA CUENTA","Choose a new":"Elige una nueva","password.":"contraseña.","Set a strong password to protect your academic workspace.":"Establece una contraseña segura para proteger tu espacio académico.","PASSWORD RECOVERY":"RECUPERACIÓN DE CONTRASEÑA","Set a new password":"Establecer una nueva contraseña","Choose at least 8 characters. Use a password you do not use on another website.":"Elige al menos 8 caracteres. Utiliza una contraseña que no uses en otro sitio web.","New password":"Nueva contraseña","At least 8 characters":"Al menos 8 caracteres","Confirm new password":"Confirmar nueva contraseña","Enter it again":"Vuelve a escribirla","Updating…":"Actualizando…","Update password":"Actualizar contraseña","STEP 1 OF 5":"PASO 1 DE 5","About you":"Sobre ti","Your name and how we should address you":"Tu nombre y cómo debemos dirigirnos a ti","Academic background":"Formación académica","Your qualification and institution":"Tu titulación e institución","Teaching context":"Contexto docente","Your disciplines and student levels":"Tus disciplinas y niveles de estudiantes","Academic work":"Trabajo académico","Choose the work you want help with":"Elige el trabajo en el que quieres ayuda","Your preferences":"Tus preferencias","Language and workspace defaults":"Idioma y preferencias del espacio","WELCOME TO YOUR ACADEMIC SPACE":"TE DAMOS LA BIENVENIDA A TU ESPACIO ACADÉMICO","Let's get to know you.":"Vamos a conocerte.","These details personalise your workspace and the way LECTURENEX addresses you.":"Estos datos personalizan tu espacio y la forma en que LECTURENEX se dirige a ti.","Your full name":"Tu nombre completo","What should we call you?":"¿Cómo debemos llamarte?","Tell us about your work.":"Cuéntanos sobre tu trabajo.","This helps us adapt teaching and research materials to your role.":"Esto nos ayuda a adaptar los materiales docentes y de investigación a tu función.","Choose your qualification":"Elige tu titulación","Choose your position":"Elige tu cargo","University, college or institution":"Universidad, centro o institución","Faculty or school":"Facultad o escuela","Department":"Departamento","What do you teach?":"¿Qué enseñas?","Select your main field and the levels you teach. Your academic tasks have a separate page.":"Selecciona tu área principal y los niveles que enseñas. Tus tareas académicas tienen una página aparte.","Primary discipline":"Disciplina principal","e.g. Political Science":"p. ej., Ciencia Política","Other disciplines":"Otras disciplinas","Optional, separated by commas":"Opcional, separadas por comas","Student levels you teach":"Niveles de estudiantes que enseñas","What would you like help with?":"¿Con qué te gustaría recibir ayuda?","Choose the tasks that would save you time. You can select more than one.":"Elige las tareas que te ahorrarían tiempo. Puedes seleccionar más de una.","Preferred language":"Idioma preferido","Country":"País","Time zone":"Zona horaria","e.g. Africa/Lagos":"p. ej., Africa/Lagos","Optional":"Opcional","Your teaching interests, approach or academic focus":"Tus intereses docentes, enfoque o área académica","Back":"Atrás","Continue":"Continuar","Saving…":"Guardando…","Finish setup":"Finalizar configuración","Academic workspace":"Espacio de trabajo académico"
},
fr: {
"Full name":"Nom complet","Email address":"Adresse e-mail","Create password":"Créer un mot de passe","Password":"Mot de passe","Sign in":"Se connecter","Create account":"Créer un compte","Make more room":"Faites plus de place","for":"pour","great teaching.":"un enseignement de qualité.","A clearer space for academic work.":"Un espace plus clair pour le travail académique.","Choose sign-in or account creation":"Choisissez la connexion ou la création de compte","By continuing, you agree to use AI-generated work responsibly.":"En continuant, vous acceptez d’utiliser les contenus générés par l’IA de manière responsable.","Privacy":"Confidentialité","Terms":"Conditions","SECURE ACCOUNT ACCESS":"ACCÈS SÉCURISÉ AU COMPTE","Choose a new":"Choisissez un nouveau","password.":"mot de passe.","Set a strong password to protect your academic workspace.":"Définissez un mot de passe robuste pour protéger votre espace académique.","PASSWORD RECOVERY":"RÉCUPÉRATION DU MOT DE PASSE","Set a new password":"Définir un nouveau mot de passe","Choose at least 8 characters. Use a password you do not use on another website.":"Choisissez au moins 8 caractères. Utilisez un mot de passe différent de ceux de vos autres sites.","New password":"Nouveau mot de passe","At least 8 characters":"8 caractères minimum","Confirm new password":"Confirmer le nouveau mot de passe","Enter it again":"Saisissez-le à nouveau","Updating…":"Mise à jour…","Update password":"Mettre à jour le mot de passe","STEP 1 OF 5":"ÉTAPE 1 SUR 5","About you":"À propos de vous","Your name and how we should address you":"Votre nom et la manière de vous appeler","Academic background":"Parcours académique","Your qualification and institution":"Votre diplôme et votre établissement","Teaching context":"Contexte pédagogique","Your disciplines and student levels":"Vos disciplines et niveaux d’étudiants","Academic work":"Travail académique","Choose the work you want help with":"Choisissez le travail pour lequel vous souhaitez de l’aide","Your preferences":"Vos préférences","Language and workspace defaults":"Langue et paramètres de l’espace","WELCOME TO YOUR ACADEMIC SPACE":"BIENVENUE DANS VOTRE ESPACE ACADÉMIQUE","Let's get to know you.":"Faisons connaissance.","These details personalise your workspace and the way LECTURENEX addresses you.":"Ces informations personnalisent votre espace et la manière dont LECTURENEX s’adresse à vous.","Your full name":"Votre nom complet","What should we call you?":"Comment souhaitez-vous que nous vous appelions ?","Tell us about your work.":"Parlez-nous de votre travail.","This helps us adapt teaching and research materials to your role.":"Cela nous aide à adapter les supports pédagogiques et de recherche à votre fonction.","Choose your qualification":"Choisissez votre diplôme","Choose your position":"Choisissez votre fonction","University, college or institution":"Université, école ou établissement","Faculty or school":"Faculté ou école","Department":"Département","What do you teach?":"Qu’enseignez-vous ?","Select your main field and the levels you teach. Your academic tasks have a separate page.":"Choisissez votre discipline principale et les niveaux enseignés. Vos tâches académiques disposent d’une page distincte.","Primary discipline":"Discipline principale","e.g. Political Science":"ex. : science politique","Other disciplines":"Autres disciplines","Optional, separated by commas":"Facultatif, séparées par des virgules","Student levels you teach":"Niveaux d’étudiants enseignés","What would you like help with?":"Pour quoi souhaitez-vous de l’aide ?","Choose the tasks that would save you time. You can select more than one.":"Choisissez les tâches qui vous feront gagner du temps. Vous pouvez en sélectionner plusieurs.","Preferred language":"Langue préférée","Country":"Pays","Time zone":"Fuseau horaire","e.g. Africa/Lagos":"ex. : Africa/Lagos","Optional":"Facultatif","Your teaching interests, approach or academic focus":"Vos intérêts pédagogiques, votre approche ou votre domaine académique","Back":"Retour","Continue":"Continuer","Saving…":"Enregistrement…","Finish setup":"Terminer la configuration","Academic workspace":"Espace de travail académique"
},
zh: {
"Full name":"姓名","Email address":"电子邮箱地址","Create password":"创建密码","Password":"密码","Sign in":"登录","Create account":"创建账户","Make more room":"腾出更多时间","for":"用于","great teaching.":"优质教学。","A clearer space for academic work.":"更清晰的学术工作空间。","Choose sign-in or account creation":"选择登录或创建账户","By continuing, you agree to use AI-generated work responsibly.":"继续即表示您同意负责任地使用 AI 生成的内容。","Privacy":"隐私","Terms":"条款","SECURE ACCOUNT ACCESS":"安全账户访问","Choose a new":"设置新的","password.":"密码。","Set a strong password to protect your academic workspace.":"设置强密码以保护您的学术工作空间。","PASSWORD RECOVERY":"密码找回","Set a new password":"设置新密码","Choose at least 8 characters. Use a password you do not use on another website.":"密码至少包含 8 个字符。请勿使用您在其他网站使用过的密码。","New password":"新密码","At least 8 characters":"至少 8 个字符","Confirm new password":"确认新密码","Enter it again":"再次输入","Updating…":"正在更新…","Update password":"更新密码","STEP 1 OF 5":"第 1 步，共 5 步","About you":"关于您","Your name and how we should address you":"您的姓名以及我们如何称呼您","Academic background":"学术背景","Your qualification and institution":"您的学历和机构","Teaching context":"教学背景","Your disciplines and student levels":"您的学科和学生层级","Academic work":"学术工作","Choose the work you want help with":"选择您希望获得帮助的工作","Your preferences":"您的偏好","Language and workspace defaults":"语言和工作空间默认设置","WELCOME TO YOUR ACADEMIC SPACE":"欢迎来到您的学术空间","Let's get to know you.":"让我们了解您。","These details personalise your workspace and the way LECTURENEX addresses you.":"这些信息将个性化您的工作空间以及 LECTURENEX 对您的称呼方式。","Your full name":"您的姓名","What should we call you?":"我们应该如何称呼您？","Tell us about your work.":"介绍一下您的工作。","This helps us adapt teaching and research materials to your role.":"这有助于我们根据您的角色调整教学和研究材料。","Choose your qualification":"选择您的学历","Choose your position":"选择您的职位","University, college or institution":"大学、学院或机构","Faculty or school":"院系或学校","Department":"部门","What do you teach?":"您教授什么？","Select your main field and the levels you teach. Your academic tasks have a separate page.":"选择您的主要学科和授课层级。学术任务有单独的页面。","Primary discipline":"主要学科","e.g. Political Science":"例如：政治学","Other disciplines":"其他学科","Optional, separated by commas":"选填，使用逗号分隔","Student levels you teach":"您教授的学生层级","What would you like help with?":"您希望在哪些方面获得帮助？","Choose the tasks that would save you time. You can select more than one.":"选择能为您节省时间的任务。您可以选择多个。","Preferred language":"首选语言","Country":"国家或地区","Time zone":"时区","e.g. Africa/Lagos":"例如：Africa/Lagos","Optional":"选填","Your teaching interests, approach or academic focus":"您的教学兴趣、方法或学术重点","Back":"返回","Continue":"继续","Saving…":"正在保存…","Finish setup":"完成设置","Academic workspace":"学术工作空间"
}
};


const authJourneyCompletion: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"A QUICK PERSONAL SETUP":"SAURIN KEƘANTAWA NA KAI MAI SAUKI","Let's make your workspace yours.":"Mu tsara wurin aikinka yadda kake so.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Kafin ka fara, za mu yi maka ƴan tambayoyi game da aikinka na ilimi, koyarwa da abubuwan da ka fi so.","Tell us about your academic background.":"Ka gaya mana game da tarihin karatunka.","Choose the teaching and academic tasks you want help with.":"Zaɓi ayyukan koyarwa da na ilimi da kake son taimako a kansu.","Set your language and regional preferences.":"Saita yare da zaɓuɓɓukan yankinka.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Kowane batu yana da nasa shafi. Ana adana amsoshinka a bayanan sirrinka, kuma za ka iya canza su daga baya a Saituna.","YOUR ACADEMIC WORKSPACE":"WURIN AIKIN ILIMINKA","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Wuri guda mai tsari don kwasa-kwasai, kayan koyarwa, jarabawa da bincike.","Keep your courses organised":"Tsara kwasa-kwasanka","Prepare academic work with AI":"Shirya ayyukan ilimi da AI","Find your saved work when you need it":"Nemo ayyukan da ka adana idan kana buƙata","CREATE YOUR ACCOUNT":"ƘIRƘIRI ASUSUNKA","WELCOME BACK":"BARKA DA DAWO WA","Sign in to your workspace":"Shiga wurin aikinka","Start organising your academic work in one place.":"Fara tsara ayyukan iliminka a wuri guda.","Your courses and saved work are waiting for you.":"Kwasa-kwasanka da ayyukan da ka adana suna jiranka.","Forgot password?":"Ka manta kalmar sirri?","Show password":"Nuna kalmar sirri","I agree to the terms of use.":"Na amince da sharuɗɗan amfani.","Read terms":"Karanta sharuɗɗa","Already have an account?":"Kana da asusu tuni?","New to LECTURENEX?":"Sabon mai amfani da LECTURENEX?","Create an account":"Ƙirƙiri asusu","LECTURENEX website":"Gidan yanar gizon LECTURENEX","Support":"Taimako","Name you prefer":"Sunan da ka fi so","How should we address you?":"Yaya za mu riƙa kiranka?","Choose the title you use professionally. We will not guess it from your name or gender.":"Zaɓi lakabin da kake amfani da shi a aikinka. Ba za mu yi hasashe daga sunanka ko jinsi ba.","YOUR ACADEMIC BACKGROUND":"TARIHIN KARATUNKA","Highest qualification":"Mafi girman takardar shaidar karatu","Academic position / rank":"Matsayin aikinka na ilimi","Institution":"Cibiyar aiki ko karatu","YOUR TEACHING AND ACADEMIC WORK":"KOYARWARKA DA AIKIN ILIMI","Make your workspace yours":"Keɓance wurin aikinka","Almost ready.":"Kusan an gama.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Saita yare da zaɓuɓɓukan yankinka. Za ka iya canza kamanni da sauƙin amfani a Saituna a kowane lokaci.","A little about your teaching":"Ƙarin bayani game da koyarwarka","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Bayanan martabarka na sirri ne. Za ka iya gyara su daga baya, kuma kai ne ke da alhakin duba ayyukan ilimi da AI ta samar.","You can update your academic profile and preferences at any time in Settings.":"Za ka iya sabunta bayanan iliminka da zaɓuɓɓukanka a Saituna a kowane lokaci.","Use my preferred name only":"Yi amfani da sunan da na fi so kawai","Graduate assistant":"Mataimakin digiri","Teaching assistant":"Mataimakin koyarwa","Assistant lecturer":"Mataimakin malami","Lecturer II":"Malami II","Lecturer I":"Malami I","Senior lecturer":"Babban malami","Associate professor":"Mataimakin farfesa","Professor":"Farfesa","Adjunct lecturer":"Malami na wucin gadi","Visiting lecturer":"Malami baƙo","Instructor":"Mai koyarwa","Research fellow":"Mai bincike","Prepare lecture notes and teaching materials":"Shirya bayanan lacca da kayan koyarwa","Plan lessons, seminars and weekly teaching":"Tsara darussa, tarukan karatu da koyarwar mako-mako","Create tests, examinations and question banks":"Ƙirƙiri gwaje-gwaje, jarabawa da tarin tambayoyi","Develop marking guides and student feedback":"Shirya jagorar tantancewa da ra'ayin ɗalibai","Support project and dissertation supervision":"Taimaka wajen jagorantar ayyukan bincike da kundin digiri","Organise and understand research materials":"Tsara da fahimtar kayan bincike","Organise courses and course outlines":"Tsara kwasa-kwasai da tsarin darussa","Prepare academic reports and documentation":"Shirya rahotanni da takardun ilimi"
},
ar: {
"A QUICK PERSONAL SETUP":"إعداد شخصي سريع","Let's make your workspace yours.":"لنخصص مساحة عملك كما تحب.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"قبل أن تبدأ، سنطرح عليك بعض الأسئلة القصيرة حول عملك الأكاديمي وسياق التدريس وتفضيلاتك.","Tell us about your academic background.":"أخبرنا عن خلفيتك الأكاديمية.","Choose the teaching and academic tasks you want help with.":"اختر مهام التدريس والعمل الأكاديمي التي تحتاج إلى مساعدة فيها.","Set your language and regional preferences.":"اضبط اللغة والتفضيلات الإقليمية.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"لكل موضوع صفحة خاصة. تُحفظ إجاباتك في ملفك الشخصي الخاص ويمكنك تعديلها لاحقًا من الإعدادات.","YOUR ACADEMIC WORKSPACE":"مساحة عملك الأكاديمية","One thoughtful workspace for your courses, teaching materials, assessments and research.":"مساحة منظمة واحدة لمقرراتك وموادك التعليمية وتقييماتك وأبحاثك.","Keep your courses organised":"نظّم مقرراتك","Prepare academic work with AI":"أعد الأعمال الأكاديمية باستخدام الذكاء الاصطناعي","Find your saved work when you need it":"اعثر على أعمالك المحفوظة عند الحاجة","CREATE YOUR ACCOUNT":"أنشئ حسابك","WELCOME BACK":"مرحبًا بعودتك","Sign in to your workspace":"سجّل الدخول إلى مساحة عملك","Start organising your academic work in one place.":"ابدأ بتنظيم أعمالك الأكاديمية في مكان واحد.","Your courses and saved work are waiting for you.":"مقرراتك وأعمالك المحفوظة بانتظارك.","Forgot password?":"هل نسيت كلمة المرور؟","Show password":"إظهار كلمة المرور","I agree to the terms of use.":"أوافق على شروط الاستخدام.","Read terms":"اقرأ الشروط","Already have an account?":"لديك حساب بالفعل؟","New to LECTURENEX?":"هل أنت جديد في LECTURENEX؟","Create an account":"إنشاء حساب","LECTURENEX website":"موقع LECTURENEX","Support":"الدعم","Name you prefer":"الاسم المفضل","How should we address you?":"كيف نُناديك؟","Choose the title you use professionally. We will not guess it from your name or gender.":"اختر اللقب الذي تستخدمه مهنيًا. لن نستنتجه من اسمك أو جنسك.","YOUR ACADEMIC BACKGROUND":"خلفيتك الأكاديمية","Highest qualification":"أعلى مؤهل علمي","Academic position / rank":"المنصب أو الرتبة الأكاديمية","Institution":"المؤسسة","YOUR TEACHING AND ACADEMIC WORK":"التدريس والعمل الأكاديمي","Make your workspace yours":"خصص مساحة عملك","Almost ready.":"أوشكنا على الانتهاء.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"اضبط اللغة والتفضيلات الإقليمية. يمكنك تغيير المظهر وإعدادات سهولة الوصول في أي وقت من الإعدادات.","A little about your teaching":"نبذة عن تدريسك","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"ملفك الشخصي خاص بحسابك. يمكنك تعديله لاحقًا، وتظل مسؤولًا عن مراجعة الأعمال الأكاديمية التي ينشئها الذكاء الاصطناعي.","You can update your academic profile and preferences at any time in Settings.":"يمكنك تحديث ملفك الأكاديمي وتفضيلاتك في أي وقت من الإعدادات.","Use my preferred name only":"استخدم اسمي المفضل فقط","Graduate assistant":"مساعد دراسات عليا","Teaching assistant":"مساعد تدريس","Assistant lecturer":"محاضر مساعد","Lecturer II":"محاضر من الدرجة الثانية","Lecturer I":"محاضر من الدرجة الأولى","Senior lecturer":"محاضر أول","Associate professor":"أستاذ مشارك","Professor":"أستاذ","Adjunct lecturer":"محاضر متعاون","Visiting lecturer":"محاضر زائر","Instructor":"مدرّس","Research fellow":"باحث زميل","Prepare lecture notes and teaching materials":"إعداد ملاحظات المحاضرات والمواد التعليمية","Plan lessons, seminars and weekly teaching":"تخطيط الدروس والندوات والتدريس الأسبوعي","Create tests, examinations and question banks":"إنشاء الاختبارات والامتحانات وبنوك الأسئلة","Develop marking guides and student feedback":"إعداد أدلة التصحيح وملاحظات الطلاب","Support project and dissertation supervision":"دعم الإشراف على المشاريع والرسائل العلمية","Organise and understand research materials":"تنظيم مواد البحث وفهمها","Organise courses and course outlines":"تنظيم المقررات وخططها","Prepare academic reports and documentation":"إعداد التقارير والوثائق الأكاديمية"
},
es: {
"A QUICK PERSONAL SETUP":"CONFIGURACIÓN PERSONAL RÁPIDA","Let's make your workspace yours.":"Hagamos que tu espacio sea realmente tuyo.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Antes de empezar, te haremos unas preguntas breves sobre tu trabajo académico, contexto docente y preferencias.","Tell us about your academic background.":"Cuéntanos tu trayectoria académica.","Choose the teaching and academic tasks you want help with.":"Elige las tareas docentes y académicas en las que necesitas ayuda.","Set your language and regional preferences.":"Configura el idioma y las preferencias regionales.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Cada tema tiene su propia página. Tus respuestas se guardan en tu perfil privado y puedes cambiarlas más adelante en Configuración.","YOUR ACADEMIC WORKSPACE":"TU ESPACIO ACADÉMICO","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Un espacio organizado para tus cursos, materiales docentes, evaluaciones e investigación.","Keep your courses organised":"Organiza tus cursos","Prepare academic work with AI":"Prepara trabajo académico con IA","Find your saved work when you need it":"Encuentra tus trabajos guardados cuando los necesites","CREATE YOUR ACCOUNT":"CREA TU CUENTA","WELCOME BACK":"TE DAMOS LA BIENVENIDA","Sign in to your workspace":"Accede a tu espacio de trabajo","Start organising your academic work in one place.":"Empieza a organizar tu trabajo académico en un solo lugar.","Your courses and saved work are waiting for you.":"Tus cursos y trabajos guardados te esperan.","Forgot password?":"¿Olvidaste la contraseña?","Show password":"Mostrar contraseña","I agree to the terms of use.":"Acepto las condiciones de uso.","Read terms":"Leer las condiciones","Already have an account?":"¿Ya tienes una cuenta?","New to LECTURENEX?":"¿Eres nuevo en LECTURENEX?","Create an account":"Crear una cuenta","LECTURENEX website":"Sitio web de LECTURENEX","Support":"Soporte","Name you prefer":"Nombre preferido","How should we address you?":"¿Cómo debemos dirigirnos a ti?","Choose the title you use professionally. We will not guess it from your name or gender.":"Elige el tratamiento que utilizas profesionalmente. No lo deduciremos de tu nombre ni de tu género.","YOUR ACADEMIC BACKGROUND":"TU FORMACIÓN ACADÉMICA","Highest qualification":"Titulación más alta","Academic position / rank":"Cargo o categoría académica","Institution":"Institución","YOUR TEACHING AND ACADEMIC WORK":"TU DOCENCIA Y TRABAJO ACADÉMICO","Make your workspace yours":"Personaliza tu espacio de trabajo","Almost ready.":"Ya casi está.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Configura el idioma y las preferencias regionales. Puedes cambiar la apariencia y la accesibilidad en Configuración cuando quieras.","A little about your teaching":"Un poco sobre tu docencia","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Tu perfil es privado. Puedes editarlo más adelante y sigues siendo responsable de revisar el trabajo académico generado por IA.","You can update your academic profile and preferences at any time in Settings.":"Puedes actualizar tu perfil académico y tus preferencias en Configuración cuando quieras.","Use my preferred name only":"Usar solo mi nombre preferido","Graduate assistant":"Asistente de posgrado","Teaching assistant":"Asistente docente","Assistant lecturer":"Profesor ayudante","Lecturer II":"Profesor de categoría II","Lecturer I":"Profesor de categoría I","Senior lecturer":"Profesor titular","Associate professor":"Profesor asociado","Professor":"Catedrático","Adjunct lecturer":"Profesor adjunto","Visiting lecturer":"Profesor visitante","Instructor":"Instructor","Research fellow":"Investigador asociado","Prepare lecture notes and teaching materials":"Preparar apuntes y materiales docentes","Plan lessons, seminars and weekly teaching":"Planificar clases, seminarios y docencia semanal","Create tests, examinations and question banks":"Crear pruebas, exámenes y bancos de preguntas","Develop marking guides and student feedback":"Desarrollar guías de evaluación y comentarios para estudiantes","Support project and dissertation supervision":"Apoyar la supervisión de proyectos y tesis","Organise and understand research materials":"Organizar y comprender materiales de investigación","Organise courses and course outlines":"Organizar cursos y programas","Prepare academic reports and documentation":"Preparar informes y documentación académica"
},
fr: {
"A QUICK PERSONAL SETUP":"CONFIGURATION PERSONNELLE RAPIDE","Let's make your workspace yours.":"Personnalisons votre espace de travail.","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"Avant de commencer, nous vous poserons quelques questions sur votre travail académique, votre enseignement et vos préférences.","Tell us about your academic background.":"Parlez-nous de votre parcours universitaire.","Choose the teaching and academic tasks you want help with.":"Choisissez les tâches pédagogiques et académiques pour lesquelles vous souhaitez de l’aide.","Set your language and regional preferences.":"Définissez votre langue et vos préférences régionales.","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"Chaque sujet possède sa propre page. Vos réponses sont enregistrées dans votre profil privé et modifiables plus tard dans les paramètres.","YOUR ACADEMIC WORKSPACE":"VOTRE ESPACE ACADÉMIQUE","One thoughtful workspace for your courses, teaching materials, assessments and research.":"Un espace organisé pour vos cours, supports pédagogiques, évaluations et recherches.","Keep your courses organised":"Organiser vos cours","Prepare academic work with AI":"Préparer vos travaux académiques avec l’IA","Find your saved work when you need it":"Retrouver vos travaux enregistrés quand vous en avez besoin","CREATE YOUR ACCOUNT":"CRÉER VOTRE COMPTE","WELCOME BACK":"BON RETOUR","Sign in to your workspace":"Connectez-vous à votre espace","Start organising your academic work in one place.":"Commencez à organiser votre travail académique au même endroit.","Your courses and saved work are waiting for you.":"Vos cours et travaux enregistrés vous attendent.","Forgot password?":"Mot de passe oublié ?","Show password":"Afficher le mot de passe","I agree to the terms of use.":"J’accepte les conditions d’utilisation.","Read terms":"Lire les conditions","Already have an account?":"Vous avez déjà un compte ?","New to LECTURENEX?":"Nouveau sur LECTURENEX ?","Create an account":"Créer un compte","LECTURENEX website":"Site web de LECTURENEX","Support":"Assistance","Name you prefer":"Nom préféré","How should we address you?":"Comment devons-nous vous appeler ?","Choose the title you use professionally. We will not guess it from your name or gender.":"Choisissez le titre que vous utilisez professionnellement. Nous ne le déduirons pas de votre nom ou de votre genre.","YOUR ACADEMIC BACKGROUND":"VOTRE PARCOURS ACADÉMIQUE","Highest qualification":"Diplôme le plus élevé","Academic position / rank":"Fonction ou grade académique","Institution":"Établissement","YOUR TEACHING AND ACADEMIC WORK":"VOTRE ENSEIGNEMENT ET VOTRE TRAVAIL ACADÉMIQUE","Make your workspace yours":"Personnalisez votre espace de travail","Almost ready.":"Presque terminé.","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"Définissez votre langue et vos préférences régionales. Vous pouvez modifier l’apparence et l’accessibilité à tout moment dans les paramètres.","A little about your teaching":"Quelques mots sur votre enseignement","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"Votre profil est privé. Vous pourrez le modifier et restez responsable de la vérification des travaux académiques générés par l’IA.","You can update your academic profile and preferences at any time in Settings.":"Vous pouvez mettre à jour votre profil académique et vos préférences à tout moment dans les paramètres.","Use my preferred name only":"Utiliser uniquement mon nom préféré","Graduate assistant":"Assistant diplômé","Teaching assistant":"Assistant d’enseignement","Assistant lecturer":"Maître-assistant","Lecturer II":"Maître de conférences de deuxième classe","Lecturer I":"Maître de conférences de première classe","Senior lecturer":"Maître de conférences principal","Associate professor":"Professeur associé","Professor":"Professeur","Adjunct lecturer":"Chargé de cours associé","Visiting lecturer":"Enseignant invité","Instructor":"Formateur","Research fellow":"Chercheur associé","Prepare lecture notes and teaching materials":"Préparer des notes de cours et des supports pédagogiques","Plan lessons, seminars and weekly teaching":"Planifier les cours, séminaires et enseignements hebdomadaires","Create tests, examinations and question banks":"Créer des tests, examens et banques de questions","Develop marking guides and student feedback":"Élaborer des barèmes et des retours aux étudiants","Support project and dissertation supervision":"Aider à encadrer les projets et mémoires","Organise and understand research materials":"Organiser et comprendre les documents de recherche","Organise courses and course outlines":"Organiser les cours et leurs programmes","Prepare academic reports and documentation":"Préparer des rapports et documents académiques"
},
zh: {
"A QUICK PERSONAL SETUP":"快速个人设置","Let's make your workspace yours.":"让工作空间更符合您的需要。","Before you begin, we’ll ask a few short questions about your academic work, teaching context and preferences.":"开始之前，我们会简要询问您的学术工作、教学情况和偏好。","Tell us about your academic background.":"请介绍您的学术背景。","Choose the teaching and academic tasks you want help with.":"选择您希望获得帮助的教学和学术任务。","Set your language and regional preferences.":"设置语言和地区偏好。","Each topic has its own page. Your answers are saved to your private profile and can be changed later in Settings.":"每个主题都有独立页面。您的回答会保存在私人资料中，之后可以在设置中修改。","YOUR ACADEMIC WORKSPACE":"您的学术工作空间","One thoughtful workspace for your courses, teaching materials, assessments and research.":"集中管理课程、教学材料、评估和研究工作的空间。","Keep your courses organised":"整理您的课程","Prepare academic work with AI":"使用 AI 准备学术工作","Find your saved work when you need it":"需要时快速找到已保存的工作","CREATE YOUR ACCOUNT":"创建账户","WELCOME BACK":"欢迎回来","Sign in to your workspace":"登录您的工作空间","Start organising your academic work in one place.":"开始在一个地方整理您的学术工作。","Your courses and saved work are waiting for you.":"您的课程和已保存的工作正在等待您。","Forgot password?":"忘记密码？","Show password":"显示密码","I agree to the terms of use.":"我同意使用条款。","Read terms":"阅读条款","Already have an account?":"已经有账户？","New to LECTURENEX?":"刚开始使用 LECTURENEX？","Create an account":"创建账户","LECTURENEX website":"LECTURENEX 网站","Support":"支持","Name you prefer":"您偏好的称呼","How should we address you?":"我们应该如何称呼您？","Choose the title you use professionally. We will not guess it from your name or gender.":"请选择您在职业中使用的称谓。我们不会根据姓名或性别进行推测。","YOUR ACADEMIC BACKGROUND":"您的学术背景","Highest qualification":"最高学历","Academic position / rank":"学术职位／职级","Institution":"机构","YOUR TEACHING AND ACADEMIC WORK":"您的教学与学术工作","Make your workspace yours":"个性化您的工作空间","Almost ready.":"即将完成。","Set your language and regional preferences. You can change appearance and accessibility any time in Settings.":"设置语言和地区偏好。您可以随时在设置中更改外观和无障碍选项。","A little about your teaching":"介绍一下您的教学工作","Your profile is private to your account. You can edit it later, and you remain responsible for reviewing AI-generated academic work.":"您的个人资料仅供账户使用。您可以稍后编辑，并仍需负责审核 AI 生成的学术内容。","You can update your academic profile and preferences at any time in Settings.":"您可以随时在设置中更新学术资料和偏好。","Use my preferred name only":"仅使用我偏好的称呼","Graduate assistant":"研究生助理","Teaching assistant":"助教","Assistant lecturer":"助理讲师","Lecturer II":"二级讲师","Lecturer I":"一级讲师","Senior lecturer":"高级讲师","Associate professor":"副教授","Professor":"教授","Adjunct lecturer":"兼职讲师","Visiting lecturer":"客座讲师","Instructor":"教师","Research fellow":"研究员","Prepare lecture notes and teaching materials":"准备讲义和教学材料","Plan lessons, seminars and weekly teaching":"规划课程、研讨会和每周教学","Create tests, examinations and question banks":"创建测验、考试和题库","Develop marking guides and student feedback":"制定评分指南并提供学生反馈","Support project and dissertation supervision":"支持项目和学位论文指导","Organise and understand research materials":"整理并理解研究资料","Organise courses and course outlines":"整理课程及课程大纲","Prepare academic reports and documentation":"准备学术报告和文件"
}
};
for (const language of Object.keys(authJourneyCompletion) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], authJourneyCompletion[language]);



const authJourneySmallFixes: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"Create your account":"Ƙirƙiri asusunka","by":"daga","A little about your teaching":"Ƙarin bayani game da koyarwarka",
"Foundation / Access":"Matakin share fage / shiga","Certificate":"Takardar shaida","Diploma":"Difloma","Higher National Diploma":"Babbar difloma ta ƙasa","Undergraduate — Year 1":"Digiri na farko — Shekara ta 1","Undergraduate — Year 2":"Digiri na farko — Shekara ta 2","Undergraduate — Year 3":"Digiri na farko — Shekara ta 3","Undergraduate — Year 4":"Digiri na farko — Shekara ta 4","Undergraduate — Year 5":"Digiri na farko — Shekara ta 5","Postgraduate Diploma":"Difloma ta digiri na gaba","Master's":"Digiri na biyu","MPhil":"MPhil","Doctoral / PhD":"Digiri na uku / PhD","Professional Education":"Ilimin sana'a","Continuing Education":"Ci gaba da karatu","Accounting":"Lissafin kuɗi","Agriculture":"Noma","Architecture":"Tsarin gine-gine","Biochemistry":"Kimiyyar sinadarai a halittu","Biology":"Kimiyyar halittu","Business Administration":"Gudanar da kasuwanci","Chemistry":"Kimiyyar sinadarai","Computer Science":"Kimiyyar kwamfuta","Economics":"Tattalin arziki","Education":"Ilimi","Engineering":"Injiniyanci","English":"Turanci","Environmental Science":"Kimiyyar muhalli","Geography":"Ilimin ƙasa","History":"Tarihi","Law":"Shari'a","Linguistics":"Kimiyyar harshe","Mass Communication":"Sadarwa ga jama'a","Mathematics":"Lissafi","Medicine":"Likita","Nursing":"Jinya","Pharmacy":"Kimiyyar magunguna","Philosophy":"Falsafa","Physics":"Kimiyyar lissafi","Political Science":"Kimiyyar siyasa","Psychology":"Ilimin halayyar ɗan Adam","Public Administration":"Gudanar da harkokin jama'a","Sociology":"Ilimin zamantakewa","Statistics":"Kididdiga","Theology":"Ilimin addini"
},
ar: {
"Create your account":"أنشئ حسابك","by":"بواسطة","Foundation / Access":"تأسيسي / تأهيلي","Certificate":"شهادة","Diploma":"دبلوم","Higher National Diploma":"دبلوم وطني عالٍ","Undergraduate — Year 1":"مرحلة البكالوريوس — السنة الأولى","Undergraduate — Year 2":"مرحلة البكالوريوس — السنة الثانية","Undergraduate — Year 3":"مرحلة البكالوريوس — السنة الثالثة","Undergraduate — Year 4":"مرحلة البكالوريوس — السنة الرابعة","Undergraduate — Year 5":"مرحلة البكالوريوس — السنة الخامسة","Postgraduate Diploma":"دبلوم دراسات عليا","Master's":"ماجستير","MPhil":"ماجستير فلسفة","Doctoral / PhD":"دكتوراه","Professional Education":"تعليم مهني","Continuing Education":"تعليم مستمر","Accounting":"المحاسبة","Agriculture":"الزراعة","Architecture":"الهندسة المعمارية","Biochemistry":"الكيمياء الحيوية","Biology":"علم الأحياء","Business Administration":"إدارة الأعمال","Chemistry":"الكيمياء","Computer Science":"علوم الحاسوب","Economics":"الاقتصاد","Education":"التربية","Engineering":"الهندسة","English":"اللغة الإنجليزية","Environmental Science":"علوم البيئة","Geography":"الجغرافيا","History":"التاريخ","Law":"القانون","Linguistics":"علم اللغة","Mass Communication":"الاتصال الجماهيري","Mathematics":"الرياضيات","Medicine":"الطب","Nursing":"التمريض","Pharmacy":"الصيدلة","Philosophy":"الفلسفة","Physics":"الفيزياء","Political Science":"العلوم السياسية","Psychology":"علم النفس","Public Administration":"الإدارة العامة","Sociology":"علم الاجتماع","Statistics":"الإحصاء","Theology":"علم اللاهوت"
},
es: {
"Create your account":"Crea tu cuenta","by":"por","Foundation / Access":"Fundación / Acceso","Certificate":"Certificado","Diploma":"Diploma","Higher National Diploma":"Diploma Nacional Superior","Undergraduate — Year 1":"Grado universitario — Año 1","Undergraduate — Year 2":"Grado universitario — Año 2","Undergraduate — Year 3":"Grado universitario — Año 3","Undergraduate — Year 4":"Grado universitario — Año 4","Undergraduate — Year 5":"Grado universitario — Año 5","Postgraduate Diploma":"Diploma de posgrado","Master's":"Máster","MPhil":"MPhil","Doctoral / PhD":"Doctorado / PhD","Professional Education":"Formación profesional","Continuing Education":"Formación continua","Accounting":"Contabilidad","Agriculture":"Agricultura","Architecture":"Arquitectura","Biochemistry":"Bioquímica","Biology":"Biología","Business Administration":"Administración de empresas","Chemistry":"Química","Computer Science":"Informática","Economics":"Economía","Education":"Educación","Engineering":"Ingeniería","English":"Inglés","Environmental Science":"Ciencias ambientales","Geography":"Geografía","History":"Historia","Law":"Derecho","Linguistics":"Lingüística","Mass Communication":"Comunicación de masas","Mathematics":"Matemáticas","Medicine":"Medicina","Nursing":"Enfermería","Pharmacy":"Farmacia","Philosophy":"Filosofía","Physics":"Física","Political Science":"Ciencias políticas","Psychology":"Psicología","Public Administration":"Administración pública","Sociology":"Sociología","Statistics":"Estadística","Theology":"Teología"
},
fr: {
"Create your account":"Créez votre compte","by":"par","Foundation / Access":"Préparatoire / Accès","Certificate":"Certificat","Diploma":"Diplôme","Higher National Diploma":"Diplôme national supérieur","Undergraduate — Year 1":"Licence — 1re année","Undergraduate — Year 2":"Licence — 2e année","Undergraduate — Year 3":"Licence — 3e année","Undergraduate — Year 4":"Licence — 4e année","Undergraduate — Year 5":"Licence — 5e année","Postgraduate Diploma":"Diplôme de troisième cycle","Master's":"Master","MPhil":"MPhil","Doctoral / PhD":"Doctorat / PhD","Professional Education":"Formation professionnelle","Continuing Education":"Formation continue","Accounting":"Comptabilité","Agriculture":"Agriculture","Architecture":"Architecture","Biochemistry":"Biochimie","Biology":"Biologie","Business Administration":"Administration des affaires","Chemistry":"Chimie","Computer Science":"Informatique","Economics":"Économie","Education":"Sciences de l’éducation","Engineering":"Ingénierie","English":"Anglais","Environmental Science":"Sciences de l’environnement","Geography":"Géographie","History":"Histoire","Law":"Droit","Linguistics":"Linguistique","Mass Communication":"Communication de masse","Mathematics":"Mathématiques","Medicine":"Médecine","Nursing":"Soins infirmiers","Pharmacy":"Pharmacie","Philosophy":"Philosophie","Physics":"Physique","Political Science":"Science politique","Psychology":"Psychologie","Public Administration":"Administration publique","Sociology":"Sociologie","Statistics":"Statistiques","Theology":"Théologie"
},
zh: {
"Create your account":"创建您的账户","by":"由","Foundation / Access":"预科／入学准备","Certificate":"证书","Diploma":"文凭","Higher National Diploma":"高级国家文凭","Undergraduate — Year 1":"本科 — 第一年","Undergraduate — Year 2":"本科 — 第二年","Undergraduate — Year 3":"本科 — 第三年","Undergraduate — Year 4":"本科 — 第四年","Undergraduate — Year 5":"本科 — 第五年","Postgraduate Diploma":"研究生文凭","Master's":"硕士","MPhil":"哲学硕士","Doctoral / PhD":"博士","Professional Education":"职业教育","Continuing Education":"继续教育","Accounting":"会计学","Agriculture":"农业","Architecture":"建筑学","Biochemistry":"生物化学","Biology":"生物学","Business Administration":"工商管理","Chemistry":"化学","Computer Science":"计算机科学","Economics":"经济学","Education":"教育学","Engineering":"工程学","English":"英语","Environmental Science":"环境科学","Geography":"地理学","History":"历史学","Law":"法学","Linguistics":"语言学","Mass Communication":"大众传播","Mathematics":"数学","Medicine":"医学","Nursing":"护理学","Pharmacy":"药学","Philosophy":"哲学","Physics":"物理学","Political Science":"政治学","Psychology":"心理学","Public Administration":"公共管理","Sociology":"社会学","Statistics":"统计学","Theology":"神学"
}
};
for (const language of Object.keys(authJourneySmallFixes) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], authJourneySmallFixes[language]);



const academicCredentialTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"Doctor of Education (EdD)":"Digirin ilimi (EdD)","Doctor of Business Administration (DBA)":"Digirin gudanar da kasuwanci (DBA)","Doctor of Law (LLD)":"Digirin shari'a (LLD)","Doctor of Letters (DLitt)":"Digirin adabi (DLitt)","Master's degree (MA / MSc / MBA / MEd / LLM)":"Digiri na biyu (MA / MSc / MBA / MEd / LLM)","Bachelor's degree (BA / BSc / BEd / LLB)":"Digiri na farko (BA / BSc / BEd / LLB)","National Diploma":"Difloma ta ƙasa","Professional qualification":"Takardar shaidar ƙwarewar sana'a","Mr.":"Malam","Mrs.":"Madam","Ms.":"Ms.","Mx.":"Mx."
},
ar: {
"Doctor of Education (EdD)":"دكتوراه في التربية (EdD)","Doctor of Business Administration (DBA)":"دكتوراه في إدارة الأعمال (DBA)","Doctor of Law (LLD)":"دكتوراه في القانون (LLD)","Doctor of Letters (DLitt)":"دكتوراه في الآداب (DLitt)","Master's degree (MA / MSc / MBA / MEd / LLM)":"درجة الماجستير (MA / MSc / MBA / MEd / LLM)","Bachelor's degree (BA / BSc / BEd / LLB)":"درجة البكالوريوس (BA / BSc / BEd / LLB)","National Diploma":"دبلوم وطني","Professional qualification":"مؤهل مهني","Mr.":"السيد","Mrs.":"السيدة","Ms.":"الآنسة","Mx.":"Mx."
},
es: {
"Doctor of Education (EdD)":"Doctorado en Educación (EdD)","Doctor of Business Administration (DBA)":"Doctorado en Administración de Empresas (DBA)","Doctor of Law (LLD)":"Doctorado en Derecho (LLD)","Doctor of Letters (DLitt)":"Doctorado en Letras (DLitt)","Master's degree (MA / MSc / MBA / MEd / LLM)":"Título de máster (MA / MSc / MBA / MEd / LLM)","Bachelor's degree (BA / BSc / BEd / LLB)":"Título de grado (BA / BSc / BEd / LLB)","National Diploma":"Diploma nacional","Professional qualification":"Titulación profesional","Mr.":"Sr.","Mrs.":"Sra.","Ms.":"Sra.","Mx.":"Mx."
},
fr: {
"Doctor of Education (EdD)":"Doctorat en sciences de l’éducation (EdD)","Doctor of Business Administration (DBA)":"Doctorat en administration des affaires (DBA)","Doctor of Law (LLD)":"Doctorat en droit (LLD)","Doctor of Letters (DLitt)":"Doctorat ès lettres (DLitt)","Master's degree (MA / MSc / MBA / MEd / LLM)":"Diplôme de master (MA / MSc / MBA / MEd / LLM)","Bachelor's degree (BA / BSc / BEd / LLB)":"Licence (BA / BSc / BEd / LLB)","National Diploma":"Diplôme national","Professional qualification":"Qualification professionnelle","Mr.":"M.","Mrs.":"Mme","Ms.":"Mme","Mx.":"Mx."
},
zh: {
"Doctor of Education (EdD)":"教育学博士（EdD）","Doctor of Business Administration (DBA)":"工商管理博士（DBA）","Doctor of Law (LLD)":"法学博士（LLD）","Doctor of Letters (DLitt)":"文学博士（DLitt）","Master's degree (MA / MSc / MBA / MEd / LLM)":"硕士学位（MA / MSc / MBA / MEd / LLM）","Bachelor's degree (BA / BSc / BEd / LLB)":"学士学位（BA / BSc / BEd / LLB）","National Diploma":"国家文凭","Professional qualification":"职业资格","Mr.":"先生","Mrs.":"女士","Ms.":"女士","Mx.":"Mx."
}
};
for (const language of Object.keys(academicCredentialTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], academicCredentialTranslations[language]);



const authJourneyEdgeCases: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"YOUR ACADEMIC WORK":"AIKIN ILIMINKA","MAKE YOUR WORKSPACE YOURS":"KEƁANCE WURIN AIKINKA","Faculty / school":"Sashen ilimi / makaranta","e.g. Public Policy, International Relations":"misali: Manufofin Jama'a, Hulɗar Ƙasashe"
},
ar: {
"YOUR ACADEMIC WORK":"عملك الأكاديمي","MAKE YOUR WORKSPACE YOURS":"خصص مساحة عملك","Faculty / school":"الكلية / المدرسة","e.g. Public Policy, International Relations":"مثال: السياسات العامة والعلاقات الدولية"
},
es: {
"YOUR ACADEMIC WORK":"TU TRABAJO ACADÉMICO","MAKE YOUR WORKSPACE YOURS":"PERSONALIZA TU ESPACIO DE TRABAJO","Faculty / school":"Facultad / escuela","e.g. Public Policy, International Relations":"p. ej., políticas públicas, relaciones internacionales"
},
fr: {
"YOUR ACADEMIC WORK":"VOTRE TRAVAIL ACADÉMIQUE","MAKE YOUR WORKSPACE YOURS":"PERSONNALISEZ VOTRE ESPACE DE TRAVAIL","Faculty / school":"Faculté / école","e.g. Public Policy, International Relations":"ex. : politiques publiques, relations internationales"
},
zh: {
"YOUR ACADEMIC WORK":"您的学术工作","MAKE YOUR WORKSPACE YOURS":"个性化您的工作空间","Faculty / school":"院系／学校","e.g. Public Policy, International Relations":"例如：公共政策、国际关系"
}
};
for (const language of Object.keys(authJourneyEdgeCases) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], authJourneyEdgeCases[language]);



const onboardingAccessibilityTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {"Onboarding progress":"Ci gaban fara amfani"},
ar: {"Onboarding progress":"تقدم الإعداد الأولي"},
es: {"Onboarding progress":"Progreso de configuración inicial"},
fr: {"Onboarding progress":"Progress de la configuration initiale"},
zh: {"Onboarding progress":"初始设置进度"}
};
for (const language of Object.keys(onboardingAccessibilityTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], onboardingAccessibilityTranslations[language]);

for (const language of Object.keys(authJourneyRemainder) as Array<Exclude<UiLanguage,"en">>) Object.assign(dictionaries[language], authJourneyRemainder[language]);


// Complete translations for the lecturer dashboard homepage and its first-visit guidance.
const homepageTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"Free": "Kyauta", "Free PLAN": "TSARIN KYAUTA", "Pro PLAN": "TSARIN PRO", "View your Free plan": "Duba tsarinka na Kyauta", "View your Pro plan": "Duba tsarinka na Pro",
"Your academic work,": "Ayyukanka na ilimi,", "in one place.": "a wuri guda.", "Pick up where you left off or start something new.": "Ci gaba daga inda ka tsaya ko fara sabon aiki.",
"Active courses": "Darussa masu aiki", "Courses you're teaching": "Darussan da kake koyarwa", "Saved documents": "Takardun da aka ajiye", "Your growing academic library": "Ma'ajiyar iliminka mai ƙaruwa", "Academic discipline": "Fannin ilimi", "Not set": "Ba a saita ba", "Your workspace context": "Mahallin wurin aikinka",
"YOUR TOOLS": "KAYANKA", "What would you like to work on?": "Wane aiki kake son yi?", "Build a complete teaching pack": "Gina cikakken kunshin koyarwa", "Research → lesson → notes → assessment → marking guide": "Bincike → darasi → bayanai → tantancewa → jagorar tantancewa", "Plan a lesson": "Tsara darasi", "Prepare lecture notes": "Shirya bayanan lacca", "Create assessment": "Ƙirƙiri tantancewa", "YOUR ACTIVITY": "AIKIN KA", "Recently saved": "An ajiye kwanan nan", "View full library": "Duba duk ma'ajiya", "Your library is ready": "Ma'ajiyarka a shirye take", "Documents you create will be saved here so you can return to them anytime.": "Takardun da ka ƙirƙira za a ajiye su a nan domin ka koma gare su a kowane lokaci.", "Create your first document": "Ƙirƙiri takardarka ta farko",
"YOUR ACADEMIC WORKSPACE": "WURIN AIKINKA NA ILIMI", "A more confident way to teach starts here.": "Hanyar koyarwa cikin ƙwarin gwiwa ta fara a nan.", "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.": "Barka da zuwa LECTURENEX — wuri guda don shirya koyarwa, tsara darussa da ci gaba da ayyukan iliminka.", "Create teaching materials": "Ƙirƙiri kayan koyarwa", "Build lecture notes, lesson plans and assessments.": "Shirya bayanan lacca, tsare-tsaren darasi da tantancewa.", "Organise your courses": "Tsara darussanka", "Keep each course and its teaching work together.": "Ajiye kowane darasi da ayyukan koyarwarsa tare.", "Return to your work": "Koma ga aikinka", "Find and continue your saved academic documents.": "Nemo takardun iliminka da aka ajiye kuma ci gaba da su.", "Work with confidence offline": "Yi aiki ba tare da intanet ba cikin ƙwarin gwiwa", "Keep on-device notes and synced work close.": "Ka riƙe bayanan na'ura da ayyukan da aka daidaita a kusa.", "Short introduction · Closes automatically in 10 seconds": "Taƙaitaccen gabatarwa · Zai rufe da kansa cikin daƙiƙa 10", "Continue to workspace": "Ci gaba zuwa wurin aiki",
"A QUICK TOUR": "TAKAITACCEN JAGORA", "OF 03": "NA 03", "Start from your dashboard": "Fara daga shafin farko", "Your homepage brings your courses, recent academic work and key actions together in one calm overview.": "Shafinka na farko yana haɗa darussanka, ayyukan ilimi na baya-bayan nan da muhimman ayyuka a wuri guda.", "Choose the work you need": "Zaɓi aikin da kake buƙata", "Use the action cards to prepare teaching materials, assessments and research support when you are ready.": "Yi amfani da katunan ayyuka don shirya kayan koyarwa, tantancewa da tallafin bincike idan ka shirya.", "Your workspace, your pace": "Wurin aikinka, a lokacinka", "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.": "Ma'ajiyarka, darussanka da bayanan da ba sa buƙatar intanet suna cikin tsari. Buɗe Saituna idan kana buƙatar taimako ko sake duba wannan jagora.", "Skip the remaining tips": "Tsallake sauran shawarwari", "Skip tour": "Tsallake jagora", "Homepage guidance": "Jagorar shafin farko",
"Keep LECTURENEX close at hand": "Ka riƙe LECTURENEX a kusa", "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.": "Sanya wurin aikin a wannan na'ura don amfani mai kama da manhaja. Za ka iya ci gaba da amfani da burauza duk da haka.", "Install": "Sanya", "Not now": "Ba yanzu ba"
},
ar: {
"Free": "مجاني", "Free PLAN": "الخطة المجانية", "Pro PLAN": "خطة Pro", "View your Free plan": "عرض خطتك المجانية", "View your Pro plan": "عرض خطة Pro",
"Your academic work,": "عملك الأكاديمي،", "in one place.": "في مكان واحد.", "Pick up where you left off or start something new.": "تابع من حيث توقفت أو ابدأ شيئاً جديداً.", "Active courses": "المقررات النشطة", "Courses you're teaching": "المقررات التي تدرّسها", "Saved documents": "المستندات المحفوظة", "Your growing academic library": "مكتبتك الأكاديمية المتنامية", "Academic discipline": "التخصص الأكاديمي", "Not set": "غير محدد", "Your workspace context": "سياق مساحة عملك",
"YOUR TOOLS": "أدواتك", "What would you like to work on?": "ما الذي ترغب في العمل عليه؟", "Build a complete teaching pack": "أنشئ حزمة تدريس متكاملة", "Research → lesson → notes → assessment → marking guide": "بحث → درس → ملاحظات → تقييم → دليل تصحيح", "Plan a lesson": "خطط لدرس", "Prepare lecture notes": "أعدّ ملاحظات المحاضرة", "Create assessment": "أنشئ تقييماً", "YOUR ACTIVITY": "نشاطك", "Recently saved": "المحفوظ حديثاً", "View full library": "عرض المكتبة كاملة", "Your library is ready": "مكتبتك جاهزة", "Documents you create will be saved here so you can return to them anytime.": "سيتم حفظ المستندات التي تنشئها هنا لتتمكن من العودة إليها في أي وقت.", "Create your first document": "أنشئ مستندك الأول",
"YOUR ACADEMIC WORKSPACE": "مساحة عملك الأكاديمية", "A more confident way to teach starts here.": "تبدأ هنا طريقة أكثر ثقة في التدريس.", "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.": "مرحباً بك في LECTURENEX — مساحة متكاملة لإعداد التدريس وتنظيم المقررات ومواصلة عملك الأكاديمي.", "Create teaching materials": "إنشاء مواد تعليمية", "Build lecture notes, lesson plans and assessments.": "إعداد ملاحظات المحاضرات وخطط الدروس والتقييمات.", "Organise your courses": "نظّم مقرراتك", "Keep each course and its teaching work together.": "احتفظ بكل مقرر وأعماله التعليمية في مكان واحد.", "Return to your work": "العودة إلى عملك", "Find and continue your saved academic documents.": "اعثر على مستنداتك الأكاديمية المحفوظة وتابع العمل عليها.", "Work with confidence offline": "اعمل بثقة دون اتصال", "Keep on-device notes and synced work close.": "احتفظ بملاحظات الجهاز والأعمال المتزامنة في متناولك.", "Short introduction · Closes automatically in 10 seconds": "مقدمة قصيرة · ستُغلق تلقائياً خلال 10 ثوانٍ", "Continue to workspace": "متابعة إلى مساحة العمل",
"A QUICK TOUR": "جولة سريعة", "OF 03": "من 03", "Start from your dashboard": "ابدأ من لوحة التحكم", "Your homepage brings your courses, recent academic work and key actions together in one calm overview.": "تجمع صفحتك الرئيسية مقرراتك وأعمالك الأكاديمية الأخيرة والإجراءات المهمة في عرض واضح واحد.", "Choose the work you need": "اختر العمل الذي تحتاج إليه", "Use the action cards to prepare teaching materials, assessments and research support when you are ready.": "استخدم بطاقات الإجراءات لإعداد المواد التعليمية والتقييمات ودعم البحث عندما تكون مستعداً.", "Your workspace, your pace": "مساحة عملك وفق وتيرتك", "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.": "تبقى مكتبتك المحفوظة ومقرراتك وملاحظاتك دون اتصال منظمة. افتح الإعدادات متى احتجت إلى المساعدة أو أردت مراجعة هذا الدليل.", "Skip the remaining tips": "تخطَّ النصائح المتبقية", "Skip tour": "تخطي الجولة", "Homepage guidance": "إرشادات الصفحة الرئيسية",
"Keep LECTURENEX close at hand": "اجعل LECTURENEX في متناولك", "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.": "ثبّت مساحة العمل على هذا الجهاز لتجربة مريحة تشبه التطبيق. ويمكنك الاستمرار في استخدام المتصفح أيضاً.", "Install": "تثبيت", "Not now": "ليس الآن"
},
es: {
"Free": "Gratis", "Free PLAN": "PLAN GRATUITO", "Pro PLAN": "PLAN PRO", "View your Free plan": "Ver tu plan gratuito", "View your Pro plan": "Ver tu plan Pro",
"Your academic work,": "Tu trabajo académico,", "in one place.": "en un solo lugar.", "Pick up where you left off or start something new.": "Continúa donde lo dejaste o empieza algo nuevo.", "Active courses": "Cursos activos", "Courses you're teaching": "Cursos que impartes", "Saved documents": "Documentos guardados", "Your growing academic library": "Tu biblioteca académica en crecimiento", "Academic discipline": "Disciplina académica", "Not set": "Sin configurar", "Your workspace context": "El contexto de tu espacio de trabajo",
"YOUR TOOLS": "TUS HERRAMIENTAS", "What would you like to work on?": "¿En qué te gustaría trabajar?", "Build a complete teaching pack": "Crear un paquete docente completo", "Research → lesson → notes → assessment → marking guide": "Investigación → clase → apuntes → evaluación → guía de calificación", "Plan a lesson": "Planificar una clase", "Prepare lecture notes": "Preparar apuntes de clase", "Create assessment": "Crear una evaluación", "YOUR ACTIVITY": "TU ACTIVIDAD", "Recently saved": "Guardado recientemente", "View full library": "Ver toda la biblioteca", "Your library is ready": "Tu biblioteca está lista", "Documents you create will be saved here so you can return to them anytime.": "Los documentos que crees se guardarán aquí para que puedas volver a ellos cuando quieras.", "Create your first document": "Crea tu primer documento",
"YOUR ACADEMIC WORKSPACE": "TU ESPACIO DE TRABAJO ACADÉMICO", "A more confident way to teach starts here.": "Aquí comienza una forma más segura de enseñar.", "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.": "Te damos la bienvenida a LECTURENEX: un espacio de trabajo para preparar clases, organizar cursos y avanzar con tu labor académica.", "Create teaching materials": "Crear materiales docentes", "Build lecture notes, lesson plans and assessments.": "Prepara apuntes, planes de clase y evaluaciones.", "Organise your courses": "Organiza tus cursos", "Keep each course and its teaching work together.": "Mantén cada curso y sus materiales docentes juntos.", "Return to your work": "Volver a tu trabajo", "Find and continue your saved academic documents.": "Encuentra y continúa tus documentos académicos guardados.", "Work with confidence offline": "Trabaja sin conexión con confianza", "Keep on-device notes and synced work close.": "Ten a mano tus notas del dispositivo y tu trabajo sincronizado.", "Short introduction · Closes automatically in 10 seconds": "Introducción breve · Se cierra automáticamente en 10 segundos", "Continue to workspace": "Continuar al espacio de trabajo",
"A QUICK TOUR": "RECORRIDO RÁPIDO", "OF 03": "DE 03", "Start from your dashboard": "Empieza desde tu panel", "Your homepage brings your courses, recent academic work and key actions together in one calm overview.": "Tu página de inicio reúne tus cursos, tu actividad académica reciente y las acciones principales en una vista clara.", "Choose the work you need": "Elige el trabajo que necesitas", "Use the action cards to prepare teaching materials, assessments and research support when you are ready.": "Usa las tarjetas de acción para preparar materiales docentes, evaluaciones y apoyo a la investigación cuando lo necesites.", "Your workspace, your pace": "Tu espacio, a tu ritmo", "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.": "Tu biblioteca, tus cursos y tus notas sin conexión permanecen organizados. Abre Configuración cuando necesites ayuda o quieras volver a esta guía.", "Skip the remaining tips": "Omitir los consejos restantes", "Skip tour": "Omitir recorrido", "Homepage guidance": "Guía de la página de inicio",
"Keep LECTURENEX close at hand": "Ten LECTURENEX siempre a mano", "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.": "Instala el espacio de trabajo en este dispositivo para disfrutar de una experiencia similar a una aplicación. También puedes seguir usando el navegador.", "Install": "Instalar", "Not now": "Ahora no"
},
fr: {
"Free": "Gratuit", "Free PLAN": "OFFRE GRATUITE", "Pro PLAN": "OFFRE PRO", "View your Free plan": "Voir votre offre gratuite", "View your Pro plan": "Voir votre offre Pro",
"Your academic work,": "Votre travail académique,", "in one place.": "au même endroit.", "Pick up where you left off or start something new.": "Reprenez là où vous en étiez ou commencez quelque chose de nouveau.", "Active courses": "Cours actifs", "Courses you're teaching": "Cours que vous enseignez", "Saved documents": "Documents enregistrés", "Your growing academic library": "Votre bibliothèque académique qui s'enrichit", "Academic discipline": "Discipline académique", "Not set": "Non défini", "Your workspace context": "Le contexte de votre espace de travail",
"YOUR TOOLS": "VOS OUTILS", "What would you like to work on?": "Sur quoi souhaitez-vous travailler ?", "Build a complete teaching pack": "Créer un dossier pédagogique complet", "Research → lesson → notes → assessment → marking guide": "Recherche → cours → notes → évaluation → barème", "Plan a lesson": "Préparer un cours", "Prepare lecture notes": "Préparer des notes de cours", "Create assessment": "Créer une évaluation", "YOUR ACTIVITY": "VOTRE ACTIVITÉ", "Recently saved": "Enregistré récemment", "View full library": "Voir toute la bibliothèque", "Your library is ready": "Votre bibliothèque est prête", "Documents you create will be saved here so you can return to them anytime.": "Les documents que vous créez seront enregistrés ici afin que vous puissiez les retrouver à tout moment.", "Create your first document": "Créer votre premier document",
"YOUR ACADEMIC WORKSPACE": "VOTRE ESPACE DE TRAVAIL ACADÉMIQUE", "A more confident way to teach starts here.": "Une manière d’enseigner avec plus d’assurance commence ici.", "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.": "Bienvenue sur LECTURENEX — un espace dédié à la préparation des cours, à l’organisation des enseignements et à la progression de votre travail académique.", "Create teaching materials": "Créer des supports pédagogiques", "Build lecture notes, lesson plans and assessments.": "Préparez des notes de cours, des plans de leçon et des évaluations.", "Organise your courses": "Organiser vos cours", "Keep each course and its teaching work together.": "Rassemblez chaque cours et ses ressources pédagogiques.", "Return to your work": "Reprendre votre travail", "Find and continue your saved academic documents.": "Retrouvez vos documents académiques enregistrés et poursuivez votre travail.", "Work with confidence offline": "Travailler sereinement hors ligne", "Keep on-device notes and synced work close.": "Gardez vos notes locales et vos travaux synchronisés à portée de main.", "Short introduction · Closes automatically in 10 seconds": "Brève introduction · Fermeture automatique dans 10 secondes", "Continue to workspace": "Continuer vers l’espace de travail",
"A QUICK TOUR": "VISITE GUIDÉE", "OF 03": "SUR 03", "Start from your dashboard": "Commencez depuis votre tableau de bord", "Your homepage brings your courses, recent academic work and key actions together in one calm overview.": "Votre page d’accueil rassemble vos cours, vos travaux académiques récents et les actions essentielles dans une vue claire.", "Choose the work you need": "Choisissez le travail souhaité", "Use the action cards to prepare teaching materials, assessments and research support when you are ready.": "Utilisez les cartes d’action pour préparer vos supports pédagogiques, vos évaluations et vos recherches lorsque vous le souhaitez.", "Your workspace, your pace": "Votre espace, à votre rythme", "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.": "Votre bibliothèque, vos cours et vos notes hors ligne restent organisés. Ouvrez les paramètres pour obtenir de l’aide ou consulter à nouveau ce guide.", "Skip the remaining tips": "Ignorer les conseils restants", "Skip tour": "Ignorer la visite", "Homepage guidance": "Guide de la page d’accueil",
"Keep LECTURENEX close at hand": "Gardez LECTURENEX à portée de main", "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.": "Installez l’espace de travail sur cet appareil pour profiter d’une expérience pratique semblable à une application. Vous pouvez aussi continuer à utiliser le navigateur.", "Install": "Installer", "Not now": "Pas maintenant"
},
zh: {
"Free": "免费", "Free PLAN": "免费套餐", "Pro PLAN": "Pro 套餐", "View your Free plan": "查看免费套餐", "View your Pro plan": "查看 Pro 套餐",
"Your academic work,": "您的学术工作，", "in one place.": "集中在一处。", "Pick up where you left off or start something new.": "继续之前的工作，或开始新的内容。", "Active courses": "正在进行的课程", "Courses you're teaching": "您正在教授的课程", "Saved documents": "已保存的文档", "Your growing academic library": "不断丰富的学术资料库", "Academic discipline": "学科领域", "Not set": "尚未设置", "Your workspace context": "您的工作空间概况",
"YOUR TOOLS": "您的工具", "What would you like to work on?": "您想开展什么工作？", "Build a complete teaching pack": "创建完整的教学资料包", "Research → lesson → notes → assessment → marking guide": "研究 → 课程 → 讲义 → 评估 → 评分指南", "Plan a lesson": "规划课程", "Prepare lecture notes": "准备讲义", "Create assessment": "创建评估", "YOUR ACTIVITY": "您的活动", "Recently saved": "最近保存", "View full library": "查看完整资料库", "Your library is ready": "您的资料库已准备就绪", "Documents you create will be saved here so you can return to them anytime.": "您创建的文档会保存在这里，方便您随时返回查看。", "Create your first document": "创建您的第一份文档",
"YOUR ACADEMIC WORKSPACE": "您的学术工作空间", "A more confident way to teach starts here.": "从这里开始，更有信心地开展教学。", "Welcome to LECTURENEX — one focused workspace to prepare teaching, organise courses and keep your academic work moving.": "欢迎使用 LECTURENEX——一个专注的工作空间，帮助您准备教学、管理课程并持续推进学术工作。", "Create teaching materials": "创建教学资料", "Build lecture notes, lesson plans and assessments.": "制作讲义、课程计划和评估材料。", "Organise your courses": "整理您的课程",  "Keep each course and its teaching work together.": "将每门课程及其教学工作集中管理。", "Return to your work": "返回您的工作", "Find and continue your saved academic documents.": "查找并继续处理已保存的学术文档。", "Work with confidence offline": "安心离线工作", "Keep on-device notes and synced work close.": "随时查看设备上的笔记和已同步的工作。", "Short introduction · Closes automatically in 10 seconds": "简短介绍 · 将在 10 秒后自动关闭", "Continue to workspace": "继续进入工作空间",
"A QUICK TOUR": "快速导览", "OF 03": "共 03 步", "Start from your dashboard": "从工作台开始", "Your homepage brings your courses, recent academic work and key actions together in one calm overview.": "首页将您的课程、近期学术工作和重要操作整合在清晰的总览中。", "Choose the work you need": "选择您需要的工作", "Use the action cards to prepare teaching materials, assessments and research support when you are ready.": "准备好后，使用操作卡片制作教学资料、评估内容并获取研究支持。", "Your workspace, your pace": "按照自己的节奏使用工作空间", "Your saved library, courses and offline notes stay organised. Open Settings whenever you need help or want to revisit this guide.": "已保存的资料、课程和离线笔记都会保持有序。需要帮助或重新查看本指南时，请打开设置。", "Skip the remaining tips": "跳过其余提示", "Skip tour": "跳过导览", "Homepage guidance": "首页指南",
"Keep LECTURENEX close at hand": "让 LECTURENEX 触手可及", "Install the workspace on this device for a convenient app-like experience. You can keep using the browser either way.": "将工作空间安装到此设备，获得便捷的应用式体验。您也可以继续使用浏览器。", "Install": "安装", "Not now": "暂不"
}
};
for (const language of Object.keys(homepageTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], homepageTranslations[language]);


// Core workspace pages: My Courses, Library, Offline Drafts, Settings and Notifications.
const workspacePageTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"YOUR TEACHING":"KOYARWARKA","Your courses":"Darussanku","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Kowane darasi yana da nasa wurin aiki don bincike, tsare-tsaren darasi, bayanan lacca da tantancewa.","Add a course":"Ƙara darasi","Course workspace not found":"Ba a sami wurin aikin darasin ba","Back to My Courses":"Koma Darussana","COURSE WORKSPACE":"WURIN AIKIN DARASI","Teaching resources and academic work for this course.":"Kayan koyarwa da ayyukan ilimi na wannan darasi.","Academic level not set":"Ba a saita matakin ilimi ba","Edit course details":"Gyara bayanan darasi","Course outline and learning outcomes":"Tsarin darasi da sakamakon koyo","saved course documents":"takardun darasin da aka ajiye","Research briefs":"Takaitattun bincike","Lesson plans":"Tsare-tsaren darasi","Lecture notes":"Bayanan lacca","Assessments":"Tantancewa","Other course documents":"Sauran takardun darasi","No saved items yet.":"Ba a ajiye komai ba tukuna.","Understand research":"Fahimci bincike","Plan a lesson":"Shirya darasi","Prepare lecture notes":"Shirya bayanan lacca","Create exam questions":"Ƙirƙiri tambayoyin jarabawa","Create course outline":"Ƙirƙiri tsarin darasi","Choose the saved course materials you want to reuse when creating new work.":"Zaɓi kayan darasin da aka ajiye da kake son sake amfani da su wajen ƙirƙirar sabon aiki.","Your academic work,":"Ayyukan iliminka,","Active":"Mai aiki","Archived":"An adana","saved items":"abubuwan da aka ajiye","Open course workspace":"Buɗe wurin aikin darasi","Edit":"Gyara","Archive":"Ajiye","Restore":"Mayar","SUGGESTED STARTING POINTS":"SHAWARWARI DON FARAWA","Popular academic course templates":"Shahararrun samfuran darussan ilimi","Choose a starting point, then edit the title and details before saving.":"Zaɓi samfurin farawa, sannan ka gyara take da bayanansa kafin adanawa.","Add your first course":"Ƙara darasinka na farko","Add a course to create a dedicated workspace for its academic work.":"Ƙara darasi don ƙirƙirar keɓaɓɓen wurin ayyukan iliminsa.","YOUR ACADEMIC WORK":"AYYUKAN ILIMINKA","Everything you've saved":"Duk abin da ka ajiye","Return to a teaching document or continue developing an idea.":"Koma ga takardar koyarwa ko ci gaba da haɓaka ra'ayi.","Create something":"Ƙirƙiri wani abu","Search your saved work...":"Nemo ayyukan da ka ajiye...","document":"takarda","documents":"takardu","No saved work matches that search.":"Babu aikin da aka ajiye da ya dace da wannan nema.","Your library is empty":"Ma'ajiyarka babu komai","When you create lecture notes, plans or assessments, they will be saved here.":"Idan ka ƙirƙiri bayanan lacca, tsare-tsare ko tantancewa, za a ajiye su a nan.","Create your first document":"Ƙirƙiri takardarka ta farko","Back to library":"Koma ma'ajiya","More actions":"Ƙarin ayyuka","Export and download":"Fitarwa da saukewa","Saved to My Library":"An ajiye a Ma'ajiyata","Document title":"Taken takarda","Your document":"Takardarka","You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.":"Za ka iya gyara rubutu da kanun sassa. Yi amfani da alamomin Markdown # da ## don kiyaye tsari mai kyau.","Cancel":"Soke","Saving…":"Ana adanawa…","Save changes":"Ajiye canje-canje",
"PRIVATE · THIS DEVICE ONLY":"NA KAI · WANNAN NA'URA KAWAI","Your offline space":"Wurin aikinka ba tare da intanet ba","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Wuri na sirri don fom ɗin ayyukan AI da ba a kammala ba da gajerun bayanan koyarwa da kake son ci gaba da su daga baya.","Online":"A kan layi","Offline":"Ba tare da intanet ba","Saved on this device":"An ajiye a wannan na'ura","Save a task offline":"Ajiye aiki ba tare da intanet ba","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Yana adana saitunan aiki kawai. Ci gaba daga baya ka samar da shi idan kana kan layi. Adanawa ba ya amfani da damar AI.","Keep quick notes":"Ajiye gajerun bayanai","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Rubuta ra'ayoyi da tunatarwa a sirrance. Ba sa shiga Ma'ajiyata kai tsaye.","My Library is different":"Ma'ajiyata ta bambanta","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Ana ajiye takardun da aka kammala a asusunka. Ana iya karanta abubuwan da aka daidaita a baya ba tare da intanet ba; gyaran gajimare yana buƙatar intanet.","Private local storage":"Ma'ajiyar na'ura ta sirri","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Daftarin aiki suna nan a wannan burauza kuma ba a aika su zuwa AI. LECTURENEX ba ya ɓoye wannan ma'ajiya. Kada ka saka bayanan ɗalibai na sirri ko jarabawar da ba a fitar ba. Fita daga asusu yana share daftarin na'urar.","QUICK NOTES":"GAJERUN BAYANAI","Capture an idea":"Rubuta ra'ayi","Note title":"Taken bayani","Write your idea, teaching reminder or plan…":"Rubuta ra'ayinka, tunatarwar koyarwa ko tsari…","Stays on this device":"Zai kasance a wannan na'ura","Save offline note":"Ajiye bayani ba tare da intanet ba","YOUR LOCAL WORK":"AYYUKAN NA'URARKA","Saved for later":"An ajiye don daga baya","These items are not in My Library until you create and save a cloud document.":"Waɗannan abubuwa ba za su shiga Ma'ajiyata ba sai ka ƙirƙiri takarda ka ajiye ta a gajimare.","saved":"an ajiye","Unsent academic task":"Aikin ilimi da ba a aika ba","Personal note":"Bayani na kanka","Resume task":"Ci gaba da aiki","Download note":"Sauke bayani","Delete note":"Share bayani","Nothing saved offline yet":"Ba a ajiye komai ba tukuna","Use the note box above to keep ideas on this device. You can download them later.":"Yi amfani da akwatin bayanin da ke sama don adana ra'ayoyi a wannan na'ura. Za ka iya sauke su daga baya.",
"Settings":"Saituna","Academic profile":"Bayanan ilimi","Your identity, institution and teaching context.":"Bayananka, cibiyarka da yanayin koyarwarka.","Appearance and accessibility":"Fuska da sauƙin amfani","Choose a comfortable visual style and readable text size.":"Zaɓi salo mai daɗi da girman rubutu mai sauƙin karantawa.","Account and privacy":"Asusu da sirri","Review your account, privacy information and sign-in controls.":"Duba asusunka, bayanan sirri da sarrafa shiga.","Offline and device storage":"Ma'ajiyar na'ura da amfani ba tare da intanet ba","Understand what remains available when your connection is interrupted.":"Fahimci abubuwan da za su kasance idan haɗin intanet ya katse.","Support and feedback":"Taimako da ra'ayi","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Aika ra'ayi ga ƙungiyar LECTURENEX ko samun taimako kan wurin aikinka na ilimi.","Notifications":"Sanarwa","Choose which LECTURENEX updates you receive and where they appear.":"Zaɓi irin sabuntawar LECTURENEX da kake karɓa da inda za su bayyana.","Plans and AI usage":"Tsare-tsare da amfani da AI","Credit balance, current plan and feature limits":"Ragowar damar amfani, tsari na yanzu da iyakokin fasali","Theme, ten accent colours and readable text sizes":"Jigo, launukan ƙawatawa guda goma da girman rubutu mai sauƙin karantawa","Privacy notice, terms and account access":"Sanarwar sirri, sharuɗɗa da shiga asusu","Last-synced profile, courses, library and offline notes":"Bayanan martaba, darussa, ma'ajiya da bayanan da aka daidaita na ƙarshe","Send feedback or get help with LECTURENEX":"Aika ra'ayi ko samun taimako kan LECTURENEX","In-app alerts, browser push and notification preferences":"Sanarwar cikin manhaja, ta burauza da zaɓin sanarwa","LECTURENEX website":"Shafin yanar gizon LECTURENEX","Explore the official product website and updates":"Ziyarci shafin samfurin hukuma da sabuntawa","Account active":"Asusu yana aiki","Offline access":"Shiga ba tare da intanet ba","Guidance & insights":"Jagora da fahimta","Explore practical tips, workspace guidance, AI allowance and storage insights.":"Duba shawarwari masu amfani, jagorar wurin aiki, damar AI da bayanan ma'ajiya.","Open guidance centre":"Buɗe cibiyar jagora","Colour theme":"Jigon launi","Accent colour":"Launin ƙawatawa","Text size":"Girman rubutu","Cached courses":"Darussan da aka adana","Cached library items":"Abubuwan ma'ajiya da aka adana","Last successful workspace sync":"Daidaitawar wurin aiki ta ƙarshe mai nasara","Device storage":"Ma'ajiyar na'ura","Check storage":"Duba ma'ajiya","Protect offline data":"Kare bayanan da ba su kan layi ba","Save preferences":"Ajiye zaɓuɓɓuka","Try your notifications":"Gwada sanarwarka","Send a welcome notification":"Aika sanarwar maraba","YOUR WORKSPACE UPDATES":"SABUNTATTUN WURIN AIKINKA","Important academic, account and service updates in one place.":"Muhimman sabuntawar ilimi, asusu da sabis a wuri guda.","Mark all as read":"Alama duk an karanta","Loading notifications…":"Ana loda sanarwa…","You are all caught up":"Ka karanta duk sanarwarka","When something important happens in your Lecturenex workspace, it will appear here.":"Idan wani muhimmin abu ya faru a wurin aikinka na LECTURENEX, zai bayyana a nan.","Notification settings":"Saitunan sanarwa","Manage notification preferences":"Sarrafa zaɓin sanarwa","NOTIFICATION DETAILS":"BAYANAN SANARWA","Open LECTURENEX":"Buɗe LECTURENEX","Back to notifications":"Koma sanarwa","LECTURENEX RELEASE NOTES":"BAYANAN SABUWAR SIGAR LECTURENEX","RELEASE SUCCESSFULLY PUBLISHED":"AN WALLAFA SABUWAR SIGA CIKIN NASARA","Congratulations!":"Taya murna!","The latest LECTURENEX update is now available in your academic workspace.":"Sabon sabuntawar LECTURENEX yanzu yana cikin wurin aikinka na ilimi.","What’s included in this update":"Abubuwan da ke cikin wannan sabuntawa","Open owner workspace":"Buɗe wurin aikin mai kamfani"
},
ar: {
"YOUR TEACHING":"تدريسك","Your courses":"مقرراتي","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"لكل مقرر مساحة عمل خاصة بالبحث وخطط الدروس وملاحظات المحاضرات والتقييمات.","Add a course":"إضافة مقرر","Course workspace not found":"لم يتم العثور على مساحة عمل المقرر","Back to My Courses":"العودة إلى مقرراتي","COURSE WORKSPACE":"مساحة عمل المقرر","Teaching resources and academic work for this course.":"موارد التدريس والعمل الأكاديمي لهذا المقرر.","Academic level not set":"لم يتم تحديد المستوى الأكاديمي","Edit course details":"تعديل تفاصيل المقرر","Course outline and learning outcomes":"خطة المقرر ومخرجات التعلم","saved course documents":"مستندات المقرر المحفوظة","Research briefs":"ملخصات بحثية","Lesson plans":"خطط الدروس","Lecture notes":"ملاحظات المحاضرات","Assessments":"التقييمات","Other course documents":"مستندات أخرى للمقرر","No saved items yet.":"لا توجد عناصر محفوظة حتى الآن.","Understand research":"فهم البحث","Plan a lesson":"تخطيط درس","Prepare lecture notes":"إعداد ملاحظات المحاضرة","Create exam questions":"إنشاء أسئلة اختبار","Create course outline":"إنشاء خطة مقرر","Choose the saved course materials you want to reuse when creating new work.":"اختر مواد المقرر المحفوظة التي تريد إعادة استخدامها عند إنشاء عمل جديد.","Active":"نشط","Archived":"مؤرشف","saved items":"عناصر محفوظة","Open course workspace":"فتح مساحة عمل المقرر","Edit":"تعديل","Archive":"أرشفة","Restore":"استعادة","SUGGESTED STARTING POINTS":"نقاط بداية مقترحة","Popular academic course templates":"قوالب المقررات الأكاديمية الشائعة","Choose a starting point, then edit the title and details before saving.":"اختر نقطة بداية، ثم عدّل العنوان والتفاصيل قبل الحفظ.","Add your first course":"أضف مقررك الأول","Add a course to create a dedicated workspace for its academic work.":"أضف مقررًا لإنشاء مساحة عمل مخصصة لأنشطته الأكاديمية.","YOUR ACADEMIC WORK":"عملك الأكاديمي","Everything you've saved":"كل ما حفظته","Return to a teaching document or continue developing an idea.":"ارجع إلى مستند تدريسي أو تابع تطوير فكرة.","Create something":"إنشاء عنصر","Search your saved work...":"ابحث في أعمالك المحفوظة...","document":"مستند","documents":"مستندات","No saved work matches that search.":"لا توجد أعمال محفوظة تطابق هذا البحث.","Your library is empty":"مكتبتك فارغة","When you create lecture notes, plans or assessments, they will be saved here.":"عند إنشاء ملاحظات محاضرات أو خطط أو تقييمات، سيتم حفظها هنا.","Create your first document":"أنشئ مستندك الأول","Back to library":"العودة إلى المكتبة","More actions":"المزيد من الإجراءات","Export and download":"تصدير وتنزيل","Saved to My Library":"تم الحفظ في مكتبتي","Document title":"عنوان المستند","Your document":"مستندك","You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.":"يمكنك تعديل النص والعناوين. استخدم عناوين Markdown بالرمزين # و## للحفاظ على بنية واضحة.","Cancel":"إلغاء","Saving…":"جارٍ الحفظ…","Save changes":"حفظ التغييرات",
"PRIVATE · THIS DEVICE ONLY":"خاص · على هذا الجهاز فقط","Your offline space":"مساحتك دون اتصال","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"مساحة خاصة لنماذج مهام الذكاء الاصطناعي غير المكتملة وملاحظات التدريس السريعة التي تريد متابعتها لاحقًا.","Online":"متصل","Offline":"غير متصل","Saved on this device":"محفوظ على هذا الجهاز","Save a task offline":"حفظ مهمة دون اتصال","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"يحفظ إعدادات المهمة فقط. تابع لاحقًا وأنشئ المحتوى عند الاتصال. لا يستهلك الحفظ أرصدة الذكاء الاصطناعي.","Keep quick notes":"احتفظ بملاحظات سريعة","Capture ideas and reminders privately. They do not automatically sync to My Library.":"سجّل الأفكار والتذكيرات بشكل خاص. لا تتم مزامنتها تلقائيًا مع مكتبتي.","My Library is different":"مكتبتي مختلفة","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"تُحفظ المستندات المكتملة في حسابك. يمكن قراءة عناصر المكتبة التي تمت مزامنتها سابقًا دون اتصال؛ أما تعديلات السحابة فتتطلب الإنترنت.","Private local storage":"تخزين محلي خاص","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"تبقى المسودات في هذا المتصفح ولا تُرسل إلى الذكاء الاصطناعي. لا يقوم LECTURENEX بتشفير هذا التخزين. تجنب سجلات الطلاب السرية أو الاختبارات غير المنشورة. يؤدي تسجيل الخروج إلى مسح المسودات المحلية.","QUICK NOTES":"ملاحظات سريعة","Capture an idea":"دوّن فكرة","Note title":"عنوان الملاحظة","Write your idea, teaching reminder or plan…":"اكتب فكرتك أو تذكير التدريس أو خطتك…","Stays on this device":"يبقى على هذا الجهاز","Save offline note":"حفظ ملاحظة دون اتصال","YOUR LOCAL WORK":"عملك المحلي","Saved for later":"محفوظ لوقت لاحق","These items are not in My Library until you create and save a cloud document.":"لن تظهر هذه العناصر في مكتبتي حتى تنشئ مستندًا سحابيًا وتحفظه.","saved":"محفوظ","Unsent academic task":"مهمة أكاديمية غير مرسلة","Personal note":"ملاحظة شخصية","Resume task":"متابعة المهمة","Download note":"تنزيل الملاحظة","Delete note":"حذف الملاحظة","Nothing saved offline yet":"لا توجد عناصر محفوظة دون اتصال حتى الآن","Use the note box above to keep ideas on this device. You can download them later.":"استخدم مربع الملاحظات أعلاه للاحتفاظ بالأفكار على هذا الجهاز. يمكنك تنزيلها لاحقًا.",
"Settings":"الإعدادات","Academic profile":"الملف الأكاديمي","Your identity, institution and teaching context.":"هويتك ومؤسستك وسياق التدريس.","Appearance and accessibility":"المظهر وإمكانية الوصول","Choose a comfortable visual style and readable text size.":"اختر نمطًا بصريًا مريحًا وحجم نص سهل القراءة.","Account and privacy":"الحساب والخصوصية","Review your account, privacy information and sign-in controls.":"راجع حسابك ومعلومات الخصوصية وعناصر التحكم في تسجيل الدخول.","Offline and device storage":"التخزين دون اتصال وعلى الجهاز","Understand what remains available when your connection is interrupted.":"تعرّف على ما يظل متاحًا عند انقطاع الاتصال.","Support and feedback":"الدعم والملاحظات","Share feedback with the LECTURENEX team or get help using your academic workspace.":"شارك ملاحظاتك مع فريق LECTURENEX أو احصل على مساعدة لاستخدام مساحة عملك الأكاديمية.","Notifications":"الإشعارات","Choose which LECTURENEX updates you receive and where they appear.":"اختر تحديثات LECTURENEX التي تتلقاها ومكان ظهورها.","Plans and AI usage":"الخطط واستخدام الذكاء الاصطناعي","Credit balance, current plan and feature limits":"رصيد الاستخدام والخطة الحالية وحدود الميزات","Theme, ten accent colours and readable text sizes":"السمة وعشرة ألوان مميزة وأحجام نص سهلة القراءة","Privacy notice, terms and account access":"إشعار الخصوصية والشروط والوصول إلى الحساب","Last-synced profile, courses, library and offline notes":"الملف والمقررات والمكتبة والملاحظات التي تمت مزامنتها مؤخرًا","Send feedback or get help with LECTURENEX":"أرسل ملاحظات أو احصل على مساعدة بشأن LECTURENEX","In-app alerts, browser push and notification preferences":"تنبيهات التطبيق وإشعارات المتصفح وتفضيلات الإشعارات","LECTURENEX website":"موقع LECTURENEX","Explore the official product website and updates":"استكشف الموقع الرسمي للمنتج وتحديثاته","Account active":"الحساب نشط","Offline access":"الوصول دون اتصال","Guidance & insights":"الإرشاد والرؤى","Explore practical tips, workspace guidance, AI allowance and storage insights.":"استكشف نصائح عملية وإرشادات مساحة العمل وحصة الذكاء الاصطناعي ومعلومات التخزين.","Open guidance centre":"فتح مركز الإرشاد","Colour theme":"سمة الألوان","Accent colour":"اللون المميز","Text size":"حجم النص","Cached courses":"المقررات المخزنة مؤقتًا","Cached library items":"عناصر المكتبة المخزنة مؤقتًا","Last successful workspace sync":"آخر مزامنة ناجحة لمساحة العمل","Device storage":"تخزين الجهاز","Check storage":"فحص التخزين","Protect offline data":"حماية البيانات دون اتصال","Save preferences":"حفظ التفضيلات","Try your notifications":"جرّب إشعاراتك","Send a welcome notification":"إرسال إشعار ترحيبي","YOUR WORKSPACE UPDATES":"تحديثات مساحة عملك","Important academic, account and service updates in one place.":"تحديثات مهمة للأعمال الأكاديمية والحساب والخدمة في مكان واحد.","Mark all as read":"تحديد الكل كمقروء","Loading notifications…":"جارٍ تحميل الإشعارات…","You are all caught up":"لقد اطلعت على جميع الإشعارات","When something important happens in your Lecturenex workspace, it will appear here.":"عند حدوث أمر مهم في مساحة عمل LECTURENEX الخاصة بك، سيظهر هنا.","Notification settings":"إعدادات الإشعارات","Manage notification preferences":"إدارة تفضيلات الإشعارات","NOTIFICATION DETAILS":"تفاصيل الإشعار","Open LECTURENEX":"فتح LECTURENEX","Back to notifications":"العودة إلى الإشعارات","LECTURENEX RELEASE NOTES":"ملاحظات إصدار LECTURENEX","RELEASE SUCCESSFULLY PUBLISHED":"تم نشر الإصدار بنجاح","Congratulations!":"تهانينا!","The latest LECTURENEX update is now available in your academic workspace.":"أصبح أحدث تحديث لـ LECTURENEX متاحًا الآن في مساحة عملك الأكاديمية.","What’s included in this update":"ما الذي يتضمنه هذا التحديث","Open owner workspace":"فتح مساحة عمل المالك"
},
es: {
"YOUR TEACHING":"TU DOCENCIA","Your courses":"Tus cursos","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Cada curso tiene su propio espacio de trabajo para investigación, planes de clase, apuntes y evaluaciones.","Add a course":"Añadir un curso","Course workspace not found":"No se encontró el espacio de trabajo del curso","Back to My Courses":"Volver a Mis cursos","COURSE WORKSPACE":"ESPACIO DEL CURSO","Teaching resources and academic work for this course.":"Recursos docentes y trabajo académico de este curso.","Academic level not set":"Nivel académico no establecido","Edit course details":"Editar detalles del curso","Course outline and learning outcomes":"Programa del curso y resultados de aprendizaje","saved course documents":"documentos guardados del curso","Research briefs":"Resúmenes de investigación","Lesson plans":"Planes de clase","Lecture notes":"Apuntes de clase","Assessments":"Evaluaciones","Other course documents":"Otros documentos del curso","No saved items yet.":"Todavía no hay elementos guardados.","Understand research":"Analizar investigación","Plan a lesson":"Planificar una clase","Prepare lecture notes":"Preparar apuntes de clase","Create exam questions":"Crear preguntas de examen","Create course outline":"Crear programa del curso","Choose the saved course materials you want to reuse when creating new work.":"Elige los materiales guardados del curso que quieras reutilizar al crear nuevo trabajo.","Active":"Activo","Archived":"Archivado","saved items":"elementos guardados","Open course workspace":"Abrir espacio del curso","Edit":"Editar","Archive":"Archivar","Restore":"Restaurar","SUGGESTED STARTING POINTS":"PUNTOS DE PARTIDA SUGERIDOS","Popular academic course templates":"Plantillas populares de cursos académicos","Choose a starting point, then edit the title and details before saving.":"Elige un punto de partida y edita el título y los detalles antes de guardar.","Add your first course":"Añade tu primer curso","Add a course to create a dedicated workspace for its academic work.":"Añade un curso para crear un espacio dedicado a su trabajo académico.","YOUR ACADEMIC WORK":"TU TRABAJO ACADÉMICO","Everything you've saved":"Todo lo que has guardado","Return to a teaching document or continue developing an idea.":"Vuelve a un documento docente o sigue desarrollando una idea.","Create something":"Crear algo","Search your saved work...":"Buscar en tus trabajos guardados...","document":"documento","documents":"documentos","No saved work matches that search.":"Ningún trabajo guardado coincide con esa búsqueda.","Your library is empty":"Tu biblioteca está vacía","When you create lecture notes, plans or assessments, they will be saved here.":"Cuando crees apuntes, planes o evaluaciones, se guardarán aquí.","Create your first document":"Crea tu primer documento","Back to library":"Volver a la biblioteca","More actions":"Más acciones","Export and download":"Exportar y descargar","Saved to My Library":"Guardado en Mi biblioteca","Document title":"Título del documento","Your document":"Tu documento","You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.":"Puedes editar el texto y los encabezados. Usa títulos Markdown con # y ## para mantener una estructura clara.","Cancel":"Cancelar","Saving…":"Guardando…","Save changes":"Guardar cambios",
"PRIVATE · THIS DEVICE ONLY":"PRIVADO · SOLO ESTE DISPOSITIVO","Your offline space":"Tu espacio sin conexión","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Un espacio privado para formularios de tareas de IA sin terminar y notas docentes rápidas que quieras continuar después.","Online":"En línea","Offline":"Sin conexión","Saved on this device":"Guardado en este dispositivo","Save a task offline":"Guardar una tarea sin conexión","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Solo guarda la configuración de la tarea. Continúa después y genera cuando estés conectado. Guardar no consume créditos de IA.","Keep quick notes":"Guardar notas rápidas","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Anota ideas y recordatorios de forma privada. No se sincronizan automáticamente con Mi biblioteca.","My Library is different":"Mi biblioteca es diferente","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Los documentos terminados se guardan en tu cuenta. Los elementos sincronizados de la biblioteca se pueden leer sin conexión; las ediciones en la nube requieren internet.","Private local storage":"Almacenamiento local privado","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Los borradores permanecen en este navegador y no se envían a la IA. LECTURENEX no cifra este almacenamiento. Evita registros confidenciales de estudiantes o exámenes no publicados. Al cerrar sesión se borran los borradores locales.","QUICK NOTES":"NOTAS RÁPIDAS","Capture an idea":"Anota una idea","Note title":"Título de la nota","Write your idea, teaching reminder or plan…":"Escribe tu idea, recordatorio docente o plan…","Stays on this device":"Permanece en este dispositivo","Save offline note":"Guardar nota sin conexión","YOUR LOCAL WORK":"TU TRABAJO LOCAL","Saved for later":"Guardado para después","These items are not in My Library until you create and save a cloud document.":"Estos elementos no estarán en Mi biblioteca hasta que crees y guardes un documento en la nube.","saved":"guardado","Unsent academic task":"Tarea académica sin enviar","Personal note":"Nota personal","Resume task":"Continuar tarea","Download note":"Descargar nota","Delete note":"Eliminar nota","Nothing saved offline yet":"Todavía no hay nada guardado sin conexión","Use the note box above to keep ideas on this device. You can download them later.":"Usa el cuadro de notas para guardar ideas en este dispositivo. Puedes descargarlas después.",
"Settings":"Configuración","Academic profile":"Perfil académico","Your identity, institution and teaching context.":"Tu identidad, institución y contexto docente.","Appearance and accessibility":"Apariencia y accesibilidad","Choose a comfortable visual style and readable text size.":"Elige un estilo visual cómodo y un tamaño de texto legible.","Account and privacy":"Cuenta y privacidad","Review your account, privacy information and sign-in controls.":"Revisa tu cuenta, la información de privacidad y los controles de acceso.","Offline and device storage":"Almacenamiento sin conexión y del dispositivo","Understand what remains available when your connection is interrupted.":"Descubre qué sigue disponible cuando se interrumpe la conexión.","Support and feedback":"Soporte y comentarios","Comparte tus comentarios con el equipo de LECTURENEX u obtén ayuda para usar tu espacio académico.":"Comparte tus comentarios con el equipo de LECTURENEX u obtén ayuda para usar tu espacio académico.","Notifications":"Notificaciones","Choose which LECTURENEX updates you receive and where they appear.":"Elige qué actualizaciones de LECTURENEX recibes y dónde aparecen.","Plans and AI usage":"Planes y uso de IA","Credit balance, current plan and feature limits":"Saldo de créditos, plan actual y límites de funciones","Theme, ten accent colours and readable text sizes":"Tema, diez colores de acento y tamaños de texto legibles","Privacy notice, terms and account access":"Aviso de privacidad, condiciones y acceso a la cuenta","Last-synced profile, courses, library and offline notes":"Perfil, cursos, biblioteca y notas sin conexión de la última sincronización","Send feedback or get help with LECTURENEX":"Enviar comentarios u obtener ayuda con LECTURENEX","In-app alerts, browser push and notification preferences":"Alertas en la aplicación, notificaciones del navegador y preferencias","LECTURENEX website":"Sitio web de LECTURENEX","Explore the official product website and updates":"Explora el sitio web oficial del producto y sus novedades","Account active":"Cuenta activa","Offline access":"Acceso sin conexión","Guidance & insights":"Guía e información","Explore practical tips, workspace guidance, AI allowance and storage insights.":"Consulta consejos prácticos, orientación del espacio de trabajo, cuota de IA e información de almacenamiento.","Open guidance centre":"Abrir centro de orientación","Colour theme":"Tema de color","Accent colour":"Color de acento","Text size":"Tamaño del texto","Cached courses":"Cursos en caché","Cached library items":"Elementos de biblioteca en caché","Last successful workspace sync":"Última sincronización correcta del espacio de trabajo","Device storage":"Almacenamiento del dispositivo","Check storage":"Comprobar almacenamiento","Protect offline data":"Proteger datos sin conexión","Save preferences":"Guardar preferencias","Try your notifications":"Probar notificaciones","Send a welcome notification":"Enviar una notificación de bienvenida","YOUR WORKSPACE UPDATES":"ACTUALIZACIONES DE TU ESPACIO","Important academic, account and service updates in one place.":"Actualizaciones importantes de actividad académica, cuenta y servicio en un solo lugar.","Mark all as read":"Marcar todo como leído","Loading notifications…":"Cargando notificaciones…","You are all caught up":"Ya estás al día","When something important happens in your Lecturenex workspace, it will appear here.":"Cuando ocurra algo importante en tu espacio de LECTURENEX, aparecerá aquí.","Notification settings":"Configuración de notificaciones","Manage notification preferences":"Administrar preferencias de notificación","NOTIFICATION DETAILS":"DETALLES DE LA NOTIFICACIÓN","Open LECTURENEX":"Abrir LECTURENEX","Back to notifications":"Volver a notificaciones","LECTURENEX RELEASE NOTES":"NOTAS DE LA VERSIÓN DE LECTURENEX","RELEASE SUCCESSFULLY PUBLISHED":"VERSIÓN PUBLICADA CORRECTAMENTE","Congratulations!":"¡Enhorabuena!","The latest LECTURENEX update is now available in your academic workspace.":"La última actualización de LECTURENEX ya está disponible en tu espacio académico.","What’s included in this update":"Qué incluye esta actualización","Open owner workspace":"Abrir espacio del propietario"
},
fr: {
"YOUR TEACHING":"VOTRE ENSEIGNEMENT","Your courses":"Vos cours","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"Chaque cours dispose de son propre espace pour la recherche, les plans de cours, les notes de cours et les évaluations.","Add a course":"Ajouter un cours","Course workspace not found":"Espace du cours introuvable","Back to My Courses":"Retour à Mes cours","COURSE WORKSPACE":"ESPACE DU COURS","Teaching resources and academic work for this course.":"Ressources pédagogiques et travaux universitaires de ce cours.","Academic level not set":"Niveau académique non défini","Edit course details":"Modifier les détails du cours","Course outline and learning outcomes":"Plan du cours et acquis d’apprentissage","saved course documents":"documents du cours enregistrés","Research briefs":"Synthèses de recherche","Lesson plans":"Plans de cours","Lecture notes":"Notes de cours","Assessments":"Évaluations","Other course documents":"Autres documents du cours","No saved items yet.":"Aucun élément enregistré pour le moment.","Understand research":"Comprendre la recherche","Plan a lesson":"Planifier un cours","Prepare lecture notes":"Préparer des notes de cours","Create exam questions":"Créer des questions d’examen","Create course outline":"Créer un plan de cours","Choose the saved course materials you want to reuse when creating new work.":"Choisissez les ressources du cours enregistrées que vous souhaitez réutiliser pour créer un nouveau travail.","Active":"Actif","Archived":"Archivé","saved items":"éléments enregistrés","Open course workspace":"Ouvrir l’espace du cours","Edit":"Modifier","Archive":"Archiver","Restore":"Restaurer","SUGGESTED STARTING POINTS":"POINTS DE DÉPART SUGGÉRÉS","Popular academic course templates":"Modèles de cours universitaires populaires","Choose a starting point, then edit the title and details before saving.":"Choisissez un point de départ, puis modifiez le titre et les détails avant d’enregistrer.","Add your first course":"Ajoutez votre premier cours","Add a course to create a dedicated workspace for its academic work.":"Ajoutez un cours pour créer un espace dédié à ses activités universitaires.","YOUR ACADEMIC WORK":"VOTRE TRAVAIL UNIVERSITAIRE","Everything you've saved":"Tout ce que vous avez enregistré","Return to a teaching document or continue developing an idea.":"Reprenez un document pédagogique ou continuez à développer une idée.","Create something":"Créer un élément","Search your saved work...":"Rechercher dans vos travaux enregistrés...","document":"document","documents":"documents","No saved work matches that search.":"Aucun travail enregistré ne correspond à cette recherche.","Your library is empty":"Votre bibliothèque est vide","When you create lecture notes, plans or assessments, they will be saved here.":"Vos notes de cours, plans et évaluations seront enregistrés ici lorsque vous les créerez.","Create your first document":"Créer votre premier document","Back to library":"Retour à la bibliothèque","More actions":"Plus d’actions","Export and download":"Exporter et télécharger","Saved to My Library":"Enregistré dans Ma bibliothèque","Document title":"Titre du document","Your document":"Votre document","You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.":"Vous pouvez modifier le texte et les titres. Utilisez les titres Markdown # et ## pour conserver une structure claire.","Cancel":"Annuler","Saving…":"Enregistrement…","Save changes":"Enregistrer les modifications",
"PRIVATE · THIS DEVICE ONLY":"PRIVÉ · SUR CET APPAREIL UNIQUEMENT","Your offline space":"Votre espace hors ligne","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"Un espace privé pour les formulaires de tâches IA inachevés et les notes pédagogiques rapides à reprendre plus tard.","Online":"En ligne","Offline":"Hors ligne","Saved on this device":"Enregistré sur cet appareil","Save a task offline":"Enregistrer une tâche hors ligne","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"Enregistre uniquement les paramètres de la tâche. Reprenez-la et générez le contenu une fois connecté. L’enregistrement ne consomme aucun crédit IA.","Keep quick notes":"Conserver des notes rapides","Capture ideas and reminders privately. They do not automatically sync to My Library.":"Notez vos idées et rappels en privé. Ils ne sont pas synchronisés automatiquement avec Ma bibliothèque.","My Library is different":"Ma bibliothèque est différente","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"Les documents terminés sont enregistrés dans votre compte. Les éléments déjà synchronisés peuvent être lus hors ligne ; les modifications dans le cloud nécessitent Internet.","Private local storage":"Stockage local privé","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"Les brouillons restent dans ce navigateur et ne sont pas envoyés à l’IA. Ce stockage n’est pas chiffré par LECTURENEX. Évitez les dossiers confidentiels d’étudiants et les examens non publiés. La déconnexion efface les brouillons locaux.","QUICK NOTES":"NOTES RAPIDES","Capture an idea":"Noter une idée","Note title":"Titre de la note","Write your idea, teaching reminder or plan…":"Écrivez votre idée, rappel pédagogique ou plan…","Stays on this device":"Reste sur cet appareil","Save offline note":"Enregistrer une note hors ligne","YOUR LOCAL WORK":"VOTRE TRAVAIL LOCAL","Saved for later":"Enregistré pour plus tard","These items are not in My Library until you create and save a cloud document.":"Ces éléments n’apparaissent pas dans Ma bibliothèque tant que vous ne créez et n’enregistrez pas un document dans le cloud.","saved":"enregistré","Unsent academic task":"Tâche universitaire non envoyée","Personal note":"Note personnelle","Resume task":"Reprendre la tâche","Download note":"Télécharger la note","Delete note":"Supprimer la note","Nothing saved offline yet":"Aucun élément enregistré hors ligne pour le moment","Use the note box above to keep ideas on this device. You can download them later.":"Utilisez la zone de notes ci-dessus pour conserver vos idées sur cet appareil. Vous pourrez les télécharger plus tard.",
"Settings":"Paramètres","Academic profile":"Profil universitaire","Your identity, institution and teaching context.":"Votre identité, votre établissement et votre contexte pédagogique.","Appearance and accessibility":"Apparence et accessibilité","Choose a comfortable visual style and readable text size.":"Choisissez un style visuel confortable et une taille de texte lisible.","Account and privacy":"Compte et confidentialité","Review your account, privacy information and sign-in controls.":"Consultez votre compte, les informations de confidentialité et les paramètres de connexion.","Offline and device storage":"Stockage hors ligne et sur l’appareil","Understand what remains available when your connection is interrupted.":"Découvrez ce qui reste disponible lorsque votre connexion est interrompue.","Support and feedback":"Assistance et commentaires","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Partagez vos commentaires avec l’équipe LECTURENEX ou obtenez de l’aide pour utiliser votre espace universitaire.","Notifications":"Notifications","Choose which LECTURENEX updates you receive and where they appear.":"Choisissez les mises à jour LECTURENEX que vous recevez et leur emplacement.","Plans and AI usage":"Offres et utilisation de l’IA","Credit balance, current plan and feature limits":"Solde de crédits, offre actuelle et limites des fonctionnalités","Theme, ten accent colours and readable text sizes":"Thème, dix couleurs d’accentuation et tailles de texte lisibles","Privacy notice, terms and account access":"Avis de confidentialité, conditions et accès au compte","Last-synced profile, courses, library and offline notes":"Profil, cours, bibliothèque et notes hors ligne de la dernière synchronisation","Send feedback or get help with LECTURENEX":"Envoyer un commentaire ou obtenir de l’aide avec LECTURENEX","In-app alerts, browser push and notification preferences":"Alertes intégrées, notifications du navigateur et préférences","LECTURENEX website":"Site web LECTURENEX","Explore the official product website and updates":"Découvrez le site officiel du produit et ses nouveautés","Account active":"Compte actif","Offline access":"Accès hors ligne","Guidance & insights":"Guides et informations","Explore practical tips, workspace guidance, AI allowance and storage insights.":"Découvrez des conseils pratiques, des guides d’espace de travail, votre quota IA et les informations de stockage.","Open guidance centre":"Ouvrir le centre de guides","Colour theme":"Thème de couleur","Accent colour":"Couleur d’accentuation","Text size":"Taille du texte","Cached courses":"Cours mis en cache","Cached library items":"Éléments de bibliothèque mis en cache","Last successful workspace sync":"Dernière synchronisation réussie de l’espace de travail","Device storage":"Stockage de l’appareil","Check storage":"Vérifier le stockage","Protect offline data":"Protéger les données hors ligne","Save preferences":"Enregistrer les préférences","Try your notifications":"Tester vos notifications","Send a welcome notification":"Envoyer une notification de bienvenue","YOUR WORKSPACE UPDATES":"MISES À JOUR DE VOTRE ESPACE","Important academic, account and service updates in one place.":"Les mises à jour importantes concernant vos travaux, votre compte et le service au même endroit.","Mark all as read":"Tout marquer comme lu","Loading notifications…":"Chargement des notifications…","You are all caught up":"Vous êtes à jour","When something important happens in your Lecturenex workspace, it will appear here.":"Lorsqu’un événement important survient dans votre espace LECTURENEX, il apparaîtra ici.","Notification settings":"Paramètres des notifications","Manage notification preferences":"Gérer les préférences de notification","NOTIFICATION DETAILS":"DÉTAILS DE LA NOTIFICATION","Open LECTURENEX":"Ouvrir LECTURENEX","Back to notifications":"Retour aux notifications","LECTURENEX RELEASE NOTES":"NOTES DE VERSION LECTURENEX","RELEASE SUCCESSFULLY PUBLISHED":"VERSION PUBLIÉE AVEC SUCCÈS","Congratulations!":"Félicitations !","The latest LECTURENEX update is now available in your academic workspace.":"La dernière mise à jour de LECTURENEX est maintenant disponible dans votre espace universitaire.","What’s included in this update":"Contenu de cette mise à jour","Open owner workspace":"Ouvrir l’espace du propriétaire"
},
zh: {
"YOUR TEACHING":"您的教学","Your courses":"我的课程","Each course has its own workspace for research, lesson plans, lecture notes and assessments.":"每门课程都有独立的工作区，用于研究、教案、讲义和评估。","Add a course":"添加课程","Course workspace not found":"未找到课程工作区","Back to My Courses":"返回我的课程","COURSE WORKSPACE":"课程工作区","Teaching resources and academic work for this course.":"本课程的教学资源和学术工作。","Academic level not set":"尚未设置学术级别","Edit course details":"编辑课程详情","Course outline and learning outcomes":"课程大纲和学习成果","saved course documents":"份已保存的课程文档","Research briefs":"研究摘要","Lesson plans":"教案","Lecture notes":"讲义","Assessments":"评估","Other course documents":"其他课程文档","No saved items yet.":"尚无已保存项目。","Understand research":"理解研究","Plan a lesson":"规划课程","Prepare lecture notes":"准备讲义","Create exam questions":"创建考试题目","Create course outline":"创建课程大纲","Choose the saved course materials you want to reuse when creating new work.":"选择创建新内容时要重复使用的已保存课程材料。","Active":"进行中","Archived":"已归档","saved items":"个已保存项目","Open course workspace":"打开课程工作区","Edit":"编辑","Archive":"归档","Restore":"恢复","SUGGESTED STARTING POINTS":"推荐起点","Popular academic course templates":"常用学术课程模板","Choose a starting point, then edit the title and details before saving.":"选择一个起点，然后编辑标题和详情再保存。","Add your first course":"添加您的第一门课程","Add a course to create a dedicated workspace for its academic work.":"添加课程，为其学术工作创建专属工作区。","YOUR ACADEMIC WORK":"您的学术工作","Everything you've saved":"您保存的所有内容","Return to a teaching document or continue developing an idea.":"返回教学文档或继续完善想法。","Create something":"创建内容","Search your saved work...":"搜索已保存的工作...","document":"份文档","documents":"份文档","No saved work matches that search.":"没有与此搜索匹配的已保存内容。","Your library is empty":"您的资料库为空","When you create lecture notes, plans or assessments, they will be saved here.":"创建讲义、教案或评估后，它们将保存在这里。","Create your first document":"创建您的第一份文档","Back to library":"返回资料库","More actions":"更多操作","Export and download":"导出并下载","Saved to My Library":"已保存到我的资料库","Document title":"文档标题","Your document":"您的文档","You can edit the text and headings. Use Markdown headings with # and ## if you want to keep a clear structure.":"您可以编辑文本和标题。使用 Markdown 的 # 和 ## 标题保持清晰结构。","Cancel":"取消","Saving…":"正在保存…","Save changes":"保存更改",
"PRIVATE · THIS DEVICE ONLY":"私人 · 仅限此设备","Your offline space":"离线空间","A private place for unfinished AI task forms and quick teaching notes you want to continue later.":"用于保存未完成的 AI 任务表单和稍后继续处理的教学笔记的私人空间。","Online":"在线","Offline":"离线","Saved on this device":"已保存在此设备","Save a task offline":"离线保存任务","Stores task settings only. Resume later and generate when online. Saving does not use AI credits.":"仅保存任务设置。稍后联网后继续并生成内容。保存不会消耗 AI 积分。","Keep quick notes":"保存快速笔记","Capture ideas and reminders privately. They do not automatically sync to My Library.":"私密记录想法和提醒。它们不会自动同步到我的资料库。","My Library is different":"我的资料库有所不同","Completed documents are saved to your account. Previously synced Library items can be read offline; cloud edits need internet.":"已完成的文档会保存到您的账户。此前同步的资料库项目可离线阅读；云端编辑需要网络。","Private local storage":"私人本地存储","Drafts stay in this browser and are not sent to AI. This storage is not encrypted by LECTURENEX. Avoid confidential student records or unpublished examinations. Signing out clears local drafts.":"草稿保留在此浏览器中，不会发送给 AI。LECTURENEX 不会加密此存储。请勿保存机密学生记录或未发布的考试内容。退出登录会清除本地草稿。","QUICK NOTES":"快速笔记","Capture an idea":"记录想法","Note title":"笔记标题","Write your idea, teaching reminder or plan…":"写下您的想法、教学提醒或计划…","Stays on this device":"保留在此设备","Save offline note":"离线保存笔记","YOUR LOCAL WORK":"您的本地工作","Saved for later":"已保存，稍后使用","These items are not in My Library until you create and save a cloud document.":"这些项目不会出现在我的资料库中，直到您创建并保存云文档。","saved":"已保存","Unsent academic task":"未发送的学术任务","Personal note":"个人笔记","Resume task":"继续任务","Download note":"下载笔记","Delete note":"删除笔记","Nothing saved offline yet":"尚无离线保存内容","Use the note box above to keep ideas on this device. You can download them later.":"使用上方笔记框将想法保存在此设备上，稍后可以下载。",
"Settings":"设置","Academic profile":"学术档案","Your identity, institution and teaching context.":"您的身份、机构和教学背景。","Appearance and accessibility":"外观与无障碍","Choose a comfortable visual style and readable text size.":"选择舒适的视觉样式和易读的文字大小。","Account and privacy":"账户与隐私","Review your account, privacy information and sign-in controls.":"查看您的账户、隐私信息和登录控制。","Offline and device storage":"离线与设备存储","Understand what remains available when your connection is interrupted.":"了解网络中断时仍可使用的内容。","Support and feedback":"支持与反馈","Share feedback with the LECTURENEX team or get help using your academic workspace.":"向 LECTURENEX 团队提供反馈，或获取学术工作区使用帮助。","Notifications":"通知","Choose which LECTURENEX updates you receive and where they appear.":"选择接收哪些 LECTURENEX 更新以及它们的显示位置。","Plans and AI usage":"套餐与 AI 使用情况","Credit balance, current plan and feature limits":"积分余额、当前套餐和功能限制","Theme, ten accent colours and readable text sizes":"主题、十种强调色和易读文字大小","Privacy notice, terms and account access":"隐私声明、条款和账户访问","Last-synced profile, courses, library and offline notes":"最近同步的档案、课程、资料库和离线笔记","Send feedback or get help with LECTURENEX":"提交反馈或获取 LECTURENEX 帮助","In-app alerts, browser push and notification preferences":"应用内提醒、浏览器推送和通知偏好设置","LECTURENEX website":"LECTURENEX 网站","Explore the official product website and updates":"查看产品官方网站和更新","Account active":"账户已启用","Offline access":"离线访问","Guidance & insights":"指南与洞察","Explore practical tips, workspace guidance, AI allowance and storage insights.":"查看实用技巧、工作区指南、AI 配额和存储信息。","Open guidance centre":"打开指南中心","Colour theme":"颜色主题","Accent colour":"强调色","Text size":"文字大小","Cached courses":"已缓存课程","Cached library items":"已缓存资料库项目","Last successful workspace sync":"上次成功同步工作区","Device storage":"设备存储","Check storage":"检查存储","Protect offline data":"保护离线数据","Save preferences":"保存偏好设置","Try your notifications":"测试通知","Send a welcome notification":"发送欢迎通知","YOUR WORKSPACE UPDATES":"您的工作区更新","Important academic, account and service updates in one place.":"在一个位置查看重要的学术、账户和服务更新。","Mark all as read":"全部标记为已读","Loading notifications…":"正在加载通知…","You are all caught up":"您已查看所有通知","When something important happens in your Lecturenex workspace, it will appear here.":"LECTURENEX 工作区发生重要事项时，将显示在这里。","Notification settings":"通知设置","Manage notification preferences":"管理通知偏好设置","NOTIFICATION DETAILS":"通知详情","Open LECTURENEX":"打开 LECTURENEX","Back to notifications":"返回通知","LECTURENEX RELEASE NOTES":"LECTURENEX 版本说明","RELEASE SUCCESSFULLY PUBLISHED":"版本已成功发布","Congratulations!":"恭喜！","The latest LECTURENEX update is now available in your academic workspace.":"最新的 LECTURENEX 更新现已在您的学术工作区中提供。","What’s included in this update":"本次更新内容","Open owner workspace":"打开所有者工作区"
}
};
for (const language of Object.keys(workspacePageTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], workspacePageTranslations[language]);
}


const workspaceSettingsRemainder: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"billing":"Biyan kuɗi","academic":"Ilimi","security":"Tsaro","product":"Samfur","system":"Tsari",
"Billing and subscription":"Biyan kuɗi da rajista","Account and security":"Asusu da tsaro","Academic engagement reminders":"Tunatarwar ci gaban ilimi","Academic work":"Aikin ilimi","Product announcements":"Sanarwar samfur","Weekly digest":"Takaitaccen bayani na mako","In-app notifications":"Sanarwar cikin manhaja","Receive browser notifications on this device after you grant permission.":"Karɓi sanarwar burauza a wannan na'ura bayan ka ba da izini.","Important sign-in, account and security updates.":"Muhimman sabuntawar shiga, asusu da tsaro.","Important updates about generated or processed academic work.":"Muhimman sabuntawa game da aikin ilimi da aka ƙirƙira ko sarrafa.","Occasional helpful reminders to continue your academic work.":"Tunatarwa lokaci-lokaci don ci gaba da ayyukan iliminka.","Occasional important product changes. On by default. You can switch it off anytime.":"Muhimman sauye-sauyen samfur lokaci-lokaci. A kunne yake tun farko. Za ka iya kashe shi a kowane lokaci.","A useful weekly summary. On by default. You can switch it off anytime.":"Takaitaccen bayani mai amfani na mako. A kunne yake tun farko. Za ka iya kashe shi a kowane lokaci.","Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.":"Burauzarka za ta nemi izini sau ɗaya a wannan na'ura. Malamai ba sa buƙatar raba alamun sirri ko tuntuɓar ƙungiyar Lecturenex don rajistar na'urori. Za su iya kashe sanarwar turawa a nan ko saitunan burauzarsu.","This browser has granted notification permission.":"An ba wannan burauza izinin sanarwa.","Notifications are blocked in this browser. Change the site permission in your browser settings.":"An toshe sanarwa a wannan burauza. Canza izinin shafin a saitunan burauzarka.","Notifications have not been enabled in this browser yet.":"Ba a kunna sanarwa a wannan burauza ba tukuna.","Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.":"Na'ura + yana bin girman rubutun burauzarka. Zaɓin Matsakaici da Babba suna ƙara rubutun manhaja tare da kiyaye sauƙin karanta maɓallai.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Aika ra'ayi ga ƙungiyar LECTURENEX ko samun taimako kan wurin aikinka na ilimi."
},
ar: {
"billing":"الفوترة","academic":"أكاديمي","security":"الأمان","product":"المنتج","system":"النظام",
"Billing and subscription":"الفوترة والاشتراك","Account and security":"الحساب والأمان","Academic engagement reminders":"تذكيرات متابعة العمل الأكاديمي","Academic work":"العمل الأكاديمي","Product announcements":"إعلانات المنتج","Weekly digest":"ملخص أسبوعي","In-app notifications":"إشعارات داخل التطبيق","Receive browser notifications on this device after you grant permission.":"استقبل إشعارات المتصفح على هذا الجهاز بعد منح الإذن.","Important sign-in, account and security updates.":"تحديثات مهمة لتسجيل الدخول والحساب والأمان.","Important updates about generated or processed academic work.":"تحديثات مهمة بشأن الأعمال الأكاديمية التي تم إنشاؤها أو معالجتها.","Occasional helpful reminders to continue your academic work.":"تذكيرات مفيدة من حين لآخر لمتابعة عملك الأكاديمي.","Occasional important product changes. On by default. You can switch it off anytime.":"تغييرات مهمة في المنتج من حين لآخر. مفعّلة افتراضيًا ويمكنك إيقافها في أي وقت.","A useful weekly summary. On by default. You can switch it off anytime.":"ملخص أسبوعي مفيد. مفعّل افتراضيًا ويمكنك إيقافه في أي وقت.","Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.":"سيطلب متصفحك الإذن مرة واحدة على هذا الجهاز. لا يحتاج المحاضرون إلى مشاركة الرموز أو التواصل مع فريق LECTURENEX لتسجيل الأجهزة. يمكنهم إيقاف الإشعارات الفورية هنا أو من إعدادات المتصفح.","This browser has granted notification permission.":"تم منح هذا المتصفح إذن الإشعارات.","Notifications are blocked in this browser. Change the site permission in your browser settings.":"الإشعارات محظورة في هذا المتصفح. غيّر إذن الموقع من إعدادات المتصفح.","Notifications have not been enabled in this browser yet.":"لم يتم تفعيل الإشعارات في هذا المتصفح بعد.","Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.":"يتبع خيار الجهاز حجم النص الافتراضي في متصفحك. يزيد خيارا مريح وكبير حجم نص الواجهة مع الحفاظ على سهولة قراءة عناصر التحكم.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"شارك ملاحظاتك مع فريق LECTURENEX أو احصل على مساعدة لاستخدام مساحة عملك الأكاديمية."
},
es: {
"billing":"facturación","academic":"académico","security":"seguridad","product":"producto","system":"sistema",
"Billing and subscription":"Pagos y suscripción","Account and security":"Cuenta y seguridad","Academic engagement reminders":"Recordatorios de actividad académica","Academic work":"Trabajo académico","Product announcements":"Anuncios del producto","Weekly digest":"Resumen semanal","In-app notifications":"Notificaciones dentro de la aplicación","Receive browser notifications on this device after you grant permission.":"Recibe notificaciones del navegador en este dispositivo después de conceder permiso.","Important sign-in, account and security updates.":"Actualizaciones importantes de acceso, cuenta y seguridad.","Important updates about generated or processed academic work.":"Actualizaciones importantes sobre el trabajo académico generado o procesado.","Occasional helpful reminders to continue your academic work.":"Recordatorios útiles ocasionales para continuar tu trabajo académico.","Occasional important product changes. On by default. You can switch it off anytime.":"Cambios importantes ocasionales del producto. Activado de forma predeterminada; puedes desactivarlo cuando quieras.","A useful weekly summary. On by default. You can switch it off anytime.":"Un resumen semanal útil. Activado de forma predeterminada; puedes desactivarlo cuando quieras.","Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.":"Tu navegador solicita permiso una sola vez en este dispositivo. Los docentes no necesitan compartir tokens ni contactar con el equipo de LECTURENEX para registrar dispositivos. Pueden desactivar las notificaciones push aquí o en la configuración del navegador.","This browser has granted notification permission.":"Este navegador ha concedido permiso para las notificaciones.","Notifications are blocked in this browser. Change the site permission in your browser settings.":"Las notificaciones están bloqueadas en este navegador. Cambia el permiso del sitio en la configuración del navegador.","Notifications have not been enabled in this browser yet.":"Las notificaciones aún no están activadas en este navegador.","Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.":"Dispositivo + sigue el tamaño de texto predeterminado del navegador. Cómodo y Grande aumentan el texto de la interfaz y mantienen los controles legibles.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Comparte tus comentarios con el equipo de LECTURENEX u obtén ayuda para usar tu espacio académico."
},
fr: {
"billing":"facturation","academic":"universitaire","security":"sécurité","product":"produit","system":"système",
"Billing and subscription":"Facturation et abonnement","Account and security":"Compte et sécurité","Academic engagement reminders":"Rappels de suivi universitaire","Academic work":"Travail universitaire","Product announcements":"Annonces du produit","Weekly digest":"Résumé hebdomadaire","In-app notifications":"Notifications intégrées à l’application","Receive browser notifications on this device after you grant permission.":"Recevez des notifications du navigateur sur cet appareil après avoir accordé l’autorisation.","Important sign-in, account and security updates.":"Mises à jour importantes concernant la connexion, le compte et la sécurité.","Important updates about generated or processed academic work.":"Mises à jour importantes concernant les travaux universitaires générés ou traités.","Occasional helpful reminders to continue your academic work.":"Rappels utiles occasionnels pour poursuivre votre travail universitaire.","Occasional important product changes. On by default. You can switch it off anytime.":"Changements importants occasionnels du produit. Activé par défaut ; vous pouvez le désactiver à tout moment.","A useful weekly summary. On by default. You can switch it off anytime.":"Un résumé hebdomadaire utile. Activé par défaut ; vous pouvez le désactiver à tout moment.","Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.":"Votre navigateur demande l’autorisation une seule fois sur cet appareil. Les enseignants n’ont pas besoin de partager de jetons ni de contacter l’équipe LECTURENEX pour enregistrer leurs appareils. Ils peuvent désactiver les notifications push ici ou dans les paramètres du navigateur.","This browser has granted notification permission.":"Ce navigateur a autorisé les notifications.","Notifications are blocked in this browser. Change the site permission in your browser settings.":"Les notifications sont bloquées dans ce navigateur. Modifiez l’autorisation du site dans les paramètres du navigateur.","Notifications have not been enabled in this browser yet.":"Les notifications ne sont pas encore activées dans ce navigateur.","Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.":"Appareil + suit la taille de texte par défaut de votre navigateur. Confortable et Grande augmentent le texte de l’interface tout en gardant les commandes lisibles.","Share feedback with the LECTURENEX team or get help using your academic workspace.":"Partagez vos commentaires avec l’équipe LECTURENEX ou obtenez de l’aide pour utiliser votre espace universitaire."
},
zh: {
"billing":"账单","academic":"学术","security":"安全","product":"产品","system":"系统",
"Billing and subscription":"账单与订阅","Account and security":"账户与安全","Academic engagement reminders":"学术工作提醒","Academic work":"学术工作","Product announcements":"产品公告","Weekly digest":"每周摘要","In-app notifications":"应用内通知","Receive browser notifications on this device after you grant permission.":"获得许可后，在此设备上接收浏览器通知。","Important sign-in, account and security updates.":"重要的登录、账户和安全更新。","Important updates about generated or processed academic work.":"有关已生成或处理的学术工作的重要更新。","Occasional helpful reminders to continue your academic work.":"适时提醒您继续学术工作。","Occasional important product changes. On by default. You can switch it off anytime.":"不定期发送重要产品变更。默认开启，您可随时关闭。","A useful weekly summary. On by default. You can switch it off anytime.":"实用的每周摘要。默认开启，您可随时关闭。","Your browser asks for permission once on this device. Lecturers do not need to share tokens or contact the Lecturenex team to register devices. They can turn push notifications off here or in their browser settings.":"浏览器只会在此设备上请求一次权限。教师无需共享令牌或联系 LECTURENEX 团队来注册设备。您可以在此处或浏览器设置中关闭推送通知。","This browser has granted notification permission.":"此浏览器已获得通知权限。","Notifications are blocked in this browser. Change the site permission in your browser settings.":"此浏览器已阻止通知。请在浏览器设置中更改网站权限。","Notifications have not been enabled in this browser yet.":"此浏览器尚未启用通知。","Device + follows your browser's default text size. Comfortable and Large increase the interface text while keeping controls readable.":"设备 + 使用浏览器默认文字大小。舒适和大号会增大界面文字，同时保持控件易读。","Share feedback with the LECTURENEX team or get help using your academic workspace.":"向 LECTURENEX 团队提供反馈，或获取学术工作区使用帮助。"
}
};
for (const language of Object.keys(workspaceSettingsRemainder) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], workspaceSettingsRemainder[language]);


const workspacePagePolishTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {
"COURSE WORKSPACE ·":"WURIN AIKIN DARASI ·","of courses used on your current plan.":"na darussan da aka yi amfani da su a tsarin yanzu.","Add course":"Ƙara darasi","· Saved on this device":"· An ajiye a wannan na'ura","Optional, comma separated":"Na zaɓi, raba da waƙafi","Regional preferences":"Zaɓuɓɓukan yanki","About your academic work":"Game da ayyukan iliminka","Keep a notification history inside your Lecturenex workspace.":"Ajiye tarihin sanarwa a cikin wurin aikinka na LECTURENEX.","Receipts, payment updates and renewal reminders.":"Rasidu, sabuntawar biyan kuɗi da tunatarwar sabuntawa.","— send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.":"— aika sanarwar maraba sau ɗaya zuwa wannan na'ura don ganin yadda LECTURENEX ke sanar da kai.","Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.":"Ma'ajiyar dindindin na iya rage share bayanai ta atomatik daga burauza. Ba ta ɓoye bayanan da ba su kan layi ko tabbatar da cewa na'ura ba za ta taɓa share su ba.","Open the full LECTURENEX guidance centre":"Buɗe cikakkiyar cibiyar jagorar LECTURENEX","Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.":"Ƙara cibiyarka, fanni, matakan koyarwa da harshen fitar da sakamakon AI da ka fi so. Za ka iya sabunta waɗannan bayanai a Saituna → Bayanan ilimi.","Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.":"Zaɓi nazarin bincike, tsarin darasi, bayanan lacca, tambayoyin jarabawa, jagorar marking ko tsarin kwas. Ƙara maudu'i da bayanan da ake buƙata.","Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.":"Duba daidaito, manazarta, sakamakon koyo da maki kafin amfani ko raba kayan ilimi.","After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.":"Bayan taƙaitaccen bincike, yi amfani da mataki na gaba da aka ba da shawara don mayar da shi tsarin darasi, sannan bayanan lacca da tantancewa. Amince da kowane mataki kafin ci gaba.","PDF:":"PDF:","PowerPoint:":"PowerPoint:","A private Davonium Technologies owner workspace.":"Wurin aiki na sirri na mai kamfanin Davonium Technologies.","A platform overview with account, course, document, AI and workflow metrics.":"Takaitaccen bayani kan asusu, darussa, takardu, AI da ma'aunin ayyukan aiki.","A lecturer feedback inbox for reviewing submitted feedback.":"Akwatin karɓar ra'ayoyin malamai don duba ra'ayoyin da aka aika.","A direct link to the official LECTURENEX website in Settings.":"Hanyar kai tsaye zuwa shafin LECTURENEX na hukuma a Saituna.","Improved owner access verification and interface translations for the new sections.":"Ingantaccen tabbatar da damar mai kamfani da fassarar sassan manhaja.","Private to your signed-in account":"Na sirri ne ga asusun da ka shiga"
},
ar: {
"COURSE WORKSPACE ·":"مساحة عمل المقرر ·","of courses used on your current plan.":"من المقررات المستخدمة في خطتك الحالية.","Add course":"إضافة مقرر","· Saved on this device":"· محفوظ على هذا الجهاز","Optional, comma separated":"اختياري، مفصول بفواصل","Regional preferences":"التفضيلات الإقليمية","About your academic work":"حول عملك الأكاديمي","Keep a notification history inside your Lecturenex workspace.":"احتفظ بسجل الإشعارات داخل مساحة عمل LECTURENEX الخاصة بك.","Receipts, payment updates and renewal reminders.":"الإيصالات وتحديثات الدفع وتذكيرات التجديد.","— send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.":"— أرسل إشعار ترحيب لمرة واحدة إلى هذا الجهاز لمعرفة كيف يبقيك LECTURENEX على اطلاع.","Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.":"قد يقلل التخزين الدائم من التنظيف التلقائي للمتصفح. لكنه لا يشفّر بياناتك دون اتصال ولا يضمن عدم حذف الجهاز لها مطلقًا.","Open the full LECTURENEX guidance centre":"فتح مركز إرشادات LECTURENEX الكامل","Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.":"أضف مؤسستك وتخصصك والمستويات التي تدرّسها ولغة مخرجات الذكاء الاصطناعي المفضلة. يمكنك تحديث هذه البيانات من الإعدادات ← الملف الأكاديمي.","Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.":"اختر تحليل البحث أو خطة الدرس أو ملاحظات المحاضرة أو أسئلة الاختبار أو دليل التصحيح أو خطة المقرر. أضف موضوعًا والسياق اللازم.","Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.":"تحقق من الدقة والمراجع ومخرجات التعلم ودرجات التقييم قبل استخدام المواد الأكاديمية أو مشاركتها.","After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.":"بعد الملخص البحثي، استخدم الخطوة التالية المقترحة لتحويله إلى خطة درس، ثم إلى ملاحظات محاضرة وتقييمات. وافق على كل خطوة قبل المتابعة.","PDF:":"PDF:","PowerPoint:":"PowerPoint:","A private Davonium Technologies owner workspace.":"مساحة عمل خاصة بمالك Davonium Technologies.","A platform overview with account, course, document, AI and workflow metrics.":"نظرة عامة على الحسابات والمقررات والمستندات ومقاييس الذكاء الاصطناعي وسير العمل.","A lecturer feedback inbox for reviewing submitted feedback.":"صندوق وارد لمراجعة ملاحظات المحاضرين المرسلة.","A direct link to the official LECTURENEX website in Settings.":"رابط مباشر إلى موقع LECTURENEX الرسمي في الإعدادات.","Improved owner access verification and interface translations for the new sections.":"تحسين التحقق من وصول المالك وترجمة واجهة الأقسام الجديدة.","Private to your signed-in account":"خاص بحسابك الذي سجلت الدخول إليه"
},
es: {
"COURSE WORKSPACE ·":"ESPACIO DEL CURSO ·","of courses used on your current plan.":"de cursos utilizados en tu plan actual.","Add course":"Añadir curso","· Saved on this device":"· Guardado en este dispositivo","Optional, comma separated":"Opcional, separado por comas","Regional preferences":"Preferencias regionales","About your academic work":"Sobre tu trabajo académico","Keep a notification history inside your Lecturenex workspace.":"Conserva un historial de notificaciones dentro de tu espacio de LECTURENEX.","Receipts, payment updates and renewal reminders.":"Recibos, actualizaciones de pago y recordatorios de renovación.","— send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.":"— envía una notificación de bienvenida única a este dispositivo y descubre cómo LECTURENEX te mantiene informado.","Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.":"El almacenamiento persistente puede reducir la limpieza automática del navegador. No cifra tus datos sin conexión ni garantiza que el dispositivo nunca los elimine.","Open the full LECTURENEX guidance centre":"Abrir el centro completo de orientación de LECTURENEX","Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.":"Añade tu institución, disciplina, niveles de enseñanza e idioma preferido para la IA. Puedes actualizar estos datos en Configuración → Perfil académico.","Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.":"Elige análisis de investigación, plan de clase, apuntes, preguntas de examen, guía de corrección o programa del curso. Añade un tema y el contexto necesario.","Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.":"Comprueba la exactitud, las referencias, los resultados de aprendizaje y las calificaciones antes de usar o compartir material académico.","After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.":"Después de un resumen de investigación, usa el siguiente paso sugerido para convertirlo en un plan de clase, después en apuntes y evaluaciones. Aprueba cada paso antes de continuar.","PDF:":"PDF:","PowerPoint:":"PowerPoint:","A private Davonium Technologies owner workspace.":"Un espacio privado para el propietario de Davonium Technologies.","A platform overview with account, course, document, AI and workflow metrics.":"Un resumen de métricas de cuentas, cursos, documentos, IA y flujos de trabajo.","A lecturer feedback inbox for reviewing submitted feedback.":"Una bandeja para revisar los comentarios enviados por docentes.","A direct link to the official LECTURENEX website in Settings.":"Un enlace directo al sitio web oficial de LECTURENEX en Configuración.","Improved owner access verification and interface translations for the new sections.":"Mejoras en la verificación del acceso del propietario y en las traducciones de las nuevas secciones.","Private to your signed-in account":"Privado para tu cuenta activa"
},
fr: {
"COURSE WORKSPACE ·":"ESPACE DU COURS ·","of courses used on your current plan.":"cours utilisés dans votre offre actuelle.","Add course":"Ajouter un cours","· Saved on this device":"· Enregistré sur cet appareil","Optional, comma separated":"Facultatif, séparé par des virgules","Regional preferences":"Préférences régionales","About your academic work":"À propos de votre travail universitaire","Keep a notification history inside your Lecturenex workspace.":"Conservez un historique des notifications dans votre espace LECTURENEX.","Receipts, payment updates and renewal reminders.":"Reçus, mises à jour de paiement et rappels de renouvellement.","— send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.":"— envoyez une notification de bienvenue unique à cet appareil et découvrez comment LECTURENEX vous informe.","Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.":"Le stockage persistant peut limiter le nettoyage automatique du navigateur. Il ne chiffre pas vos données hors ligne et ne garantit pas que l’appareil ne les supprimera jamais.","Open the full LECTURENEX guidance centre":"Ouvrir le centre complet de guides LECTURENEX","Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.":"Ajoutez votre établissement, votre discipline, vos niveaux d’enseignement et votre langue de sortie IA préférée. Modifiez ces informations dans Paramètres → Profil universitaire.","Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.":"Choisissez une analyse de recherche, un plan de cours, des notes, des questions d’examen, un barème ou un plan de cours. Ajoutez un sujet et le contexte nécessaire.","Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.":"Vérifiez l’exactitude, les références, les acquis d’apprentissage et les notes avant d’utiliser ou de partager un document universitaire.","After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.":"Après une synthèse de recherche, utilisez l’étape suivante proposée pour créer un plan de cours, puis des notes et des évaluations. Validez chaque étape avant de continuer.","PDF:":"PDF :","PowerPoint:":"PowerPoint :","A private Davonium Technologies owner workspace.":"Un espace privé réservé au propriétaire de Davonium Technologies.","A platform overview with account, course, document, AI and workflow metrics.":"Une vue d’ensemble des comptes, cours, documents, indicateurs IA et flux de travail.","A lecturer feedback inbox for reviewing submitted feedback.":"Une boîte de réception pour examiner les commentaires envoyés par les enseignants.","A direct link to the official LECTURENEX website in Settings.":"Un lien direct vers le site officiel de LECTURENEX dans les paramètres.","Improved owner access verification and interface translations for the new sections.":"Amélioration de la vérification d’accès du propriétaire et des traductions des nouvelles sections.","Private to your signed-in account":"Privé pour votre compte connecté"
},
zh: {
"COURSE WORKSPACE ·":"课程工作区 ·","of courses used on your current plan.":"门课程已使用（当前套餐）。","Add course":"添加课程","· Saved on this device":"· 已保存在此设备","Optional, comma separated":"可选，使用逗号分隔","Regional preferences":"地区偏好","About your academic work":"关于您的学术工作","Keep a notification history inside your Lecturenex workspace.":"在您的 LECTURENEX 工作区中保留通知记录。","Receipts, payment updates and renewal reminders.":"收据、付款更新和续订提醒。","— send a one-time welcome notification to this device and see how LECTURENEX keeps you informed.":"— 向此设备发送一次欢迎通知，了解 LECTURENEX 如何向您提供更新。","Persistent storage can reduce automatic browser cleanup. It does not encrypt your offline data or guarantee that the device will never remove it.":"持久存储可减少浏览器自动清理，但不会加密离线数据，也不能保证设备永远不会删除这些数据。","Open the full LECTURENEX guidance centre":"打开完整的 LECTURENEX 指南中心","Add your institution, discipline, teaching levels and preferred AI output language. You can update these details in Settings → Academic profile.":"添加您的机构、学科、教学层次和首选 AI 输出语言。您可以在设置 → 学术档案中更新这些信息。","Select research analysis, lesson plan, lecture notes, exam questions, marking guide or course outline. Add a topic and the context needed.":"选择研究分析、教案、讲义、考试题目、评分指南或课程大纲。添加主题和所需背景信息。","Check accuracy, references, learning outcomes and assessment marks before using or sharing academic material.":"使用或分享学术材料前，请检查准确性、参考资料、学习成果和评估分值。","After a research brief, use the suggested next step to turn it into a lesson plan, then lecture notes and assessments. Approve each step before continuing.":"完成研究摘要后，使用建议的下一步将其转为教案，再生成讲义和评估。继续前请确认每一步。","PDF:":"PDF：","PowerPoint:":"PowerPoint：","A private Davonium Technologies owner workspace.":"Davonium Technologies 所有者的私人工作区。","A platform overview with account, course, document, AI and workflow metrics.":"账户、课程、文档、AI 和工作流指标概览。","A lecturer feedback inbox for reviewing submitted feedback.":"用于查看教师提交反馈的收件箱。","A direct link to the official LECTURENEX website in Settings.":"设置中指向 LECTURENEX 官方网站的直接链接。","Improved owner access verification and interface translations for the new sections.":"改进所有者访问验证，并完善新增页面的界面翻译。","Private to your signed-in account":"仅对当前登录账户私密可见"
}
};
for (const language of Object.keys(workspacePagePolishTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], workspacePagePolishTranslations[language]);


const courseCountSuffixTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {"courses used on your current plan.":"darussan da aka yi amfani da su a tsarin yanzu."},
ar: {"courses used on your current plan.":"من المقررات المستخدمة في خطتك الحالية."},
es: {"courses used on your current plan.":"cursos utilizados en tu plan actual."},
fr: {"courses used on your current plan.":"cours utilisés dans votre offre actuelle."},
zh: {"courses used on your current plan.":"门课程已在当前套餐中使用。"}
};
for (const language of Object.keys(courseCountSuffixTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], courseCountSuffixTranslations[language]);


const settingsProgressTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {"STEP 1 OF 4":"MATAKI 1 NA 4","STEP 2 OF 4":"MATAKI 2 NA 4","STEP 3 OF 4":"MATAKI 3 NA 4","STEP 4 OF 4":"MATAKI 4 NA 4","STEP 1 OF 5":"MATAKI 1 NA 5","STEP 2 OF 5":"MATAKI 2 NA 5","STEP 3 OF 5":"MATAKI 3 NA 5","STEP 4 OF 5":"MATAKI 4 NA 5","STEP 5 OF 5":"MATAKI 5 NA 5"},
ar: {"STEP 1 OF 4":"الخطوة 1 من 4","STEP 2 OF 4":"الخطوة 2 من 4","STEP 3 OF 4":"الخطوة 3 من 4","STEP 4 OF 4":"الخطوة 4 من 4","STEP 1 OF 5":"الخطوة 1 من 5","STEP 2 OF 5":"الخطوة 2 من 5","STEP 3 OF 5":"الخطوة 3 من 5","STEP 4 OF 5":"الخطوة 4 من 5","STEP 5 OF 5":"الخطوة 5 من 5"},
es: {"STEP 1 OF 4":"PASO 1 DE 4","STEP 2 OF 4":"PASO 2 DE 4","STEP 3 OF 4":"PASO 3 DE 4","STEP 4 OF 4":"PASO 4 DE 4","STEP 1 OF 5":"PASO 1 DE 5","STEP 2 OF 5":"PASO 2 DE 5","STEP 3 OF 5":"PASO 3 DE 5","STEP 4 OF 5":"PASO 4 DE 5","STEP 5 OF 5":"PASO 5 DE 5"},
fr: {"STEP 1 OF 4":"ÉTAPE 1 SUR 4","STEP 2 OF 4":"ÉTAPE 2 SUR 4","STEP 3 OF 4":"ÉTAPE 3 SUR 4","STEP 4 OF 4":"ÉTAPE 4 SUR 4","STEP 1 OF 5":"ÉTAPE 1 SUR 5","STEP 2 OF 5":"ÉTAPE 2 SUR 5","STEP 3 OF 5":"ÉTAPE 3 SUR 5","STEP 4 OF 5":"ÉTAPE 4 SUR 5","STEP 5 OF 5":"ÉTAPE 5 SUR 5"},
zh: {"STEP 1 OF 4":"第 1 步，共 4 步","STEP 2 OF 4":"第 2 步，共 4 步","STEP 3 OF 4":"第 3 步，共 4 步","STEP 4 OF 4":"第 4 步，共 4 步","STEP 1 OF 5":"第 1 步，共 5 步","STEP 2 OF 5":"第 2 步，共 5 步","STEP 3 OF 5":"第 3 步，共 5 步","STEP 4 OF 5":"第 4 步，共 5 步","STEP 5 OF 5":"第 5 步，共 5 步"}
};
for (const language of Object.keys(settingsProgressTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], settingsProgressTranslations[language]);


const documentTypeTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
ha: {"research summary":"taƙaitaccen bincike","lesson plan":"tsarin darasi","lecture notes":"bayanan lacca","exam questions":"tambayoyin jarabawa","marking guide":"jagorar tantancewa","course outline":"tsarin kwas","presentation deck":"gabatarwa"},
ar: {"research summary":"ملخص بحثي","lesson plan":"خطة درس","lecture notes":"ملاحظات محاضرة","exam questions":"أسئلة اختبار","marking guide":"دليل التصحيح","course outline":"خطة المقرر","presentation deck":"عرض تقديمي"},
es: {"research summary":"resumen de investigación","lesson plan":"plan de clase","lecture notes":"apuntes de clase","exam questions":"preguntas de examen","marking guide":"guía de corrección","course outline":"programa del curso","presentation deck":"presentación"},
fr: {"research summary":"synthèse de recherche","lesson plan":"plan de cours","lecture notes":"notes de cours","exam questions":"questions d’examen","marking guide":"barème de correction","course outline":"plan du cours","presentation deck":"présentation"},
zh: {"research summary":"研究摘要","lesson plan":"教案","lecture notes":"讲义","exam questions":"考试题目","marking guide":"评分指南","course outline":"课程大纲","presentation deck":"演示文稿"}
};
for (const language of Object.keys(documentTypeTranslations) as Array<Exclude<UiLanguage, "en">>) Object.assign(dictionaries[language], documentTypeTranslations[language]);


const backgroundGenerationTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Starting secure background generation…": "Ana fara ƙirƙirar aiki cikin tsaro a bango…",
    "Task settings are backed up on this device before generation; completed work is saved to your private library.": "Ana adana saitunan aikin a wannan na'ura kafin ƙirƙira; ana ajiye aikin da aka kammala a ɗakin karatu na sirri.",
    "Automatic task recovery": "Mayar da aikin ta atomatik",
    "Task settings are backed up on this device before AI generation. If your connection drops, resume them here when you are online. Pasted source text is not included.": "Ana adana saitunan aikin a wannan na'ura kafin AI ta fara. Idan haɗin intanet ya yanke, za ka iya ci gaba da su nan idan ka dawo kan layi. Ba a adana rubutun tushen da ka manna ba.",
    "Your task settings are safely saved in Offline Drafts and can be resumed later.": "An adana saitunan aikinka cikin aminci a Rubutun da ba sa kan layi, kuma za ka iya ci gaba da su daga baya.",
    "Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.": "Aikin naka yana ci gaba a uwar garken LECTURENEX. Za ka iya fita daga manhajar; za a aiko maka da sanarwa idan ya kammala."
  },
  ar: {
    "Starting secure background generation…": "جارٍ بدء الإنشاء الآمن في الخلفية…",
    "Task settings are backed up on this device before generation; completed work is saved to your private library.": "يتم حفظ نسخة احتياطية من إعدادات المهمة على هذا الجهاز قبل الإنشاء، وتُحفظ الأعمال المكتملة في مكتبتك الخاصة.",
    "Automatic task recovery": "استعادة المهمة تلقائيًا",
    "Task settings are backed up on this device before AI generation. If your connection drops, resume them here when you are online. Pasted source text is not included.": "يتم حفظ إعدادات المهمة على هذا الجهاز قبل بدء إنشاء الذكاء الاصطناعي. إذا انقطع الاتصال، يمكنك استئنافها هنا عند عودة الاتصال. لا يتم تضمين النص المصدر الملصق.",
    "Your task settings are safely saved in Offline Drafts and can be resumed later.": "تم حفظ إعدادات مهمتك بأمان في المسودات دون اتصال، ويمكنك استئنافها لاحقًا.",
    "Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.": "لا تزال مهمتك قيد المعالجة على خادم LECTURENEX. يمكنك مغادرة التطبيق؛ وسيصلك إشعار عند اكتمالها."
  },
  es: {
    "Starting secure background generation…": "Iniciando la generación segura en segundo plano…",
    "Task settings are backed up on this device before generation; completed work is saved to your private library.": "La configuración de la tarea se guarda en este dispositivo antes de generar; el trabajo terminado se guarda en tu biblioteca privada.",
    "Automatic task recovery": "Recuperación automática de tareas",
    "Task settings are backed up on this device before AI generation. If your connection drops, resume them here when you are online. Pasted source text is not included.": "La configuración de la tarea se guarda en este dispositivo antes de iniciar la generación con IA. Si pierdes la conexión, puedes retomarla aquí cuando vuelvas a estar en línea. No se incluye el texto fuente pegado.",
    "Your task settings are safely saved in Offline Drafts and can be resumed later.": "La configuración de tu tarea se ha guardado de forma segura en Borradores sin conexión y podrás retomarla más tarde.",
    "Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.": "Tu tarea sigue procesándose en el servidor de LECTURENEX. Puedes salir de la aplicación; recibirás una notificación cuando termine."
  },
  fr: {
    "Starting secure background generation…": "Démarrage de la génération sécurisée en arrière-plan…",
    "Task settings are backed up on this device before generation; completed work is saved to your private library.": "Les paramètres de la tâche sont sauvegardés sur cet appareil avant la génération ; le travail terminé est enregistré dans votre bibliothèque privée.",
    "Automatic task recovery": "Récupération automatique des tâches",
    "Task settings are backed up on this device before AI generation. If your connection drops, resume them here when you are online. Pasted source text is not included.": "Les paramètres de la tâche sont sauvegardés sur cet appareil avant le démarrage de l’IA. Si la connexion est interrompue, reprenez-les ici lorsque vous serez de nouveau en ligne. Le texte source collé n’est pas inclus.",
    "Your task settings are safely saved in Offline Drafts and can be resumed later.": "Les paramètres de votre tâche sont enregistrés en toute sécurité dans les brouillons hors ligne et pourront être repris plus tard.",
    "Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.": "Votre tâche est toujours en cours sur le serveur LECTURENEX. Vous pouvez quitter l’application ; une notification vous sera envoyée lorsqu’elle sera terminée."
  },
  zh: {
    "Starting secure background generation…": "正在安全启动后台生成…",
    "Task settings are backed up on this device before generation; completed work is saved to your private library.": "生成前会将任务设置备份到此设备；已完成的内容会保存到你的私人资料库。",
    "Automatic task recovery": "自动恢复任务",
    "Task settings are backed up on this device before AI generation. If your connection drops, resume them here when you are online. Pasted source text is not included.": "AI 生成开始前，任务设置会备份到此设备。如果网络中断，恢复联网后可在此继续任务。粘贴的源文本不会包含在备份中。",
    "Your task settings are safely saved in Offline Drafts and can be resumed later.": "你的任务设置已安全保存到离线草稿中，可稍后继续。",
    "Your task is still processing on the LECTURENEX server. You can leave the app; a completion notification will arrive when it is ready.": "你的任务仍在 LECTURENEX 服务器上处理中。你可以离开应用；任务完成后会收到通知。"
  }
};
for (const language of Object.keys(backgroundGenerationTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], backgroundGenerationTranslations[language]);
}

const backgroundGenerationHintTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Once the server accepts your task, it continues in the background even if you leave the page or close the app. LECTURENEX will notify you when the document is ready. Tasks are subject to the server execution limit; your local recovery copy remains available if one cannot finish.": "Da zarar uwar garken ta karɓi aikinka, zai ci gaba a bango ko da ka bar shafin ko ka rufe manhajar. LECTURENEX za ta sanar da kai idan takardar ta kammala. Ayyuka suna ƙarƙashin iyakar lokacin uwar garken; kwafin ajiyar na'urarka zai kasance idan ba a iya kammala ɗaya ba."
  },
  ar: {
    "Once the server accepts your task, it continues in the background even if you leave the page or close the app. LECTURENEX will notify you when the document is ready. Tasks are subject to the server execution limit; your local recovery copy remains available if one cannot finish.": "بمجرد أن يقبل الخادم مهمتك، سيواصل تنفيذها في الخلفية حتى إذا غادرت الصفحة أو أغلقت التطبيق. سيُعلمك LECTURENEX عند جاهزية المستند. تخضع المهام لحدود وقت تنفيذ الخادم؛ وتظل نسخة الاستعادة المحلية متاحة إذا تعذر إكمال المهمة."
  },
  es: {
    "Once the server accepts your task, it continues in the background even if you leave the page or close the app. LECTURENEX will notify you when the document is ready. Tasks are subject to the server execution limit; your local recovery copy remains available if one cannot finish.": "Una vez que el servidor acepta tu tarea, continúa en segundo plano aunque salgas de la página o cierres la aplicación. LECTURENEX te avisará cuando el documento esté listo. Las tareas están sujetas al límite de ejecución del servidor; tu copia local de recuperación seguirá disponible si alguna no puede terminarse."
  },
  fr: {
    "Once the server accepts your task, it continues in the background even if you leave the page or close the app. LECTURENEX will notify you when the document is ready. Tasks are subject to the server execution limit; your local recovery copy remains available if one cannot finish.": "Une fois votre tâche acceptée par le serveur, elle continue en arrière-plan même si vous quittez la page ou fermez l’application. LECTURENEX vous avertira lorsque le document sera prêt. Les tâches restent soumises à la limite d’exécution du serveur ; votre copie locale de récupération reste disponible si une tâche ne peut pas aboutir."
  },
  zh: {
    "Once the server accepts your task, it continues in the background even if you leave the page or close the app. LECTURENEX will notify you when the document is ready. Tasks are subject to the server execution limit; your local recovery copy remains available if one cannot finish.": "服务器接受任务后，即使你离开页面或关闭应用，任务也会在后台继续运行。文档准备就绪时，LECTURENEX 会向你发送通知。任务受服务器执行时限约束；如果任务未能完成，你仍可使用本地恢复副本。"
  }
};
for (const language of Object.keys(backgroundGenerationHintTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], backgroundGenerationHintTranslations[language]);
}


const workspaceOfflineNotificationTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.": "Amfani ba tare da intanet ba yana ba ka damar karanta bayanan martaba, darussa da ma'ajiya da aka daidaita a ƙarshe, tare da daftarin da aka ajiye a na'ura. Ƙirƙirar AI, gyaran bayanan gajimare da sauye-sauyen asusu suna buƙatar haɗin intanet.",
    "Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.": "Ana adana bayanan martabarka, darussanka da ma'ajiyarka a wannan burauza da na'ura, kuma LECTURENEX ba ta ɓoye su ba. Ka fita daga asusu a na'urorin da ake rabawa; fita zai share waɗannan bayanan aiki da aka adana. Fita zai kuma share daftarin da aka ajiye a wannan burauza domin wani mai amfani da na'urar kada ya gan su.",
    "A LECTURENEX update": "Sabuntawar LECTURENEX",
    "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.": "An fitar da sabon sigar LECTURENEX. Buɗe keɓaɓɓen wurin aikin mai shi don duba sabbin gyare-gyare.",
    "LECTURENEX has been updated": "An sabunta LECTURENEX",
    "A new LECTURENEX release is available. Open your academic workspace to explore the latest improvements.": "An fitar da sabon sigar LECTURENEX. Buɗe wurin aikinka na ilimi don ganin sabbin gyare-gyare.",
    "Stay updated with LECTURENEX": "Kasance da sabbin bayanai daga LECTURENEX",
    "Get important updates about your academic work and account, even when this tab is closed.": "Samu muhimman sabuntawa game da aikinka na ilimi da asusunka, ko da an rufe wannan shafin.",
    "Enable": "Kunna",
    "Show welcome card": "Nuna katin maraba",
    "Show page tips again": "Sake nuna shawarwarin shafi",
    "Course teaching resources and academic work.": "Kayayyakin koyarwa da ayyukan ilimi na wannan kwas.",
    "Course pages": "Shafukan darussa",
    "Common courses in": "Darussan da aka saba bayarwa a",
    "More document actions": "Ƙarin ayyukan takarda",
    "Document actions": "Ayyukan takarda",
    "Turn this saved research into a structured lesson plan.": "Mayar da wannan binciken da aka adana zuwa cikakken tsarin darasi.",
    "Build from this course outline": "Fara daga tsarin wannan kwas",
    "Use this outline to prepare a structured lesson plan.": "Yi amfani da wannan tsari don shirya cikakken tsarin darasi.",
    "Continue your teaching workflow": "Ci gaba da tsarin aikin koyarwarka",
    "Expand this lesson plan into detailed lecture notes.": "Faɗaɗa wannan tsarin darasi zuwa cikakkun bayanan lacca.",
    "Prepare an assessment": "Shirya tantancewar ɗalibai",
    "Build assessment questions from these lecture notes.": "Ƙirƙiri tambayoyin tantancewa daga waɗannan bayanan lacca.",
    "Complete the assessment": "Kammala tantancewar",
    "Prepare a structured marking guide for this assessment.": "Shirya cikakken jagorar yin alama ga wannan tantancewa.",
    "Library pages": "Shafukan ma'ajiya",
    "Academic task": "Aikin ilimi",
    "Task:": "Aiki:",
    "Topic:": "Maudu'i:",
    "Student level:": "Matakin ɗalibai:",
    "Audience:": "Masu sauraro:",
    "Extra instructions:": "Ƙarin umarni:",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.": "An adana wannan a na'ura domin dawo da aiki. Ba a adana rubutun tushe da aka manna a cikin kwafin ayyukan wajen intanet da gangan ba.",
    "Offline draft pages": "Shafukan daftarin wajen intanet",
    "Back to settings": "Komawa saituna",
    "Your main academic field": "Babban fannin iliminka",
    "University or college": "Jami'a ko kwaleji",
    "Your teaching interests and academic focus": "Abubuwan da kake sha'awar koyarwa da fannin iliminka",
    "Refresh this device": "Sabunta wannan na'ura",
    "Enable notifications on this device": "Kunna sanarwa a wannan na'ura",
    "You are connected": "An haɗa ka",
    "You are currently offline": "Ba ka da haɗin intanet a yanzu",
    "Read-only offline access is active. Sign in again when connected to sync changes.": "An kunna damar karatu ba tare da intanet ba. Sake shiga idan an samu haɗin intanet domin daidaita sauye-sauye.",
    "Your latest successful sync is stored on this device for offline reading.": "An adana bayanan da aka daidaita na ƙarshe a wannan na'ura domin karatu ba tare da intanet ba.",
    "Lecturer account": "Asusun malami",
    "Delete notification": "Share sanarwa",
    "Enable notifications": "Kunna sanarwa",
    "credits": "ƙididdigar AI",
    "Welcome to LECTURENEX": "Barka da zuwa LECTURENEX",
    "Your academic work is ready": "Aikin iliminka ya shirya",
    "Payment confirmed": "An tabbatar da biyan kuɗi",
    "Payment needs attention": "Ana buƙatar duba biyan kuɗi",
    "Your subscription was renewed": "An sabunta rajistarka",
    "Your subscription has expired": "Rajistarka ta ƙare",
    "Important account security update": "Muhimmin sabuntawar tsaron asusu",
    "Keep growing with LECTURENEX Pro": "Ci gaba da bunƙasa tare da LECTURENEX Pro",
    "A gentle academic reminder": "Tunatarwar ilimi mai sauƙi",
    "Your weekly LECTURENEX digest": "Takaitaccen rahoton LECTURENEX na mako",
    "LECTURENEX notification test": "Gwajin sanarwar LECTURENEX",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.": "Wurin aikinka na ilimi ya shirya. Fara da saita kwas ko shirya kayan koyarwa na gaba.",
    "{document} has been generated and saved to My Library.": "An ƙirƙiri {document} kuma an adana shi a Ma'ajiyata.",
    "Your {plan} payment has been confirmed.": "An tabbatar da biyan kuɗin shirin {plan}.",
    "We could not confirm your {plan} payment. Please review your billing details.": "Ba mu iya tabbatar da biyan kuɗin shirin {plan} ba. Da fatan za ka duba bayanan biyan kuɗinka.",
    "Your {plan} subscription has been renewed successfully.": "An sabunta rajistar shirin {plan} cikin nasara.",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.": "Rajistar shirin {plan} ta ƙare. Duba Tsare-tsare da Amfani don zaɓar abin da ya dace da kai.",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.": "An samu muhimmin sauyi a asusunka na LECTURENEX. Duba asusunka idan ba ka gane wannan aiki ba.",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.": "Akwai ƙarin damar aiki a LECTURENEX. Duba Pro don gano manyan kayan aikin ilimi da ake tanada wa malamai.",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.": "Wurin aikinka na ilimi a shirye yake duk lokacin da kake son ci gaba da shirye-shiryen koyarwa.",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.": "Ga taƙaitaccen rahoton wurin aikinka na ilimi na wannan mako. Buɗe LECTURENEX don duba ayyukanka na baya-bayan nan.",
    "There is a new LECTURENEX improvement to explore.": "Akwai sabon ingantawa a LECTURENEX da za ka iya dubawa.",
    "Your notification centre is connected. This is a test message.": "An haɗa cibiyar sanarwarka. Wannan saƙon gwaji ne.",
    "Preparing your private offline space…": "Ana shirya keɓaɓɓen wurin aikinka na wajen intanet…",
    "What’s included in this update": "Abubuwan da wannan sabuntawa ta ƙunsa"
  },
  ar: {
    "Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.": "يتيح لك وضع عدم الاتصال قراءة ملفك الشخصي ومقرراتك ومكتبتك التي تمت مزامنتها آخر مرة، إلى جانب المسودات المحفوظة دون اتصال. لا يزال إنشاء المحتوى بالذكاء الاصطناعي وتعديل البيانات السحابية وتغييرات الحساب تتطلب اتصالاً بالإنترنت.",
    "Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.": "يُحتفظ بنسخة ملفك الشخصي ومقرراتك ومكتبتك المخزنة مؤقتاً في هذا المتصفح على هذا الجهاز، ولا يقوم LECTURENEX بتشفيرها. سجّل الخروج على الأجهزة المشتركة؛ فسيؤدي تسجيل الخروج إلى حذف عناصر مساحة العمل المخزنة مؤقتاً. كما يحذف المسودات المحفوظة دون اتصال في هذا المتصفح حتى لا يتمكن مستخدم آخر للجهاز من رؤيتها.",
    "A LECTURENEX update": "تحديث من LECTURENEX",
    "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.": "يتوفر إصدار جديد من مساحة عمل LECTURENEX. افتح مساحة عمل المالك الخاصة لمراجعة أحدث التحسينات.",
    "LECTURENEX has been updated": "تم تحديث LECTURENEX",
    "A new LECTURENEX release is available. Open your academic workspace to explore the latest improvements.": "يتوفر إصدار جديد من LECTURENEX. افتح مساحة عملك الأكاديمية للاطلاع على أحدث التحسينات.",
    "Stay updated with LECTURENEX": "ابقَ على اطلاع بآخر مستجدات LECTURENEX",
    "Get important updates about your academic work and account, even when this tab is closed.": "تلقَّ تحديثات مهمة بشأن عملك الأكاديمي وحسابك، حتى عند إغلاق علامة التبويب هذه.",
    "Enable": "تفعيل",
    "Show welcome card": "إظهار بطاقة الترحيب",
    "Show page tips again": "إظهار تلميحات الصفحة مرة أخرى",
    "Course teaching resources and academic work.": "موارد التدريس والعمل الأكاديمي لهذا المقرر.",
    "Course pages": "صفحات المقررات",
    "Common courses in": "المقررات الشائعة في",
    "More document actions": "المزيد من إجراءات المستند",
    "Document actions": "إجراءات المستند",
    "Turn this saved research into a structured lesson plan.": "حوّل هذا البحث المحفوظ إلى خطة درس منظمة.",
    "Build from this course outline": "ابدأ من مخطط هذا المقرر",
    "Use this outline to prepare a structured lesson plan.": "استخدم هذا المخطط لإعداد خطة درس منظمة.",
    "Continue your teaching workflow": "تابع سير عملك التدريسي",
    "Expand this lesson plan into detailed lecture notes.": "وسّع خطة الدرس هذه إلى ملاحظات محاضرة مفصلة.",
    "Prepare an assessment": "إعداد تقييم",
    "Build assessment questions from these lecture notes.": "أنشئ أسئلة تقييم اعتماداً على ملاحظات المحاضرة هذه.",
    "Complete the assessment": "استكمل التقييم",
    "Prepare a structured marking guide for this assessment.": "أعد دليل تصحيح منظماً لهذا التقييم.",
    "Library pages": "صفحات المكتبة",
    "Academic task": "مهمة أكاديمية",
    "Task:": "المهمة:",
    "Topic:": "الموضوع:",
    "Student level:": "مستوى الطلاب:",
    "Audience:": "الفئة المستهدفة:",
    "Extra instructions:": "تعليمات إضافية:",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.": "حُفظت نسخة محلية لاستعادة العمل. لا يُحفظ النص المصدر الملصق عمداً ضمن النسخ الاحتياطية للمهام دون اتصال.",
    "Offline draft pages": "صفحات المسودات دون اتصال",
    "Back to settings": "العودة إلى الإعدادات",
    "Your main academic field": "مجالك الأكاديمي الرئيسي",
    "University or college": "الجامعة أو الكلية",
    "Your teaching interests and academic focus": "اهتماماتك التدريسية وتركيزك الأكاديمي",
    "Refresh this device": "تحديث هذا الجهاز",
    "Enable notifications on this device": "تفعيل الإشعارات على هذا الجهاز",
    "You are connected": "أنت متصل",
    "You are currently offline": "أنت غير متصل حالياً",
    "Read-only offline access is active. Sign in again when connected to sync changes.": "وضع القراءة دون اتصال نشط. سجّل الدخول مجدداً عند الاتصال لمزامنة التغييرات.",
    "Your latest successful sync is stored on this device for offline reading.": "تم حفظ آخر مزامنة ناجحة على هذا الجهاز للقراءة دون اتصال.",
    "Lecturer account": "حساب المحاضر",
    "Delete notification": "حذف الإشعار",
    "Enable notifications": "تفعيل الإشعارات",
    "credits": "رصيد الذكاء الاصطناعي",
    "Welcome to LECTURENEX": "مرحباً بك في LECTURENEX",
    "Your academic work is ready": "عملك الأكاديمي جاهز",
    "Payment confirmed": "تم تأكيد الدفع",
    "Payment needs attention": "الدفع يحتاج إلى مراجعة",
    "Your subscription was renewed": "تم تجديد اشتراكك",
    "Your subscription has expired": "انتهى اشتراكك",
    "Important account security update": "تحديث مهم لأمان الحساب",
    "Keep growing with LECTURENEX Pro": "واصل التطور مع LECTURENEX Pro",
    "A gentle academic reminder": "تذكير أكاديمي لطيف",
    "Your weekly LECTURENEX digest": "ملخص LECTURENEX الأسبوعي",
    "LECTURENEX notification test": "اختبار إشعارات LECTURENEX",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.": "مساحة عملك الأكاديمية جاهزة. ابدأ بإعداد مقرر أو تحضير موردك التعليمي التالي.",
    "{document} has been generated and saved to My Library.": "تم إنشاء {document} وحفظه في مكتبتي.",
    "Your {plan} payment has been confirmed.": "تم تأكيد دفعة خطة {plan}.",
    "We could not confirm your {plan} payment. Please review your billing details.": "تعذر تأكيد دفعة خطة {plan}. يرجى مراجعة بيانات الفوترة.",
    "Your {plan} subscription has been renewed successfully.": "تم تجديد اشتراك خطة {plan} بنجاح.",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.": "انتهى اشتراك خطة {plan}. راجع الخطط والاستخدام لاختيار ما يناسبك.",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.": "حدث تغيير مهم في حسابك على LECTURENEX. راجع حسابك إذا لم تتعرف على هذا النشاط.",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.": "يمكنك إنجاز المزيد مع LECTURENEX. استكشف Pro للتعرف على الأدوات الأكاديمية المتقدمة التي يجري إعدادها للمحاضرين.",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.": "مساحة عملك الأكاديمية جاهزة متى أردت متابعة التحضير للتدريس.",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.": "إليك ملخص مساحة عملك الأكاديمية لهذا الأسبوع. افتح LECTURENEX لمراجعة أعمالك الأخيرة.",
    "There is a new LECTURENEX improvement to explore.": "يتوفر تحسين جديد في LECTURENEX يمكنك استكشافه.",
    "Your notification centre is connected. This is a test message.": "مركز الإشعارات متصل. هذه رسالة اختبار.",
    "Preparing your private offline space…": "جارٍ تجهيز مساحتك الخاصة للعمل دون اتصال…",
    "What’s included in this update": "ما الذي يتضمنه هذا التحديث؟"
  },
  es: {
    "Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.": "El acceso sin conexión permite consultar tu perfil, tus cursos y tu biblioteca sincronizados por última vez, además de los borradores sin conexión. La generación con IA, las ediciones en la nube y los cambios de cuenta siguen requiriendo conexión a Internet.",
    "Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.": "La copia en caché de tu perfil, tus cursos y tu biblioteca se conserva en este navegador y dispositivo, y LECTURENEX no la cifra. Cierra sesión en dispositivos compartidos; al hacerlo se eliminan esos elementos almacenados del espacio de trabajo. También se borran los borradores sin conexión guardados en este navegador para que otra persona que use el dispositivo no pueda verlos.",
    "A LECTURENEX update": "Una actualización de LECTURENEX",
    "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.": "Hay una nueva versión del espacio de trabajo de LECTURENEX. Abre el espacio privado del propietario para revisar las últimas mejoras.",
    "LECTURENEX has been updated": "LECTURENEX se ha actualizado",
    "A new LECTURENEX release is available. Open your academic workspace to explore the latest improvements.": "Hay una nueva versión de LECTURENEX. Abre tu espacio de trabajo académico para conocer las últimas mejoras.",
    "Stay updated with LECTURENEX": "Mantente al día con LECTURENEX",
    "Get important updates about your academic work and account, even when this tab is closed.": "Recibe actualizaciones importantes sobre tu trabajo académico y tu cuenta, incluso cuando esta pestaña esté cerrada.",
    "Enable": "Activar",
    "Show welcome card": "Mostrar tarjeta de bienvenida",
    "Show page tips again": "Mostrar de nuevo los consejos de la página",
    "Course teaching resources and academic work.": "Recursos docentes y trabajo académico de este curso.",
    "Course pages": "Páginas de cursos",
    "Common courses in": "Cursos habituales de",
    "More document actions": "Más acciones del documento",
    "Document actions": "Acciones del documento",
    "Turn this saved research into a structured lesson plan.": "Convierte esta investigación guardada en un plan de clase estructurado.",
    "Build from this course outline": "Crear a partir de este programa del curso",
    "Use this outline to prepare a structured lesson plan.": "Utiliza este programa para preparar un plan de clase estructurado.",
    "Continue your teaching workflow": "Continúa tu flujo de trabajo docente",
    "Expand this lesson plan into detailed lecture notes.": "Amplía este plan de clase con apuntes detallados para la lección.",
    "Prepare an assessment": "Preparar una evaluación",
    "Build assessment questions from these lecture notes.": "Crea preguntas de evaluación a partir de estos apuntes.",
    "Complete the assessment": "Completar la evaluación",
    "Prepare a structured marking guide for this assessment.": "Prepara una guía de calificación estructurada para esta evaluación.",
    "Library pages": "Páginas de la biblioteca",
    "Academic task": "Tarea académica",
    "Task:": "Tarea:",
    "Topic:": "Tema:",
    "Student level:": "Nivel del alumnado:",
    "Audience:": "Público:",
    "Extra instructions:": "Instrucciones adicionales:",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.": "Guardado localmente como copia de recuperación. El texto fuente pegado no se almacena deliberadamente en las copias de seguridad de tareas sin conexión.",
    "Offline draft pages": "Páginas de borradores sin conexión",
    "Back to settings": "Volver a la configuración",
    "Your main academic field": "Tu campo académico principal",
    "University or college": "Universidad o centro universitario",
    "Your teaching interests and academic focus": "Tus intereses docentes y enfoque académico",
    "Refresh this device": "Actualizar este dispositivo",
    "Enable notifications on this device": "Activar notificaciones en este dispositivo",
    "You are connected": "Estás conectado",
    "You are currently offline": "Actualmente estás sin conexión",
    "Read-only offline access is active. Sign in again when connected to sync changes.": "El acceso sin conexión de solo lectura está activo. Vuelve a iniciar sesión cuando tengas conexión para sincronizar los cambios.",
    "Your latest successful sync is stored on this device for offline reading.": "Tu última sincronización correcta está guardada en este dispositivo para consultarla sin conexión.",
    "Lecturer account": "Cuenta de docente",
    "Delete notification": "Eliminar notificación",
    "Enable notifications": "Activar notificaciones",
    "credits": "créditos de IA",
    "Welcome to LECTURENEX": "Te damos la bienvenida a LECTURENEX",
    "Your academic work is ready": "Tu trabajo académico está listo",
    "Payment confirmed": "Pago confirmado",
    "Payment needs attention": "El pago requiere atención",
    "Your subscription was renewed": "Tu suscripción se ha renovado",
    "Your subscription has expired": "Tu suscripción ha caducado",
    "Important account security update": "Actualización importante de seguridad de la cuenta",
    "Keep growing with LECTURENEX Pro": "Sigue creciendo con LECTURENEX Pro",
    "A gentle academic reminder": "Un recordatorio académico amable",
    "Your weekly LECTURENEX digest": "Tu resumen semanal de LECTURENEX",
    "LECTURENEX notification test": "Prueba de notificación de LECTURENEX",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.": "Tu espacio de trabajo académico está listo. Empieza configurando un curso o preparando tu próximo recurso docente.",
    "{document} has been generated and saved to My Library.": "Se ha generado {document} y se ha guardado en Mi biblioteca.",
    "Your {plan} payment has been confirmed.": "Se ha confirmado el pago de tu plan {plan}.",
    "We could not confirm your {plan} payment. Please review your billing details.": "No hemos podido confirmar el pago de tu plan {plan}. Revisa tus datos de facturación.",
    "Your {plan} subscription has been renewed successfully.": "Tu suscripción al plan {plan} se ha renovado correctamente.",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.": "Tu suscripción al plan {plan} ha caducado. Consulta Planes y uso para elegir la opción adecuada.",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.": "Se ha producido un cambio importante en tu cuenta de LECTURENEX. Revisa tu cuenta si no reconoces esta actividad.",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.": "Puedes hacer mucho más con LECTURENEX. Explora Pro para descubrir las herramientas académicas avanzadas que estamos preparando para docentes.",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.": "Tu espacio académico está listo cuando quieras continuar preparando tus clases.",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.": "Aquí tienes el resumen semanal de tu espacio académico. Abre LECTURENEX para revisar tu trabajo reciente.",
    "There is a new LECTURENEX improvement to explore.": "Hay una nueva mejora de LECTURENEX que puedes explorar.",
    "Your notification centre is connected. This is a test message.": "Tu centro de notificaciones está conectado. Este es un mensaje de prueba.",
    "Preparing your private offline space…": "Preparando tu espacio privado sin conexión…",
    "What’s included in this update": "Qué incluye esta actualización"
  },
  fr: {
    "Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.": "L’accès hors ligne permet de consulter votre profil, vos cours et votre bibliothèque lors de leur dernière synchronisation, ainsi que vos brouillons hors ligne. La génération par IA, les modifications dans le cloud et les changements de compte nécessitent toujours une connexion Internet.",
    "Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.": "La copie en cache de votre profil, de vos cours et de votre bibliothèque est conservée dans ce navigateur sur cet appareil et n’est pas chiffrée par LECTURENEX. Déconnectez-vous des appareils partagés : cette action efface les éléments de l’espace de travail mis en cache. Elle supprime également les brouillons hors ligne enregistrés dans ce navigateur afin qu’un autre utilisateur de l’appareil ne puisse pas les consulter.",
    "A LECTURENEX update": "Une mise à jour de LECTURENEX",
    "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.": "Une nouvelle version de l’espace de travail LECTURENEX est disponible. Ouvrez l’espace privé du propriétaire pour consulter les dernières améliorations.",
    "LECTURENEX has been updated": "LECTURENEX a été mis à jour",
    "A new LECTURENEX release is available. Open your academic workspace to explore the latest improvements.": "Une nouvelle version de LECTURENEX est disponible. Ouvrez votre espace de travail académique pour découvrir les dernières améliorations.",
    "Stay updated with LECTURENEX": "Restez informé des nouveautés de LECTURENEX",
    "Get important updates about your academic work and account, even when this tab is closed.": "Recevez des mises à jour importantes concernant votre travail académique et votre compte, même lorsque cet onglet est fermé.",
    "Enable": "Activer",
    "Show welcome card": "Afficher la carte de bienvenue",
    "Show page tips again": "Afficher à nouveau les conseils de la page",
    "Course teaching resources and academic work.": "Ressources pédagogiques et travail académique de ce cours.",
    "Course pages": "Pages des cours",
    "Common courses in": "Cours courants en",
    "More document actions": "Autres actions du document",
    "Document actions": "Actions du document",
    "Turn this saved research into a structured lesson plan.": "Transformez cette recherche enregistrée en plan de cours structuré.",
    "Build from this course outline": "Créer à partir de ce plan de cours",
    "Use this outline to prepare a structured lesson plan.": "Utilisez ce plan pour préparer une séance structurée.",
    "Continue your teaching workflow": "Poursuivez votre démarche pédagogique",
    "Expand this lesson plan into detailed lecture notes.": "Développez ce plan de cours en notes de cours détaillées.",
    "Prepare an assessment": "Préparer une évaluation",
    "Build assessment questions from these lecture notes.": "Créez des questions d’évaluation à partir de ces notes de cours.",
    "Complete the assessment": "Finaliser l’évaluation",
    "Prepare a structured marking guide for this assessment.": "Préparez un barème structuré pour cette évaluation.",
    "Library pages": "Pages de la bibliothèque",
    "Academic task": "Tâche académique",
    "Task:": "Tâche :",
    "Topic:": "Sujet :",
    "Student level:": "Niveau des étudiants :",
    "Audience:": "Public cible :",
    "Extra instructions:": "Instructions supplémentaires :",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.": "Enregistré localement comme copie de récupération. Le texte source collé n’est volontairement pas conservé dans les sauvegardes des tâches hors ligne.",
    "Offline draft pages": "Pages des brouillons hors ligne",
    "Back to settings": "Retour aux paramètres",
    "Your main academic field": "Votre domaine académique principal",
    "University or college": "Université ou établissement supérieur",
    "Your teaching interests and academic focus": "Vos intérêts pédagogiques et votre orientation académique",
    "Refresh this device": "Actualiser cet appareil",
    "Enable notifications on this device": "Activer les notifications sur cet appareil",
    "You are connected": "Vous êtes connecté",
    "You are currently offline": "Vous êtes actuellement hors ligne",
    "Read-only offline access is active. Sign in again when connected to sync changes.": "L’accès hors ligne en lecture seule est actif. Reconnectez-vous lorsque vous aurez Internet pour synchroniser les modifications.",
    "Your latest successful sync is stored on this device for offline reading.": "Votre dernière synchronisation réussie est enregistrée sur cet appareil pour une lecture hors ligne.",
    "Lecturer account": "Compte de l’enseignant",
    "Delete notification": "Supprimer la notification",
    "Enable notifications": "Activer les notifications",
    "credits": "crédits IA",
    "Welcome to LECTURENEX": "Bienvenue sur LECTURENEX",
    "Your academic work is ready": "Votre travail académique est prêt",
    "Payment confirmed": "Paiement confirmé",
    "Payment needs attention": "Le paiement nécessite votre attention",
    "Your subscription was renewed": "Votre abonnement a été renouvelé",
    "Your subscription has expired": "Votre abonnement a expiré",
    "Important account security update": "Mise à jour importante de la sécurité du compte",
    "Keep growing with LECTURENEX Pro": "Continuez à progresser avec LECTURENEX Pro",
    "A gentle academic reminder": "Un rappel académique bienveillant",
    "Your weekly LECTURENEX digest": "Votre récapitulatif hebdomadaire LECTURENEX",
    "LECTURENEX notification test": "Test de notification LECTURENEX",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.": "Votre espace de travail académique est prêt. Commencez par configurer un cours ou préparer votre prochaine ressource pédagogique.",
    "{document} has been generated and saved to My Library.": "{document} a été généré et enregistré dans Ma bibliothèque.",
    "Your {plan} payment has been confirmed.": "Le paiement de votre formule {plan} a été confirmé.",
    "We could not confirm your {plan} payment. Please review your billing details.": "Nous n’avons pas pu confirmer le paiement de votre formule {plan}. Veuillez vérifier vos informations de facturation.",
    "Your {plan} subscription has been renewed successfully.": "Votre abonnement à la formule {plan} a été renouvelé avec succès.",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.": "Votre abonnement à la formule {plan} a expiré. Consultez les formules et l’utilisation pour choisir celle qui vous convient.",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.": "Un changement important a eu lieu sur votre compte LECTURENEX. Vérifiez votre compte si vous ne reconnaissez pas cette activité.",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.": "Vous pouvez aller plus loin avec LECTURENEX. Découvrez Pro et les outils académiques avancés en préparation pour les enseignants.",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.": "Votre espace académique est prêt lorsque vous souhaitez reprendre votre préparation pédagogique.",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.": "Voici le récapitulatif hebdomadaire de votre espace académique. Ouvrez LECTURENEX pour consulter vos travaux récents.",
    "There is a new LECTURENEX improvement to explore.": "Une nouvelle amélioration de LECTURENEX est disponible.",
    "Your notification centre is connected. This is a test message.": "Votre centre de notifications est connecté. Ceci est un message de test.",
    "Preparing your private offline space…": "Préparation de votre espace hors ligne privé…",
    "What’s included in this update": "Contenu de cette mise à jour"
  },
  zh: {
    "Offline access supports reading your last-synced profile, courses and library, plus offline drafts. AI generation, cloud edits and account changes still require an internet connection.": "离线访问支持查看上次同步的个人资料、课程和资料库，以及离线草稿。AI 生成、云端编辑和账户更改仍需要互联网连接。",
    "Your cached profile, courses and library are kept in this browser on this device and are not encrypted by LECTURENEX. Sign out on shared devices; signing out clears those cached workspace items. Signing out also clears the offline drafts stored in this browser, so another person using the device cannot see them.": "缓存的个人资料、课程和资料库保存在此设备的此浏览器中，LECTURENEX 不会对其加密。请在共享设备上退出登录；退出登录会清除这些缓存的工作区内容，也会清除保存在此浏览器中的离线草稿，防止其他设备使用者查看。",
    "A LECTURENEX update": "LECTURENEX 更新",
    "A new LECTURENEX workspace release is available. Open your private owner workspace to review the latest improvements.": "LECTURENEX 工作区发布了新版本。打开专属所有者工作区，查看最新改进。",
    "LECTURENEX has been updated": "LECTURENEX 已更新",
    "A new LECTURENEX release is available. Open your academic workspace to explore the latest improvements.": "LECTURENEX 发布了新版本。打开你的学术工作区，了解最新改进。",
    "Stay updated with LECTURENEX": "及时了解 LECTURENEX 的最新动态",
    "Get important updates about your academic work and account, even when this tab is closed.": "即使关闭此标签页，也能接收有关学术工作和账户的重要更新。",
    "Enable": "启用",
    "Show welcome card": "显示欢迎卡片",
    "Show page tips again": "再次显示页面提示",
    "Course teaching resources and academic work.": "本课程的教学资源和学术工作。",
    "Course pages": "课程页面",
    "Common courses in": "常见课程领域：",
    "More document actions": "更多文档操作",
    "Document actions": "文档操作",
    "Turn this saved research into a structured lesson plan.": "将已保存的研究资料整理为结构化教案。",
    "Build from this course outline": "根据此课程大纲继续创建",
    "Use this outline to prepare a structured lesson plan.": "使用此大纲准备结构化教案。",
    "Continue your teaching workflow": "继续教学工作流程",
    "Expand this lesson plan into detailed lecture notes.": "将此教案扩展为详细讲义。",
    "Prepare an assessment": "准备测评",
    "Build assessment questions from these lecture notes.": "根据这些讲义创建测评题目。",
    "Complete the assessment": "完成测评",
    "Prepare a structured marking guide for this assessment.": "为此测评准备结构化评分指南。",
    "Library pages": "资料库页面",
    "Academic task": "学术任务",
    "Task:": "任务：",
    "Topic:": "主题：",
    "Student level:": "学生层级：",
    "Audience:": "目标对象：",
    "Extra instructions:": "补充说明：",
    "Saved locally as a recovery copy. Pasted source text is deliberately not stored in offline task backups.": "已在本地保存恢复副本。离线任务备份不会保存粘贴的源文本。",
    "Offline draft pages": "离线草稿页面",
    "Back to settings": "返回设置",
    "Your main academic field": "你的主要学术领域",
    "University or college": "大学或学院",
    "Your teaching interests and academic focus": "你的教学兴趣和学术方向",
    "Refresh this device": "刷新此设备",
    "Enable notifications on this device": "在此设备上启用通知",
    "You are connected": "已连接",
    "You are currently offline": "当前处于离线状态",
    "Read-only offline access is active. Sign in again when connected to sync changes.": "只读离线访问已启用。重新联网后请再次登录以同步更改。",
    "Your latest successful sync is stored on this device for offline reading.": "最近一次成功同步的数据已保存在此设备上，可供离线阅读。",
    "Lecturer account": "讲师账户",
    "Delete notification": "删除通知",
    "Enable notifications": "启用通知",
    "credits": "AI 积分",
    "Welcome to LECTURENEX": "欢迎使用 LECTURENEX",
    "Your academic work is ready": "你的学术内容已准备就绪",
    "Payment confirmed": "付款已确认",
    "Payment needs attention": "付款需要处理",
    "Your subscription was renewed": "你的订阅已续期",
    "Your subscription has expired": "你的订阅已到期",
    "Important account security update": "重要账户安全更新",
    "Keep growing with LECTURENEX Pro": "通过 LECTURENEX Pro 持续提升",
    "A gentle academic reminder": "学术工作温馨提醒",
    "Your weekly LECTURENEX digest": "你的 LECTURENEX 每周摘要",
    "LECTURENEX notification test": "LECTURENEX 通知测试",
    "Your academic workspace is ready. Start by setting up a course or preparing your next teaching resource.": "你的学术工作区已准备就绪。请先设置课程或准备下一份教学资源。",
    "{document} has been generated and saved to My Library.": "{document} 已生成并保存到我的资料库。",
    "Your {plan} payment has been confirmed.": "你的 {plan} 方案付款已确认。",
    "We could not confirm your {plan} payment. Please review your billing details.": "无法确认你的 {plan} 方案付款。请检查账单信息。",
    "Your {plan} subscription has been renewed successfully.": "你的 {plan} 方案已成功续订。",
    "Your {plan} subscription has expired. Review Plans & Usage to choose what works for you.": "你的 {plan} 方案已到期。请查看方案与用量，选择适合你的方案。",
    "There has been an important change to your LECTURENEX account. Review your account if you do not recognise this activity.": "你的 LECTURENEX 账户发生了重要变更。如果你不认识此活动，请检查账户。",
    "You have more room to do with LECTURENEX. Explore Pro to discover the advanced academic tools being prepared for lecturers.": "LECTURENEX 为你提供更多工作空间。了解 Pro，探索正在为教师准备的高级学术工具。",
    "Your academic workspace is ready whenever you want to continue your teaching preparation.": "无论何时继续备课，你的学术工作区都已准备就绪。",
    "Here is your weekly academic workspace summary. Open LECTURENEX to review your recent work.": "这是你的每周学术工作区摘要。打开 LECTURENEX 查看近期工作。",
    "There is a new LECTURENEX improvement to explore.": "LECTURENEX 有新的改进可供体验。",
    "Your notification centre is connected. This is a test message.": "通知中心已连接。这是一条测试消息。",
    "Preparing your private offline space…": "正在准备你的专属离线空间…",
    "What’s included in this update": "本次更新内容"
  }
};
for (const language of Object.keys(workspaceOfflineNotificationTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], workspaceOfflineNotificationTranslations[language]);
}


// Pro specialist studio and billing language pack.
const proStudioTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Assessment Marking Studio": "Cibiyar Tantance Ayyukan Jarabawa",
    "Course Alignment Checker": "Mai Duba Daidaiton Kwas",
    "Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.": "Tantance aikin ɗalibi bisa ƙa'idojin maki, ba da maki ga kowane ma'auni, sannan shirya shawarwarin gyara.",
    "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.": "Duba daidaiton sakamakon kwas, abubuwan koyarwa da tantancewa; gano gibi da hanyoyin ingantawa.",
    "Open Assessment Marking Studio": "Buɗe Cibiyar Tantance Ayyuka",
    "Open Course Alignment Checker": "Buɗe Mai Duba Daidaiton Kwas",
    "Included with Pro": "Yana cikin Pro",
    "PRO BILLING OPTIONS": "ZAƁUƁƁUKAN BIYAN KUƊIN PRO",
    "Choose a billing period": "Zaɓi lokacin biyan kuɗi",
    "Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.": "Farashin da aka tsara bisa yanki. Biyan dogon lokaci yana da rangwame; ba za a karɓi kuɗi ba sai an kunna biyan kuɗi mai tsaro.",
    "Monthly": "Na wata",
    "Quarterly": "Na watanni uku",
    "Half-yearly": "Na watanni shida",
    "Annually": "Na shekara",
    "billed every month": "ana biya kowane wata",
    "every 3 months": "kowane watanni 3",
    "every 6 months": "kowane watanni 6",
    "every 12 months": "kowane watanni 12",
    "Save 10%": "Ajiye 10%",
    "Save 15%": "Ajiye 15%",
    "Save 20%": "Ajiye 20%",
    "Standard price": "Farashi na yau da kullum",
    "Pro launch price proposal": "Shawarar farashin ƙaddamar da Pro",
    "₦6,000 / month · US$7 / month. Checkout is not active yet.": "₦6,000 / wata · US$7 / wata. Ba a kunna biyan kuɗi ba tukuna.",
    "Paid checkout is not active yet.": "Ba a kunna biyan kuɗi mai tsaro ba tukuna.",
    "Upgrade to Pro to use this specialist studio.": "Haɓaka zuwa Pro domin amfani da wannan kayan aiki na musamman.",
    "Pro account access is verified securely when the task starts.": "Ana tabbatar da damar asusun Pro cikin tsaro idan aka fara aiki."
  },
  ar: {
    "Assessment Marking Studio": "استوديو تصحيح التقييمات",
    "Course Alignment Checker": "مدقق مواءمة المقررات",
    "Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.": "قيّم إجابة الطالب وفق معايير التصحيح، وحدد درجات كل معيار، وأعد ملاحظات عملية قابلة للتنفيذ.",
    "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.": "راجع التوافق بين مخرجات المقرر ومحتوى التدريس والتقييم، وحدد الفجوات وفرص التحسين.",
    "Open Assessment Marking Studio": "افتح استوديو تصحيح التقييمات",
    "Open Course Alignment Checker": "افتح مدقق مواءمة المقررات",
    "Included with Pro": "متاح ضمن Pro",
    "PRO BILLING OPTIONS": "خيارات دفع Pro",
    "Choose a billing period": "اختر فترة الفوترة",
    "Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.": "أسعار إقليمية مقترحة. تتضمن الفترات الأطول خصماً مخططاً؛ ولن يتم تحصيل أي مبلغ قبل تفعيل الدفع الآمن.",
    "Monthly": "شهرياً",
    "Quarterly": "كل ثلاثة أشهر",
    "Half-yearly": "كل ستة أشهر",
    "Annually": "سنوياً",
    "billed every month": "تُدفع شهرياً",
    "every 3 months": "كل 3 أشهر",
    "every 6 months": "كل 6 أشهر",
    "every 12 months": "كل 12 شهراً",
    "Save 10%": "وفّر 10%",
    "Save 15%": "وفّر 15%",
    "Save 20%": "وفّر 20%",
    "Standard price": "السعر الأساسي",
    "Pro launch price proposal": "السعر المقترح لإطلاق Pro",
    "₦6,000 / month · US$7 / month. Checkout is not active yet.": "₦6,000 شهرياً · US$7 شهرياً. الدفع غير متاح بعد.",
    "Secure checkout is not active yet.": "لم يتم تفعيل الدفع بعد.",
    "Upgrade to Pro to use this specialist studio.": "قم بالترقية إلى Pro لاستخدام هذه الأداة المتخصصة.",
    "Pro account access is verified securely when the task starts.": "يتم التحقق من صلاحية حساب Pro بأمان عند بدء المهمة."
  },
  es: {
    "Assessment Marking Studio": "Estudio de corrección de evaluaciones",
    "Course Alignment Checker": "Verificador de alineación del curso",
    "Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.": "Evalúa la entrega del estudiante según tus criterios, asigna puntuaciones por criterio y prepara comentarios útiles.",
    "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.": "Revisa la alineación entre los resultados del curso, los contenidos docentes y las evaluaciones; identifica brechas y oportunidades de mejora.",
    "Open Assessment Marking Studio": "Abrir estudio de corrección",
    "Open Course Alignment Checker": "Abrir verificador de alineación",
    "Included with Pro": "Incluido en Pro",
    "PRO BILLING OPTIONS": "OPCIONES DE PAGO PRO",
    "Choose a billing period": "Elige un periodo de facturación",
    "Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.": "Precios regionales propuestos. Los compromisos más largos incluyen un descuento previsto; no se cobrará nada hasta activar el pago seguro.",
    "Monthly": "Mensual",
    "Quarterly": "Trimestral",
    "Half-yearly": "Semestral",
    "Annually": "Anual",
    "billed every month": "facturado cada mes",
    "every 3 months": "cada 3 meses",
    "every 6 months": "cada 6 meses",
    "every 12 months": "cada 12 meses",
    "Save 10%": "Ahorra 10%",
    "Save 15%": "Ahorra 15%",
    "Save 20%": "Ahorra 20%",
    "Standard price": "Precio estándar",
    "Pro launch price proposal": "Precio propuesto de lanzamiento Pro",
    "₦6,000 / month · US$7 / month. Checkout is not active yet.": "₦6,000 / mes · US$7 / mes. El pago aún no está disponible.",
    "Secure checkout is not active yet.": "El pago aún no está disponible.",
    "Upgrade to Pro to use this specialist studio.": "Pásate a Pro para usar este estudio especializado.",
    "Pro account access is verified securely when the task starts.": "El acceso a Pro se verifica de forma segura al iniciar la tarea."
  },
  fr: {
    "Assessment Marking Studio": "Atelier de correction des évaluations",
    "Course Alignment Checker": "Vérificateur d’alignement des cours",
    "Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.": "Évaluez le travail d’un étudiant selon vos critères, attribuez une note par critère et préparez des commentaires concrets.",
    "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.": "Vérifiez l’alignement entre les résultats du cours, les contenus enseignés et les évaluations ; repérez les lacunes et les possibilités d’amélioration.",
    "Open Assessment Marking Studio": "Ouvrir l’atelier de correction",
    "Open Course Alignment Checker": "Ouvrir le vérificateur d’alignement",
    "Included with Pro": "Inclus avec Pro",
    "PRO BILLING OPTIONS": "OPTIONS DE FACTURATION PRO",
    "Choose a billing period": "Choisissez une période de facturation",
    "Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.": "Tarifs régionaux proposés. Les engagements plus longs bénéficient d’une remise prévue ; aucun paiement ne sera prélevé avant l’activation du paiement sécurisé.",
    "Monthly": "Mensuel",
    "Quarterly": "Trimestriel",
    "Half-yearly": "Semestriel",
    "Annually": "Annuel",
    "billed every month": "facturé chaque mois",
    "every 3 months": "tous les 3 mois",
    "every 6 months": "tous les 6 mois",
    "every 12 months": "tous les 12 mois",
    "Save 10%": "Économisez 10 %",
    "Save 15%": "Économisez 15 %",
    "Save 20%": "Économisez 20 %",
    "Standard price": "Prix standard",
    "Pro launch price proposal": "Tarif de lancement Pro proposé",
    "₦6,000 / month · US$7 / month. Checkout is not active yet.": "₦6,000 / mois · US$7 / mois. Le paiement n’est pas encore activé.",
    "Secure checkout is not active yet.": "Le paiement n’est pas encore activé.",
    "Upgrade to Pro to use this specialist studio.": "Passez à Pro pour utiliser cet atelier spécialisé.",
    "Pro account access is verified securely when the task starts.": "L’accès au compte Pro est vérifié de manière sécurisée au démarrage de la tâche."
  },
  zh: {
    "Assessment Marking Studio": "评估评分工作室",
    "Course Alignment Checker": "课程目标对齐检查器",
    "Evaluate a student submission against your marking criteria, award criterion-level marks and prepare actionable feedback.": "根据评分标准评估学生提交的作业，逐项给分并提供可执行的反馈。",
    "Review alignment between course outcomes, teaching content and assessment coverage; identify gaps and improvement opportunities.": "检查课程成果、教学内容和评估覆盖范围之间的一致性，找出缺口和改进机会。",
    "Open Assessment Marking Studio": "打开评估评分工作室",
    "Open Course Alignment Checker": "打开课程目标对齐检查器",
    "Included with Pro": "Pro 专属功能",
    "PRO BILLING OPTIONS": "PRO 付费选项",
    "Choose a billing period": "选择计费周期",
    "Proposed regional pricing. Longer commitments include a planned discount; no payment is taken until secure checkout is enabled.": "拟议的地区定价。较长期限计划提供折扣；安全结账启用前不会收取费用。",
    "Monthly": "按月",
    "Quarterly": "按季度",
    "Half-yearly": "半年",
    "Annually": "按年",
    "billed every month": "每月付款",
    "every 3 months": "每 3 个月",
    "every 6 months": "每 6 个月",
    "every 12 months": "每 12 个月",
    "Save 10%": "节省 10%",
    "Save 15%": "节省 15%",
    "Save 20%": "节省 20%",
    "Standard price": "标准价格",
    "Pro launch price proposal": "Pro 拟议上线价格",
    "₦6,000 / month · US$7 / month. Checkout is not active yet.": "₦6,000 / 月 · US$7 / 月。付款功能尚未启用。",
    "Secure checkout is not active yet.": "付费结账尚未启用。",
    "Upgrade to Pro to use this specialist studio.": "升级到 Pro 以使用此专业工作室。",
    "Pro account access is verified securely when the task starts.": "任务开始时会安全验证 Pro 账户权限。"
  }
};
for (const language of Object.keys(proStudioTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioTranslations[language]);
}

const proStudioFormTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Assessment brief, marking rubric and student submission": "Bayanin jarrabawa, ƙa'idojin maki da aikin ɗalibi",
    "Course specification, learning outcomes and assessment details": "Bayanin kwas, sakamakon koyo da cikakkun bayanan tantancewa",
    "Required for a useful review": "Ana buƙatar wannan domin ingantaccen bincike",
    "Paste the assessment question, marking rubric, and the student's answer or submission. Remove personal student identifiers before submitting.": "Manna tambayar jarrabawa, ƙa'idojin maki da amsar ɗalibi ko aikinsa. Cire bayanan da za su iya gane ɗalibin kafin aikawa.",
    "Paste the official course specification, learning outcomes, weekly topics, teaching activities and assessment methods you want checked for alignment.": "Manna takardar bayanin kwas, sakamakon koyo, batutuwan mako-mako, ayyukan koyarwa da hanyoyin tantancewa da kake son a duba daidaitonsu.",
    "PRO SPECIALIST WORKSPACE": "WURIN AIKI NA MUSAMMAN NA PRO"
  },
  ar: {
    "Assessment brief, marking rubric and student submission": "وصف التقييم ومعايير التصحيح وإجابة الطالب",
    "Course specification, learning outcomes and assessment details": "مواصفات المقرر ومخرجات التعلم وتفاصيل التقييم",
    "Required for a useful review": "مطلوب لإجراء مراجعة مفيدة",
    "Paste the assessment question, marking rubric, and the student's answer or submission. Remove personal student identifiers before submitting.": "الصق سؤال التقييم ومعايير التصحيح وإجابة الطالب أو عمله. احذف أي بيانات شخصية تحدد هوية الطالب قبل الإرسال.",
    "Paste the official course specification, learning outcomes, weekly topics, teaching activities and assessment methods you want checked for alignment.": "الصق مواصفات المقرر الرسمية ومخرجات التعلم والموضوعات الأسبوعية وأنشطة التدريس وطرق التقييم التي تريد فحص مواءمتها.",
    "PRO SPECIALIST WORKSPACE": "مساحة العمل المتخصصة PRO"
  },
  es: {
    "Assessment brief, marking rubric and student submission": "Enunciado, rúbrica de calificación y entrega del estudiante",
    "Course specification, learning outcomes and assessment details": "Especificación del curso, resultados de aprendizaje y detalles de evaluación",
    "Required for a useful review": "Necesario para una revisión útil",
    "Paste the assessment question, marking rubric, and the student's answer or submission. Remove personal student identifiers before submitting.": "Pega la pregunta de evaluación, la rúbrica y la respuesta o entrega del estudiante. Elimina los datos personales que identifiquen al estudiante antes de enviarla.",
    "Paste the official course specification, learning outcomes, weekly topics, teaching activities and assessment methods you want checked for alignment.": "Pega la especificación oficial del curso, los resultados de aprendizaje, los temas semanales, las actividades docentes y los métodos de evaluación que deseas comprobar.",
    "PRO SPECIALIST WORKSPACE": "ESPACIO DE TRABAJO ESPECIALIZADO PRO"
  },
  fr: {
    "Assessment brief, marking rubric and student submission": "Sujet d’évaluation, barème et travail de l’étudiant",
    "Course specification, learning outcomes and assessment details": "Descriptif du cours, acquis d’apprentissage et détails des évaluations",
    "Required for a useful review": "Nécessaire pour une analyse utile",
    "Paste the assessment question, marking rubric, and the student's answer or submission. Remove personal student identifiers before submitting.": "Collez la question d’évaluation, le barème et la réponse ou le travail de l’étudiant. Supprimez les informations personnelles permettant de l’identifier avant l’envoi.",
    "Paste the official course specification, learning outcomes, weekly topics, teaching activities and assessment methods you want checked for alignment.": "Collez le descriptif officiel du cours, les acquis d’apprentissage, les thèmes hebdomadaires, les activités pédagogiques et les méthodes d’évaluation à vérifier.",
    "PRO SPECIALIST WORKSPACE": "ESPACE DE TRAVAIL SPÉCIALISÉ PRO"
  },
  zh: {
    "Assessment brief, marking rubric and student submission": "评估题目、评分标准和学生提交内容",
    "Course specification, learning outcomes and assessment details": "课程说明、学习成果和评估详情",
    "Required for a useful review": "为了获得有效审查，此项为必填",
    "Paste the assessment question, marking rubric, and the student's answer or submission. Remove personal student identifiers before submitting.": "粘贴评估题目、评分标准以及学生的答案或作业。提交前请删除可识别学生身份的个人信息。",
    "Paste the official course specification, learning outcomes, weekly topics, teaching activities and assessment methods you want checked for alignment.": "粘贴官方课程说明、学习成果、每周主题、教学活动和需要检查一致性的评估方法。",
    "PRO SPECIALIST WORKSPACE": "PRO 专业工作区"
  }
};
for (const language of Object.keys(proStudioFormTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioFormTranslations[language]);
}

const proStudioPrivacyTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "For student privacy, assessment submissions are not stored in local offline drafts. Completed marking reports are saved to your private library.": "Domin kare sirrin ɗalibai, ba a adana ayyukan tantancewa a cikin daftarin da ba ya kan layi. Ana adana rahoton tantancewa da aka kammala a cikin ɗakin karatu naka na sirri.",
    "Course materials are not stored in local offline drafts. Completed alignment audits are saved to your private library.": "Ba a adana kayan kwas a cikin daftarin da ba ya kan layi. Ana adana binciken daidaito da aka kammala a ɗakin karatu naka na sirri."
  },
  ar: {
    "For student privacy, assessment submissions are not stored in local offline drafts. Completed marking reports are saved to your private library.": "لحماية خصوصية الطلاب، لا تُحفظ إجابات التقييم في المسودات المحلية دون اتصال. تُحفظ تقارير التصحيح المكتملة في مكتبتك الخاصة.",
    "Course materials are not stored in local offline drafts. Completed alignment audits are saved to your private library.": "لا تُحفظ مواد المقرر في المسودات المحلية دون اتصال. تُحفظ عمليات تدقيق المواءمة المكتملة في مكتبتك الخاصة."
  },
  es: {
    "For student privacy, assessment submissions are not stored in local offline drafts. Completed marking reports are saved to your private library.": "Para proteger la privacidad del estudiante, las entregas de evaluación no se guardan en borradores locales sin conexión. Los informes de corrección finalizados se guardan en tu biblioteca privada.",
    "Course materials are not stored in local offline drafts. Completed alignment audits are saved to your private library.": "Los materiales del curso no se guardan en borradores locales sin conexión. Las auditorías de alineación completadas se guardan en tu biblioteca privada."
  },
  fr: {
    "For student privacy, assessment submissions are not stored in local offline drafts. Completed marking reports are saved to your private library.": "Pour protéger la confidentialité des étudiants, les copies d’évaluation ne sont pas enregistrées dans les brouillons hors ligne locaux. Les rapports de correction terminés sont enregistrés dans votre bibliothèque privée.",
    "Course materials are not stored in local offline drafts. Completed alignment audits are saved to your private library.": "Les supports du cours ne sont pas enregistrés dans les brouillons locaux hors ligne. Les audits d’alignement terminés sont enregistrés dans votre bibliothèque privée."
  },
  zh: {
    "For student privacy, assessment submissions are not stored in local offline drafts. Completed marking reports are saved to your private library.": "为保护学生隐私，评估提交内容不会保存在本地离线草稿中。完成的评分报告会保存到你的私人资料库。",
    "Course materials are not stored in local offline drafts. Completed alignment audits are saved to your private library.": "课程资料不会保存在本地离线草稿中。完成的对齐审查会保存到你的私人资料库。"
  }
};
for (const language of Object.keys(proStudioPrivacyTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioPrivacyTranslations[language]);
}

const proStudioCheckoutTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Upgrade to Pro": "Haɓaka zuwa Pro",
    "These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.": "Waɗannan farashin shawarwari ne don tsarawa da nunawa. Dole ne a tabbatar da tsarin biyan kuɗi, kuɗaɗe, sabuntawa, rasit, mayar da kuɗi da soke biyan kuɗi kafin karɓar kuɗi."
  },
  ar: {
    "Upgrade to Pro": "الترقية إلى Pro",
    "These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.": "هذه أسعار مقترحة للتخطيط والعرض. يجب إعداد مزود الدفع والعملات والتجديدات والإيصالات والمبالغ المستردة والإلغاء والتحقق منها قبل قبول المدفوعات."
  },
  es: {
    "Upgrade to Pro": "Actualizar a Pro",
    "These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.": "Estos precios son propuestas para planificación y visualización. Deben configurarse y verificarse el proveedor de pagos, las divisas, las renovaciones, los recibos, los reembolsos y las cancelaciones antes de aceptar pagos."
  },
  fr: {
    "Upgrade to Pro": "Passer à Pro",
    "These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.": "Ces tarifs sont proposés à titre indicatif. Le prestataire de paiement, les devises, les renouvellements, les reçus, les remboursements et les annulations doivent être configurés et vérifiés avant d’accepter des paiements."
  },
  zh: {
    "Upgrade to Pro": "升级到 Pro",
    "These are proposed prices for planning and display. Payment provider setup, currency handling, renewals, receipts, refunds and cancellation controls must be verified before accepting payment.": "这些价格目前仅供规划和展示。接受付款前，必须配置并验证支付服务商、货币处理、续订、收据、退款和取消流程。"
  }
};
for (const language of Object.keys(proStudioCheckoutTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioCheckoutTranslations[language]);
}

const proStudioEditionTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: { "Specialist reports are prepared for lecturer review.": "Ana shirya rahotannin kayan aikin musamman domin malami ya duba su." },
  ar: { "Specialist reports are prepared for lecturer review.": "تُعد تقارير الأدوات المتخصصة لمراجعة المحاضر." },
  es: { "Specialist reports are prepared for lecturer review.": "Los informes especializados se preparan para que el docente los revise." },
  fr: { "Specialist reports are prepared for lecturer review.": "Les rapports spécialisés sont préparés pour être examinés par l’enseignant." },
  zh: { "Specialist reports are prepared for lecturer review.": "专业报告将供讲师审核。" }
};
for (const language of Object.keys(proStudioEditionTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioEditionTranslations[language]);
}

const notificationReleaseTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "LECTURENEX UPDATE": "SABUNTAWAR LECTURENEX",
    "LECTURENEX has been updated": "An sabunta LECTURENEX",
    "LECTURENEX has been updated. The latest improvements are now available in your academic workspace.": "An sabunta LECTURENEX. Sabbin gyare-gyare yanzu suna samuwa a cikin wurin aikinka na ilimi."
  },
  ar: {
    "LECTURENEX UPDATE": "تحديث LECTURENEX",
    "LECTURENEX has been updated": "تم تحديث LECTURENEX",
    "LECTURENEX has been updated. The latest improvements are now available in your academic workspace.": "تم تحديث LECTURENEX. أصبحت أحدث التحسينات متاحة الآن في مساحة عملك الأكاديمية."
  },
  es: {
    "LECTURENEX UPDATE": "ACTUALIZACIÓN DE LECTURENEX",
    "LECTURENEX has been updated": "LECTURENEX se ha actualizado",
    "LECTURENEX has been updated. The latest improvements are now available in your academic workspace.": "LECTURENEX se ha actualizado. Las últimas mejoras ya están disponibles en tu espacio de trabajo académico."
  },
  fr: {
    "LECTURENEX UPDATE": "MISE À JOUR DE LECTURENEX",
    "LECTURENEX has been updated": "LECTURENEX a été mis à jour",
    "LECTURENEX has been updated. The latest improvements are now available in your academic workspace.": "LECTURENEX a été mis à jour. Les dernières améliorations sont désormais disponibles dans votre espace de travail académique."
  },
  zh: {
    "LECTURENEX UPDATE": "LECTURENEX 更新",
    "LECTURENEX has been updated": "LECTURENEX 已更新",
    "LECTURENEX has been updated. The latest improvements are now available in your academic workspace.": "LECTURENEX 已更新。最新改进现已在你的学术工作区中提供。"
  }
};
for (const language of Object.keys(notificationReleaseTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], notificationReleaseTranslations[language]);
}

const proStudioCreateTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "PRO ACADEMIC AUTOMATION": "INGANTACCEN AIKIN ILIMI NA PRO",
    "Specialist studios": "Dakunan aiki na musamman",
    "Run deeper academic reviews directly from Create.": "Yi zurfafa bitar ilimi kai tsaye daga Create.",
    "Mark against your rubric, review criterion-level scores and prepare individual feedback.": "Yi marking bisa rubric ɗinka, duba maki na kowane ma'auni, sannan shirya ra'ayi ga kowane ɗalibi.",
    "Map outcomes to teaching and assessment, expose coverage gaps and get a practical action plan.": "Haɗa sakamakon koyo da koyarwa da tantancewa, gano gibi, sannan sami tsarin gyara mai amfani.",
    "Start marking review": "Fara bitar marking",
    "Pro · Unlock studio": "Pro · Buɗe ɗakin aiki",
    "Start alignment audit": "Fara binciken daidaito",
    "Your reports are saved to My Library. Lecturer approval remains the final academic decision.": "Ana adana rahotanninka a My Library. Malami ne ke da alhakin yanke hukuncin ilimi na ƙarshe.",
    "Back to all Create tools": "Komawa duk kayan aikin Create",
    "Assessment marking report completed and saved to My Library.": "An kammala rahoton marking kuma an adana shi a My Library.",
    "Course alignment audit completed and saved to My Library.": "An kammala binciken daidaiton kwas kuma an adana shi a My Library."
  },
  ar: {
    "PRO ACADEMIC AUTOMATION": "الأتمتة الأكاديمية الاحترافية",
    "Specialist studios": "استوديوهات متخصصة",
    "Run deeper academic reviews directly from Create.": "نفّذ مراجعات أكاديمية متعمقة مباشرة من قسم الإنشاء.",
    "Mark against your rubric, review criterion-level scores and prepare individual feedback.": "صحّح وفق سلم التقييم، وراجع درجات كل معيار، وأعد ملاحظات فردية.",
    "Map outcomes to teaching and assessment, expose coverage gaps and get a practical action plan.": "اربط مخرجات التعلم بالتدريس والتقييم، واكشف فجوات التغطية، واحصل على خطة عمل عملية.",
    "Start marking review": "ابدأ مراجعة التصحيح",
    "Pro · Unlock studio": "Pro · افتح الاستوديو",
    "Start alignment audit": "ابدأ تدقيق المواءمة",
    "Your reports are saved to My Library. Lecturer approval remains the final academic decision.": "تُحفظ تقاريرك في مكتبتي. وتبقى موافقة المحاضر هي القرار الأكاديمي النهائي.",
    "Back to all Create tools": "العودة إلى جميع أدوات الإنشاء",
    "Assessment marking report completed and saved to My Library.": "اكتمل تقرير تصحيح التقييم وحُفظ في مكتبتي.",
    "Course alignment audit completed and saved to My Library.": "اكتمل تدقيق مواءمة المقرر وحُفظ في مكتبتي."
  },
  es: {
    "PRO ACADEMIC AUTOMATION": "AUTOMATIZACIÓN ACADÉMICA PRO",
    "Specialist studios": "Estudios especializados",
    "Run deeper academic reviews directly from Create.": "Realiza revisiones académicas más profundas directamente desde Crear.",
    "Mark against your rubric, review criterion-level scores and prepare individual feedback.": "Califica según tu rúbrica, revisa las puntuaciones por criterio y prepara comentarios individuales.",
    "Map outcomes to teaching and assessment, expose coverage gaps and get a practical action plan.": "Relaciona los resultados con la enseñanza y la evaluación, detecta brechas y obtén un plan de acción práctico.",
    "Start marking review": "Iniciar revisión de calificación",
    "Pro · Unlock studio": "Pro · Desbloquear estudio",
    "Start alignment audit": "Iniciar auditoría de alineación",
    "Your reports are saved to My Library. Lecturer approval remains the final academic decision.": "Tus informes se guardan en Mi biblioteca. La aprobación final sigue correspondiendo al docente.",
    "Back to all Create tools": "Volver a todas las herramientas de Crear",
    "Assessment marking report completed and saved to My Library.": "El informe de corrección se completó y se guardó en Mi biblioteca.",
    "Course alignment audit completed and saved to My Library.": "La auditoría de alineación del curso se completó y se guardó en Mi biblioteca."
  },
  fr: {
    "PRO ACADEMIC AUTOMATION": "AUTOMATISATION ACADÉMIQUE PRO",
    "Specialist studios": "Studios spécialisés",
    "Run deeper academic reviews directly from Create.": "Effectuez des analyses académiques approfondies directement depuis Créer.",
    "Mark against your rubric, review criterion-level scores and prepare individual feedback.": "Évaluez selon votre barème, examinez les notes par critère et préparez des commentaires individuels.",
    "Map outcomes to teaching and assessment, expose coverage gaps and get a practical action plan.": "Reliez les acquis aux enseignements et aux évaluations, repérez les lacunes et obtenez un plan d’action concret.",
    "Start marking review": "Lancer la correction",
    "Pro · Unlock studio": "Pro · Débloquer le studio",
    "Start alignment audit": "Lancer l’audit d’alignement",
    "Your reports are saved to My Library. Lecturer approval remains the final academic decision.": "Vos rapports sont enregistrés dans Ma bibliothèque. L’enseignant conserve la décision académique finale.",
    "Back to all Create tools": "Retour à tous les outils de création",
    "Assessment marking report completed and saved to My Library.": "Le rapport de correction est terminé et enregistré dans Ma bibliothèque.",
    "Course alignment audit completed and saved to My Library.": "L’audit d’alignement du cours est terminé et enregistré dans Ma bibliothèque."
  },
  zh: {
    "PRO ACADEMIC AUTOMATION": "PRO 学术自动化",
    "Specialist studios": "专业工作室",
    "Run deeper academic reviews directly from Create.": "直接在创建页面开展更深入的学术审查。",
    "Mark against your rubric, review criterion-level scores and prepare individual feedback.": "依据评分标准评分，检查各项标准得分，并准备个性化反馈。",
    "Map outcomes to teaching and assessment, expose coverage gaps and get a practical action plan.": "将学习成果与教学及评估对应，发现覆盖缺口，并获得可执行的改进计划。",
    "Start marking review": "开始评分审阅",
    "Pro · Unlock studio": "Pro · 解锁工作室",
    "Start alignment audit": "开始课程对齐审查",
    "Your reports are saved to My Library. Lecturer approval remains the final academic decision.": "报告将保存到我的资料库。最终学术决定仍由讲师作出。",
    "Back to all Create tools": "返回所有创建工具",
    "Assessment marking report completed and saved to My Library.": "评分报告已完成并保存到我的资料库。",
    "Course alignment audit completed and saved to My Library.": "课程对齐审查已完成并保存到我的资料库。"
  }
};
for (const language of Object.keys(proStudioCreateTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioCreateTranslations[language]);
}

const systemIntegrationTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Specialist academic tools": "Kayan aikin ilimi na musamman",
    "Need more advanced academic tools?": "Kana buƙatar ƙarin kayan aikin ilimi?",
    "Explore specialist workflows for marking, course alignment and teaching preparation.": "Duba hanyoyin tantancewa, daidaita kwas da shirya koyarwa.",
    "Open Pro tools": "Buɗe kayan aikin Pro",
    "View Pro tools": "Duba kayan aikin Pro",
    "Choose a focused tool. LECTURENEX guides the work and keeps the final decision with you.": "Zaɓi kayan aiki. LECTURENEX zai jagorance ka, amma kai ne za ka yanke hukunci na ƙarshe.",
    "Review student work against your rubric and prepare marks for your approval.": "Duba aikin ɗalibi bisa rubric ɗinka, sannan shirya maki don amincewarka.",
    "Check course outcomes against teaching and assessment coverage, then identify gaps.": "Kwatanta sakamakon kwas da koyarwa da tantancewa, sannan gano gibi.",
    "Build a lecturer-reviewed teaching pack from one course.": "Ƙirƙiri kayan koyarwa daga kwas guda don malami ya duba.",
    "Open tool": "Buɗe kayan aiki",
    "Start workflow": "Fara tsarin aiki",
    "Included with Pro": "Yana cikin Pro",
    "Upgrade to unlock the specialist tools and expanded academic workspace.": "Haɓaka zuwa Pro don buɗe kayan aikin musamman da faɗaɗa wurin aikin ilimi.",
    "View Pro plans": "Duba tsare-tsaren Pro",
    "YOUR PRO TOOL GUIDE": "JAGORAR KAYAN AIKIN PRO",
    "Skip": "Tsallake",
    "Previous": "Na baya",
    "Next": "Na gaba",
    "Finish guide": "Kammala jagora",
    "Replay guide": "Sake kunna jagora",
    "Your marking workspace": "Wurin aikin tantancewa",
    "Prepare a lecturer-reviewed marking report. AI suggestions are not final grades.": "Shirya rahoton tantancewa don malami ya duba. Shawarar AI ba ita ce maki na ƙarshe ba.",
    "Choose the course": "Zaɓi kwas",
    "Select a course to keep this work connected to your workspace. You can continue without one.": "Zaɓi kwas don haɗa aikin da wurin aikinka. Za ka iya ci gaba ba tare da shi ba.",
    "Describe the submission": "Bayyana aikin ɗalibi",
    "Name the assignment. Add the student response and rubric in source materials or extra instructions.": "Rubuta sunan aiki. Ƙara amsar ɗalibi da rubric a kayan tushe ko ƙarin umarni.",
    "Generate and review": "Ƙirƙira kuma duba",
    "Review every criterion, mark and feedback suggestion before using or sharing the result.": "Duba kowane ma'auni, maki da shawarar ra'ayi kafin amfani ko rabawa.",
    "Your alignment workspace": "Wurin duba daidaito",
    "Compare course outcomes with the teaching and assessment evidence you provide. This is not an accreditation certification.": "Kwatanta sakamakon kwas da shaidar koyarwa da tantancewa da ka bayar. Wannan ba takardar shaidar amincewa ba ce.",
    "Identify the course": "Gano kwas",
    "Enter the course title or curriculum area. Add the syllabus and teaching evidence in source materials.": "Shigar da sunan kwas ko fannin manhaja. Ƙara syllabus da shaidar koyarwa a kayan tushe.",
    "Review the findings": "Duba sakamakon",
    "Inspect the evidence and gaps in the report, then decide which improvements to adopt.": "Duba shaidu da gibi a rahoton, sannan zaɓi gyare-gyaren da za ka yi."
  },
  ar: {
    "Specialist academic tools": "أدوات أكاديمية متخصصة",
    "Need more advanced academic tools?": "هل تحتاج إلى أدوات أكاديمية أكثر تقدماً؟",
    "Explore specialist workflows for marking, course alignment and teaching preparation.": "استكشف مسارات التصحيح ومواءمة المقررات وإعداد التدريس.",
    "Open Pro tools": "افتح أدوات Pro",
    "View Pro tools": "عرض أدوات Pro",
    "Choose a focused tool. LECTURENEX guides the work and keeps the final decision with you.": "اختر أداة محددة. يرشدك LECTURENEX وتبقى القرارات النهائية بيدك.",
    "Review student work against your rubric and prepare marks for your approval.": "راجع عمل الطالب وفق سلم التقييم وجهّز الدرجات لموافقتك.",
    "Check course outcomes against teaching and assessment coverage, then identify gaps.": "قارن مخرجات المقرر بتغطية التدريس والتقييم وحدد الفجوات.",
    "Build a lecturer-reviewed teaching pack from one course.": "أنشئ حزمة تدريس من مقرر واحد لمراجعتها من المحاضر.",
    "Open tool": "فتح الأداة",
    "Start workflow": "بدء سير العمل",
    "Included with Pro": "متاح مع Pro",
    "Upgrade to unlock the specialist tools and expanded academic workspace.": "قم بالترقية لفتح الأدوات المتخصصة ومساحة العمل الأكاديمية الموسعة.",
    "View Pro plans": "عرض خطط Pro",
    "YOUR PRO TOOL GUIDE": "دليل أدوات Pro",
    "Skip": "تخطي",
    "Previous": "السابق",
    "Next": "التالي",
    "Finish guide": "إنهاء الدليل",
    "Replay guide": "إعادة الدليل",
    "Your marking workspace": "مساحة التصحيح",
    "Prepare a lecturer-reviewed marking report. AI suggestions are not final grades.": "أعد تقرير تصحيح لمراجعة المحاضر. اقتراحات الذكاء الاصطناعي ليست درجات نهائية.",
    "Choose the course": "اختر المقرر",
    "Select a course to keep this work connected to your workspace. You can continue without one.": "اختر مقرراً لربط العمل بمساحة عملك. يمكنك المتابعة دون اختيار مقرر.",
    "Describe the submission": "صف العمل المقدّم",
    "Name the assignment. Add the student response and rubric in source materials or extra instructions.": "اكتب اسم الواجب. أضف إجابة الطالب وسلم التقييم ضمن المواد المصدرية أو التعليمات الإضافية.",
    "Generate and review": "أنشئ وراجع",
    "Review every criterion, mark and feedback suggestion before using or sharing the result.": "راجع كل معيار ودرجة ومقترح ملاحظات قبل استخدام النتيجة أو مشاركتها.",
    "Your alignment workspace": "مساحة مواءمة المقرر",
    "Compare course outcomes with the teaching and assessment evidence you provide. This is not an accreditation certification.": "قارن مخرجات المقرر بأدلة التدريس والتقييم التي تقدمها. هذا ليس اعتماداً أكاديمياً.",
    "Identify the course": "حدد المقرر",
    "Enter the course title or curriculum area. Add the syllabus and teaching evidence in source materials.": "أدخل اسم المقرر أو مجال المنهج. أضف توصيف المقرر وأدلة التدريس ضمن المواد المصدرية.",
    "Review the findings": "راجع النتائج",
    "Inspect the evidence and gaps in the report, then decide which improvements to adopt.": "افحص الأدلة والفجوات في التقرير ثم حدد التحسينات التي ستعتمدها."
  },
  es: {
    "Specialist academic tools": "Herramientas académicas especializadas",
    "Need more advanced academic tools?": "¿Necesitas herramientas académicas más avanzadas?",
    "Explore specialist workflows for marking, course alignment and teaching preparation.": "Explora flujos especializados para calificar, alinear cursos y preparar clases.",
    "Open Pro tools": "Abrir herramientas Pro",
    "View Pro tools": "Ver herramientas Pro",
    "Choose a focused tool. LECTURENEX guides the work and keeps the final decision with you.": "Elige una herramienta concreta. LECTURENEX te guía y la decisión final sigue siendo tuya.",
    "Review student work against your rubric and prepare marks for your approval.": "Revisa el trabajo del estudiante con tu rúbrica y prepara notas para tu aprobación.",
    "Check course outcomes against teaching and assessment coverage, then identify gaps.": "Compara los resultados del curso con la cobertura docente y de evaluación, y detecta brechas.",
    "Build a lecturer-reviewed teaching pack from one course.": "Prepara un paquete docente revisado por el profesor a partir de un curso.",
    "Open tool": "Abrir herramienta",
    "Start workflow": "Iniciar flujo",
    "Included with Pro": "Incluido con Pro",
    "Upgrade to unlock the specialist tools and expanded academic workspace.": "Actualiza para desbloquear las herramientas especializadas y ampliar tu espacio académico.",
    "View Pro plans": "Ver planes Pro",
    "YOUR PRO TOOL GUIDE": "GUÍA DE HERRAMIENTAS PRO",
    "Skip": "Omitir",
    "Previous": "Anterior",
    "Next": "Siguiente",
    "Finish guide": "Finalizar guía",
    "Replay guide": "Repetir guía",
    "Your marking workspace": "Tu espacio de calificación",
    "Prepare a lecturer-reviewed marking report. AI suggestions are not final grades.": "Prepara un informe de calificación para revisión docente. Las sugerencias de IA no son notas finales.",
    "Choose the course": "Elige el curso",
    "Select a course to keep this work connected to your workspace. You can continue without one.": "Selecciona un curso para vincular este trabajo a tu espacio. Puedes continuar sin uno.",
    "Describe the submission": "Describe la entrega",
    "Name the assignment. Add the student response and rubric in source materials or extra instructions.": "Indica el nombre de la tarea. Añade la respuesta del estudiante y la rúbrica en los materiales o instrucciones.",
    "Generate and review": "Generar y revisar",
    "Review every criterion, mark and feedback suggestion before using or sharing the result.": "Revisa cada criterio, nota y sugerencia antes de usar o compartir el resultado.",
    "Your alignment workspace": "Tu espacio de alineación",
    "Compare course outcomes with the teaching and assessment evidence you provide. This is not an accreditation certification.": "Compara los resultados del curso con las pruebas docentes y de evaluación que aportes. No es una certificación de acreditación.",
    "Identify the course": "Identifica el curso",
    "Enter the course title or curriculum area. Add the syllabus and teaching evidence in source materials.": "Introduce el título del curso o área curricular. Añade el programa y las pruebas docentes en los materiales.",
    "Review the findings": "Revisa los resultados",
    "Inspect the evidence and gaps in the report, then decide which improvements to adopt.": "Examina las pruebas y brechas del informe y decide qué mejoras adoptar."
  },
  fr: {
    "Specialist academic tools": "Outils académiques spécialisés",
    "Need more advanced academic tools?": "Besoin d’outils académiques plus avancés ?",
    "Explore specialist workflows for marking, course alignment and teaching preparation.": "Découvrez des parcours spécialisés pour la correction, l’alignement des cours et la préparation des enseignements.",
    "Open Pro tools": "Ouvrir les outils Pro",
    "View Pro tools": "Voir les outils Pro",
    "Choose a focused tool. LECTURENEX guides the work and keeps the final decision with you.": "Choisissez un outil ciblé. LECTURENEX vous guide et vous gardez la décision finale.",
    "Review student work against your rubric and prepare marks for your approval.": "Évaluez le travail étudiant selon votre barème et préparez des notes à valider.",
    "Check course outcomes against teaching and assessment coverage, then identify gaps.": "Comparez les acquis du cours à la couverture pédagogique et évaluative, puis repérez les lacunes.",
    "Build a lecturer-reviewed teaching pack from one course.": "Créez un dossier pédagogique à partir d’un cours, à valider par l’enseignant.",
    "Open tool": "Ouvrir l’outil",
    "Start workflow": "Démarrer le parcours",
    "Included with Pro": "Inclus avec Pro",
    "Upgrade to unlock the specialist tools and expanded academic workspace.": "Passez à Pro pour débloquer les outils spécialisés et un espace académique étendu.",
    "View Pro plans": "Voir les offres Pro",
    "YOUR PRO TOOL GUIDE": "GUIDE DES OUTILS PRO",
    "Skip": "Ignorer",
    "Previous": "Précédent",
    "Next": "Suivant",
    "Finish guide": "Terminer le guide",
    "Replay guide": "Revoir le guide",
    "Your marking workspace": "Votre espace de correction",
    "Prepare a lecturer-reviewed marking report. AI suggestions are not final grades.": "Préparez un rapport de correction à valider par l’enseignant. Les suggestions de l’IA ne sont pas des notes définitives.",
    "Choose the course": "Choisir le cours",
    "Select a course to keep this work connected to your workspace. You can continue without one.": "Sélectionnez un cours pour relier ce travail à votre espace. Vous pouvez continuer sans cours.",
    "Describe the submission": "Décrire le devoir",
    "Name the assignment. Add the student response and rubric in source materials or extra instructions.": "Nommez le devoir. Ajoutez la réponse de l’étudiant et le barème dans les documents sources ou les instructions.",
    "Generate and review": "Générer et vérifier",
    "Review every criterion, mark and feedback suggestion before using or sharing the result.": "Vérifiez chaque critère, note et suggestion avant d’utiliser ou de partager le résultat.",
    "Your alignment workspace": "Votre espace d’alignement",
    "Compare course outcomes with the teaching and assessment evidence you provide. This is not an accreditation certification.": "Comparez les acquis du cours aux preuves d’enseignement et d’évaluation fournies. Il ne s’agit pas d’une certification d’accréditation.",
    "Identify the course": "Identifier le cours",
    "Enter the course title or curriculum area. Add the syllabus and teaching evidence in source materials.": "Saisissez le titre du cours ou le domaine du programme. Ajoutez le syllabus et les preuves pédagogiques aux documents sources.",
    "Review the findings": "Examiner les résultats",
    "Inspect the evidence and gaps in the report, then decide which improvements to adopt.": "Examinez les preuves et les lacunes du rapport, puis choisissez les améliorations à appliquer."
  },
  zh: {
    "Specialist academic tools": "专业学术工具",
    "Need more advanced academic tools?": "需要更高级的学术工具吗？",
    "Explore specialist workflows for marking, course alignment and teaching preparation.": "探索评分、课程对齐和教学准备的专业工作流程。",
    "Open Pro tools": "打开 Pro 工具",
    "View Pro tools": "查看 Pro 工具",
    "Choose a focused tool. LECTURENEX guides the work and keeps the final decision with you.": "选择所需工具。LECTURENEX 将引导流程，最终决定仍由您作出。",
    "Review student work against your rubric and prepare marks for your approval.": "依据评分标准审阅学生作业，并准备供您确认的分数。",
    "Check course outcomes against teaching and assessment coverage, then identify gaps.": "对照教学和评估覆盖情况检查课程成果，并找出缺口。",
    "Build a lecturer-reviewed teaching pack from one course.": "根据一门课程创建由讲师审核的教学资料包。",
    "Open tool": "打开工具",
    "Start workflow": "开始流程",
    "Included with Pro": "Pro 套餐包含",
    "Upgrade to unlock the specialist tools and expanded academic workspace.": "升级以解锁专业工具和扩展学术工作区。",
    "View Pro plans": "查看 Pro 套餐",
    "YOUR PRO TOOL GUIDE": "PRO 工具指南",
    "Skip": "跳过",
    "Previous": "上一步",
    "Next": "下一步",
    "Finish guide": "完成指南",
    "Replay guide": "重播指南",
    "Your marking workspace": "评分工作区",
    "Prepare a lecturer-reviewed marking report. AI suggestions are not final grades.": "准备由讲师审核的评分报告。AI 建议并非最终成绩。",
    "Choose the course": "选择课程",
    "Select a course to keep this work connected to your workspace. You can continue without one.": "选择课程以将此工作关联到您的工作区，也可以不选择课程继续。",
    "Describe the submission": "描述提交内容",
    "Name the assignment. Add the student response and rubric in source materials or extra instructions.": "填写作业名称，并在源材料或补充说明中添加学生答案和评分标准。",
    "Generate and review": "生成并审阅",
    "Review every criterion, mark and feedback suggestion before using or sharing the result.": "使用或分享结果前，请审阅每项标准、分数和反馈建议。",
    "Your alignment workspace": "课程对齐工作区",
    "Compare course outcomes with the teaching and assessment evidence you provide. This is not an accreditation certification.": "将课程成果与您提供的教学和评估证据进行比较。这不是认证结论。",
    "Identify the course": "识别课程",
    "Enter the course title or curriculum area. Add the syllabus and teaching evidence in source materials.": "输入课程名称或课程领域，并在源材料中添加教学大纲和教学证据。",
    "Review the findings": "审阅结果",
    "Inspect the evidence and gaps in the report, then decide which improvements to adopt.": "检查报告中的证据和缺口，然后决定采用哪些改进措施。"
  }
};
for (const language of Object.keys(systemIntegrationTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], systemIntegrationTranslations[language]);
}

const courseWorkflowTourTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.": "Fara da tsarin kwas, sannan ci gaba da tsare-tsaren darasi, bayanan lacca, tambayoyin jarabawa da jagorar tantancewa.",
    "Start with the course outline.": "Fara da tsarin kwas.",
    "Select the course that will anchor the teaching sequence.": "Zaɓi kwas ɗin da zai zama tushen jerin koyarwar.",
    "Add the course syllabus and relevant materials from your library.": "Ƙara tsarin kwas da kayan aiki masu dacewa daga ɗakin ajiyarka.",
    "Enter the course title or subject area.": "Shigar da sunan kwas ko fannin karatu.",
    "Review each output before moving to the next stage of the teaching sequence.": "Duba kowane sakamako kafin matsawa zuwa mataki na gaba na jerin koyarwar.",
    "Select Pro to view billing periods and currency options.": "Zaɓi Pro don duba lokutan biyan kuɗi da zaɓuɓɓukan kuɗi."
  },
  ar: {
    "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.": "ابدأ بمخطط المقرر، ثم انتقل إلى خطط الدروس وملاحظات المحاضرات وأسئلة الاختبار ودليل التصحيح.",
    "Start with the course outline.": "ابدأ بمخطط المقرر.",
    "Select the course that will anchor the teaching sequence.": "اختر المقرر الذي سيشكل أساس تسلسل التدريس.",
    "Add the course syllabus and relevant materials from your library.": "أضف توصيف المقرر والمواد ذات الصلة من مكتبتك.",
    "Enter the course title or subject area.": "أدخل اسم المقرر أو المجال الدراسي.",
    "Review each output before moving to the next stage of the teaching sequence.": "راجع كل مخرج قبل الانتقال إلى المرحلة التالية من تسلسل التدريس.",
    "Select Pro to view billing periods and currency options.": "اختر Pro لعرض فترات الفوترة وخيارات العملة."
  },
  es: {
    "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.": "Comienza con el programa del curso y continúa con planes de clase, apuntes, preguntas de examen y guía de calificación.",
    "Start with the course outline.": "Comienza con el programa del curso.",
    "Select the course that will anchor the teaching sequence.": "Selecciona el curso que servirá de base para la secuencia docente.",
    "Add the course syllabus and relevant materials from your library.": "Añade el programa y los materiales pertinentes de tu biblioteca.",
    "Enter the course title or subject area.": "Introduce el título del curso o el área temática.",
    "Review each output before moving to the next stage of the teaching sequence.": "Revisa cada resultado antes de pasar a la siguiente etapa de la secuencia docente.",
    "Select Pro to view billing periods and currency options.": "Selecciona Pro para ver los periodos de facturación y las monedas disponibles."
  },
  fr: {
    "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.": "Commencez par le plan du cours, puis poursuivez avec les plans de séance, notes de cours, questions d’examen et le barème.",
    "Start with the course outline.": "Commencez par le plan du cours.",
    "Select the course that will anchor the teaching sequence.": "Sélectionnez le cours qui servira de base à la séquence pédagogique.",
    "Add the course syllabus and relevant materials from your library.": "Ajoutez le syllabus et les documents pertinents de votre bibliothèque.",
    "Enter the course title or subject area.": "Saisissez le titre du cours ou le domaine concerné.",
    "Review each output before moving to the next stage of the teaching sequence.": "Vérifiez chaque résultat avant de passer à l’étape suivante de la séquence pédagogique.",
    "Select Pro to view billing periods and currency options.": "Sélectionnez Pro pour afficher les périodes de facturation et les devises disponibles."
  },
  zh: {
    "Start with the course outline, then continue through lesson plans, lecture notes, exam questions and the marking guide.": "从课程大纲开始，然后依次完成教案、讲义、考试题目和评分指南。",
    "Start with the course outline.": "从课程大纲开始。",
    "Select the course that will anchor the teaching sequence.": "选择作为整个教学流程基础的课程。",
    "Add the course syllabus and relevant materials from your library.": "从资料库添加课程大纲和相关材料。",
    "Enter the course title or subject area.": "输入课程名称或学科领域。",
    "Review each output before moving to the next stage of the teaching sequence.": "审阅每项输出后，再进入教学流程的下一阶段。",
    "Select Pro to view billing periods and currency options.": "选择 Pro 以查看计费周期和货币选项。"
  }
};
for (const language of Object.keys(courseWorkflowTourTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], courseWorkflowTourTranslations[language]);
}

const proStudioStructuredInputTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "ASSESSMENT REVIEW INPUTS": "BAYANAN BITAR TANTANCEWA",
    "Prepare a marking review": "Shirya bitar marking",
    "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.": "Bayar da tambayar hukuma, rubric da malami ya amince da shi, da aikin ɗalibi. Rahoton zai bambanta waɗannan tushe uku.",
    "Assessment brief or question": "Umarnin tantancewa ko tambaya",
    "Lecturer-approved marking rubric": "Rubric na marking da malami ya amince da shi",
    "Student submission": "Aikin da ɗalibi ya gabatar",
    "Required": "Ana buƙata",
    "Required · remove identifying details": "Ana buƙata · cire bayanan ganowa",
    "Paste the exact assessment question, instructions and any stated mark allocation.": "Manna ainihin tambayar tantancewa, umarni da rabon maki da aka bayyana.",
    "List each criterion, its maximum marks and the standard expected for each level.": "Jera kowane ma'auni, mafi girman makinsa da matsayin da ake tsammani a kowane mataki.",
    "Paste the student's answer or submission. Remove names, student numbers and contact details first.": "Manna amsar ɗalibi ko aikin da ya gabatar. Da farko cire suna, lambar ɗalibi da bayanan tuntuɓa.",
    "COURSE ALIGNMENT INPUTS": "BAYANAN DAIDAITON KWAS",
    "Build a course alignment audit": "Gina binciken daidaiton kwas",
    "Use the approved course information so the audit can trace every finding back to evidence.": "Yi amfani da bayanan kwas da aka amince da su domin a iya danganta kowane bincike da hujja.",
    "Course specification or description": "Bayanin kwas ko takardar ƙayyadaddun kwas",
    "Course learning outcomes": "Sakamakon koyon kwas",
    "Weekly topics and teaching activities": "Batutuwan mako-mako da ayyukan koyarwa",
    "Assessment methods and weighting": "Hanyoyin tantancewa da rabon maki",
    "Paste the approved course description, aims, level and credit or contact-hour details.": "Manna bayanin kwas da aka amince da shi, manufofi, mataki da bayanan credits ko lokutan koyarwa.",
    "List the approved learning outcomes, preferably one outcome per line.": "Jera sakamakon koyo da aka amince da su, zai fi kyau sakamako ɗaya a kowane layi.",
    "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.": "Ƙara batutuwan mako-mako, ayyukan koyo, aikace-aikace, tarukan karatu ko sauran abubuwan koyarwa.",
    "List assignments, tests, projects, examinations and their mark or percentage weighting.": "Jera ayyukan gida, gwaje-gwaje, ayyukan bincike, jarabawa da rabon maki ko kaso.",
    "Required for a useful review": "Ana buƙata don ingantaccen bita"
  },
  ar: {
    "ASSESSMENT REVIEW INPUTS": "مدخلات مراجعة التقييم",
    "Prepare a marking review": "إعداد مراجعة التصحيح",
    "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.": "أدخل السؤال الرسمي وسلم التقييم المعتمد من المحاضر وعمل الطالب. سيُبقي التقرير المصادر الثلاثة منفصلة.",
    "Assessment brief or question": "تعليمات التقييم أو السؤال",
    "Lecturer-approved marking rubric": "سلم التصحيح المعتمد من المحاضر",
    "Student submission": "إجابة الطالب",
    "Required": "مطلوب",
    "Required · remove identifying details": "مطلوب · احذف بيانات التعريف",
    "Paste the exact assessment question, instructions and any stated mark allocation.": "ألصق سؤال التقييم وتعليماته الدقيقة وأي توزيع معلن للدرجات.",
    "List each criterion, its maximum marks and the standard expected for each level.": "اذكر كل معيار والدرجة القصوى له والمستوى المتوقع لكل درجة.",
    "Paste the student's answer or submission. Remove names, student numbers and contact details first.": "ألصق إجابة الطالب أو عمله. احذف الأسماء وأرقام الطلاب وبيانات الاتصال أولاً.",
    "COURSE ALIGNMENT INPUTS": "مدخلات مواءمة المقرر",
    "Build a course alignment audit": "إنشاء تدقيق مواءمة المقرر",
    "Use the approved course information so the audit can trace every finding back to evidence.": "استخدم معلومات المقرر المعتمدة حتى يمكن ربط كل نتيجة في التدقيق بأدلتها.",
    "Course specification or description": "مواصفات المقرر أو وصفه",
    "Course learning outcomes": "مخرجات تعلم المقرر",
    "Weekly topics and teaching activities": "موضوعات الأسابيع وأنشطة التدريس",
    "Assessment methods and weighting": "أساليب التقييم وأوزانها",
    "Paste the approved course description, aims, level and credit or contact-hour details.": "ألصق وصف المقرر المعتمد وأهدافه ومستواه وتفاصيل الساعات المعتمدة أو ساعات التواصل.",
    "List the approved learning outcomes, preferably one outcome per line.": "اذكر مخرجات التعلم المعتمدة، ويفضل أن يكون كل مخرج في سطر.",
    "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.": "أضف موضوعات الأسابيع وأنشطة التعلم والتطبيقات والندوات وغيرها من أنشطة التدريس.",
    "List assignments, tests, projects, examinations and their mark or percentage weighting.": "اذكر الواجبات والاختبارات والمشروعات والامتحانات وأوزانها بالدرجات أو النسب.",
    "Required for a useful review": "مطلوب لإجراء مراجعة مفيدة"
  },
  es: {
    "ASSESSMENT REVIEW INPUTS": "DATOS PARA REVISAR LA EVALUACIÓN",
    "Prepare a marking review": "Preparar una revisión de calificación",
    "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.": "Proporciona la pregunta oficial, la rúbrica aprobada por el docente y el trabajo del estudiante. El informe mantendrá separadas las tres fuentes.",
    "Assessment brief or question": "Enunciado o pregunta de evaluación",
    "Lecturer-approved marking rubric": "Rúbrica de calificación aprobada por el docente",
    "Student submission": "Entrega del estudiante",
    "Required": "Obligatorio",
    "Required · remove identifying details": "Obligatorio · elimina datos identificativos",
    "Paste the exact assessment question, instructions and any stated mark allocation.": "Pega la pregunta exacta, las instrucciones y la distribución de puntos indicada.",
    "List each criterion, its maximum marks and the standard expected for each level.": "Enumera cada criterio, su puntuación máxima y el estándar esperado para cada nivel.",
    "Paste the student's answer or submission. Remove names, student numbers and contact details first.": "Pega la respuesta o entrega del estudiante. Elimina antes nombres, números de estudiante y datos de contacto.",
    "COURSE ALIGNMENT INPUTS": "DATOS PARA LA ALINEACIÓN DEL CURSO",
    "Build a course alignment audit": "Crear una auditoría de alineación del curso",
    "Use the approved course information so the audit can trace every finding back to evidence.": "Utiliza la información aprobada del curso para que cada hallazgo pueda vincularse con su evidencia.",
    "Course specification or description": "Especificación o descripción del curso",
    "Course learning outcomes": "Resultados de aprendizaje del curso",
    "Weekly topics and teaching activities": "Temas semanales y actividades docentes",
    "Assessment methods and weighting": "Métodos de evaluación y ponderación",
    "Paste the approved course description, aims, level and credit or contact-hour details.": "Pega la descripción aprobada, los objetivos, el nivel y los créditos u horas lectivas.",
    "List the approved learning outcomes, preferably one outcome per line.": "Enumera los resultados de aprendizaje aprobados, preferiblemente uno por línea.",
    "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.": "Añade temas semanales, actividades de aprendizaje, prácticas, seminarios u otros contenidos docentes.",
    "List assignments, tests, projects, examinations and their mark or percentage weighting.": "Enumera tareas, pruebas, proyectos, exámenes y su ponderación en puntos o porcentajes.",
    "Required for a useful review": "Obligatorio para una revisión útil"
  },
  fr: {
    "ASSESSMENT REVIEW INPUTS": "ÉLÉMENTS POUR LA CORRECTION",
    "Prepare a marking review": "Préparer une correction",
    "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.": "Fournissez la question officielle, le barème approuvé par l’enseignant et le travail de l’étudiant. Le rapport distinguera ces trois sources.",
    "Assessment brief or question": "Consigne ou question d’évaluation",
    "Lecturer-approved marking rubric": "Barème de correction approuvé par l’enseignant",
    "Student submission": "Travail de l’étudiant",
    "Required": "Obligatoire",
    "Required · remove identifying details": "Obligatoire · supprimer les données identifiantes",
    "Paste the exact assessment question, instructions and any stated mark allocation.": "Collez la question exacte, les consignes et toute répartition de points indiquée.",
    "List each criterion, its maximum marks and the standard expected for each level.": "Indiquez chaque critère, son nombre maximal de points et le niveau attendu.",
    "Paste the student's answer or submission. Remove names, student numbers and contact details first.": "Collez la réponse ou le travail de l’étudiant. Supprimez d’abord les noms, numéros d’étudiant et coordonnées.",
    "COURSE ALIGNMENT INPUTS": "ÉLÉMENTS POUR L’ALIGNEMENT DU COURS",
    "Build a course alignment audit": "Créer un audit d’alignement du cours",
    "Use the approved course information so the audit can trace every finding back to evidence.": "Utilisez les informations approuvées du cours afin que chaque constat puisse être relié à une preuve.",
    "Course specification or description": "Spécification ou description du cours",
    "Course learning outcomes": "Acquis d’apprentissage du cours",
    "Weekly topics and teaching activities": "Thèmes hebdomadaires et activités pédagogiques",
    "Assessment methods and weighting": "Méthodes d’évaluation et pondération",
    "Paste the approved course description, aims, level and credit or contact-hour details.": "Collez la description approuvée, les objectifs, le niveau et les crédits ou heures de contact.",
    "List the approved learning outcomes, preferably one outcome per line.": "Listez les acquis d’apprentissage approuvés, de préférence un par ligne.",
    "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.": "Ajoutez les thèmes hebdomadaires, activités d’apprentissage, travaux pratiques, séminaires et autres contenus enseignés.",
    "List assignments, tests, projects, examinations and their mark or percentage weighting.": "Listez les devoirs, tests, projets, examens et leur pondération en points ou en pourcentage.",
    "Required for a useful review": "Obligatoire pour une analyse utile"
  },
  zh: {
    "ASSESSMENT REVIEW INPUTS": "评估审阅资料",
    "Prepare a marking review": "准备评分审阅",
    "Provide the official question, the lecturer-approved rubric and the student's work. The report will keep the three sources distinct.": "请提供正式题目、讲师批准的评分标准和学生作业。报告会将这三类资料分别处理。",
    "Assessment brief or question": "评估说明或题目",
    "Lecturer-approved marking rubric": "讲师批准的评分标准",
    "Student submission": "学生提交内容",
    "Required": "必填",
    "Required · remove identifying details": "必填 · 请删除身份信息",
    "Paste the exact assessment question, instructions and any stated mark allocation.": "粘贴准确的评估题目、说明以及已公布的分值分配。",
    "List each criterion, its maximum marks and the standard expected for each level.": "列出每项评分标准、最高分以及各分数等级的要求。",
    "Paste the student's answer or submission. Remove names, student numbers and contact details first.": "粘贴学生答案或作业。请先删除姓名、学号和联系方式。",
    "COURSE ALIGNMENT INPUTS": "课程对齐资料",
    "Build a course alignment audit": "创建课程对齐审查",
    "Use the approved course information so the audit can trace every finding back to evidence.": "请使用已批准的课程资料，使审查中的每项发现都能追溯到证据。",
    "Course specification or description": "课程规范或说明",
    "Course learning outcomes": "课程学习成果",
    "Weekly topics and teaching activities": "每周主题与教学活动",
    "Assessment methods and weighting": "评估方式与权重",
    "Paste the approved course description, aims, level and credit or contact-hour details.": "粘贴已批准的课程说明、目标、级别以及学分或课时信息。",
    "List the approved learning outcomes, preferably one outcome per line.": "列出已批准的学习成果，最好每行一项。",
    "Add weekly topics, learning activities, practicals, seminars or other teaching coverage.": "添加每周主题、学习活动、实践课、研讨课或其他教学内容。",
    "List assignments, tests, projects, examinations and their mark or percentage weighting.": "列出作业、测验、项目、考试及其分值或百分比权重。",
    "Required for a useful review": "进行有效审查所必需"
  }
};
for (const language of Object.keys(proStudioStructuredInputTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proStudioStructuredInputTranslations[language]);
}

const proPricingEngagementTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Guided course-to-class workflow": "Tsarin aiki daga kwas zuwa aji",
    "Move from course outline to lesson plans, lecture notes, assessments and marking guides in a connected, lecturer-reviewed sequence.": "Ci gaba daga tsarin kwas zuwa shirin darasi, bayanan lacca, tantancewa da jagorar marking a jere da malami ke dubawa.",
    "Background academic workflows": "Ayyukan ilimi na baya",
    "Continue supported AI jobs after leaving the screen and receive an in-app completion update.": "Ci gaba da ayyukan AI bayan barin shafin kuma sami sanarwar kammalawa a cikin manhajar.",
    "Multilingual academic generation": "Ƙirƙirar abubuwan ilimi cikin harsuna da dama",
    "Create academic materials in supported generation languages beyond English.": "Ƙirƙiri kayan ilimi da harsunan da ake tallafawa banda Turanci.",
    "Free access": "Amfani kyauta",
    "Start free. Upgrade when you need advanced academic workflows.": "Fara kyauta. Haɓaka idan kana buƙatar ingantattun ayyukan ilimi.",
    "Pro academic automation": "Aikin ilimi na Pro ta atomatik",
    "Unlock the complete Pro workflow suite and expanded workspace limits.": "Buɗe dukkan ayyukan Pro da ƙarin iyakokin amfani.",
    "Unlock Pro": "Buɗe Pro",
    "View Pro access options": "Duba zaɓuɓɓukan Pro",
    "Choose your Pro billing period": "Zaɓi lokacin biyan Pro",
    "Choose the commitment that suits you. Longer periods include a planned discount.": "Zaɓi lokacin da ya dace da kai. Tsawon lokaci yana da rangwame.",
    "Billed every 3 months": "Ana biya duk watanni 3",
    "Billed every 6 months": "Ana biya duk watanni 6",
    "Billed every 12 months": "Ana biya duk watanni 12",
    "Selected": "An zaɓa",
    "Choose": "Zaɓa",
    "Checkout is being prepared.": "Ana shirya biyan kuɗi.",
    "You will not be charged by selecting a period. Secure payment, subscription activation and renewal controls will be enabled only after provider verification.": "Ba za a cire kuɗi ta zaɓin lokaci ba. Za a kunna biyan kuɗi mai tsaro, rajistar biyan kuɗi da sabuntawa bayan an tabbatar da mai karɓar kuɗi.",
    "Secure checkout coming soon": "Biyan kuɗi mai tsaro zai zo nan ba da jimawa ba",
    "Monthly, quarterly, half-yearly and annual options are shown after you select Pro.": "Zaɓuɓɓukan wata-wata, kwata-kwata, rabin shekara da shekara za su bayyana bayan zaɓar Pro.",
    "PRO ACCESS CONFIRMED": "AN TABBATAR DA DAMAR PRO",
    "Congratulations — Pro is unlocked.": "Taya murna — an buɗe Pro.",
    "Your specialist academic studios and expanded workspace limits are active on this account.": "Dakunan aikin ilimi na musamman da ƙarin damar amfani suna aiki a wannan asusun.",
    "Access started": "Ranar fara amfani",
    "Access expires": "Ranar ƙarewar amfani",
    "Your current access remains active until the expiry date shown above.": "Damar amfani za ta ci gaba har zuwa ranar ƙarewa da aka nuna a sama.",
    "No expiry date is currently recorded for this access.": "Ba a rubuta ranar ƙarewa ga wannan damar ba.",
    "A MORE POWERFUL ACADEMIC WORKSPACE": "WURIN AIKIN ILIMI MAI ƘARFI",
    "Make room for more meaningful teaching.": "Samu ƙarin lokaci don koyarwa mai ma'ana.",
    "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.": "Bincika marking bisa rubric, duba daidaiton kwas da haɗaɗɗun ayyukan koyarwa da Pro.",
    "Dismiss": "Rufe",
    "Your Pro billing period is selected. Checkout is not active yet, so no payment has been taken.": "An zaɓi lokacin biyan Pro. Ba a kunna biyan kuɗi ba, don haka ba a karɓi kuɗi ba.",
    "Course-to-Class Workflow": "Tsarin aiki daga kwas zuwa aji",
    "Build a connected teaching pack: course outline, weekly lessons, lecture notes, assessments and marking guide, one reviewed stage at a time.": "Ƙirƙiri kunshin koyarwa mai haɗin kai: tsarin kwas, darussan mako-mako, bayanan lacca, tantancewa da jagorar marking, mataki bayan mataki.",
    "Start teaching pack": "Fara kunshin koyarwa",
    "Pro · Unlock workflow": "Pro · Buɗe tsarin aiki",
    "Start guided course-to-class workflow": "Fara tsarin aiki daga kwas zuwa aji",
    "Unlock Pro to start the guided course-to-class workflow.": "Buɗe Pro don fara tsarin aiki daga kwas zuwa aji."
  },
  ar: {
    "Guided course-to-class workflow": "سير عمل موجّه من المقرر إلى الصف",
    "Move from course outline to lesson plans, lecture notes, assessments and marking guides in a connected, lecturer-reviewed sequence.": "انتقل من مخطط المقرر إلى خطط الدروس وملاحظات المحاضرات والتقييمات وأدلة التصحيح ضمن تسلسل مترابط يراجعه المحاضر.",
    "Background academic workflows": "سير العمل الأكاديمي في الخلفية",
    "Continue supported AI jobs after leaving the screen and receive an in-app completion update.": "تابع مهام الذكاء الاصطناعي المدعومة بعد مغادرة الشاشة واستلم إشعار اكتمال داخل التطبيق.",
    "Multilingual academic generation": "إنشاء أكاديمي متعدد اللغات",
    "Create academic materials in supported generation languages beyond English.": "أنشئ مواد أكاديمية باللغات المدعومة إلى جانب الإنجليزية.",
    "Free access": "استخدام مجاني",
    "Start free. Upgrade when you need advanced academic workflows.": "ابدأ مجانًا. قم بالترقية عند الحاجة إلى سير عمل أكاديمي متقدم.",
    "Pro academic automation": "الأتمتة الأكاديمية Pro",
    "Unlock the complete Pro workflow suite and expanded workspace limits.": "افتح مجموعة أدوات Pro الكاملة وحدود مساحة العمل الموسعة.",
    "Unlock Pro": "افتح Pro",
    "View Pro access options": "عرض خيارات Pro",
    "Choose your Pro billing period": "اختر فترة فوترة Pro",
    "Choose the commitment that suits you. Longer periods include a planned discount.": "اختر المدة المناسبة لك. تتضمن الفترات الأطول خصمًا مخططًا.",
    "Billed every 3 months": "تُدفع كل 3 أشهر",
    "Billed every 6 months": "تُدفع كل 6 أشهر",
    "Billed every 12 months": "تُدفع كل 12 شهرًا",
    "Selected": "محدد",
    "Choose": "اختر",
    "Checkout is being prepared.": "يجري تجهيز الدفع.",
    "You will not be charged by selecting a period. Secure payment, subscription activation and renewal controls will be enabled only after provider verification.": "لن يتم تحصيل أي مبلغ عند اختيار المدة. سيتم تفعيل الدفع الآمن والاشتراك والتجديد بعد التحقق من مزود الدفع.",
    "Secure checkout coming soon": "الدفع الآمن قريبًا",
    "Monthly, quarterly, half-yearly and annual options are shown after you select Pro.": "ستظهر خيارات الشهر والربع سنة ونصف السنة والسنة بعد اختيار Pro.",
    "PRO ACCESS CONFIRMED": "تم تأكيد الوصول إلى Pro",
    "Congratulations — Pro is unlocked.": "تهانينا — تم فتح Pro.",
    "Your specialist academic studios and expanded workspace limits are active on this account.": "استوديوهاتك الأكاديمية المتخصصة وحدود مساحة العمل الموسعة نشطة في هذا الحساب.",
    "Access started": "بدأ الوصول",
    "Access expires": "ينتهي الوصول",
    "Your current access remains active until the expiry date shown above.": "يظل وصولك الحالي نشطًا حتى تاريخ الانتهاء الموضح أعلاه.",
    "No expiry date is currently recorded for this access.": "لا يوجد تاريخ انتهاء مسجل لهذا الوصول حاليًا.",
    "A MORE POWERFUL ACADEMIC WORKSPACE": "مساحة عمل أكاديمية أكثر قوة",
    "Make room for more meaningful teaching.": "وفّر مساحة لتدريس أكثر تأثيرًا.",
    "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.": "استفد من التصحيح وفق معايير التقييم ومراجعة مواءمة المقررات وسير عمل التدريس المترابط مع Pro.",
    "Dismiss": "إغلاق",
    "Your Pro billing period is selected. Checkout is not active yet, so no payment has been taken.": "تم اختيار فترة فوترة Pro. الدفع غير مفعل بعد، لذلك لم يتم تحصيل أي مبلغ.",
    "Course-to-Class Workflow": "سير العمل من المقرر إلى الصف",
    "Build a connected teaching pack: course outline, weekly lessons, lecture notes, assessments and marking guide, one reviewed stage at a time.": "أنشئ حزمة تدريس مترابطة تشمل مخطط المقرر والدروس الأسبوعية وملاحظات المحاضرات والتقييمات ودليل التصحيح، مع مراجعة كل مرحلة.",
    "Start teaching pack": "ابدأ الحزمة التعليمية",
    "Pro · Unlock workflow": "Pro · افتح سير العمل",
    "Start guided course-to-class workflow": "ابدأ سير العمل الموجّه من المقرر إلى الصف",
    "Unlock Pro to start the guided course-to-class workflow.": "افتح Pro لبدء سير العمل الموجّه من المقرر إلى الصف."
  },
  es: {
    "Guided course-to-class workflow": "Flujo guiado del curso al aula",
    "Move from course outline to lesson plans, lecture notes, assessments and marking guides in a connected, lecturer-reviewed sequence.": "Pasa del esquema del curso a planes de clase, apuntes, evaluaciones y guías de corrección en una secuencia conectada y revisada por el docente.",
    "Background academic workflows": "Flujos académicos en segundo plano",
    "Continue supported AI jobs after leaving the screen and receive an in-app completion update.": "Continúa las tareas de IA compatibles al salir de la pantalla y recibe un aviso de finalización en la aplicación.",
    "Multilingual academic generation": "Generación académica multilingüe",
    "Create academic materials in supported generation languages beyond English.": "Crea materiales académicos en los idiomas de generación compatibles, además del inglés.",
    "Free access": "Acceso gratuito",
    "Start free. Upgrade when you need advanced academic workflows.": "Empieza gratis. Actualiza cuando necesites flujos académicos avanzados.",
    "Pro academic automation": "Automatización académica Pro",
    "Unlock the complete Pro workflow suite and expanded workspace limits.": "Desbloquea el conjunto completo de flujos Pro y límites ampliados del espacio de trabajo.",
    "Unlock Pro": "Desbloquear Pro",
    "View Pro access options": "Ver opciones de Pro",
    "Choose your Pro billing period": "Elige el periodo de facturación Pro",
    "Choose the commitment that suits you. Longer periods include a planned discount.": "Elige el periodo que más te convenga. Los periodos más largos incluyen un descuento previsto.",
    "Billed every 3 months": "Se cobra cada 3 meses",
    "Billed every 6 months": "Se cobra cada 6 meses",
    "Billed every 12 months": "Se cobra cada 12 meses",
    "Selected": "Seleccionado",
    "Choose": "Elegir",
    "Checkout is being prepared.": "Estamos preparando el pago.",
    "You will not be charged by selecting a period. Secure payment, subscription activation and renewal controls will be enabled only after provider verification.": "No se te cobrará al seleccionar un periodo. El pago seguro, la activación de la suscripción y las renovaciones se habilitarán tras verificar al proveedor.",
    "Secure checkout coming soon": "Pago seguro próximamente",
    "Monthly, quarterly, half-yearly and annual options are shown after you select Pro.": "Las opciones mensual, trimestral, semestral y anual aparecerán al seleccionar Pro.",
    "PRO ACCESS CONFIRMED": "ACCESO PRO CONFIRMADO",
    "Congratulations — Pro is unlocked.": "¡Enhorabuena! Pro está desbloqueado.",
    "Your specialist academic studios and expanded workspace limits are active on this account.": "Los estudios académicos especializados y los límites ampliados están activos en esta cuenta.",
    "Access started": "Inicio del acceso",
    "Access expires": "El acceso caduca",
    "Your current access remains active until the expiry date shown above.": "Tu acceso actual seguirá activo hasta la fecha de caducidad indicada.",
    "No expiry date is currently recorded for this access.": "Actualmente no hay una fecha de caducidad registrada.",
    "A MORE POWERFUL ACADEMIC WORKSPACE": "UN ESPACIO ACADÉMICO MÁS POTENTE",
    "Make room for more meaningful teaching.": "Dedica más tiempo a una enseñanza significativa.",
    "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.": "Explora la corrección basada en rúbricas, la revisión de alineación de cursos y los flujos docentes conectados con Pro.",
    "Dismiss": "Cerrar",
    "Your Pro billing period is selected. Checkout is not active yet, so no payment has been taken.": "Has seleccionado un periodo Pro. El pago aún no está activo, por lo que no se ha cobrado nada.",
    "Course-to-Class Workflow": "Flujo del curso al aula",
    "Build a connected teaching pack: course outline, weekly lessons, lecture notes, assessments and marking guide, one reviewed stage at a time.": "Crea un paquete docente conectado: esquema del curso, clases semanales, apuntes, evaluaciones y guía de corrección, revisando cada etapa.",
    "Start teaching pack": "Crear paquete docente",
    "Pro · Unlock workflow": "Pro · Desbloquear flujo",
    "Start guided course-to-class workflow": "Iniciar flujo guiado del curso al aula",
    "Unlock Pro to start the guided course-to-class workflow.": "Desbloquea Pro para iniciar el flujo guiado del curso al aula."
  },
  fr: {
    "Guided course-to-class workflow": "Parcours guidé du cours à la classe",
    "Move from course outline to lesson plans, lecture notes, assessments and marking guides in a connected, lecturer-reviewed sequence.": "Passez du plan de cours aux plans de leçon, notes de cours, évaluations et barèmes dans un parcours connecté et validé par l’enseignant.",
    "Background academic workflows": "Flux de travail académiques en arrière-plan",
    "Continue supported AI jobs after leaving the screen and receive an in-app completion update.": "Poursuivez les tâches IA prises en charge après avoir quitté l’écran et recevez une confirmation dans l’application.",
    "Multilingual academic generation": "Génération académique multilingue",
    "Create academic materials in supported generation languages beyond English.": "Créez des ressources académiques dans les langues de génération prises en charge, au-delà de l’anglais.",
    "Free access": "Accès gratuit",
    "Start free. Upgrade when you need advanced academic workflows.": "Commencez gratuitement. Passez à l’offre supérieure pour des flux académiques avancés.",
    "Pro academic automation": "Automatisation académique Pro",
    "Unlock the complete Pro workflow suite and expanded workspace limits.": "Débloquez toute la suite de flux Pro et des limites d’espace de travail étendues.",
    "Unlock Pro": "Débloquer Pro",
    "View Pro access options": "Voir les options Pro",
    "Choose your Pro billing period": "Choisissez votre période de facturation Pro",
    "Choose the commitment that suits you. Longer periods include a planned discount.": "Choisissez la durée qui vous convient. Les périodes plus longues bénéficient d’une remise prévue.",
    "Billed every 3 months": "Facturé tous les 3 mois",
    "Billed every 6 months": "Facturé tous les 6 mois",
    "Billed every 12 months": "Facturé tous les 12 mois",
    "Selected": "Sélectionné",
    "Choose": "Choisir",
    "Checkout is being prepared.": "Le paiement est en préparation.",
    "You will not be charged by selecting a period. Secure payment, subscription activation and renewal controls will be enabled only after provider verification.": "Aucun paiement ne sera effectué lors du choix d’une période. Le paiement sécurisé, l’activation et le renouvellement seront activés après vérification du prestataire.",
    "Secure checkout coming soon": "Paiement sécurisé bientôt disponible",
    "Monthly, quarterly, half-yearly and annual options are shown after you select Pro.": "Les options mensuelle, trimestrielle, semestrielle et annuelle s’affichent après la sélection de Pro.",
    "PRO ACCESS CONFIRMED": "ACCÈS PRO CONFIRMÉ",
    "Congratulations — Pro is unlocked.": "Félicitations — Pro est activé.",
    "Your specialist academic studios and expanded workspace limits are active on this account.": "Les studios académiques spécialisés et les limites étendues sont actifs sur ce compte.",
    "Access started": "Début de l’accès",
    "Access expires": "Expiration de l’accès",
    "Your current access remains active until the expiry date shown above.": "Votre accès actuel reste actif jusqu’à la date d’expiration indiquée.",
    "No expiry date is currently recorded for this access.": "Aucune date d’expiration n’est actuellement enregistrée.",
    "A MORE POWERFUL ACADEMIC WORKSPACE": "UN ESPACE ACADÉMIQUE PLUS PUISSANT",
    "Make room for more meaningful teaching.": "Libérez du temps pour un enseignement plus utile.",
    "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.": "Découvrez la correction selon un barème, l’analyse d’alignement des cours et les parcours pédagogiques connectés avec Pro.",
    "Dismiss": "Fermer",
    "Your Pro billing period is selected. Checkout is not active yet, so no payment has been taken.": "La période Pro est sélectionnée. Le paiement n’est pas encore activé et aucun montant n’a été prélevé.",
    "Course-to-Class Workflow": "Parcours du cours à la classe",
    "Build a connected teaching pack: course outline, weekly lessons, lecture notes, assessments and marking guide, one reviewed stage at a time.": "Créez un ensemble pédagogique connecté : plan de cours, leçons hebdomadaires, notes, évaluations et barème, avec validation à chaque étape.",
    "Start teaching pack": "Créer le dossier pédagogique",
    "Pro · Unlock workflow": "Pro · Débloquer le parcours",
    "Start guided course-to-class workflow": "Lancer le parcours guidé du cours à la classe",
    "Unlock Pro to start the guided course-to-class workflow.": "Débloquez Pro pour lancer le parcours guidé du cours à la classe."
  },
  zh: {
    "Guided course-to-class workflow": "课程到课堂引导式工作流",
    "Move from course outline to lesson plans, lecture notes, assessments and marking guides in a connected, lecturer-reviewed sequence.": "按照讲师审核的连贯流程，从课程大纲推进到教案、讲义、评估和评分指南。",
    "Background academic workflows": "后台学术工作流",
    "Continue supported AI jobs after leaving the screen and receive an in-app completion update.": "离开页面后，受支持的 AI 任务仍可继续，并在应用内收到完成提示。",
    "Multilingual academic generation": "多语言学术内容生成",
    "Create academic materials in supported generation languages beyond English.": "使用英语以外的受支持生成语言创建学术资料。",
    "Free access": "免费使用",
    "Start free. Upgrade when you need advanced academic workflows.": "免费开始，需要高级学术工作流时再升级。",
    "Pro academic automation": "Pro 学术自动化",
    "Unlock the complete Pro workflow suite and expanded workspace limits.": "解锁完整 Pro 工作流套件和更高的工作区使用额度。",
    "Unlock Pro": "解锁 Pro",
    "View Pro access options": "查看 Pro 访问选项",
    "Choose your Pro billing period": "选择 Pro 计费周期",
    "Choose the commitment that suits you. Longer periods include a planned discount.": "选择适合您的周期。较长周期包含计划折扣。",
    "Billed every 3 months": "每 3 个月计费",
    "Billed every 6 months": "每 6 个月计费",
    "Billed every 12 months": "每 12 个月计费",
    "Selected": "已选择",
    "Choose": "选择",
    "Checkout is being prepared.": "正在准备付款流程。",
    "You will not be charged by selecting a period. Secure payment, subscription activation and renewal controls will be enabled only after provider verification.": "选择周期不会扣款。只有在支付服务商验证后，才会启用安全支付、订阅激活和续费管理。",
    "Secure checkout coming soon": "安全结账即将推出",
    "Monthly, quarterly, half-yearly and annual options are shown after you select Pro.": "选择 Pro 后，将显示月度、季度、半年和年度选项。",
    "PRO ACCESS CONFIRMED": "PRO 访问权限已确认",
    "Congratulations — Pro is unlocked.": "恭喜，Pro 已解锁。",
    "Your specialist academic studios and expanded workspace limits are active on this account.": "此账户已启用专业学术工作室和扩展工作区额度。",
    "Access started": "访问开始日期",
    "Access expires": "访问到期日期",
    "Your current access remains active until the expiry date shown above.": "当前访问权限将在上方显示的到期日期前保持有效。",
    "No expiry date is currently recorded for this access.": "目前尚未记录此访问权限的到期日期。",
    "A MORE POWERFUL ACADEMIC WORKSPACE": "更强大的学术工作空间",
    "Make room for more meaningful teaching.": "腾出更多时间投入有意义的教学。",
    "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.": "使用 Pro 探索基于评分标准的批改、课程对齐审查和连贯教学工作流。",
    "Dismiss": "关闭",
    "Your Pro billing period is selected. Checkout is not active yet, so no payment has been taken.": "已选择 Pro 计费周期。付款尚未启用，因此没有扣款。",
    "Course-to-Class Workflow": "课程到课堂工作流",
    "Build a connected teaching pack: course outline, weekly lessons, lecture notes, assessments and marking guide, one reviewed stage at a time.": "构建连贯的教学资料包：课程大纲、每周课程、讲义、评估和评分指南，并逐阶段审核。",
    "Start teaching pack": "开始教学资料包",
    "Pro · Unlock workflow": "Pro · 解锁工作流",
    "Start guided course-to-class workflow": "开始课程到课堂引导式工作流",
    "Unlock Pro to start the guided course-to-class workflow.": "解锁 Pro 以开始课程到课堂引导式工作流。"
  }
};
for (const language of Object.keys(proPricingEngagementTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proPricingEngagementTranslations[language]);
}

const proPricingSmallLabels: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: { "Access duration": "Tsawon lokacin amfani", "Billed every month": "Ana biya kowane wata", "Standard price": "Farashi na yau da kullum", "Save 10%": "Ajiye 10%", "Save 15%": "Ajiye 15%", "Save 20%": "Ajiye 20%" },
  ar: { "Access duration": "مدة الوصول", "Billed every month": "تُدفع شهريًا", "Standard price": "السعر الأساسي", "Save 10%": "وفّر 10٪", "Save 15%": "وفّر 15٪", "Save 20%": "وفّر 20٪" },
  es: { "Access duration": "Duración del acceso", "Billed every month": "Se cobra cada mes", "Standard price": "Precio estándar", "Save 10%": "Ahorra un 10%", "Save 15%": "Ahorra un 15%", "Save 20%": "Ahorra un 20%" },
  fr: { "Access duration": "Durée d’accès", "Billed every month": "Facturé chaque mois", "Standard price": "Prix standard", "Save 10%": "Économisez 10 %", "Save 15%": "Économisez 15 %", "Save 20%": "Économisez 20 %" },
  zh: { "Access duration": "访问时长", "Billed every month": "每月计费", "Standard price": "标准价格", "Save 10%": "节省 10%", "Save 15%": "节省 15%", "Save 20%": "节省 20%" }
};
for (const language of Object.keys(proPricingSmallLabels) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proPricingSmallLabels[language]);
}


const billingCurrencyAndConciseCreateTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Choose currency": "Zaɓi kuɗin biyan kuɗi",
    "Student submissions are excluded from offline drafts; reports are saved privately.": "Ba a saka ayyukan ɗalibai cikin ajiyar wucin-gadi ta offline; ana adana rahotanni a sirrance.",
    "Course source materials are excluded from offline drafts; reports are saved privately.": "Ba a saka kayan kwas cikin ajiyar wucin-gadi ta offline; ana adana rahotanni a sirrance.",
    "Completed work is saved to your private library.": "Ana adana aikin da aka kammala a ɗakin ajiyarka na sirri."
  },
  ar: {
    "Choose currency": "اختر العملة",
    "Student submissions are excluded from offline drafts; reports are saved privately.": "لا تُدرج أعمال الطلاب في المسودات غير المتصلة؛ وتُحفظ التقارير بشكل خاص.",
    "Course source materials are excluded from offline drafts; reports are saved privately.": "لا تُدرج مصادر المقرر في المسودات غير المتصلة؛ وتُحفظ التقارير بشكل خاص.",
    "Completed work is saved to your private library.": "يُحفظ العمل المكتمل في مكتبتك الخاصة."
  },
  es: {
    "Choose currency": "Elegir moneda",
    "Student submissions are excluded from offline drafts; reports are saved privately.": "Los trabajos de estudiantes no se incluyen en borradores sin conexión; los informes se guardan de forma privada.",
    "Course source materials are excluded from offline drafts; reports are saved privately.": "Los materiales fuente del curso no se incluyen en borradores sin conexión; los informes se guardan de forma privada.",
    "Completed work is saved to your private library.": "El trabajo completado se guarda en tu biblioteca privada."
  },
  fr: {
    "Choose currency": "Choisir la devise",
    "Student submissions are excluded from offline drafts; reports are saved privately.": "Les travaux des étudiants sont exclus des brouillons hors ligne ; les rapports sont enregistrés de manière privée.",
    "Course source materials are excluded from offline drafts; reports are saved privately.": "Les sources du cours sont exclues des brouillons hors ligne ; les rapports sont enregistrés de manière privée.",
    "Completed work is saved to your private library.": "Le travail terminé est enregistré dans votre bibliothèque privée."
  },
  zh: {
    "Choose currency": "选择货币",
    "Student submissions are excluded from offline drafts; reports are saved privately.": "学生提交内容不会存入离线草稿；报告将私密保存。",
    "Course source materials are excluded from offline drafts; reports are saved privately.": "课程源材料不会存入离线草稿；报告将私密保存。",
    "Completed work is saved to your private library.": "已完成的工作将保存到您的私人资料库。"
  }
};
for (const language of Object.keys(billingCurrencyAndConciseCreateTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], billingCurrencyAndConciseCreateTranslations[language]);
}


const proDetailNavigationTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Choose your Pro plan": "Zaɓi shirin Pro",
    "Review Pro access and select the billing period that works for you.": "Duba damar Pro sannan zaɓi lokacin biyan kuɗin da ya dace da kai.",
    "Back to all plans": "Komawa ga dukkan tsare-tsare"
  },
  ar: {
    "Choose your Pro plan": "اختر خطة Pro",
    "Review Pro access and select the billing period that works for you.": "راجع مزايا Pro واختر فترة الفوترة المناسبة لك.",
    "Back to all plans": "العودة إلى جميع الخطط"
  },
  es: {
    "Choose your Pro plan": "Elige tu plan Pro",
    "Review Pro access and select the billing period that works for you.": "Revisa el acceso Pro y elige el periodo de facturación que más te convenga.",
    "Back to all plans": "Volver a todos los planes"
  },
  fr: {
    "Choose your Pro plan": "Choisissez votre offre Pro",
    "Review Pro access and select the billing period that works for you.": "Consultez l’accès Pro et choisissez la période de facturation qui vous convient.",
    "Back to all plans": "Retour à toutes les offres"
  },
  zh: {
    "Choose your Pro plan": "选择 Pro 方案",
    "Review Pro access and select the billing period that works for you.": "查看 Pro 权益并选择适合您的计费周期。",
    "Back to all plans": "返回所有方案"
  }
};
for (const language of Object.keys(proDetailNavigationTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proDetailNavigationTranslations[language]);
}


const proCheckoutReviewTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Review your Pro order": "Duba odar Pro ɗinka",
    "Confirm your billing selection before secure payment.": "Tabbatar da zaɓin lokacin biyan kuɗi kafin amintaccen biya.",
    "Back to billing options": "Komawa ga zaɓuɓɓukan biyan kuɗi",
    "Pro plan": "Shirin Pro",
    "Billing currency": "Kuɗin biyan kuɗi",
    "Billing period": "Lokacin biyan kuɗi",
    "Total due": "Jimillar kuɗin biya",
    "Payment method": "Hanyar biyan kuɗi",
    "Paystack secure checkout": "Amintaccen biyan kuɗi na Paystack",
    "Payment provider setup is not complete yet.": "Ba a kammala saitin mai samar da biyan kuɗi ba tukuna.",
    "When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.": "Idan an kunna, za a shigar da bayanan kati a amintaccen shafin Paystack. LECTURENEX ba ya adana cikakkun bayanan kati."
  },
  ar: {
    "Review your Pro order": "راجع طلب Pro",
    "Confirm your billing selection before secure payment.": "أكد اختيار الفوترة قبل الدفع الآمن.",
    "Back to billing options": "العودة إلى خيارات الفوترة",
    "Pro plan": "خطة Pro",
    "Billing currency": "عملة الفوترة",
    "Billing period": "فترة الفوترة",
    "Total due": "إجمالي المبلغ المستحق",
    "Payment method": "طريقة الدفع",
    "Paystack secure checkout": "الدفع الآمن عبر Paystack",
    "Payment provider setup is not complete yet.": "لم يكتمل إعداد مزود الدفع بعد.",
    "When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.": "عند التفعيل، ستُدخل بيانات البطاقة في صفحة Paystack الآمنة. لا يخزن LECTURENEX بيانات البطاقة الحساسة."
  },
  es: {
    "Review your Pro order": "Revisa tu pedido Pro",
    "Confirm your billing selection before secure payment.": "Confirma tu selección de facturación antes del pago seguro.",
    "Back to billing options": "Volver a las opciones de facturación",
    "Pro plan": "Plan Pro",
    "Billing currency": "Moneda de facturación",
    "Billing period": "Periodo de facturación",
    "Total due": "Total a pagar",
    "Payment method": "Método de pago",
    "Paystack secure checkout": "Pago seguro con Paystack",
    "Payment provider setup is not complete yet.": "La configuración del proveedor de pagos aún no está completa.",
    "When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.": "Cuando esté habilitado, los datos de la tarjeta se introducirán en la página segura de Paystack. LECTURENEX nunca almacena los datos completos de la tarjeta."
  },
  fr: {
    "Review your Pro order": "Vérifier votre commande Pro",
    "Confirm your billing selection before secure payment.": "Confirmez votre choix de facturation avant le paiement sécurisé.",
    "Back to billing options": "Retour aux options de facturation",
    "Pro plan": "Offre Pro",
    "Billing currency": "Devise de facturation",
    "Billing period": "Période de facturation",
    "Total due": "Total à payer",
    "Payment method": "Mode de paiement",
    "Paystack secure checkout": "Paiement sécurisé Paystack",
    "Payment provider setup is not complete yet.": "La configuration du prestataire de paiement n’est pas encore terminée.",
    "When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.": "Une fois activé, les coordonnées de carte seront saisies sur la page sécurisée de Paystack. LECTURENEX ne stocke jamais les données complètes de carte."
  },
  zh: {
    "Review your Pro order": "查看 Pro 订单",
    "Confirm your billing selection before secure payment.": "请在安全付款前确认您的计费选择。",
    "Back to billing options": "返回计费选项",
    "Pro plan": "Pro 方案",
    "Billing currency": "计费货币",
    "Billing period": "计费周期",
    "Total due": "应付总额",
    "Payment method": "付款方式",
    "Paystack secure checkout": "Paystack 安全结账",
    "Payment provider setup is not complete yet.": "付款服务提供商尚未完成配置。",
    "When enabled, card details will be entered on Paystack's secure page. LECTURENEX never stores raw card details.": "启用后，银行卡信息将在 Paystack 安全页面中输入。LECTURENEX 不会存储完整的银行卡信息。"
  }
};
for (const language of Object.keys(proCheckoutReviewTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], proCheckoutReviewTranslations[language]);
}


const academicAutomationTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Marking and feedback": "Tantancewa da ra'ayi",
    "Course alignment review": "Duba daidaiton darasi",
    "Build a course-to-class teaching sequence": "Gina jerin koyarwa daga darasi zuwa aji",
    "Academic Automation": "Tsarin Aikin Ilimi Mai Sarrafa Kai",
    "One integrated workspace for exams, marking, course alignment and teaching workflows.": "Wuri guda don jarabawa, tantancewa, daidaita darasi da ayyukan koyarwa.",
    "Choose an academic workflow": "Zaɓi aikin ilimi",
    "Examination and assessment production": "Shirya jarabawa da tantancewa",
    "Assessment Marking Studio": "Wurin tantance amsoshi",
    "Course Alignment Checker": "Mai duba daidaiton darasi",
    "Course-to-Class Workflow": "Tsarin darasi zuwa aji",
    "Lecture notes and teaching packs": "Bayanan lacca da kayan koyarwa",
    "Research-to-teaching": "Daga bincike zuwa koyarwa",
    "Course outline and teaching plan": "Tsarin darasi da shirin koyarwa",
    "Presentation deck": "Gabatarwar PowerPoint",
    "Open workspace": "Buɗe wurin aiki",
    "Start selected workflow": "Fara aikin da aka zaɓa",
    "Premium access required": "Ana buƙatar shirin Premium",
    "Your existing Free creation and export tools remain available.": "Kayan ƙirƙira da fitarwa na shirin Free za su ci gaba da aiki.",
    "All workflows use the same course context, saved materials and review-first academic workspace.": "Dukkan ayyuka suna amfani da bayanan darasi da kayan da aka ajiye a wuri guda.",
    "Premium · Locked": "Premium · Kulle",
    "This workflow is not enabled for the current plan.": "Ba a kunna wannan aikin a shirin yanzu ba."
  },
  ar: {
    "Marking and feedback": "التصحيح والتغذية الراجعة",
    "Course alignment review": "مراجعة مواءمة المقرر",
    "Build a course-to-class teaching sequence": "إنشاء تسلسل تدريسي من المقرر إلى الصف",
    "Academic Automation": "الأتمتة الأكاديمية",
    "One integrated workspace for exams, marking, course alignment and teaching workflows.": "مساحة عمل موحدة للامتحانات والتصحيح ومواءمة المقررات وسير أعمال التدريس.",
    "Choose an academic workflow": "اختر سير عمل أكاديمياً",
    "Examination and assessment production": "إعداد الاختبارات والتقييمات",
    "Assessment Marking Studio": "مساحة تصحيح التقييمات",
    "Course Alignment Checker": "مدقق مواءمة المقرر",
    "Course-to-Class Workflow": "سير العمل من المقرر إلى الصف",
    "Lecture notes and teaching packs": "مذكرات المحاضرات وحزم التدريس",
    "Research-to-teaching": "من البحث إلى التدريس",
    "Course outline and teaching plan": "مخطط المقرر وخطة التدريس",
    "Presentation deck": "عرض تقديمي",
    "Open workspace": "فتح مساحة العمل",
    "Start selected workflow": "بدء سير العمل المحدد",
    "Premium access required": "يتطلب الوصول اشتراك Premium",
    "Your existing Free creation and export tools remain available.": "ستظل أدوات الإنشاء والتصدير الحالية في الخطة المجانية متاحة.",
    "All workflows use the same course context, saved materials and review-first academic workspace.": "تستخدم جميع مسارات العمل سياق المقرر والمواد المحفوظة ومساحة أكاديمية موحدة تتيح المراجعة أولاً.",
    "Premium · Locked": "Premium · مقفل",
    "This workflow is not enabled for the current plan.": "هذا المسار غير مفعّل في الخطة الحالية."
  },
  es: {
    "Marking and feedback": "Corrección y comentarios",
    "Course alignment review": "Revisión de alineación del curso",
    "Build a course-to-class teaching sequence": "Crear una secuencia docente del curso al aula",
    "Academic Automation": "Automatización académica",
    "One integrated workspace for exams, marking, course alignment and teaching workflows.": "Un espacio integrado para exámenes, corrección, alineación de cursos y flujos de enseñanza.",
    "Choose an academic workflow": "Elige un flujo de trabajo académico",
    "Examination and assessment production": "Preparación de exámenes y evaluaciones",
    "Assessment Marking Studio": "Espacio de corrección de evaluaciones",
    "Course Alignment Checker": "Comprobador de alineación del curso",
    "Course-to-Class Workflow": "Flujo del curso al aula",
    "Lecture notes and teaching packs": "Apuntes y materiales docentes",
    "Research-to-teaching": "De la investigación a la docencia",
    "Course outline and teaching plan": "Programa del curso y plan docente",
    "Presentation deck": "Presentación",
    "Open workspace": "Abrir espacio de trabajo",
    "Start selected workflow": "Iniciar el flujo seleccionado",
    "Premium access required": "Se requiere acceso Premium",
    "Your existing Free creation and export tools remain available.": "Tus herramientas actuales de creación y exportación del plan Free seguirán disponibles.",
    "All workflows use the same course context, saved materials and review-first academic workspace.": "Todos los flujos utilizan el mismo contexto del curso, materiales guardados y espacio académico con revisión previa.",
    "Premium · Locked": "Premium · Bloqueado",
    "This workflow is not enabled for the current plan.": "Este flujo no está habilitado para el plan actual."
  },
  fr: {
    "Marking and feedback": "Correction et commentaires",
    "Course alignment review": "Vérification de l’alignement du cours",
    "Build a course-to-class teaching sequence": "Créer une séquence pédagogique du cours à la classe",
    "Academic Automation": "Automatisation académique",
    "One integrated workspace for exams, marking, course alignment and teaching workflows.": "Un espace intégré pour les examens, la correction, l’alignement des cours et les activités pédagogiques.",
    "Choose an academic workflow": "Choisissez un flux de travail académique",
    "Examination and assessment production": "Préparation des examens et évaluations",
    "Assessment Marking Studio": "Espace de correction des évaluations",
    "Course Alignment Checker": "Vérification de l’alignement du cours",
    "Course-to-Class Workflow": "Flux du cours vers la classe",
    "Lecture notes and teaching packs": "Notes de cours et dossiers pédagogiques",
    "Research-to-teaching": "De la recherche à l’enseignement",
    "Course outline and teaching plan": "Plan du cours et plan pédagogique",
    "Presentation deck": "Présentation",
    "Open workspace": "Ouvrir l’espace de travail",
    "Start selected workflow": "Démarrer le flux sélectionné",
    "Premium access required": "Accès Premium requis",
    "Your existing Free creation and export tools remain available.": "Vos outils actuels de création et d’exportation Free restent disponibles.",
    "All workflows use the same course context, saved materials and review-first academic workspace.": "Tous les flux utilisent le même contexte de cours, les documents enregistrés et un espace académique avec validation préalable.",
    "Premium · Locked": "Premium · Verrouillé",
    "This workflow is not enabled for the current plan.": "Ce flux n’est pas activé pour l’offre actuelle."
  },
  zh: {
    "Marking and feedback": "评分与反馈",
    "Course alignment review": "课程对齐审查",
    "Build a course-to-class teaching sequence": "构建从课程到课堂的教学序列",
    "Academic Automation": "学术自动化",
    "One integrated workspace for exams, marking, course alignment and teaching workflows.": "一个集成工作区，统一处理考试、评分、课程对齐和教学流程。",
    "Choose an academic workflow": "选择学术工作流程",
    "Examination and assessment production": "考试与评估制作",
    "Assessment Marking Studio": "评估评分工作区",
    "Course Alignment Checker": "课程对齐检查器",
    "Course-to-Class Workflow": "课程到课堂工作流程",
    "Lecture notes and teaching packs": "讲义与教学资料包",
    "Research-to-teaching": "研究成果转化为教学",
    "Course outline and teaching plan": "课程大纲与教学计划",
    "Presentation deck": "演示文稿",
    "Open workspace": "打开工作区",
    "Start selected workflow": "开始所选工作流程",
    "Premium access required": "需要 Premium 权限",
    "Your existing Free creation and export tools remain available.": "您现有的 Free 创建和导出工具仍可继续使用。",
    "All workflows use the same course context, saved materials and review-first academic workspace.": "所有流程共用课程背景、已保存资料和以人工审核为先的学术工作区。",
    "Premium · Locked": "Premium · 已锁定",
    "This workflow is not enabled for the current plan.": "当前套餐未启用此工作流程。"
  }
};
for (const language of Object.keys(academicAutomationTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], academicAutomationTranslations[language]);
}

const academicExportTranslations: Record<Exclude<UiLanguage, "en">, Record<string, string>> = {
  ha: {
    "Word document": "Takardar Word",
    "Editable DOCX document with headings and tables": "Takardar DOCX da za a iya gyarawa, mai taken sashe da tebura",
    "Excel workbook": "Littafin aiki na Excel",
    "XLSX workbook with an overview and structured tables": "Littafin XLSX mai taƙaitaccen bayani da tebura",
    "CSV data": "Bayanan CSV",
    "Portable CSV data for spreadsheet tools": "Bayanan CSV don amfani da manhajojin tebura",
    "Preparing your Word document…": "Ana shirya takardar Word…",
    "Your editable Word document is ready. You can share it or open it in an office app.": "An shirya takardar Word mai gyarawa. Za ka iya rabawa ko buɗewa a manhajar ofis.",
    "The Word document could not be created. Please try again.": "Ba a iya ƙirƙirar takardar Word ba. Sake gwadawa.",
    "Preparing your Excel workbook…": "Ana shirya littafin Excel…",
    "Your Excel workbook is ready to edit and share.": "An shirya littafin Excel don gyarawa da rabawa.",
    "The Excel workbook could not be created. Please try again.": "Ba a iya ƙirƙirar littafin Excel ba. Sake gwadawa.",
    "Preparing your CSV file…": "Ana shirya fayil ɗin CSV…",
    "Your CSV file is ready to use in spreadsheet tools.": "Fayil ɗin CSV ya shirya don amfani da manhajojin tebura.",
    "The CSV file could not be created. Please try again.": "Ba a iya ƙirƙirar fayil ɗin CSV ba. Sake gwadawa."
  },
  ar: {
    "Word document": "مستند Word",
    "Editable DOCX document with headings and tables": "مستند DOCX قابل للتحرير يتضمن عناوين وجداول",
    "Excel workbook": "مصنف Excel",
    "XLSX workbook with an overview and structured tables": "مصنف XLSX يتضمن نظرة عامة وجداول منظمة",
    "CSV data": "بيانات CSV",
    "Portable CSV data for spreadsheet tools": "بيانات CSV قابلة للاستخدام في تطبيقات الجداول",
    "Preparing your Word document…": "جارٍ إعداد مستند Word…",
    "Your editable Word document is ready. You can share it or open it in an office app.": "أصبح مستند Word القابل للتحرير جاهزاً. يمكنك مشاركته أو فتحه في تطبيق مكتبي.",
    "The Word document could not be created. Please try again.": "تعذر إنشاء مستند Word. حاول مرة أخرى.",
    "Preparing your Excel workbook…": "جارٍ إعداد مصنف Excel…",
    "Your Excel workbook is ready to edit and share.": "أصبح مصنف Excel جاهزاً للتحرير والمشاركة.",
    "The Excel workbook could not be created. Please try again.": "تعذر إنشاء مصنف Excel. حاول مرة أخرى.",
    "Preparing your CSV file…": "جارٍ إعداد ملف CSV…",
    "Your CSV file is ready to use in spreadsheet tools.": "أصبح ملف CSV جاهزاً للاستخدام في تطبيقات الجداول.",
    "The CSV file could not be created. Please try again.": "تعذر إنشاء ملف CSV. حاول مرة أخرى."
  },
  es: {
    "Word document": "Documento Word",
    "Editable DOCX document with headings and tables": "Documento DOCX editable con títulos y tablas",
    "Excel workbook": "Libro de Excel",
    "XLSX workbook with an overview and structured tables": "Libro XLSX con resumen y tablas estructuradas",
    "CSV data": "Datos CSV",
    "Portable CSV data for spreadsheet tools": "Datos CSV compatibles con herramientas de hojas de cálculo",
    "Preparing your Word document…": "Preparando el documento Word…",
    "Your editable Word document is ready. You can share it or open it in an office app.": "El documento Word editable está listo para compartir o abrir en una aplicación de oficina.",
    "The Word document could not be created. Please try again.": "No se pudo crear el documento Word. Inténtalo de nuevo.",
    "Preparing your Excel workbook…": "Preparando el libro de Excel…",
    "Your Excel workbook is ready to edit and share.": "El libro de Excel está listo para editar y compartir.",
    "The Excel workbook could not be created. Please try again.": "No se pudo crear el libro de Excel. Inténtalo de nuevo.",
    "Preparing your CSV file…": "Preparando el archivo CSV…",
    "Your CSV file is ready to use in spreadsheet tools.": "El archivo CSV está listo para usar en hojas de cálculo.",
    "The CSV file could not be created. Please try again.": "No se pudo crear el archivo CSV. Inténtalo de nuevo."
  },
  fr: {
    "Word document": "Document Word",
    "Editable DOCX document with headings and tables": "Document DOCX modifiable avec titres et tableaux",
    "Excel workbook": "Classeur Excel",
    "XLSX workbook with an overview and structured tables": "Classeur XLSX avec aperçu et tableaux structurés",
    "CSV data": "Données CSV",
    "Portable CSV data for spreadsheet tools": "Données CSV compatibles avec les tableurs",
    "Preparing your Word document…": "Préparation du document Word…",
    "Your editable Word document is ready. You can share it or open it in an office app.": "Votre document Word modifiable est prêt à être partagé ou ouvert dans une application bureautique.",
    "The Word document could not be created. Please try again.": "Impossible de créer le document Word. Veuillez réessayer.",
    "Preparing your Excel workbook…": "Préparation du classeur Excel…",
    "Your Excel workbook is ready to edit and share.": "Votre classeur Excel est prêt à être modifié et partagé.",
    "The Excel workbook could not be created. Please try again.": "Impossible de créer le classeur Excel. Veuillez réessayer.",
    "Preparing your CSV file…": "Préparation du fichier CSV…",
    "Your CSV file is ready to use in spreadsheet tools.": "Votre fichier CSV est prêt à être utilisé dans un tableur.",
    "The CSV file could not be created. Please try again.": "Impossible de créer le fichier CSV. Veuillez réessayer."
  },
  zh: {
    "Word document": "Word 文档",
    "Editable DOCX document with headings and tables": "包含标题和表格的可编辑 DOCX 文档",
    "Excel workbook": "Excel 工作簿",
    "XLSX workbook with an overview and structured tables": "包含概览和结构化表格的 XLSX 工作簿",
    "CSV data": "CSV 数据",
    "Portable CSV data for spreadsheet tools": "可用于电子表格工具的 CSV 数据",
    "Preparing your Word document…": "正在准备 Word 文档…",
    "Your editable Word document is ready. You can share it or open it in an office app.": "可编辑的 Word 文档已准备就绪，可以分享或使用办公应用打开。",
    "The Word document could not be created. Please try again.": "无法创建 Word 文档，请重试。",
    "Preparing your Excel workbook…": "正在准备 Excel 工作簿…",
    "Your Excel workbook is ready to edit and share.": "Excel 工作簿已准备就绪，可以编辑和分享。",
    "The Excel workbook could not be created. Please try again.": "无法创建 Excel 工作簿，请重试。",
    "Preparing your CSV file…": "正在准备 CSV 文件…",
    "Your CSV file is ready to use in spreadsheet tools.": "CSV 文件已准备就绪，可在电子表格工具中使用。",
    "The CSV file could not be created. Please try again.": "无法创建 CSV 文件，请重试。"
  }
};
for (const language of Object.keys(academicExportTranslations) as Array<Exclude<UiLanguage, "en">>) {
  Object.assign(dictionaries[language], academicExportTranslations[language]);
}

// The paid entitlement remains internally keyed as "pro"; the public product
// is named Premium. Keep the short "Pro" account badge as the sole exception.
const premiumUiTranslationAliases: Record<string, string> = {
  "Premium": "Pro", "Premium plan": "Pro plan", "Premium features": "Pro features",
  "Premium tools": "Pro features",
  "Premium academic tools": "Pro features",
  "Premium academic automation": "Pro academic automation", "Unlock Premium": "Unlock Pro",
  "View Premium access options": "View Pro access options",
  "Choose your Premium billing period": "Choose your Pro billing period",
  "PREMIUM BILLING OPTIONS": "PRO BILLING OPTIONS", "Choose your Premium plan": "Choose your Pro plan",
  "Review Premium access and select the billing period that works for you.": "Review Pro access and select the billing period that works for you.",
  "Compare Free and Premium together. Select Premium to reveal the available billing periods.": "Compare Free and Pro together. Select Pro to reveal the available billing periods.",
  "Select Premium to view billing periods and currency options.": "Select Pro to view billing periods and currency options.",
  "Review your Premium order": "Review your Pro order", "Premium access status": "Pro access status",
  "PREMIUM ACCESS CONFIRMED": "PRO ACCESS CONFIRMED", "Congratulations — Premium is unlocked.": "Congratulations — Pro is unlocked.",
  "Can I upgrade to Premium now?": "Can I upgrade to Pro now?",
  "Premium prices by selecting the Premium plan.": "Pro prices by selecting the Pro plan.", "LECTURENEX PREMIUM": "LECTURENEX PRO",
  "Premium account access is verified securely when the task starts.": "Pro account access is verified securely when the task starts.",
  "Other AI generation languages are available with Premium.": "Other AI generation languages are available with Pro.",
  "Choose English on Free, or view Premium to unlock the other generation languages": "Choose English on Free, or view Pro to unlock the other generation languages",
  "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Premium.": "Explore rubric-based marking, course alignment reviews and connected teaching workflows with Pro.",
  "Discover LECTURENEX Premium": "Discover LECTURENEX Pro",
  "Unlock Premium to start the guided course-to-class workflow.": "Unlock Pro to start the guided course-to-class workflow.",
  "Upgrade to Premium to use this specialist studio.": "Upgrade to Pro to use this specialist studio."
};
for (const language of Object.keys(dictionaries) as Array<Exclude<UiLanguage, "en">>) {
  const dictionary = dictionaries[language];
  for (const [premiumKey, proKey] of Object.entries(premiumUiTranslationAliases)) {
    const source = dictionary[proKey] || proKey;
    dictionary[premiumKey] = source.replace(/\bPRO\b/g, "PREMIUM").replace(/\bPro\b/g, "Premium");
  }
}

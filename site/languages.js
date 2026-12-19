// Translate UI labels only. The original task text, German examples and the learner's work are preserved.
(() => {
  const rows = `
Sprache|Language|Langue|اللغة
Übung abgeschlossen. Dein Stand ist gespeichert.|Exercise completed. Progress saved.|Exercice terminé. Progression enregistrée.|اكتمل التمرين وحُفظ تقدمك.
Bearbeitungsstand gespeichert.|Status saved.|État enregistré.|تم حفظ الحالة.
Deine Sicherung wird heruntergeladen.|Downloading your backup.|Téléchargement de la sauvegarde.|جارٍ تنزيل النسخة.
Sicherung importiert. Deine Stände wurden zusammengeführt.|Backup imported and progress merged.|Sauvegarde importée et progression fusionnée.|تم استيراد النسخة ودمج التقدّم.
Import fehlgeschlagen. Prüfe die JSON-Sicherung (max. 8 MB) und den Speicherplatz.|Import failed. Check your JSON backup (8 MB maximum) and available space.|Import impossible. Vérifie le fichier JSON (8 Mo maximum) et l’espace libre.|فشل الاستيراد. راجع ملف JSON (8 ميغابايت كحد أقصى) والمساحة المتاحة.
Speichern fehlgeschlagen · Sicherung exportieren|Save failed · export a backup|Échec de l’enregistrement · exporte une sauvegarde|تعذّر الحفظ · صدّر نسخة
Lokaler Speicher nicht verfügbar · bitte sichern|Storage unavailable · back up your work|Stockage indisponible · sauvegarde tes données|التخزين غير متاح · احفظ نسخة
Bei „weil“, „dass“ und „wenn“ steht das konjugierte Verb am Ende.|With “weil”, “dass” and “wenn”, put the conjugated verb last.|Avec « weil », « dass » et « wenn », place le verbe conjugué à la fin.|مع weil وdass وwenn يأتي الفعل المصرف في نهاية الجملة التابعة.
Vergleiche die Inhalte, den Ton und den Aufbau. Die Beispiele wurden zum Üben erstellt. Andere Antworten sind möglich.|Compare content, tone and structure. These are practice examples. Other answers are possible.|Compare le contenu, le ton et la structure. Ce sont des exemples. D’autres réponses sont possibles.|قارن المضمون والأسلوب والبنية. هذه نماذج تدريبية وإجابات أخرى ممكنة.
Übe die kurzen Beispiele mit eigenen Details. Für die Präsentation ist ein Thema ausgewählt. Die Beispiele wurden zum Üben erstellt. Andere Antworten sind möglich.|Add your own details. One presentation topic is shown as an example. Other answers are possible.|Ajoute tes détails. Un sujet de présentation est donné en exemple. D’autres réponses sont possibles.|أضف تفاصيلك. اخترنا موضوعاً واحداً كمثال للعرض. إجابات أخرى ممكنة.
Dein Material. Transparent geordnet.|Your material|Tes documents|ملفاتك
Die Originaldateien bleiben erhalten. In der Sammlung werden doppelte Aufgaben ausgeblendet.|Original files are preserved. Duplicate exercises are hidden.|Les fichiers originaux sont conservés et les doublons masqués.|الملفات الأصلية محفوظة والتمارين المكررة مخفية.
PDF-Dateien geprüft|PDFs reviewed|PDF vérifiés|ملفات فُحصت
Übungen in vier Modulen|Exercises across four modules|Exercices en quatre modules|تمارين في أربع وحدات
Doppelte Auszüge ausgeblendet|Duplicates hidden|Doublons masqués|تكرارات مخفية
Geprüfte Quellen|Sources reviewed|Sources vérifiées|المصادر المراجعة
Dublettenprüfung|Duplicate check|Doublons|مراجعة التكرار
Wie die Korrektur funktioniert|How marking works|Comment fonctionne la correction|طريقة التصحيح
Original-Lösungsschlüssel ↗|Original answer key ↗|Corrigé original ↗|الحل الأصلي ↗
Prüfbericht öffnen ↗|Open report ↗|Ouvrir le rapport ↗|فتح التقرير ↗
Gemischte Trainingsblätter|Mixed practice sheets|Exercices mixtes|تمارين متنوعة
Öffne deine erste Übung. Dein Lernverlauf erscheint dann hier.|Start an exercise to see your history here.|Ouvre un exercice pour voir ton historique ici.|افتح تمريناً لترى سجلّك هنا.
Wähle eine Audiodatei bis 200 MB.|Choose audio up to 200 MB.|Choisis un audio de 200 Mo maximum.|اختر ملفاً صوتياً حتى 200 ميغابايت.
Audiodatei nicht lesbar.|Unable to play this file.|Impossible de lire ce fichier.|تعذّر تشغيل الملف.
Audio konnte nicht geladen werden. Seite neu laden oder MP3 direkt öffnen.|Reload the page or open the MP3 directly.|Recharge la page ou ouvre le MP3 directement.|أعد تحميل الصفحة أو افتح الملف مباشرة.
Die 60 Minuten kannst du selbst aufteilen.|Divide the 60 minutes as you wish.|Répartis les 60 minutes comme tu veux.|وزّع الدقائق الستين كما تشاء.
Präsentation und Rückfragen · Teile 2 und 3|Presentation and questions · Parts 2 and 3|Exposé et questions · Parties 2 et 3|عرض وأسئلة · الجزآن 2 و3
Lernansicht|Study view|Vue d’étude|وضع الدراسة
DEIN LERNPLATZ|STUDY SPACE|ESPACE D’ÉTUDE|مساحة التعلّم
DEINE VORBEREITUNG|PREPARATION|PRÉPARATION|التحضير
Übersicht|Overview|Accueil|الرئيسية
Prüfungssammlung|Exam library|Examens|الاختبارات
Aufbau & Redemittel|Study guides|Fiches pratiques|دليل التعبير
Mein Fortschritt|My progress|Ma progression|تقدّمي
Quellen & Lösungen|Sources & answers|Sources et corrigés|المصادر والحلول
SCHRITT FÜR SCHRITT|STEP BY STEP|PAS À PAS|خطوة بخطوة
Jeden Tag ein Stück weiter.|A little every day.|Un peu chaque jour.|تقدّم قليلاً كل يوم.
Mein Lernplatz|My study space|Mon espace|مساحة الدراسة
☀ Hell|☀ Light|☀ Clair|☀ فاتح
☾ Dunkel|☾ Dark|☾ Sombre|☾ داكن
Hellmodus einschalten|Use light mode|Mode clair|الوضع الفاتح
Dunkelmodus einschalten|Use dark mode|Mode sombre|الوضع الداكن
☰ Menü|☰ Menu|☰ Menu|☰ القائمة
✕ Schließen|✕ Close|✕ Fermer|✕ إغلاق
Menü öffnen|Open menu|Ouvrir le menu|فتح القائمة
Menü schließen|Close menu|Fermer le menu|إغلاق القائمة
Hauptnavigation|Main menu|Menu principal|القائمة الرئيسية
Wähle ein Modul oder setze deine letzte Übung fort.|Choose a module or resume your last exercise.|Choisis un module ou reprends ton dernier exercice.|اختر وحدة أو تابع تمرينك الأخير.
DEIN NÄCHSTER SCHRITT|CONTINUE|REPRENDRE|متابعة
BEREIT FÜR DEINEN NÄCHSTEN SCHRITT?|GET STARTED|POUR COMMENCER|البداية
Deine letzte Übung|Your last exercise|Ton dernier exercice|تمرينك الأخير
Bereit für die erste Übung?|Ready to practise?|Prêt à commencer ?|هل أنت مستعد للتمرّن؟
Weiterlernen|Resume|Continuer|متابعة
Sammlung entdecken|Browse exams|Voir les examens|تصفّح الاختبارات
Deine vier Module|Your four modules|Tes quatre modules|الوحدات الأربع
Alle Übungen ansehen ↗|View all exercises ↗|Tous les exercices ↗|كل التمارين ↗
# Übungen · # Teile|# exercises · # parts|# exercices · # parties|# تمارين · # أجزاء
# / # abgeschlossen|# / # done|# / # terminés|# / # مكتمل
# Übungen aus deinen Materialien. In Ruhe lernen, Antworten prüfen und Fortschritt sehen.|# exercises from your materials. Practise, check answers and track progress.|# exercices de tes documents. Entraîne-toi et suis tes résultats.|# تمريناً من ملفاتك. تدرّب وراجع الإجابات وتابع تقدّمك.
Zuletzt in Arbeit|Recently opened|Exercices récents|تمارين حديثة
Dein Anfang ist gemacht|Start here|Pour commencer|ابدأ هنا
# erledigt|# done|# terminés|# مكتمل
Wähle eine Übung aus. Hier findest du anschließend deinen letzten Stand – mit Seite, Antworten und Notizen.|Open an exercise to save your page, answers and notes here.|Ouvre un exercice pour retrouver ici ta page, tes réponses et tes notes.|افتح تمريناً لتجد هنا الصفحة وإجاباتك وملاحظاتك.
Weiter ↗|Resume ↗|Continuer ↗|متابعة ↗
DEIN KLEINER LERNIMPULS|STUDY TIP|CONSEIL|نصيحة
Schreiben und Sprechen|Writing and speaking|Expression écrite et orale|الكتابة والمحادثة
Aufbau, Redemittel und Satzmuster für alle Teile in Schreiben und Sprechen. Mit Beispielen zum Üben.|Structure, phrases and examples for each writing and speaking task.|Structure, expressions et exemples pour chaque partie écrite et orale.|خطوات وعبارات وأمثلة لكل جزء من الكتابة والمحادثة.
Aufbau & Redemittel öffnen ↗|Open guides ↗|Voir les fiches ↗|افتح الدليل ↗
Alle Übungen|All exercises|Tous les exercices|كل التمارين
Originalaufgaben, nach Modulen geordnet. Doppelte Auszüge erscheinen nur einmal.|Exam tasks grouped by module, without duplicates.|Exercices par module, sans doublons.|تمارين حسب الوحدة، دون تكرار.
Alle Module|All modules|Tous les modules|كل الوحدات
Lesen|Reading|Lecture|القراءة
Hören|Listening|Écoute|الاستماع
Schreiben|Writing|Écriture|الكتابة
Sprechen|Speaking|Oral|المحادثة
Übungen suchen|Find exercises|Rechercher|بحث
Suchen: Test, Thema oder Text …|Search tests, topics or text …|Examen, sujet ou texte …|بحث عن اختبار أو موضوع أو نص …
Sammlung|Collection|Collection|المجموعة
Alle Sammlungen|All collections|Toutes les collections|كل المجموعات
Bearbeitungsstand|Status|État|الحالة
Jeder Stand|All statuses|Tous les états|كل الحالات
Noch offen|Not started|À faire|لم يبدأ
In Arbeit|In progress|En cours|قيد الإنجاز
Abgeschlossen|Completed|Terminé|مكتمل
1 Übung gefunden|1 exercise found|1 exercice trouvé|تم العثور على تمرين واحد
1 Übung · 1 Teil|1 exercise · 1 part|1 exercice · 1 partie|تمرين واحد · جزء واحد
# Übungen gefunden|# exercises found|# exercices trouvés|عدد التمارين #
Keine Übung gefunden. Passe deine Suche oder Filter an.|No matches. Change your search or filters.|Aucun résultat. Modifie tes filtres.|لا توجد نتائج. غيّر البحث أو عوامل التصفية.
✓ Lösungsschlüssel|✓ Answer key|✓ Corrigé|✓ الحلول
Lernlösung vorhanden|Example available|Exemple disponible|نموذج متوفر
Musterantworten|Model answers|Exemples|نماذج الإجابات
Schlüssel online|Online key|Corrigé en ligne|الحل على الإنترنت
Üben|Practise|Commencer|ابدأ
Öffnen|Open|Ouvrir|افتح
Prüfungssammlung / Übung|Exam library / Practice|Examens / Exercice|الاختبارات / تمرين
Modelltest #|Practice test #|Examen blanc #|اختبار تجريبي #
Hören · # Teile · mit Übungsaudio|Listening · # parts · practice audio|Écoute · # parties · audio d’entraînement|استماع · # أجزاء · تسجيل تدريبي
Hören · # Teile · mit Lösungen · MP3-Audio vorhanden|Listening · # parts · key and MP3|Écoute · # parties · corrigé et MP3|استماع · # أجزاء · حلول وتسجيل
Lesen · alle # Teile · # Aufgaben|Reading · # parts · # questions|Lecture · # parties · # questions|قراءة · # أجزاء · # سؤالاً
Lesen · # Teile · # Aufgaben|Reading · # parts · # questions|Lecture · # parties · # questions|قراءة · # أجزاء · # سؤالاً
Lesen · # Teile · # Aufgaben · mit Lösungen|Reading · # parts · # questions with key|Lecture · # parties · # questions corrigées|قراءة · # أجزاء · # سؤالاً مع الحلول
Schreiben · # Aufgaben|Writing · # tasks|Écriture · # tâches|كتابة · # مهام
Schreiben · # Aufgaben auf einer Buchseite|Writing · # tasks on one page|Écriture · # tâches sur une page|كتابة · # مهام في صفحة
Sprechen · Planung, zwei Präsentationsthemen und Rückfragen|Speaking · planning, two topics and questions|Oral · organisation, deux sujets et questions|محادثة · تخطيط وموضوعان وأسئلة
Timer in Minuten|Timer in minutes|Minuteur en minutes|المؤقت بالدقائق
Timer zurücksetzen|Reset timer|Réinitialiser|إعادة ضبط المؤقت
Ton testen|Test sound|Tester le son|جرّب الصوت
Min.|min|min|دقيقة
▶ Start|▶ Start|▶ Démarrer|▶ ابدأ
Ⅱ Pause|Ⅱ Pause|Ⅱ Pause|Ⅱ إيقاف
▶ Weiter|▶ Resume|▶ Reprendre|▶ متابعة
Neu starten|Restart|Relancer|إعادة التشغيل
Zeit abgelaufen|Time’s up|Temps écoulé|انتهى الوقت
Zeit abgelaufen. Deine Antworten sind gespeichert.|Time’s up. Your answers are saved.|Temps écoulé. Réponses enregistrées.|انتهى الوقت. حُفظت إجاباتك.
Originalaufnahme|Original audio|Audio original|التسجيل الأصلي
Übungsaudio · KI|Practice audio · AI|Audio d’entraînement · IA|تسجيل تدريبي · صوت اصطناعي
Kurze Übung mit synthetischer Stimme. Die Texte sind neu geschrieben. In Teil 4 entsprechen A, B und C den Spalten von links nach rechts.|Short practice with new scripts and a synthetic voice. In Part 4, A, B and C are the columns from left to right.|Exercice court avec de nouveaux textes et une voix de synthèse. En partie 4, A, B et C désignent les colonnes de gauche à droite.|تدريب قصير بنصوص جديدة وصوت اصطناعي. في الجزء 4 تمثّل A وB وC الأعمدة من اليسار إلى اليمين.
Hörteil|Audio part|Partie audio|الجزء الصوتي
Tempo|Speed|Vitesse|السرعة
Optionen|Options|Options|خيارات
Von vorn|Replay|Rejouer|من البداية
MP3 speichern ↓|Download MP3 ↓|Télécharger MP3 ↓|تنزيل MP3 ↓
Quelle ↗|Source ↗|Source ↗|المصدر ↗
Ganzer Test auf YouTube ↗|Full test on YouTube ↗|Test complet sur YouTube ↗|الاختبار الكامل على يوتيوب ↗
Eigene Audiodatei auswählen|Choose your audio|Choisir un fichier audio|اختر ملفاً صوتياً
Audio wird geladen …|Loading audio …|Chargement audio …|تحميل الصوت …
Fortgesetzt bei #:#|Resumed at #:#|Reprise à #:#|استئناف عند #:#
▤ Aufgabe|▤ Task|▤ Sujet|▤ التمرين
✎ Antworten & Lösungen|✎ Answers & key|✎ Réponses et corrigé|✎ الإجابات والحلول
Seite|Page|Page|صفحة
Vorherige Seite|Previous page|Page précédente|الصفحة السابقة
Nächste Seite|Next page|Page suivante|الصفحة التالية
Original ↗|Original ↗|Original ↗|الأصل ↗
Verkleinern|Zoom out|Zoom arrière|تصغير
Vergrößern|Zoom in|Zoom avant|تكبير
An Breite anpassen|Fit to width|Ajuster à la largeur|ملاءمة العرض
Meine Bearbeitung|My answers|Mes réponses|إجاباتي
Lösungen & Check|Review|Corrigé|المراجعة
Teil #|Part #|Partie #|الجزء #
Teil # abschließen|Finish part #|Terminer la partie #|إنهاء الجزء #
Teil # wieder öffnen|Reopen part #|Rouvrir la partie #|إعادة فتح الجزء #
Merken für später|Notes|Notes|ملاحظات
Hier habe ich aufgehört / neue Wörter / offene Fragen …|Where I stopped, new words, questions …|Où je me suis arrêté, vocabulaire, questions …|أين توقفت، كلمات جديدة، أسئلة …
Korrektur anzeigen|Show answers|Voir le corrigé|عرض الحلول
Antwort #|Answer #|Réponse #|إجابة #
Aufgaben #–#. Trage deine Antworten ein. Lösungen bleiben bis zur Korrektur verborgen.|Questions #–#. Enter your answers before checking the key.|Questions # à #. Réponds avant de consulter le corrigé.|الأسئلة من # إلى #. أجب قبل عرض الحلول.
Seite, Antworten und Entwürfe werden beim Bearbeiten gespeichert. Richtzeit für das Modul: # Minuten.|Pages, answers and drafts save automatically. Suggested time: # min.|Enregistrement automatique des pages, réponses et brouillons. Durée indicative de # min.|تُحفظ الصفحة والإجابات والمسودات تلقائياً. الوقت المقترح # دقيقة.
Schreibe deinen eigenen Text. Der Entwurf wird automatisch gespeichert.|Write your text. Your draft saves automatically.|Écris ton texte. Le brouillon est enregistré automatiquement.|اكتب نصك. تُحفظ المسودة تلقائياً.
Notiere Stichwörter und übe anschließend laut. Frei sprechen, Beispiele nennen und auf die Zeit achten.|Write keywords and practise aloud. Give examples and watch the time.|Note des mots-clés puis entraîne-toi à voix haute. Donne des exemples et surveille le temps.|دوّن كلمات مفتاحية وتدرّب بصوت عالٍ. أعط أمثلة وانتبه للوقت.
Dein Text|Your text|Ton texte|نصك
Deine Stichpunkte|Your notes|Tes idées|أفكارك
Hier beginnt dein Text …|Start writing in German …|Commence à écrire en allemand …|اكتب بالألمانية …
Meine Ideen und Beispiele …|Ideas and examples …|Idées et exemples …|أفكار وأمثلة …
# Wörter|# words|# mots|# كلمة
# Wörter · Richtwert: ca. #|# words · aim for #|# mots · objectif #|# كلمة · الهدف #
Aufbau & Redemittel für Teil # ↗|Guide for part # ↗|Fiche de la partie # ↗|دليل الجزء # ↗
Bereit zum Vergleichen?|Ready to check?|Prêt à vérifier ?|هل أنت مستعد للمراجعة؟
Öffne die Lösungen, wenn du mit deiner Bearbeitung fertig bist.|Reveal the key when you finish.|Consulte le corrigé après avoir terminé.|اعرض الحلول عند الانتهاء.
Lösungsschlüssel · Onlinequelle|Answer key · online source|Corrigé · source en ligne|حلول من الإنترنت
Lösungsschlüssel · dein PDF|Answer key · your PDF|Corrigé · ton PDF|حلول من ملفك
# richtig · # falsch · # offen|# correct · # wrong · # blank|# justes · # fausses · # sans réponse|# صحيحة · # خاطئة · # بلا إجابة
Lösungen ausblenden|Hide answers|Masquer le corrigé|إخفاء الحلول
Als abgeschlossen markieren ✓|Mark complete ✓|Marquer comme terminé ✓|وضع علامة اكتمال ✓
Onlinequelle öffnen ↗|Online source ↗|Source en ligne ↗|المصدر الإلكتروني ↗
Originalschlüssel öffnen ↗|Open original key ↗|Corrigé original ↗|الحل الأصلي ↗
Beispiel · # Wörter|Example · # words|Exemple · # mots|مثال · # كلمة
Beispieldialog|Sample conversation|Exemple de dialogue|مثال حوار
Kurzpräsentation|Short presentation|Exposé court|عرض قصير
Rückmeldung und Frage|Feedback and question|Avis et question|تعليق وسؤال
Aufbau & Redemittel →|Open guide →|Voir la fiche →|الدليل ←
Mein Lernverlauf|Study history|Historique|سجلّ الدراسة
Deine Antworten, Texte, Notizen und Seitenstände werden in diesem Browser gespeichert.|Your work and page positions are saved in this browser.|Tes réponses, textes, notes et pages sont enregistrés dans ce navigateur.|تُحفظ إجاباتك ونصوصك وملاحظاتك وصفحاتك في هذا المتصفح.
Übungen abgeschlossen|Completed|Terminés|تمارين مكتملة
Übungen in Arbeit|In progress|En cours|قيد الإنجاز
Minuten mit laufendem Timer|Timed minutes|Minutes chronométrées|دقائق بالمؤقت
Dein Lernverlauf|Your activity|Ton activité|نشاطك
# begonnen|# started|# commencés|بدأت #
ÜBUNG|EXERCISE|EXERCICE|التمرين
MODUL|MODULE|MODULE|الوحدة
STAND|STATUS|ÉTAT|الحالة
ZULETZT|LAST USED|DERNIÈRE VISITE|آخر زيارة
↓ Fortschritt sichern|↓ Back up progress|↓ Sauvegarder|↓ حفظ نسخة
↑ Sicherung importieren|↑ Import backup|↑ Importer|↑ استيراد نسخة
Dein Fortschritt gehört zu diesem Browser und dieser Webadresse. Ein anderer Browser, ein anderes Gerät oder das Löschen der Browserdaten übernimmt ihn nicht automatisch. Sichere deine Daten regelmäßig und importiere sie bei Bedarf wieder.|Progress stays in this browser at this address. Export a backup before switching browsers, devices or clearing data.|La progression reste dans ce navigateur à cette adresse. Sauvegarde avant de changer d’appareil ou de navigateur ou d’effacer tes données.|يبقى تقدّمك في هذا المتصفح وهذا العنوان. احفظ نسخة قبل تبديل الجهاز أو المتصفح أو مسح البيانات.
Eine Sicherung enthält alle eigenen Texte und Antworten. Beim Import werden bestehende Stände je Übung zusammengeführt; der zuletzt geänderte Stand bleibt erhalten.|Backups include your texts and answers. Import keeps the latest version of each exercise.|La sauvegarde contient tes textes et réponses. L’import garde la version la plus récente de chaque exercice.|النسخة تشمل نصوصك وإجاباتك. يحتفظ الاستيراد بأحدث نسخة لكل تمرين.
Aufbau und Satzmuster|Structure and sentence patterns|Structure et modèles de phrases|البنية وأنماط الجمل
Satzmuster, Grammatik und Beispiele für alle drei Teile in Schreiben und Sprechen.|Grammar and examples for all three writing and speaking parts.|Grammaire et exemples pour les trois parties de l’écrit et de l’oral.|قواعد وأمثلة للأجزاء الثلاثة في الكتابة والمحادثة.
Der Aufbau|Structure|Structure|البنية
Deine Redemittel|Useful phrases|Expressions utiles|عبارات مفيدة
Satzbau|Word order|Ordre des mots|ترتيب الكلمات
Vergleiche die markierten Verben. Nach „weil“ steht das Verb am Ende, nach „denn“ bleibt es an zweiter Stelle. Direkt nach „deshalb“ folgt das Verb.|Compare the highlighted verbs. With “weil” the verb goes last. After “denn” keep the usual subject–verb order. Put the verb immediately after “deshalb”.|Compare les verbes surlignés. Avec « weil », le verbe va à la fin. Après « denn », garde l’ordre sujet-verbe. Après « deshalb », place le verbe directement.|قارن الأفعال المظللة. مع «weil» يأتي الفعل في النهاية. بعد «denn» يبقى ترتيب الفاعل ثم الفعل. بعد «deshalb» يأتي الفعل مباشرة.
Ein Lernbeispiel|Worked example|Exemple|مثال
Passende Übungen öffnen ↗|Related exercises ↗|Exercices associés ↗|تمارين مناسبة ↗
Drucken|Print|Imprimer|طباعة
Erneut versuchen|Try again|Réessayer|حاول مرة أخرى
Lösungen werden geladen …|Loading answers …|Chargement des réponses …|جارٍ تحميل الإجابات …
Bitte warte eine Minute und versuche es erneut.|Wait a minute and try again.|Patientez une minute et réessayez.|انتظر دقيقة ثم حاول مجددًا.
Die Lösungen konnten nicht geladen werden.|Could not load the answers.|Impossible de charger les réponses.|تعذر تحميل الإجابات.
© 2026 B1 Kompass · Eigene Inhalte vorbehalten. Rechte an Fremdmaterial liegen bei den jeweiligen Urhebern.|© 2026 B1 Kompass · Rights reserved for original content. Third-party materials belong to their respective rights holders.|© 2026 B1 Kompass · Droits réservés sur le contenu original. Les documents tiers appartiennent à leurs titulaires respectifs.|© 2026 B1 Kompass · حقوق المحتوى الأصلي محفوظة. تعود حقوق مواد الجهات الأخرى إلى أصحابها.
PDF herunterladen|Download PDF|Télécharger le PDF|تنزيل ملف PDF
Dein ursprüngliches Tafelbild ansehen|View class photo|Voir le tableau|صورة السبورة
Eine persönliche E-Mail|Personal email|Courriel amical|رسالة شخصية
Die eigene Meinung äußern|Express an opinion|Donner son opinion|التعبير عن الرأي
Eine höfliche kurze E-Mail|Short formal email|Courriel formel court|رسالة رسمية قصيرة
Gemeinsam etwas planen|Plan together|Planifier ensemble|التخطيط معاً
Ein Thema präsentieren|Present a topic|Présenter un sujet|تقديم موضوع
Rückmeldung geben & Fragen stellen|Feedback and questions|Avis et questions|التعليق وطرح الأسئلة
`
    .trim()
    .split("\n")
    .map((line) => line.split("|"));

  const languages = ["de", "en", "fr", "ar"];
  const labels = new Map(rows.map((row) => [row[0], row]));
  const names = {
    "Text verstehen": ["Understand a text", "Comprendre un texte", "فهم نص"],
    Presseartikel: ["Articles", "Articles", "مقالات"],
    "Anzeigen zuordnen": [
      "Match the ads",
      "Associer les annonces",
      "مطابقة الإعلانات",
    ],
    "Meinungen verstehen": [
      "Understand opinions",
      "Comprendre les opinions",
      "فهم الآراء",
    ],
    "Informationen finden": [
      "Find information",
      "Chercher une information",
      "البحث عن معلومات",
    ],
    "Kurze Texte": ["Short texts", "Textes courts", "نصوص قصيرة"],
    "Ein längerer Text": ["Longer text", "Texte long", "نص طويل"],
    "Ein Gespräch": ["Conversation", "Conversation", "حوار"],
    "Eine Diskussion": ["Discussion", "Discussion", "نقاش"],
    "Persönliche E-Mail": ["Personal email", "Courriel amical", "رسالة شخصية"],
    Diskussionsbeitrag: [
      "Opinion post",
      "Contribution au débat",
      "مشاركة في نقاش",
    ],
    "Höfliche E-Mail": ["Formal email", "Courriel formel", "رسالة رسمية"],
    "Gemeinsam planen": ["Plan together", "Planifier ensemble", "التخطيط معاً"],
    "Thema präsentieren": [
      "Present a topic",
      "Présenter un sujet",
      "تقديم موضوع",
    ],
    "Rückmeldung & Fragen": [
      "Feedback and questions",
      "Avis et questions",
      "التعليق والأسئلة",
    ],
  };
  for (const [label, translations] of Object.entries(names))
    labels.set(label, [label, ...translations]);
  const select = document.getElementById("language"),
    cache = new WeakMap();
  let index = 0;
  function translate(str) {
    if (/^◷\s+\d+\./.test(str))
      return (
        "◷  " +
        new Intl.DateTimeFormat(languages[index], {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date())
      );
    if (!index) return str;
    if (/^Module B1 · \d+ Modelltests$/.test(str))
      return [
        "",
        "Module B1 · 12 tests",
        "Module B1 · 12 examens",
        "Module B1 · 12 اختباراً",
      ][index];
    if (/^Zertifikat B1 neu · \d+ Übungsprüfungen$/.test(str))
      return [
        "",
        "Zertifikat B1 neu · 15 tests",
        "Zertifikat B1 neu · 15 examens",
        "Zertifikat B1 neu · 15 اختباراً",
      ][index];
    if (/^Einheit \d+$/.test(str))
      return ["", "Unit ", "Unité ", "الوحدة "][index] + str.split(" ")[1];
    if (/^Deine Wahl:/.test(str))
      return (
        ["", "You chose ", "Ton choix ", "اختيارك "][index] + str.slice(12)
      );
    const exact = labels.get(str);
    if (exact) return exact[index];
    const digits = str.match(/\d+/g) || [];
    let i = 0;
    const pattern = labels.get(str.replace(/\d+/g, "#"));
    if (pattern) return pattern[index].replace(/#/g, () => digits[i++] || "");
    if (str.startsWith("✓ Teil ")) return "✓ " + translate(str.slice(2));
    if (str.startsWith("← Zurück zu "))
      return (
        ["", "← Back to ", "← Retour à ", "→ العودة إلى "][index] +
        translate(str.slice(12))
      );
    if (str.endsWith(" üben")) return translate(str.slice(0, -5));
    if (str.includes(" · ")) return str.split(" · ").map(translate).join(" · ");
    if (str === "Dein Stand ist gespeichert.")
      return [
        "",
        "Progress saved.",
        "Progression enregistrée.",
        "تم حفظ التقدم.",
      ][index];
    if (str.startsWith("Seite "))
      return translate("Seite") + " " + str.slice(6).replace(" von ", " / ");
    return str;
  }
  function applyLabel(node, key, value, set) {
    if (!value) return;
    let entries = cache.get(node);
    const original =
      entries?.[key]?.output === value ? entries[key].original : value;
    const output = original.replace(/\S(?:[\s\S]*\S)?/, (text) =>
      translate(text),
    );
    if (output === value) return;
    if (!entries) {
      entries = {};
      cache.set(node, entries);
    }
    entries[key] = { original, output };
    set(output);
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (
        !node.parentElement?.closest(
          "textarea,.print-guide,.example,.phrase,.grammar-row,#language,#audio-label,script,style",
        )
      ) {
        applyLabel(node, "text", node.data, (out) => (node.data = out));
      }
    } else if (node.nodeType === 1) {
      for (const attr of ["placeholder", "aria-label", "title"])
        applyLabel(node, attr, node.getAttribute(attr), (out) =>
          node.setAttribute(attr, out),
        );
      if (
        !node.matches(
          "script,style,textarea,.print-guide,.example,.phrase,.grammar-row,#audio-label",
        )
      )
        for (const child of node.childNodes) visit(child);
    }
  }
  const observer = new MutationObserver((records) => {
    if (!index) return;
    observer.disconnect();
    for (const r of records) {
      if (r.type === "childList") {
        for (const child of r.addedNodes) visit(child);
      } else visit(r.target);
    }
    watch();
  });
  function watch() {
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["title", "aria-label", "placeholder"],
    });
  }
  function use(lang) {
    observer.disconnect();
    index = Math.max(0, languages.indexOf(lang));
    document.documentElement.lang = select.value = languages[index];
    document.documentElement.dir = index === 3 ? "rtl" : "ltr";
    visit(document.body);
    watch();
  }
  select.onchange = () => {
    use(select.value);
    try {
      localStorage.setItem("b1-language", select.value);
    } catch {}
  };
  let initial = "de";
  try {
    initial = localStorage.getItem("b1-language") || "de";
  } catch {}
  use(initial);
})();

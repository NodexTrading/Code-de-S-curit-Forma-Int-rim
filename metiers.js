// Parcours métier : 5 questions spécialisées ajoutées aux 25 questions communes.
// Les scénarios évaluent les limites d’autorisation et la décision face à une anomalie.
// Validation finale requise par le référent prévention de Forma 83 Interim.

const langueMetier = ([question, options, explanation]) => ({ question, options, explanation });

const questionMetier = ({
  metier,
  numero,
  categorie,
  image,
  correct,
  eliminating = false,
  fr,
  pt,
  ar,
}) => ({
  id: `${metier}-${numero}`,
  metier,
  specialisee: true,
  type: correct.length > 1 ? "multi" : "single",
  category: categorie,
  icon: "job",
  image,
  correct,
  eliminating,
  fr: langueMetier(fr),
  pt: langueMetier(pt),
  ar: langueMetier(ar),
});

window.METIERS = [
  { id: "coffreur", icone: "▦", labels: { fr: "Coffreur", pt: "Carpinteiro de cofragem", ar: "نجّار قوالب" } },
  { id: "macon", icone: "▤", labels: { fr: "Maçon", pt: "Pedreiro", ar: "بنّاء" } },
  { id: "grutier", icone: "⌁", labels: { fr: "Grutier", pt: "Gruísta", ar: "مشغّل رافعة برجية" } },
  { id: "manoeuvre", icone: "◆", labels: { fr: "Manœuvre", pt: "Servente", ar: "عامل ورشة" } },
  { id: "aide-coffreur", icone: "▦+", labels: { fr: "Aide-coffreur", pt: "Ajudante de cofragem", ar: "مساعد نجّار قوالب" } },
  { id: "aide-macon", icone: "▤+", labels: { fr: "Aide-maçon", pt: "Ajudante de pedreiro", ar: "مساعد بنّاء" } },
  { id: "conducteur-engin", icone: "◉", labels: { fr: "Conducteur d’engin", pt: "Operador de máquinas", ar: "سائق آليات" } },
  { id: "manutentionnaire", icone: "□", labels: { fr: "Manutentionnaire", pt: "Operador de cargas", ar: "عامل مناولة" } },
];

window.QUESTIONS_METIERS = {
  coffreur: [
    questionMetier({
      metier: "coffreur", numero: 1, categorie: "COFFRAGE", image: "questions/q10.webp",
      correct: [2], eliminating: true,
      fr: [
        "Une banche vient d’être positionnée. Les étais sont en place mais les élingues de la grue sont encore tendues. Quand peut-on désélinguer ?",
        ["Dès que la banche touche le sol", "Lorsque deux compagnons la tiennent", "Après vérification de la stabilisation conforme au mode opératoire et ordre de la personne désignée"],
        "La banche doit être stabilisée selon les préconisations avant tout désélingage. Le contact avec le sol ne suffit pas."
      ],
      pt: [
        "Uma cofragem vertical acaba de ser posicionada. As escoras estão colocadas, mas as lingas ainda estão tensas. Quando se pode desligar?",
        ["Assim que a cofragem toca no chão", "Quando dois trabalhadores a seguram", "Após verificar a estabilização conforme o método e receber a ordem da pessoa designada"],
        "A cofragem deve estar estabilizada conforme as instruções antes de retirar as lingas."
      ],
      ar: [
        "وُضع قالب جداري والدعامات مركبة لكن حبال الرافعة ما زالت مشدودة. متى يمكن فك الحبال؟",
        ["عند ملامسة القالب للأرض", "عندما يمسكه عاملان", "بعد التحقق من الثبات حسب طريقة العمل وبأمر الشخص المعيّن"],
        "يجب تثبيت القالب وفق التعليمات قبل فك الحبال، فملامسة الأرض وحدها لا تكفي."
      ],
    }),
    questionMetier({
      metier: "coffreur", numero: 2, categorie: "COFFRAGE", image: "questions/q05.webp",
      correct: [1],
      fr: [
        "Le vent se renforce pendant la manutention de panneaux et personne ne connaît la limite prévue par le fabricant. Que fais-tu ?",
        ["Je termine le déplacement en réduisant la vitesse", "Je suspends la manœuvre et je fais vérifier les limites et le mode opératoire", "J’ajoute un compagnon sur chaque corde de guidage"],
        "Sans limite connue ni condition maîtrisée, la manutention doit être suspendue. Ajouter des personnes n’annule pas l’effet du vent."
      ],
      pt: [
        "O vento aumenta durante a movimentação dos painéis e ninguém conhece o limite do fabricante. O que fazes?",
        ["Termino mais devagar", "Suspendo a manobra e mando verificar os limites e o método", "Coloco mais um trabalhador em cada corda-guia"],
        "Sem limite conhecido e condições controladas, a movimentação deve ser suspensa."
      ],
      ar: [
        "اشتدت الرياح أثناء نقل ألواح القوالب ولا يعرف أحد حد الشركة المصنعة. ماذا تفعل؟",
        ["أكمل ببطء", "أوقف المناورة وأطلب التحقق من الحدود وطريقة العمل", "أضيف عاملاً على كل حبل توجيه"],
        "عند غياب الحد المعروف والسيطرة على الظروف يجب إيقاف المناورة."
      ],
    }),
    questionMetier({
      metier: "coffreur", numero: 3, categorie: "PRODUIT DE DÉMOULAGE", image: "questions/q07.webp",
      correct: [0, 1, 2],
      fr: [
        "Avant d’appliquer une huile de démoulage, quelles mesures sont pertinentes ?",
        ["Consulter la FDS et le mode d’emploi", "Privilégier une application limitant les aérosols, par exemple au rouleau", "Porter les protections définies pour le produit et la tâche", "Pulvériser librement dès que le travail est à l’extérieur"],
        "Le produit doit être évalué, l’émission réduite à la source et les protections adaptées aux indications de la FDS."
      ],
      pt: [
        "Antes de aplicar óleo descofrante, que medidas são adequadas?",
        ["Consultar a ficha de segurança e as instruções", "Preferir uma aplicação que limite aerossóis, por exemplo com rolo", "Usar as proteções definidas para o produto e a tarefa", "Pulverizar livremente por estar no exterior"],
        "O produto deve ser avaliado, a emissão reduzida na fonte e as proteções adaptadas à ficha de segurança."
      ],
      ar: [
        "قبل وضع زيت فك القوالب، ما التدابير المناسبة؟",
        ["قراءة بطاقة بيانات السلامة والتعليمات", "تفضيل طريقة تقلل الرذاذ مثل الأسطوانة", "ارتداء الحماية المحددة للمنتج والمهمة", "الرش بحرية لأن العمل في الخارج"],
        "يجب تقييم المنتج وتقليل الانبعاث من المصدر واستعمال الحماية المحددة في بطاقة السلامة."
      ],
    }),
    questionMetier({
      metier: "coffreur", numero: 4, categorie: "BÉTONNAGE", image: "questions/q12.webp",
      correct: [0], eliminating: true,
      fr: [
        "Pendant le bétonnage, la banche se déforme et une fuite apparaît au pied. Quelle est ta première décision ?",
        ["Faire arrêter le coulage, éloigner les personnes exposées et alerter", "Resserrer immédiatement les tiges pendant que le béton pousse", "Continuer par petites quantités pour observer"],
        "Une déformation ou une fuite peut annoncer une rupture. Il faut arrêter et sécuriser avant toute intervention."
      ],
      pt: [
        "Durante a betonagem, a cofragem deforma-se e aparece uma fuga na base. Qual é a primeira decisão?",
        ["Mandar parar a betonagem, afastar as pessoas expostas e alertar", "Apertar imediatamente os tirantes enquanto o betão empurra", "Continuar em pequenas quantidades para observar"],
        "Uma deformação ou fuga pode anunciar uma rutura. É preciso parar e proteger antes de intervir."
      ],
      ar: [
        "أثناء صب الخرسانة تشوه القالب وظهر تسرب عند القاعدة. ما القرار الأول؟",
        ["إيقاف الصب وإبعاد المعرضين وإطلاق الإنذار", "شد القضبان فوراً أثناء ضغط الخرسانة", "المواصلة بكميات قليلة للمراقبة"],
        "قد يكون التشوه أو التسرب علامة انهيار، لذلك يجب الإيقاف والتأمين قبل التدخل."
      ],
    }),
    questionMetier({
      metier: "coffreur", numero: 5, categorie: "DÉCOFFRAGE", image: "questions/q21.webp",
      correct: [1],
      fr: [
        "L’équipe a fini en avance et propose de décoffrer sans attendre la confirmation prévue. Que fais-tu ?",
        ["Je commence par les petits éléments", "J’attends l’autorisation fondée sur la résistance du béton, le mode opératoire et la zone sécurisée", "Je décoffre si le béton paraît sec en surface"],
        "Le décoffrage dépend de la résistance atteinte et d’une séquence prévue, pas de l’aspect de surface."
      ],
      pt: [
        "A equipa terminou cedo e propõe descofrar sem esperar a confirmação prevista. O que fazes?",
        ["Começo pelos elementos pequenos", "Espero a autorização baseada na resistência do betão, no método e na zona protegida", "Descofro se o betão parecer seco à superfície"],
        "A descofragem depende da resistência e de uma sequência prevista, não do aspeto superficial."
      ],
      ar: [
        "أنهى الفريق مبكراً واقترح فك القوالب دون انتظار التأكيد. ماذا تفعل؟",
        ["أبدأ بالعناصر الصغيرة", "أنتظر الإذن المبني على مقاومة الخرسانة وطريقة العمل وتأمين المنطقة", "أفك إذا بدا السطح جافاً"],
        "يتوقف الفك على المقاومة المحققة وتسلسل العمل، لا على شكل السطح."
      ],
    }),
  ],

  macon: [
    questionMetier({
      metier: "macon", numero: 1, categorie: "SILICE", image: "questions/q17.webp",
      correct: [0, 1, 2],
      fr: [
        "Tu dois découper des blocs contenant de la silice dans une zone semi-fermée. Quelles mesures sont adaptées ?",
        ["Utiliser la coupe à l’humide ou un captage efficace à la source", "Limiter l’accès et l’exposition des autres compagnons", "Ajouter la protection respiratoire prévue par l’évaluation du risque", "Ouvrir une fenêtre et découper à sec sans autre mesure"],
        "La poussière doit être réduite à la source, la zone organisée et la protection respiratoire complétée si nécessaire."
      ],
      pt: [
        "Tens de cortar blocos com sílica numa zona semi-fechada. Que medidas são adequadas?",
        ["Usar corte húmido ou captação eficaz na fonte", "Limitar o acesso e a exposição dos outros trabalhadores", "Usar a proteção respiratória prevista na avaliação", "Abrir uma janela e cortar a seco sem outra medida"],
        "A poeira deve ser reduzida na fonte, a zona organizada e a proteção respiratória completada se necessário."
      ],
      ar: [
        "يجب قطع كتل تحتوي على السيليكا في منطقة شبه مغلقة. ما التدابير المناسبة؟",
        ["القطع الرطب أو شفط فعال من المصدر", "تحديد الوصول وتقليل تعرض الآخرين", "إضافة حماية التنفس المحددة في تقييم الخطر", "فتح نافذة والقطع الجاف دون تدبير آخر"],
        "يجب خفض الغبار من المصدر وتنظيم المنطقة واستكمال حماية التنفس عند الحاجة."
      ],
    }),
    questionMetier({
      metier: "macon", numero: 2, categorie: "CIMENT", image: "questions/q14.webp",
      correct: [2], eliminating: true,
      fr: [
        "Une projection de mortier frais atteint l’œil d’un collègue. Quelle action est prioritaire ?",
        ["Essuyer l’œil avec un chiffon sec", "Neutraliser le ciment avec un produit acide", "Rincer immédiatement et abondamment selon les consignes puis alerter"],
        "Le ciment humide est irritant et corrosif. Il faut rincer sans délai et suivre l’organisation des secours."
      ],
      pt: [
        "Uma projeção de argamassa fresca atinge o olho de um colega. Qual é a ação prioritária?",
        ["Limpar o olho com pano seco", "Neutralizar o cimento com produto ácido", "Lavar imediatamente e abundantemente conforme as instruções e alertar"],
        "O cimento húmido é irritante e corrosivo. É preciso lavar sem demora e seguir o plano de socorro."
      ],
      ar: [
        "وصلت رشة ملاط طازج إلى عين زميل. ما الإجراء الأول؟",
        ["مسح العين بقطعة جافة", "معادلة الأسمنت بمادة حمضية", "الشطف الفوري والغزير حسب التعليمات ثم إطلاق الإنذار"],
        "الأسمنت الرطب مهيج وآكل، لذلك يلزم الشطف فوراً واتباع تنظيم النجدة."
      ],
    }),
    questionMetier({
      metier: "macon", numero: 3, categorie: "TRAVAIL EN HAUTEUR", image: "questions/q16.webp",
      correct: [0],
      fr: [
        "Le garde-corps gêne la pose du dernier rang de blocs. Quelle solution est acceptable ?",
        ["Adapter le poste ou prévoir une protection compensatoire validée avant tout retrait", "Retirer seulement la lisse haute pendant quelques minutes", "Travailler plus lentement près du bord"],
        "La gêne de production ne justifie pas la suppression d’une protection. Une solution équivalente doit précéder tout retrait."
      ],
      pt: [
        "O guarda-corpos dificulta a colocação da última fiada de blocos. Que solução é aceitável?",
        ["Adaptar o posto ou prever proteção compensatória validada antes de retirar", "Retirar apenas a barra superior durante alguns minutos", "Trabalhar mais devagar junto à borda"],
        "A dificuldade de produção não justifica retirar uma proteção sem solução equivalente prévia."
      ],
      ar: [
        "يعيق الحاجز وضع الصف الأخير من الكتل. ما الحل المقبول؟",
        ["تكييف المنصة أو اعتماد حماية بديلة قبل أي نزع", "نزع القضيب العلوي لبضع دقائق فقط", "العمل ببطء قرب الحافة"],
        "صعوبة التنفيذ لا تبرر إزالة الحماية دون حل مكافئ مسبق."
      ],
    }),
    questionMetier({
      metier: "macon", numero: 4, categorie: "MANUTENTION", image: "questions/q20.webp",
      correct: [1],
      fr: [
        "La pose répétée de blocs lourds provoque fatigue et torsions du dos. Quelle amélioration est prioritaire ?",
        ["Demander uniquement de plier davantage les jambes", "Réorganiser l’approvisionnement et utiliser des aides pour placer les matériaux à bonne hauteur", "Faire porter une ceinture lombaire à toute l’équipe"],
        "L’organisation et les aides de manutention réduisent le risque à la source. La technique individuelle seule ne suffit pas."
      ],
      pt: [
        "A colocação repetida de blocos pesados causa fadiga e torções das costas. Que melhoria é prioritária?",
        ["Pedir apenas para dobrar mais as pernas", "Reorganizar o abastecimento e usar ajudas para colocar os materiais à boa altura", "Dar cinta lombar a toda a equipa"],
        "A organização e as ajudas de movimentação reduzem o risco na fonte."
      ],
      ar: [
        "يسبب وضع الكتل الثقيلة المتكرر تعباً والتواء الظهر. ما التحسين الأولوي؟",
        ["مطالبة العمال بثني الركبتين أكثر فقط", "تنظيم التوريد واستعمال وسائل مساعدة لوضع المواد على ارتفاع مناسب", "إعطاء حزام ظهر لكل الفريق"],
        "التنظيم ووسائل المناولة تخفض الخطر من المصدر، ولا تكفي الحركة الفردية وحدها."
      ],
    }),
    questionMetier({
      metier: "macon", numero: 5, categorie: "MACHINE", image: "questions/q12.webp",
      correct: [2], eliminating: true,
      fr: [
        "Une scie à matériaux se bloque pendant la coupe. Que dois-tu faire ?",
        ["Forcer la pièce sans arrêter la machine", "Retirer le carter pour voir le blocage", "Arrêter, isoler l’énergie et faire traiter le blocage selon la procédure"],
        "Un déblocage sur une machine alimentée expose au redémarrage et au contact avec l’outil."
      ],
      pt: [
        "Uma serra de materiais bloqueia durante o corte. O que deves fazer?",
        ["Forçar a peça sem parar a máquina", "Retirar o resguardo para ver o bloqueio", "Parar, isolar a energia e tratar o bloqueio segundo o procedimento"],
        "Desbloquear uma máquina alimentada expõe ao arranque e ao contacto com a ferramenta."
      ],
      ar: [
        "تعطلت منشار المواد أثناء القطع. ماذا تفعل؟",
        ["أدفع القطعة بقوة دون إيقاف", "أنزع الواقي لرؤية العطل", "أوقف الطاقة وأعزلها وأعالج العطل حسب الإجراء"],
        "فك العطل والآلة مزودة بالطاقة يعرض للتشغيل المفاجئ ولمس أداة القطع."
      ],
    }),
  ],

  grutier: [
    questionMetier({
      metier: "grutier", numero: 1, categorie: "AUTORISATION", image: "questions/q03.webp",
      correct: [1], eliminating: true,
      fr: [
        "Ton CACES grue à tour est valide, mais c’est ton premier jour sur ce chantier. Que manque-t-il avant de conduire ?",
        ["Rien, le CACES suffit sur tous les chantiers", "L’autorisation de conduite et la connaissance des lieux, de la grue et des consignes du site", "Seulement l’accord oral d’un autre grutier"],
        "Le CACES atteste des compétences mais ne remplace pas l’autorisation de conduite ni l’information propre au site."
      ],
      pt: [
        "O teu CACES de grua-torre é válido, mas é o primeiro dia nesta obra. O que falta antes de conduzir?",
        ["Nada, o CACES basta em todas as obras", "A autorização de condução e o conhecimento do local, da grua e das instruções", "Apenas o acordo oral de outro gruista"],
        "O CACES comprova competências, mas não substitui a autorização nem o conhecimento do local."
      ],
      ar: [
        "شهادة قيادة الرافعة البرجية سارية لكنه يومك الأول في الورشة. ما المطلوب قبل القيادة؟",
        ["لا شيء، الشهادة تكفي في كل ورشة", "ترخيص القيادة ومعرفة الموقع والرافعة وتعليمات الورشة", "موافقة شفهية من سائق آخر فقط"],
        "الشهادة تثبت الكفاءة لكنها لا تعوض ترخيص القيادة ومعرفة الموقع."
      ],
    }),
    questionMetier({
      metier: "grutier", numero: 2, categorie: "SIGNAUX", image: "questions/q11.webp",
      correct: [2],
      fr: [
        "Deux personnes te donnent des ordres de manœuvre contradictoires. Quelle règle appliques-tu ?",
        ["Je suis la personne la plus proche de la charge", "Je choisis le signal le plus facile à exécuter", "J’arrête la manœuvre et je reprends avec le chef de manœuvre identifié, sauf ordre d’arrêt d’urgence"],
        "Les ordres doivent venir de la personne désignée. En cas de doute, on arrête ; un arrêt d’urgence doit toujours être pris en compte."
      ],
      pt: [
        "Duas pessoas dão ordens de manobra contraditórias. Que regra aplicas?",
        ["Sigo a pessoa mais perto da carga", "Escolho o sinal mais fácil", "Paro e retomo com o sinaleiro identificado, exceto ordem de paragem de emergência"],
        "As ordens devem vir da pessoa designada. Em caso de dúvida, para-se."
      ],
      ar: [
        "يعطيك شخصان أوامر مناورة متعارضة. ما القاعدة؟",
        ["أتبع الأقرب إلى الحمولة", "أختار الإشارة الأسهل", "أوقف المناورة وأستأنف مع الموجّه المعيّن، مع تنفيذ أي أمر توقف طارئ"],
        "يجب أن تأتي الأوامر من الشخص المعيّن، وعند الشك تُوقف المناورة."
      ],
    }),
    questionMetier({
      metier: "grutier", numero: 3, categorie: "VISIBILITÉ", image: "questions/q21.webp",
      correct: [0], eliminating: true,
      fr: [
        "La charge entre dans une zone sans visibilité et la radio fonctionne par intermittence. Que fais-tu ?",
        ["J’arrête jusqu’au rétablissement d’une communication fiable et d’une zone maîtrisée", "Je poursuis très lentement en me fiant au dernier ordre", "Je demande aux compagnons de crier plus fort"],
        "Une manœuvre hors vue exige une communication continue et fiable. Sans elle, la manœuvre doit s’arrêter."
      ],
      pt: [
        "A carga entra numa zona sem visibilidade e o rádio funciona de forma intermitente. O que fazes?",
        ["Paro até restabelecer comunicação fiável e uma zona controlada", "Continuo muito devagar com a última ordem", "Peço aos trabalhadores para gritarem mais alto"],
        "Uma manobra sem visão exige comunicação contínua e fiável."
      ],
      ar: [
        "دخلت الحمولة منطقة غير مرئية والاتصال اللاسلكي متقطع. ماذا تفعل؟",
        ["أتوقف حتى يعود اتصال موثوق وتصبح المنطقة مسيطراً عليها", "أواصل ببطء حسب آخر أمر", "أطلب من العمال الصراخ"],
        "المناورة خارج الرؤية تتطلب اتصالاً مستمراً وموثوقاً، وإلا يجب إيقافها."
      ],
    }),
    questionMetier({
      metier: "grutier", numero: 4, categorie: "VENT", image: "questions/q05.webp",
      correct: [1],
      fr: [
        "Les rafales approchent de la limite annoncée pour la grue et la charge offre une grande prise au vent. Quelle décision ?",
        ["Se fier uniquement à la valeur moyenne du vent", "Appliquer les limites du constructeur et du chantier, arrêter et mettre la grue en sécurité si elles sont atteintes", "Réduire la longueur d’élingue et continuer"],
        "La surface de la charge et les rafales comptent. Les limites et la procédure de mise en sécurité doivent être respectées."
      ],
      pt: [
        "As rajadas aproximam-se do limite da grua e a carga oferece grande resistência ao vento. Que decisão tomas?",
        ["Usar apenas a velocidade média do vento", "Aplicar os limites do fabricante e da obra, parar e colocar a grua em segurança se forem atingidos", "Encurtar as lingas e continuar"],
        "A superfície da carga e as rajadas contam. Os limites e o procedimento devem ser respeitados."
      ],
      ar: [
        "تقترب هبات الرياح من حد الرافعة والحمولة ذات مساحة كبيرة أمام الريح. ما القرار؟",
        ["الاعتماد على متوسط سرعة الريح فقط", "تطبيق حدود المصنع والورشة والإيقاف وتأمين الرافعة عند بلوغها", "تقليل طول الحبال والمواصلة"],
        "تؤثر مساحة الحمولة والهبات، ويجب احترام الحدود وإجراء التأمين."
      ],
    }),
    questionMetier({
      metier: "grutier", numero: 5, categorie: "CHARGE SUSPENDUE", image: "questions/q20.webp",
      correct: [2], eliminating: true,
      fr: [
        "Le trajet le plus court fait passer la charge au-dessus d’une équipe. Quelle option est correcte ?",
        ["Passer si la charge est à plus de trois mètres", "Avertir l’équipe par klaxon puis passer", "Modifier le trajet ou faire libérer et interdire la zone avant la manœuvre"],
        "Une charge ne doit pas survoler des personnes. La trajectoire et la zone doivent être organisées."
      ],
      pt: [
        "O percurso mais curto faz a carga passar sobre uma equipa. Qual é a opção correta?",
        ["Passar se a carga estiver acima de três metros", "Avisar com buzina e passar", "Alterar o percurso ou mandar libertar e interditar a zona antes da manobra"],
        "Uma carga não deve passar sobre pessoas. O percurso e a zona devem ser organizados."
      ],
      ar: [
        "أقصر مسار يمر بالحمولة فوق فريق. ما الخيار الصحيح؟",
        ["المرور إذا كانت الحمولة أعلى من ثلاثة أمتار", "التنبيه بالبوق ثم المرور", "تغيير المسار أو إخلاء المنطقة ومنعها قبل المناورة"],
        "لا يجوز مرور الحمولة فوق الأشخاص، ويجب تنظيم المسار والمنطقة."
      ],
    }),
  ],

  manoeuvre: [
    questionMetier({
      metier: "manoeuvre", numero: 1, categorie: "LIMITES DU POSTE", image: "questions/q12.webp",
      correct: [0], eliminating: true,
      fr: [
        "On te demande de déplacer une mini-pelle de cinq mètres, sans autorisation de conduite. Que fais-tu ?",
        ["Je refuse de la conduire et je demande une personne autorisée", "Je la déplace au ralenti car la distance est courte", "Je demande à un collègue de me guider depuis l’extérieur"],
        "La faible distance ne supprime pas l’obligation de formation et d’autorisation."
      ],
      pt: [
        "Pedem-te para deslocar uma mini-escavadora cinco metros sem autorização de condução. O que fazes?",
        ["Recuso conduzir e peço uma pessoa autorizada", "Desloco-a devagar porque é perto", "Peço a um colega para me orientar"],
        "A curta distância não elimina a necessidade de formação e autorização."
      ],
      ar: [
        "طُلب منك تحريك حفارة صغيرة خمسة أمتار دون ترخيص قيادة. ماذا تفعل؟",
        ["أرفض القيادة وأطلب شخصاً مرخصاً", "أحركها ببطء لأن المسافة قصيرة", "أطلب من زميل توجيهي"],
        "قصر المسافة لا يلغي التدريب والترخيص."
      ],
    }),
    questionMetier({
      metier: "manoeuvre", numero: 2, categorie: "LIVRAISON", image: "questions/q11.webp",
      correct: [1],
      fr: [
        "Un camion doit décharger à côté du cheminement piéton. Quelle préparation est nécessaire ?",
        ["Demander aux piétons de se faufiler derrière le camion", "Créer une zone d’exclusion, organiser un cheminement de remplacement et coordonner la manœuvre", "Laisser les feux de détresse du camion signaler le danger"],
        "Le déchargement doit séparer les personnes de la zone de manœuvre et maintenir un passage sûr."
      ],
      pt: [
        "Um camião deve descarregar junto ao percurso pedonal. Que preparação é necessária?",
        ["Pedir aos peões para passarem atrás do camião", "Criar zona de exclusão, percurso alternativo e coordenar a manobra", "Deixar os quatro piscas sinalizarem o perigo"],
        "A descarga deve separar as pessoas da manobra e manter um percurso seguro."
      ],
      ar: [
        "يجب تفريغ شاحنة قرب مسار المشاة. ما التحضير اللازم؟",
        ["مطالبة المشاة بالمرور خلف الشاحنة", "إنشاء منطقة منع ومسار بديل وتنسيق المناورة", "الاعتماد على أضواء الخطر"],
        "يجب فصل الأشخاص عن منطقة المناورة والحفاظ على مسار آمن."
      ],
    }),
    questionMetier({
      metier: "manoeuvre", numero: 3, categorie: "PROTECTION COLLECTIVE", image: "questions/q16.webp",
      correct: [2],
      fr: [
        "Un matériau ne passe pas à cause d’un garde-corps. Que dois-tu faire ?",
        ["Le démonter puis prévenir après", "Faire passer le matériau au-dessus à la main", "Demander une solution planifiée avec protection compensatoire et remise en place"],
        "Un manœuvre ne retire pas une protection de sa propre initiative. Le passage doit être organisé."
      ],
      pt: [
        "Um material não passa por causa de um guarda-corpos. O que deves fazer?",
        ["Desmontá-lo e avisar depois", "Passar o material por cima à mão", "Pedir uma solução planeada com proteção compensatória e reposição"],
        "A proteção não deve ser retirada por iniciativa própria."
      ],
      ar: [
        "لا تمر مادة بسبب حاجز الحماية. ماذا تفعل؟",
        ["أنزعه ثم أبلغ بعد ذلك", "أمرر المادة يدوياً من فوق", "أطلب حلاً مخططاً مع حماية بديلة وإعادة الحاجز"],
        "لا تُنزع الحماية بمبادرة فردية، بل يجب تنظيم مرور المادة."
      ],
    }),
    questionMetier({
      metier: "manoeuvre", numero: 4, categorie: "PRODUIT CHIMIQUE", image: "questions/q24.webp",
      correct: [1],
      fr: [
        "Tu trouves un bidon sans étiquette destiné, selon un collègue, au nettoyage. Que fais-tu ?",
        ["Je le teste sur une petite surface avec des gants", "Je ne l’utilise pas, je l’isole et je demande son identification et sa FDS", "Je le dilue avec de l’eau pour réduire le risque"],
        "Un produit non identifié ne doit jamais être utilisé ni mélangé."
      ],
      pt: [
        "Encontras um recipiente sem rótulo que, segundo um colega, serve para limpar. O que fazes?",
        ["Testo numa pequena zona com luvas", "Não uso, isolo e peço identificação e ficha de segurança", "Diluo com água para reduzir o risco"],
        "Um produto não identificado nunca deve ser usado nem misturado."
      ],
      ar: [
        "وجدت عبوة بلا ملصق ويقول زميل إنها للتنظيف. ماذا تفعل؟",
        ["أجربها على مساحة صغيرة مع قفازات", "لا أستعملها وأعزلها وأطلب تحديدها وبطاقة السلامة", "أخففها بالماء"],
        "لا يجوز استعمال أو خلط منتج مجهول لأن تفاعله وآثاره غير معروفة."
      ],
    }),
    questionMetier({
      metier: "manoeuvre", numero: 5, categorie: "FOUILLE", image: "questions/q05.webp",
      correct: [0], eliminating: true,
      fr: [
        "Tu vois des fissures nouvelles près du bord d’une fouille où un collègue travaille. Que fais-tu ?",
        ["Je fais arrêter, j’éloigne les personnes du bord et j’alerte immédiatement", "Je tasse la terre avec le pied pour vérifier", "Je demande au collègue de finir rapidement avant de sortir"],
        "Des fissures peuvent annoncer un effondrement. Il faut évacuer et faire évaluer la fouille."
      ],
      pt: [
        "Vês novas fissuras junto à borda de uma escavação onde trabalha um colega. O que fazes?",
        ["Mando parar, afasto as pessoas e alerto imediatamente", "Calco a terra com o pé para testar", "Peço ao colega para terminar depressa"],
        "As fissuras podem anunciar desabamento. É preciso evacuar e avaliar a escavação."
      ],
      ar: [
        "رأيت شقوقاً جديدة قرب حافة حفرة يعمل فيها زميل. ماذا تفعل؟",
        ["أوقف العمل وأبعد الأشخاص وأبلغ فوراً", "أدوس التربة لاختبارها", "أطلب من الزميل إنهاء العمل بسرعة"],
        "قد تعلن الشقوق انهياراً، لذلك يجب الإخلاء وتقييم الحفرة."
      ],
    }),
  ],

  "aide-coffreur": [
    questionMetier({
      metier: "aide-coffreur", numero: 1, categorie: "LEVAGE", image: "questions/q20.webp",
      correct: [1], eliminating: true,
      fr: [
        "Tu aides à préparer le levage d’un panneau mais tu ne reconnais pas le point d’accrochage prévu. Que fais-tu ?",
        ["J’utilise le point qui paraît le plus solide", "J’arrête la préparation et je demande la confirmation d’une personne compétente selon le plan de levage", "J’ajoute une deuxième élingue sur un autre point"],
        "Un point de levage ne se choisit pas à l’œil. Toute incertitude impose l’arrêt et la vérification."
      ],
      pt: [
        "Ajudas a preparar o içamento de um painel, mas não reconheces o ponto previsto. O que fazes?",
        ["Uso o ponto que parece mais resistente", "Paro e peço confirmação a pessoa competente conforme o plano", "Acrescento outra linga noutro ponto"],
        "Um ponto de içamento não se escolhe visualmente. A dúvida exige paragem e verificação."
      ],
      ar: [
        "تساعد في تجهيز رفع لوح لكنك لا تعرف نقطة التعليق المحددة. ماذا تفعل؟",
        ["أستعمل النقطة التي تبدو أقوى", "أوقف التحضير وأطلب تأكيد مختص حسب خطة الرفع", "أضيف حبلاً ثانياً في نقطة أخرى"],
        "لا تُختار نقطة الرفع بالنظر، والشك يفرض الإيقاف والتحقق."
      ],
    }),
    questionMetier({
      metier: "aide-coffreur", numero: 2, categorie: "ZONE D’EXCLUSION", image: "questions/q21.webp",
      correct: [2],
      fr: [
        "Pendant le déplacement de deux banches, on te demande de récupérer un outil entre elles. Que fais-tu ?",
        ["J’entre si les banches sont presque arrêtées", "Je demande au grutier de ralentir", "Je reste hors de la zone et j’attends la pose, la stabilisation et l’autorisation d’accès"],
        "Personne ne doit entrer dans une zone de coincement pendant une manutention."
      ],
      pt: [
        "Durante a movimentação de duas cofragens, pedem-te para apanhar uma ferramenta entre elas. O que fazes?",
        ["Entro se estiverem quase paradas", "Peço ao gruista para abrandar", "Fico fora e espero a colocação, estabilização e autorização"],
        "Ninguém deve entrar numa zona de esmagamento durante a movimentação."
      ],
      ar: [
        "أثناء تحريك قالبين طُلب منك أخذ أداة بينهما. ماذا تفعل؟",
        ["أدخل إذا كانا شبه متوقفين", "أطلب من السائق الإبطاء", "أبقى خارج المنطقة حتى الوضع والتثبيت والإذن بالدخول"],
        "لا يجوز دخول منطقة السحق أثناء المناولة."
      ],
    }),
    questionMetier({
      metier: "aide-coffreur", numero: 3, categorie: "MATÉRIEL", image: "questions/q24.webp",
      correct: [0],
      fr: [
        "Un stabilisateur paraît légèrement tordu mais peut encore être monté. Que fais-tu ?",
        ["Je le mets à l’écart, je l’identifie et je signale l’anomalie", "Je le monte du côté opposé au vent", "Je le redresse au marteau avant utilisation"],
        "Un élément de stabilisation déformé ne doit pas être utilisé ni réparé sans procédure."
      ],
      pt: [
        "Um estabilizador parece ligeiramente torto, mas ainda pode ser montado. O que fazes?",
        ["Retiro-o, identifico e comunico a anomalia", "Monto-o do lado oposto ao vento", "Endireito-o com martelo"],
        "Um elemento de estabilização deformado não deve ser usado nem reparado sem procedimento."
      ],
      ar: [
        "تبدو دعامة منحنية قليلاً لكنها قابلة للتركيب. ماذا تفعل؟",
        ["أعزلها وأميزها وأبلغ عن العيب", "أركبها في الجهة المعاكسة للريح", "أقومها بالمطرقة"],
        "لا تُستعمل أو تُصلح دعامة مشوهة دون إجراء معتمد."
      ],
    }),
    questionMetier({
      metier: "aide-coffreur", numero: 4, categorie: "ACCÈS", image: "questions/q23.webp",
      correct: [1],
      fr: [
        "La plateforme d’accès de la banche n’est pas disponible et il reste un réglage en hauteur. Que fais-tu ?",
        ["Je grimpe par les raidisseurs avec un harnais", "J’attends un accès ou une plateforme adaptée", "Je monte sur un escabeau posé contre la banche"],
        "Un harnais ne transforme pas un accès improvisé en poste sûr."
      ],
      pt: [
        "A plataforma de acesso da cofragem não está disponível e falta um ajuste em altura. O que fazes?",
        ["Subo pelos reforços com arnês", "Espero um acesso ou plataforma adequada", "Uso um escadote encostado"],
        "Um arnês não torna seguro um acesso improvisado."
      ],
      ar: [
        "منصة الوصول إلى القالب غير متاحة وبقي ضبط في الأعلى. ماذا تفعل؟",
        ["أتسلق الدعامات مع حزام", "أنتظر وسيلة وصول أو منصة مناسبة", "أستعمل سلماً صغيراً مسنداً إلى القالب"],
        "الحزام لا يجعل الوصول العشوائي آمناً."
      ],
    }),
    questionMetier({
      metier: "aide-coffreur", numero: 5, categorie: "DÉCOFFRAGE", image: "questions/q10.webp",
      correct: [2], eliminating: true,
      fr: [
        "On te demande de commencer à retirer des étais sans consigne écrite ni responsable présent. Que fais-tu ?",
        ["Je retire un étai sur deux pour rester prudent", "Je commence par la zone la moins chargée", "Je refuse de commencer avant l’ordre et la séquence de décoffrage validés"],
        "Le retrait des étais suit une séquence définie selon la résistance et la structure. Il ne s’improvise pas."
      ],
      pt: [
        "Pedem-te para começar a retirar escoras sem instrução nem responsável presente. O que fazes?",
        ["Retiro uma em cada duas", "Começo pela zona menos carregada", "Recuso começar antes da ordem e sequência validadas"],
        "A retirada das escoras segue uma sequência definida e não se improvisa."
      ],
      ar: [
        "طُلب منك بدء نزع الدعامات دون تعليمات أو مسؤول حاضر. ماذا تفعل؟",
        ["أنزع واحدة من كل اثنتين", "أبدأ بالمنطقة الأقل حمولة", "أرفض البدء قبل أمر وتسلسل فك معتمد"],
        "نزع الدعامات يتبع تسلسلاً محدداً ولا يجوز ارتجاله."
      ],
    }),
  ],

  "aide-macon": [
    questionMetier({
      metier: "aide-macon", numero: 1, categorie: "OUTIL", image: "questions/q12.webp",
      correct: [0], eliminating: true,
      fr: [
        "Le maçon te demande de préparer une meuleuse dont le carter manque. Que fais-tu ?",
        ["Je ne la prépare pas et je demande un outil conforme", "Je monte le disque puis je laisse le maçon décider", "Je la prépare avec une visière renforcée"],
        "Préparer ou transmettre un outil non conforme expose aussi l’aide-maçon. L’outil doit être retiré."
      ],
      pt: [
        "O pedreiro pede-te para preparar uma rebarbadora sem resguardo. O que fazes?",
        ["Não a preparo e peço uma ferramenta conforme", "Monto o disco e deixo o pedreiro decidir", "Preparo-a com viseira reforçada"],
        "Uma ferramenta sem proteção deve ser retirada, não preparada."
      ],
      ar: [
        "طلب منك البنّاء تجهيز آلة جلخ بلا واقٍ. ماذا تفعل؟",
        ["لا أجهزها وأطلب أداة مطابقة", "أركب القرص وأترك القرار للبنّاء", "أجهزها مع واقي وجه قوي"],
        "يجب سحب الأداة غير المطابقة لا تجهيزها."
      ],
    }),
    questionMetier({
      metier: "aide-macon", numero: 2, categorie: "POUSSIÈRES", image: "questions/q15.webp",
      correct: [2],
      fr: [
        "Après une découpe de béton, une couche de poussière recouvre le sol. Comment nettoyer ?",
        ["Balayer à sec rapidement avant l’arrivée des autres", "Souffler la poussière à l’air comprimé vers l’extérieur", "Utiliser la méthode prévue limitant la remise en suspension, par exemple aspiration adaptée ou nettoyage humide"],
        "Le balayage à sec et l’air comprimé remettent la silice en suspension."
      ],
      pt: [
        "Depois de cortar betão, há uma camada de pó no chão. Como limpar?",
        ["Varrer a seco rapidamente", "Soprar com ar comprimido para fora", "Usar o método previsto que limite a suspensão, como aspiração adequada ou limpeza húmida"],
        "Varrer a seco e usar ar comprimido voltam a pôr a sílica no ar."
      ],
      ar: [
        "بعد قطع الخرسانة غطت طبقة غبار الأرض. كيف تنظف؟",
        ["الكنس الجاف بسرعة", "نفخ الغبار بالهواء المضغوط", "استعمال الطريقة التي تمنع إعادة الانتشار مثل شفط مناسب أو تنظيف رطب"],
        "الكنس الجاف والهواء المضغوط يعيدان غبار السيليكا إلى الجو."
      ],
    }),
    questionMetier({
      metier: "aide-macon", numero: 3, categorie: "CIMENT", image: "questions/q07.webp",
      correct: [0, 1, 2],
      fr: [
        "Tes gants sont humides de mortier et ta peau commence à rougir. Que dois-tu faire ?",
        ["Cesser le contact et retirer les vêtements ou gants contaminés", "Rincer et nettoyer selon les consignes", "Signaler les symptômes et remplacer les protections inadaptées", "Nettoyer la peau avec un solvant"],
        "Le ciment humide peut provoquer brûlures et allergies. Le solvant aggrave l’atteinte cutanée."
      ],
      pt: [
        "As luvas estão molhadas de argamassa e a pele começa a ficar vermelha. O que deves fazer?",
        ["Parar o contacto e retirar roupa ou luvas contaminadas", "Lavar conforme as instruções", "Comunicar os sintomas e substituir a proteção inadequada", "Limpar a pele com solvente"],
        "O cimento húmido pode causar queimaduras e alergias. O solvente agrava a pele."
      ],
      ar: [
        "قفازاتك مبللة بالملاط وبدأ جلدك يحمر. ماذا تفعل؟",
        ["أوقف التلامس وأنزع الملابس أو القفازات الملوثة", "أشطف وأنظف حسب التعليمات", "أبلغ عن الأعراض وأستبدل الحماية غير المناسبة", "أنظف الجلد بمذيب"],
        "قد يسبب الأسمنت الرطب حروقاً وحساسية، والمذيب يزيد تضرر الجلد."
      ],
    }),
    questionMetier({
      metier: "aide-macon", numero: 4, categorie: "ÉCHAFAUDAGE", image: "questions/q10.webp",
      correct: [1],
      fr: [
        "Tu approvisionnes un échafaudage en blocs. Quelle règle doit guider le stockage ?",
        ["Déposer tous les blocs au plus près du maçon", "Respecter la charge prévue, répartir les matériaux et garder accès et plancher dégagés", "Empiler contre le garde-corps pour gagner de la place"],
        "La surcharge et le stockage contre les protections peuvent déstabiliser l’échafaudage et gêner l’évacuation."
      ],
      pt: [
        "Abasteces um andaime com blocos. Que regra deve orientar o armazenamento?",
        ["Colocar todos os blocos junto ao pedreiro", "Respeitar a carga, distribuir os materiais e manter acessos e piso livres", "Empilhar contra o guarda-corpos"],
        "A sobrecarga e o armazenamento contra as proteções podem desestabilizar o andaime."
      ],
      ar: [
        "تزود سقالة بالكتل. ما قاعدة التخزين؟",
        ["وضع كل الكتل قرب البنّاء", "احترام الحمولة وتوزيع المواد وإبقاء الوصول والأرضية خاليين", "تكديسها على الحاجز لتوفير المكان"],
        "الحمولة الزائدة والتكديس على الحواجز قد يزعزعان السقالة ويعيقان الإخلاء."
      ],
    }),
    questionMetier({
      metier: "aide-macon", numero: 5, categorie: "PRODUIT", image: "questions/q24.webp",
      correct: [2], eliminating: true,
      fr: [
        "On te demande d’ajouter au mortier un liquide transvasé dans une bouteille sans étiquette. Que fais-tu ?",
        ["J’en mets une petite quantité pour tester", "Je demande seulement le dosage oral", "Je refuse l’ajout tant que le produit, le dosage et les consignes ne sont pas identifiés"],
        "Un produit transvasé et non identifié ne doit pas être utilisé."
      ],
      pt: [
        "Pedem-te para juntar à argamassa um líquido numa garrafa sem rótulo. O que fazes?",
        ["Junto uma pequena quantidade para testar", "Peço apenas a dosagem oral", "Recuso enquanto o produto, a dosagem e as instruções não forem identificados"],
        "Um produto transferido e sem identificação não deve ser usado."
      ],
      ar: [
        "طُلب منك إضافة سائل في زجاجة بلا ملصق إلى الملاط. ماذا تفعل؟",
        ["أضيف كمية صغيرة للتجربة", "أطلب الجرعة شفوياً فقط", "أرفض الإضافة حتى تحديد المنتج والجرعة والتعليمات"],
        "لا يجوز استعمال منتج منقول إلى عبوة وغير محدد."
      ],
    }),
  ],

  "conducteur-engin": [
    questionMetier({
      metier: "conducteur-engin", numero: 1, categorie: "AUTORISATION", image: "questions/q03.webp",
      correct: [2], eliminating: true,
      fr: [
        "Ton CACES est valide, mais l’engin possède un équipement interchangeable que tu n’as jamais utilisé sur ce chantier. Que faut-il avant de travailler ?",
        ["Le CACES suffit si l’engin appartient à la même catégorie", "Un essai rapide seul dans une zone libre", "L’autorisation adaptée, la prise en main de l’équipement et les consignes propres au site"],
        "Le CACES ne dispense pas de l’autorisation, de la familiarisation avec l’équipement et de la connaissance du site."
      ],
      pt: [
        "O teu CACES é válido, mas a máquina tem um acessório que nunca usaste nesta obra. O que é necessário?",
        ["O CACES basta se for da mesma categoria", "Um teste rápido sozinho", "Autorização adequada, familiarização com o acessório e instruções do local"],
        "O CACES não substitui autorização, familiarização e conhecimento do local."
      ],
      ar: [
        "شهادتك سارية لكن الآلية مزودة بملحق لم تستعمله في هذه الورشة. ما المطلوب؟",
        ["تكفي الشهادة إذا كانت الفئة نفسها", "تجربة سريعة وحدي", "ترخيص مناسب وتدريب على الملحق وتعليمات الموقع"],
        "الشهادة لا تعوض الترخيص والتعرف على الملحق والموقع."
      ],
    }),
    questionMetier({
      metier: "conducteur-engin", numero: 2, categorie: "PRISE DE POSTE", image: "questions/q12.webp",
      correct: [0],
      fr: [
        "Au contrôle de prise de poste, un voyant de frein reste allumé et la ceinture est endommagée. Que fais-tu ?",
        ["J’immobilise l’engin et je signale les deux anomalies", "Je teste les freins à faible vitesse puis je décide", "Je conduis sans charge jusqu’à la maintenance"],
        "Une anomalie de freinage ou de retenue du conducteur interdit la mise en service."
      ],
      pt: [
        "Na inspeção inicial, uma luz de travão fica acesa e o cinto está danificado. O que fazes?",
        ["Imobilizo a máquina e comunico as duas anomalias", "Testo os travões devagar e decido", "Conduzo sem carga até à manutenção"],
        "Uma anomalia de travagem ou de retenção impede a utilização."
      ],
      ar: [
        "في فحص بداية العمل بقي ضوء الفرامل مضاءً والحزام متضرر. ماذا تفعل؟",
        ["أوقف الآلية وأبلغ عن العيبين", "أختبر الفرامل ببطء ثم أقرر", "أقود دون حمولة إلى الصيانة"],
        "خلل الفرامل أو حزام السائق يمنع تشغيل الآلية."
      ],
    }),
    questionMetier({
      metier: "conducteur-engin", numero: 3, categorie: "MARCHE ARRIÈRE", image: "questions/q11.webp",
      correct: [1], eliminating: true,
      fr: [
        "En marche arrière dans une zone aveugle, tu perds le contact avec l’homme trafic. Que fais-tu ?",
        ["Je poursuis jusqu’à retrouver sa position", "Je m’arrête immédiatement et je ne repars qu’après rétablissement du guidage et contrôle de la zone", "Je klaxonne en continu et je recule au pas"],
        "La perte du guide rend la zone non maîtrisée. Le klaxon ne remplace pas la visibilité ou le guidage."
      ],
      pt: [
        "Ao recuar numa zona cega, perdes o contacto com o sinaleiro. O que fazes?",
        ["Continuo até voltar a vê-lo", "Paro imediatamente e só retomo após restabelecer o guiamento e controlar a zona", "Buzino continuamente e recuo devagar"],
        "Sem guia, a zona deixa de estar controlada."
      ],
      ar: [
        "أثناء الرجوع في منطقة عمياء فقدت الاتصال بالموجّه. ماذا تفعل؟",
        ["أواصل حتى أراه", "أتوقف فوراً ولا أتحرك حتى يعود التوجيه وتُفحص المنطقة", "أستعمل البوق باستمرار وأرجع ببطء"],
        "فقدان الموجّه يعني أن المنطقة لم تعد تحت السيطرة."
      ],
    }),
    questionMetier({
      metier: "conducteur-engin", numero: 4, categorie: "RÉSEAUX", image: "questions/q21.webp",
      correct: [2], eliminating: true,
      fr: [
        "Le marquage au sol d’un réseau est effacé à l’endroit où tu dois creuser. Quelle décision prends-tu ?",
        ["Je creuse lentement avec le godet à plat", "Je suis l’ancien plan même si le repérage n’est plus visible", "Je suspends le terrassement et je fais rétablir les informations, le marquage et les conditions d’intervention"],
        "Une incertitude sur un réseau impose l’arrêt. La vitesse réduite ne maîtrise pas le risque."
      ],
      pt: [
        "A marcação de uma rede está apagada onde tens de escavar. Que decisão tomas?",
        ["Escavo devagar com o balde plano", "Sigo o plano antigo mesmo sem marcação", "Suspendo e mando restabelecer informações, marcação e condições de intervenção"],
        "A incerteza sobre uma rede exige paragem."
      ],
      ar: [
        "اختفت علامات شبكة تحت الأرض في مكان الحفر. ما القرار؟",
        ["أحفر ببطء والدلو مسطح", "أتبع الخطة القديمة رغم غياب العلامات", "أوقف الحفر وأطلب استعادة المعلومات والعلامات وشروط التدخل"],
        "الشك في موقع الشبكة يفرض الإيقاف، ولا تكفي السرعة المنخفضة."
      ],
    }),
    questionMetier({
      metier: "conducteur-engin", numero: 5, categorie: "STATIONNEMENT", image: "questions/q15.webp",
      correct: [0],
      fr: [
        "Tu dois quitter l’engin sur une légère pente. Quelle mise en sécurité est correcte ?",
        ["Choisir si possible un emplacement stable, poser l’équipement au sol, serrer le frein et appliquer la procédure d’arrêt", "Laisser le godet levé pour signaler l’engin", "Couper le moteur en laissant la clé pour l’équipe suivante"],
        "Le stationnement doit empêcher tout mouvement et toute remise en service non maîtrisée."
      ],
      pt: [
        "Tens de deixar a máquina numa ligeira inclinação. Que colocação em segurança é correta?",
        ["Escolher local estável se possível, pousar o equipamento, travar e aplicar o procedimento de paragem", "Deixar o balde levantado para sinalizar", "Desligar deixando a chave"],
        "O estacionamento deve impedir movimento e utilização não controlada."
      ],
      ar: [
        "يجب ترك الآلية على منحدر خفيف. ما التأمين الصحيح؟",
        ["اختيار مكان ثابت إن أمكن وإنزال الملحق وشد الفرامل واتباع إجراء التوقف", "ترك الدلو مرفوعاً للإشارة", "إطفاء المحرك وترك المفتاح"],
        "يجب أن يمنع الوقوف أي حركة أو تشغيل غير مسيطر عليه."
      ],
    }),
  ],

  manutentionnaire: [
    questionMetier({
      metier: "manutentionnaire", numero: 1, categorie: "PRÉPARATION", image: "questions/q20.webp",
      correct: [1],
      fr: [
        "Une charge volumineuse doit franchir un escalier et masque la vue du porteur. Quelle organisation choisis-tu ?",
        ["Un porteur descend à reculons pendant qu’un collègue parle", "Une aide mécanique ou un autre trajet ; à défaut, une manutention collective évaluée et coordonnée", "Un seul porteur tient la charge au-dessus de la taille"],
        "Une charge qui masque la vue sur un escalier exige de changer le moyen ou l’organisation, pas seulement la posture."
      ],
      pt: [
        "Uma carga volumosa deve passar numa escada e tapa a visão do portador. Que organização escolhes?",
        ["Um portador desce de costas enquanto outro fala", "Ajuda mecânica ou outro percurso; se não for possível, movimentação coletiva avaliada e coordenada", "Um portador leva a carga acima da cintura"],
        "Uma carga que tapa a visão numa escada exige mudar o meio ou a organização."
      ],
      ar: [
        "حمولة كبيرة تحجب رؤية حاملها ويجب عبور درج. ما التنظيم المناسب؟",
        ["ينزل حامل واحد إلى الخلف وزميل يتكلم", "وسيلة ميكانيكية أو مسار آخر، وإلا مناولة جماعية مدروسة ومنسقة", "يحملها شخص واحد فوق الخصر"],
        "حجب الرؤية على الدرج يتطلب تغيير الوسيلة أو التنظيم."
      ],
    }),
    questionMetier({
      metier: "manutentionnaire", numero: 2, categorie: "PALETTE", image: "questions/q24.webp",
      correct: [2],
      fr: [
        "Une palette est fendue, la charge penche et des pointes dépassent. Que fais-tu ?",
        ["Je la filme davantage puis je la déplace", "Je la prends par le côté le moins abîmé", "Je l’isole et je fais reconditionner ou transférer la charge avec un moyen adapté"],
        "Une palette endommagée ne doit pas être déplacée en l’état. La charge doit être sécurisée avant manutention."
      ],
      pt: [
        "Uma palete está partida, a carga inclinada e há pregos salientes. O que fazes?",
        ["Coloco mais filme e movo", "Pego pelo lado menos danificado", "Isolo e mando recondicionar ou transferir a carga com meio adequado"],
        "Uma palete danificada não deve ser deslocada como está."
      ],
      ar: [
        "منصة نقالة مكسورة والحمولة مائلة ومسامير بارزة. ماذا تفعل؟",
        ["أضيف غلافاً وأنقلها", "أمسكها من الجهة الأقل ضرراً", "أعزلها وأطلب إعادة تجهيز الحمولة أو نقلها بوسيلة مناسبة"],
        "لا تُنقل منصة متضررة كما هي، بل يجب تأمين الحمولة أولاً."
      ],
    }),
    questionMetier({
      metier: "manutentionnaire", numero: 3, categorie: "COACTIVITÉ", image: "questions/q11.webp",
      correct: [0], eliminating: true,
      fr: [
        "Un colis est tombé dans la zone d’évolution d’un chariot encore en activité. Que fais-tu ?",
        ["Je reste hors de la zone et je coordonne l’arrêt ou l’autorisation avec le conducteur avant de récupérer le colis", "J’entre rapidement pendant que le chariot charge", "Je fais signe au conducteur tout en avançant dans son angle mort"],
        "La récupération ne commence qu’après maîtrise du mouvement du chariot et contact clair avec le conducteur."
      ],
      pt: [
        "Um volume caiu na zona de um empilhador ainda em atividade. O que fazes?",
        ["Fico fora e coordeno a paragem ou autorização com o operador antes de recuperar", "Entro rapidamente enquanto carrega", "Faço sinal entrando no ângulo morto"],
        "Só se recupera depois de controlar o movimento e estabelecer contacto claro."
      ],
      ar: [
        "سقط طرد في منطقة حركة رافعة شوكية ما زالت تعمل. ماذا تفعل؟",
        ["أبقى خارجاً وأنسق التوقف أو الإذن مع السائق قبل الاسترجاع", "أدخل بسرعة أثناء التحميل", "أشير للسائق وأنا أدخل في النقطة العمياء"],
        "لا يبدأ الاسترجاع قبل السيطرة على حركة الآلية والتواصل الواضح مع السائق."
      ],
    }),
    questionMetier({
      metier: "manutentionnaire", numero: 4, categorie: "STOCKAGE", image: "questions/q21.webp",
      correct: [1],
      fr: [
        "Comment stocker des tubes ronds pour éviter leur roulement ?",
        ["Les appuyer verticalement contre une barrière", "Utiliser un rack ou des cales adaptés, respecter les limites et garder les circulations libres", "Les croiser en tas pour qu’ils se bloquent"],
        "Les éléments roulants exigent un stockage conçu pour les retenir, sans s’appuyer sur une protection de circulation."
      ],
      pt: [
        "Como armazenar tubos redondos para evitar que rolem?",
        ["Apoiá-los verticalmente contra uma barreira", "Usar rack ou calços adequados, respeitar limites e manter circulações livres", "Cruzá-los em pilha"],
        "Elementos rolantes exigem armazenamento concebido para os reter."
      ],
      ar: [
        "كيف تُخزن الأنابيب الدائرية لمنع تدحرجها؟",
        ["إسنادها عمودياً إلى حاجز", "استعمال رف أو مصدات مناسبة واحترام الحدود وإبقاء المسارات خالية", "تكديسها متقاطعة"],
        "العناصر القابلة للتدحرج تحتاج تخزيناً مخصصاً لتثبيتها."
      ],
    }),
    questionMetier({
      metier: "manutentionnaire", numero: 5, categorie: "PORT À DEUX", image: "questions/q20.webp",
      correct: [0, 1, 2],
      fr: [
        "Pour porter une charge à deux, quelles règles évitent une perte de contrôle ?",
        ["Désigner une personne qui donne les commandes", "Définir le trajet, la pose et les obstacles avant de lever", "Lever et poser de manière synchronisée, avec arrêt immédiat si une prise se dégrade", "Continuer jusqu’à la destination si l’un des deux perd sa prise"],
        "Une manutention collective exige une commande unique, une préparation commune et la possibilité de s’arrêter immédiatement."
      ],
      pt: [
        "Para transportar uma carga a dois, que regras evitam perda de controlo?",
        ["Designar quem dá os comandos", "Definir percurso, pouso e obstáculos antes de levantar", "Levantar e pousar em conjunto, parando se uma pega se degradar", "Continuar até ao destino se um perder a pega"],
        "A movimentação coletiva exige comando único, preparação comum e paragem imediata possível."
      ],
      ar: [
        "عند حمل حمولة بشخصين، ما القواعد التي تمنع فقدان السيطرة؟",
        ["تعيين شخص يعطي الأوامر", "تحديد المسار ومكان الوضع والعوائق قبل الرفع", "الرفع والوضع بالتزامن والتوقف إذا ضعفت مسكة أحدهما", "المواصلة إذا فقد أحدهما مسكته"],
        "المناولة الجماعية تحتاج قيادة واحدة وتحضيراً مشتركاً وإمكانية التوقف فوراً."
      ],
    }),
  ],
};

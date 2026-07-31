// Banque de 25 questions communes — prévention BTP (FR / PT / AR).
// Les questions évaluent la décision en situation, pas seulement la reconnaissance d’un danger.
// Références de travail : INRS TutoPrév’ BTP et ressources OPPBTP.
// Validation finale requise par le référent prévention de Forma 83 Interim.

const langueQuestion = (question, options, explanation) => ({ question, options, explanation });

const questionCommune = ({
  numero,
  categorie,
  icon,
  correct,
  eliminating = false,
  fr,
  pt,
  ar,
}) => ({
  id: numero,
  type: correct.length > 1 ? "multi" : "single",
  category: categorie,
  icon,
  picto: `pictos/image${Math.min(numero, 12)}.png`,
  ...(numero > 1 ? { image: `questions/q${String(numero).padStart(2, "0")}.webp` } : {}),
  correct,
  eliminating,
  fr,
  pt,
  ar,
});

window.QUESTIONS = [
  questionCommune({
    numero: 1, categorie: "EPI", icon: "helmet", correct: [1], eliminating: true,
    fr: langueQuestion(
      "À l’entrée d’une zone « casque obligatoire », ton casque vient de subir un choc important sans fissure visible. Que fais-tu ?",
      ["Je le remets puisqu’il n’est pas fissuré", "Je le retire du service et je demande son contrôle ou son remplacement", "Je le porte seulement lorsque le responsable est présent"],
      "Après un choc important, un casque peut être fragilisé sans dommage visible. Il doit être retiré du service et contrôlé ou remplacé."
    ),
    pt: langueQuestion(
      "À entrada de uma zona de capacete obrigatório, o teu capacete sofreu um choque forte sem fissura visível. O que fazes?",
      ["Volto a usá-lo porque não está rachado", "Retiro-o de serviço e peço a sua verificação ou substituição", "Uso-o apenas quando o responsável está presente"],
      "Depois de um choque forte, o capacete pode estar fragilizado sem dano visível. Deve ser retirado e verificado ou substituído."
    ),
    ar: langueQuestion(
      "عند دخول منطقة يُفرض فيها ارتداء الخوذة، تعرّضت خوذتك لصدمة قوية دون تشقق ظاهر. ماذا تفعل؟",
      ["أعيد استعمالها لأنه لا يوجد تشقق", "أسحبها من الاستعمال وأطلب فحصها أو استبدالها", "أرتديها فقط عند وجود المسؤول"],
      "قد تضعف الخوذة بعد صدمة قوية حتى دون ضرر ظاهر، لذلك يجب سحبها وفحصها أو استبدالها."
    ),
  }),
  questionCommune({
    numero: 2, categorie: "EPI", icon: "helmet", correct: [0, 1, 3],
    fr: langueQuestion(
      "Sur cette scène, quelles protections doivent être choisies et ajustées individuellement à l’opérateur ?",
      ["Le casque", "Les gants adaptés au risque", "Le garde-corps", "Les chaussures de sécurité"],
      "Le casque, les gants et les chaussures sont des EPI portés par l’opérateur. Le garde-corps protège collectivement toutes les personnes présentes."
    ),
    pt: langueQuestion(
      "Nesta cena, que proteções devem ser escolhidas e ajustadas individualmente ao trabalhador?",
      ["O capacete", "As luvas adequadas ao risco", "O guarda-corpos", "O calçado de segurança"],
      "O capacete, as luvas e o calçado são EPI usados pelo trabalhador. O guarda-corpos é uma proteção coletiva."
    ),
    ar: langueQuestion(
      "في هذا المشهد، ما وسائل الحماية التي يجب اختيارها وضبطها لكل عامل بشكل فردي؟",
      ["الخوذة", "القفازات المناسبة للخطر", "حاجز الحماية", "حذاء السلامة"],
      "الخوذة والقفازات والحذاء معدات حماية فردية، أما حاجز الحماية فيحمي جميع الموجودين حماية جماعية."
    ),
  }),
  questionCommune({
    numero: 3, categorie: "Accueil sécurité", icon: "welcome", correct: [2],
    fr: langueQuestion(
      "Tu reviens sur un chantier après deux semaines et les accès ont changé. Avant de reprendre, tu dois :",
      ["Suivre ton ancien trajet puisque tu connais le chantier", "Demander rapidement à un collègue puis commencer", "Recevoir les consignes actualisées et repérer les nouveaux accès, circulations et secours"],
      "Une modification du chantier change les risques. Les consignes, cheminements et moyens de secours doivent être actualisés avant la reprise."
    ),
    pt: langueQuestion(
      "Regressas a uma obra após duas semanas e os acessos mudaram. Antes de retomar, deves:",
      ["Seguir o antigo percurso porque conheces a obra", "Perguntar rapidamente a um colega e começar", "Receber as instruções atualizadas e identificar os novos acessos, circulações e meios de socorro"],
      "Uma alteração da obra muda os riscos. As instruções, os percursos e os meios de socorro devem ser revistos antes do trabalho."
    ),
    ar: langueQuestion(
      "عدت إلى الورشة بعد أسبوعين وقد تغيّرت المداخل. قبل استئناف العمل يجب:",
      ["اتباع المسار القديم لأنك تعرف الورشة", "سؤال زميل بسرعة ثم البدء", "تلقي التعليمات المحدثة وتحديد المداخل ومسارات الحركة ووسائل النجدة الجديدة"],
      "تغيّر الورشة يغيّر المخاطر، لذلك يجب تحديث التعليمات والمسارات ووسائل النجدة قبل استئناف العمل."
    ),
  }),
  questionCommune({
    numero: 4, categorie: "Coactivité", icon: "stop", correct: [1],
    fr: langueQuestion(
      "Une livraison et une nacelle doivent utiliser la même zone au même moment. Quelle est la bonne décision ?",
      ["Continuer si chacun reste attentif", "Coordonner les opérations et séparer ou décaler les circulations avant de commencer", "Donner la priorité au véhicule le plus gros"],
      "La vigilance seule ne maîtrise pas la coactivité. Les flux et les horaires doivent être organisés avant l’opération."
    ),
    pt: langueQuestion(
      "Uma entrega e uma plataforma elevatória precisam da mesma zona ao mesmo tempo. Qual é a decisão correta?",
      ["Continuar se todos estiverem atentos", "Coordenar as operações e separar ou desfasar as circulações antes de começar", "Dar prioridade ao veículo maior"],
      "A atenção não basta para controlar a coatividade. Os fluxos e horários devem ser organizados antes da operação."
    ),
    ar: langueQuestion(
      "تحتاج عملية توريد ومنصة رفع إلى المنطقة نفسها في الوقت نفسه. ما القرار الصحيح؟",
      ["المواصلة إذا انتبه الجميع", "تنسيق العمليتين وفصل الحركة أو تغيير توقيتها قبل البدء", "إعطاء الأولوية للمركبة الأكبر"],
      "الانتباه وحده لا يكفي لإدارة العمل المتزامن، بل يجب تنظيم المسارات والتوقيت قبل العملية."
    ),
  }),
  questionCommune({
    numero: 5, categorie: "Protection collective", icon: "stop", correct: [0], eliminating: true,
    fr: langueQuestion(
      "Tu constates qu’une protection de trémie a été déplacée et que l’ouverture est accessible. Que fais-tu d’abord ?",
      ["J’arrête l’accès à la zone, je la fais baliser et j’alerte le responsable", "Je remets seul une planche trouvée à proximité", "Je préviens à la prochaine pause si personne ne s’approche"],
      "Une ouverture non protégée impose une mise en sécurité immédiate. Une protection improvisée ne remplace pas un dispositif conforme."
    ),
    pt: langueQuestion(
      "Verificas que a proteção de uma abertura foi deslocada e que o vão está acessível. O que fazes primeiro?",
      ["Impeço o acesso, mando sinalizar a zona e aviso o responsável", "Coloco sozinho uma tábua encontrada perto", "Aviso na próxima pausa se ninguém se aproximar"],
      "Uma abertura sem proteção exige segurança imediata. Uma solução improvisada não substitui uma proteção adequada."
    ),
    ar: langueQuestion(
      "لاحظت أن حماية فتحة في الأرضية أُزيحت وأصبحت الفتحة مكشوفة. ماذا تفعل أولاً؟",
      ["أمنع الوصول وأطلب عزل المنطقة وأبلغ المسؤول", "أضع وحدي لوحاً وجدته بالقرب منها", "أبلغ في الاستراحة القادمة إذا لم يقترب أحد"],
      "الفتحة غير المحمية تتطلب تأميناً فورياً، والحل المؤقت العشوائي لا يعوض حماية مطابقة."
    ),
  }),
  questionCommune({
    numero: 6, categorie: "EPI", icon: "helmet", correct: [1],
    fr: langueQuestion(
      "Le sol est humide, encombré de gravats et présente un risque d’écrasement. Quelle chaussure convient ?",
      ["Une chaussure montante sans autre critère", "Une chaussure de sécurité adaptée avec adhérence, protection des orteils et semelle selon le risque", "La paire la plus récente, quelle que soit sa classe"],
      "Le choix dépend des risques réels : glissade, écrasement et éventuellement perforation. L’apparence ou l’âge ne suffisent pas."
    ),
    pt: langueQuestion(
      "O piso está molhado, com entulho e risco de esmagamento. Que calçado é adequado?",
      ["Uma bota alta sem outro critério", "Calçado de segurança adequado, com aderência, proteção dos dedos e sola conforme o risco", "O par mais recente, qualquer que seja a classe"],
      "A escolha depende dos riscos reais: escorregamento, esmagamento e possível perfuração."
    ),
    ar: langueQuestion(
      "الأرضية مبللة وبها ركام مع خطر السحق. ما الحذاء المناسب؟",
      ["حذاء مرتفع فقط دون معيار آخر", "حذاء سلامة مناسب بقبضة جيدة وحماية للأصابع ونعل ملائم للخطر", "أحدث حذاء مهما كانت فئته"],
      "يُختار الحذاء حسب مخاطر الانزلاق والسحق وربما الثقب، وليس حسب شكله أو حداثته."
    ),
  }),
  questionCommune({
    numero: 7, categorie: "Poussières et bruit", icon: "helmet", correct: [0, 1, 2],
    fr: langueQuestion(
      "Pour découper du béton après mise en place du captage à la source, quelles protections individuelles restent à vérifier ?",
      ["Protection des yeux ou du visage", "Protection auditive adaptée", "Protection respiratoire définie par l’évaluation du risque", "Gants amples pouvant s’approcher du disque"],
      "Le captage est prioritaire mais n’exclut pas les EPI adaptés. Des gants amples près d’un élément rotatif créent un risque d’entraînement."
    ),
    pt: langueQuestion(
      "Para cortar betão após instalar a captação na fonte, que proteções individuais ainda devem ser verificadas?",
      ["Proteção dos olhos ou do rosto", "Proteção auditiva adequada", "Proteção respiratória definida pela avaliação do risco", "Luvas largas que possam aproximar-se do disco"],
      "A captação é prioritária, mas não elimina os EPI adequados. Luvas largas perto de uma peça rotativa podem ser arrastadas."
    ),
    ar: langueQuestion(
      "عند قطع الخرسانة بعد تركيب شفط الغبار من المصدر، ما الحماية الفردية التي يجب التحقق منها؟",
      ["حماية العينين أو الوجه", "حماية سمع مناسبة", "حماية تنفسية تحددها دراسة الخطر", "قفازات واسعة قد تقترب من القرص"],
      "الشفط من المصدر أولوية لكنه لا يلغي معدات الحماية المناسبة، والقفازات الواسعة قرب الجزء الدوار قد تنجذب إليه."
    ),
  }),
  questionCommune({
    numero: 8, categorie: "Chutes de hauteur", icon: "height", correct: [0],
    fr: langueQuestion(
      "Une intervention de deux minutes est prévue à 1,20 m près d’un bord de dalle. Quelle règle s’applique ?",
      ["Le risque doit être évalué et une protection ou plateforme adaptée mise en place avant l’intervention", "Aucune protection n’est nécessaire en dessous de 2 m", "Un harnais suffit automatiquement, quel que soit l’ancrage"],
      "Il n’existe pas de hauteur minimale rendant une chute sans danger. La protection collective et un poste adapté sont prioritaires."
    ),
    pt: langueQuestion(
      "Está prevista uma intervenção de dois minutos a 1,20 m junto à borda de uma laje. Que regra se aplica?",
      ["O risco deve ser avaliado e deve ser instalada uma proteção ou plataforma adequada antes da intervenção", "Abaixo de 2 m não é necessária proteção", "Um arnês é sempre suficiente, qualquer que seja a ancoragem"],
      "Não existe uma altura mínima sem perigo. A proteção coletiva e um posto adequado são prioritários."
    ),
    ar: langueQuestion(
      "هناك تدخل لمدة دقيقتين على ارتفاع 1.20 م قرب حافة بلاطة. ما القاعدة؟",
      ["يجب تقييم الخطر ووضع حماية أو منصة مناسبة قبل التدخل", "لا حاجة للحماية تحت مترين", "الحزام يكفي دائماً مهما كانت نقطة التثبيت"],
      "لا يوجد ارتفاع يجعل السقوط بلا خطر، وتبقى الحماية الجماعية ومنصة العمل المناسبة أولوية."
    ),
  }),
  questionCommune({
    numero: 9, categorie: "Chutes de hauteur", icon: "harness", correct: [2], eliminating: true,
    fr: langueQuestion(
      "Quel ordre de prévention est correct pour un travail en hauteur ?",
      ["Harnais, puis garde-corps si le harnais gêne", "Consignes orales, puis vigilance de l’opérateur", "Supprimer ou éviter le travail en hauteur, puis protéger collectivement, puis utiliser l’individuel en dernier recours"],
      "La prévention suit une hiérarchie : supprimer le risque, mettre en place la protection collective, puis recourir à l’EPI si nécessaire."
    ),
    pt: langueQuestion(
      "Qual é a ordem correta de prevenção para um trabalho em altura?",
      ["Arnês e depois guarda-corpos se o arnês incomodar", "Instruções orais e depois atenção do trabalhador", "Eliminar ou evitar o trabalho em altura, depois proteger coletivamente e usar a proteção individual em último recurso"],
      "A prevenção segue uma hierarquia: eliminar o risco, proteger coletivamente e só depois recorrer ao EPI."
    ),
    ar: langueQuestion(
      "ما الترتيب الصحيح للوقاية عند العمل في الارتفاع؟",
      ["الحزام أولاً ثم الحاجز إذا كان الحزام مزعجاً", "تعليمات شفوية ثم الاعتماد على انتباه العامل", "إلغاء أو تجنب العمل في الارتفاع ثم الحماية الجماعية ثم الفردية كحل أخير"],
      "ترتيب الوقاية هو إزالة الخطر ثم الحماية الجماعية ثم اللجوء إلى الحماية الفردية عند الضرورة."
    ),
  }),
  questionCommune({
    numero: 10, categorie: "Échafaudages", icon: "scaffold", correct: [1],
    fr: langueQuestion(
      "Après un épisode de vent fort, l’étiquette de l’échafaudage indique encore le contrôle de la veille. Que fais-tu ?",
      ["Je l’utilise puisque l’étiquette est présente", "Je n’y monte pas avant une vérification adaptée par une personne compétente", "Je teste sa stabilité en montant seul au premier niveau"],
      "Un événement susceptible d’affecter la stabilité impose une nouvelle vérification avant utilisation."
    ),
    pt: langueQuestion(
      "Após vento forte, a etiqueta do andaime ainda indica a inspeção do dia anterior. O que fazes?",
      ["Uso-o porque a etiqueta está presente", "Não subo antes de uma verificação adequada por pessoa competente", "Testo a estabilidade subindo sozinho ao primeiro nível"],
      "Um acontecimento que possa afetar a estabilidade exige nova verificação antes da utilização."
    ),
    ar: langueQuestion(
      "بعد رياح قوية، ما زالت بطاقة السقالة تشير إلى فحص اليوم السابق. ماذا تفعل؟",
      ["أستعملها لأن البطاقة موجودة", "لا أصعد قبل فحص مناسب من شخص مختص", "أختبر ثباتها بالصعود وحدي إلى المستوى الأول"],
      "كل حدث قد يؤثر في الثبات يفرض فحصاً جديداً قبل الاستعمال."
    ),
  }),
  questionCommune({
    numero: 11, categorie: "Circulation", icon: "helmet", correct: [2],
    fr: langueQuestion(
      "Tu portes un gilet haute visibilité mais le conducteur d’un engin ne te regarde pas. Peux-tu traverser ?",
      ["Oui, le gilet garantit qu’il t’a vu", "Oui, si l’alarme de recul ne sonne pas", "Non, tu restes sur le cheminement prévu et tu attends un contact clair avec le conducteur"],
      "La haute visibilité améliore la détection mais ne remplace ni la séparation des flux ni le contact avec le conducteur."
    ),
    pt: langueQuestion(
      "Usas colete de alta visibilidade, mas o operador de uma máquina não olha para ti. Podes atravessar?",
      ["Sim, o colete garante que ele te viu", "Sim, se o alarme de marcha-atrás não tocar", "Não, fico no percurso previsto e espero um contacto claro com o operador"],
      "A alta visibilidade ajuda a ser visto, mas não substitui a separação dos fluxos nem o contacto com o operador."
    ),
    ar: langueQuestion(
      "ترتدي سترة عالية الوضوح لكن سائق الآلية لا ينظر إليك. هل تعبر؟",
      ["نعم، السترة تضمن أنه رآني", "نعم، إذا لم يصدر إنذار الرجوع", "لا، أبقى في مسار المشاة وأنتظر تواصلاً واضحاً مع السائق"],
      "الوضوح العالي يساعد على رؤيتك لكنه لا يعوض فصل المسارات والتواصل مع السائق."
    ),
  }),
  questionCommune({
    numero: 12, categorie: "Machines", icon: "grinder", correct: [0], eliminating: true,
    fr: langueQuestion(
      "Le carter d’une machine a été retiré pour gagner du temps. Quelle conduite tenir ?",
      ["Ne pas utiliser la machine, la mettre hors service et signaler l’anomalie", "L’utiliser à vitesse réduite avec des lunettes", "La confier au collègue le plus expérimenté"],
      "Une protection neutralisée rend la machine dangereuse. L’expérience ou les EPI ne remplacent pas le carter."
    ),
    pt: langueQuestion(
      "A proteção de uma máquina foi retirada para ganhar tempo. O que deves fazer?",
      ["Não usar a máquina, retirá-la de serviço e comunicar a anomalia", "Usá-la devagar com óculos", "Entregá-la ao colega mais experiente"],
      "Uma proteção neutralizada torna a máquina perigosa. A experiência e os EPI não substituem o resguardo."
    ),
    ar: langueQuestion(
      "أزيل واقي آلة لتوفير الوقت. ما التصرف الصحيح؟",
      ["عدم استعمالها وسحبها من الخدمة والإبلاغ عن الخلل", "استعمالها ببطء مع النظارات", "تسليمها للزميل الأكثر خبرة"],
      "إزالة الواقي تجعل الآلة خطرة، والخبرة أو معدات الحماية لا تعوضه."
    ),
  }),
  questionCommune({
    numero: 13, categorie: "Outils", icon: "grinder", correct: [0, 1, 2],
    fr: langueQuestion(
      "Avant d’utiliser une meuleuse, quels contrôles sont nécessaires ?",
      ["Disque compatible avec le matériau et la vitesse de la machine", "Carter et poignée correctement montés", "Câble, prise et interrupteur en bon état", "Retrait du carter pour mieux voir la coupe"],
      "La compatibilité du disque, les protections et l’état électrique doivent être contrôlés avant la mise en marche."
    ),
    pt: langueQuestion(
      "Antes de usar uma rebarbadora, que verificações são necessárias?",
      ["Disco compatível com o material e a velocidade da máquina", "Resguardo e punho corretamente montados", "Cabo, ficha e interruptor em bom estado", "Retirar o resguardo para ver melhor o corte"],
      "A compatibilidade do disco, as proteções e o estado elétrico devem ser verificados antes do arranque."
    ),
    ar: langueQuestion(
      "قبل استعمال آلة الجلخ، ما الفحوص الضرورية؟",
      ["قرص مناسب للمادة ولسرعة الآلة", "تركيب الواقي والمقبض بشكل صحيح", "سلامة السلك والقابس والمفتاح", "إزالة الواقي لرؤية القطع أفضل"],
      "يجب فحص توافق القرص ووسائل الحماية والحالة الكهربائية قبل التشغيل."
    ),
  }),
  questionCommune({
    numero: 14, categorie: "Urgence", icon: "medical", correct: [0, 1, 2], eliminating: true,
    fr: langueQuestion(
      "Un collègue est blessé près d’un équipement encore en mouvement. Quelles actions sont correctes ?",
      ["Éviter le suraccident et faire arrêter ou isoler le danger sans s’exposer", "Alerter selon l’organisation du chantier avec des informations précises", "Secourir seulement dans la limite de sa formation", "Déplacer immédiatement la victime, quelle que soit la situation"],
      "La conduite repose sur protéger, examiner, alerter et secourir sans créer une nouvelle victime."
    ),
    pt: langueQuestion(
      "Um colega está ferido junto de um equipamento ainda em movimento. Que ações são corretas?",
      ["Evitar um segundo acidente e mandar parar ou isolar o perigo sem se expor", "Alertar segundo a organização da obra com informações precisas", "Socorrer apenas dentro dos limites da sua formação", "Deslocar imediatamente a vítima em qualquer situação"],
      "A atuação consiste em proteger, examinar, alertar e socorrer sem criar outra vítima."
    ),
    ar: langueQuestion(
      "أصيب زميل قرب معدة ما زالت تتحرك. ما الإجراءات الصحيحة؟",
      ["منع حادث ثان وإيقاف الخطر أو عزله دون تعريض النفس", "إطلاق الإنذار حسب تنظيم الورشة مع معلومات دقيقة", "الإسعاف ضمن حدود التدريب فقط", "تحريك المصاب فوراً مهما كانت الحالة"],
      "التصرف الصحيح هو الحماية والفحص والإنذار والإسعاف دون خلق ضحية جديدة."
    ),
  }),
  questionCommune({
    numero: 15, categorie: "Rangement", icon: "broom", correct: [1],
    fr: langueQuestion(
      "Des câbles et flexibles traversent un passage utilisé toute la journée. Quelle solution est la plus sûre ?",
      ["Les signaler avec un cône et les laisser en place", "Les rerouter ou installer un passage protégé adapté, puis maintenir la circulation dégagée", "Demander aux ouvriers de lever davantage les pieds"],
      "Le risque doit être supprimé ou protégé à la source. La simple vigilance ne suffit pas pour un passage fréquent."
    ),
    pt: langueQuestion(
      "Cabos e mangueiras atravessam uma passagem usada todo o dia. Qual é a solução mais segura?",
      ["Sinalizá-los com um cone e deixá-los", "Desviar ou instalar uma passagem protegida adequada e manter a circulação livre", "Pedir aos trabalhadores para levantarem mais os pés"],
      "O risco deve ser eliminado ou protegido na fonte. A simples atenção não basta numa passagem frequente."
    ),
    ar: langueQuestion(
      "تعبر كابلات وخراطيم ممراً يُستعمل طوال اليوم. ما الحل الأكثر أماناً؟",
      ["وضع مخروط وتركها مكانها", "تحويل مسارها أو تركيب معبر محمي مناسب والحفاظ على الممر خالياً", "مطالبة العمال برفع أقدامهم أكثر"],
      "يجب إزالة الخطر أو حمايته من المصدر، ولا يكفي الاعتماد على الانتباه في ممر متكرر."
    ),
  }),
  questionCommune({
    numero: 16, categorie: "Protection collective", icon: "scaffold", correct: [2],
    fr: langueQuestion(
      "Un garde-corps doit être retiré temporairement pour faire passer un élément. Quand le travail peut-il commencer ?",
      ["Dès que l’équipe est prévenue oralement", "Si l’opération dure moins de cinq minutes", "Après mise en place préalable de mesures compensatoires efficaces et organisation de la remise en place"],
      "Une protection collective ne peut être retirée sans protection compensatoire préalable et remise en état après l’opération."
    ),
    pt: langueQuestion(
      "Um guarda-corpos deve ser retirado temporariamente para passar um elemento. Quando pode começar o trabalho?",
      ["Logo que a equipa seja avisada oralmente", "Se a operação durar menos de cinco minutos", "Depois de aplicar medidas compensatórias eficazes e organizar a reposição"],
      "Uma proteção coletiva não pode ser retirada sem proteção compensatória prévia e reposição depois da operação."
    ),
    ar: langueQuestion(
      "يجب نزع حاجز مؤقتاً لتمرير عنصر. متى يمكن بدء العمل؟",
      ["بعد تنبيه الفريق شفوياً", "إذا استغرقت العملية أقل من خمس دقائق", "بعد وضع تدابير بديلة فعالة مسبقاً وتنظيم إعادة الحاجز"],
      "لا يجوز نزع الحماية الجماعية دون حماية بديلة مسبقة وإعادتها بعد العملية."
    ),
  }),
  questionCommune({
    numero: 17, categorie: "Bruit", icon: "noise", correct: [0],
    fr: langueQuestion(
      "Après le travail, tu entends un sifflement inhabituel malgré tes bouchons. Que dois-tu faire ?",
      ["Le signaler et faire réévaluer l’exposition, le choix et le port des protections", "Attendre plusieurs semaines avant d’en parler", "Mettre deux protections au hasard le lendemain"],
      "Un sifflement peut signaler une surexposition. Il faut agir sur le bruit à la source et vérifier l’adéquation des protections."
    ),
    pt: langueQuestion(
      "Depois do trabalho, ouves um zumbido anormal apesar dos tampões. O que deves fazer?",
      ["Comunicar e pedir nova avaliação da exposição, da escolha e do uso das proteções", "Esperar várias semanas antes de falar", "Usar duas proteções ao acaso no dia seguinte"],
      "Um zumbido pode indicar sobre-exposição. É preciso atuar na fonte e verificar as proteções."
    ),
    ar: langueQuestion(
      "بعد العمل تسمع طنيناً غير معتاد رغم سدادات الأذن. ماذا تفعل؟",
      ["أبلغ وأطلب إعادة تقييم التعرض واختيار الحماية وطريقة ارتدائها", "أنتظر عدة أسابيع قبل الحديث", "أستعمل حمايتين عشوائياً في اليوم التالي"],
      "قد يدل الطنين على تعرض مفرط، ويجب خفض الضجيج من المصدر والتحقق من ملاءمة الحماية."
    ),
  }),
  questionCommune({
    numero: 18, categorie: "Bruit", icon: "noise", correct: [0, 1, 2],
    fr: langueQuestion(
      "Quels critères rendent une protection auditive efficace ?",
      ["Une atténuation adaptée au niveau et au type de bruit", "La compatibilité avec les autres EPI", "Un ajustement, un port et un entretien corrects", "Choisir systématiquement l’atténuation maximale sans évaluation"],
      "Une protection trop faible ne protège pas, mais une surprotection peut gêner la communication et les alarmes. Le choix doit être évalué."
    ),
    pt: langueQuestion(
      "Que critérios tornam uma proteção auditiva eficaz?",
      ["Atenuação adequada ao nível e ao tipo de ruído", "Compatibilidade com os outros EPI", "Ajuste, uso e manutenção corretos", "Escolher sempre a atenuação máxima sem avaliação"],
      "Uma proteção insuficiente não protege, mas uma sobreproteção pode dificultar a comunicação e os alarmes."
    ),
    ar: langueQuestion(
      "ما المعايير التي تجعل حماية السمع فعالة؟",
      ["تخفيض مناسب لمستوى ونوع الضجيج", "التوافق مع معدات الحماية الأخرى", "الضبط والارتداء والصيانة الصحيحة", "اختيار أقصى تخفيض دائماً دون تقييم"],
      "الحماية الضعيفة لا تكفي، لكن الحماية المفرطة قد تعيق التواصل وسماع الإنذارات، لذلك يلزم تقييم مناسب."
    ),
  }),
  questionCommune({
    numero: 19, categorie: "EPI", icon: "helmet", correct: [1], eliminating: true,
    fr: langueQuestion(
      "Un harnais a arrêté une chute ou un casque a reçu un choc important. Quelle règle commune s’applique ?",
      ["Les réutiliser après un simple contrôle visuel par l’utilisateur", "Les retirer immédiatement du service et suivre la procédure de contrôle ou de remplacement", "Les prêter à un collègue pour confirmer qu’ils restent confortables"],
      "Après une sollicitation importante, un EPI peut être endommagé de manière invisible. Il doit être retiré du service."
    ),
    pt: langueQuestion(
      "Um arnês travou uma queda ou um capacete sofreu um choque forte. Que regra comum se aplica?",
      ["Reutilizá-los após simples inspeção visual do utilizador", "Retirá-los imediatamente de serviço e seguir o procedimento de inspeção ou substituição", "Emprestá-los a um colega para confirmar o conforto"],
      "Após um esforço importante, um EPI pode ter danos invisíveis e deve ser retirado de serviço."
    ),
    ar: langueQuestion(
      "أوقف حزام سقوطاً أو تلقت خوذة صدمة قوية. ما القاعدة المشتركة؟",
      ["إعادة الاستعمال بعد فحص بصري بسيط", "السحب الفوري من الخدمة واتباع إجراء الفحص أو الاستبدال", "إعارته لزميل للتأكد من بقائه مريحاً"],
      "بعد تعرض قوي قد تتضرر معدات الحماية بشكل غير ظاهر، لذلك يجب سحبها من الخدمة."
    ),
  }),
  questionCommune({
    numero: 20, categorie: "Manutention", icon: "lift", correct: [0],
    fr: langueQuestion(
      "Une charge de 25 kg est volumineuse et doit monter un escalier étroit. Quelle est la meilleure préparation ?",
      ["Évaluer la prise et le trajet, puis privilégier une aide mécanique ou une organisation collective adaptée", "La porter seul en la maintenant loin du corps pour voir les marches", "La soulever une première fois pour décider ensuite"],
      "Le poids seul ne suffit pas : l’encombrement, la prise et le trajet comptent. La manutention manuelle doit être réduite autant que possible."
    ),
    pt: langueQuestion(
      "Uma carga de 25 kg é volumosa e deve subir uma escada estreita. Qual é a melhor preparação?",
      ["Avaliar a pega e o percurso e privilegiar uma ajuda mecânica ou organização coletiva adequada", "Transportá-la sozinho, longe do corpo, para ver os degraus", "Levantá-la uma vez para decidir depois"],
      "Não conta apenas o peso: o volume, a pega e o percurso também. A movimentação manual deve ser reduzida."
    ),
    ar: langueQuestion(
      "حمولة وزنها 25 كغ كبيرة الحجم ويجب صعود درج ضيق بها. ما أفضل تحضير؟",
      ["تقييم المسكة والمسار ثم تفضيل وسيلة ميكانيكية أو تنظيم جماعي مناسب", "حملها وحدي بعيداً عن الجسم لرؤية الدرج", "رفعها مرة ثم اتخاذ القرار"],
      "ليس الوزن وحده مهماً، بل الحجم والمسكة والمسار أيضاً، ويجب تقليل الحمل اليدوي قدر الإمكان."
    ),
  }),
  questionCommune({
    numero: 21, categorie: "Signalisation", icon: "stop", correct: [1],
    fr: langueQuestion(
      "Une barrière présente une ouverture mais aucune personne ne t’a autorisé à entrer. Que fais-tu ?",
      ["Je passe par l’ouverture puisqu’elle est accessible", "Je reste à l’extérieur et je fais confirmer le danger, l’accès autorisé et le cheminement prévu", "Je déplace la barrière puis je la remets"],
      "Une ouverture dans un balisage ne vaut pas autorisation. Il faut respecter l’organisation et clarifier l’accès."
    ),
    pt: langueQuestion(
      "Uma barreira tem uma abertura, mas ninguém te autorizou a entrar. O que fazes?",
      ["Passo porque a abertura está acessível", "Fico fora e confirmo o perigo, a autorização e o percurso previsto", "Desloco a barreira e volto a colocá-la"],
      "Uma abertura na sinalização não é uma autorização. É preciso respeitar a organização e esclarecer o acesso."
    ),
    ar: langueQuestion(
      "يوجد فراغ في حاجز لكن لم يأذن لك أحد بالدخول. ماذا تفعل؟",
      ["أمر لأن الفراغ مفتوح", "أبقى خارجاً وأتأكد من الخطر والإذن والمسار المحدد", "أزيح الحاجز ثم أعيده"],
      "الفراغ في الحاجز لا يُعد إذناً، ويجب احترام التنظيم والتأكد من الوصول المسموح."
    ),
  }),
  questionCommune({
    numero: 22, categorie: "Comportement", icon: "school", correct: [2],
    fr: langueQuestion(
      "Pour rattraper un retard, l’équipe propose une méthode différente de celle prévue au mode opératoire. Que fais-tu ?",
      ["Je suis l’équipe si le chef n’est pas présent", "J’essaie la nouvelle méthode sur une petite partie", "Je suspends l’action et je fais clarifier ou valider la méthode avant de reprendre"],
      "La pression du délai ne justifie pas une méthode non évaluée. Toute modification doit être analysée et validée."
    ),
    pt: langueQuestion(
      "Para recuperar um atraso, a equipa propõe um método diferente do previsto. O que fazes?",
      ["Sigo a equipa se o chefe não estiver", "Experimento o novo método numa pequena parte", "Suspendo a ação e peço esclarecimento ou validação antes de retomar"],
      "A pressão do prazo não justifica um método não avaliado. Qualquer alteração deve ser analisada e validada."
    ),
    ar: langueQuestion(
      "لتعويض التأخر يقترح الفريق طريقة غير المنصوص عليها في خطة العمل. ماذا تفعل؟",
      ["أتبع الفريق إذا لم يكن الرئيس موجوداً", "أجرب الطريقة على جزء صغير", "أوقف العمل وأطلب توضيح الطريقة أو اعتمادها قبل الاستئناف"],
      "ضغط الوقت لا يبرر طريقة غير مدروسة، وكل تعديل يجب تحليله واعتماده."
    ),
  }),
  questionCommune({
    numero: 23, categorie: "Chutes de hauteur", icon: "harness", correct: [0, 1, 2],
    fr: langueQuestion(
      "Avant d’utiliser un système d’arrêt de chute, quels points doivent être assurés ?",
      ["Un ancrage et un système adaptés à la situation", "Du matériel contrôlé et un opérateur formé", "Un tirant d’air suffisant et une organisation de secours", "La présence d’un collègue suffit sans autre préparation"],
      "Le harnais n’est qu’un élément du système. L’ancrage, le tirant d’air, la formation, le contrôle et le secours sont indispensables."
    ),
    pt: langueQuestion(
      "Antes de usar um sistema antiqueda, que pontos devem estar garantidos?",
      ["Ancoragem e sistema adequados à situação", "Material verificado e trabalhador formado", "Distância livre de queda suficiente e organização de socorro", "A presença de um colega basta sem outra preparação"],
      "O arnês é apenas uma parte do sistema. A ancoragem, a distância livre, a formação, a inspeção e o socorro são indispensáveis."
    ),
    ar: langueQuestion(
      "قبل استعمال نظام إيقاف السقوط، ما النقاط الواجب ضمانها؟",
      ["نقطة تثبيت ونظام مناسب للحالة", "معدات مفحوصة وعامل مدرب", "مسافة سقوط حرة كافية وتنظيم للإنقاذ", "وجود زميل يكفي دون تحضير آخر"],
      "الحزام عنصر واحد فقط، ويلزم التثبيت والمسافة الحرة والتدريب والفحص وخطة الإنقاذ."
    ),
  }),
  questionCommune({
    numero: 24, categorie: "Outils", icon: "grinder", correct: [1],
    fr: langueQuestion(
      "La gaine du câble d’un outil est coupée, mais l’outil fonctionne encore. Que fais-tu ?",
      ["Je protège la coupure avec du ruban et je termine", "Je débranche, j’identifie l’outil comme hors service et je signale le défaut", "Je l’utilise uniquement dans une zone sèche"],
      "Un câble endommagé expose à l’électrisation et à l’incendie. Une réparation improvisée n’est pas acceptable."
    ),
    pt: langueQuestion(
      "O revestimento do cabo de uma ferramenta está cortado, mas a ferramenta ainda funciona. O que fazes?",
      ["Cubro o corte com fita e termino", "Desligo, identifico a ferramenta como fora de serviço e comunico o defeito", "Uso-a apenas numa zona seca"],
      "Um cabo danificado cria risco elétrico e de incêndio. Uma reparação improvisada não é aceitável."
    ),
    ar: langueQuestion(
      "غلاف سلك أداة مقطوع لكن الأداة ما زالت تعمل. ماذا تفعل؟",
      ["أغطي القطع بشريط وأكمل", "أفصل الأداة وأميزها خارج الخدمة وأبلغ عن العيب", "أستعملها فقط في مكان جاف"],
      "السلك المتضرر يسبب خطر الصعق والحريق، والإصلاح العشوائي غير مقبول."
    ),
  }),
  questionCommune({
    numero: 25, categorie: "Culture sécurité", icon: "welcome", correct: [2], eliminating: true,
    fr: langueQuestion(
      "À ton arrivée, on te confie une tâche différente de ton poste habituel avec un matériel que tu ne connais pas. Que fais-tu ?",
      ["J’accepte pour montrer ma polyvalence", "Je regarde un collègue puis je fais pareil", "Je fais préciser la tâche, les risques, la formation et les autorisations nécessaires avant d’agir"],
      "La compétence et les autorisations doivent correspondre à la tâche réelle. Un intérimaire doit pouvoir signaler une inadéquation sans improviser."
    ),
    pt: langueQuestion(
      "À chegada, atribuem-te uma tarefa diferente da tua função habitual com equipamento que não conheces. O que fazes?",
      ["Aceito para mostrar polivalência", "Observo um colega e faço igual", "Peço que clarifiquem a tarefa, os riscos, a formação e as autorizações antes de agir"],
      "As competências e autorizações devem corresponder à tarefa real. Um trabalhador temporário não deve improvisar."
    ),
    ar: langueQuestion(
      "عند وصولك كُلّفت بمهمة تختلف عن عملك المعتاد وبمعدة لا تعرفها. ماذا تفعل؟",
      ["أقبل لإظهار تعدد مهاراتي", "أراقب زميلاً ثم أقلده", "أطلب توضيح المهمة والمخاطر والتدريب والتصاريح اللازمة قبل العمل"],
      "يجب أن تتوافق الكفاءة والتصاريح مع المهمة الحقيقية، ولا يجوز للعامل المؤقت الارتجال."
    ),
  }),
];

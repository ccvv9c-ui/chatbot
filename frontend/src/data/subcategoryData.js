/**
 * COMPREHENSIVE SUB-CATEGORY EMERGENCY GUIDES
 * Full medical-grade step-by-step instructions in 4 languages
 * for every specific emergency scenario
 */

export const subcategoryData = {

  // ==========================================
  // RESPIRATORY SUB-CATEGORIES
  // ==========================================

  choking_adult: {
    id: 'choking_adult',
    color: '#2563EB',
    title: { en: 'Choking — Adult', ar: 'اختناق — بالغ', es: 'Asfixia — Adulto', fr: 'Étouffement — Adulte' },
    description: {
      en: 'Complete airway obstruction in adults requires immediate Heimlich maneuver. Every second counts — do not wait.',
      ar: 'انسداد مجرى الهواء الكامل عند البالغين يتطلب مناورة هيمليك الفورية. كل ثانية مهمة — لا تنتظر.',
      es: 'La obstrucción total de las vías respiratorias en adultos requiere la maniobra de Heimlich inmediata. Cada segundo cuenta.',
      fr: "L'obstruction totale des voies aériennes chez l'adulte nécessite la manœuvre de Heimlich immédiate. Chaque seconde compte.",
    },
    steps: [
      {
        id: 1,
        title: { en: 'Assess Severity', ar: 'قيّم شدة الحالة', es: 'Evaluar la Severidad', fr: 'Évaluer la Gravité' },
        description: {
          en: 'Ask "Are you choking?" MILD (partial obstruction): Person can speak, cough forcefully, breathe — DO NOT interfere. Encourage to keep coughing. SEVERE (complete obstruction): Person CANNOT speak, cannot cough, cannot breathe, making high-pitched noise or silent. Skin/lips turning blue (cyanosis). Act IMMEDIATELY.',
          ar: 'اسأل: "هل تختنق؟" خفيف (انسداد جزئي): يستطيع الكلام والسعال القوي والتنفس — لا تتدخل. شجعه على الاستمرار في السعال. شديد (انسداد كامل): لا يستطيع الكلام أو السعال أو التنفس، يصدر صوتاً عالياً أو صامتاً. الجلد والشفاه يزرقان. تصرف فوراً.',
          es: 'Pregunte "¿Se está ahogando?" LEVE: Puede hablar, toser fuerte, respirar — NO interfiera. GRAVE: NO puede hablar, no puede toser, no puede respirar, emite sonido agudo o silencio. Piel/labios azules (cianosis). Actúe INMEDIATAMENTE.',
          fr: 'Demandez "Vous étouffez?" LÉGER: Peut parler, tousser fort, respirer — NE PAS intervenir. GRAVE: NE PEUT PAS parler, tousser, respirer, émet un son aigu ou silence. Peau/lèvres bleues (cyanose). Agissez IMMÉDIATEMENT.',
        },
        critical: false,
        tip: {
          en: 'Never perform Heimlich on someone who can cough forcefully — you may cause more harm.',
          ar: 'لا تؤدِ مناورة هيمليك على شخص يستطيع السعال بقوة — قد تسبب ضرراً أكبر.',
          es: 'Nunca realice Heimlich a alguien que puede toser fuerte — puede causar más daño.',
          fr: "N'effectuez jamais le Heimlich sur quelqu'un qui peut tousser fort — vous pourriez causer plus de dommages.",
        },
      },
      {
        id: 2,
        title: { en: 'Call for Help', ar: 'استدعِ المساعدة', es: 'Pedir Ayuda', fr: 'Appeler à l\'Aide' },
        description: {
          en: 'Shout for someone to call 112 (or local emergency number) immediately. If alone with the victim, call first if you have a phone (put on speaker), then act. Do not leave the victim unattended for more than a few seconds.',
          ar: 'اصرخ لشخص يتصل بـ 112 فوراً. إذا كنت وحدك مع الضحية، اتصل أولاً إذا كان لديك هاتف (ضع المكبر)، ثم تصرف. لا تترك الضحية بدون رقابة لأكثر من ثوانٍ.',
          es: 'Grite a alguien que llame al 112 inmediatamente. Si está solo, llame primero (altavoz), luego actúe. No deje a la víctima sola por más de unos segundos.',
          fr: 'Criez pour que quelqu\'un appelle le 112 immédiatement. Si seul, appelez d\'abord (haut-parleur), puis agissez. Ne laissez pas la victime sans surveillance.',
        },
        critical: true,
        tip: {
          en: 'Point to a specific person: "YOU in the red shirt — call 112 NOW!" This prevents bystander paralysis.',
          ar: 'أشر إلى شخص محدد: "أنت في القميص الأحمر — اتصل بـ 112 الآن!" هذا يمنع شلل المتفرجين.',
          es: 'Señale a alguien específico: "TÚ de la camiseta roja — llama al 112 AHORA!" Evita la parálisis de testigos.',
          fr: 'Désignez quelqu\'un précis: "VOUS avec la chemise rouge — appelez le 112 MAINTENANT!" Cela évite la paralysie des témoins.',
        },
      },
      {
        id: 3,
        title: { en: 'Position Behind Victim', ar: 'قف خلف الضحية', es: 'Posicionarse Detrás', fr: 'Se Positionner Derrière' },
        description: {
          en: 'Stand firmly behind the person. For a standing victim: place one foot slightly forward between their feet for stability. Wrap your arms around their waist from behind. Do not perform back blows while they are standing — go directly to abdominal thrusts for adults.',
          ar: 'قف بثبات خلف الشخص. للضحية الواقفة: ضع قدماً للأمام قليلاً بين قدميه للثبات. أدر ذراعيك حول وسطه من الخلف. لا تؤدِ ضربات الظهر أثناء وقوفه — انتقل مباشرة إلى الدفعات البطنية للبالغين.',
          es: 'Párese firmemente detrás de la persona. Coloque un pie ligeramente adelante entre los pies de la víctima para estabilidad. Rodee su cintura con sus brazos por detrás.',
          fr: 'Placez-vous fermement derrière la personne. Mettez un pied légèrement en avant entre leurs pieds pour la stabilité. Entourez leur taille avec vos bras par derrière.',
        },
        critical: false,
        tip: {
          en: 'If the person is much taller, you may need to ask them to bend forward or kneel.',
          ar: 'إذا كان الشخص أطول بكثير، قد تحتاج لطلبه الانحناء للأمام أو الركوع.',
          es: 'Si la persona es mucho más alta, puede pedirle que se incline o se arrodille.',
          fr: 'Si la personne est beaucoup plus grande, vous devrez peut-être lui demander de se pencher en avant.',
        },
      },
      {
        id: 4,
        title: { en: 'Locate Hand Position', ar: 'حدد موضع اليد', es: 'Localizar Posición de Manos', fr: 'Localiser la Position des Mains' },
        description: {
          en: 'Make a FIST with one hand. Place the thumb side of your fist against the victim\'s abdomen — this is the midline, midway between the navel (belly button) and the bottom of the breastbone. This is the SUBDIAPHRAGMATIC region. Grasp your fist firmly with your other hand.',
          ar: 'اقبض يداً واحدة. ضع جانب الإبهام من قبضتك على بطن الضحية — هذا هو الخط الأوسط، في منتصف المسافة بين السرة وأسفل عظمة القص. هذه هي المنطقة تحت الحجاب الحاجز. أمسك قبضتك بقوة باليد الأخرى.',
          es: 'Haga un PUÑO con una mano. Coloque el lado del pulgar contra el abdomen — línea media, entre el ombligo y la parte inferior del esternón. Esta es la región SUBDIAFRAGMÁTICA. Agarre el puño con la otra mano.',
          fr: 'Faites un POING avec une main. Placez le côté pouce contre l\'abdomen — ligne médiane, entre le nombril et le bas du sternum. C\'est la région SOUS-DIAPHRAGMATIQUE. Saisissez le poing avec l\'autre main.',
        },
        critical: true,
        tip: {
          en: 'IMPORTANT: Your fist must be ABOVE the navel but BELOW the rib cage. Wrong placement risks liver/xiphoid damage.',
          ar: 'مهم: يجب أن تكون قبضتك فوق السرة وتحت القفص الصدري. الموضع الخاطئ يعرض الكبد/الزائدة الخنجرية للخطر.',
          es: 'IMPORTANTE: El puño debe estar SOBRE el ombligo pero BAJO la caja torácica. Posición incorrecta puede dañar el hígado.',
          fr: 'IMPORTANT: Votre poing doit être AU-DESSUS du nombril mais EN-DESSOUS de la cage thoracique. Une mauvaise position risque de blesser le foie.',
        },
      },
      {
        id: 5,
        title: { en: 'Deliver Abdominal Thrusts', ar: 'أعطِ الدفعات البطنية', es: 'Aplicar Compresiones Abdominales', fr: 'Effectuer les Compressions Abdominales' },
        description: {
          en: 'Give 5 QUICK, FORCEFUL thrusts INWARD and UPWARD — as if trying to lift the person off the ground. Each thrust should be a distinct, separate motion. The goal is to create enough pressure to expel the foreign object. Between each thrust, check if the object has been expelled.',
          ar: 'أعطِ 5 دفعات سريعة وقوية للداخل وللأعلى — كما لو كنت تحاول رفع الشخص عن الأرض. يجب أن تكون كل دفعة حركة مستقلة ومتميزة. الهدف هو إنشاء ضغط كافٍ لطرد الجسم الغريب.',
          es: 'Dé 5 compresiones RÁPIDAS y FUERTES HACIA ADENTRO y HACIA ARRIBA — como si intentara levantar a la persona del suelo. Cada compresión debe ser un movimiento separado y distinto.',
          fr: 'Donnez 5 poussées RAPIDES et FORTES VERS L\'INTÉRIEUR et VERS LE HAUT — comme si vous essayiez de soulever la personne du sol. Chaque poussée doit être un mouvement distinct et séparé.',
        },
        critical: true,
        tip: {
          en: 'Each thrust must be separate and forceful, not a continuous squeeze. Think: sharp, upward jab.',
          ar: 'يجب أن تكون كل دفعة منفصلة وقوية، وليست ضغطاً مستمراً. فكر في: طعنة حادة للأعلى.',
          es: 'Cada compresión debe ser separada y fuerte, no un apretón continuo. Piense: golpe brusco hacia arriba.',
          fr: 'Chaque poussée doit être séparée et forte, pas une pression continue. Pensez: coup sec vers le haut.',
        },
      },
      {
        id: 6,
        title: { en: 'Check and Repeat', ar: 'افحص وكرر', es: 'Verificar y Repetir', fr: 'Vérifier et Répéter' },
        description: {
          en: 'After every 5 thrusts, check the mouth: if you can SEE the object, carefully remove it with fingers. Do NOT perform blind finger sweeps — you may push the object deeper. If not cleared, immediately repeat 5 more abdominal thrusts. Continue until object is expelled or victim loses consciousness.',
          ar: 'بعد كل 5 دفعات، افحص الفم: إذا رأيت الجسم، أزله بعناية بالأصابع. لا تؤدِ مسح الإصبع الأعمى — قد تدفع الجسم أعمق. إذا لم يُمسح، كرر فوراً 5 دفعات بطنية أخرى. استمر حتى يخرج الجسم أو يفقد الضحية وعيه.',
          es: 'Después de cada 5 compresiones, revise la boca: si VE el objeto, retírelo cuidadosamente con los dedos. NO haga barridos ciegos — puede empujarlo más profundo. Si no se aclara, repita 5 más inmediatamente.',
          fr: 'Après chaque 5 poussées, vérifiez la bouche: si vous VOYEZ l\'objet, retirez-le avec les doigts. NE faites PAS de balayages digitaux aveugles — vous pourriez enfoncer l\'objet plus profondément.',
        },
        critical: false,
        tip: {
          en: 'If object is visible: Use a hooked finger to sweep it out — only if clearly visible. Otherwise STOP.',
          ar: 'إذا كان الجسم مرئياً: استخدم إصبعاً منحنياً لكنسه — فقط إذا كان مرئياً بوضوح. وإلا أوقف.',
          es: 'Si el objeto es visible: Use un dedo curvado para sacarlo — solo si está claramente visible.',
          fr: 'Si l\'objet est visible: Utilisez un doigt courbé pour l\'enlever — seulement s\'il est clairement visible.',
        },
      },
      {
        id: 7,
        title: { en: 'If Victim Becomes Unconscious', ar: 'إذا فقد الضحية الوعي', es: 'Si la Víctima Pierde el Conocimiento', fr: 'Si la Victime Perd Connaissance' },
        description: {
          en: 'Lower the person carefully to the ground. Position them on their back. Call 112 NOW if not already called. Begin CPR immediately — Start with 30 CHEST COMPRESSIONS. Before giving rescue breaths: look in the mouth. If object is visible, remove it. Do NOT perform blind finger sweeps.',
          ar: 'أنزل الشخص بعناية إلى الأرض. ضعه على ظهره. اتصل بـ 112 الآن إذا لم تكن اتصلت. ابدأ الإنعاش القلبي فوراً — ابدأ بـ 30 ضغطة صدرية. قبل إعطاء أنفاس الإنقاذ: انظر في الفم. إذا كان الجسم مرئياً، أزله.',
          es: 'Baje a la persona al suelo con cuidado. Colóquela boca arriba. Llame al 112 AHORA si no lo ha hecho. Inicie RCP inmediatamente — comience con 30 COMPRESIONES TORÁCICAS.',
          fr: 'Descendez la personne au sol avec précaution. Mettez-la sur le dos. Appelez le 112 MAINTENANT si pas encore. Commencez la RCP immédiatement — Débutez par 30 COMPRESSIONS THORACIQUES.',
        },
        critical: true,
        tip: {
          en: 'Chest compressions in CPR may help dislodge the obstruction — keep going and check mouth after each compression cycle.',
          ar: 'ضغطات الصدر في الإنعاش قد تساعد في إزالة الانسداد — استمر وتحقق من الفم بعد كل دورة ضغط.',
          es: 'Las compresiones torácicas en RCP pueden ayudar a desalojar la obstrucción — continúe y revise la boca después de cada ciclo.',
          fr: 'Les compressions thoraciques de la RCP peuvent aider à déloger l\'obstruction — continuez et vérifiez la bouche après chaque cycle.',
        },
      },
      {
        id: 8,
        title: { en: 'Pregnant or Obese Adults', ar: 'للحوامل أو البدينين', es: 'Embarazadas u Obesos', fr: 'Femmes Enceintes ou Obèses' },
        description: {
          en: 'For pregnant women or very obese adults where abdominal thrusts are not possible: Use CHEST THRUSTS instead. Position fist on CENTER of chest (same position as CPR compressions). Give 5 firm backward chest thrusts. Check and repeat until cleared or unconscious.',
          ar: 'للحوامل أو البدينين جداً حيث الدفعات البطنية غير ممكنة: استخدم ضغطات الصدر بدلاً من ذلك. ضع القبضة في منتصف الصدر (نفس موضع ضغطات الإنعاش). أعطِ 5 دفعات صدرية قوية للخلف.',
          es: 'Para embarazadas u obesos donde los empujones abdominales no son posibles: Use COMPRESIONES TORÁCICAS. Coloque el puño en el CENTRO del pecho (misma posición que compresiones de RCP). Dé 5 compresiones firmes hacia atrás.',
          fr: 'Pour les femmes enceintes ou très obèses où les compressions abdominales ne sont pas possibles: Utilisez les COMPRESSIONS THORACIQUES. Positionnez le poing au CENTRE de la poitrine. Donnez 5 compressions fermes vers l\'arrière.',
        },
        critical: false,
        tip: {
          en: 'After successful removal, all victims should be assessed by a doctor — Heimlich can cause internal bruising.',
          ar: 'بعد الإزالة الناجحة، يجب فحص جميع الضحايا من قبل طبيب — مناورة هيمليك قد تسبب كدمات داخلية.',
          es: 'Después de la extracción exitosa, todas las víctimas deben ser evaluadas por un médico — Heimlich puede causar contusiones internas.',
          fr: 'Après retrait réussi, toutes les victimes doivent être examinées par un médecin — Heimlich peut causer des contusions internes.',
        },
      },
    ],
  },

  choking_infant: {
    id: 'choking_infant',
    color: '#2563EB',
    title: { en: 'Choking — Infant (< 1 year)', ar: 'اختناق — رضيع (أقل من سنة)', es: 'Asfixia — Bebé (< 1 año)', fr: 'Étouffement — Nourrisson (< 1 an)' },
    description: {
      en: 'Infant choking requires a completely different technique than adults. The Heimlich maneuver is NOT used on infants. Use the Back Blow + Chest Thrust method.',
      ar: 'اختناق الرضيع يتطلب تقنية مختلفة تماماً عن البالغين. مناورة هيمليك لا تُستخدم على الرضع. استخدم طريقة ضربات الظهر + ضغطات الصدر.',
      es: 'El ahogamiento de bebés requiere una técnica completamente diferente. La maniobra de Heimlich NO se usa en bebés. Use el método de Golpes en la Espalda + Compresiones Torácicas.',
      fr: "L'étouffement d'un nourrisson nécessite une technique complètement différente. La manœuvre de Heimlich N'est PAS utilisée sur les nourrissons. Utilisez la méthode Claques + Compressions.",
    },
    steps: [
      {
        id: 1,
        title: { en: 'Identify Infant Choking', ar: 'تعرف على اختناق الرضيع', es: 'Identificar Ahogamiento Infantil', fr: 'Identifier l\'Étouffement du Nourrisson' },
        description: {
          en: 'Signs of complete obstruction in infants: sudden inability to cry or make sounds, weak/silent cough, no breathing, bluish skin color (especially around lips and fingertips). Infant was eating or playing with small objects immediately before.',
          ar: 'علامات الانسداد الكامل عند الرضع: عجز مفاجئ عن البكاء أو إصدار أصوات، سعال ضعيف/صامت، لا تنفس، لون جلد مزرق (خاصة حول الشفاه وأطراف الأصابع). كان يأكل أو يلعب بأشياء صغيرة مباشرة قبل ذلك.',
          es: 'Signos de obstrucción completa en bebés: incapacidad repentina de llorar o hacer sonidos, tos débil/silenciosa, no respira, piel azulada. El bebé estaba comiendo o jugando con objetos pequeños.',
          fr: 'Signes d\'obstruction complète chez les nourrissons: incapacité soudaine à pleurer, toux faible/silencieuse, pas de respiration, peau bleue. Le nourrisson mangeait ou jouait avec de petits objets.',
        },
        critical: false,
        tip: {
          en: 'If infant can cry loudly, cough, or breathe — do NOT intervene. Watch carefully and encourage coughing.',
          ar: 'إذا كان الرضيع يستطيع البكاء بصوت عالٍ أو السعال أو التنفس — لا تتدخل. راقب بعناية وشجع على السعال.',
          es: 'Si el bebé puede llorar fuerte, toser o respirar — NO intervenga. Observe y fomente la tos.',
          fr: 'Si le nourrisson peut pleurer fort, tousser ou respirer — NE PAS intervenir. Observez et encouragez la toux.',
        },
      },
      {
        id: 2,
        title: { en: 'Hold Infant Face-Down', ar: 'امسك الرضيع وجهاً لأسفل', es: 'Sostener al Bebé Boca Abajo', fr: 'Tenir le Nourrisson Face vers le Bas' },
        description: {
          en: 'Support the infant\'s head and neck with one hand. Position FACE DOWN along your forearm, with head LOWER than chest (gravity helps). Support chest on your thigh if needed. Ensure the head is lower than the trunk to allow the object to fall out with gravity.',
          ar: 'أمسك رأس ورقبة الرضيع بيد واحدة. ضعه وجهاً لأسفل على ساعدك، مع رأسه أخفض من صدره (الجاذبية تساعد). أسند صدره على فخذك إذا لزم. تأكد أن الرأس أخفض من الجذع.',
          es: 'Sostenga la cabeza y el cuello del bebé con una mano. Coloque BOCA ABAJO a lo largo del antebrazo, con la cabeza MÁS BAJA que el pecho. Apoye el pecho en el muslo si es necesario.',
          fr: 'Soutenez la tête et le cou du nourrisson avec une main. Positionnez FACE VERS LE BAS le long de l\'avant-bras, tête PLUS BASSE que la poitrine. Appuyez la poitrine sur la cuisse si nécessaire.',
        },
        critical: true,
        tip: {
          en: 'Never hold a choking infant upright — this allows gravity to work against you.',
          ar: 'لا تمسك رضيعاً يختنق بشكل مستقيم — هذا يجعل الجاذبية تعمل ضدك.',
          es: 'Nunca sostenga a un bebé que se ahoga erguido — la gravedad trabajará en su contra.',
          fr: 'Ne tenez jamais un nourrisson en train de s\'étouffer en position droite — la gravité travaille alors contre vous.',
        },
      },
      {
        id: 3,
        title: { en: '5 Back Blows', ar: '5 ضربات على الظهر', es: '5 Golpes en la Espalda', fr: '5 Claques dans le Dos' },
        description: {
          en: 'Use the heel of your FREE hand. Deliver 5 firm back blows between the shoulder blades. Each blow should be a quick, forceful strike with the heel of the hand — not a pat. Check the mouth after EACH blow. If you can see the object, carefully remove it with a finger.',
          ar: 'استخدم كعب يدك الحرة. أعطِ 5 ضربات قوية على الظهر بين لوحي الكتف. يجب أن تكون كل ضربة ضربة سريعة وقوية بكعب اليد — وليست تربيتة. تحقق من الفم بعد كل ضربة.',
          es: 'Use el talón de su mano LIBRE. Dé 5 golpes firmes en la espalda entre los omóplatos. Cada golpe debe ser un golpe rápido y fuerte, no una palmada. Revise la boca después de CADA golpe.',
          fr: 'Utilisez le talon de votre main LIBRE. Donnez 5 claques fermes dans le dos entre les omoplates. Chaque claque doit être un coup rapide et fort. Vérifiez la bouche après CHAQUE claque.',
        },
        critical: true,
        tip: {
          en: 'Aim between the shoulder blades, not on the spine itself. Force must be sufficient to dislodge the object.',
          ar: 'استهدف المنطقة بين لوحي الكتف، وليس العمود الفقري نفسه. يجب أن تكون القوة كافية لتحريك الجسم.',
          es: 'Apunte entre los omóplatos, no en la columna vertebral. La fuerza debe ser suficiente para desalojar el objeto.',
          fr: 'Visez entre les omoplates, pas sur la colonne vertébrale elle-même. La force doit être suffisante pour déloger l\'objet.',
        },
      },
      {
        id: 4,
        title: { en: 'Flip to Face-Up Position', ar: 'اقلب لوضع مواجه للأعلى', es: 'Voltear a Posición Boca Arriba', fr: 'Retourner en Position Face vers le Haut' },
        description: {
          en: 'While supporting the head, CAREFULLY turn the infant onto their back. Rest your arm on your thigh for support. Keep the head LOWER than the chest. Infant should be face-up, head lower than body — ready for chest thrusts.',
          ar: 'مع دعم الرأس، اقلب الرضيع بعناية على ظهره. أسند ذراعك على فخذك للدعم. ابقِ الرأس أخفض من الصدر. يجب أن يكون الرضيع وجهاً للأعلى ورأسه أخفض من جسده — جاهزاً لضغطات الصدر.',
          es: 'Mientras soporta la cabeza, gire CUIDADOSAMENTE al bebé boca arriba. Descanse el brazo en el muslo. Mantenga la cabeza MÁS BAJA que el pecho. Listo para compresiones torácicas.',
          fr: 'Tout en soutenant la tête, retournez SOIGNEUSEMENT le nourrisson sur le dos. Reposez le bras sur la cuisse. Gardez la tête PLUS BASSE que la poitrine. Prêt pour les compressions thoraciques.',
        },
        critical: false,
        tip: {
          en: 'Support the head throughout the flip — never let the head drop.',
          ar: 'أمسك الرأس طوال عملية القلب — لا تدع الرأس يسقط.',
          es: 'Soporte la cabeza durante todo el giro — nunca deje caer la cabeza.',
          fr: 'Soutenez la tête tout au long du retournement — ne laissez jamais la tête tomber.',
        },
      },
      {
        id: 5,
        title: { en: '5 Chest Thrusts', ar: '5 ضغطات صدرية', es: '5 Compresiones Torácicas', fr: '5 Compressions Thoraciques' },
        description: {
          en: 'Place 2 FINGERS (index and middle) on the CENTER of the chest — just below the nipple line on the breastbone. Give 5 DOWNWARD chest thrusts, about 4 cm (1.5 inches) deep. Each thrust is a firm, quick downward push. Check mouth after EACH thrust for the object.',
          ar: 'ضع 2 إصبعين (السبابة والوسطى) على منتصف الصدر — مباشرة تحت خط الحلمات على عظمة القص. أعطِ 5 ضغطات صدرية للأسفل، بعمق حوالي 4 سم. كل ضغطة هي دفعة للأسفل قوية وسريعة.',
          es: 'Coloque 2 DEDOS (índice y medio) en el CENTRO del pecho — justo debajo de la línea de los pezones. Dé 5 compresiones HACIA ABAJO, aproximadamente 4 cm de profundidad. Cada compresión es un empuje firme y rápido.',
          fr: 'Placez 2 DOIGTS (index et majeur) au CENTRE de la poitrine — juste en dessous de la ligne des mamelons. Donnez 5 compressions VERS LE BAS, environ 4 cm de profondeur. Chaque compression est une poussée ferme et rapide.',
        },
        critical: true,
        tip: {
          en: 'NEVER use abdominal thrusts on infants — risk of severe internal organ damage.',
          ar: 'لا تستخدم أبداً الدفعات البطنية على الرضع — خطر الضرر الشديد للأعضاء الداخلية.',
          es: 'NUNCA use empujones abdominales en bebés — riesgo de daño grave a órganos internos.',
          fr: 'N\'utilisez JAMAIS les compressions abdominales sur les nourrissons — risque de lésions graves aux organes internes.',
        },
      },
      {
        id: 6,
        title: { en: 'Alternate and Continue', ar: 'ناوب واستمر', es: 'Alternar y Continuar', fr: 'Alterner et Continuer' },
        description: {
          en: 'Alternate between 5 BACK BLOWS and 5 CHEST THRUSTS. After EACH set, look in the mouth. If object is VISIBLE — remove carefully with a finger. NEVER do blind finger sweeps on infants. Continue until: object expelled, infant begins breathing, OR infant becomes unconscious.',
          ar: 'ناوب بين 5 ضربات ظهر و5 ضغطات صدرية. بعد كل مجموعة، انظر في الفم. إذا كان الجسم مرئياً — أزله بعناية بإصبع. لا تؤدِ أبداً مسح الإصبع الأعمى على الرضع. استمر حتى: خروج الجسم، أو بدء التنفس، أو فقدان الوعي.',
          es: 'Alterne entre 5 GOLPES en la espalda y 5 COMPRESIONES torácicas. Después de CADA serie, mire en la boca. Si el objeto es VISIBLE — retírelo con un dedo. NUNCA haga barridos ciegos en bebés.',
          fr: 'Alternez entre 5 CLAQUES dans le dos et 5 COMPRESSIONS thoraciques. Après CHAQUE série, regardez dans la bouche. Si l\'objet est VISIBLE — retirez-le soigneusement. Ne faites JAMAIS de balayages aveugles.',
        },
        critical: false,
        tip: {
          en: 'Stay calm — your calm will be felt by the infant and reduce their panic.',
          ar: 'ابقَ هادئاً — هدوءك سيُشعر به الرضيع ويقلل من ذعره.',
          es: 'Mantenga la calma — su calma será sentida por el bebé y reducirá su pánico.',
          fr: 'Restez calme — votre calme sera ressenti par le nourrisson et réduira sa panique.',
        },
      },
      {
        id: 7,
        title: { en: 'If Infant Loses Consciousness', ar: 'إذا فقد الرضيع وعيه', es: 'Si el Bebé Pierde el Conocimiento', fr: 'Si le Nourrisson Perd Connaissance' },
        description: {
          en: 'Place infant on a FIRM, FLAT surface. Call 112 IMMEDIATELY. Begin INFANT CPR: Tilt head back gently. Look for the object — remove only if visible. Give 30 CHEST COMPRESSIONS with 2 fingers. Give 2 GENTLE rescue breaths (just enough to see chest rise). Repeat 30:2 cycle. Check mouth for object before each breath.',
          ar: 'ضع الرضيع على سطح صلب ومستوٍ. اتصل بـ 112 فوراً. ابدأ إنعاش الرضيع: أمل الرأس للخلف برفق. ابحث عن الجسم — أزله فقط إذا كان مرئياً. أعطِ 30 ضغطة صدرية بإصبعين. أعطِ نفسين إنقاذيين خفيفين.',
          es: 'Coloque al bebé en superficie FIRME y PLANA. Llame al 112 INMEDIATAMENTE. Inicie RCP INFANTIL: Incline cabeza suavemente. Busque el objeto — retírelo solo si visible. Dé 30 compresiones con 2 dedos. Dé 2 respiraciones suaves.',
          fr: 'Placez le nourrisson sur une surface FERME et PLANE. Appelez le 112 IMMÉDIATEMENT. Commencez la RCP du NOURRISSON: Inclinez légèrement la tête. Cherchez l\'objet — retirez-le si visible. Donnez 30 compressions avec 2 doigts. Donnez 2 souffles doux.',
        },
        critical: true,
        tip: {
          en: 'Infant rescue breaths: only blow enough air to see the tiny chest rise — do NOT over-inflate.',
          ar: 'أنفاس إنقاذ الرضيع: انفخ هواءً كافياً فقط لرؤية الصدر الصغير يرتفع — لا تضخ هواءً زائداً.',
          es: 'Respiraciones de rescate para bebés: solo sople suficiente aire para ver el pequeño pecho elevarse — NO infle de más.',
          fr: "Souffles de sauvetage pour nourrissons: soufflez juste assez d'air pour voir la petite poitrine se soulever — NE PAS gonfler excessivement.",
        },
      },
    ],
  },

  drowning: {
    id: 'drowning',
    color: '#0369A1',
    title: { en: 'Drowning', ar: 'الغرق', es: 'Ahogamiento', fr: 'Noyade' },
    description: {
      en: 'Drowning can cause cardiac arrest within minutes. Speed of rescue, early CPR, and rapid warming are the key factors in survival.',
      ar: 'الغرق يمكن أن يسبب توقف القلب خلال دقائق. سرعة الإنقاذ والإنعاش المبكر والتدفئة السريعة هي العوامل الرئيسية للبقاء.',
      es: 'El ahogamiento puede causar paro cardíaco en minutos. La velocidad de rescate, la RCP temprana y el calentamiento rápido son factores clave.',
      fr: 'La noyade peut provoquer un arrêt cardiaque en quelques minutes. La rapidité du sauvetage, la RCP précoce et le réchauffement rapide sont les facteurs clés.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'Ensure Your Own Safety', ar: 'تأمين سلامتك', es: 'Asegurar tu Propia Seguridad', fr: 'Assurer ta Propre Sécurité' },
        description: {
          en: 'DO NOT jump into deep or swift water unless you are a trained lifeguard. Drowning victims can pull rescuers under in panic. Use: a rope, towel, branch, or life ring to reach them from shore. If wading is safe: only enter shallow, calm water. Call 112 IMMEDIATELY.',
          ar: 'لا تقفز في الماء العميق أو السريع إلا إذا كنت منقذاً مدرباً. ضحايا الغرق يمكن أن يجروا المنقذين تحت الماء في حالة الذعر. استخدم: حبلاً أو منشفة أو غصناً أو طوق نجاة للوصول إليهم من الشاطئ.',
          es: 'NO salte al agua profunda o rápida a menos que sea un salvavidas capacitado. Las víctimas de ahogamiento pueden arrastrar a los rescatistas hacia abajo. Use: cuerda, toalla, rama o aro salvavidas desde la orilla.',
          fr: 'NE sautez PAS dans une eau profonde ou rapide sauf si vous êtes un sauveteur formé. Les victimes de noyade peuvent entraîner les secouristes. Utilisez: corde, serviette, branche ou bouée depuis le rivage.',
        },
        critical: true,
        tip: {
          en: '"Reach, Throw, Don\'t Go" — try to reach or throw a flotation device before entering water.',
          ar: '"مد، ارمِ، لا تذهب" — حاول المد أو رمي جهاز عوم قبل دخول الماء.',
          es: '"Alcanzar, Lanzar, No Entrar" — trate de alcanzar o lanzar un dispositivo flotante antes de entrar al agua.',
          fr: '"Tendre, Lancer, Ne Pas Entrer" — essayez d\'atteindre ou lancer un dispositif flottant avant d\'entrer dans l\'eau.',
        },
      },
      {
        id: 2,
        title: { en: 'Remove From Water', ar: 'أخرج من الماء', es: 'Sacar del Agua', fr: 'Sortir de l\'Eau' },
        description: {
          en: 'Remove the victim from water as quickly but safely as possible. If spinal injury is suspected (diving accident, fall from height): support head and neck; keep spine aligned during removal. For most drowning victims: speed of removal is more important than spinal precautions.',
          ar: 'أخرج الضحية من الماء بأسرع ما يمكن وبأمان. إذا كنت تشتبه بإصابة في العمود الفقري (حادث غوص، سقوط): أمسك الرأس والرقبة; ابقِ العمود مستقيماً خلال الإخراج. لمعظم ضحايا الغرق: سرعة الإخراج أهم من احتياطات العمود الفقري.',
          es: 'Saque a la víctima del agua lo más rápido y seguro posible. Si se sospecha lesión de columna (accidente de buceo): apoye la cabeza y cuello. Para la mayoría de los ahogados: la velocidad de extracción es más importante que las precauciones.',
          fr: 'Retirez la victime de l\'eau aussi rapidement et sûrement que possible. En cas de blessure spinale suspectée (plongée): soutenez tête et cou. Pour la plupart des noyés: la rapidité de retrait est plus importante que les précautions spinales.',
        },
        critical: true,
        tip: {
          en: 'Water rescue: if you must enter water, bring a flotation device. Never go empty-handed.',
          ar: 'الإنقاذ في الماء: إذا اضطررت لدخول الماء، خذ جهاز عوم. لا تذهب أبداً بيدين فارغتين.',
          es: 'Rescate acuático: si debe entrar al agua, lleve un dispositivo flotante. Nunca vaya con las manos vacías.',
          fr: 'Sauvetage aquatique: si vous devez entrer dans l\'eau, apportez un dispositif de flottaison. N\'y allez jamais les mains vides.',
        },
      },
      {
        id: 3,
        title: { en: 'Call 112 Immediately', ar: 'اتصل بـ 112 فوراً', es: 'Llamar al 112 Inmediatamente', fr: 'Appeler le 112 Immédiatement' },
        description: {
          en: 'Call 112 (emergency services) immediately, even if the victim appears conscious. Drowning victims can deteriorate rapidly due to delayed lung effects ("secondary drowning"). Give your exact location, number of victims, and current condition.',
          ar: 'اتصل بـ 112 فوراً حتى لو كانت الضحية تبدو واعية. ضحايا الغرق قد يتدهورون بسرعة بسبب التأثيرات الرئوية المتأخرة ("الغرق الثانوي"). أعطِ موقعك بالضبط.',
          es: 'Llame al 112 inmediatamente, incluso si la víctima parece consciente. Las víctimas de ahogamiento pueden deteriorarse rápidamente por efectos pulmonares tardíos. Dé su ubicación exacta.',
          fr: 'Appelez le 112 immédiatement, même si la victime semble consciente. Les noyés peuvent se détériorer rapidement à cause d\'effets pulmonaires tardifs ("noyade secondaire"). Donnez votre emplacement exact.',
        },
        critical: true,
        tip: {
          en: 'Even if the victim seems fine — insist on hospital evaluation. Secondary drowning can occur hours later.',
          ar: 'حتى لو بدت الضحية بخير — أصر على التقييم في المستشفى. الغرق الثانوي يمكن أن يحدث بعد ساعات.',
          es: 'Aunque la víctima parezca bien — insista en evaluación hospitalaria. El ahogamiento secundario puede ocurrir horas después.',
          fr: 'Même si la victime semble bien — insistez pour une évaluation hospitalière. La noyade secondaire peut survenir des heures plus tard.',
        },
      },
      {
        id: 4,
        title: { en: 'Check Breathing and Pulse', ar: 'تحقق من التنفس والنبض', es: 'Verificar Respiración y Pulso', fr: 'Vérifier la Respiration et le Pouls' },
        description: {
          en: 'Place victim on a FIRM, FLAT surface on their back. Tilt head back, lift chin (unless spine injury suspected). LOOK (chest rise), LISTEN (breath sounds), FEEL (air on cheek) for 10 seconds. Check carotid pulse (neck) simultaneously. If NOT breathing normally OR no pulse → START CPR IMMEDIATELY.',
          ar: 'ضع الضحية على سطح صلب ومستوٍ على ظهرها. أمل الرأس للخلف، ارفع الذقن. انظر (ارتفاع الصدر)، استمع (أصوات التنفس)، أحسّ (هواء على الخد) لمدة 10 ثوانٍ. تحقق من النبض في الرقبة. إذا لم يكن يتنفس أو لا نبض → ابدأ الإنعاش فوراً.',
          es: 'Coloque a la víctima en superficie FIRME y PLANA. Incline la cabeza, levante el mentón. MIRE (elevación del pecho), ESCUCHE (sonidos de respiración), SIENTA (aire en mejilla) por 10 segundos. Si NO respira → INICIE RCP.',
          fr: 'Placez la victime sur une surface FERME et PLANE. Inclinez la tête, soulevez le menton. REGARDEZ (élévation de la poitrine), ÉCOUTEZ, SENTEZ pendant 10 secondes. Si NE respire PAS → COMMENCEZ LA RCP.',
        },
        critical: true,
        tip: {
          en: 'Do NOT waste time trying to drain water from the lungs — it is not effective and delays CPR.',
          ar: 'لا تضيع وقتاً في محاولة تصريف الماء من الرئتين — ليس فعالاً ويؤخر الإنعاش.',
          es: 'NO pierda tiempo tratando de drenar agua de los pulmones — no es efectivo y retrasa la RCP.',
          fr: 'NE perdez PAS de temps à essayer d\'évacuer l\'eau des poumons — ce n\'est pas efficace et retarde la RCP.',
        },
      },
      {
        id: 5,
        title: { en: 'Begin Rescue Breathing FIRST', ar: 'ابدأ بأنفاس الإنقاذ أولاً', es: 'Comenzar con Respiraciones de Rescate', fr: 'Commencer par les Souffles de Sauvetage' },
        description: {
          en: 'For drowning victims specifically: BEGIN WITH 5 RESCUE BREATHS before starting compressions (unlike standard CPR which starts with compressions). Tilt head, pinch nose, give 5 breaths (1 second each). If chest rises: good seal. Then start 30 compressions + 2 breaths cycle.',
          ar: 'لضحايا الغرق تحديداً: ابدأ بـ 5 أنفاس إنقاذ قبل ضغطات الصدر (على عكس الإنعاش القياسي). أمل الرأس، أغلق الأنف، أعطِ 5 أنفاس (ثانية لكل). إذا ارتفع الصدر: ختم جيد. ثم ابدأ دورة 30 ضغطة + نفسين.',
          es: 'Para víctimas de ahogamiento: COMIENCE CON 5 RESPIRACIONES DE RESCATE antes de las compresiones. Incline cabeza, pellizque nariz, dé 5 respiraciones. Si el pecho se eleva: buena sellado. Luego inicie ciclo 30 compresiones + 2 respiraciones.',
          fr: 'Pour les victimes de noyade: COMMENCEZ PAR 5 SOUFFLES DE SAUVETAGE avant les compressions. Inclinez la tête, pincez le nez, donnez 5 souffles. Si la poitrine se soulève: bon scellement. Puis démarrez le cycle 30 compressions + 2 souffles.',
        },
        critical: true,
        tip: {
          en: 'Drowning is primarily a respiratory emergency — getting oxygen in is the first priority.',
          ar: 'الغرق هو أساساً طارئ تنفسي — إدخال الأكسجين هو الأولوية الأولى.',
          es: 'El ahogamiento es principalmente una emergencia respiratoria — obtener oxígeno es la primera prioridad.',
          fr: 'La noyade est principalement une urgence respiratoire — l\'apport d\'oxygène est la première priorité.',
        },
      },
      {
        id: 6,
        title: { en: 'Continue CPR and Warm Victim', ar: 'استمر في الإنعاش ودفئ الضحية', es: 'Continuar RCP y Calentar a la Víctima', fr: 'Continuer la RCP et Réchauffer la Victime' },
        description: {
          en: 'Continue CPR: 30 compressions + 2 rescue breaths. Switch rescuers every 2 minutes to maintain quality. Remove wet clothing from victim. Cover with dry blankets, coats, or any dry material. Hypothermia is extremely common in drowning — warming can restart the heart even after prolonged submersion.',
          ar: 'استمر في الإنعاش: 30 ضغطة + نفسين. بدّل المنقذين كل دقيقتين. انزع الملابس المبللة عن الضحية. غطِّ ببطانيات جافة أو معاطف. انخفاض الحرارة شائع جداً في الغرق — التدفئة قد تُعيد تشغيل القلب حتى بعد فترة غوص طويلة.',
          es: 'Continue RCP: 30 compresiones + 2 respiraciones. Cambie rescatadores cada 2 minutos. Quite ropa mojada. Cubra con mantas secas. La hipotermia es muy común — calentar puede reiniciar el corazón incluso después de una inmersión prolongada.',
          fr: 'Continuez la RCP: 30 compressions + 2 souffles. Changez de secouristes toutes les 2 minutes. Retirez les vêtements mouillés. Couvrez de couvertures sèches. L\'hypothermie est très fréquente — le réchauffement peut redémarrer le cœur même après une immersion prolongée.',
        },
        critical: true,
        tip: {
          en: 'Never give up CPR for a cold, drowned victim — "Not dead until warm and dead." Continue until help arrives.',
          ar: 'لا تستسلم أبداً من الإنعاش على ضحية غارقة وباردة — "ليس ميتاً حتى يكون دافئاً وميتاً". استمر حتى وصول المساعدة.',
          es: 'Nunca abandone la RCP en una víctima ahogada y fría — "No está muerto hasta que esté caliente y muerto". Continúe hasta que llegue ayuda.',
          fr: 'N\'abandonnez jamais la RCP pour une victime noyée et froide — "Pas mort tant que froid et mort". Continuez jusqu\'à l\'arrivée des secours.',
        },
      },
      {
        id: 7,
        title: { en: 'Recovery Position (if breathing)', ar: 'وضع الإفاقة (إذا كان يتنفس)', es: 'Posición de Recuperación (si respira)', fr: 'Position de Récupération (si respire)' },
        description: {
          en: 'If victim is breathing on their own: Place in RECOVERY POSITION (on their side). This prevents aspiration if vomiting occurs (very common after drowning). Keep them warm. Monitor breathing every 2 minutes. Do NOT let them back into water. Transport to hospital immediately.',
          ar: 'إذا كانت الضحية تتنفس بمفردها: ضعها في وضع الإفاقة (على الجانب). هذا يمنع الاستنشاق في حالة القيء (شائع جداً بعد الغرق). ابقِها دافئة. راقب التنفس كل دقيقتين. لا تدعها تعود للماء. انقلها للمستشفى فوراً.',
          es: 'Si la víctima respira sola: Coloque en POSICIÓN DE RECUPERACIÓN (de lado). Esto previene la aspiración si vomita (muy común). Manténgala caliente. Monitoree la respiración cada 2 minutos. Transporte al hospital inmediatamente.',
          fr: 'Si la victime respire seule: Placez en POSITION DE RÉCUPÉRATION (sur le côté). Cela prévient l\'aspiration en cas de vomissements (très fréquents après noyade). Gardez au chaud. Surveillez la respiration toutes les 2 minutes.',
        },
        critical: false,
        tip: {
          en: 'Hospital evaluation is MANDATORY even for "successful" rescues — secondary drowning is real and deadly.',
          ar: 'التقييم في المستشفى إلزامي حتى بعد عمليات الإنقاذ "الناجحة" — الغرق الثانوي حقيقي وقاتل.',
          es: 'La evaluación hospitalaria es OBLIGATORIA incluso para rescates "exitosos" — el ahogamiento secundario es real y mortal.',
          fr: 'L\'évaluation hospitalière est OBLIGATOIRE même pour les sauvetages "réussis" — la noyade secondaire est réelle et mortelle.',
        },
      },
    ],
  },

  // ==========================================
  // ENVIRONMENTAL SUB-CATEGORIES
  // ==========================================

  burns: {
    id: 'burns',
    color: '#DC2626',
    title: { en: 'Burns', ar: 'الحروق', es: 'Quemaduras', fr: 'Brûlures' },
    description: {
      en: 'Burns are classified by depth and size. Immediate cooling is the single most important first aid action. NEVER apply butter, oil, or ice.',
      ar: 'تُصنف الحروق حسب العمق والحجم. التبريد الفوري هو الإجراء الأهم في الإسعافات الأولية. لا تضع أبداً زبداً أو زيتاً أو ثلجاً.',
      es: 'Las quemaduras se clasifican por profundidad y tamaño. El enfriamiento inmediato es la acción de primeros auxilios más importante. NUNCA aplique mantequilla, aceite o hielo.',
      fr: 'Les brûlures sont classées par profondeur et taille. Le refroidissement immédiat est l\'action de premiers secours la plus importante. N\'appliquez JAMAIS du beurre, huile ou glace.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'Identify Burn Severity', ar: 'حدد شدة الحرق', es: 'Identificar la Severidad', fr: 'Identifier la Sévérité' },
        description: {
          en: '1st DEGREE (Superficial): Red, painful, dry skin — like sunburn. 2nd DEGREE (Partial thickness): Red, blisters, very painful, wet appearance. 3rd DEGREE (Full thickness): White/black/leathery, no pain (nerves destroyed), charred. CALL 112 FOR: any 3rd degree, burns >10% body surface, face/hands/genitals, all chemical/electrical burns.',
          ar: 'الدرجة 1 (سطحي): جلد أحمر مؤلم جاف — كحروق الشمس. الدرجة 2 (سماكة جزئية): أحمر، فقاعات، مؤلم جداً، مظهر رطب. الدرجة 3 (سماكة كاملة): أبيض/أسود/جلدي، لا ألم (الأعصاب مدمرة). اتصل بـ 112 لـ: أي حرق من الدرجة الثالثة، حروق >10% من سطح الجسم، الوجه/اليدين/الأعضاء التناسلية.',
          es: '1° GRADO: Piel roja, dolorosa, seca — como quemadura solar. 2° GRADO: Rojo, ampollas, muy doloroso, apariencia húmeda. 3° GRADO: Blanco/negro/apergaminado, sin dolor. LLAME al 112 para: cualquier 3° grado, quemaduras >10%, cara/manos.',
          fr: '1° DEGRÉ: Peau rouge, douloureuse, sèche — comme un coup de soleil. 2° DEGRÉ: Rouge, cloques, très douloureux. 3° DEGRÉ: Blanc/noir/cuir, sans douleur. APPELEZ le 112 pour: tout 3° degré, brûlures >10%, visage/mains.',
        },
        critical: false,
        tip: {
          en: 'Rule of 9s: Head=9%, each arm=9%, chest=18%, back=18%, each leg=18%, genitals=1%.',
          ar: 'قاعدة التسعة: الرأس=9%، كل ذراع=9%، الصدر=18%، الظهر=18%، كل ساق=18%، الأعضاء التناسلية=1%.',
          es: 'Regla del 9: Cabeza=9%, cada brazo=9%, pecho=18%, espalda=18%, cada pierna=18%.',
          fr: 'Règle des 9: Tête=9%, chaque bras=9%, poitrine=18%, dos=18%, chaque jambe=18%.',
        },
      },
      {
        id: 2,
        title: { en: 'Stop the Burning Process', ar: 'أوقف عملية الاحتراق', es: 'Detener el Proceso de Quemadura', fr: 'Arrêter le Processus de Brûlure' },
        description: {
          en: 'Remove victim from heat source. For clothing on fire: STOP, DROP, ROLL. Remove all burning/smoldering clothing UNLESS stuck to skin (leave embedded clothing). Remove ALL jewelry, watches, belts near the burn area (swelling will occur). For chemical burns: brush off dry chemicals first, then flush with water.',
          ar: 'أبعد الضحية عن مصدر الحرارة. للملابس المشتعلة: توقف، اسقط، دحرج. انزع جميع الملابس المحترقة/المتدخنة إلا إذا التصقت بالجلد. انزع جميع المجوهرات والساعات والأحزمة بالقرب من منطقة الحرق.',
          es: 'Retire a la víctima de la fuente de calor. Para ropa en llamas: DETENER, TIRAR, RODAR. Retire toda ropa ardiente excepto si está pegada a la piel. Quite TODA la joyería cerca de la quemadura.',
          fr: 'Éloignez la victime de la source de chaleur. Pour les vêtements en feu: STOP, TOMBEZ, ROULEZ. Retirez tous les vêtements brûlants sauf s\'ils sont collés à la peau. Retirez TOUS les bijoux près de la brûlure.',
        },
        critical: true,
        tip: {
          en: 'For acid burns: first brush or shake off dry chemical, THEN flush — adding water to some dry chemicals can worsen the burn.',
          ar: 'لحروق الحمض: أولاً افرك أو أزل الكيماء الجاف، ثم اغسل — إضافة الماء لبعض الكيماويات الجافة قد تزيد الحرق سوءاً.',
          es: 'Para quemaduras de ácido: primero cepille el químico seco, LUEGO enjuague — añadir agua a algunos químicos secos puede empeorar la quemadura.',
          fr: 'Pour les brûlures acides: d\'abord brossez le produit chimique sec, PUIS rincez — ajouter de l\'eau à certains produits secs peut aggraver la brûlure.',
        },
      },
      {
        id: 3,
        title: { en: 'Cool the Burn — 20 Minutes', ar: 'بردّ الحرق — 20 دقيقة', es: 'Enfriar la Quemadura — 20 Minutos', fr: 'Refroidir la Brûlure — 20 Minutes' },
        description: {
          en: 'Run COOL (NOT cold, NOT ice) water over the burn for 20 FULL MINUTES. 15°C / 59°F is the ideal water temperature. If no running water: submerge in cool water. This is the SINGLE MOST EFFECTIVE treatment. Cooling stops the burning process, reduces pain, reduces depth of injury, and reduces swelling.',
          ar: 'أجرِ ماءً بارداً (وليس بارداً جداً، وليس ثلجاً) على الحرق لمدة 20 دقيقة كاملة. 15 درجة مئوية هي درجة الحرارة المثالية. إذا لم يكن هناك ماء جارٍ: اغمر في الماء البارد. هذا هو العلاج الأكثر فعالية.',
          es: 'Pase agua FRÍA (NO helada, NO hielo) sobre la quemadura durante 20 MINUTOS COMPLETOS. 15°C es la temperatura ideal. Si no hay agua corriente: sumerja en agua fría.',
          fr: 'Passez de l\'eau FRAÎCHE (PAS froide, PAS de glace) sur la brûlure pendant 20 MINUTES COMPLÈTES. 15°C est la température idéale. Pas d\'eau courante: immergez dans l\'eau fraîche.',
        },
        critical: true,
        tip: {
          en: 'Cooling is effective up to 3 HOURS after the burn. It is never too late to cool within this window.',
          ar: 'التبريد فعال لمدة تصل إلى 3 ساعات بعد الحرق. لا يوجد وقت متأخر للتبريد في هذه النافذة الزمنية.',
          es: 'El enfriamiento es efectivo hasta 3 HORAS después de la quemadura. Nunca es demasiado tarde para enfriar dentro de esta ventana.',
          fr: 'Le refroidissement est efficace jusqu\'à 3 HEURES après la brûlure. Il n\'est jamais trop tard pour refroidir dans cette fenêtre.',
        },
      },
      {
        id: 4,
        title: { en: 'Cover the Burn', ar: 'غطِّ الحرق', es: 'Cubrir la Quemadura', fr: 'Couvrir la Brûlure' },
        description: {
          en: 'After cooling: Cover loosely with a NON-FLUFFY, non-stick material. Ideal: sterile non-adherent dressing, cling film (plastic wrap) is excellent — do NOT wrap tightly. Acceptable: clean plastic bag for hand burns. NEVER use: cotton wool, fluffy materials, plasters/Band-Aids on large burns.',
          ar: 'بعد التبريد: غطِّ برفق بمادة غير كثيفة وغير لاصقة. مثالي: ضماد معقم غير لاصق، الغلاف الشفاف (البلاستيك) ممتاز — لا تلف بإحكام. مقبول: كيس بلاستيكي نظيف لحروق اليد. لا تستخدم أبداً: قطناً أو مواد كثيفة.',
          es: 'Después de enfriar: Cubra suavemente con material NO FIBROSO y no adherente. Ideal: apósito no adherente, filme transparente (plástico) es excelente — NO envuelva apretado. NUNCA: algodón, materiales fibrosos, curitas en quemaduras grandes.',
          fr: 'Après refroidissement: Couvrez légèrement avec un matériau NON PELUCHEUX et non adhérent. Idéal: pansement non adhérent stérile, film plastique transparent — NE PAS enrouler serré. JAMAIS: coton, matériaux pelucheux.',
        },
        critical: false,
        tip: {
          en: 'Plastic wrap applied lengthways (not around) maintains moisture, prevents contamination, and allows assessment.',
          ar: 'الغلاف البلاستيكي المطبق طولياً (وليس لفاً) يحافظ على الرطوبة ويمنع التلوث ويسمح بالتقييم.',
          es: 'El filme plástico aplicado longitudinalmente (no alrededor) mantiene la humedad y permite la evaluación.',
          fr: 'Le film plastique appliqué dans le sens de la longueur (pas enroulé) maintient l\'humidité et permet l\'évaluation.',
        },
      },
      {
        id: 5,
        title: { en: 'What NEVER to Do', ar: 'ما يجب عدم فعله أبداً', es: 'Qué NUNCA Hacer', fr: 'Ce qu\'il NE FAUT JAMAIS Faire' },
        description: {
          en: 'NEVER: Apply ice or ice water (causes further tissue damage through frostbite). Apply butter, oil, or cream (traps heat, increases infection risk). Pop blisters (protective barrier — breaking increases infection). Use fluffy or adherent dressings (sticks to wound). Apply toothpaste or traditional remedies. Remove clothing stuck to burn.',
          ar: 'أبداً: تضع ثلجاً أو ماءً بارداً جداً (يسبب ضرراً إضافياً للأنسجة). تضع زبداً أو زيتاً أو كريماً (يحبس الحرارة ويزيد خطر العدوى). تفقأ الفقاعات (حاجز وقائي). تستخدم ضمادات كثيفة. تضع معجون أسنان أو علاجات تقليدية.',
          es: 'NUNCA: Aplique hielo o agua helada. Aplique mantequilla, aceite o crema. Reviente ampollas. Use vendajes fibrosos. Aplique pasta dental o remedios tradicionales. Retire ropa adherida a la quemadura.',
          fr: 'JAMAIS: Appliquer de la glace ou eau glacée. Appliquer beurre, huile ou crème. Percer les cloques. Utiliser des pansements pelucheux. Appliquer du dentifrice ou remèdes traditionnels. Retirer les vêtements collés.',
        },
        critical: true,
        tip: {
          en: 'Burns heal best with the right first aid — wrong actions cause permanent scarring and deeper injury.',
          ar: 'الحروق تُشفى بشكل أفضل مع الإسعافات الأولية الصحيحة — الأعمال الخاطئة تسبب ندوباً دائمة وإصابة أعمق.',
          es: 'Las quemaduras sanan mejor con los primeros auxilios correctos — las acciones incorrectas causan cicatrices permanentes.',
          fr: 'Les brûlures guérissent mieux avec les bons premiers secours — les mauvaises actions causent des cicatrices permanentes.',
        },
      },
      {
        id: 6,
        title: { en: 'Prevent Shock & Seek Help', ar: 'امنع الصدمة واطلب المساعدة', es: 'Prevenir el Shock y Buscar Ayuda', fr: 'Prévenir le Choc et Chercher de l\'Aide' },
        description: {
          en: 'Large burns cause SHOCK. Lay victim flat. Keep them WARM (but not over the burn area). Provide reassurance. Do NOT give food or water. Call 112 for: burns larger than palm size, all 3rd degree, face/hands/genitals/feet burns, elderly patients, children under 5, inhalation injury (coughing, hoarse voice, singed nose hairs).',
          ar: 'الحروق الكبيرة تسبب صدمة. ضع الضحية مستلقية. ابقِها دافئة (ليس على منطقة الحرق). قدم طمأنينة. لا تعطِ طعاماً أو ماءً. اتصل بـ 112 لـ: حروق أكبر من كف اليد، جميع حروق الدرجة الثالثة، حروق الوجه/اليدين/الأعضاء التناسلية/القدمين.',
          es: 'Las quemaduras grandes causan SHOCK. Acueste a la víctima. Manténgala CALIENTE. Proporcione tranquilidad. NO dé alimentos ni agua. Llame al 112 para: quemaduras más grandes que la palma, todo 3° grado, cara/manos.',
          fr: 'Les grandes brûlures provoquent un CHOC. Allongez la victime. Gardez-la CHAUDE. Rassurez-la. NE donnez PAS de nourriture ni d\'eau. Appelez le 112 pour: brûlures plus grandes que la paume, tout 3° degré, visage/mains.',
        },
        critical: true,
        tip: {
          en: 'Inhalation injury: hoarse voice, coughing, singed eyebrows/nose hairs = IMMEDIATE 112 call.',
          ar: 'إصابة الاستنشاق: صوت أجش، سعال، حواجب/شعر الأنف محترق = اتصل بـ 112 فوراً.',
          es: 'Lesión por inhalación: voz ronca, tos, cejas/vello nasal chamuscados = LLAME al 112 INMEDIATAMENTE.',
          fr: 'Lésion par inhalation: voix rauque, toux, sourcils/poils de nez brûlés = Appelez le 112 IMMÉDIATEMENT.',
        },
      },
    ],
  },

  heatstroke: {
    id: 'heatstroke',
    color: '#EA580C',
    title: { en: 'Heatstroke', ar: 'ضربة الشمس', es: 'Golpe de Calor', fr: 'Coup de Chaleur' },
    description: {
      en: 'Heatstroke (body temp > 40°C/104°F) is a life-threatening emergency. Unlike heat exhaustion, the body\'s cooling system has FAILED. Rapid cooling is critical.',
      ar: 'ضربة الشمس (درجة حرارة الجسم > 40 درجة) هي طارئ مهدد للحياة. على عكس الإرهاق الحراري، فشل نظام تبريد الجسم. التبريد السريع أمر بالغ الأهمية.',
      es: 'El golpe de calor (temperatura corporal > 40°C) es una emergencia potencialmente mortal. A diferencia del agotamiento por calor, el sistema de enfriamiento del cuerpo ha FALLADO. El enfriamiento rápido es crítico.',
      fr: 'Le coup de chaleur (température > 40°C) est une urgence potentiellement mortelle. Contrairement à l\'épuisement par la chaleur, le système de refroidissement du corps a ÉCHOUÉ. Le refroidissement rapide est critique.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'Recognize Heatstroke vs Heat Exhaustion', ar: 'تمييز ضربة الشمس من الإرهاق الحراري', es: 'Reconocer Golpe vs Agotamiento', fr: 'Reconnaître Coup vs Épuisement' },
        description: {
          en: 'HEAT EXHAUSTION (less severe): Heavy sweating, pale/moist skin, weakness, nausea, headache. Body temp <40°C. Conscious and oriented. HEATSTROKE (emergency): High body temp >40°C. Skin HOT and DRY (classic) or hot and wet (exertional). Confused, agitated, or unconscious. Possible seizures. CALL 112 FOR HEATSTROKE.',
          ar: 'إرهاق حراري (أقل خطورة): تعرق غزير، جلد شاحب/رطب، ضعف، غثيان، صداع. حرارة <40 درجة. واعٍ ومتوجه. ضربة شمس (طارئ): حرارة >40 درجة. جلد ساخن وجاف أو رطب. تشوش أو فقدان وعي. تشنجات محتملة. اتصل بـ 112 لضربة الشمس.',
          es: 'AGOTAMIENTO CALÓRICO: Sudoración intensa, piel pálida, debilidad, náuseas. Temp <40°C. GOLPE DE CALOR: Temp >40°C. Piel CALIENTE y SECA. Confusión o inconsciente. Posibles convulsiones. LLAME al 112.',
          fr: 'ÉPUISEMENT: Transpiration abondante, peau pâle, faiblesse. Temp <40°C. COUP DE CHALEUR: Temp >40°C. Peau CHAUDE et SÈCHE. Confusion ou inconscient. Convulsions possibles. APPELEZ le 112.',
        },
        critical: false,
        tip: {
          en: 'Key difference: No sweating (or altered mental status) + temp >40°C = heatstroke emergency.',
          ar: 'الفرق الرئيسي: لا تعرق (أو حالة ذهنية متغيرة) + حرارة >40 درجة = طارئ ضربة شمس.',
          es: 'Diferencia clave: No sudoración + temp >40°C = emergencia de golpe de calor.',
          fr: 'Différence clé: Absence de transpiration + temp >40°C = urgence coup de chaleur.',
        },
      },
      {
        id: 2,
        title: { en: 'Call 112 and Move to Cool Area', ar: 'اتصل بـ 112 وانتقل لمكان بارد', es: 'Llamar al 112 y Mover a Lugar Fresco', fr: 'Appeler le 112 et Déplacer au Frais' },
        description: {
          en: 'Call 112 IMMEDIATELY — heatstroke is a medical emergency. Move victim to shaded/air-conditioned area. Lay them on their back. If conscious: elevate legs slightly. If unconscious: recovery position on side. Loosen or remove excess clothing immediately.',
          ar: 'اتصل بـ 112 فوراً — ضربة الشمس طارئ طبي. انقل الضحية إلى منطقة مظللة/مكيفة. ضعها على ظهرها. إذا كانت واعية: ارفع الساقين قليلاً. إذا كانت فاقدة الوعي: وضع الإفاقة على الجانب. فكّ أو انزع الملابس الزائدة فوراً.',
          es: 'Llame al 112 INMEDIATAMENTE. Mueva a área sombreada/climatizada. Acueste boca arriba. Si consciente: eleve ligeramente las piernas. Si inconsciente: posición lateral. Afloje o quite ropa excesiva inmediatamente.',
          fr: 'Appelez le 112 IMMÉDIATEMENT. Déplacez dans un endroit ombragé/climatisé. Allongez sur le dos. Si conscient: élevez légèrement les jambes. Si inconscient: position latérale. Desserrez ou retirez les vêtements excédentaires.',
        },
        critical: true,
        tip: {
          en: 'Every 1°C reduction in core temperature significantly improves survival. Act fast.',
          ar: 'كل خفض بمقدار 1 درجة في درجة حرارة القلب يُحسّن البقاء على قيد الحياة بشكل ملحوظ. تصرف بسرعة.',
          es: 'Cada reducción de 1°C en la temperatura central mejora significativamente la supervivencia. Actúe rápido.',
          fr: 'Chaque réduction de 1°C de la température centrale améliore significativement la survie. Agissez vite.',
        },
      },
      {
        id: 3,
        title: { en: 'Begin Aggressive Cooling', ar: 'ابدأ التبريد المكثف', es: 'Iniciar Enfriamiento Agresivo', fr: 'Commencer le Refroidissement Intensif' },
        description: {
          en: 'COLD WATER IMMERSION (most effective if available): Immerse in tub of cold water. SPRAY AND FAN method: Remove clothing. Spray/sponge with cool water. Fan vigorously to increase evaporation. Apply ICE PACKS to: neck, armpits, and groin (major blood vessel areas). Wet sheets work well too.',
          ar: 'غمر بالماء البارد (الأكثر فعالية إذا كان متاحاً): اغمر في حوض ماء بارد. طريقة الرش والمروحة: انزع الملابس. رش/امسح بالماء البارد. روّح بقوة لزيادة التبخر. ضع كمادات ثلجية على: الرقبة والإبطين والمغبن.',
          es: 'INMERSIÓN EN AGUA FRÍA (más efectivo): Sumerja en bañera de agua fría. MÉTODO ROCIAR Y VENTILAR: Quite ropa. Rocíe con agua fría. Ventile vigorosamente. Aplique BOLSAS DE HIELO en: cuello, axilas, ingle.',
          fr: 'IMMERSION EN EAU FROIDE (plus efficace): Immergez dans une baignoire d\'eau froide. MÉTHODE VAPORISER ET VENTILER: Retirez les vêtements. Vaporisez avec eau froide. Ventilez vigoureusement. Appliquez des POCHES DE GLACE: cou, aisselles, aine.',
        },
        critical: true,
        tip: {
          en: 'Target: reduce temperature to 38.5°C as quickly as possible. Stop cooling at that point to avoid overcorrection.',
          ar: 'الهدف: تخفيض الحرارة إلى 38.5 درجة في أقرب وقت ممكن. أوقف التبريد عند ذلك لتجنب الإفراط في التصحيح.',
          es: 'Objetivo: reducir la temperatura a 38.5°C lo más rápido posible. Detenga el enfriamiento en ese punto.',
          fr: 'Objectif: réduire la température à 38.5°C aussi vite que possible. Arrêtez le refroidissement à ce stade.',
        },
      },
      {
        id: 4,
        title: { en: 'Hydration (if conscious)', ar: 'الترطيب (إذا كان واعياً)', es: 'Hidratación (si está consciente)', fr: 'Hydratation (si conscient)' },
        description: {
          en: 'If victim is fully conscious and can swallow: Give COOL water or sports drinks in small sips. Give 200ml every 15 minutes. Do NOT give water to unconscious victims — risk of aspiration. Do NOT give caffeine or alcohol. Do NOT give salt tablets unless instructed by medical personnel.',
          ar: 'إذا كانت الضحية واعية تماماً وتستطيع البلع: أعطِ ماءً بارداً أو مشروبات رياضية في رشفات صغيرة. 200 مل كل 15 دقيقة. لا تعطِ ماءً للضحية الفاقدة للوعي. لا تعطِ كافيين أو كحول. لا تعطِ أقراص الملح إلا بتعليمات طبية.',
          es: 'Si está completamente consciente: Dé agua FRÍA o bebidas deportivas en pequeños sorbos. 200ml cada 15 minutos. NO dé agua a víctimas inconscientes. NO dé cafeína ni alcohol.',
          fr: 'Si pleinement conscient: Donnez de l\'eau FRAÎCHE ou des boissons sportives en petites gorgées. 200ml toutes les 15 minutes. NE donnez PAS d\'eau aux victimes inconscientes. NE donnez PAS de caféine ni d\'alcool.',
        },
        critical: false,
        tip: {
          en: 'Electrolyte drinks (sports drinks) are better than plain water for severe heat-related illness.',
          ar: 'مشروبات الإلكتروليت (المشروبات الرياضية) أفضل من الماء العادي للأمراض الحرارية الشديدة.',
          es: 'Las bebidas electrolíticas son mejores que el agua pura para enfermedades por calor severas.',
          fr: 'Les boissons électrolytiques sont meilleures que l\'eau pure pour les maladies graves liées à la chaleur.',
        },
      },
      {
        id: 5,
        title: { en: 'Monitor and Manage Complications', ar: 'راقب وعالج المضاعفات', es: 'Monitorear y Manejar Complicaciones', fr: 'Surveiller et Gérer les Complications' },
        description: {
          en: 'Continuously monitor: consciousness level, breathing, pulse, temperature. SEIZURES: Stay with them. Move dangerous objects away. Time the seizure. Do NOT restrain. Do NOT put anything in mouth. VOMITING: Turn to recovery position immediately. Stop cooling if temperature drops below 38°C.',
          ar: 'راقب باستمرار: مستوى الوعي، التنفس، النبض، الحرارة. التشنجات: ابقَ معهم. أبعد الأشياء الخطرة. حدد وقت التشنج. لا تقيد. لا تضع شيئاً في الفم. القيء: اقلب لوضع الإفاقة فوراً. أوقف التبريد إذا انخفضت الحرارة عن 38 درجة.',
          es: 'Monitoree continuamente: conciencia, respiración, pulso, temperatura. CONVULSIONES: Permanezca con ellos. Aleje objetos peligrosos. Cronometrar la convulsión. NO restrinja. Vómito: gire a posición lateral.',
          fr: 'Surveillez continuellement: conscience, respiration, pouls, température. CONVULSIONS: Restez avec eux. Éloignez les objets dangereux. Chronométrez la convulsion. NE PAS restreindre. Vomissements: tournez en position latérale.',
        },
        critical: false,
        tip: {
          en: 'Heatstroke can cause brain damage within 30 minutes at very high temperatures. Speed saves lives.',
          ar: 'ضربة الشمس يمكن أن تسبب تلف الدماغ في غضون 30 دقيقة عند درجات الحرارة العالية جداً. السرعة تنقذ الأرواح.',
          es: 'El golpe de calor puede causar daño cerebral en 30 minutos a temperaturas muy altas. La rapidez salva vidas.',
          fr: 'Le coup de chaleur peut causer des dommages cérébraux en 30 minutes à très haute température. La rapidité sauve des vies.',
        },
      },
    ],
  },

  snakebite: {
    id: 'snakebite',
    color: '#7C3AED',
    title: { en: 'Snake Bite', ar: 'لدغة الأفعى', es: 'Mordedura de Serpiente', fr: 'Morsure de Serpent' },
    description: {
      en: 'Snake bites require calm, rapid action. Most deaths from snake bites are preventable with proper first aid. The biggest mistakes are: trying to suck venom, cutting the bite, and applying tourniquets.',
      ar: 'لدغات الأفاعي تتطلب تصرفاً هادئاً وسريعاً. معظم الوفيات من لدغات الأفاعي يمكن الوقاية منها مع الإسعافات الأولية الصحيحة. أكبر الأخطاء: محاولة مص السم، وقطع موضع اللدغة، وتطبيق العاصبة.',
      es: 'Las mordeduras de serpiente requieren acción calmada y rápida. La mayoría de las muertes son prevenibles con primeros auxilios adecuados. Los mayores errores son: succionar el veneno, cortar la mordida, aplicar torniquete.',
      fr: 'Les morsures de serpent nécessitent une action calme et rapide. La plupart des décès sont évitables avec les bons premiers secours. Les plus grandes erreurs: aspirer le venin, inciser la morsure, appliquer un garrot.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'Ensure Safety — Leave the Snake', ar: 'تأمين السلامة — اترك الأفعى', es: 'Asegurar la Seguridad — Dejar la Serpiente', fr: 'Assurer la Sécurité — Laisser le Serpent' },
        description: {
          en: 'Move victim and yourself away from the snake immediately — stay at least 3 meters (10 feet) away. Do NOT attempt to catch, kill, or handle the snake. Do NOT approach even a dead snake — they can still bite reflexively. Identify the snake visually from a SAFE distance if possible: color, pattern, head shape.',
          ar: 'ابعد الضحية ونفسك عن الأفعى فوراً — ابق على بعد 3 أمتار على الأقل. لا تحاول إمساك أو قتل أو تناول الأفعى. لا تقترب حتى من أفعى ميتة — لا تزال قادرة على العض بردود فعل. حدد الأفعى بصرياً من مسافة آمنة.',
          es: 'Aleje a la víctima y a usted mismo de la serpiente — mínimo 3 metros. NO intente atrapar, matar o manipular la serpiente. NO se acerque a una serpiente muerta — puede morder reflexivamente. Identifique visualmente desde distancia segura.',
          fr: 'Éloignez la victime et vous-même du serpent — au moins 3 mètres. NE tentez PAS d\'attraper, tuer ou manipuler le serpent. NE vous approchez PAS d\'un serpent mort — il peut mordre par réflexe. Identifiez visuellement depuis une distance sûre.',
        },
        critical: false,
        tip: {
          en: 'Take a photo of the snake from a safe distance if possible — helps identify species for antivenom treatment.',
          ar: 'التقط صورة للأفعى من مسافة آمنة إذا أمكن — تساعد في تحديد النوع لعلاج مصل السم.',
          es: 'Tome una foto de la serpiente desde una distancia segura si es posible — ayuda a identificar la especie para el antídoto.',
          fr: 'Prenez une photo du serpent depuis une distance sûre si possible — aide à identifier l\'espèce pour l\'antivenin.',
        },
      },
      {
        id: 2,
        title: { en: 'Call Emergency Services', ar: 'اتصل بخدمات الطوارئ', es: 'Llamar a Servicios de Emergencia', fr: 'Appeler les Services d\'Urgence' },
        description: {
          en: 'Call 112 (or Poison Control) IMMEDIATELY. Give: Your exact location, Type/description of snake if known, Time of bite, Victim\'s age/weight, Current symptoms. Keep victim as still and calm as possible. Panic and movement increase venom spread through the body.',
          ar: 'اتصل بـ 112 (أو مراكز مكافحة التسمم) فوراً. أعطِ: موقعك الدقيق، نوع/وصف الأفعى إذا كان معروفاً، وقت اللدغة، عمر/وزن الضحية، الأعراض الحالية. ابقِ الضحية هادئة وساكنة. الذعر والحركة يزيدان انتشار السم.',
          es: 'Llame al 112 (o Centro de Toxicología) INMEDIATAMENTE. Dé: Ubicación exacta, Tipo/descripción de la serpiente, Hora de la mordida, Edad/peso de la víctima, Síntomas actuales.',
          fr: 'Appelez le 112 (ou Centre Antipoison) IMMÉDIATEMENT. Donnez: Votre emplacement exact, Type/description du serpent, Heure de la morsure, Âge/poids de la victime, Symptômes actuels.',
        },
        critical: true,
        tip: {
          en: 'Time is critical — the sooner antivenom is administered, the better the outcome.',
          ar: 'الوقت حاسم — كلما أُعطي مصل السم في وقت أبكر، كانت النتيجة أفضل.',
          es: 'El tiempo es crítico — cuanto antes se administre el antídoto, mejor el resultado.',
          fr: 'Le temps est critique — plus tôt l\'antivenin est administré, meilleur est le résultat.',
        },
      },
      {
        id: 3,
        title: { en: 'Immobilize and Keep Calm', ar: 'ثبّت وابقَ هادئاً', es: 'Inmovilizar y Mantener Calma', fr: 'Immobiliser et Garder le Calme' },
        description: {
          en: 'Keep the victim as STILL as possible — movement increases venom absorption. Immobilize the BITTEN LIMB with a splint or bandaging to keep it rigid. Maintain the bitten limb BELOW heart level. Remove watches, rings, bracelets, and tight clothing from the affected limb (swelling will occur). Keep victim lying down.',
          ar: 'ابقِ الضحية ساكنة قدر الإمكان — الحركة تزيد امتصاص السم. ثبّت الطرف الملدوغ بجبيرة أو ضماد لإبقائه صلباً. حافظ على الطرف الملدوغ أسفل مستوى القلب. انزع الساعات والخواتم والأساور والملابس الضيقة من الطرف المصاب.',
          es: 'Mantenga a la víctima lo más QUIETA posible. Inmovilice el miembro mordido con una férula. Mantenga el miembro por DEBAJO del nivel del corazón. Quite relojes, anillos, ropa ceñida del miembro afectado.',
          fr: 'Gardez la victime aussi IMMOBILE que possible. Immobilisez le membre mordu avec une attelle. Maintenez le membre SOUS le niveau du cœur. Retirez montres, bagues, vêtements serrés du membre affecté.',
        },
        critical: true,
        tip: {
          en: 'Mark the edge of swelling with a pen/marker every 15-30 minutes. This shows medical staff how fast venom is spreading.',
          ar: 'حدد حافة التورم بقلم كل 15-30 دقيقة. هذا يُظهر للطاقم الطبي مدى سرعة انتشار السم.',
          es: 'Marque el borde del edema con pluma cada 15-30 minutos. Muestra al personal médico qué tan rápido se extiende el veneno.',
          fr: 'Marquez le bord de l\'œdème au marqueur toutes les 15-30 minutes. Montre au personnel médical la vitesse de propagation du venin.',
        },
      },
      {
        id: 4,
        title: { en: 'Monitor for Symptoms', ar: 'راقب الأعراض', es: 'Monitorear los Síntomas', fr: 'Surveiller les Symptômes' },
        description: {
          en: 'Monitor and note onset time of: Local symptoms: Pain, swelling, redness, bruising at bite site. Systemic symptoms: Nausea/vomiting, dizziness, difficulty breathing, blurred vision, excessive sweating, muscle weakness, altered consciousness. Note ALL symptoms with time — this information is vital for antivenom selection.',
          ar: 'راقب وسجّل وقت بدء: الأعراض الموضعية: ألم، تورم، احمرار، كدمات في موضع اللدغة. الأعراض الجهازية: غثيان/قيء، دوخة، صعوبة تنفس، رؤية ضبابية، تعرق مفرط، ضعف عضلي، تغير وعي.',
          es: 'Monitoree y anote el tiempo de inicio de: Síntomas locales: Dolor, hinchazón, enrojecimiento. Síntomas sistémicos: Náuseas, mareos, dificultad respiratoria, visión borrosa, debilidad muscular.',
          fr: 'Surveillez et notez l\'heure d\'apparition de: Symptômes locaux: Douleur, gonflement, rougeur. Symptômes systémiques: Nausées, vertiges, difficultés respiratoires, vision floue, faiblesse musculaire.',
        },
        critical: false,
        tip: {
          en: 'Write down symptoms and times on paper or phone notes — tell the hospital team everything.',
          ar: 'اكتب الأعراض والأوقات على ورقة أو ملاحظات الهاتف — أخبر الفريق الطبي بكل شيء.',
          es: 'Anote síntomas y tiempos en papel o notas del teléfono — cuéntele todo al equipo hospitalario.',
          fr: 'Notez les symptômes et les heures sur papier ou notes de téléphone — dites tout à l\'équipe hospitalière.',
        },
      },
      {
        id: 5,
        title: { en: 'WHAT NOT TO DO', ar: 'ما يجب عدم فعله', es: 'QUÉ NO HACER', fr: 'CE QU\'IL NE FAUT PAS FAIRE' },
        description: {
          en: 'NEVER DO THESE — They worsen outcomes: 1) Suck or cut the wound (causes infection, tissue damage, spreads venom faster). 2) Apply tourniquet (concentrates venom, causes gangrene, amputation). 3) Apply ice (damages tissue further). 4) Give alcohol to victim. 5) Electricity "treatment". 6) Try to catch the snake. 7) Let victim walk — carry or transport lying down.',
          ar: 'لا تفعل هذه قط — تسوء النتائج: 1) مص أو قطع الجرح. 2) وضع عاصبة (يركز السم، يسبب الغرغرينا). 3) وضع ثلج. 4) إعطاء كحول. 5) "علاج" الكهرباء. 6) محاولة إمساك الأفعى. 7) السماح للضحية بالمشي — احملها أو انقلها مستلقية.',
          es: 'NUNCA HAGA ESTO: 1) Succionar o cortar la herida. 2) Aplicar torniquete. 3) Aplicar hielo. 4) Dar alcohol. 5) "Tratamiento" eléctrico. 6) Intentar capturar la serpiente. 7) Dejar caminar a la víctima.',
          fr: 'NE FAITES JAMAIS CELA: 1) Aspirer ou inciser la plaie. 2) Appliquer un garrot. 3) Appliquer de la glace. 4) Donner de l\'alcool. 5) "Traitement" électrique. 6) Tenter de capturer le serpent. 7) Laisser la victime marcher.',
        },
        critical: true,
        tip: {
          en: 'These myths about snake bite treatment have killed thousands — knowledge is life-saving.',
          ar: 'هذه الخرافات حول علاج لدغة الأفعى قتلت الآلاف — المعرفة منقذة للحياة.',
          es: 'Estos mitos sobre el tratamiento de mordeduras han matado a miles — el conocimiento salva vidas.',
          fr: 'Ces mythes sur le traitement des morsures ont tué des milliers — la connaissance sauve des vies.',
        },
      },
    ],
  },

  earthquake: {
    id: 'earthquake',
    color: '#B45309',
    title: { en: 'Earthquake', ar: 'الزلزال', es: 'Terremoto', fr: 'Tremblement de Terre' },
    description: {
      en: 'Earthquakes strike without warning. Knowing what to do in the first moments can mean the difference between life and death. Stay calm and follow Drop-Cover-Hold On.',
      ar: 'الزلازل تضرب دون إنذار. معرفة ما تفعله في اللحظات الأولى يمكن أن تكون الفرق بين الحياة والموت. ابقَ هادئاً واتبع اسقط-تغطَّ-تمسك.',
      es: 'Los terremotos golpean sin aviso. Saber qué hacer en los primeros momentos puede marcar la diferencia entre la vida y la muerte.',
      fr: 'Les tremblements de terre frappent sans avertissement. Savoir quoi faire dans les premiers instants peut faire la différence entre la vie et la mort.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'DROP — Get to the Ground', ar: 'اسقط — انزل للأرض', es: 'CAER — Llegar al Suelo', fr: 'SE BAISSER — Descendre au Sol' },
        description: {
          en: 'The moment you feel shaking: DROP to your hands and knees IMMEDIATELY. This position prevents you from being knocked down and allows you to move to cover. If already on the ground or seated: adopt a protective position. This is the FIRST and most critical step.',
          ar: 'لحظة تشعر بالهزيز: اسقط على يديك وركبتيك فوراً. هذا الوضع يمنعك من السقوط ويسمح لك بالتحرك للتغطية. إذا كنت على الأرض أو جالساً: اتخذ وضعاً وقائياً.',
          es: 'En el momento en que sienta el temblor: CAIGA a manos y rodillas INMEDIATAMENTE. Esta posición evita que lo derriben y le permite moverse a cubierto.',
          fr: 'Au moment où vous sentez le tremblement: DESCENDEZ à quatre pattes IMMÉDIATEMENT. Cette position vous évite d\'être renversé et vous permet de vous déplacer vers un abri.',
        },
        critical: true,
        tip: {
          en: 'Reaction time is critical — do not waste seconds deciding. Always drop immediately.',
          ar: 'وقت رد الفعل حاسم — لا تضع ثوانٍ في القرار. اسقط دائماً فوراً.',
          es: 'El tiempo de reacción es crítico — no desperdicie segundos decidiendo. Siempre caiga inmediatamente.',
          fr: 'Le temps de réaction est critique — ne perdez pas de secondes à décider. Descendez toujours immédiatement.',
        },
      },
      {
        id: 2,
        title: { en: 'COVER — Protect Head and Neck', ar: 'تغطَّ — احمِ الرأس والرقبة', es: 'CUBRIRSE — Proteger Cabeza y Cuello', fr: 'SE COUVRIR — Protéger Tête et Cou' },
        description: {
          en: 'Get under a STURDY TABLE OR DESK if nearby. Cover your HEAD and NECK with both arms. If no table: move to an INTERIOR WALL. DO NOT run outside — most injuries occur from falling debris when people try to run. Do NOT stand in a doorway — this myth is dangerous.',
          ar: 'اختبئ تحت طاولة أو مكتب متين إذا كان قريباً. غطِّ رأسك ورقبتك بكلتا الذراعين. إذا لم تكن هناك طاولة: انتقل إلى جدار داخلي. لا تركض للخارج — معظم الإصابات تحدث من الأنقاض الساقطة عند محاولة الركض. لا تقف في مدخل الباب.',
          es: 'Colóquese bajo una MESA O ESCRITORIO RESISTENTE si está cerca. Cubra su CABEZA y CUELLO con ambos brazos. Si no hay mesa: muévase a una PARED INTERIOR. NO corra afuera. NO se pare en el umbral.',
          fr: 'Mettez-vous sous une TABLE OU UN BUREAU SOLIDE si proche. Couvrez votre TÊTE et COU avec les deux bras. Pas de table: déplacez-vous vers un MUR INTÉRIEUR. NE courez PAS dehors. NE vous mettez PAS dans l\'encadrement d\'une porte.',
        },
        critical: true,
        tip: {
          en: 'Doorways are NOT safer than other parts of a building — this is a dangerous myth. Get under a table.',
          ar: 'مداخل الأبواب ليست أكثر أماناً من أجزاء أخرى من المبنى — هذه خرافة خطيرة. اختبئ تحت طاولة.',
          es: 'Los umbrales NO son más seguros que otras partes del edificio — este es un mito peligroso. Colóquese bajo una mesa.',
          fr: 'Les encadrements de porte NE sont PAS plus sûrs — c\'est un mythe dangereux. Mettez-vous sous une table.',
        },
      },
      {
        id: 3,
        title: { en: 'HOLD ON — Until Shaking Stops', ar: 'تمسك — حتى يتوقف الهزيز', es: 'SOSTENERSE — Hasta que Pare', fr: 'S\'ACCROCHER — Jusqu\'à l\'Arrêt' },
        description: {
          en: 'Hold firmly onto the table legs. Move with the table if it slides. If no table: hold your position at interior wall with hands protecting head. Wait until shaking COMPLETELY STOPS before moving. Do not run during shaking — very high risk of falling injury.',
          ar: 'تمسك بقوة بأرجل الطاولة. انتقل مع الطاولة إذا انزلقت. إذا لم تكن هناك طاولة: حافظ على وضعك عند الجدار الداخلي. انتظر حتى يتوقف الهزيز تماماً قبل التحرك.',
          es: 'Sujétese firmemente a las patas de la mesa. Muévase con la mesa si se desliza. Si no hay mesa: mantenga su posición. Espere hasta que el temblor CESE COMPLETAMENTE antes de moverse.',
          fr: 'Tenez fermement les pieds de la table. Déplacez-vous avec la table si elle glisse. Pas de table: maintenez votre position. Attendez que le tremblement S\'ARRÊTE COMPLÈTEMENT avant de bouger.',
        },
        critical: false,
        tip: {
          en: 'Earthquakes typically last 10-60 seconds. Stay put until it is completely over.',
          ar: 'الزلازل عادةً تدوم 10-60 ثانية. ابقَ في مكانك حتى تنتهي تماماً.',
          es: 'Los terremotos generalmente duran 10-60 segundos. Quédese hasta que termine completamente.',
          fr: 'Les tremblements de terre durent généralement 10-60 secondes. Restez en place jusqu\'à ce que ce soit complètement terminé.',
        },
      },
      {
        id: 4,
        title: { en: 'After Shaking: Check for Hazards', ar: 'بعد الهزيز: تحقق من المخاطر', es: 'Después: Verificar Peligros', fr: 'Après: Vérifier les Dangers' },
        description: {
          en: 'Check yourself and others for injuries. Be aware of aftershocks. Look for: Gas leaks (smell, hissing — leave immediately), Water damage, Electrical hazards, Structural damage. Do NOT use open flames (matches, lighters) until gas leak is confirmed absent. Turn off gas if you smell it.',
          ar: 'تحقق من نفسك والآخرين للإصابات. انتبه للهزات الارتدادية. ابحث عن: تسرب الغاز (رائحة، صوت هسهسة — غادر فوراً)، أضرار المياه، المخاطر الكهربائية، الأضرار الهيكلية. لا تستخدم اللهب المكشوف حتى التأكد من غياب تسرب الغاز.',
          es: 'Revise a sí mismo y a otros por lesiones. Esté atento a réplicas. Busque: Fugas de gas (olor, silbido — salga), Daños por agua, Peligros eléctricos. NO use llamas abiertas hasta confirmar ausencia de fugas de gas.',
          fr: 'Vérifiez vous-même et les autres pour les blessures. Méfiez-vous des répliques. Cherchez: Fuites de gaz (odeur, sifflement — sortez), Dommages des eaux, Risques électriques. N\'utilisez PAS de flammes nues jusqu\'à confirmation d\'absence de fuite.',
        },
        critical: false,
        tip: {
          en: 'After major earthquakes: expect multiple aftershocks. Each one could trigger further collapse.',
          ar: 'بعد الزلازل الكبرى: توقع هزات ارتدادية متعددة. كل واحدة يمكن أن تؤدي إلى انهيار آخر.',
          es: 'Después de terremotos mayores: espere múltiples réplicas. Cada una podría desencadenar más colapsos.',
          fr: 'Après les grands tremblements: attendez plusieurs répliques. Chacune pourrait déclencher d\'autres effondrements.',
        },
      },
      {
        id: 5,
        title: { en: 'Evacuation After Earthquake', ar: 'الإخلاء بعد الزلزال', es: 'Evacuación Después del Terremoto', fr: 'Évacuation Après le Tremblement' },
        description: {
          en: 'If evacuation is necessary: Walk, do NOT run. Wear shoes (protect from glass/debris). Use stairs ONLY — elevators may be damaged. Stay away from damaged buildings, power lines, bridges. If trapped under debris: Do NOT light matches. Tap on pipes or walls — not voice (preserve energy). Use whistle or emergency sound app.',
          ar: 'إذا كان الإخلاء ضرورياً: امشِ، لا تركض. ارتدِ حذاءً (للحماية من الزجاج). استخدم الدرج فقط. ابتعد عن المباني التالفة وخطوط الكهرباء والجسور. إذا كنت محاصراً تحت الأنقاض: لا تشعل ثقاباً. اضرب على الأنابيب أو الجدران.',
          es: 'Si la evacuación es necesaria: Camine, NO corra. Use zapatos. Use escaleras SOLO. Aléjese de edificios dañados. Si está atrapado: NO encienda fósforos. Golpee tuberías o paredes — no grite (preserve energía).',
          fr: 'Si l\'évacuation est nécessaire: Marchez, ne courez PAS. Portez des chaussures. Utilisez les escaliers UNIQUEMENT. Si coincé sous les décombres: N\'allumez PAS d\'allumettes. Frappez sur les tuyaux ou les murs.',
        },
        critical: false,
        tip: {
          en: 'Signal for help with the Emergency Sound button if trapped — piercing whistle carries further than voice.',
          ar: 'أرسل إشارة للمساعدة بزر صوت الطوارئ إذا كنت محاصراً — صافرة حادة تصل أبعد من الصوت.',
          es: 'Señale con el botón de Sonido de Emergencia si está atrapado — el silbato llega más lejos que la voz.',
          fr: 'Signalez avec le bouton Son d\'Urgence si coincé — le sifflet porte plus loin que la voix.',
        },
      },
    ],
  },

  fire_escape: {
    id: 'fire_escape',
    color: '#DC2626',
    title: { en: 'Fire Escape', ar: 'الهروب من الحريق', es: 'Escape del Incendio', fr: 'Fuite d\'Incendie' },
    description: {
      en: 'Fire doubles in size every 60 seconds. Smoke kills faster than flames. Your only priorities are: alert others, get out, and call 112. Nothing else matters.',
      ar: 'الحريق يتضاعف في الحجم كل 60 ثانية. الدخان يقتل بسرعة أكبر من النيران. أولوياتك الوحيدة: أنذر الآخرين، اخرج، واتصل بـ 112. لا شيء آخر مهم.',
      es: 'El fuego se duplica en tamaño cada 60 segundos. El humo mata más rápido que las llamas. Sus únicas prioridades son: alertar a otros, salir, llamar al 112.',
      fr: 'Le feu double de taille toutes les 60 secondes. La fumée tue plus vite que les flammes. Vos seules priorités: alerter les autres, sortir, appeler le 112.',
    },
    steps: [
      {
        id: 1,
        title: { en: 'Alert Everyone', ar: 'أنذر الجميع', es: 'Alertar a Todos', fr: 'Alerter Tout le Monde' },
        description: {
          en: 'SHOUT "FIRE!" loudly and repeatedly. Activate the fire alarm (if available). Bang on doors and walls as you evacuate. DO NOT assume people know — shout as loud as possible. Every second counts — do NOT delay evacuation to alert everyone individually.',
          ar: 'اصرخ "حريق!" بصوت عالٍ ومتكرر. نشّط منبّه الحريق إذا توفر. اطرق على الأبواب والجدران عند الإخلاء. لا تفترض أن الناس يعلمون — اصرخ بأعلى صوت ممكن.',
          es: '¡Grite "FUEGO!" en voz alta y repetidamente. Active la alarma de incendio (si disponible). Golpee puertas mientras evacúa. NO asuma que la gente lo sabe.',
          fr: 'Criez "AU FEU!" fort et de façon répétée. Activez l\'alarme incendie (si disponible). Frappez aux portes en évacuant. NE supposez PAS que les gens sont au courant.',
        },
        critical: true,
        tip: {
          en: 'Never re-enter a burning building for any reason — not for people, not for pets, not for belongings.',
          ar: 'لا تعد أبداً إلى مبنى مشتعل لأي سبب — لا للأشخاص، ولا للحيوانات الأليفة، ولا للأغراض.',
          es: 'Nunca vuelva a entrar a un edificio en llamas — ni por personas, mascotas, ni pertenencias.',
          fr: 'Ne rentrez JAMAIS dans un bâtiment en flammes pour quelque raison que ce soit.',
        },
      },
      {
        id: 2,
        title: { en: 'Feel the Door Before Opening', ar: 'لمس الباب قبل الفتح', es: 'Palpar la Puerta Antes de Abrir', fr: 'Tâter la Porte Avant d\'Ouvrir' },
        description: {
          en: 'BEFORE opening any door: Use the BACK of your hand (back, not palm — less sensitive to burns) to feel the door surface. Touch the door HANDLE/KNOB. If COOL: open slowly, stay low, close if smoke enters. If HOT or warm: DO NOT OPEN. Find another escape route. Use wet cloth to seal gap under door.',
          ar: 'قبل فتح أي باب: استخدم ظهر يدك (الظهر لا الكف — أقل حساسية للحروق) للمس سطح الباب. إذا كان بارداً: افتح ببطء، ابقَ منخفضاً، أغلق إذا دخل دخان. إذا كان ساخناً أو دافئاً: لا تفتح.',
          es: 'ANTES de abrir cualquier puerta: Use el DORSO de su mano para sentir la superficie. Si está FRÍO: abra lentamente, permanezca bajo. Si está CALIENTE: NO ABRA. Busque otra salida.',
          fr: 'AVANT d\'ouvrir toute porte: Utilisez le DOS de la main (pas la paume) pour sentir la surface. Si FROIDE: ouvrez lentement, restez bas. Si CHAUDE: N\'OUVREZ PAS. Trouvez une autre sortie.',
        },
        critical: true,
        tip: {
          en: 'A closed door can hold back fire for 10-30 minutes — it is one of the most effective fire barriers.',
          ar: 'الباب المغلق يمكنه إعاقة الحريق لمدة 10-30 دقيقة — وهو أحد أكثر حواجز الحريق فعالية.',
          es: 'Una puerta cerrada puede contener el fuego por 10-30 minutos — es una de las barreras más efectivas.',
          fr: 'Une porte fermée peut retenir le feu 10-30 minutes — c\'est l\'une des barrières les plus efficaces.',
        },
      },
      {
        id: 3,
        title: { en: 'Stay Low — Smoke Rises', ar: 'ابقَ منخفضاً — الدخان يرتفع', es: 'Permanecer Bajo — El Humo Sube', fr: 'Rester Bas — La Fumée Monte' },
        description: {
          en: 'Smoke and hot gases rise to ceiling first. Stay LOW — crawl on hands and knees. Cleaner air is 30-60 cm (1-2 feet) above the floor. Cover mouth and nose with a cloth (wet if possible). Take short breaths. Keep one hand on the wall to navigate in zero visibility.',
          ar: 'الدخان والغازات الساخنة ترتفع إلى السقف أولاً. ابقَ منخفضاً — زحف على يديك وركبتيك. الهواء الأنظف يكون على ارتفاع 30-60 سم فوق الأرض. غطِّ الفم والأنف بقماش (مبللة إذا أمكن).',
          es: 'El humo y los gases calientes suben al techo primero. Permanezca BAJO — gatee. El aire más limpio está 30-60 cm sobre el suelo. Cubra boca y nariz con un paño húmedo.',
          fr: 'La fumée et les gaz chauds montent vers le plafond. Restez BAS — rampez. L\'air plus propre est 30-60 cm au-dessus du sol. Couvrez bouche et nez avec un tissu humide.',
        },
        critical: true,
        tip: {
          en: 'Carbon monoxide is odorless and colorless — it can incapacitate you within seconds. Stay low.',
          ar: 'أول أكسيد الكربون عديم الرائحة والألوان — يمكنه تعطيلك في ثوانٍ. ابقَ منخفضاً.',
          es: 'El monóxido de carbono es inodoro e incoloro — puede incapacitarle en segundos. Permanezca bajo.',
          fr: 'Le monoxyde de carbone est inodore et incolore — il peut vous incapaciter en secondes. Restez bas.',
        },
      },
      {
        id: 4,
        title: { en: 'Use Stairs — Never Elevator', ar: 'استخدم الدرج — أبداً المصعد', es: 'Usar Escaleras — Nunca Elevador', fr: 'Utiliser les Escaliers — Jamais l\'Ascenseur' },
        description: {
          en: 'Use STAIRS ONLY. Elevators can fail, trap you between floors, or open into the fire. Close fire doors behind you as you evacuate — they slow fire spread. If stairwell is smoky: consider alternative route. Go to the nearest exit, not the main entrance necessarily.',
          ar: 'استخدم الدرج فقط. المصاعد يمكن أن تتعطل أو تحبسك بين الطوابق أو تفتح في الحريق. أغلق أبواب الحريق خلفك أثناء الإخلاء — تبطئ انتشار الحريق.',
          es: 'Use ESCALERAS SOLAMENTE. Los elevadores pueden fallar, atraparlo o abrirse hacia el fuego. Cierre las puertas cortafuego detrás de usted durante la evacuación.',
          fr: 'Utilisez les ESCALIERS UNIQUEMENT. Les ascenseurs peuvent tomber en panne, vous piéger ou s\'ouvrir sur le feu. Fermez les portes coupe-feu derrière vous lors de l\'évacuation.',
        },
        critical: false,
        tip: {
          en: 'Hold handrails — smoke may reduce visibility to zero. Count steps if you know the building.',
          ar: 'أمسك الحواجز — الدخان قد يقلل الرؤية إلى الصفر. عدّ الدرجات إذا كنت تعرف المبنى.',
          es: 'Sujete los pasamanos — el humo puede reducir la visibilidad a cero.',
          fr: 'Tenez les rampes — la fumée peut réduire la visibilité à zéro. Comptez les marches si vous connaissez le bâtiment.',
        },
      },
      {
        id: 5,
        title: { en: 'If Trapped — Signal for Help', ar: 'إذا كنت محاصراً — أرسل إشارة', es: 'Si Está Atrapado — Señalizar', fr: 'Si Coincé — Signaler' },
        description: {
          en: 'If you cannot escape: Close all doors between you and the fire. Seal gaps under doors with clothing. Call 112 — give your exact location. Signal from window: wave bright cloth, use flashlight at night. Use EMERGENCY WHISTLE button (this app) — it carries much farther than shouting. DO NOT jump from high floors.',
          ar: 'إذا لم تستطع الهروب: أغلق جميع الأبواب بينك وبين الحريق. أغلق الفجوات تحت الأبواب بالملابس. اتصل بـ 112. أعطِ إشارات من النافذة: لوّح بقماش ساطع. استخدم زر الصافرة الطارئة في هذا التطبيق.',
          es: 'Si no puede escapar: Cierre todas las puertas entre usted y el fuego. Selle las ranuras. Llame al 112. Señalice desde la ventana. Use el BOTÓN DE SILBATO DE EMERGENCIA (esta app). NO salte desde pisos altos.',
          fr: 'Si vous ne pouvez pas vous échapper: Fermez toutes les portes entre vous et le feu. Calfeutrez les fissures. Appelez le 112. Signalez depuis la fenêtre. Utilisez le BOUTON SIFFLET D\'URGENCE (cette app). NE sautez PAS des étages élevés.',
        },
        critical: true,
        tip: {
          en: 'Wet towels/clothing seal smoke under doors effectively. Any barrier is better than none.',
          ar: 'المناشف/الملابس المبللة تغلق الدخان تحت الأبواب بفعالية. أي حاجز أفضل من لا شيء.',
          es: 'Toallas/ropa mojada sella el humo bajo las puertas eficazmente.',
          fr: 'Les serviettes/vêtements mouillés bloquent efficacement la fumée sous les portes.',
        },
      },
    ],
  },

  // ==========================================
  // TRAUMA SUB-CATEGORIES
  // ==========================================

  fractures: {
    id: 'fractures',
    color: '#C2410C',
    title: {
      en: 'Fractures & Broken Bones',
      ar: 'الكسور وكسر العظام',
      es: 'Fracturas y Huesos Rotos',
      fr: 'Fractures et Os Cassés',
    },
    description: {
      en: 'Fractures can be life-threatening if major bones (femur, pelvis, spine) are involved. Immobilization is the #1 priority. NEVER try to straighten a broken bone.',
      ar: 'الكسور قد تهدد الحياة إذا كانت عظام رئيسية مصابة. التثبيت هو الأولوية رقم 1. لا تحاول أبداً تقويم عظمة مكسورة.',
      es: 'Las fracturas pueden ser mortales si están involucrados huesos importantes. La inmovilización es la prioridad #1. NUNCA intente enderezar un hueso roto.',
      fr: "Les fractures peuvent mettre la vie en danger si les os majeurs sont impliqués. L'immobilisation est la priorité #1. Ne tentez JAMAIS de redresser un os cassé.",
    },
    steps: [
      {
        id: 1,
        title: { en: 'Identify the Fracture', ar: 'حدد الكسر', es: 'Identificar la Fractura', fr: 'Identifier la Fracture' },
        description: {
          en: 'Signs of fracture: SEVERE pain at injury site, swelling, bruising, deformity (abnormal shape/angulation), inability to move or bear weight on the limb, bone visible through skin (OPEN FRACTURE — treat as a wound emergency). OPEN fracture: bone protrudes through skin — do NOT push bone back, cover loosely with a clean cloth. Call 112 for: open fractures, suspected spine/pelvis/femur fractures, multiple fractures, unconscious victim.',
          ar: 'علامات الكسر: ألم شديد في موضع الإصابة، ورم، كدمات، تشوه (شكل/زاوية غير طبيعية)، عجز عن تحريك الطرف أو تحمل الوزن، عظمة مرئية عبر الجلد (كسر مفتوح). كسر مفتوح: عظمة تبرز عبر الجلد — لا تدفعها للخلف، غطِّ برفق بقماش نظيف. اتصل بـ 112 لـ: الكسور المفتوحة، الكسور المشتبه بها في العمود الفقري/الحوض/عظمة الفخذ.',
          es: 'Signos de fractura: DOLOR SEVERO en el sitio, hinchazón, moretones, deformidad, incapacidad de mover el miembro, hueso visible (FRACTURA ABIERTA). Fractura abierta: hueso sobresale — NO empuje hueso, cúbralo con tela limpia. Llame al 112 para: fracturas abiertas, columna/pelvis/fémur, fracturas múltiples.',
          fr: "Signes de fracture: DOULEUR SÉVÈRE au site, gonflement, ecchymoses, déformation, incapacité à bouger le membre, os visible (FRACTURE OUVERTE). Fracture ouverte: os saillant — NE poussez PAS l'os, couvrez légèrement d'un linge propre. Appelez le 112 pour: fractures ouvertes, colonne/bassin/fémur.",
        },
        critical: false,
        tip: {
          en: 'When in doubt — treat as a fracture. Safer to immobilize a sprain than miss a fracture.',
          ar: 'في حالة الشك — تعامل معه ككسر. من الأآمن تثبيت التواء من إغفال كسر.',
          es: 'En caso de duda — trátelo como fractura. Es más seguro inmovilizar un esguince que pasar por alto una fractura.',
          fr: "En cas de doute — traitez comme une fracture. Il est plus sûr d'immobiliser une entorse que de manquer une fracture.",
        },
      },
      {
        id: 2,
        title: { en: 'Call Emergency Services', ar: 'اتصل بخدمات الطوارئ', es: 'Llamar a Emergencias', fr: 'Appeler les Secours' },
        description: {
          en: 'Call 112 IMMEDIATELY for: any open (compound) fracture, suspected spinal/pelvic/femur fracture, multiple fractures, loss of sensation/pulse below fracture, fractures with major blood loss. Give your exact location. Do NOT move victim if spinal fracture suspected until EMS arrives. Keep victim warm and calm.',
          ar: 'اتصل بـ 112 فوراً لـ: أي كسر مفتوح (مركب)، كسر مشتبه به في العمود الفقري/الحوض/الفخذ، كسور متعددة، فقدان الإحساس/النبض أسفل الكسر. لا تحرك الضحية إذا اشتببت بكسر في العمود الفقري حتى وصول الإسعاف.',
          es: 'Llame al 112 INMEDIATAMENTE para: fracturas abiertas, columna/pelvis/fémur, múltiples fracturas, pérdida de sensación/pulso bajo la fractura. NO mueva a la víctima si se sospecha fractura espinal hasta que llegue el EMS.',
          fr: "Appelez le 112 IMMÉDIATEMENT pour: fractures ouvertes, colonne/bassin/fémur, fractures multiples, perte de sensibilité/pouls sous la fracture. NE bougez PAS la victime si une fracture vertébrale est suspectée.",
        },
        critical: true,
        tip: {
          en: 'Femur (thigh bone) fracture can cause 2-3 litres of internal blood loss — it is a life-threatening emergency.',
          ar: 'كسر عظمة الفخذ يمكن أن يسبب فقدان دم داخلي 2-3 لتر — إنه طارئ مهدد للحياة.',
          es: 'La fractura de fémur puede causar 2-3 litros de pérdida de sangre interna — es una emergencia mortal.',
          fr: "La fracture du fémur peut causer 2-3 litres de perte de sang interne — c'est une urgence vitale.",
        },
      },
      {
        id: 3,
        title: { en: 'Control Any Bleeding', ar: 'تحكم في أي نزيف', es: 'Controlar el Sangrado', fr: 'Contrôler le Saignement' },
        description: {
          en: 'For OPEN fractures: Do NOT touch or push the bone. Apply a clean, moist dressing AROUND (not over) the protruding bone. Use a ring pad or improvise — make a circular cushion around the bone. Apply firm pressure to wound edges only. For closed fractures with swelling: gently apply pressure around the area with a pad.',
          ar: 'للكسور المفتوحة: لا تلمس أو تدفع العظمة. ضع ضمادة نظيفة رطبة حول العظمة البارزة (لا فوقها). استخدم وسادة حلقية أو احترف صنعها. اضغط بلطف على حواف الجرح فقط.',
          es: 'Para FRACTURAS ABIERTAS: NO toque el hueso. Aplique un vendaje limpio y húmedo ALREDEDOR (no sobre) el hueso prominente. Use un cojín anular o improvise. Para fracturas cerradas: aplique suavemente presión alrededor.',
          fr: "Pour les FRACTURES OUVERTES: Ne touchez PAS l'os. Appliquez un pansement propre et humide AUTOUR (pas sur) l'os saillant. Utilisez un coussin annulaire. Pour les fractures fermées: appliquez doucement une pression autour.",
        },
        critical: true,
        tip: {
          en: 'A ring pad: roll bandage into a donut/ring shape, place around bone, apply dressing over the ring.',
          ar: 'وسادة حلقية: الف ضمادة على شكل دونات/حلقة، ضعها حول العظمة، ضع الضماد فوق الحلقة.',
          es: 'Almohadilla de anillo: enrolle vendaje en forma de dona/anillo, coloque alrededor del hueso.',
          fr: "Coussin annulaire: enroulez un bandage en forme de beignet/anneau, placez autour de l'os.",
        },
      },
      {
        id: 4,
        title: { en: 'Immobilize — Do NOT Straighten', ar: 'ثبّت — لا تقوّم', es: 'Inmovilizar — NO Enderezar', fr: 'Immobiliser — NE PAS Redresser' },
        description: {
          en: 'CRITICAL RULE: Immobilize the fracture IN THE POSITION FOUND. Do NOT attempt to straighten or reduce the fracture. Splint ABOVE and BELOW the fracture (one joint on each side). This prevents further movement and nerve/vessel damage. Pad the splint well with soft material.',
          ar: 'القاعدة الحرجة: ثبّت الكسر في الوضع الذي وجدته. لا تحاول تقويمه أو تخفيضه. ثبّت فوق وتحت الكسر (مفصل على كل جانب). هذا يمنع المزيد من الحركة وتلف الأعصاب/الأوعية. وسّد الجبيرة جيداً بمادة ناعمة.',
          es: 'REGLA CRÍTICA: Inmovilice la fractura EN LA POSICIÓN ENCONTRADA. NO intente enderezar. Entablille POR ARRIBA y POR DEBAJO (una articulación cada lado). Esto previene daño adicional. Acolche la férula con material suave.',
          fr: "RÈGLE CRITIQUE: Immobilisez la fracture DANS LA POSITION TROUVÉE. N'essayez PAS de redresser. Attelle AU-DESSUS et EN-DESSOUS (une articulation de chaque côté). Rembourrrez bien l'attelle.",
        },
        critical: true,
        tip: {
          en: 'Exception: if pulse/sensation is absent below fracture, gentle traction may be needed — only if trained.',
          ar: 'استثناء: إذا كان النبض/الإحساس غائباً أسفل الكسر، قد يكون الشد اللطيف ضرورياً — فقط إذا كنت مدرباً.',
          es: 'Excepción: si falta pulso/sensación bajo la fractura, puede necesitarse tracción suave — solo si está entrenado.',
          fr: "Exception: si le pouls/sensibilité est absent sous la fracture, une traction douce peut être nécessaire — uniquement si formé.",
        },
      },
      {
        id: 5,
        title: { en: 'Apply a Makeshift Splint', ar: 'ضع جبيرة ارتجالية', es: 'Aplicar una Férula Improvisada', fr: 'Appliquer une Attelle Improvisée' },
        description: {
          en: 'Splint materials: sticks, walking poles, folded cardboard, rolled magazine, umbrella, another limb (buddy splinting). Secure with strips of clothing, bandages, or ties — NOT directly on fracture site. Check circulation (pulse, color, warmth, sensation) BEFORE and AFTER splinting. If circulation is compromised after splinting, loosen immediately.',
          ar: 'مواد الجبيرة: عصي، أعمدة المشي، كرتون مطوي، مجلة ملفوفة، مظلة، طرف آخر (جبيرة رفيق). ثبّت بأشرطة من الملابس أو ضمادات — ليس مباشرة على موضع الكسر. تحقق من الدورة الدموية (نبض، لون، دفء، إحساس) قبل وبعد التجبير.',
          es: 'Materiales para férula: palos, bastones, cartón doblado, revista enrollada, paraguas, otro miembro. Asegure con tiras de ropa — NO directamente en el sitio. Verifique circulación (pulso, color, calor, sensación) ANTES y DESPUÉS.',
          fr: "Matériaux d'attelle: bâtons, cannes, carton plié, magazine roulé, parapluie, autre membre. Fixez avec des bandes de vêtements — PAS directement sur le site. Vérifiez la circulation (pouls, couleur, chaleur, sensibilité) AVANT et APRÈS.",
        },
        critical: false,
        tip: {
          en: 'Buddy splinting: for toe/finger fractures, tape the injured digit to the adjacent one using soft padding in between.',
          ar: 'جبيرة الرفيق: لكسور الأصابع، لاصق الإصبع المصاب بالمجاور مع وسادة ناعمة بينهما.',
          es: 'Tablilla de compañero: para fracturas de dedos, pegue el dedo lesionado al adyacente con relleno suave entre ellos.',
          fr: "Attelle de compagnon: pour les fractures de doigts, attachez le doigt blessé à celui adjacent avec un rembourrage doux entre les deux.",
        },
      },
      {
        id: 6,
        title: { en: 'Apply Cold & Elevate', ar: 'ضع ثلجاً وارفع', es: 'Aplicar Frío y Elevar', fr: 'Appliquer le Froid et Élever' },
        description: {
          en: 'Apply a cold pack/ice wrapped in cloth to the fracture site — 20 minutes ON, 20 minutes OFF. NEVER apply ice directly to skin. If possible and safe (no spinal injury), elevate the fractured limb above heart level to reduce swelling and pain. Monitor for signs of compromised circulation every 15 minutes.',
          ar: 'ضع كيساً بارداً/ثلجاً مُلفّفاً في قماش على موضع الكسر — 20 دقيقة تشغيل، 20 دقيقة إيقاف. لا تضع الثلج مباشرة على الجلد. إذا أمكن وبأمان، ارفع الطرف المكسور فوق مستوى القلب.',
          es: 'Aplique una bolsa fría/hielo envuelto en tela — 20 minutos ON, 20 minutos OFF. NUNCA aplique hielo directo a la piel. Si es posible y seguro, eleve el miembro fracturado.',
          fr: "Appliquez une poche froide/glace enveloppée dans un tissu — 20 minutes ON, 20 minutes OFF. N'appliquez JAMAIS la glace directement sur la peau. Si possible et sûr, élevez le membre fracturé.",
        },
        critical: false,
        tip: {
          en: 'RICE: Rest, Ice, Compression (gentle), Elevation. Valid for sprains and minor fractures alike.',
          ar: 'RICE: راحة، ثلج، ضغط خفيف، رفع. صالح للالتواءات والكسور الطفيفة على حد سواء.',
          es: 'RICE: Reposo, Hielo, Compresión (suave), Elevación. Válido para esguinces y fracturas menores.',
          fr: "RICE: Repos, Glace, Compression (légère), Élévation. Valable pour les entorses et les fractures légères.",
        },
      },
      {
        id: 7,
        title: { en: 'Spinal & Pelvic Fractures — CRITICAL', ar: 'كسور العمود الفقري والحوض — حرج', es: 'Fracturas Espinales y Pélvicas — CRÍTICO', fr: 'Fractures Vertébrales et Pelviennes — CRITIQUE' },
        description: {
          en: 'SUSPECT spinal fracture if: high-energy trauma (car crash, fall >3m), neck/back pain, tingling/numbness in limbs, weakness or paralysis, loss of bladder/bowel control. DO NOT MOVE. Keep victim absolutely still. Stabilize head/neck manually in neutral position with both hands. Call 112. If airway compromised: use jaw-thrust ONLY. Stay until EMS arrives.',
          ar: 'اشتبه بكسر في العمود الفقري إذا: صدمة عالية الطاقة، ألم رقبة/ظهر، وخز/خدر في الأطراف، ضعف أو شلل، فقدان السيطرة على المثانة/الأمعاء. لا تحرك. ابقِ الضحية ساكنة تماماً. ثبّت الرأس/الرقبة بكلتا اليدين. اتصل بـ 112.',
          es: 'SOSPECHE fractura espinal si: trauma de alta energía, dolor de cuello/espalda, hormigueo/entumecimiento en miembros, debilidad o parálisis. NO MUEVA. Mantenga absolutamente quieto. Estabilice cabeza/cuello con ambas manos. Llame al 112.',
          fr: "SOUPÇONNEZ une fracture vertébrale si: traumatisme à haute énergie, douleur cou/dos, picotements/engourdissements dans les membres, faiblesse ou paralysie. NE BOUGEZ PAS. Gardez absolument immobile. Stabilisez tête/cou des deux mains. Appelez le 112.",
        },
        critical: true,
        tip: {
          en: 'Pelvic fractures: suspect in high-energy trauma with hip/groin pain. Apply a pelvic binder (belt or sheet tied tightly around hips) while awaiting EMS.',
          ar: 'كسور الحوض: اشتبه في صدمة عالية الطاقة مع ألم الورك/المغبن. ضع رابطاً للحوض (حزام أو ورقة مربوطة بإحكام حول الوركين) أثناء انتظار الإسعاف.',
          es: 'Fractura pélvica: sospeche en trauma de alta energía con dolor de cadera/ingle. Aplique una faja pélvica (cinturón o sábana atada alrededor de las caderas) mientras espera el EMS.',
          fr: "Fractures pelviennes: suspecter lors de traumatisme à haute énergie avec douleur à la hanche/aine. Appliquer une ceinture pelvienne (ceinture ou drap attaché serré autour des hanches) en attendant le SAMU.",
        },
      },
    ],
  },

  // ==========================================
  // BITES SUB-CATEGORIES
  // ==========================================

  spider_bite: {
    id: 'spider_bite',
    color: '#7C3AED',
    title: {
      en: 'Spider & Scorpion Sting',
      ar: 'لدغة العنكبوت والعقرب',
      es: 'Picadura de Araña y Escorpión',
      fr: "Piqûre d'Araignée et Scorpion",
    },
    description: {
      en: 'Most spider bites are harmless, but black widow, brown recluse, and large scorpions can cause life-threatening reactions. Identify carefully and monitor closely.',
      ar: 'معظم لدغات العناكب غير ضارة، لكن العنكبوت الأسود الأرملة والعنكبوت البني المنزوي والعقارب الكبيرة يمكن أن تسبب ردود فعل مهددة للحياة. حدد بعناية وراقب عن كثب.',
      es: 'La mayoría de las picaduras de araña son inofensivas, pero la viuda negra, la reclusa parda y los escorpiones grandes pueden causar reacciones mortales.',
      fr: "La plupart des piqûres d'araignée sont inoffensives, mais la veuve noire, la recluse brune et les grands scorpions peuvent provoquer des réactions mortelles.",
    },
    steps: [
      {
        id: 1,
        title: { en: 'Ensure Safety & Identify', ar: 'تأمين السلامة والتعرف', es: 'Asegurar Seguridad e Identificar', fr: 'Assurer la Sécurité et Identifier' },
        description: {
          en: 'Move away from the spider/scorpion. DO NOT handle or attempt to kill it. Take a photo from a safe distance if possible (species identification helps treatment). DANGEROUS species: Black widow — red/orange hourglass marking, shiny black. Brown recluse — violin-shaped marking on back, tan/brown. Scorpions — especially small yellow/bark scorpion or large dark ones. Seek immediate medical attention for any of these.',
          ar: 'ابتعد عن العنكبوت/العقرب. لا تتعامل معه أو تحاول قتله. التقط صورة من مسافة آمنة إذا أمكن. الأنواع الخطرة: العنكبوت الأسود الأرملة — علامة ساعة رملية حمراء/برتقالية، لامع أسود. العنكبوت البني المنزوي — علامة كمان على الظهر. العقارب — خاصة العقرب الأصفر الصغير أو الكبير الداكن.',
          es: 'Aléjese. NO manipule el animal. Tome una foto desde distancia segura. ESPECIES PELIGROSAS: Viuda negra — marca de reloj de arena rojo/naranja. Reclusa parda — marca de violín en la espalda. Escorpiones — especialmente pequeños amarillos/corteza.',
          fr: "Éloignez-vous. NE manipulez PAS l'animal. Prenez une photo à distance sûre. ESPÈCES DANGEREUSES: Veuve noire — marque de sablier rouge/orange. Recluse brune — marque de violon dans le dos. Scorpions — surtout petits jaunes.",
        },
        critical: false,
        tip: {
          en: 'Safe rule: any bite/sting causing significant symptoms (pain >3/10, spreading redness, systemic symptoms) deserves emergency evaluation.',
          ar: 'القاعدة الآمنة: أي لدغة تسبب أعراضاً مهمة (ألم >3/10، احمرار منتشر، أعراض جهازية) تستحق تقييماً طارئاً.',
          es: 'Regla segura: cualquier picadura que cause síntomas significativos merece evaluación de emergencia.',
          fr: "Règle sûre: toute morsure causant des symptômes significatifs mérite une évaluation d'urgence.",
        },
      },
      {
        id: 2,
        title: { en: 'Clean the Bite Area', ar: 'نظّف منطقة اللدغة', es: 'Limpiar el Área de Picadura', fr: 'Nettoyer la Zone de Piqûre' },
        description: {
          en: 'Wash gently with soap and water for at least 5 minutes. Rinse thoroughly with clean water. Pat dry with a clean cloth. Apply antiseptic if available (iodine solution, alcohol, chlorhexidine). Remove any rings, watches, or jewelry from the bitten limb — swelling may occur rapidly. Keep the area clean and dry.',
          ar: 'اغسل برفق بالصابون والماء لمدة 5 دقائق على الأقل. اشطف بالماء النظيف. جفّف بقماش نظيف. ضع مطهراً إذا توفر. انزع أي خواتم أو ساعات أو مجوهرات من الطرف الملدوغ — الورم قد يحدث بسرعة.',
          es: 'Lavar suavemente con jabón y agua por al menos 5 minutos. Enjuagar con agua limpia. Secar. Aplicar antiséptico si disponible. Quitar anillos/relojes del miembro afectado.',
          fr: "Lavez doucement avec du savon et de l'eau pendant au moins 5 minutes. Rincez à l'eau propre. Séchez. Appliquez un antiseptique si disponible. Retirez bagues/montres du membre affecté.",
        },
        critical: false,
        tip: {
          en: 'Bee/wasp stinger still present? Scrape it sideways with a card or fingernail — never squeeze or pull.',
          ar: 'إبرة النحل/الدبور لا تزال موجودة؟ اكشطها جانباً ببطاقة أو ظفر — لا تضغط أو تسحب.',
          es: 'Aguijón aún presente? Raspe lateralmente con tarjeta o uña — nunca apriete.',
          fr: "Dard encore présent? Grattez latéralement avec une carte ou un ongle — ne jamais pincer.",
        },
      },
      {
        id: 3,
        title: { en: 'Apply Cold Compress', ar: 'ضع كمادة باردة', es: 'Aplicar Compresa Fría', fr: 'Appliquer une Compresse Froide' },
        description: {
          en: 'Wrap ice or a cold pack in a thin cloth. Apply to the bite site for 15-20 minutes. Remove for 15-20 minutes. Repeat. Cold reduces pain, slows venom absorption, and reduces swelling. For scorpion stings: cold application significantly reduces pain. Do NOT apply ice directly to skin — risk of frostbite.',
          ar: 'الف ثلجاً أو كيساً بارداً في قماش رقيق. ضعه على موضع اللدغة 15-20 دقيقة. ارفعه 15-20 دقيقة. كرر. البرودة تقلل الألم وتبطئ امتصاص السم وتقلل الورم. لسع العقرب: البرودة تقلل الألم بشكل ملحوظ.',
          es: 'Envuelva hielo en un paño delgado. Aplique en el sitio 15-20 minutos. Retire 15-20 minutos. Repita. El frío reduce dolor y absorción de veneno. Para picaduras de escorpión: reduce significativamente el dolor.',
          fr: "Enveloppez de la glace dans un linge fin. Appliquez sur le site 15-20 minutes. Retirez 15-20 minutes. Répétez. Le froid réduit la douleur et l'absorption du venin.",
        },
        critical: false,
        tip: {
          en: 'No ice? Use a cold can of drink, cold water cloth, or even chilled metal.',
          ar: 'لا يوجد ثلج؟ استخدم علبة مشروب بارد أو قماشاً بالماء البارد أو معدناً بارداً.',
          es: '¿Sin hielo? Use una lata fría, tela mojada fría, o metal frío.',
          fr: "Pas de glace? Utilisez une canette froide, un linge humide froid, ou du métal froid.",
        },
      },
      {
        id: 4,
        title: { en: 'Immobilize & Monitor', ar: 'ثبّت وراقب', es: 'Inmovilizar y Monitorear', fr: 'Immobiliser et Surveiller' },
        description: {
          en: 'Keep the bitten limb BELOW heart level (reduces venom spread). Minimize movement. Mark the boundary of any redness/swelling with a pen, noting the time — this tracks progression. Monitor for the next 2-4 hours for signs of worsening. Check: expanding redness, increasing pain, change in consciousness, breathing difficulty.',
          ar: 'ابقِ الطرف الملدوغ أسفل مستوى القلب (يقلل انتشار السم). قلل الحركة. حدد حدود أي احمرار/ورم بقلم مع ملاحظة الوقت — هذا يتتبع التقدم. راقب خلال 2-4 ساعات التالية.',
          es: 'Mantenga el miembro afectado BAJO el nivel del corazón. Minimice movimiento. Marque el borde del enrojecimiento/hinchazón con bolígrafo con la hora. Monitoree las próximas 2-4 horas.',
          fr: "Gardez le membre affecté EN DESSOUS du niveau du cœur. Minimisez les mouvements. Marquez le bord de toute rougeur/gonflement avec un stylo, en notant l'heure.",
        },
        critical: false,
        tip: {
          en: 'Photo every 30 minutes: document the progression of redness/swelling — invaluable for medical team.',
          ar: 'صورة كل 30 دقيقة: وثّق تطور الاحمرار/الورم — لا تقدر بثمن للفريق الطبي.',
          es: 'Foto cada 30 minutos: documente la progresión — invaluable para el equipo médico.',
          fr: "Photo toutes les 30 minutes: documentez la progression — inestimable pour l'équipe médicale.",
        },
      },
      {
        id: 5,
        title: { en: 'Dangerous Reaction Signs — CALL 112', ar: 'علامات الردود الخطرة — اتصل بـ 112', es: 'Signos de Reacción Peligrosa — LLAME 112', fr: 'Signes de Réaction Dangereuse — APPELEZ 112' },
        description: {
          en: 'CALL 112 IMMEDIATELY if any of these appear: Severe spreading muscle cramps/spasms (black widow). Significant tissue death/necrosis spreading from bite (brown recluse). Difficulty breathing, chest tightness, or throat swelling. Severe headache, hypertension, or very fast heart rate. Excessive sweating, drooling, or uncontrolled twitching (scorpion). Numbness/tingling spreading beyond bite site. Altered consciousness or seizures.',
          ar: 'اتصل بـ 112 فوراً إذا ظهر أي من هذه: تشنجات عضلية شديدة منتشرة (أرملة سوداء). تنخر نسيجي مهم ينتشر من موضع اللدغة (بني منزوي). صعوبة التنفس أو تورم الحلق. صداع شديد أو ارتفاع ضغط الدم أو معدل ضربات قلب مرتفع جداً. تعرق مفرط أو تقطر اللعاب أو ارتعاش لا يمكن السيطرة عليه (عقرب). خدر/وخز ينتشر.',
          es: 'LLAME al 112 INMEDIATAMENTE si aparece: Calambres musculares severos (viuda negra). Necrosis tisular que se extiende (reclusa). Dificultad respiratoria o hinchazón de garganta. Cefalea severa o taquicardia extrema. Sudoración excesiva, salivación o contracciones (escorpión). Alteración de consciencia.',
          fr: "Appelez le 112 IMMÉDIATEMENT si l'un de ces signes apparaît: Crampes/spasmes musculaires sévères étendus (veuve noire). Nécrose tissulaire se propageant (recluse). Difficultés respiratoires ou gonflement de la gorge. Céphalées sévères ou tachycardie extrême. Transpiration excessive, salivation ou contractions (scorpion). Conscience altérée.",
        },
        critical: true,
        tip: {
          en: 'All children with spider/scorpion bites: GO TO HOSPITAL immediately — children are far more vulnerable to venom effects.',
          ar: 'جميع الأطفال مع لدغات العناكب/العقارب: اذهب إلى المستشفى فوراً — الأطفال أكثر عرضة لتأثيرات السم بكثير.',
          es: 'Todos los niños con picaduras de araña/escorpión: IR AL HOSPITAL inmediatamente — los niños son mucho más vulnerables.',
          fr: "Tous les enfants avec des piqûres d'araignée/scorpion: ALLER À L'HÔPITAL immédiatement — les enfants sont beaucoup plus vulnérables.",
        },
      },
      {
        id: 6,
        title: { en: 'Seek Medical Care & Antivenom', ar: 'اطلب الرعاية الطبية ومصل السم', es: 'Atención Médica y Antídoto', fr: 'Soins Médicaux et Antivenin' },
        description: {
          en: 'ALL scorpion stings: recommend hospital evaluation even without severe symptoms — especially children, elderly, and pregnant women. Antivenom is available for many dangerous species at hospitals. Provide the medical team with: photo of the spider/scorpion, time of bite, progression notes, vital signs. Do NOT take antihistamines as a substitute for proper medical evaluation — they do NOT neutralize venom.',
          ar: 'جميع لسعات العقرب: يُوصى بالتقييم في المستشفى حتى بدون أعراض شديدة — خاصة الأطفال والمسنين والحوامل. مصل السم متاح للعديد من الأنواع الخطرة في المستشفيات. قدم للفريق الطبي: صورة للعنكبوت/العقرب، وقت اللدغة، ملاحظات التطور.',
          es: 'TODAS las picaduras de escorpión: recomiende evaluación hospitalaria — especialmente niños, ancianos y embarazadas. El antídoto está disponible para muchas especies peligrosas. Proporcione al equipo: foto, hora de picadura, notas de progresión.',
          fr: "TOUTES les piqûres de scorpion: recommander une évaluation hospitalière — surtout enfants, personnes âgées et femmes enceintes. L'antivenin est disponible pour de nombreuses espèces dangereuses. Fournissez à l'équipe: photo, heure de piqûre, notes de progression.",
        },
        critical: false,
        tip: {
          en: 'After treatment: rest for 24-48h, avoid alcohol, watch for any delayed reactions.',
          ar: 'بعد العلاج: استرح لمدة 24-48 ساعة، تجنب الكحول، راقب أي ردود فعل متأخرة.',
          es: 'Después del tratamiento: repose 24-48h, evite alcohol, observe reacciones retardadas.',
          fr: "Après le traitement: reposez-vous 24-48h, évitez l'alcool, surveillez les réactions tardives.",
        },
      },
    ],
  },
};

export default subcategoryData;


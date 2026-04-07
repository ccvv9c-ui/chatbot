export const decisionTree = {
  start: {
    id: 'start',
    question: {
      en: 'What is happening?',
      ar: 'ماذا يحدث؟',
      es: '¿Qué está pasando?',
      fr: 'Que se passe-t-il ?',
    },
    options: [
      {
        id: 'unconscious',
        label: { en: 'Person is unresponsive / unconscious', ar: 'الشخص لا يستجيب / فاقد الوعي', es: 'Persona no responde / inconsciente', fr: 'Personne ne répond pas / inconsciente' },
        icon: 'AlertTriangle',
        next: 'breathing_check',
      },
      {
        id: 'severe_bleeding',
        label: { en: 'Severe or uncontrolled bleeding', ar: 'نزيف حاد أو لا يمكن إيقافه', es: 'Sangrado severo o incontrolado', fr: 'Saignement sévère ou incontrôlé' },
        icon: 'Droplets',
        action: 'bleeding',
      },
      {
        id: 'cant_breathe',
        label: { en: 'Cannot breathe / choking', ar: 'لا يستطيع التنفس / اختناق', es: 'No puede respirar / asfixia', fr: 'Ne peut pas respirer / étouffement' },
        icon: 'Wind',
        action: 'respiratory',
      },
      {
        id: 'environmental',
        label: { en: 'Burns, overheating or poisoning', ar: 'حروق أو ارتفاع حرارة أو تسمم', es: 'Quemaduras, calor excesivo o veneno', fr: 'Brûlures, surchauffe ou empoisonnement' },
        icon: 'Flame',
        action: 'environmental',
      },
      {
        id: 'bite_sting',
        label: { en: 'Bitten or stung by animal/insect', ar: 'لدغة أو عضة من حيوان/حشرة', es: 'Mordido o picado por animal/insecto', fr: 'Mordu ou piqué par un animal/insecte' },
        icon: 'Bug',
        action: 'bites',
      },
      {
        id: 'disaster',
        label: { en: 'Natural disaster (quake/flood/fire)', ar: 'كارثة طبيعية (زلزال/فيضان/حريق)', es: 'Desastre natural (sismo/inundación/fuego)', fr: 'Catastrophe naturelle (séisme/inondation/feu)' },
        icon: 'Mountain',
        action: 'disasters',
      },
    ],
  },

  breathing_check: {
    id: 'breathing_check',
    question: {
      en: 'Is the person breathing?',
      ar: 'هل الشخص يتنفس؟',
      es: '¿Está respirando la persona?',
      fr: 'La personne respire-t-elle ?',
    },
    options: [
      {
        id: 'not_breathing',
        label: { en: 'No — not breathing or gasping', ar: 'لا — لا يتنفس أو يلهث', es: 'No — no respira o jadea', fr: 'Non — ne respire pas ou halète' },
        icon: 'HeartPulse',
        action: 'cpr',
      },
      {
        id: 'breathing_barely',
        label: { en: 'Barely breathing / unconscious but breathing', ar: 'يتنفس بصعوبة / فاقد الوعي لكن يتنفس', es: 'Apenas respira / inconsciente pero respira', fr: 'Respire à peine / inconscient mais respire' },
        icon: 'Activity',
        next: 'position_check',
      },
    ],
  },

  position_check: {
    id: 'position_check',
    question: {
      en: 'Any suspected spinal injury?',
      ar: 'هل هناك اشتباه بإصابة في العمود الفقري؟',
      es: '¿Hay sospecha de lesión en la columna?',
      fr: 'Blessure à la colonne vertébrale suspectée ?',
    },
    options: [
      {
        id: 'no_spine',
        label: { en: 'No — place in recovery position', ar: 'لا — ضعه في وضع الإفاقة', es: 'No — colocar en posición de recuperación', fr: 'Non — mettre en position latérale de sécurité' },
        icon: 'RotateCcw',
        result: {
          title: { en: 'Recovery Position', ar: 'وضع الإفاقة', es: 'Posición de Recuperación', fr: 'Position de Récupération' },
          instructions: {
            en: 'Roll victim onto side. Keep airway open. Stay until help arrives. Monitor breathing every 2 minutes.',
            ar: 'ادلف الضحية على جانبها. ابقِ مجرى الهواء مفتوحاً. ابقَ حتى وصول المساعدة. راقب التنفس كل دقيقتين.',
            es: 'Gire a la víctima de lado. Mantenga la vía aérea abierta. Permanezca hasta que llegue ayuda.',
            fr: 'Retournez la victime sur le côté. Maintenez les voies aériennes ouvertes. Restez jusqu\'à l\'arrivée des secours.',
          },
          action: null,
        },
      },
      {
        id: 'yes_spine',
        label: { en: 'Yes or unsure — do NOT move', ar: 'نعم أو غير متأكد — لا تحرك', es: 'Sí o no seguro — NO mover', fr: 'Oui ou incertain — NE PAS bouger' },
        icon: 'ShieldAlert',
        result: {
          title: { en: 'Spinal Caution — Stay Still', ar: 'تحذير العمود الفقري — لا تتحرك', es: 'Precaución Espinal — Mantener Quieto', fr: 'Précaution Spinale — Rester Immobile' },
          instructions: {
            en: 'Do NOT move victim. Stabilize head/neck with both hands. Call 112 immediately. Keep airway open by jaw-thrust only.',
            ar: 'لا تحرك الضحية. ثبّت الرأس/الرقبة بكلتا اليدين. اتصل بـ 112 فوراً. ابقِ مجرى الهواء مفتوحاً بدفع الفك فقط.',
            es: 'NO mueva a la víctima. Estabilice cabeza/cuello con ambas manos. Llame al 112. Mantenga la vía aérea por tracción mandibular.',
            fr: 'NE déplacez PAS la victime. Stabilisez tête/cou avec les deux mains. Appelez le 112. Maintenez la voie aérienne par propulsion mandibulaire.',
          },
          action: null,
        },
      },
    ],
  },
};

export default decisionTree;

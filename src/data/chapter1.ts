import { CourseChapter } from '../types/course';

export const chapter1: CourseChapter = {
  id: 'chapitre-1',
  number: '01',
  shortTitle: {
    fr: 'Introduction ML',
    ar: 'مدخل للـ ML',
  },
  title: {
    fr: 'Introduction au Machine Learning et démarche expérimentale',
    ar: 'مدخل إلى تعلّم الآلة والمنهجية التجريبية',
  },
  subtitle: {
    fr: 'Comprendre comment un modèle apprend à partir de données, distinguer les familles d’apprentissage et maîtriser la généralisation.',
    ar: 'فهم كيف يتعلّم النموذج من البيانات، التمييز بين أنواع التعلّم، وإتقان مبدأ التعميم (Généralisation).',
  },
  sourceLabel: 'Chapitre 1 · 30 diapositives · Année 2026–2027',
  instructor: 'Dr. Ing. Ones Sidhom · ISIMA Mahdia',
  overview: {
    fr: 'Ce premier chapitre pose les fondations indispensables du Machine Learning. On part d’un problème réel, on formalise les données sous forme de matrice X et vecteur y, on explore les trois grandes familles d’apprentissage, puis on construit un protocole expérimental rigoureux (Train / Validation / Test) pour éviter la simple mémorisation.',
    ar: 'هذا الفصل الأوّل يضع الأسس الضرورية لفهم الـ Machine Learning. ننطلق من مشكلة واقعية، ثم ننظّم البيانات في شكل مصفوفة X ومتجه y، نتعرّف على العائلات الكبرى للتعلّم، وأخيراً نبني منهجية تجريبية صحيحة (Train / Validation / Test) حتّى يتعلّم النموذج الفهم الحقيقي لا مجرّد الحفظ.',
  },
  workflowLabels: [
    { fr: 'Problème réel', ar: 'مشكلة واقعية' },
    { fr: 'Données (X, y)', ar: 'البيانات' },
    { fr: 'Apprentissage', ar: 'التعلّم' },
    { fr: 'Généralisation', ar: 'التعميم' },
  ],
  sections: [
    {
      id: 'ch1-definition',
      number: '1.1',
      title: {
        fr: 'Définition du Machine Learning et pipeline X → Modèle → ŷ',
        ar: 'تعريف تعلّم الآلة وسلسلة العمل X ← النموذج ← ŷ',
      },
      lead: {
        fr: 'Un système apprend à améliorer son comportement à partir d’exemples, sans qu’on programme explicitement chaque règle.',
        ar: 'نظام يتعلّم تحسين أدائه انطلاقاً من أمثلة وبيانات سابقة، دون أن نكتب له كل القواعد يدوياً.',
      },
      paragraphs: [
        {
          fr: 'Le Machine Learning (apprentissage automatique) est une approche de l’intelligence artificielle qui permet à un système d’apprendre automatiquement à partir de données afin de produire des prédictions ou des décisions fiables sur de nouveaux exemples jamais vus.',
          ar: 'تعلّم الآلة (Machine Learning) هو فرع من الذكاء الاصطناعي يسمح للحاسوب أن يكتشف الأنماط والقواعد تلقائياً من البيانات التاريخية، ثم يستخدم ما تعلّمه لإعطاء توقّعات أو قرارات على حالات جديدة لم يرها من قبل.',
        },
        {
          fr: 'Mathématiquement, on fournit en entrée des caractéristiques X au modèle appris f. Le modèle calcule une sortie prédite ŷ (lue « y chapeau »). L’objectif fondamental de l’entraînement est que la prédiction ŷ soit aussi proche que possible de la vérité terrain y (la vraie cible connue).',
          ar: 'رياضياً، ندخل البيانات الوصفية X إلى النموذج المتعلّم f، فيُخرج لنا توقّعاً يُسمّى ŷ (y chapeau). الهدف الأساسي أثناء التدريب هو جعل هذا التوقّع ŷ قريباً لأقصى درجة ممكنة من القيمة الحقيقية y (التي نسمّيها Vérité terrain أو العينة الحقيقية).',
        },
      ],
      formula: {
        label: { fr: 'Relation fondamentale d’un modèle', ar: 'العلاقة الأساسية للنموذج' },
        expression: 'ŷ = f(X)     avec pour objectif :     ŷ ≈ y',
        variables: [
          { symbol: 'X', meaning: { fr: 'Données d’entrée (features) utilisées par le modèle', ar: 'بيانات الدخول (الخصائص) التي يعتمد عليها النموذج' } },
          { symbol: 'f', meaning: { fr: 'Modèle ou fonction mathématique apprise à partir des exemples', ar: 'النموذج أو الدالة الرياضية المتعلَّمة من الأمثلة' } },
          { symbol: 'ŷ', meaning: { fr: 'Prédiction (sortie calculée par le modèle)', ar: 'التوقّع الناتج عن النموذج' } },
          { symbol: 'y', meaning: { fr: 'Vérité terrain (cible réelle observée)', ar: 'القيمة الحقيقية (الهدف الفعلي المعروف)' } },
        ],
      },
      diagram: {
        title: { fr: 'Du monde réel à la prédiction', ar: 'من البيانات إلى التوقّع' },
        caption: { fr: 'Schéma du flux de données entre l’entraînement du modèle et l’inférence sur de nouvelles données.', ar: 'مخطط يوضّح الفرق بين مرحلة التدريب (تعليم النموذج) ومرحلة التوقّع على بيانات جديدة.' },
        chart: `flowchart LR
    A["Données d'entrée (X)"] --> B["Modèle appris (f)"]
    B --> C["Prédiction (ŷ)"]
    D["Vérité terrain (y)"] -.->|"Mesure d'erreur"| C
    C -.->|"Ajustement du modèle"| B
    style A fill:#eef4f8,stroke:#1e5f8a,stroke-width:1.5px,color:#0f2a40
    style B fill:#0f2a40,stroke:#0f2a40,color:#ffffff
    style C fill:#eef8f5,stroke:#0d7a5f,stroke-width:1.5px,color:#0f2a40
    style D fill:#fef6e7,stroke:#c27803,stroke-width:1.5px,color:#0f2a40`,
      },
    },
    {
      id: 'ch1-dataset',
      number: '1.2',
      title: {
        fr: 'Anatomie d’un dataset : instances, features, label, matrice X et vecteur y',
        ar: 'تشريح مجموعة البيانات (Dataset): الأمثلة، الخصائص، والتصنيف',
      },
      lead: {
        fr: 'Dans la majorité des problèmes tabulaires, les données sont structurées sous la forme d’un tableau : chaque ligne est une instance, chaque colonne d’entrée est une feature et la colonne cible est le label.',
        ar: 'في أغلب مشاكل تعلّم الآلة الجدولية، تكون البيانات في شكل جدول منظم: كل سطر يمثّل حالة (Instance)، كل عمود مدخل يمثّل خاصية (Feature)، والعمود الأخير يمثّل النتيجة المطلوب توقّعها (Label).',
      },
      paragraphs: [
        {
          fr: 'Prenons l’exemple médical du cours : un hôpital recense des patients pour distinguer les tumeurs bénignes des tumeurs malignes. Chaque patient (P1, P2, P3, P4) constitue une ligne appelée instance (ou observation). Les colonnes numériques Âge, Taille de la tumeur et Texture sont les features (caractéristiques d’entrée).',
          ar: 'في المثال الطبي من الدرس: لدينا بيانات مرضى لمعرفة إن كان الورم حميداً (Bénigne) أو خبيثاً (Maligne). كل مريض (P1، P2، P3، P4) يمثّل سطراً واحداً نسمّيه Instance (أو Observation). الأعمدة الرقمية (العمر، حجم الورم، الملمس) هي الخصائص (Features) التي نصف بها كل مريض.',
        },
        {
          fr: 'On sépare systématiquement ce tableau en deux objets distincts : la matrice X qui regroupe uniquement les colonnes features (données d’entrée), et le vecteur y qui contient la colonne cible (le label Classe). L’identifiant « Patient » est retiré de X car il ne porte aucune information prédictive généralisable.',
          ar: 'برمجياً، نقسّم الجدول دائماً إلى جزأين: المصفوفة X التي تحتوي فقط على الخصائص (Features)، والمتجه y الذي يحتوي على العمود الأخير أي التصنيف (Label). نحذف عادةً معرّف المريض (Patient ID) من X لأنه مجرّد رقم تسلسلي لا يساعد النموذج في الفهم أو التوقّع.',
        },
      ],
      table: {
        title: { fr: 'Exemple médical issu du cours (4 patients)', ar: 'المثال الطبي من الدرس (4 مرضى)' },
        headers: [
          { fr: 'Patient (ID)', ar: 'المريض (معرّف)' },
          { fr: 'Âge (feature)', ar: 'العمر (خاصية)' },
          { fr: 'Taille tumeur (feature)', ar: 'حجم الورم (خاصية)' },
          { fr: 'Texture (feature)', ar: 'الملمس (خاصية)' },
          { fr: 'Classe (label y)', ar: 'الصنف (الهدف y)' },
        ],
        rows: [
          [{ fr: 'P1', ar: 'P1' }, { fr: '45', ar: '45' }, { fr: '1,8', ar: '1.8' }, { fr: '0,42', ar: '0.42' }, { fr: 'Bénigne', ar: 'حميد (Bénigne)' }],
          [{ fr: 'P2', ar: 'P2' }, { fr: '63', ar: '63' }, { fr: '4,7', ar: '4.7' }, { fr: '0,81', ar: '0.81' }, { fr: 'Maligne', ar: 'خبيث (Maligne)' }],
          [{ fr: 'P3', ar: 'P3' }, { fr: '38', ar: '38' }, { fr: '1,2', ar: '1.2' }, { fr: '0,35', ar: '0.35' }, { fr: 'Bénigne', ar: 'حميد (Bénigne)' }],
          [{ fr: 'P4', ar: 'P4' }, { fr: '57', ar: '57' }, { fr: '3,9', ar: '3.9' }, { fr: '0,70', ar: '0.70' }, { fr: 'Maligne', ar: 'خبيث (Maligne)' }],
        ],
        caption: { fr: 'La matrice X a 4 lignes × 3 colonnes (Âge, Taille, Texture). Le vecteur y a 4 éléments.', ar: 'المصفوفة X فيها 4 أسطر و 3 أعمدة (العمر، الحجم، الملمس)، والمتجه y فيه 4 قيم.' },
      },
      takeaway: {
        title: { fr: 'À retenir', ar: 'الفكرة الأساسية' },
        text: {
          fr: 'Le modèle reçoit la matrice X (les features) et apprend la relation statistique permettant de prédire le vecteur y (le label).',
          ar: 'النموذج يستقبل المصفوفة X فقط كمدخلات، ويتعلّم العلاقة التي توصله إلى توقّع المتجه y.',
        },
      },
    },
    {
      id: 'ch1-families',
      number: '1.3',
      title: {
        fr: 'Les trois grandes familles d’apprentissage',
        ar: 'العائلات الثلاث الكبرى لتعلّم الآلة',
      },
      lead: {
        fr: 'Selon la présence ou non de labels et le mode d’interaction avec l’environnement, on classe le Machine Learning en trois grands paradigmes.',
        ar: 'حسب وجود التصنيفات (Labels) من عدمه، وحسب طريقة الحصول على البيانات، ينقسم تعلّم الآلة إلى ثلاث عائلات رئيسية.',
      },
      paragraphs: [
        {
          fr: 'En apprentissage supervisé, on dispose de couples connus (X, y). Le label sert de référence exacte pour mesurer l’erreur pendant l’apprentissage (exemple : Email → Spam, Image médicale → Maligne, Surface maison → Prix, Transaction → Fraude).',
          ar: 'في التعلّم الموجَّه أو المراقَب (Supervisé)، تكون لدينا أمثلة جاهزة مع إجابتها الصحيحة (X, y). نستخدم الـ Label كمرجع لنقيس خطأ النموذج ونصحّحه. مثل: رسالة إلكترونية ← Spam، صورة طبية ← ورم خبيث، مساحة منزل ← السعر، معاملة بنكية ← احتيال.',
        },
        {
          fr: 'En apprentissage non supervisé, aucune étiquette y n’est fournie. L’algorithme explore directement les données pour révéler une structure cachée, comme regrouper 10 000 clients sans catégories initiales selon des profils naturellement similaires (clustering).',
          ar: 'في التعلّم غير الموجَّه (Non supervisé)، لا توجد إجابات جاهزة (لا يوجد Label y). يبحث النموذج بمفرده عن بنية أو مجموعات مخفية داخل البيانات. مثل تحليل 10,000 عميل دون تصنيف مسبق لاكتشاف فئات متشابهة في سلوك الشراء (Clustering).',
        },
        {
          fr: 'En apprentissage par renforcement, il n’y a pas de jeu de données statique fixe : un agent interagit avec un environnement. À chaque étape, l’agent prend une action, l’environnement change d’état et renvoie une récompense (bonus positif ou pénalité négative). L’exemple classique est un robot dans une grille : atteindre le but rapporte +1 et toucher un obstacle inflige -1.',
          ar: 'في التعلّم بالتعزيز (Renforcement)، لا نعمل على جدول بيانات ثابت، بل لدينا وكيل ذكي (Agent) يتفاعل مع بيئة (Environnement). يقوم الوكيل بفعل، فتتغيّر البيئة وتعطيه مكافأة إيجابية (+1) أو عقوبة سلبية (-1). المثال الكلاسيكي هو روبوت داخل شبكة يتحرّك للوصول للهدف (+1) ويتجنّب العوائق (-1) لتعظيم مجموع المكافآت على المدى الطويل.',
        },
      ],
      diagram: {
        title: { fr: 'Taxonomie des familles de Machine Learning', ar: 'تصنيف عائلات تعلّم الآلة' },
        caption: { fr: 'Comparaison structurée selon la disponibilité des étiquettes et le type de tâche.', ar: 'مقارنة واضحة بين الأنواع الثلاثة حسب وجود التصنيفات والمهام الأساسية.' },
        chart: `flowchart TD
    ML["Machine Learning"] --> SUP["Apprentissage Supervisé (Labels disponibles)"]
    ML --> UNSUP["Apprentissage Non Supervisé (Pas de labels)"]
    ML --> RL["Apprentissage par Renforcement (Interaction & récompense)"]
    SUP --> CLS["Classification (Catégorie discrète)"]
    SUP --> REG["Régression (Valeur numérique continue)"]
    CLS --> BIN["Binaire (2 classes : 0 / 1)"]
    CLS --> MULTI["Multi-classe (N classes : OvA / OvO)"]
    UNSUP --> CLUS["Clustering (Groupes similaires)"]
    RL --> LOOP["Agent ⇄ Action / État / Reward ⇄ Environnement"]
    style ML fill:#0f2a40,stroke:#0f2a40,color:#ffffff
    style SUP fill:#eef8f5,stroke:#0d7a5f,color:#0f2a40
    style UNSUP fill:#eef4f8,stroke:#1e5f8a,color:#0f2a40
    style RL fill:#fef6e7,stroke:#c27803,color:#0f2a40`,
      },
      example: {
        title: { fr: 'Illustration comparative sur 10 000 patients', ar: 'توضيح عملي على حالة 10,000 مريض' },
        body: {
          fr: 'Deux objectifs différents sur exactement la même cohorte de 10 000 patients mènent à deux familles distinctes.',
          ar: 'على نفس بيانات 10,000 مريض، يتغيّر نوع التعلّم حسب الهدف المطلوب من الدراسة.',
        },
        steps: [
          {
            fr: 'Objectif A — Découvrir naturellement des profils de patients sans connaître de diagnostic préalable : apprentissage non supervisé (clustering).',
            ar: 'الحالة الأولى — اكتشاف أنماط ومجموعات مرضى متشابهين دون معرفة التشخيص مسبقاً: تعلّم غير موجَّه (Non supervisé / Clustering).',
          },
          {
            fr: 'Objectif B — Regrouper et prédire la maladie connue de chaque patient à partir d’un historique déjà diagnostiqué : apprentissage supervisé (classification).',
            ar: 'الحالة الثانية — تصنيف المرضى حسب نوع المرض انطلاقاً من ملفات سابقة مشخصة مسبقاً: تعلّم موجَّه (Supervisé / Classification).',
          },
        ],
      },
    },
    {
      id: 'ch1-classification',
      number: '1.4',
      title: {
        fr: 'Classification binaire, règle de seuil et frontière de décision',
        ar: 'التصنيف الثنائي، قاعدة العتبة (Seuil)، وحدود القرار',
      },
      lead: {
        fr: 'En classification, la sortie appartient à un ensemble fini de catégories. Pour passer d’un score continu à une classe 0 ou 1, on applique un seuil de décision.',
        ar: 'في التصنيف (Classification)، تكون النتيجة من ضمن عدد محدود من الفئات. ولتحويل درجة الثقة الرقمية إلى صنف 0 أو 1، نستخدم قاعدة العتبة (Seuil).',
      },
      paragraphs: [
        {
          fr: 'Dans un problème binaire, l’étiquette 0 représente par convention la classe négative (ex : Non spam, Bénigne) et l’étiquette 1 la classe positive (ex : Spam, Maligne). Un classifieur produit d’abord un score ou une probabilité comprise entre 0 et 1.',
          ar: 'في التصنيف الثنائي (Binaire)، نرمز للفئة السلبية بـ 0 (مثل: رسالة عادية أو ورم حميد)، وللفئة الإيجابية بـ 1 (مثل: Spam أو ورم خبيث). يعطي النموذج أوّلاً احتمالاً بين 0 و 1.',
        },
        {
          fr: 'La règle de seuil (souvent fixée à 0,5 par défaut) tranche la décision : si score ≥ seuil, l’instance est affectée à la classe positive (1) ; si score < seuil, elle va dans la classe négative (0). Géométriquement, dans l’espace des features, ce choix trace une frontière de décision qui sépare l’espace en deux zones : chaque côté correspond à une classe prédite.',
          ar: 'قاعدة العتبة (تكون غالباً 0.5) هي التي تحسم القرار: إذا كانت النتيجة ≥ 0.5 يُصنّف المثال كإيجابي (1)، وإذا كانت أقل من 0.5 يُصنّف كسلبي (0). هندسياً، يرسم النموذج داخل فضاء الخصائص خطاً أو منحنى يُسمّى حد القرار (Frontière de décision) يقسم الفضاء إلى منطقتين، كل جهة تمثّل صنفاً.',
        },
      ],
      visualId: 'threshold-rule',
      example: {
        title: { fr: 'Exemples du cours : détection de spam avec seuil = 0,5', ar: 'أمثلة الدرس: كشف الرسائل المزعجة (Seuil = 0.5)' },
        body: {
          fr: 'Deux emails analysés par le même modèle reçoivent deux probabilités distinctes.',
          ar: 'رسالتان إلكترونيتان تم تقييمهما بنفس النموذج:',
        },
        steps: [
          {
            fr: 'Email 1 : score = 0,23 < 0,5 → classé en classe négative (0 : Not Spam).',
            ar: 'الرسالة الأولى: الاحتمال 0.23 أقل من العتبة 0.5 ← تُصنّف ضمن الفئة السلبية (Not Spam).',
          },
          {
            fr: 'Email 2 : score = 0,78 ≥ 0,5 → classé en classe positive (1 : Spam).',
            ar: 'الرسالة الثانية: الاحتمال 0.78 أكبر من أو يساوي 0.5 ← تُصنّف ضمن الفئة الإيجابية (Spam).',
          },
        ],
      },
    },
    {
      id: 'ch1-multiclass',
      number: '1.5',
      title: {
        fr: 'Classification multi-classe : One-vs-All et One-vs-One',
        ar: 'التصنيف متعدّد الفئات: استراتيجيتا One-vs-All و One-vs-One',
      },
      lead: {
        fr: 'Les algorithmes conçus pour deux classes peuvent être étendus à N classes grâce à deux stratégies de décomposition binaire.',
        ar: 'الخوارزميات المصمّمة أساساً لتصنيف فئتين يمكن توسيعها للتعامل مع N فئة عبر استراتيجيتين ذكيتين.',
      },
      paragraphs: [
        {
          fr: 'L’approche Un-contre-Tous (One-vs-All / OvA) entraîne N classifieurs binaires : un par classe. Le modèle i répond « ma classe vs toutes les autres » et renvoie un score de confiance p(i). Pour une nouvelle observation, la classe finale retenue est celle dont la probabilité est maximale (argmax).',
          ar: 'طريقة واحد ضد الكل (One-vs-All / OvA): ندرّب N نموذجاً ثنائياً (نموذج لكل صنف). النموذج الأول يتعلّم التمييز بين «الصنف A» و«بقية الأصناف»، وهكذا. عند التوقّع، نأخذ الصنف الذي حصل على أعلى احتمال (max).',
        },
        {
          fr: 'L’approche Un-contre-Un (One-vs-One / OvO) entraîne un classifieur binaire pour chaque paire distincte de classes, soit exactement N(N−1)/2 modèles. Chaque modèle vote pour l’une des deux classes qu’il compare. La classe finale est celle qui recueille le plus grand nombre de votes.',
          ar: 'طريقة واحد ضد واحد (One-vs-One / OvO): ندرّب نموذجاً ثنائياً لكل زوج ممكن من الأصناف. العدد الإجمالي للنماذج هو N(N−1)/2. كل نموذج يعطي صوتاً للصنف الفائز في مباراته، وفي النهاية يفوز الصنف الذي جمع أكبر عدد من الأصوات.',
        },
      ],
      formula: {
        label: { fr: 'Nombre de frontières / modèles binaires pour N classes', ar: 'عدد النماذج الثنائية اللازمة لـ N أصناف' },
        expression: 'OvA : N modèles          |          OvO : N × (N − 1) / 2 modèles',
      },
      table: {
        title: { fr: 'Comparaison concrète sur N = 4 classes (A, B, C, D)', ar: 'مقارنة تطبيقية على 4 أصناف (A, B, C, D)' },
        headers: [
          { fr: 'Critère', ar: 'المعيار' },
          { fr: 'One-vs-All (OvA)', ar: 'واحد ضد الكل (OvA)' },
          { fr: 'One-vs-One (OvO)', ar: 'واحد ضد واحد (OvO)' },
        ],
        rows: [
          [
            { fr: 'Modèles entraînés', ar: 'عدد النماذج المدمّجة' },
            { fr: '4 modèles (A vs reste, B vs reste, C vs reste, D vs reste)', ar: '4 نماذج (كل صنف ضد البقية)' },
            { fr: '6 modèles (A-B, A-C, A-D, B-C, B-D, C-D)', ar: '6 نماذج (كل زوج مع بعضه)' },
          ],
          [
            { fr: 'Règle de décision finale', ar: 'قاعدة القرار النهائي' },
            { fr: 'Score / probabilité maximale : argmax p(classe)', ar: 'اختيار أعلى احتمال' },
            { fr: 'Vote majoritaire (ex : A=1, B=0, C=3, D=2 → C)', ar: 'التصويت الأغلبي (مثال: C بـ 3 أصوات)' },
          ],
          [
            { fr: 'Avantage pratique', ar: 'الميزة العملية' },
            { fr: 'Moins de modèles à entraîner quand N est grand', ar: 'عدد نماذج أقل عندما يكون N كبيراً' },
            { fr: 'Chaque modèle s’entraîne uniquement sur 2 classes', ar: 'كل نموذج يدرّب على بيانات فئتين فقط (أسرع لكل زوج)' },
          ],
        ],
      },
    },
    {
      id: 'ch1-regression',
      number: '1.6',
      title: {
        fr: 'Régression vs Classification',
        ar: 'الانحدار (Régression) مقابل التصنيف (Classification)',
      },
      lead: {
        fr: 'En régression, la cible recherchée n’est plus une catégorie mais une valeur numérique continue.',
        ar: 'في الانحدار (Régression)، القيمة المطلوب توقّعها ليست اسماً أو صنفاً، بل رقماً مستمراً (قيمة عددية).',
      },
      paragraphs: [
        {
          fr: 'Exemples concrets de régression tirés du cours : estimer le prix exact d’une maison à partir de sa surface en m² (ex : 350 000 DT), prévoir la température (ex : 28,4 °C) ou estimer la durée d’hospitalisation d’un patient. L’erreur se mesure alors par un écart numérique entre la valeur réelle et la valeur prédite.',
          ar: 'أمثلة ملموسة للانحدار: توقّع سعر منزل انطلاقاً من مساحته بالمتر المربع (مثلاً 350,000 دينار)، توقّع درجة الحرارة (مثلاً 28.4°C)، أو مدّة إقامة مريض بالمستشفى. هنا نقيس الخطأ بالفرق العددي بين القيمة الحقيقية والمتوقّعة.',
        },
      ],
      table: {
        title: { fr: 'Synthèse Classification vs Régression', ar: 'ملخّص المقارنة بين التصنيف والانحدار' },
        headers: [
          { fr: 'Dimension', ar: 'المعيار' },
          { fr: 'Classification', ar: 'التصنيف (Classification)' },
          { fr: 'Régression', ar: 'الانحدار (Régression)' },
        ],
        rows: [
          [{ fr: 'Type de sortie', ar: 'نوع المخرج' }, { fr: 'Catégorie discrète', ar: 'فئة محددة (صنف)' }, { fr: 'Valeur numérique continue', ar: 'قيمة عددية مستمرة' }],
          [{ fr: 'Exemple médical', ar: 'مثال طبي' }, { fr: 'Tumeur Maligne / Bénigne', ar: 'ورم خبيث / حميد' }, { fr: 'Durée d’hospitalisation (jours)', ar: 'مدّة البقاء بالمستشفى (بالأيام)' }],
          [{ fr: 'Exemple immobilier', ar: 'مثال عقاري' }, { fr: 'Zone de prix (basse / moyenne / haute)', ar: 'شريحة السعر (منخفض / متوسط / مرتفع)' }, { fr: 'Prix exact estimé (350 000 DT)', ar: 'السعر الدقيق (350,000 DT)' }],
          [{ fr: 'Nature de l’erreur', ar: 'نوع الخطأ' }, { fr: 'Classe incorrecte', ar: 'تسمية خاطئة للصنف' }, { fr: 'Écart numérique |y − ŷ|', ar: 'فارق عددي |y − ŷ|' }],
        ],
      },
    },
    {
      id: 'ch1-process',
      number: '1.7',
      title: {
        fr: 'Démarche expérimentale et séparation Train / Validation / Test',
        ar: 'المنهجية التجريبية وتقسيم البيانات (Train / Validation / Test)',
      },
      lead: {
        fr: 'Règle d’or : un modèle ne doit jamais être évalué uniquement sur les données qui ont servi à l’entraîner.',
        ar: 'القاعدة الذهبية: لا يُحكم أبداً على جودة نموذج بالاعتماد على نفس البيانات التي تدرّب عليها.',
      },
      paragraphs: [
        {
          fr: 'La démarche complète de Machine Learning enchaîne huit étapes rigoureuses : définition du problème réel, collecte des données, préparation (nettoyage, encodage, mise à l’échelle), séparation des ensembles, apprentissage du modèle, validation (choix des hyperparamètres), test final sur des données vierges et enfin déploiement en production.',
          ar: 'يمرّ أي مشروع Machine Learning ناجح بـ 8 مراحل متسلسلة: فهم المشكلة الواقعية ← جمع البيانات ← التحضير والتنظيف ← التقسيم ← التدريب ← التحقّق وضبط الإعدادات (Validation) ← الاختبار النهائي ← النشر والاستخدام الفعلي.',
        },
        {
          fr: 'La métaphore académique résume parfaitement le rôle des trois sous-ensembles : le Training set équivaut à étudier son cours (le modèle ajuste ses paramètres internes), le Validation set correspond aux examens blancs (comparer plusieurs modèles et régler les hyperparamètres comme k ou C), et le Test set représente l’examen final (utilisé une seule fois à la toute fin pour estimer la performance réelle sur des données futures).',
          ar: 'أفضل تشبيه لفهم المجموعات الثلاث هو التشبيه الدراسي: مجموعة التدريب (Train) هي المذاكرة وحلّ الدرس حيث يتعلّم النموذج معاملاته. مجموعة التحقّق (Validation) هي الامتحانات التجريبية لاختيار أفضل إعدادات (Hyperparamètres مثل k أو C). ومجموعة الاختبار (Test) هي الامتحان النهائي الذي يُستعمل مرة واحدة في الأخير لمعرفة الأداء الحقيقي على بيانات جديدة تماماً.',
        },
        {
          fr: 'Si l’on teste sur les données d’entraînement, un modèle peut simplement mémoriser les exemples connus (score Train de 99,8 %) tout en échouant face à de nouvelles données (score Test de 71 %). Un protocole séparé empêche de confondre apprentissage et mémorisation.',
          ar: 'إذا اختبرنا النموذج على نفس بيانات التدريب، فقد يقع في فخ الحفظ الأعمى (Mémorisation): يحقق مثلاً 99.8% على الـ Train لكن ينهار إلى 71% على الـ Test. التقسيم الصحيح يحمينا من هذا الخداع.',
        },
      ],
      diagram: {
        title: { fr: 'Processus complet de Machine Learning (8 étapes)', ar: 'دورة حياة مشروع تعلّم الآلة (8 مراحل)' },
        caption: { fr: 'La boucle de réglage se fait entre Apprentissage et Validation ; le Test final reste strictement isolé.', ar: 'اختيار النموذج وتعديل إعداداته يتمّان بين Train و Validation فقط، بينما يبقى الـ Test معزولاً للنهاية.' },
        chart: `flowchart LR
    S1["1. Problème réel"] --> S2["2. Collecte"]
    S2 --> S3["3. Préparation"]
    S3 --> S4["4. Séparation"]
    S4 --> S5["5. Apprentissage (Train)"]
    S5 --> S6["6. Validation"]
    S6 -.->|"Ajustement hyperparamètres"| S5
    S6 --> S7["7. Test final"]
    S7 --> S8["8. Déploiement"]
    style S5 fill:#eef4f8,stroke:#1e5f8a,color:#0f2a40
    style S6 fill:#eef8f5,stroke:#0d7a5f,color:#0f2a40
    style S7 fill:#fef6e7,stroke:#c27803,color:#0f2a40
    style S8 fill:#0f2a40,stroke:#0f2a40,color:#ffffff`,
      },
      visualId: 'dataset-split',
    },
    {
      id: 'ch1-generalization',
      number: '1.8',
      title: {
        fr: 'Généralisation, Underfitting et Overfitting',
        ar: 'التعميم (Généralisation)، نقص الملاءمة، وفرط الملاءمة',
      },
      lead: {
        fr: 'Un bon modèle trouve le juste équilibre de complexité pour capter la vraie structure des données sans mémoriser le bruit.',
        ar: 'النموذج الناجح هو الذي يجد التوازن الصحيح في التعقيد: يتعلّم القاعدة العامة دون أن يحفظ الضجيج والأخطاء العشوائية.',
      },
      paragraphs: [
        {
          fr: 'L’underfitting (sous-apprentissage) survient lorsque le modèle est trop simple pour représenter la structure réelle : les erreurs sont élevées aussi bien sur le Train que sur la Validation/Test. Ajouter davantage de données ne résout généralement pas un modèle fondamentalement trop contraint.',
          ar: 'نقص الملاءمة (Underfitting): يحدث عندما يكون النموذج بسيطاً جداً وغير قادر على استيعاب شكل البيانات (مثل محاولة رسم خط مستقيم وسط نقاط منحنية). تكون الأخطاء مرتفعة في الـ Train وفي الـ Test معاً.',
        },
        {
          fr: 'L’overfitting (sur-apprentissage) apparaît à l’opposé quand le modèle est trop complexe et épouse même le bruit aléatoire des données d’entraînement : l’erreur Train devient presque nulle, mais l’erreur Validation/Test remonte fortement. Comme un étudiant qui mémorise un ancien examen par cœur, il échoue dès que les questions changent légèrement.',
          ar: 'فرط الملاءمة (Overfitting): يحدث عندما يكون النموذج معقداً أكثر من اللازم فيحفظ حتى الضجيج والتفاصيل العشوائية في بيانات التدريب. تصبح نسبة الخطأ في الـ Train شبه منعدمة، لكن ترتفع بشكل واضح في الـ Test لأن النموذج فقد قدرته على التعميم.',
        },
      ],
      visualId: 'complexity-curve',
      code: {
        id: 'code-ch1-pipeline',
        filename: 'ml_pipeline_intro.py',
        title: {
          fr: 'Pipeline expérimental complet avec scikit-learn',
          ar: 'كود Python كامل لتطبيق المنهجية التجريبية بـ scikit-learn',
        },
        subtitle: {
          fr: 'Illustration de la séparation Train / Validation / Test, de la standardisation sans fuite de données et de la comparaison des scores.',
          ar: 'تطبيق عملي لتقسيم البيانات إلى Train / Val / Test، توحيد المقاييس بالطريقة الصحيحة، ومقارنة الأداء.',
        },
        code: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# 1. Chargement du dataset médical (X: features, y: label binaire)
data = load_breast_cancer()
X, y = data.data, data.target

# 2. Séparation 70% Train / 15% Validation / 15% Test
X_train, X_temp, y_train, y_temp = train_test_split(
    X, y, test_size=0.30, random_state=42, stratify=y
)
X_val, X_test, y_val, y_test = train_test_split(
    X_temp, y_temp, test_size=0.50, random_state=42, stratify=y_temp
)

# 3. Mise à l'échelle apprise UNIQUEMENT sur X_train
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_val_scaled   = scaler.transform(X_val)
X_test_scaled  = scaler.transform(X_test)

# 4. Entraînement du modèle et évaluation
model = LogisticRegression(C=1.0, max_iter=500)
model.fit(X_train_scaled, y_train)

train_acc = accuracy_score(y_train, model.predict(X_train_scaled))
val_acc   = accuracy_score(y_val,   model.predict(X_val_scaled))
test_acc  = accuracy_score(y_test,  model.predict(X_test_scaled))

print(f"Train: {train_acc:.3f} | Val: {val_acc:.3f} | Test: {test_acc:.3f}")`,
        output: 'Train: 0.987 | Val: 0.976 | Test: 0.965',
        annotations: [
          {
            lines: [8, 9],
            label: { fr: 'Extraction X et y', ar: 'فصل المصفوفة X والمتجه y' },
            explanation: {
              fr: 'On charge un jeu de données médical réel (tumeurs bénignes / malignes). X contient les caractéristiques numériques mesurées ; y contient la classe cible 0 ou 1.',
              ar: 'نحمّل مجموعة بيانات طبية حقيقية (أورام حميدة/خبيثة). المصفوفة X تجمع كل الخصائص الرقمية، والمتجه y يحتوي على النتيجة 0 أو 1.',
            },
          },
          {
            lines: [12, 17],
            label: { fr: 'Double découpage stratifié 70 / 15 / 15', ar: 'تقسيم طبقي 70% / 15% / 15%' },
            explanation: {
              fr: 'On isole d’abord 30% dans X_temp, puis on le coupe en deux (15% Validation, 15% Test). stratify=y garantit la même proportion de classes dans chaque sous-ensemble, et random_state=42 rend l’expérience reproductible.',
              ar: 'أوّلاً نفصل 30% في متغير مؤقت X_temp، ثم نقسّمه لنصفين (15% للتحقّق و15% للاختبار). الخاصية stratify=y تحافظ على نفس نسبة الأصناف في كل مجموعة، و random_state=42 تجعل النتائج قابلة للتكرار دائماً.',
            },
          },
          {
            lines: [20, 23],
            label: { fr: 'Prévenir la fuite de données (data leakage)', ar: 'منع تسرّب البيانات (Data Leakage)' },
            explanation: {
              fr: 'Très important : on appelle fit_transform UNIQUEMENT sur X_train pour calculer la moyenne et l’écart-type. Sur Validation et Test, on utilise uniquement transform avec les statistiques du Train.',
              ar: 'نقطة جوهرية جداً: نستعمل fit_transform على X_train فقط لحساب المتوسط والانحراف المعياري. أما على الـ Validation والـ Test فنستعمل transform فقط حتى لا يطّلع النموذج على معلومات من بيانات الاختبار مسبقاً.',
            },
          },
          {
            lines: [26, 27],
            label: { fr: 'Apprentissage du modèle', ar: 'تدريب النموذج' },
            explanation: {
              fr: 'La méthode fit(X_train_scaled, y_train) ajuste les poids du modèle pour rapprocher ses prédictions ŷ des vraies étiquettes y.',
              ar: 'الدالة fit تقوم بتعليم النموذج وتعديل معاملاته الداخلية انطلاقاً من بيانات التدريب لإنتاج توقّعات قريبة من الحقيقة.',
            },
          },
          {
            lines: [29, 33],
            label: { fr: 'Diagnostiquer la généralisation', ar: 'مراقبة التعميم' },
            explanation: {
              fr: 'Des scores proches (Train 0.987, Val 0.976, Test 0.965) indiquent une bonne généralisation sans overfitting marqué.',
              ar: 'تقارب الدرجات الثلاث (0.987، 0.976، 0.965) يدلّ على أن النموذج تعلّم القاعدة بشكل ممتاز ويعمّم بكفاءة على البيانات الجديدة دون حفظ أعمى.',
            },
          },
        ],
      },
    },
  ],
};

import { CourseChapter } from '../types/course';

export const chapter3: CourseChapter = {
  id: 'chapitre-3',
  number: '03',
  shortTitle: {
    fr: 'SVM',
    ar: 'خوارزمية SVM',
  },
  title: {
    fr: 'Support Vector Machine (SVM) : marge maximale, C, noyaux et gamma',
    ar: 'آلة المتجهات الداعمة (SVM): الهامش الأقصى، C، النوى، و Gamma',
  },
  subtitle: {
    fr: 'Trouver l’hyperplan optimal qui sépare les classes avec la marge la plus large possible, même dans des espaces non linéaires et de grande dimension.',
    ar: 'البحث عن المستوى الفاصل الأمثل الذي يُبعد الفئات عن بعضها بأكبر هامش ممكن، حتى في البيانات المعقدة وغير الخطية.',
  },
  sourceLabel: 'Chapitre 3 · 10 diapositives · Année 2026–2027',
  instructor: 'Dr. Ing. Ones Sidhom · ISIMA Mahdia',
  overview: {
    fr: 'Le Support Vector Machine (SVM) est un algorithme supervisé redoutablement efficace en grande dimension — y compris lorsque le nombre de features dépasse le nombre d’échantillons. Ce chapitre explique la géométrie de l’hyperplan et des vecteurs de support, le passage du Hard Margin au Soft Margin (paramètre C), et l’astuce des noyaux (Linéaire, Polynomial, RBF) pilotée par gamma.',
    ar: 'خوارزمية SVM من أقوى خوارزميات التعلّم الموجّه خصوصاً عندما تكون عدد الخصائص كبيرة جداً (مثل الصور أو النصوص). يشرح هذا الفصل هندسة المستوى الفاصل (Hyperplan) والمتجهات الداعمة، الفرق بين الهامش الصارم (Hard Margin) والهامش المرن (Soft Margin) ودور المعامل C، وكيف نحلّ البيانات غير الخطية باستعمال النوى (Kernels) والمعامل Gamma.',
  },
  workflowLabels: [
    { fr: 'Hyperplan optimal', ar: 'المستوى الأمثل' },
    { fr: 'Marge maximale', ar: 'الهامش الأقصى' },
    { fr: 'Paramètre C', ar: 'المعامل C' },
    { fr: 'Noyaux & Gamma', ar: 'النوى و Gamma' },
  ],
  sections: [
    {
      id: 'ch3-principle',
      number: '3.1',
      title: {
        fr: 'Principe de base : hyperplan optimal, marge et vecteurs de support',
        ar: 'المبدأ الأساسي: المستوى الفاصل الأمثل، الهامش، والمتجهات الداعمة',
      },
      lead: {
        fr: 'Parmi toutes les droites capables de séparer deux classes, SVM choisit celle qui laisse le couloir de sécurité (la marge) le plus large possible.',
        ar: 'من بين عدد لا نهائي من الخطوط التي يمكنها فصل فئتين، يختار SVM الخط الذي يترك أوسع ممر أمان ممكن بين الفئتين.',
      },
      paragraphs: [
        {
          fr: 'Le Support Vector Machine (SVM) est un algorithme d’apprentissage supervisé utilisé pour la classification et la régression. Il excelle dans les espaces de grande dimension, notamment lorsque le nombre de dimensions dépasse le nombre d’échantillons (par exemple avec des descripteurs d’images HOG/LBP).',
          ar: 'آلة المتجهات الداعمة (SVM) هي خوارزمية تعلّم موجّه تُستخدم في التصنيف والانحدار. تتميّز بقوّتها الكبيرة في المساحات عالية الأبعاد، خاصةً عندما يكون عدد الخصائص أكبر من عدد الأمثلة (مثل بيانات الصور بعد استخراج HOG و LBP).',
        },
        {
          fr: 'La marge désigne la distance entre l’hyperplan de séparation (decision boundary) et les points les plus proches de chaque classe. Ces points critiques situés exactement au bord de la marge s’appellent les vecteurs de support (Support Vectors) : ce sont eux seuls qui soutiennent et définissent la position exacte de la frontière.',
          ar: 'الهامش (Marge) هو المسافة الفاصلة بين خط القرار (Hyperplan) وأقرب نقاط من كل فئة. هذه النقاط الحرجة الموجودة تماماً على حافة الممر تُسمّى المتجهات الداعمة (Support Vectors)، وهي وحدها التي تحدّد مكان وميل خط الفصل. لو تحرّكت نقطة بعيدة عن الهامش فلن يتغيّر الخط أبداً!',
        },
      ],
      formula: {
        label: { fr: 'Équation de l’hyperplan et largeur de marge', ar: 'معادلة المستوى الفاصل وعرض الهامش' },
        expression: 'w · x + b = 0     |     Marge totale = 2 / ||w||',
        variables: [
          { symbol: 'w', meaning: { fr: 'Vecteur normal perpendiculaire à l’hyperplan', ar: 'متجه عمودي يحدّد اتجاه المستوى الفاصل' } },
          { symbol: 'b', meaning: { fr: 'Biais qui décale la frontière par rapport à l’origine', ar: 'ثابت يحدّد إزاحة الخط عن نقطة الأصل' } },
          { symbol: '2 / ||w||', meaning: { fr: 'Maximiser la marge revient à minimiser la norme ||w||', ar: 'تعظيم الهامش يكافئ تصغير طول المتجه w' } },
        ],
      },
      diagram: {
        title: { fr: 'Rôle structurel des vecteurs de support', ar: 'العلاقة بين البيانات والهامش والقرار' },
        caption: { fr: 'Les observations éloignées ne déplacent pas la frontière ; seuls les vecteurs de support fixent l’hyperplan.', ar: 'النقاط البعيدة لا تؤثّر على القرار؛ فقط المتجهات الداعمة تثبّت خط الفصل.' },
        chart: `flowchart TD
    D["Données d'entraînement étiquetées"] --> P["Projection (noyau si non linéaire)"]
    P --> OPT["Maximiser la marge entre les deux classes"]
    OPT --> SV["Identifier les vecteurs de support"]
    SV --> H["Hyperplan optimal : w·x + b = 0"]
    H --> PRED["Nouveau point : signe(w·x + b)"]
    style OPT fill:#eef8f5,stroke:#0d7a5f,color:#0f2a40
    style SV fill:#fef6e7,stroke:#c27803,color:#0f2a40
    style H fill:#0f2a40,stroke:#0f2a40,color:#ffffff`,
      },
    },
    {
      id: 'ch3-margins-c',
      number: '3.2',
      title: {
        fr: 'Hard Margin, Soft Margin et rôle du paramètre C',
        ar: 'الهامش الصارم (Hard)، الهامش المرن (Soft)، ودور المعامل C',
      },
      lead: {
        fr: 'Dans les données réelles bruitées, tolérer quelques violations contrôlées dans la marge permet d’obtenir une frontière beaucoup plus robuste.',
        ar: 'في البيانات الحقيقية التي تحتوي على ضجيج، السماح بوجود بعض الأخطاء داخل الهامش يعطي نموذجاً أكثر قدرة على التعميم.',
      },
      paragraphs: [
        {
          fr: 'Le Hard Margin SVM exige que les données soient parfaitement séparables linéairement sans aucune erreur. En pratique, à cause du bruit, des valeurs aberrantes ou du chevauchement naturel des classes, cette contrainte stricte échoue ou produit une marge minuscule très fragile.',
          ar: 'الهامش الصارم (Hard Margin) يشترط فصل البيانات خطياً بنسبة 100% دون أي خطأ. لكن في الواقع (بسبب الضجيج وتداخل الفئات والقيم الشاذة)، هذا الشرط مستحيل غالباً أو يعطي هامشاً ضيقاً جداً وضعيفاً.',
        },
        {
          fr: 'Le Soft Margin SVM introduit donc une tolérance à l’erreur en autorisant certains points à pénétrer du mauvais côté de la marge, voire du mauvais côté de l’hyperplan (comme illustré dans le cours avec 0, 1, 2 ou 3 observations dans la marge).',
          ar: 'الهامش المرن (Soft Margin) يحلّ المشكلة عبر إدخال مرونة تسمح لبعض النقاط بالدخول داخل منطقة الهامش أو حتى عبور خط الفصل إلى الجهة الأخرى من أجل الحصول على هامش عام أوسع وأكثر أماناً.',
        },
        {
          fr: 'L’hyperparamètre C contrôle directement ce compromis entre la largeur de la marge et la pénalité d’erreur. Un petit C (ex : 0,01 ou 0,1) tolère davantage d’erreurs pour élargir la marge et éviter le surapprentissage sur des données bruitées. Un grand C (ex : 10 ou 100) pénalise sévèrement chaque erreur, rendant le modèle plus rigide. La valeur par défaut courante est C = 1.',
          ar: 'المعامل C هو الذي يوازن بين «عرض الهامش» و«عدد الأخطاء». قيمة C صغيرة (مثل 0.01 أو 0.1) تعطي نموذجاً مرناً يتسامح مع بعض الأخطاء لتفادي الـ Overfitting. أما قيمة C كبيرة (مثل 10 أو 100) فتعاقب الأخطاء بقسوة وتجعل النموذج صارماً جداً. القيمة الافتراضية الشائعة هي C = 1.',
        },
      ],
      table: {
        title: { fr: 'Effet du paramètre C sur le Soft Margin SVM', ar: 'تأثير قيمة المعامل C على سلوك النموذج' },
        headers: [
          { fr: 'Valeur de C', ar: 'قيمة C' },
          { fr: 'Tolérance aux erreurs', ar: 'التسامح مع الأخطاء' },
          { fr: 'Largeur de la marge', ar: 'عرض الهامش' },
          { fr: 'Comportement typique', ar: 'السلوك والنتيجة' },
        ],
        rows: [
          [{ fr: 'Petite (ex : 0,01 ; 0,1)', ar: 'صغيرة (0.01 أو 0.1)' }, { fr: 'Élevée', ar: 'مرتفع' }, { fr: 'Marge plus large', ar: 'هامش أوسع' }, { fr: 'Modèle souple, idéal pour données bruitées', ar: 'مرن، يمنع الـ Overfitting مع البيانات المشوّشة' }],
          [{ fr: 'Moyenne (défaut : 1)', ar: 'متوسطة (الافتراضي: 1)' }, { fr: 'Équilibrée', ar: 'متوازن' }, { fr: 'Compromis', ar: 'متوازن' }, { fr: 'Bon point de départ expérimental', ar: 'نقطة انطلاق قياسية ممتازة' }],
          [{ fr: 'Grande (ex : 10 ; 100)', ar: 'كبيرة (10 أو 100)' }, { fr: 'Faible', ar: 'ضعيف جداً' }, { fr: 'Marge plus étroite', ar: 'هامش أضيق' }, { fr: 'Modèle rigide, peu d’erreurs train, risque d’overfitting', ar: 'صارم، يقلل أخطاء التدريب مع خطر Overfitting' }],
        ],
      },
    },
    {
      id: 'ch3-kernels',
      number: '3.3',
      title: {
        fr: 'Données non linéaires, noyaux (Kernels) et paramètre Gamma (γ)',
        ar: 'البيانات غير الخطية، دالة النواة (Kernel)، والمعامل Gamma (γ)',
      },
      lead: {
        fr: 'Lorsqu’aucune droite ne sépare les classes, l’astuce du noyau projette implicitement les données dans un espace de dimension supérieure où elles deviennent linéairement séparables.',
        ar: 'عندما يستحيل فصل البيانات بخط مستقيم، تنقلها النواة (Kernel) إلى بُعد أعلى حيث يمكن فصلها بمستوى مستقيم بسيط.',
      },
      paragraphs: [
        {
          fr: 'Imaginez des points rouges entourés par des points bleus sur un axe 1D ou en cercle dans un plan 2D : aucune droite ne peut les séparer. En ajoutant une nouvelle coordonnée (par exemple y = x² en 1D→2D, ou en élevant vers 3D), les points rouges et bleus se retrouvent à des hauteurs différentes : un simple plan plat suffit alors à les séparer !',
          ar: 'تخيّل نقاطاً حمراء في الوسط محاطة بنقاط زرقاء على شكل دائرة (2D): مستحيل فصلها بخط مستقيم. لكن إذا رفعنا البيانات إلى بُعد ثالث (3D) مثلاً عبر إضافة محور جديد يمثّل المسافة عن المركز، سترتفع النقاط الحمراء للأعلى بينما تبقى الزرقاء في الأسفل، عندها يكفي مستوى مسطّح بسيط للفصل بينهما بدقة تامة!',
        },
        {
          fr: 'Les trois noyaux les plus utilisés dans SVM sont : le noyau Linéaire (données déjà séparables par une droite), le noyau Polynomial de degré d (relations en cercle ou parabole), et le noyau RBF (Radial Basis Function / Gaussien) pour des frontières complexes en spirale ou en clusters imbriqués.',
          ar: 'أشهر 3 نوى (Kernels) في SVM هي: النواة الخطية (Linear — للبيانات القابلة للفصل بمستقيم)، النواة كثيرة الحدود (Polynomial بدرجة d — للأشكال المنحنية كالدائرة أو القطع المكافئ)، والنواة الشعاعية الغاوسية (RBF — للأشكال المعقدة جداً كالحلزونات والتجمعات المتداخلة).',
        },
        {
          fr: 'Dans le noyau RBF, l’hyperparamètre Gamma (γ) contrôle la portée d’influence de chaque exemple d’entraînement. Un petit gamma (ex : 0,01) donne une grande portée d’influence → frontière lisse et régulière. Un grand gamma (ex : 10) restreint l’influence à une toute petite zone autour de chaque point → modèle très flexible avec risque d’overfitting. L’option gamma="scale" calcule automatiquement une valeur normalisée équilibrée à partir de la variance des données.',
          ar: 'في النواة RBF، يتحكّم المعامل Gamma (γ) في مدى تأثير كل نقطة تدريب. قيمة γ صغيرة (مثل 0.01) تعني أن كل نقطة تؤثّر على مساحة واسعة ← حد فصل أملس وبسيط. أمّا قيمة γ كبيرة (مثل 10) فتعني أن كل نقطة تؤثّر فقط حول نفسها ← حد متعرّج جداً قد يسقط في فخ الـ Overfitting. الخيار gamma="scale" يحسب قيمة متوازنة تلقائياً من تباين البيانات.',
        },
      ],
      formula: {
        label: { fr: 'Les 3 noyaux standards de SVM', ar: 'معادلات النوى الثلاث الأكثر استخداماً' },
        expression: 'Linéaire : x · x′   |   Poly : (γ·x·x′ + r)^d   |   RBF : exp(−γ · ||x − x′||²)',
      },
      visualId: 'svm-sandbox',
      table: {
        title: { fr: 'Influence du paramètre Gamma (γ) avec un noyau RBF', ar: 'تأثير قيمة المعامل Gamma (γ) مع النواة RBF' },
        headers: [
          { fr: 'Valeur de γ', ar: 'قيمة γ' },
          { fr: 'Portée d’influence', ar: 'نطاق تأثير كل نقطة' },
          { fr: 'Forme de la frontière', ar: 'شكل حد القرار' },
        ],
        rows: [
          [{ fr: 'Petite (ex : 0,01)', ar: 'صغيرة (0.01)' }, { fr: 'Large région autour du point', ar: 'مساحة واسعة' }, { fr: 'Modèle plus lisse et simple', ar: 'أملس وأكثر عمومية' }],
          [{ fr: 'Automatique ("scale")', ar: 'تلقائية ("scale")' }, { fr: 'Normalisée selon les données', ar: 'متوازنة تلقائياً حسب البيانات' }, { fr: 'Bon équilibre complexité / stabilité', ar: 'توازن ممتاز بين الدقة والاستقرار' }],
          [{ fr: 'Grande (ex : 10)', ar: 'كبيرة (10)' }, { fr: 'Très petite région locale', ar: 'منطقة صغيرة جداً حول النقطة' }, { fr: 'Très flexible, risque élevé d’overfitting', ar: 'معقد ومتعرّج، خطر Overfitting' }],
        ],
      },
      code: {
        id: 'code-ch3-svm',
        filename: 'svm_kernels_and_c_gamma.py',
        title: {
          fr: 'Implémentation SVM complète avec scikit-learn',
          ar: 'كود Python كامل لخوارزمية SVM (خطي، Polynomial، و RBF)',
        },
        subtitle: {
          fr: 'Mise à l’échelle obligatoire avec StandardScaler, comparaison des noyaux et inspection des vecteurs de support.',
          ar: 'توحيد المقاييس الضروري لـ SVM، مقارنة النوى الثلاث، واستخراج عدد المتجهات الداعمة.',
        },
        code: `from sklearn.datasets import make_moons
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

# 1. Jeu de données non linéairement séparable (2 lunes imbriquées)
X, y = make_moons(n_samples=300, noise=0.20, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

# 2. Comparaison des trois noyaux du cours
configs = [
    ("Linéaire",    SVC(kernel="linear", C=1.0)),
    ("Polynomial",  SVC(kernel="poly", degree=3, C=1.0, gamma="scale")),
    ("RBF souple",  SVC(kernel="rbf", C=0.5, gamma="scale")),
    ("RBF rigide",  SVC(kernel="rbf", C=100.0, gamma=10.0)),
]

for name, clf in configs:
    pipe = make_pipeline(StandardScaler(), clf)
    pipe.fit(X_train, y_train)
    n_sv = len(pipe.named_steps["svc"].support_vectors_)
    print(f"{name:12s} | Test Acc: {pipe.score(X_test, y_test):.3f} | SV: {n_sv}")`,
        output: 'Linéaire     | Test Acc: 0.867 | SV: 64\nPolynomial   | Test Acc: 0.893 | SV: 78\nRBF souple   | Test Acc: 0.960 | SV: 58\nRBF rigide   | Test Acc: 0.880 | SV: 121',
        annotations: [
          {
            lines: [8, 11],
            label: { fr: 'Données non linéaires bruitées', ar: 'بيانات غير خطية تحتوي ضجيجاً' },
            explanation: {
              fr: 'make_moons génère deux classes en forme de croissants imbriqués avec un bruit de 0.20 : un bon terrain pour observer les différences entre les noyaux.',
              ar: 'الدالة make_moons تولّد فئتين متداخلتين على شكل هلالين مع نسبة ضجيج 0.20 لتوضيح الفرق بين النوى.',
            },
          },
          {
            lines: [14, 19],
            label: { fr: 'Paramètres kernel, C, degree et gamma', ar: 'إعداد النوى، C، degree، و gamma' },
            explanation: {
              fr: 'On teste le noyau linéaire, le noyau polynomial de degré 3, un RBF équilibré (C=0.5, gamma="scale") et un RBF sur-contraint (C=100, gamma=10) qui mémorise le bruit.',
              ar: 'نقارن بين النواة الخطية، Polynomial من الدرجة 3، نواة RBF متوازنة (C=0.5, gamma="scale")، ونواة RBF صارمة جداً (C=100, gamma=10) تقع في فخ الـ Overfitting.',
            },
          },
          {
            lines: [22, 23],
            label: { fr: 'Scaling indispensable avant SVM', ar: 'توحيد المقاييس إلزامي مع SVM' },
            explanation: {
              fr: 'Comme SVM maximise une distance géométrique (la marge) et utilise des distances dans RBF, StandardScaler est indispensable avant SVC.',
              ar: 'بما أن SVM يعتمد على حساب مسافات هندسية لحساب الهامش والنواة RBF، فاستعمال StandardScaler قبله ضروري جداً للحصول على نتائج صحيحة.',
            },
          },
          {
            lines: [24, 25],
            label: { fr: 'Vecteurs de support et surapprentissage', ar: 'مراقبة المتجهات الداعمة' },
            explanation: {
              fr: 'pipe.named_steps["svc"].support_vectors_ donne les points critiques. Le RBF rigide (C=100, gamma=10) utilise presque deux fois plus de vecteurs de support (121) et perd en précision test (0.880 contre 0.960) : symptôme typique d’overfitting.',
              ar: 'الخاصية support_vectors_ تُظهر النقاط الحرجة الداعمة للحد. لاحظ أن RBF الصارم احتاج 121 متجهاً داعماً وهبطت دقته إلى 0.880 مقارنة بـ 0.960 للنموذج المتوازن: علامة واضحة على الـ Overfitting.',
            },
          },
        ],
      },
    },
  ],
};

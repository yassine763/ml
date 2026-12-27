import { CourseChapter } from '../types/course';

export const chapter2: CourseChapter = {
  id: 'chapitre-2',
  number: '02',
  shortTitle: {
    fr: 'k-Nearest Neighbors',
    ar: 'خوارزمية k-NN',
  },
  title: {
    fr: 'k-Nearest Neighbors (k-NN) : distance, voisinage et normalisation',
    ar: 'خوارزمية الجيران الأقرب (k-NN): المسافات، التصويت، والتطبيع',
  },
  subtitle: {
    fr: 'Maîtriser un algorithme d’apprentissage supervisé intuitif et non paramétrique fondé sur la proximité entre observations.',
    ar: 'إتقان خوارزمية تعلّم موجّه بديهية وبسيطة تعتمد على مبدأ القرب والمسافة بين البيانات.',
  },
  sourceLabel: 'Chapitre 2 · 23 diapositives · Année 2026–2027',
  instructor: 'Dr. Ing. Ones Sidhom · ISIMA Mahdia',
  overview: {
    fr: '« Dis-moi qui sont tes voisins, je te dirai qui tu es… » : k-NN classe ou estime une nouvelle observation en cherchant directement les k exemples les plus proches dans les données d’entraînement. Ce chapitre détaille son algorithme, les fonctions de distance, l’effet de k, le vote pondéré, l’importance critique du scaling (Min-Max / Z-score), la régression et le coût de calcul.',
    ar: '«قل لي من هم جيرانك أقل لك من أنت…»: هذا هو جوهر خوارزمية k-NN. لتصنيف أي نقطة جديدة، تحسب المسافة بينها وبين كل النقاط المعروفة، تختار أقرب k جيران، ثم تأخذ الصنف الأغلبي (أو المتوسط في الانحدار). يغطي هذا الفصل كل التفاصيل: المسافات، تأثير k، التصويت الموزون، ضرورة توحيد المقاييس (Scaling)، والتكلفة الحسابية.',
  },
  workflowLabels: [
    { fr: 'Distance', ar: 'المسافة' },
    { fr: 'Neighbors (k)', ar: 'الجيران (k)' },
    { fr: 'Vote / Moyenne', ar: 'التصويت / المتوسط' },
    { fr: 'Prediction', ar: 'التوقّع' },
  ],
  sections: [
    {
      id: 'ch2-definition',
      number: '2.1',
      title: {
        fr: 'Principe fondamental et propriétés de k-NN',
        ar: 'المبدأ الأساسي وخصائص خوارزمية k-NN',
      },
      lead: {
        fr: 'Des observations proches dans l’espace des caractéristiques ont généralement des comportements similaires.',
        ar: 'النقاط المتقاربة في فضاء الخصائص تملك عادةً نفس السلوك أو نفس الصنف.',
      },
      paragraphs: [
        {
          fr: 'k-NN (k plus proches voisins) est un algorithme d’apprentissage supervisé utilisable aussi bien en classification qu’en régression. Contrairement à une régression linéaire qui apprend une équation globale, k-NN conserve directement les données d’entraînement comme base de référence.',
          ar: 'خوارزمية k-NN هي خوارزمية تعلّم موجّه تصلح للتصنيف (Classification) وللانحدار (Régression) معاً. على عكس النماذج التي تبحث عن معادلة رياضية ثابتة، تحتفظ k-NN بالبيانات الأصلية مباشرة وتستخدمها كمرجع عند كل توقّع جديد.',
        },
      ],
      bulletPoints: [
        {
          fr: 'Non paramétrique : il ne suppose aucune forme mathématique prédéfinie de la frontière de décision.',
          ar: 'غير معلمي (Non paramétrique): لا يفترض شكلاً رياضياً مسبقاً للبيانات أو لخط الفصل.',
        },
        {
          fr: 'Instance-based learning : les données d’entraînement elles-mêmes servent directement de référence.',
          ar: 'تعلّم قائم على الحالات (Instance-based): البيانات المخزنة هي المرجع المباشر للمقارنة.',
        },
        {
          fr: 'Lazy learning : aucun modèle explicite n’est construit pendant la phase d’entraînement ; tout le calcul est différé à la prédiction.',
          ar: 'تعلّم كسول (Lazy learning): لا توجد معادلة تُحسب أثناء التدريب؛ الخوارزمية تخزّن البيانات فقط وتؤجّل الحساب إلى وقت التوقّع.',
        },
        {
          fr: 'Sensibilité forte : ses performances dépendent directement du choix de la distance et de l’échelle des features.',
          ar: 'حساسية كبيرة للمقياس: جودة النتائج تتوقف بشدة على اختيار دالة المسافة وتوحيد مقاييس الخصائص (Scaling).',
        },
      ],
      diagram: {
        title: { fr: 'Les 5 étapes de la classification par voisinage', ar: 'المراحل الخمس لخوارزمية k-NN' },
        caption: { fr: 'Pipeline séquentiel déclenché pour chaque nouvelle instance à prédire.', ar: 'خطوات التنفيذ عند وصول نقطة جديدة نريد معرفة صنفها.' },
        chart: `flowchart LR
    A["1. Choisir K"] --> B["2. Calculer les distances aux points connus"]
    B --> C["3. Sélectionner les K plus proches voisins"]
    C --> D["4. Compter les votes de chaque classe"]
    D --> E["5. Attribuer la classe majoritaire"]
    style A fill:#eef4f8,stroke:#1e5f8a,color:#0f2a40
    style B fill:#eef4f8,stroke:#1e5f8a,color:#0f2a40
    style C fill:#eef8f5,stroke:#0d7a5f,color:#0f2a40
    style D fill:#eef8f5,stroke:#0d7a5f,color:#0f2a40
    style E fill:#0f2a40,stroke:#0f2a40,color:#ffffff`,
      },
    },
    {
      id: 'ch2-distances',
      number: '2.2',
      title: {
        fr: 'Calcul de similarité et fonctions de distance',
        ar: 'حساب التشابه ودوال المسافة',
      },
      lead: {
        fr: 'Plus deux points sont proches selon une distance choisie, plus ils sont considérés comme similaires.',
        ar: 'كلّما صغرت المسافة بين نقطتين، زاد التشابه بينهما، والعكس صحيح.',
      },
      paragraphs: [
        {
          fr: 'Le cours mentionne cinq fonctions de distance principales : la distance Euclidienne (ligne droite, la plus courante), la distance de Manhattan (somme des écarts absolus le long des axes), la distance de Minkowski (généralisation des deux précédentes via un paramètre p), ainsi que les distances de Jaccard et de Hamming (adaptées aux données binaires, ensembles ou chaînes).',
          ar: 'يتناول الدرس خمس دوال رئيسية لحساب المسافة: المسافة الإقليدية (Euclidienne — الخط المستقيم)، مسافة مانهاتن (Manhattan — مجموع الفروق المطلقة على المحاور)، مسافة مينكوفسكي (Minkowski — الصيغة المعمّمة)، بالإضافة إلى مسافتي جاكارد (Jaccard) وهامنغ (Hamming) المخصصتين للبيانات الثنائية أو النصية.',
        },
      ],
      formula: {
        label: { fr: '1. Distance Euclidienne (norme L2)', ar: '1. المسافة الإقليدية (Euclidienne)' },
        expression: 'd(X, Y) = √( Σ_{i=1..n} (y_i − x_i)² )',
        variables: [
          { symbol: 'Usage idéal', meaning: { fr: 'Variables numériques continues, échelles comparables, peu de valeurs aberrantes.', ar: 'متغيرات رقمية مستمرة، بمقاييس متقاربة، وقليلة القيم الشاذة (Outliers).' } },
        ],
      },
      secondaryFormula: {
        label: { fr: '2. Distance de Manhattan (norme L1)', ar: '2. مسافة مانهاتن (Manhattan)' },
        expression: 'd_M(p, q) = Σ_{i=1..n} |p_i − q_i|',
        variables: [
          { symbol: 'Usage idéal', meaning: { fr: 'Données discrètes/catégorielles, déplacements le long des axes, espaces de grande dimension.', ar: 'بيانات متقطعة أو في فضاءات عالية الأبعاد (Grande dimension) حيث تكون الفروق المطلقة أكثر استقراراً.' } },
        ],
      },
      example: {
        title: { fr: 'Deux calculs détaillés de distance euclidienne', ar: 'تطبيقان عدديان مفصّلان للمسافة الإقليدية' },
        body: {
          fr: 'Application directe de la formule sur deux couples de points issus du cours.',
          ar: 'تطبيق مباشر للصيغة على نقطتين من الدرس خطوة بخطوة:',
        },
        steps: [
          {
            fr: 'Exemple 1 — A = (2, 3) et B = (5, 7) : d(A, B) = √((5−2)² + (7−3)²) = √(9 + 16) = √25 = 5.',
            ar: 'المثال الأول — A = (2, 3) و B = (5, 7): الفرق الأول 3 ومربعه 9، الفرق الثاني 4 ومربعه 16، مجموعهما 25 وجذره يساوي 5.',
          },
          {
            fr: 'Exemple 2 — A = (1, 1) et B = (5, 4) : (5−1)² = 16, (4−1)² = 9 → d(A, B) = √(16 + 9) = √25 = 5.',
            ar: 'المثال الثاني — A = (1, 1) و B = (5, 4): مربع الفرق في x1 هو (5−1)² = 16، وفي x2 هو (4−1)² = 9 ← d(A, B) = √(16 + 9) = 5.',
          },
        ],
        result: {
          fr: 'Règle d’interprétation : plus d(A, B) est faible, plus A et B sont proches dans l’espace des features.',
          ar: 'الخلاصة: كلما اقتربت المسافة من 0، كانت النقطتان أكثر تشابهاً.',
        },
      },
    },
    {
      id: 'ch2-effect-k',
      number: '2.3',
      title: {
        fr: 'Le rôle du paramètre k et le vote pondéré',
        ar: 'تأثير المعامل k والتصويت الموزون (Vote pondéré)',
      },
      lead: {
        fr: 'Changer la valeur de k modifie la taille du voisinage examiné et peut inverser complètement la classe prédite.',
        ar: 'تغيير قيمة k يغيّر حجم الدائرة التي ننظر داخلها، وقد يغيّر النتيجة النهائية تماماً.',
      },
      paragraphs: [
        {
          fr: 'Dans l’exemple visuel du cours, le même point orange change de prédiction selon k : avec k = 1, son seul plus proche voisin est vert → classe verte. Avec k = 3, on trouve 2 verts et 1 bleu → classe verte. Avec k = 5, le voisinage s’élargit et compte 3 bleus contre 2 verts → la classe bascule vers bleue !',
          ar: 'في مثال الدرس، نفس النقطة الجديدة تتبدّل نتيجتها حسب k: عند k=1 أقرب جار واحد أخضر ← النتيجة خضراء. عند k=3 لدينا 2 أخضر و1 أزرق ← تبقى خضراء. عند k=5 يتوسّع النطاق فيصبح لدينا 3 أزرق و2 أخضر ← تتبدّل النتيجة إلى زرقاء!',
        },
        {
          fr: 'Un k trop petit (ex : k = 1) rend la décision très locale, sensible au bruit et produit une frontière irrégulière (risque d’overfitting). Un k trop grand lisse excessivement la frontière et risque d’ignorer de vraies structures locales (risque d’underfitting). Un k intermédiaire (souvent impair en binaire pour éviter les égalités) offre le meilleur compromis.',
          ar: 'قيمة k صغيرة جداً (مثل k=1) تعطي قراراً حساساً جداً للضجيج والنقاط الشاذة (خطر Overfitting). أما قيمة k كبيرة جداً فتمحو التفاصيل المحلية (خطر Underfitting). اختيار قيمة متوسطة (وغالباً فردية لتجنّب التعادل) يعطي أفضل توازن.',
        },
        {
          fr: 'Il est également possible de pondérer le vote par l’inverse de la distance (w = 1 / distance) afin qu’un voisin très proche ait beaucoup plus d’influence qu’un voisin lointain. Dans l’exemple du cours : A (d=0,10, Maligne) reçoit un poids de 10 ; B (d=0,45, Bénigne) un poids de 2,2 ; C (d=0,50, Bénigne) un poids de 2 ; D (d=0,80, Bénigne) un poids de 1,25. Même avec 3 votes Bénigne contre 1 vote Maligne, le poids total Maligne (10) surpasse largement Bénigne (5,45) !',
          ar: 'بدلاً من إعطاء كل جار نفس القوة، يمكننا استعمال التصويت الموزون (weights="distance") حيث يكون وزن كل جار متناسباً مع 1/المسافة. في مثال الدرس: الجار A (Maligne) قريب جداً (d=0.10) فوزنه 10، بينما B و C و D (Bénigne) أبعد فأوزانهم 2.2 و 2 و 1.25. رغم أن الأغلبية العددية تقول Bénigne (3 ضد 1)، إلّا أن مجموع الأوزان يعطي الفوز لـ Maligne (10 مقابل 5.45)!',
        },
      ],
      visualId: 'knn-sandbox',
    },
    {
      id: 'ch2-scaling',
      number: '2.4',
      title: {
        fr: 'Normalisation Min-Max et Standardisation Z-score',
        ar: 'توحيد المقاييس: التطبيع Min-Max والمعايرة Z-score',
      },
      lead: {
        fr: 'Parce que k-NN calcule directement des distances numériques, une feature à grande échelle (comme le revenu) écrase totalement une feature à petite échelle (comme l’âge).',
        ar: 'بما أن k-NN تعتمد كلياً على حساب المسافة، فإن أي خاصية بأرقام كبيرة (مثل الدخل الشهري) ستسيطر تماماً وتُلغي تأثير خاصية بأرقام صغيرة (مثل العمر).',
      },
      paragraphs: [
        {
          fr: 'Deux techniques principales ramènent les features sur des ordres de grandeur comparables. La normalisation Min-Max projette toutes les valeurs dans l’intervalle [0, 1], mais reste sensible aux valeurs aberrantes extrêmes. La standardisation Z-score centre les données autour d’une moyenne de 0 avec un écart-type de 1 (sans borner l’intervalle).',
          ar: 'لدينا طريقتان أساسيتان لمعالجة هذه المشكلة: التطبيع Min-Max الذي يحصر كل القيم بين 0 و 1 (لكنه حساس للقيم الشاذة الكبيرة)، والمعايرة Z-score التي تجعل المتوسط قريباً من 0 والانحراف المعياري قريباً من 1 دون حدود صارمة.',
        },
        {
          fr: 'Attention à la nuance essentielle du cours : mettre les features à l’échelle ne transforme pas une mauvaise feature en bonne feature ; cela rend simplement leur comparaison numérique équilibrée et honnête.',
          ar: 'ملاحظة مهمة من الدرس: توحيد المقاييس (Scaling) لا يصلح خصائص غير مفيدة أصلاً، بل يجعل المقارنة الرقمية بينها عادلة ومتوازنة.',
        },
      ],
      formula: {
        label: { fr: 'Normalisation Min-Max → intervalle [0, 1]', ar: 'التطبيع Min-Max (المجال [0, 1])' },
        expression: "x' = (x − x_min) / (x_max − x_min)",
      },
      secondaryFormula: {
        label: { fr: 'Standardisation Z-score → μ = 0, σ = 1', ar: 'المعايرة Z-score (متوسط 0 وانحراف معياري 1)' },
        expression: "x' = (x − μ) / σ",
        variables: [
          { symbol: 'μ', meaning: { fr: 'Moyenne de la feature (calculée sur le Train)', ar: 'متوسط الخاصية (يُحسب من بيانات Train فقط)' } },
          { symbol: 'σ', meaning: { fr: 'Écart-type (dispersion autour de la moyenne)', ar: 'الانحراف المعياري (مقياس تشتّت القيم حول المتوسط)' } },
        ],
      },
      visualId: 'scaling-compare',
    },
    {
      id: 'ch2-regression-cost',
      number: '2.5',
      title: {
        fr: 'k-NN en régression, avantages, limites et accélération spatiale',
        ar: 'k-NN في الانحدار، المزايا، الحدود، وتسريع البحث',
      },
      lead: {
        fr: 'En classification on vote ; en régression on calcule la moyenne des valeurs numériques des k voisins.',
        ar: 'في التصنيف نصوّت للأغلبية، أمّا في الانحدار فنحسب متوسط قيم الجيران الأقرب.',
      },
      paragraphs: [
        {
          fr: 'Pour estimer le prix d’une maison avec k = 3, si les 3 voisins les plus proches (distances 0,15 ; 0,28 ; 0,34) ont des prix de 180, 190 et 200 (milliers de DT), la prédiction vaut simplement (180 + 190 + 200) / 3 = 190.',
          ar: 'مثال من الدرس: لتقدير سعر منزل باستعمال k = 3، إذا كانت أسعار أقرب 3 منازل هي 180 و 190 و 200، فإن السعر المتوقّع هو المتوسط الحسابي: (180 + 190 + 200) / 3 = 190.',
        },
        {
          fr: 'Sur le plan computationnel, l’entraînement de k-NN est presque instantané (simple stockage du dataset), mais la prédiction devient coûteuse dès que le dataset grandit (calcul de la distance vers tous les exemples) et la mémoire requise peut être importante. Pour accélérer la recherche de voisins, on utilise des index spatiaux comme KD-tree, Ball-tree ou des méthodes Approximate NN — tout en gardant à l’esprit que ces structures accélèrent le calcul sans jamais corriger une mauvaise représentation des features.',
          ar: 'من ناحية الأداء الحسابي: وقت التدريب في k-NN ضئيل جداً (مجرّد حفظ البيانات)، لكن وقت التوقّع يكون مكلفاً في قواعد البيانات الضخمة لأن الخوارزمية تحسب المسافة مع كل الأمثلة. لتسريع البحث نستعمل هياكل فهرسة مكانية مثل KD-tree و Ball-tree أو البحث التقريبي (Approximate NN)، علماً أن هذه التقنيات تسرّع الحساب فقط ولا تصلح ضعف جودة الخصائص.',
        },
      ],
      table: {
        title: { fr: 'Bilan : Avantages, Limites et Coût de k-NN', ar: 'خلاصة: مزايا وحدود وتكلفة k-NN' },
        headers: [
          { fr: 'Catégorie', ar: 'الجانب' },
          { fr: 'Point clé', ar: 'النقطة الأساسية' },
          { fr: 'Impact concret', ar: 'الأثر العملي' },
        ],
        rows: [
          [{ fr: 'Avantage', ar: 'ميزة' }, { fr: 'Simple, intuitif & non paramétrique', ar: 'بسيط وبديهي وغير معلمي' }, { fr: 'Excellente baseline rapide à expliquer et tester', ar: 'ممتاز كنموذج أولي للمقارنة' }],
          [{ fr: 'Limite', ar: 'محدودية' }, { fr: 'Scaling oublié ou variables inutiles', ar: 'نسيان توحيد المقاييس أو خصائص غير مهمة' }, { fr: 'Une feature domine ou introduit du bruit dans le voisinage', ar: 'تحيّز المسافات وانهيار الدقة' }],
          [{ fr: 'Limite', ar: 'محدودية' }, { fr: 'Grande dimension (fléau de la dimension)', ar: 'أبعاد كثيرة جداً' }, { fr: 'La notion de proximité devient moins informative', ar: 'المسافات تصبح متقاربة وأقل دلالة' }],
          [{ fr: 'Coût', ar: 'تكلفة' }, { fr: 'Prédiction & mémoire', ar: 'التوقّع والذاكرة' }, { fr: 'Dataset entier conservé et parcouru à chaque prédiction', ar: 'بطء عند التوقّع مع البيانات الضخمة' }],
        ],
      },
      code: {
        id: 'code-ch2-knn',
        filename: 'knn_classification_and_scratch.py',
        title: {
          fr: 'k-NN avec scikit-learn et calcul manuel pondéré',
          ar: 'كود Python لخوارزمية k-NN: مكتبة scikit-learn + تطبيق يدوي',
        },
        subtitle: {
          fr: 'Comparaison entre un Pipeline normalisé scikit-learn (vote uniforme vs pondéré 1/d) et la formule exacte de la distance euclidienne.',
          ar: 'تطبيق عملي يشمل توحيد المقاييس، المقارنة بين التصويت العادي والموزون، وحساب المسافة يدوياً.',
        },
        code: `import numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler, MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier, KNeighborsRegressor

# 1. Exemple manuel : distance euclidienne et poids 1/distance
A = np.array([1.0, 1.0])
B = np.array([5.0, 4.0])
dist_eucl = np.sqrt(np.sum((B - A) ** 2))        # 5.0
dist_manh = np.sum(np.abs(B - A))                 # 7.0
print(f"Euclidienne: {dist_eucl:.2f} | Manhattan: {dist_manh:.2f}")

# 2. Jeu de données (âge, revenu) -> classe (0: Bénigne/Non, 1: Maligne/Oui)
X_train = np.array([[25, 20000], [35, 26000], [52, 65000], [60, 82000]])
y_train = np.array([0, 0, 1, 1])

# 3. Pipeline sûr : StandardScaler + k-NN pondéré par 1/distance
knn_clf = make_pipeline(
    MinMaxScaler(),
    KNeighborsClassifier(
        n_neighbors=3,
        metric="euclidean",   # ou "manhattan"
        weights="distance"    # poids proportionnel à 1 / distance
    )
)
knn_clf.fit(X_train, y_train)
pred = knn_clf.predict(np.array([[30, 24000]]))
print("Classe prédite:", pred[0])

# 4. Variante régression : moyenne des prix des k=3 voisins
y_prix = np.array([180, 190, 200, 320])
knn_reg = make_pipeline(StandardScaler(), KNeighborsRegressor(n_neighbors=3))
knn_reg.fit(X_train, y_prix)
print("Prix estimé:", knn_reg.predict(np.array([[30, 24000]]))[0])`,
        output: 'Euclidienne: 5.00 | Manhattan: 7.00\nClasse prédite: 0\nPrix estimé: 190.0',
        annotations: [
          {
            lines: [7, 11],
            label: { fr: 'Formules vectorisées Euclidienne & Manhattan', ar: 'حساب المسافتين الإقليدية ومانهاتن' },
            explanation: {
              fr: 'NumPy calcule directement les deux distances du cours entre A(1,1) et B(5,4) : √(16+9) = 5.0 et |4|+|3| = 7.0.',
              ar: 'مكتبة NumPy تحسب المسافتين مباشرة على مثالي الدرس: الإقليدية تساوي 5.0 ومانهاتن تساوي 7.0.',
            },
          },
          {
            lines: [18, 25],
            label: { fr: 'make_pipeline + MinMaxScaler', ar: 'دمج التطبيع مع النموذج داخل Pipeline' },
            explanation: {
              fr: 'Enchaîner MinMaxScaler et KNeighborsClassifier garantit que les nouvelles données passent exactement par le même scaling que le Train sans aucun oubli.',
              ar: 'استعمال make_pipeline يضمن تطبيق نفس عملية التطبيع (MinMaxScaler) تلقائياً على بيانات التدريب وأي نقطة جديدة عند التوقّع دون أخطاء.',
            },
          },
          {
            lines: [21, 24],
            label: { fr: 'Hyperparamètres k, metric et weights', ar: 'ضبط الإعدادات: k، نوع المسافة، والوزن' },
            explanation: {
              fr: 'n_neighbors fixe k, metric choisit la distance ("euclidean" ou "manhattan") et weights="distance" active le vote pondéré proportionnel à 1/distance.',
              ar: 'المعامل n_neighbors يحدّد عدد الجيران k، و metric يختار المسافة، و weights="distance" يفعّل التصويت الموزون بـ 1/المسافة.',
            },
          },
          {
            lines: [31, 34],
            label: { fr: 'KNeighborsRegressor', ar: 'استعمال k-NN للانحدار' },
            explanation: {
              fr: 'Au lieu d’un vote majoritaire, le régresseur retourne la moyenne des valeurs cibles des 3 voisins les plus proches : (180+190+200)/3 = 190.',
              ar: 'بدلاً من التصويت على صنف، يُرجع الكائن KNeighborsRegressor متوسط القيم العددية لأقرب 3 جيران: (180+190+200)/3 = 190.',
            },
          },
        ],
      },
    },
  ],
};

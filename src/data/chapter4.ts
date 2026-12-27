import { CourseChapter } from '../types/course';

export const chapter4: CourseChapter = {
  id: 'chapitre-4',
  number: '04',
  shortTitle: {
    fr: 'HOG & LBP',
    ar: 'HOG و LBP',
  },
  title: {
    fr: 'Reconnaissance de forme : descripteurs visuels HOG et LBP',
    ar: 'التعرّف على الأشكال والصور: الواصفات البصرية HOG و LBP',
  },
  subtitle: {
    fr: 'Transformer une image brute de pixels en un vecteur de caractéristiques compact, robuste à l’éclairage et exploitable par k-NN ou SVM.',
    ar: 'تحويل الصورة الخام (البكسلات) إلى متجه خصائص مضغوط وقوي أمام تغيّر الإضاءة وجاهز للتدريب بـ k-NN أو SVM.',
  },
  sourceLabel: 'Reconnaissance de forme · 23 diapositives · Année 2026–2027',
  instructor: 'Dr. Ing. Ones Sidhom · ISIMA Mahdia',
  overview: {
    fr: 'Une image est une grande matrice de pixels, trop volumineuse et trop sensible à la lumière ou au déplacement pour être donnée brute à un classifieur classique. Ce chapitre explique la chaîne complète de reconnaissance de forme, puis détaille pas à pas deux descripteurs fondamentaux : HOG (orientations de contours / forme) et LBP (motifs binaires locaux / texture), avec le code Python scikit-image du cours.',
    ar: 'الصورة هي مصفوفة ضخمة من البكسلات، وحجمها الكبير وحساسيتها للضوء والحركة تجعل تمريرها خاماً إلى نموذج كلاسيكي فكرة سيئة. يشرح هذا الفصل سلسلة التعرّف على الأشكال، ثم يفصّل خطوة بخطوة واصفين أساسيين: HOG (لوصف الشكل والحدود) و LBP (لوصف الملمس والأنماط الدقيقة)، مع كود Python الرسمي للدرس بمكتبة scikit-image.',
  },
  workflowLabels: [
    { fr: 'Acquisition', ar: 'التقاط الصورة' },
    { fr: 'Prétraitement', ar: 'المعالجة المسبقة' },
    { fr: 'Descripteur HOG/LBP', ar: 'استخراج الخصائص' },
    { fr: 'Apprentissage & Éval', ar: 'التعلّم والتقييم' },
  ],
  sections: [
    {
      id: 'ch4-why-descriptors',
      number: '4.1',
      title: {
        fr: 'Pourquoi ne pas donner directement les pixels au modèle ?',
        ar: 'لماذا لا نُعطي البكسلات الخام مباشرة للنموذج؟',
      },
      lead: {
        fr: 'Un descripteur (Feature Extraction) est un contrat entre l’image et le modèle : assez compact pour apprendre vite, assez riche pour séparer les classes.',
        ar: 'الواصف (Descripteur) هو حلقة الوصل الذكية بين الصورة والنموذج: مختصر في الحجم لكنه غني بالمعلومات الهندسية والملمسية المهمة.',
      },
      paragraphs: [
        {
          fr: 'Utiliser directement les intensités brutes des pixels échoue pour quatre raisons majeures illustrées dans le cours :',
          ar: 'استعمال قيم البكسلات مباشرة كمدخلات لـ SVM أو k-NN يواجه 4 مشاكل خطيرة:',
        },
      ],
      bulletPoints: [
        {
          fr: 'Dimension énorme : une petite image 100×100 contient 10 000 pixels ; une image 224×224 en niveaux de gris atteint 50 176 valeurs, et en couleur RGB elle grimpe à 150 528 caractéristiques pour une seule image (calcul coûteux + fort risque de surapprentissage).',
          ar: 'أبعاد ضخمة جداً: صورة صغيرة 100×100 فيها 10,000 قيمة، وصورة 224×224 بالألوان RGB تصل إلى 150,528 خاصية لصورة واحدة فقط! هذا يجعل الحساب ثقيلاً ويرفع خطر الـ Overfitting.',
        },
        {
          fr: 'Sensibilité à l’éclairage : un même objet pris sous éclairage normal [40, 50, 60, 180, 200] puis fort [80, 100, 120, 230, 250] donne deux vecteurs très différents (X_A ≠ X_B) alors que l’objet est identique.',
          ar: 'الحساسية الشديدة للإضاءة: نفس الكرة في ضوء عادي تعطي قيماً [40, 50, 60, 180, 200]، وفي ضوء قوي تصبح [80, 100, 120, 230, 250]. النموذج يظنهما شيئين مختلفين تماماً!',
        },
        {
          fr: 'Sensibilité à la translation : déplacer un simple carré blanc d’un seul pixel vers la droite modifie brutalement le vecteur brut (X_1 ≠ X_2) bien que la forme reste identique.',
          ar: 'الحساسية للإزاحة (Translation): تحريك مربع أبيض ببكسل واحد فقط يغيّر المتجه الرقمي بشكل جذري رغم أن الشكل لم يتغيّر.',
        },
        {
          fr: 'Absence de structure explicite : un pixel isolé (« pixel 45 = 87 ») ne décrit ni le contour des yeux, ni la forme du nez, ni les limites du visage.',
          ar: 'غياب المعنى الهندسي: معرفة أن البكسل رقم 45 قيمته 87 لا تصف ملامح الوجه أو حدود العين والأنف.',
        },
      ],
      table: {
        title: { fr: 'Les 6 familles de méthodes d’extraction de caractéristiques', ar: 'العائلات الست لاستخراج الخصائص من الصور' },
        headers: [
          { fr: 'Famille', ar: 'العائلة' },
          { fr: 'Exemples clés', ar: 'أبرز الطرق' },
          { fr: 'Ce qu’elle décrit / Applications', ar: 'ماذا تصف؟ / تطبيقاتها' },
        ],
        rows: [
          [{ fr: 'Forme / contours / points clés', ar: 'الشكل والحدود' }, { fr: 'HOG, SIFT, ORB', ar: 'HOG, SIFT, ORB' }, { fr: 'Géométrie locale, silhouettes, piétons, visages', ar: 'اتجاهات الحواف، الأشخاص، الوجوه' }],
          [{ fr: 'Texture', ar: 'الملمس' }, { fr: 'LBP, Gabor, Haralick', ar: 'LBP, Gabor, Haralick' }, { fr: 'Motifs locaux répétitifs, peau, matériaux', ar: 'البشرة، الأقمشة، الأنماط الدقيقة' }],
          [{ fr: 'Couleur', ar: 'اللون' }, { fr: 'Histogrammes HSV / Lab', ar: 'مدرجات HSV / Lab' }, { fr: 'Distribution des teintes, scènes, objets colorés', ar: 'توزيع الألوان وتقطيع المشاهد' }],
          [{ fr: 'Fréquence', ar: 'التردد' }, { fr: 'FFT, ondelettes', ar: 'FFT, Wavelets' }, { fr: 'Variations lentes/rapides, défauts, périodicité', ar: 'العيوب الصناعية والضجيج الدوري' }],
          [{ fr: 'Apprentissage profond', ar: 'التعلّم العميق' }, { fr: 'CNN, Vision Transformer', ar: 'CNN, ViT' }, { fr: 'Caractéristiques apprises automatiquement à grande échelle', ar: 'تعلّم الخصائص تلقائياً للبيانات الضخمة' }],
          [{ fr: 'Fusion', ar: 'الدمج (Fusion)' }, { fr: 'HOG + LBP + couleur', ar: 'HOG + LBP + اللون' }, { fr: 'Combine forme et texture pour mieux séparer les classes', ar: 'جمع معلومات متكاملة لتحسين الدقة' }],
        ],
      },
      diagram: {
        title: { fr: 'La chaîne complète de reconnaissance de forme', ar: 'سلسلة التعرّف على الأشكال الكاملة' },
        caption: { fr: 'Le prétraitement et l’extraction de descripteur doivent être identiques entre Train, Validation et Test.', ar: 'المعالجة المسبقة وإعدادات الواصف يجب أن تكون مطابقة تماماً في Train و Validation و Test.' },
        chart: `flowchart LR
    A["1. Acquisition (Caméra / Base)"] --> B["2. Prétraitement (Gris, Taille, Contraste)"]
    B --> C["3. Descripteur (HOG, LBP ou Fusion)"]
    C --> D["4. Apprentissage (SVM, k-NN, Forêt)"]
    D --> E["5. Évaluation (Métriques & Généralisation)"]
    style C fill:#eef8f5,stroke:#0d7a5f,stroke-width:2px,color:#0f2a40
    style D fill:#0f2a40,stroke:#0f2a40,color:#ffffff`,
      },
    },
    {
      id: 'ch4-hog',
      number: '4.2',
      title: {
        fr: 'HOG — Histogram of Oriented Gradients (forme et contours)',
        ar: 'واصف HOG — مدرج اتجاهات التدرّجات (الشكل والحواف)',
      },
      lead: {
        fr: 'Le pixel décrit une intensité. Le gradient décrit un changement. L’histogramme décrit la forme locale.',
        ar: 'البكسل يصف شدة الضوء، التدرّج يصف أين يتغيّر الضوء (الحافة)، والمدرج التكراري يلخّص الشكل المحلي.',
      },
      paragraphs: [
        {
          fr: 'Étape 1 (Gradients Gx et Gy) : pour chaque pixel (x, y), HOG mesure la variation horizontale Gx = I(x+1, y) − I(x−1, y) et verticale Gy = I(x, y+1) − I(x, y−1). Exemple du cours : pour trois pixels horizontaux [20, 20, 200], on obtient Gx = 200 − 20 = 180 → fort changement, donc bord vertical probable. Attention : le gradient est toujours perpendiculaire au contour !',
          ar: 'الخطوة 1 (حساب التدرّجين Gx و Gy): لكل بكسل نقيس فرق الإضاءة أفقياً Gx = اليمين − اليسار، وعمودياً Gy = الأسفل − الأعلى. في مثال الدرس [20, 20, 200] نحصل على Gx = 180 مما يعني وجود حافة قوية! ومهم جداً: اتجاه التدرّج يكون دائماً عمودياً على اتجاه الحافة.',
        },
        {
          fr: 'Étape 2 (Magnitude & Orientation) : à partir de Gx et Gy, on calcule la force du contour M = √(Gx² + Gy²) (théorème de Pythagore : si Gx=3 et Gy=4, alors M=5) et son angle θ = atan2(Gy, Gx) (0°, 45°, 90°, 135°…).',
          ar: 'الخطوة 2 (القوة والزاوية): نحسب قوة الحافة (Magnitude) بفيثاغورس M = √(Gx² + Gy²) (مثلاً 3 و 4 تعطيان 5)، ونحسب زاوية الاتجاه θ = atan2(Gy, Gx).',
        },
        {
          fr: 'Étape 3 (Cellules & Histogramme 9 bins) : l’image est découpée en petites cellules (ex : 8×8 pixels) pour compacter l’information. Dans chaque cellule, on construit un histogramme de 9 bins non signés entre 0° et 180° (0°, 20°, 40°, …, 160°) car un contour → et un contour ← ont la même orientation. Chaque pixel vote pour son bin avec un poids égal à sa magnitude M ; si l’angle tombe entre deux bins (ex : θ = 30°, M = 10), on utilise une interpolation linéaire (5 pour 20° et 5 pour 40°) pour plus de stabilité.',
          ar: 'الخطوة 3 (الخلايا والمدرج ذو 9 خانات): نقسم الصورة إلى مربعات صغيرة تُسمّى خلايا (Cells، عادة 8×8 بكسل). داخل كل خلية ننشئ مدرجاً تكرارياً من 9 زوايا بين 0° و 180° (بخطوة 20°) لأن السهم لليمين ولليسار يمثّلان نفس اتجاه الخط. كل بكسل يصوّت للزاوية الموافقة له بثقل يساوي قوته M، وإذا كانت الزاوية بين خانتين (مثل 30° بقوة 10) نوزّع الصوت خطياً (5 لـ 20° و 5 لـ 40°).',
        },
        {
          fr: 'Étape 4 (Blocs & Normalisation L2) : même si la forme est identique, une image plus éclairée multiplie toutes les magnitudes (ex : [2, 4, 6] devient [20, 40, 60]). HOG regroupe donc 2×2 cellules en blocs (4×9 = 36 valeurs) qui se chevauchent, puis normalise chaque vecteur v′ = v / ||v|| afin de rendre la signature robuste aux variations d’éclairage et de contraste.',
          ar: 'الخطوة 4 (الكتل والتطبيع L2): إذا زادت إضاءة الصورة تتضاعف كل القيم (مثلاً [2,4,6] تصبح [20,40,60]). لذلك نجمع كل 2×2 خلايا متجاورة في كتلة واحدة (Block فيه 4×9 = 36 قيمة) متداخلة مع جيرانها، ثم نقوم بالتطبيع v′ = v / ||v|| للحفاظ على النسب النسبية بين الاتجاهات فقط.',
        },
      ],
      formula: {
        label: { fr: 'Gradients, Magnitude, Orientation et Normalisation de bloc HOG', ar: 'معادلات HOG الأساسية' },
        expression: 'M = √(Gx² + Gy²)   |   θ = atan2(Gy, Gx)   |   v′ = v / ||v||',
        variables: [
          { symbol: 'Gx', meaning: { fr: 'I(x+1, y) − I(x−1, y) : variation horizontale', ar: 'الفرق الأفقي بين البكسل الأيمن والأيسر' } },
          { symbol: 'Gy', meaning: { fr: 'I(x, y+1) − I(x, y−1) : variation verticale', ar: 'الفرق العمودي بين البكسل الأسفل والأعلى' } },
          { symbol: '9 bins', meaning: { fr: 'Angles non signés [0°, 180°[ par pas de 20°', ar: '9 فئات زوايا بين 0° و 180° بخطوة 20°' } },
        ],
      },
      visualId: 'hog-lab',
      code: {
        id: 'code-ch4-hog',
        filename: 'hog_extraction_skimage.py',
        title: {
          fr: 'Code Python officiel HOG (scikit-image)',
          ar: 'كود Python الرسمي من الدرس لاستخراج HOG',
        },
        subtitle: {
          fr: 'Implémentation minimale et interprétable issue directement de la diapositive 15 du cours.',
          ar: 'نفس الكود الموجود في الشريحة 15 من الدرس مع شرح كل معامل بالتفصيل.',
        },
        code: `from skimage import io, color
from skimage.feature import hog

img = io.imread("image.png")
gray = color.rgb2gray(img)

features, hog_vis = hog(
    gray,
    orientations=9,
    pixels_per_cell=(8, 8),
    cells_per_block=(2, 2),
    block_norm="L2-Hys",
    visualize=True,
    feature_vector=True
)

print(features.shape)`,
        output: 'Ex. pour une image 128×128 : (8100,)  → 15×15 blocs × 4 cellules × 9 bins',
        annotations: [
          {
            lines: [4, 5],
            label: { fr: 'Lecture & conversion en niveaux de gris', ar: 'قراءة الصورة وتحويلها لرمادي' },
            explanation: {
              fr: 'HOG analyse les variations de luminance ; on convertit donc l’image couleur RGB en une seule matrice 2D en niveaux de gris.',
              ar: 'خوارزمية HOG تقيس تغيرات شدة الضوء، لذلك نحوّل الصورة الملونة إلى صورة رمادية ذات قناة واحدة.',
            },
          },
          {
            lines: [9, 9],
            label: { fr: 'orientations=9', ar: 'orientations=9 (عدد الزوايا)' },
            explanation: {
              fr: 'Définit 9 bins angulaires répartis entre 0° et 180° (chaque bin couvre 20°).',
              ar: 'تحديد 9 خانات للزوايا موزّعة بالتساوي بين 0° و 180° (كل خانة عرضها 20°).',
            },
          },
          {
            lines: [10, 10],
            label: { fr: 'pixels_per_cell=(8, 8)', ar: 'حجم الخلية الواحدة' },
            explanation: {
              fr: 'Calcule un histogramme local d’orientations sur chaque carré de 8 × 8 pixels.',
              ar: 'حساب مدرج تكراري محلي لكل مربع صغير أبعاده 8×8 بكسل.',
            },
          },
          {
            lines: [11, 12],
            label: { fr: 'cells_per_block=(2, 2) & block_norm="L2-Hys"', ar: 'تجميع الكتل والتطبيع القوي' },
            explanation: {
              fr: 'Regroupe 4 cellules (2×2) en un bloc qui glisse avec chevauchement, puis applique une normalisation L2-Hys robuste au contraste et aux ombres.',
              ar: 'تجميع 4 خلايا (2×2) في كتلة متداخلة ثم تطبيق التطبيع L2-Hys المقاوم لتغيّرات الإضاءة والتباين.',
            },
          },
          {
            lines: [13, 14],
            label: { fr: 'visualize & feature_vector=True', ar: 'الرسم وتسطيح المتجه النهائي' },
            explanation: {
              fr: 'visualize=True retourne aussi l’image des segments HOG (hog_vis). feature_vector=True concatène tous les blocs en un seul vecteur 1D prêt pour SVM ou k-NN.',
              ar: 'المعامل visualize=True يُرجع صورة توضيحية للحواف، و feature_vector=True يجمع كل الكتل في متجه واحد جاهز للدخول مباشرة إلى SVM أو k-NN.',
            },
          },
        ],
      },
    },
    {
      id: 'ch4-lbp',
      number: '4.3',
      title: {
        fr: 'LBP — Local Binary Pattern (texture et micro-motifs)',
        ar: 'واصف LBP — الأنماط الثنائية المحلية (الملمس والتفاصيل الدقيقة)',
      },
      lead: {
        fr: 'Autour d’un pixel central, quels voisins sont plus clairs (1) et quels voisins sont plus sombres (0) ?',
        ar: 'الفكرة العبقرية لـ LBP: مقارنة كل بكسل مجاور بالبكسل المركزي وتحويل النتيجة إلى أصفار (أغمق) وآحاد (أفتح أو مساوٍ).',
      },
      paragraphs: [
        {
          fr: 'Alors que le pixel brut donne une quantité absolue de lumière, LBP encode l’organisation locale de la lumière : idéal pour distinguer peau lisse, cheveux, rides, tissus ou défauts de surface.',
          ar: 'بينما يعطي البكسل الخام كمية مطلقة من الضوء، يصف LBP طريقة توزّع الضوء محلياً: وهذا يجعله مثالياً لتمييز ملمس البشرة، الشعر، التجاعيد، الأقمشة، والعيوب الدقيقة.',
        },
        {
          fr: 'Les 3 étapes exactes du calcul LBP 3×3 : (1) comparer chaque voisin g_p au pixel central g_c (si g_p ≥ g_c → 1, sinon 0) ; (2) lire les 8 bits dans un ordre fixe (ex : sens horaire) pour obtenir une séquence binaire — changer le point de départ ou le sens change le code, le protocole doit donc rester fixé ; (3) multiplier chaque bit par une puissance de 2 (1, 2, 4, 8, 16, 32, 64, 128) et additionner les poids actifs.',
          ar: 'الخطوات الثلاث لحساب LBP على جوار 3×3: (1) نقارن كل جار g_p بالمركز g_c (إذا كان أكبر أو مساوياً نكتب 1 وإلا نكتب 0)؛ (2) نقرأ البتات الثمانية بترتيب ثابت مع عقارب الساعة؛ (3) نضرب كل بت في وزنه (قوى العدد 2: 1، 2، 4، 8، 16، 32، 64، 128) ونجمع الأوزان التي يقابلها الرقم 1.',
        },
        {
          fr: 'Dans l’exemple du cours (centre g_c = 50), la somme vaut 1 + 2 + 32 + 64 + 128 = 227. Attention : le nombre 227 n’est PAS une intensité lumineuse ! Il encode une configuration locale de texture. Enfin, on découpe l’image LBP en régions et on calcule un histogramme H(k) comptant combien de fois chaque motif apparaît (ex : codes 3,3,4,4,4,7,3,7,4 → 3: 3 fois, 4: 4 fois, 7: 2 fois).',
          ar: 'في مثال الدرس (المركز g_c = 50)، يكون المجموع 1 + 2 + 32 + 64 + 128 = 227. وتذكّر دائماً: الرقم 227 ليس درجة إضاءة بل هو «شفرة ملمس»! في الأخير نقسم صورة LBP إلى مناطق ونحسب المدرج التكراري H(k) لعدد مرّات تكرار كل شفرة (مثال: 3 تتكرّر 3 مرات، 4 تتكرّر 4 مرات، 7 تتكرّر مرتين).',
        },
      ],
      formula: {
        label: { fr: 'Formule générale de LBP(P, R)', ar: 'الصيغة الرياضية العامة لـ LBP(P, R)' },
        expression: 'LBP(P, R) = Σ_{p=0..P−1} s(g_p − g_c) × 2^p',
        variables: [
          { symbol: 'P', meaning: { fr: 'Nombre de voisins observés autour du centre (cas classique : P = 8)', ar: 'عدد البكسلات المجاورة المدروسة (الحالة الكلاسيكية: 8)' } },
          { symbol: 'R', meaning: { fr: 'Rayon du voisinage en pixels (cas classique : R = 1)', ar: 'نصف قطر الدائرة حول المركز بالبكسل (الكلاسيكي: 1)' } },
          { symbol: 's(x)', meaning: { fr: 'Fonction seuil : vaut 1 si x ≥ 0, sinon 0', ar: 'دالة العتبة: تساوي 1 إذا كان x ≥ 0، وإلا 0' } },
        ],
      },
      visualId: 'lbp-lab',
      table: {
        title: { fr: 'Ce que signifie chaque motif binaire LBP', ar: 'ماذا يمثّل كل نمط ثنائي LBP في الصورة؟' },
        headers: [
          { fr: 'Code binaire (8 bits)', ar: 'الشفرة الثنائية' },
          { fr: 'Structure locale', ar: 'البنية المحلية' },
          { fr: 'Interprétation', ar: 'التفسير البصري' },
        ],
        rows: [
          [{ fr: '11111111', ar: '11111111' }, { fr: 'Zone uniforme', ar: 'منطقة متجانسة / مسطّحة' }, { fr: 'Tous les voisins ressemblent au pixel central', ar: 'كل الجيران قريبون أو أفتح من المركز' }],
          [{ fr: '11110000', ar: '11110000' }, { fr: 'Bord (edge)', ar: 'حافة (Bord)' }, { fr: 'Une moitié claire face à une moitié sombre', ar: 'نصف فاتح ونصف داكن' }],
          [{ fr: '00011100', ar: '00011100' }, { fr: 'Ligne / transition', ar: 'خط أو انتقال منظّم' }, { fr: 'Variation orientée dans une direction précise', ar: 'تغيّر مرتب في اتجاه معيّن' }],
          [{ fr: '10101010', ar: '10101010' }, { fr: 'Texture irrégulière', ar: 'ملمس خشن غير منتظم' }, { fr: 'Alternance fréquente entre clair et sombre', ar: 'تناوب متكرر بين الفاتح والداكن' }],
        ],
      },
      code: {
        id: 'code-ch4-lbp',
        filename: 'lbp_extraction_skimage.py',
        title: {
          fr: 'Code Python officiel LBP (scikit-image)',
          ar: 'كود Python الرسمي من الدرس لاستخراج LBP',
        },
        subtitle: {
          fr: 'Implémentation issue directement de la diapositive 23 du cours, avec histogramme uniforme normalisé.',
          ar: 'نفس الكود الموجود في الشريحة 23 من الدرس مع شرح كل سطر وكل معامل.',
        },
        code: `from skimage import io, color
from skimage.feature import local_binary_pattern
import numpy as np

img = io.imread("image.png")
gray = color.rgb2gray(img)

P = 8   # nombre de voisins
R = 1   # rayon du voisinage

lbp = local_binary_pattern(
    gray,
    P=P,
    R=R,
    method="uniform"
)

hist, _ = np.histogram(
    lbp.ravel(),
    bins=np.arange(0, P + 3),
    range=(0, P + 2)
)

hist = hist.astype("float")
hist /= hist.sum() + 1e-7

print(lbp.shape, hist.shape)`,
        output: 'Ex. image 128×128 : (128, 128)  (10,)   → P + 2 = 10 bins uniformes normalisés',
        annotations: [
          {
            lines: [8, 9],
            label: { fr: 'P = 8 et R = 1 (voisinage classique)', ar: 'اختيار الجوار الكلاسيكي P=8 و R=1' },
            explanation: {
              fr: 'Observe 8 voisins situés à une distance de 1 pixel autour de chaque pixel central.',
              ar: 'دراسة 8 بكسلات محيطة بكل بكسل مركزي على مسافة بكسل واحد.',
            },
          },
          {
            lines: [11, 16],
            label: { fr: 'method="uniform"', ar: 'الطريقة "uniform" (تقليص الأبعاد)' },
            explanation: {
              fr: 'Au lieu de 2⁸ = 256 codes possibles, "uniform" regroupe les motifs simples (au plus 2 transitions 0↔1) et réduit l’histogramme à seulement P + 2 = 10 bins beaucoup plus compacts et robustes.',
              ar: 'بدلاً من 256 شفرة مختلفة، الخيار "uniform" يحتفظ بالأنماط البسيطة والمفيدة فقط (مثل الحواف والمناطق المتجانسة) ويختصرها في P + 2 = 10 خانات فقط!',
            },
          },
          {
            lines: [18, 22],
            label: { fr: 'lbp.ravel() et np.histogram', ar: 'تحويل الصورة لقائمة وحساب المدرج' },
            explanation: {
              fr: 'ravel() aplatit la matrice 2D LBP en une seule liste 1D ; np.histogram compte combien de pixels possèdent chaque code de texture entre 0 et P + 1.',
              ar: 'الدالة ravel تحوّل مصفوفة الصورة 2D إلى قائمة خطية 1D، ثم تقوم np.histogram بعدّ تكرار كل رمز ملمس.',
            },
          },
          {
            lines: [24, 25],
            label: { fr: 'Normalisation + 1e-7', ar: 'تطبيع المدرج مع حماية من القسمة على صفر' },
            explanation: {
              fr: 'Diviser par la somme transforme les effectifs en proportions (somme = 1) pour pouvoir comparer deux images de tailles différentes. Le terme +1e-7 évite toute division par zéro.',
              ar: 'القسمة على المجموع تحوّل التكرارات إلى نسب مئوية حتى نستطيع مقارنة صورتين بأحجام مختلفة. إضافة 1e-7 تحمي البرنامج من خطأ القسمة على صفر.',
            },
          },
        ],
      },
    },
    {
      id: 'ch4-fusion',
      number: '4.4',
      title: {
        fr: 'Synthèse : connecter HOG + LBP avec SVM / k-NN',
        ar: 'الربط الكامل: دمج HOG و LBP وتمريرهما إلى SVM أو k-NN',
      },
      lead: {
        fr: 'HOG capte la géométrie (forme et contours), LBP capte la micro-texture : les fusionner en un seul vecteur X enrichit fortement la séparation des classes.',
        ar: 'واصف HOG يلتقط الشكل والحدود، و LBP يلتقط الملمس الدقيق: دمجهما معاً يعطي النموذج رؤية متكاملة وأكثر دقة.',
      },
      paragraphs: [
        {
          fr: 'Ce dernier bloc montre comment s’articulent les quatre chapitres du cours dans un vrai projet de vision par ordinateur : prétraitement identique, extraction HOG + LBP, concaténation en matrice X, séparation Train / Validation / Test, mise à l’échelle StandardScaler puis entraînement d’un classifieur SVM (ou k-NN).',
          ar: 'هكذا تجتمع الفصول الأربعة في مشروع حقيقي واحد: نفس المعالجة المسبقة ← استخراج HOG و LBP ← دمج المتجهين في المصفوفة X ← تقسيم Train/Val/Test ← توحيد المقاييس ← التدريب بـ SVM أو k-NN.',
        },
      ],
      code: {
        id: 'code-ch4-fusion',
        filename: 'fusion_hog_lbp_svm.py',
        title: {
          fr: 'Pipeline complet : Fusion HOG + LBP → SVM',
          ar: 'كود Python جامع للفصول الأربعة: HOG + LBP + SVM',
        },
        subtitle: {
          fr: 'Concaténation des deux vecteurs de descripteurs et classification par SVM RBF normalisé.',
          ar: 'دمج متجه الشكل (HOG) مع متجه الملمس (LBP) وتمرير النتيجة إلى مصنّف SVM.',
        },
        code: `import numpy as np
from skimage.feature import hog, local_binary_pattern
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

def extract_features(gray_img):
    # 1. Descripteur de forme (HOG)
    f_hog = hog(
        gray_img, orientations=9,
        pixels_per_cell=(8, 8), cells_per_block=(2, 2),
        block_norm="L2-Hys", feature_vector=True
    )
    # 2. Descripteur de texture (LBP uniforme normalisé)
    lbp = local_binary_pattern(gray_img, P=8, R=1, method="uniform")
    f_lbp, _ = np.histogram(lbp.ravel(), bins=np.arange(0, 11), range=(0, 10))
    f_lbp = f_lbp.astype("float")
    f_lbp /= f_lbp.sum() + 1e-7

    # 3. Fusion (concaténation bout à bout)
    return np.concatenate([f_hog, f_lbp])

# Exemple de construction du modèle final (identique Chapitre 3)
classifier = make_pipeline(
    StandardScaler(),
    SVC(kernel="rbf", C=1.0, gamma="scale")
)
# classifier.fit(X_train_features, y_train)
# pred = classifier.predict([extract_features(new_gray_img)])`,
        annotations: [
          {
            lines: [7, 21],
            label: { fr: 'Fonction réutilisable extract_features', ar: 'دالة موحّدة لضمان نفس المعالجة' },
            explanation: {
              fr: 'Encapsuler HOG + LBP dans une seule fonction garantit que le Train, la Validation, le Test et toute nouvelle image subissent exactement le même pipeline (règle clé du cours).',
              ar: 'وضع HOG و LBP داخل دالة واحدة يضمن أن كل الصور (التدريب، التحقق، الاختبار، والصور الجديدة) تمرّ بنفس الخطوات وبنفس الإعدادات تماماً.',
            },
          },
          {
            lines: [21, 21],
            label: { fr: 'np.concatenate([f_hog, f_lbp])', ar: 'دمج المتجهين (Fusion)' },
            explanation: {
              fr: 'Assemble les deux descriptions complémentaires bout à bout : le classifieur dispose simultanément des contours globaux (HOG) et de la micro-texture (LBP).',
              ar: 'يضع متجه HOG ومتجه LBP جنباً إلى جنب في متجه واحد غني يجمع بين الشكل والملمس معاً.',
            },
          },
          {
            lines: [24, 27],
            label: { fr: 'StandardScaler + SVC RBF', ar: 'التطبيع ثم التصنيف بـ SVM' },
            explanation: {
              fr: 'StandardScaler équilibre les amplitudes entre HOG et LBP avant de confier la décision à l’hyperplan optimal SVM.',
              ar: 'دالة StandardScaler توحّد مقاييس القيم بين HOG و LBP حتى لا يطغى أحدهما على الآخر قبل دخول البيانات إلى خوارزمية SVM.',
            },
          },
        ],
      },
    },
  ],
};

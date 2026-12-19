// src/data/caseStudies.ts: the long-form "Read more" page for each project.
// Every number here comes from the project's GitHub repo (README, notebook outputs or commit history).
// Text supports **bold** inline. Images live in public/projects/.

export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'steps'; items: { title: string; detail: string; note?: string }[] }
  | { kind: 'table'; caption?: string; head: string[]; rows: string[][]; highlight?: number }
  | { kind: 'figure'; src: string; alt: string; caption: string; width: number; height: number }
  | { kind: 'callout'; title?: string; text: string }
  | { kind: 'code'; text: string }

export interface CaseStudySection {
  id: string
  title: string
  blocks: Block[]
}

export interface CaseStudy {
  slug: string
  title: string
  eyebrow: string
  lead: string
  /** One-line description for <meta name="description"> on the page. */
  description: string
  facts: { label: string; value: string; links?: { label: string; href: string }[] }[]
  metrics: { value: string; unit?: string; label: string }[]
  stack: string[]
  sections: CaseStudySection[]
}

const gh = 'https://github.com/Aye-Chan-Aung'

export const caseStudies: CaseStudy[] = [
  // ───────────────────────────────── Research ─────────────────────────────────
  {
    slug: 'mentalroberta',
    title: 'Detecting Suicidal Ideation with MentalRoBERTa, LIME & SHAP',
    eyebrow: 'Research internship · Yuan Ze University × KMUTT · 06/2026',
    lead: 'A domain-specific transformer that flags suicidal posts on Reddit, paired with two explainability methods so a person can see exactly which words drove each prediction.',
    description:
      'Fine-tuned MentalRoBERTa on 229,563 Reddit posts (98.89% accuracy and F1) with LIME and SHAP explanations and a negation-preserving stop-word filter.',
    facts: [
      { label: 'Role', value: 'Research intern: data, model, explainability' },
      { label: 'Supervision', value: 'Prof. Priyanka Chand Bhatt, YZU' },
      { label: 'Timeline', value: '06/2026 · Taoyuan, Taiwan' },
      { label: 'Code', value: '', links: [{ label: 'Notebook repo', href: `${gh}/Detecting-Suicidal-Ideation-with-MentalRoBERTa-LIME-SHAP` }] },
    ],
    metrics: [
      { value: '98.89', unit: '%', label: 'Accuracy & F1-score' },
      { value: '229,563', label: 'Posts after cleaning' },
      { value: '45,913', label: 'Posts in the test set' },
      { value: '4', label: 'Transformers compared' },
    ],
    stack: ['PyTorch', 'Hugging Face Transformers', 'LIME', 'SHAP', 'NLTK', 'scikit-learn', 'Kaggle (Tesla T4)'],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        blocks: [
          { kind: 'p', text: 'Signs of suicidal ideation often appear on social media before a person reaches professional help, and the volume of posts is far beyond what human moderators can read. Automated detection can help, but in a mental-health setting a flagged post is only useful if its reasoning is **transparent**.' },
          { kind: 'p', text: 'So the project had two goals at once: **detect** suicidal posts accurately, and **explain** every prediction in words a reviewer can check.' },
          { kind: 'callout', title: 'Research question', text: 'Does domain-specific pre-training (MentalRoBERTa) improve both accuracy and explanation quality compared with general models (DistilBERT, BERT, RoBERTa)?' },
        ],
      },
      {
        id: 'data',
        title: 'Data & preprocessing',
        blocks: [
          { kind: 'p', text: 'I used the Kaggle **Suicide and Depression Detection** dataset: 232,074 Reddit posts, split exactly 50/50 between `suicide` and `non-suicide`.' },
          {
            kind: 'steps',
            items: [
              { title: 'Clean the text', detail: 'Remove URLs and HTML, expand contractions, trim repeated characters, lowercase.', note: 'light cleaning' },
              { title: 'Drop noise', detail: 'Remove duplicates and empty posts; cap very long posts at the 99th percentile.', note: '232,074 → 229,563' },
              { title: 'Split', detail: 'Stratified 80/20 train–test split, identical for every model in the study.', note: '183,650 / 45,913' },
              { title: 'Tokenise', detail: 'MentalRoBERTa tokenizer, max sequence length 128.', note: '128 tokens' },
            ],
          },
        ],
      },
      {
        id: 'model',
        title: 'Model & training',
        blocks: [
          { kind: 'p', text: '`mental/mental-roberta-base` is pre-trained on mental-health Reddit communities (r/depression, r/SuicideWatch, r/Anxiety), the same source as this dataset. I added a classification head and fine-tuned it on a Tesla T4 GPU.' },
          {
            kind: 'table',
            head: ['Setting', 'Value'],
            rows: [
              ['Epochs', '3'],
              ['Learning rate', '2e-5 with 500 warm-up steps'],
              ['Batch size', '16 train / 32 eval'],
              ['Weight decay', '0.01'],
              ['Best-model metric', 'F1-score'],
              ['Precision', 'fp16 mixed precision'],
            ],
          },
          { kind: 'p', text: 'DistilBERT, BERT and RoBERTa were trained with the **same splits, preprocessing and hyper-parameters**, so the comparison isolates the effect of domain pre-training.' },
        ],
      },
      {
        id: 'results',
        title: 'Results',
        blocks: [
          { kind: 'p', text: 'On the 45,913-post test set MentalRoBERTa reached **98.89% accuracy and F1**, and performance is balanced across both classes: neither class is being sacrificed for the other.' },
          {
            kind: 'table',
            head: ['Class', 'Precision', 'Recall', 'F1', 'Posts'],
            rows: [
              ['Non-suicide', '0.9869', '0.9911', '0.9890', '23,136'],
              ['Suicide', '0.9910', '0.9867', '0.9888', '22,777'],
              ['Overall', '0.9889', '0.9889', '0.9889', '45,913'],
            ],
            highlight: 2,
          },
          { kind: 'figure', src: '/projects/mentalroberta-confusion-matrix.png', alt: 'Confusion matrix: 22,931 non-suicide and 22,473 suicide posts correct; 205 false positives and 304 false negatives.', caption: 'Only 509 of 45,913 test posts were misclassified (205 false alarms, 304 missed).', width: 1140, height: 885 },
          { kind: 'callout', text: 'Very high accuracy is partly expected on a single, clean dataset. Cross-dataset validation is the most important next step before trusting these numbers elsewhere.' },
        ],
      },
      {
        id: 'explainability',
        title: 'Making it explainable',
        blocks: [
          { kind: 'p', text: '**LIME** perturbs a post many times and watches how the prediction moves; **SHAP** uses Shapley values to share the prediction fairly across words. Because they work on different principles, words that both methods rank highly are strong evidence the model is reasoning on real cues.' },
          { kind: 'p', text: 'The first explanations were dominated by filler: the top LIME words for a suicidal post included **"hi"** and **"i"**. Plain stop-word removal is dangerous here, because words like *not* and *never* flip meaning in crisis language. So I built a **negation-preserving filter**: it removes 215 stop words but keeps 13 negations (not, never, no, nothing, nobody, none, nowhere, neither, nor, cannot, without, against, n\'t).' },
          {
            kind: 'table',
            caption: 'Top LIME words for the same suicidal post',
            head: ['Rank', 'Before filtering', 'After filtering'],
            rows: [
              ['1', 'hi', 'lost'],
              ['2', 'lost', 'every'],
              ['3', 'every', 'teen (→ non-suicide)'],
              ['4', 'i', 'suicidal'],
              ['5', 'say', 'motivation'],
            ],
          },
          { kind: 'figure', src: '/projects/mentalroberta-lime.png', alt: 'LIME bar chart after filtering: lost, every, suicidal, motivation, worthless and painful push toward suicide; teen, miss and say push toward non-suicide.', caption: 'After filtering, emotional cues such as "lost", "suicidal", "worthless" and "painful" rise to the top. Red pushes toward suicide, green toward non-suicide.', width: 1785, height: 1035 },
        ],
      },
      {
        id: 'limitations',
        title: 'Limitations & next steps',
        blocks: [
          {
            kind: 'list',
            items: [
              'One English-only Reddit dataset: results may not transfer to other platforms or languages. **Next: cross-dataset validation.**',
              'Binary labels miss the severity and nuance of risk.',
              'LIME and SHAP explain single posts, not the whole model.',
              'Detection is not diagnosis: this is a triage and research aid, never a clinical tool.',
              'Possible extensions: a gradient-based method such as Integrated Gradients, longer posts, and expert review of the explanations.',
            ],
          },
        ],
      },
    ],
  },

  // ───────────────────────────────── Asset AI ─────────────────────────────────
  {
    slug: 'asset-ai',
    title: 'Asset AI — AI-Powered Financial Intelligence Terminal',
    eyebrow: 'KMUTT capstone project · 2026 – now',
    lead: 'An investment research terminal that puts portfolio tracking, market intelligence and an AI analyst in one screen, with answers pitched at either a new investor or an experienced trader.',
    description:
      'Capstone project: a terminal-style investing platform with watchlists, portfolio P&L, charts and a Claude-powered AI analyst with beginner and technical answer modes.',
    facts: [
      { label: 'Role', value: 'Full-stack & AI agent developer' },
      { label: 'Team', value: 'KMUTT capstone team' },
      { label: 'Timeline', value: '2026 – present' },
      { label: 'Code', value: '', links: [{ label: 'UI prototype', href: `${gh}/Capstone-Project-UI-Prototype` }] },
    ],
    metrics: [
      { value: '2', label: 'AI answer modes' },
      { value: '4', label: 'Main screens' },
      { value: 'Live', label: 'Ticker context in every answer' },
      { value: 'Haiku 4.5', label: 'Claude model behind the analyst' },
    ],
    stack: ['React', 'Claude API', 'LLM agents', 'Node.js', 'Candlestick & EMA charts'],
    sections: [
      {
        id: 'idea',
        title: 'The idea',
        blocks: [
          { kind: 'p', text: 'Retail investors jump between a broker app, a charting site, news feeds and a chatbot that knows nothing about the stock they are looking at. Asset AI puts all of it in one terminal-style interface, and gives the AI analyst the **same live context** the user is looking at.' },
          { kind: 'p', text: 'It is our team capstone at KMUTT. I work across the frontend, the backend and the AI agent layer.' },
        ],
      },
      {
        id: 'prototype',
        title: "What's in the prototype",
        blocks: [
          { kind: 'p', text: 'The interactive React prototype covers the full product surface:' },
          {
            kind: 'list',
            items: [
              '**Terminal view**: scrolling ticker tape, watchlist with sparklines, and a candlestick chart with an EMA overlay and full-screen mode.',
              '**Portfolio**: positions with live P&L, a portfolio strip and an allocation pie chart; add positions and tickers from modals.',
              '**Market intelligence**: sector performance (technology, healthcare, energy, financials and more) and market news.',
              '**Reports**: saved research reports for each ticker.',
              '**Account**: profile and settings with an edit modal.',
            ],
          },
        ],
      },
      {
        id: 'analyst',
        title: 'The AI analyst',
        blocks: [
          { kind: 'p', text: 'I developed the analyst agent. It answers questions about the selected ticker using live context, and the user picks how deep the answer goes.' },
          {
            kind: 'steps',
            items: [
              { title: 'User asks a question', detail: 'For example, "Is this a good time to add to my position?"', note: 'chat panel' },
              { title: 'Attach live context', detail: 'Price, market cap, P/E and the chart indicators for the ticker on screen.', note: 'ticker context' },
              { title: 'Call Claude', detail: 'The prompt and context go to Claude Haiku 4.5.', note: 'Claude API' },
              { title: 'Answer in the chosen mode', detail: 'Plain English for new investors, or a full technical read (EMA, RSI) for experienced traders.', note: '2 modes' },
            ],
          },
        ],
      },
      {
        id: 'status',
        title: 'Status & next steps',
        blocks: [
          { kind: 'p', text: 'The interactive UI prototype is public on GitHub. The capstone is still in progress: the production backend, live market data and the analyst agent are being built behind it.' },
        ],
      },
    ],
  },

  // ─────────────────────────────── Sleep apnea ───────────────────────────────
  {
    slug: 'sleep-apnea',
    title: 'Sleep Apnea Detection from Breathing Sounds',
    eyebrow: 'CSC532 Machine Learning · KMUTT · 2026',
    lead: 'A compact SE-ResNet that listens to breathing audio and flags obstructive sleep apnea events, evaluated honestly on patients it has never heard before.',
    description:
      'SE-ResNet on mel-spectrograms of breathing audio: 76.3% accuracy, 0.818 ROC-AUC and 0.87 apnea recall with patient-level evaluation.',
    facts: [
      { label: 'Course', value: 'CSC532 Machine Learning' },
      { label: 'Dataset', value: 'PSG-Audio, 192 patients' },
      { label: 'Timeline', value: '2026' },
      { label: 'Code', value: '', links: [{ label: 'Notebook repo', href: `${gh}/Sleep-Apnea-Detection-From-Breathing-Sounds-Using-Deep-Learning` }] },
    ],
    metrics: [
      { value: '76.3', unit: '%', label: 'Test accuracy (unseen patients)' },
      { value: '0.818', label: 'ROC-AUC' },
      { value: '0.87', label: 'Apnea recall' },
      { value: '324K', label: 'Parameters' },
    ],
    stack: ['TensorFlow', 'Keras', 'librosa', 'scikit-learn', 'NumPy', 'Kaggle (2× Tesla T4)'],
    sections: [
      {
        id: 'problem',
        title: 'The problem',
        blocks: [
          { kind: 'p', text: 'Obstructive sleep apnea is linked to heart disease, stroke and cognitive decline, but the standard test, an overnight polysomnography, is expensive and unavailable in many regions. Could a microphone and a small model screen for it instead?' },
        ],
      },
      {
        id: 'data',
        title: 'Data',
        blocks: [
          {
            kind: 'table',
            head: ['Property', 'Value'],
            rows: [
              ['Segments', '11,349 (5,738 apnea · 5,611 normal)'],
              ['Patients', '192'],
              ['Sample rate', '16 kHz'],
              ['Per-file cap', '30 segments, so no patient dominates'],
            ],
          },
        ],
      },
      {
        id: 'pipeline',
        title: 'Pipeline',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'Mel-spectrograms', detail: '128 mel bins, FFT 2048, hop 512, converted to dB and scaled to [0, 1].', note: '128 × 313' },
              { title: 'Patient-level split', detail: 'No patient appears in more than one split, so the model cannot memorise someone\'s breathing or microphone.', note: '70 / 15 / 15' },
              { title: 'Augmentation', detail: 'SpecAugment frequency and time masking plus random gain, each with 50% probability, training only.', note: 'train only' },
              { title: 'SE-ResNet', detail: 'Three residual blocks with squeeze-and-excitation attention that learns which frequency channels matter.', note: '324K params' },
              { title: 'Training', detail: 'AdamW, cosine-annealed LR 3e-4, batch 64, early stopping on validation accuracy.', note: 'stopped at epoch 27' },
            ],
          },
          { kind: 'code', text: 'Input 128×313×1 → Conv 7×7 (32) → MaxPool\n→ SE-ResBlock 32 → SE-ResBlock 64 → SE-ResBlock 128\n→ GlobalAvgPool → Dropout 0.5 → Dense 64 → Dropout 0.3 → Sigmoid' },
        ],
      },
      {
        id: 'results',
        title: 'Results',
        blocks: [
          {
            kind: 'table',
            head: ['Class', 'Precision', 'Recall', 'F1', 'Segments'],
            rows: [
              ['Normal', '0.83', '0.66', '0.73', '848'],
              ['Apnea', '0.72', '0.87', '0.79', '870'],
              ['Macro average', '0.78', '0.76', '0.76', '1,718'],
            ],
            highlight: 1,
          },
          { kind: 'figure', src: '/projects/sleep-apnea-evaluation.png', alt: 'Confusion matrix at 76.3% accuracy, ROC curve with AUC 0.818, and the predicted-probability distribution for normal and apnea segments.', caption: 'Confusion matrix, ROC curve and prediction distribution on the 1,718 test segments.', width: 1927, height: 490 },
          { kind: 'p', text: 'I also tested whether extra tricks helped. They did not: the simplest strategy won.' },
          {
            kind: 'table',
            head: ['Inference strategy', 'Accuracy', 'AUC'],
            rows: [
              ['Standard, threshold 0.5', '76.3%', '0.818'],
              ['Standard, tuned threshold 0.59', '74.2%', '0.818'],
              ['Test-time augmentation, 0.5', '74.5%', '0.814'],
              ['Test-time augmentation, 0.59', '73.6%', '0.814'],
            ],
            highlight: 0,
          },
        ],
      },
      {
        id: 'takeaways',
        title: 'What the numbers mean',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Why 76.3% and not higher?** Patient-level splitting. A random split would leak patients across sets and likely report mid-80s, but that number would be misleading.',
              '**Why recall matters most:** in screening, missing apnea is worse than a false alarm. The model catches 87% of apnea events.',
              '**Iterating honestly:** v1 baseline ResNet 73.6% → v2 with mixup (worse) → v3 with SE blocks and cosine LR, 76.3%.',
            ],
          },
          { kind: 'figure', src: '/projects/sleep-apnea-training.png', alt: 'Training and validation accuracy, loss and AUC over 27 epochs; validation is noisy and peaks around epoch 15.', caption: 'Training curves: validation is noisy with only ~29 patients per split, which is why K-fold cross-validation is next.', width: 1790, height: 490 },
          { kind: 'p', text: '**Next steps:** delta features as extra channels, spatial attention (CBAM), Grad-CAM to show which parts of the spectrogram drive predictions, AudioSet pre-training, and K-fold cross-validation.' },
        ],
      },
    ],
  },

  // ─────────────────────────────── House prices ───────────────────────────────
  {
    slug: 'house-price',
    title: 'Advanced House Price Prediction',
    eyebrow: 'Kaggle competition · 10/2025',
    lead: 'Predicting sale prices for homes in Ames, Iowa from 79 features, with a stacked ensemble whose stacking class I wrote from scratch.',
    description:
      'Kaggle House Prices regression: feature engineering to 243 features and a custom stacked ensemble blended 70/15/15 with XGBoost and LightGBM.',
    facts: [
      { label: 'Role', value: 'Data scientist (solo)' },
      { label: 'Competition', value: 'Kaggle: House Prices, Advanced Regression' },
      { label: 'Timeline', value: '10/2025' },
      { label: 'Code', value: '', links: [{ label: 'Notebook repo', href: `${gh}/Data-Science-Project-House-Price-Estimation-` }] },
    ],
    metrics: [
      { value: '0.0819', label: 'Stacked model RMSE (train, log price)' },
      { value: '243', label: 'Features after engineering' },
      { value: '70/15/15', label: 'Final blend weights' },
      { value: '1,458', label: 'Training homes' },
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'XGBoost', 'LightGBM', 'SciPy'],
    sections: [
      {
        id: 'preprocessing',
        title: 'Preprocessing',
        blocks: [
          {
            kind: 'list',
            items: [
              'Removed 2 extreme `GrLivArea` outliers (1,460 → 1,458 homes).',
              'Log-transformed `SalePrice` so errors are measured in relative terms.',
              'Filled missing values with domain knowledge ("None" for absent garages or basements) and neighbourhood medians for `LotFrontage`.',
              'Box-Cox transformed numeric features with skew above 0.75.',
            ],
          },
        ],
      },
      {
        id: 'features',
        title: 'Feature engineering',
        blocks: [
          { kind: 'p', text: 'I added aggregate features such as **TotalSF**, **TotalBath** and **TotalPorchSF**, binary flags like HasPool, Has2ndFloor and HasGarage, mapped ordinal quality grades to numbers and one-hot encoded the rest. That took the data from 79 to **243 features**.' },
        ],
      },
      {
        id: 'model',
        title: 'Model',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'Base models', detail: 'ElasticNet, Gradient Boosting, Kernel Ridge and Lasso.', note: '4 models' },
              { title: 'Out-of-fold stacking', detail: 'My StackedAveragedModels class trains each base model on folds and feeds its out-of-fold predictions to a meta-model.', note: 'from scratch' },
              { title: 'Meta-model', detail: 'Ridge regression learns how to combine the base predictions.', note: 'Ridge' },
              { title: 'Blend', detail: 'Final = 0.70 × stacked + 0.15 × XGBoost + 0.15 × LightGBM.', note: '70 / 15 / 15' },
            ],
          },
        ],
      },
      {
        id: 'results',
        title: 'Results',
        blocks: [
          {
            kind: 'table',
            head: ['Model', 'Training RMSE (log price)'],
            rows: [
              ['Stacked ensemble', '0.08189'],
              ['XGBoost', '0.08501'],
              ['LightGBM', '0.06917'],
            ],
            highlight: 0,
          },
          { kind: 'callout', text: 'These are training-set errors. LightGBM fits the training data most tightly, which is exactly why it gets only 15% of the blend: the stacked model is expected to generalise better on unseen homes.' },
        ],
      },
    ],
  },

  // ─────────────────────────── Customer behaviour ───────────────────────────
  {
    slug: 'customer-behavior',
    title: 'Customer Shopping Behavior Analysis',
    eyebrow: 'Data analytics · 12/2025',
    lead: 'An end-to-end analytics project: clean 3,900 transactions in Python, load them into PostgreSQL, answer ten business questions in SQL and present the answers in Power BI.',
    description:
      'Python, PostgreSQL and Power BI analysis of 3,900 customer transactions: segmentation, discounts, subscriptions and revenue drivers.',
    facts: [
      { label: 'Role', value: 'Data analyst (solo)' },
      { label: 'Tools', value: 'Python · PostgreSQL · Power BI' },
      { label: 'Timeline', value: '12/2025' },
      { label: 'Code', value: '', links: [{ label: 'Repo with SQL & .pbix', href: `${gh}/Customer-Behavior-Analysis` }] },
    ],
    metrics: [
      { value: '3,900', label: 'Transactions' },
      { value: '18', label: 'Columns per transaction' },
      { value: '10', label: 'Business questions in SQL' },
      { value: '1', label: 'Power BI dashboard' },
    ],
    stack: ['pandas', 'SQLAlchemy', 'psycopg2', 'PostgreSQL', 'Power BI', 'Jupyter'],
    sections: [
      {
        id: 'pipeline',
        title: 'Pipeline',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'Clean in pandas', detail: 'Filled the 37 missing review ratings and standardised column names to snake_case.', note: '3,900 rows' },
              { title: 'Engineer features', detail: 'Age groups (Young Adult, Middle-aged…) and purchase frequency in days (weekly = 7, annually = 365).', note: '+2 features' },
              { title: 'Remove redundancy', detail: '`promo_code_used` matched `discount_applied` on every row, so I dropped it.', note: 'verified' },
              { title: 'Load to PostgreSQL', detail: 'Wrote the table with SQLAlchemy and psycopg2.', note: 'customer table' },
              { title: 'Query & visualise', detail: 'Ten SQL questions, then a Power BI dashboard of the answers.', note: 'SQL → Power BI' },
            ],
          },
        ],
      },
      {
        id: 'questions',
        title: 'The ten questions',
        blocks: [
          {
            kind: 'list',
            items: [
              'Revenue from male vs female customers.',
              'Customers who used a discount but still spent above average.',
              'Top 5 products by average review rating.',
              'Average spend with Standard vs Express shipping.',
              'Do subscribers spend more? Average spend and total revenue by subscription status.',
              'Top 5 products by share of purchases with a discount.',
              'Segmenting customers into New, Returning and Loyal by previous purchases.',
              'Top 3 products in each category, using a `ROW_NUMBER()` window.',
              'Whether repeat buyers (more than 5 purchases) are likely to subscribe.',
              'Revenue contribution of each age group.',
            ],
          },
          { kind: 'p', text: 'The queries use CTEs, `CASE` segmentation and window functions; the full set is in `customer_bahavior.sql` in the repo, and the dashboard is the `.pbix` file next to it.' },
        ],
      },
    ],
  },

  // ───────────────────────────── Sleep & health ─────────────────────────────
  {
    slug: 'sleep-health',
    title: 'Sleep & Health Data Analysis',
    eyebrow: 'Data analysis · 12/2025',
    lead: 'How age, gender, activity, bedtime and sleep disorders relate to sleep quality, with significance tested rather than eyeballed.',
    description:
      'Exploratory and statistical analysis of sleep quality for 100 participants: correlation, t-tests and linear regression in Python.',
    facts: [
      { label: 'Role', value: 'Data analyst (solo)' },
      { label: 'Data', value: '100 participants · 12 measures' },
      { label: 'Timeline', value: '12/2025' },
      { label: 'Code', value: '', links: [{ label: 'Notebook repo', href: `${gh}/Sleep-And-Health-Analysis` }] },
    ],
    metrics: [
      { value: '−0.85', label: 'Age vs sleep-quality correlation' },
      { value: '−14.3', label: 't-statistic, sleep quality by gender (p < 0.001)' },
      { value: '+1.37', label: 'Quality points per extra hour of sleep' },
      { value: '100', label: 'Participants' },
    ],
    stack: ['Python', 'pandas', 'NumPy', 'SciPy', 'scikit-learn', 'Seaborn', 'Matplotlib'],
    sections: [
      {
        id: 'data',
        title: 'Data',
        blocks: [
          { kind: 'p', text: 'Each of the 100 participants has age, gender, a 1–10 sleep-quality score, bedtime, wake-up time, daily steps, calories burned, activity level, diet, sleep disorders and medication use. There were no missing values; I dropped the user ID and converted bedtimes into decimal hours to compute sleep duration.' },
        ],
      },
      {
        id: 'findings',
        title: 'Findings',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Age:** a strong negative correlation with sleep quality (**r = −0.85**). A linear model gives quality ≈ 13.27 − 0.17 × age.',
              '**Gender:** sleep quality differs significantly between genders (t = −14.3, p < 0.001), and so does physical activity (t = −11.0, p < 0.001).',
              '**Sleep duration:** each extra hour of sleep adds about **1.37 points** of sleep quality in a linear fit.',
              '**Activity, diet, disorders and medication** were compared with box and bar plots.',
            ],
          },
          { kind: 'figure', src: '/projects/sleep-health-age-regression.png', alt: 'Scatter of age against sleep quality with a downward regression line from about 9.4 at age 22 to 4.6 at age 50.', caption: 'Sleep quality against age, with the fitted regression line.', width: 988, height: 525 },
          { kind: 'callout', text: 'With 100 participants these are associations, not causes. Age and activity are also correlated with each other, so a multivariate model is the natural next step.' },
        ],
      },
    ],
  },

  // ─────────────────────────────── Trasholini ───────────────────────────────
  {
    slug: 'trasholini',
    title: 'Trasholini — Waste Disposal Assistant',
    eyebrow: 'Team project · KMUTT · 05/2025',
    lead: 'Point your phone at a piece of rubbish and Trasholini tells you what it is, which bin it belongs in and how to dispose of it safely.',
    description:
      'Android app (Flutter + FastAPI): real-time waste detection with a Roboflow model and disposal tips from Gemini. I built the home and profile screens and managed the project.',
    facts: [
      { label: 'Role', value: 'Frontend developer & project manager' },
      { label: 'Team', value: '4 students' },
      { label: 'Timeline', value: '05/2025 – 06/2025' },
      { label: 'Code', value: '', links: [{ label: 'Repo', href: `${gh}/trasholini` }] },
    ],
    metrics: [
      { value: 'Real-time', label: 'Camera detection over WebSocket' },
      { value: '2-stage', label: 'AI: detect, then explain' },
      { value: 'Android', label: 'Flutter mobile app' },
    ],
    stack: ['Flutter', 'Riverpod', 'go_router', 'FastAPI', 'WebSockets', 'Roboflow', 'Gemini 2.5 Flash', 'Firestore', 'Cloud Storage'],
    sections: [
      {
        id: 'how',
        title: 'How it works',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'Sign in', detail: 'Google sign-in through Firebase Auth.', note: 'Firebase' },
              { title: 'Scan', detail: 'The camera streams frames to the FastAPI server over a WebSocket.', note: 'live' },
              { title: 'Detect', detail: 'A Roboflow object-detection model identifies the waste type.', note: 'Roboflow' },
              { title: 'Explain', detail: 'Gemini 2.5 Flash writes short disposal tips for that item and maps it to the right bin.', note: 'Gemini' },
              { title: 'Remember', detail: 'The scan, photo and tips are saved to Firestore and Cloud Storage for history and impact stats.', note: 'history' },
            ],
          },
        ],
      },
      {
        id: 'my-part',
        title: 'What I built',
        blocks: [
          { kind: 'p', text: 'I owned the main screens of the Flutter client:' },
          {
            kind: 'list',
            items: [
              '**Home page**: waste categories, recent scans, a nearby-bins map and a weekly impact section.',
              '**Waste bin profiles** with the bins a user prefers.',
              '**Profile page** with the user\'s details and history.',
              'Bug fixes across navigation, recent scans and the weekly impact widget before the demo.',
            ],
          },
          { kind: 'p', text: 'As **project manager** I ran architecture planning, built the Work Breakdown Structure, ran Wideband Delphi estimation and assigned tasks across the team.' },
        ],
      },
    ],
  },

  // ─────────────────────────────────── Echo ───────────────────────────────────
  {
    slug: 'echo',
    title: 'Echo — Audio Journaling App',
    eyebrow: 'Team project · KMUTT · 04/2025',
    lead: 'A voice-first journal: record how your day went, get a transcript automatically and find any entry again by date or search.',
    description:
      'Flutter audio journaling app with recording, speech-to-text transcripts, calendar browsing and Firebase sync. Frontend developer and project manager.',
    facts: [
      { label: 'Role', value: 'Frontend developer & project manager' },
      { label: 'Team', value: '5 students' },
      { label: 'Timeline', value: '04/2025 – 05/2025' },
      { label: 'Code', value: '', links: [{ label: 'Repo', href: `${gh}/echo` }] },
    ],
    metrics: [
      { value: 'iOS + Android', label: 'One Flutter codebase' },
      { value: 'Auto', label: 'Speech-to-text transcripts' },
      { value: 'On time', label: 'Delivered as PM' },
    ],
    stack: ['Flutter', 'Riverpod', 'Firebase Auth', 'Cloud Firestore', 'Firebase Storage', 'Google Speech-to-Text', 'just_audio', 'record'],
    sections: [
      {
        id: 'features',
        title: 'Features',
        blocks: [
          {
            kind: 'list',
            items: [
              'Record entries and play them back.',
              'Automatic transcripts with Google Speech-to-Text, editable on the entry page.',
              'Calendar view to browse entries by day, plus search.',
              'Attach photos and videos to an entry.',
              'Google sign-in; entries and media sync through Firebase.',
            ],
          },
        ],
      },
      {
        id: 'my-part',
        title: 'What I built',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Recent entries** on the home screen, updating in real time as new recordings sync.',
              '**Recent entry cards** and the **date detail screen** that lists every entry for a chosen day.',
              'Recording controls, playback interface and entry navigation in the Flutter UI.',
            ],
          },
          { kind: 'p', text: 'As **project manager** I created the Work Breakdown Structure, ran Wideband Delphi estimation and assigned tasks, and the team delivered on time.' },
        ],
      },
    ],
  },

  // ───────────────────────────── Property Seeker ─────────────────────────────
  {
    slug: 'property-seeker',
    title: 'Property Seeker — Real Estate Platform',
    eyebrow: 'Team project · 06/2024',
    lead: 'A responsive property marketplace where people browse listings, filter them and post their own, with accounts and protected pages.',
    description:
      'React + Express + MySQL real estate website with property cards, search filters, listing creation and JWT authentication.',
    facts: [
      { label: 'Role', value: 'Full-stack developer' },
      { label: 'Team', value: 'Team project' },
      { label: 'Timeline', value: '06/2024' },
      { label: 'Code', value: '', links: [{ label: 'Repo', href: `${gh}/property-seeker` }] },
    ],
    metrics: [
      { value: '6', label: 'Pages' },
      { value: 'JWT', label: 'Cookie-based auth' },
      { value: 'REST', label: 'Express API on MySQL' },
    ],
    stack: ['React', 'Vite', 'Material UI', 'React Router', 'Express', 'MySQL', 'JWT', 'bcrypt'],
    sections: [
      {
        id: 'features',
        title: 'Features',
        blocks: [
          {
            kind: 'list',
            items: [
              '**Home** with interactive property cards and dynamic search filters.',
              '**Listing page** with property details and an image carousel.',
              '**Create post** form for sellers.',
              '**Sign up / sign in** with protected routes and a payment page.',
            ],
          },
        ],
      },
      {
        id: 'architecture',
        title: 'Architecture',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'React frontend', detail: 'Vite, Material UI and React Router; auth state in a React context.', note: 'Frontend/' },
              { title: 'Express API', detail: 'Auth routes and house routes with controllers.', note: 'Backend/' },
              { title: 'Auth', detail: 'Passwords hashed with bcrypt; sessions as JWTs in HTTP cookies.', note: 'JWT' },
              { title: 'MySQL', detail: 'Users and property listings.', note: 'mysql2' },
            ],
          },
          { kind: 'p', text: 'I worked on both the frontend interface and the backend services.' },
        ],
      },
    ],
  },

  // ─────────────────────────── CampusLink chatbot ───────────────────────────
  {
    slug: 'campuslink-chatbot',
    title: 'CampusLink Chatbot — KMUTT Campus Assistant',
    eyebrow: 'KMUTT CampusLink · class-wide project · Oct – Dec 2024',
    lead: 'A Dialogflow CX assistant inside CampusLink, a campus super-app built by 13 student groups. I wrote the webhook layer that turns a student\'s question into an answer from the university database.',
    description:
      'Webhook fulfilment for a Dialogflow CX campus chatbot: 18 Express + Prisma handlers answering exam scores, courses, library, clubs and fees from PostgreSQL.',
    facts: [
      { label: 'Role', value: 'Backend developer, chatbot group' },
      { label: 'Team', value: 'Chatbot group of a 13-group class project' },
      { label: 'Timeline', value: 'Oct – Dec 2024' },
      { label: 'Code', value: '', links: [{ label: 'Chatbot module', href: `${gh}/campus-server/tree/main/modules/chatbot` }] },
    ],
    metrics: [
      { value: '18', label: 'Intent handlers I wrote' },
      { value: '27', label: 'Handlers in the module' },
      { value: '7', label: 'Topic areas covered' },
    ],
    stack: ['Dialogflow CX', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'ngrok'],
    sections: [
      {
        id: 'how',
        title: 'How a question is answered',
        blocks: [
          {
            kind: 'steps',
            items: [
              { title: 'Student asks', detail: '"What did I get in my Database Systems exam?"', note: 'chat page' },
              { title: 'Dialogflow CX', detail: 'Detects the intent and extracts parameters such as the course name.', note: 'NLU' },
              { title: 'Webhook', detail: 'Calls the Express /webhook route with the intent tag and the student\'s session.', note: 'POST /webhook' },
              { title: 'Handler', detail: 'Runs a Prisma query against PostgreSQL for that student.', note: 'my code' },
              { title: 'Reply', detail: 'Returns a sentence such as "Your score for Database Systems is 42/50 marks".', note: 'fulfilment' },
            ],
          },
        ],
      },
      {
        id: 'my-part',
        title: 'What I built',
        blocks: [
          { kind: 'p', text: 'I wrote or extended **18 of the module\'s 27 webhook handlers**, each a parameterised Prisma query that joins across the university schema and returns a friendly message (or a clear "not found"):' },
          {
            kind: 'table',
            head: ['Area', 'Questions answered'],
            rows: [
              ['Student', 'Exam scores, upcoming exams, registered courses'],
              ['Programs', 'Course details, required courses, course duration, tuition fees'],
              ['Library', 'Check a book, library announcements and events'],
              ['Clubs', 'Club list, members, announcements, club details'],
              ['Building & security', 'Building contacts, lost and found'],
              ['Timetables', 'Semester start and end dates'],
              ['Infrastructure', 'Campus list'],
            ],
          },
          { kind: 'p', text: 'I also registered each handler in the bot router so Dialogflow\'s intent tags reach the right query.' },
        ],
      },
    ],
  },
]

export function findCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug)
}

export const caseStudyHref = (slug: string) => `/projects/${slug}/`

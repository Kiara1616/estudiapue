// Repaso teórico de Estadística U3. Fuentes: seis presentaciones del curso; diagnósticos y sobreajuste como complementos.
export const ESTADISTICA_U3_LABS = [
  {
    "id": "est-u3-pearson",
    "number": 1,
    "title": "Correlación de Pearson",
    "shortTitle": "Correlación de Pearson",
    "subtitle": "8 preguntas teóricas de alternativas",
    "sourceFile": "13_1 C. Pearson.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "📈",
    "sections": [
      {
        "id": "est-u3-pearson-s1",
        "title": "Correlación de Pearson",
        "icon": "📈",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-pearson-q1",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué mide Pearson?",
        "options": [
          "La fuerza y dirección de una relación lineal",
          "La diferencia de medias",
          "La frecuencia de categorías",
          "La relación entre rangos"
        ],
        "answer": 0,
        "explanation": "Pearson mide asociación lineal entre dos variables cuantitativas.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q2",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué indica r = −0.90?",
        "options": [
          "Relación positiva fuerte",
          "Relación lineal negativa fuerte",
          "Ausencia de relación lineal",
          "Relación negativa débil"
        ],
        "answer": 1,
        "explanation": "La intensidad depende del valor absoluto; el signo indica dirección.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q3",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué significa r = 0?",
        "options": [
          "Independencia demostrada",
          "Relación inversa perfecta",
          "Ausencia de correlación lineal",
          "Causalidad demostrada"
        ],
        "answer": 2,
        "explanation": "Puede existir una relación no lineal aunque r sea cero.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q4",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué prueba de normalidad presenta el PDF de Pearson?",
        "options": [
          "F de Fisher",
          "Chi cuadrado de independencia",
          "Durbin-Watson",
          "Kolmogorov-Smirnov"
        ],
        "answer": 3,
        "explanation": "El material presenta Z de Kolmogorov-Smirnov.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q5",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cuál es H₀ en la prueba de normalidad?",
        "options": [
          "La distribución es normal",
          "La distribución no es normal",
          "Existe correlación",
          "Las medias son distintas"
        ],
        "answer": 0,
        "explanation": "La normalidad es la hipótesis nula del contraste presentado.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q6",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Con α = 0.05 y p = 0.02 en una prueba de correlación, ¿qué corresponde?",
        "options": [
          "No rechazar H₀",
          "Rechazar H₀",
          "Demostrar causalidad",
          "Concluir normalidad"
        ],
        "answer": 1,
        "explanation": "El p-valor es menor que el nivel de significancia.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q7",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué expresa Sxy en la fórmula de Pearson?",
        "options": [
          "Pendiente",
          "Varianza residual",
          "Covarianza",
          "Intercepto"
        ],
        "answer": 2,
        "explanation": "r = Sxy/(Sx·Sy).",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      },
      {
        "id": "est-u3-pearson-q8",
        "sectionId": "est-u3-pearson-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cuál es el nivel investigativo de la correlación?",
        "options": [
          "Aplicativo",
          "Exploratorio",
          "Descriptivo",
          "Relacional"
        ],
        "answer": 3,
        "explanation": "El esquema del docente ubica la correlación en el nivel relacional.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Pearson.",
        "tags": [
          "Correlación de Pearson"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-pearson-q1-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Qué mide Pearson?",
        "back": "La fuerza y dirección de una relación lineal\n\nPearson mide asociación lineal entre dos variables cuantitativas.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q2-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Qué indica r = −0.90?",
        "back": "Relación lineal negativa fuerte\n\nLa intensidad depende del valor absoluto; el signo indica dirección.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q3-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Qué significa r = 0?",
        "back": "Ausencia de correlación lineal\n\nPuede existir una relación no lineal aunque r sea cero.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q4-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Qué prueba de normalidad presenta el PDF de Pearson?",
        "back": "Kolmogorov-Smirnov\n\nEl material presenta Z de Kolmogorov-Smirnov.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q5-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Cuál es H₀ en la prueba de normalidad?",
        "back": "La distribución es normal\n\nLa normalidad es la hipótesis nula del contraste presentado.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q6-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "Con α = 0.05 y p = 0.02 en una prueba de correlación, ¿qué corresponde?",
        "back": "Rechazar H₀\n\nEl p-valor es menor que el nivel de significancia.",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q7-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Qué expresa Sxy en la fórmula de Pearson?",
        "back": "Covarianza\n\nr = Sxy/(Sx·Sy).",
        "tag": "Correlación de Pearson"
      },
      {
        "id": "est-u3-pearson-q8-fc",
        "sectionId": "est-u3-pearson-s1",
        "front": "¿Cuál es el nivel investigativo de la correlación?",
        "back": "Relacional\n\nEl esquema del docente ubica la correlación en el nivel relacional.",
        "tag": "Correlación de Pearson"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-pearson-q1-cs",
        "title": "¿Qué mide Pearson?",
        "category": "Correlación de Pearson",
        "summary": "La fuerza y dirección de una relación lineal. Pearson mide asociación lineal entre dos variables cuantitativas."
      },
      {
        "id": "est-u3-pearson-q2-cs",
        "title": "¿Qué indica r = −0.90?",
        "category": "Correlación de Pearson",
        "summary": "Relación lineal negativa fuerte. La intensidad depende del valor absoluto; el signo indica dirección."
      },
      {
        "id": "est-u3-pearson-q3-cs",
        "title": "¿Qué significa r = 0?",
        "category": "Correlación de Pearson",
        "summary": "Ausencia de correlación lineal. Puede existir una relación no lineal aunque r sea cero."
      },
      {
        "id": "est-u3-pearson-q4-cs",
        "title": "¿Qué prueba de normalidad presenta el PDF de Pearson?",
        "category": "Correlación de Pearson",
        "summary": "Kolmogorov-Smirnov. El material presenta Z de Kolmogorov-Smirnov."
      },
      {
        "id": "est-u3-pearson-q5-cs",
        "title": "¿Cuál es H₀ en la prueba de normalidad?",
        "category": "Correlación de Pearson",
        "summary": "La distribución es normal. La normalidad es la hipótesis nula del contraste presentado."
      },
      {
        "id": "est-u3-pearson-q6-cs",
        "title": "Con α = 0.05 y p = 0.02 en una prueba de correlación, ¿qué corresponde?",
        "category": "Correlación de Pearson",
        "summary": "Rechazar H₀. El p-valor es menor que el nivel de significancia."
      },
      {
        "id": "est-u3-pearson-q7-cs",
        "title": "¿Qué expresa Sxy en la fórmula de Pearson?",
        "category": "Correlación de Pearson",
        "summary": "Covarianza. r = Sxy/(Sx·Sy)."
      },
      {
        "id": "est-u3-pearson-q8-cs",
        "title": "¿Cuál es el nivel investigativo de la correlación?",
        "category": "Correlación de Pearson",
        "summary": "Relacional. El esquema del docente ubica la correlación en el nivel relacional."
      }
    ]
  },
  {
    "id": "est-u3-spearman",
    "number": 2,
    "title": "Correlación de Spearman",
    "shortTitle": "Correlación de Spearman",
    "subtitle": "7 preguntas teóricas de alternativas",
    "sourceFile": "13B_1_Correlación de Spearman.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "🔢",
    "sections": [
      {
        "id": "est-u3-spearman-s1",
        "title": "Correlación de Spearman",
        "icon": "🔢",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-spearman-q1",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué tipo de prueba es Spearman?",
        "options": [
          "Paramétrica de medias",
          "No paramétrica",
          "Regresión lineal",
          "Prueba de normalidad"
        ],
        "answer": 1,
        "explanation": "Spearman no requiere normalidad.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q2",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué datos son adecuados para Spearman?",
        "options": [
          "Solo nominales sin orden",
          "Solo normales",
          "Ordinales o numéricos sin normalidad",
          "Solo variables binarias"
        ],
        "answer": 2,
        "explanation": "El PDF destaca datos ordinales o de intervalo sin normalidad.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q3",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cómo se denomina su coeficiente?",
        "options": [
          "R cuadrado",
          "Beta",
          "F",
          "Rho"
        ],
        "answer": 3,
        "explanation": "Se utiliza el coeficiente Rho de Spearman.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q4",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Con qué trabaja Spearman?",
        "options": [
          "Rangos",
          "Residuos",
          "Medias de grupos",
          "Pesos neuronales"
        ],
        "answer": 0,
        "explanation": "Ordena los valores mediante rangos.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q5",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cuál es el propósito del contraste presentado?",
        "options": [
          "Predecir una categoría",
          "Demostrar correlación y medir su grado",
          "Comparar medias independientes",
          "Estimar una recta"
        ],
        "answer": 1,
        "explanation": "El material distingue contraste y medida de correlación.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q6",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué relación puede captar Spearman?",
        "options": [
          "Solo lineal perfecta",
          "Únicamente causal",
          "Monótona",
          "Solo nominal"
        ],
        "answer": 2,
        "explanation": "La correlación por rangos mide asociación monótona.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      },
      {
        "id": "est-u3-spearman-q7",
        "sectionId": "est-u3-spearman-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "Según el PDF, ¿cuándo pueden tratarse algunas escalas ordinales como numéricas por convención?",
        "options": [
          "Con dos categorías sin orden",
          "Con cualquier número de categorías",
          "Solo con correlación negativa",
          "Con muchas categorías y distribución normal"
        ],
        "answer": 3,
        "explanation": "Son las dos condiciones mencionadas por McGuigan y Siegel.",
        "hint": "Recuerda la finalidad y los conceptos de Correlación de Spearman.",
        "tags": [
          "Correlación de Spearman"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-spearman-q1-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Qué tipo de prueba es Spearman?",
        "back": "No paramétrica\n\nSpearman no requiere normalidad.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q2-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Qué datos son adecuados para Spearman?",
        "back": "Ordinales o numéricos sin normalidad\n\nEl PDF destaca datos ordinales o de intervalo sin normalidad.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q3-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Cómo se denomina su coeficiente?",
        "back": "Rho\n\nSe utiliza el coeficiente Rho de Spearman.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q4-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Con qué trabaja Spearman?",
        "back": "Rangos\n\nOrdena los valores mediante rangos.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q5-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Cuál es el propósito del contraste presentado?",
        "back": "Demostrar correlación y medir su grado\n\nEl material distingue contraste y medida de correlación.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q6-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "¿Qué relación puede captar Spearman?",
        "back": "Monótona\n\nLa correlación por rangos mide asociación monótona.",
        "tag": "Correlación de Spearman"
      },
      {
        "id": "est-u3-spearman-q7-fc",
        "sectionId": "est-u3-spearman-s1",
        "front": "Según el PDF, ¿cuándo pueden tratarse algunas escalas ordinales como numéricas por convención?",
        "back": "Con muchas categorías y distribución normal\n\nSon las dos condiciones mencionadas por McGuigan y Siegel.",
        "tag": "Correlación de Spearman"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-spearman-q1-cs",
        "title": "¿Qué tipo de prueba es Spearman?",
        "category": "Correlación de Spearman",
        "summary": "No paramétrica. Spearman no requiere normalidad."
      },
      {
        "id": "est-u3-spearman-q2-cs",
        "title": "¿Qué datos son adecuados para Spearman?",
        "category": "Correlación de Spearman",
        "summary": "Ordinales o numéricos sin normalidad. El PDF destaca datos ordinales o de intervalo sin normalidad."
      },
      {
        "id": "est-u3-spearman-q3-cs",
        "title": "¿Cómo se denomina su coeficiente?",
        "category": "Correlación de Spearman",
        "summary": "Rho. Se utiliza el coeficiente Rho de Spearman."
      },
      {
        "id": "est-u3-spearman-q4-cs",
        "title": "¿Con qué trabaja Spearman?",
        "category": "Correlación de Spearman",
        "summary": "Rangos. Ordena los valores mediante rangos."
      },
      {
        "id": "est-u3-spearman-q5-cs",
        "title": "¿Cuál es el propósito del contraste presentado?",
        "category": "Correlación de Spearman",
        "summary": "Demostrar correlación y medir su grado. El material distingue contraste y medida de correlación."
      },
      {
        "id": "est-u3-spearman-q6-cs",
        "title": "¿Qué relación puede captar Spearman?",
        "category": "Correlación de Spearman",
        "summary": "Monótona. La correlación por rangos mide asociación monótona."
      },
      {
        "id": "est-u3-spearman-q7-cs",
        "title": "Según el PDF, ¿cuándo pueden tratarse algunas escalas ordinales como numéricas por convención?",
        "category": "Correlación de Spearman",
        "summary": "Con muchas categorías y distribución normal. Son las dos condiciones mencionadas por McGuigan y Siegel."
      }
    ]
  },
  {
    "id": "est-u3-simple",
    "number": 3,
    "title": "Regresión lineal simple",
    "shortTitle": "Regresión lineal simple",
    "subtitle": "8 preguntas teóricas de alternativas",
    "sourceFile": "14A_1 Regresion lineal simple.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "📏",
    "sections": [
      {
        "id": "est-u3-simple-s1",
        "title": "Regresión lineal simple",
        "icon": "📏",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-simple-q1",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Cuál es el objetivo de la regresión simple?",
        "options": [
          "Agrupar sin etiquetas",
          "Predecir varias Y a la vez",
          "Predecir Y a partir de una X",
          "Medir exclusivamente rangos"
        ],
        "answer": 2,
        "explanation": "La regresión simple utiliza una variable independiente.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q2",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cómo se denomina Y?",
        "options": [
          "Exógena o independiente",
          "Dummy",
          "Residuo",
          "Endógena o dependiente"
        ],
        "answer": 3,
        "explanation": "Y es la variable respuesta.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q3",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué representa la pendiente?",
        "options": [
          "Cambio esperado en Y por unidad de X",
          "Valor de Y cuando X vale cero",
          "Varianza del error",
          "Proporción de aciertos"
        ],
        "answer": 0,
        "explanation": "El coeficiente de X determina la pendiente.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q4",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué representa el intercepto?",
        "options": [
          "Cambio de Y por unidad de X",
          "Valor predicho de Y cuando X = 0",
          "Correlación entre X e Y",
          "Error de predicción"
        ],
        "answer": 1,
        "explanation": "Es la constante del modelo.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q5",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué mide R²?",
        "options": [
          "Dirección de la correlación",
          "Nivel de significancia",
          "Proporción de variabilidad explicada",
          "Número de predictores"
        ],
        "answer": 2,
        "explanation": "El coeficiente de determinación mide el ajuste.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q6",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "Si R² = 0.80, ¿qué significa?",
        "options": [
          "El 80 % de casos son clasificados correctamente",
          "La pendiente es 0.80",
          "El p-valor es 0.80",
          "El modelo explica el 80 % de la variabilidad de Y"
        ],
        "answer": 3,
        "explanation": "R² no equivale a accuracy.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q7",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué tipo de variable dependiente corresponde a regresión lineal?",
        "options": [
          "Numérica",
          "Nominal exclusivamente",
          "Ordinal exclusivamente",
          "Categórica binaria exclusivamente"
        ],
        "answer": 0,
        "explanation": "El esquema del docente diferencia lineal y logística por la variable endógena.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      },
      {
        "id": "est-u3-simple-q8",
        "sectionId": "est-u3-simple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué regresión corresponde a una respuesta de dos categorías?",
        "options": [
          "Lineal simple",
          "Logística binaria",
          "Lineal múltiple",
          "Correlación de Pearson"
        ],
        "answer": 1,
        "explanation": "La logística binaria modela una respuesta binaria.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal simple.",
        "tags": [
          "Regresión lineal simple"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-simple-q1-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Cuál es el objetivo de la regresión simple?",
        "back": "Predecir Y a partir de una X\n\nLa regresión simple utiliza una variable independiente.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q2-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Cómo se denomina Y?",
        "back": "Endógena o dependiente\n\nY es la variable respuesta.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q3-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Qué representa la pendiente?",
        "back": "Cambio esperado en Y por unidad de X\n\nEl coeficiente de X determina la pendiente.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q4-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Qué representa el intercepto?",
        "back": "Valor predicho de Y cuando X = 0\n\nEs la constante del modelo.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q5-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Qué mide R²?",
        "back": "Proporción de variabilidad explicada\n\nEl coeficiente de determinación mide el ajuste.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q6-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "Si R² = 0.80, ¿qué significa?",
        "back": "El modelo explica el 80 % de la variabilidad de Y\n\nR² no equivale a accuracy.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q7-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Qué tipo de variable dependiente corresponde a regresión lineal?",
        "back": "Numérica\n\nEl esquema del docente diferencia lineal y logística por la variable endógena.",
        "tag": "Regresión lineal simple"
      },
      {
        "id": "est-u3-simple-q8-fc",
        "sectionId": "est-u3-simple-s1",
        "front": "¿Qué regresión corresponde a una respuesta de dos categorías?",
        "back": "Logística binaria\n\nLa logística binaria modela una respuesta binaria.",
        "tag": "Regresión lineal simple"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-simple-q1-cs",
        "title": "¿Cuál es el objetivo de la regresión simple?",
        "category": "Regresión lineal simple",
        "summary": "Predecir Y a partir de una X. La regresión simple utiliza una variable independiente."
      },
      {
        "id": "est-u3-simple-q2-cs",
        "title": "¿Cómo se denomina Y?",
        "category": "Regresión lineal simple",
        "summary": "Endógena o dependiente. Y es la variable respuesta."
      },
      {
        "id": "est-u3-simple-q3-cs",
        "title": "¿Qué representa la pendiente?",
        "category": "Regresión lineal simple",
        "summary": "Cambio esperado en Y por unidad de X. El coeficiente de X determina la pendiente."
      },
      {
        "id": "est-u3-simple-q4-cs",
        "title": "¿Qué representa el intercepto?",
        "category": "Regresión lineal simple",
        "summary": "Valor predicho de Y cuando X = 0. Es la constante del modelo."
      },
      {
        "id": "est-u3-simple-q5-cs",
        "title": "¿Qué mide R²?",
        "category": "Regresión lineal simple",
        "summary": "Proporción de variabilidad explicada. El coeficiente de determinación mide el ajuste."
      },
      {
        "id": "est-u3-simple-q6-cs",
        "title": "Si R² = 0.80, ¿qué significa?",
        "category": "Regresión lineal simple",
        "summary": "El modelo explica el 80 % de la variabilidad de Y. R² no equivale a accuracy."
      },
      {
        "id": "est-u3-simple-q7-cs",
        "title": "¿Qué tipo de variable dependiente corresponde a regresión lineal?",
        "category": "Regresión lineal simple",
        "summary": "Numérica. El esquema del docente diferencia lineal y logística por la variable endógena."
      },
      {
        "id": "est-u3-simple-q8-cs",
        "title": "¿Qué regresión corresponde a una respuesta de dos categorías?",
        "category": "Regresión lineal simple",
        "summary": "Logística binaria. La logística binaria modela una respuesta binaria."
      }
    ]
  },
  {
    "id": "est-u3-multiple",
    "number": 4,
    "title": "Regresión lineal múltiple",
    "shortTitle": "Regresión lineal múltiple",
    "subtitle": "10 preguntas teóricas de alternativas",
    "sourceFile": "14B_1 Regresion lineal múltiple.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "📊",
    "sections": [
      {
        "id": "est-u3-multiple-s1",
        "title": "Regresión lineal múltiple",
        "icon": "📊",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-multiple-q1",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Cuántas variables independientes tiene la regresión múltiple?",
        "options": [
          "Exactamente una",
          "Ninguna",
          "Exactamente cuatro",
          "Dos o más"
        ],
        "answer": 3,
        "explanation": "El modelo combina varios predictores para una respuesta cuantitativa.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q2",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Cómo se interpreta un coeficiente de X₁?",
        "options": [
          "Cambio esperado en Y manteniendo las demás X constantes",
          "Cambio de todas las X a la vez",
          "Correlación de los residuos",
          "Valor del intercepto"
        ],
        "answer": 0,
        "explanation": "Se interpreta controlando los otros predictores.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q3",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué es el residuo?",
        "options": [
          "Y predicha más Y real",
          "Y real menos Y predicha",
          "R cuadrado menos R",
          "Pendiente menos intercepto"
        ],
        "answer": 1,
        "explanation": "e = Y − Ŷ.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q4",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué significa homocedasticidad?",
        "options": [
          "Media creciente de los errores",
          "Correlación entre predictores",
          "Varianza constante de los errores",
          "Ausencia de pendiente"
        ],
        "answer": 2,
        "explanation": "La dispersión de errores debe mantenerse constante.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q5",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué es multicolinealidad?",
        "options": [
          "Relación entre Y y su predicción",
          "Varianza constante",
          "Distribución normal de Y",
          "Dependencia lineal entre predictores"
        ],
        "answer": 3,
        "explanation": "La multicolinealidad dificulta separar los efectos de las X.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q6",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué es una variable dummy?",
        "options": [
          "Indicadora, normalmente 0 o 1",
          "Residuo estandarizado",
          "Coeficiente de determinación",
          "Variable dependiente continua"
        ],
        "answer": 0,
        "explanation": "Permite representar categorías mediante indicadores.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q7",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué evalúa la prueba F global?",
        "options": [
          "Significancia exclusiva del intercepto",
          "Significancia conjunta de los predictores",
          "Normalidad de cada X",
          "Orden de los rangos"
        ],
        "answer": 1,
        "explanation": "Contrasta si todos los coeficientes de pendiente son cero.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q8",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué prueba evalúa un coeficiente individual?",
        "options": [
          "F global",
          "Kolmogorov-Smirnov",
          "t de Student",
          "Chi cuadrado de homogeneidad"
        ],
        "answer": 2,
        "explanation": "La prueba t contrasta un coeficiente individual.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q9",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué evalúa Durbin-Watson?",
        "options": [
          "Correlación por rangos",
          "Precisión de clasificación",
          "Cantidad de capas",
          "Autocorrelación de residuos"
        ],
        "answer": 3,
        "explanation": "Es un diagnóstico de dependencia serial de residuos.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      },
      {
        "id": "est-u3-multiple-q10",
        "sectionId": "est-u3-multiple-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué considera R² ajustado?",
        "options": [
          "Cantidad de predictores y tamaño de muestra",
          "Solo el signo de r",
          "Solo la cantidad de clases",
          "Solo el intercepto"
        ],
        "answer": 0,
        "explanation": "Ajusta R² penalizando la complejidad del modelo.",
        "hint": "Recuerda la finalidad y los conceptos de Regresión lineal múltiple.",
        "tags": [
          "Regresión lineal múltiple"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-multiple-q1-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Cuántas variables independientes tiene la regresión múltiple?",
        "back": "Dos o más\n\nEl modelo combina varios predictores para una respuesta cuantitativa.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q2-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Cómo se interpreta un coeficiente de X₁?",
        "back": "Cambio esperado en Y manteniendo las demás X constantes\n\nSe interpreta controlando los otros predictores.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q3-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué es el residuo?",
        "back": "Y real menos Y predicha\n\ne = Y − Ŷ.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q4-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué significa homocedasticidad?",
        "back": "Varianza constante de los errores\n\nLa dispersión de errores debe mantenerse constante.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q5-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué es multicolinealidad?",
        "back": "Dependencia lineal entre predictores\n\nLa multicolinealidad dificulta separar los efectos de las X.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q6-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué es una variable dummy?",
        "back": "Indicadora, normalmente 0 o 1\n\nPermite representar categorías mediante indicadores.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q7-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué evalúa la prueba F global?",
        "back": "Significancia conjunta de los predictores\n\nContrasta si todos los coeficientes de pendiente son cero.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q8-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué prueba evalúa un coeficiente individual?",
        "back": "t de Student\n\nLa prueba t contrasta un coeficiente individual.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q9-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué evalúa Durbin-Watson?",
        "back": "Autocorrelación de residuos\n\nEs un diagnóstico de dependencia serial de residuos.",
        "tag": "Regresión lineal múltiple"
      },
      {
        "id": "est-u3-multiple-q10-fc",
        "sectionId": "est-u3-multiple-s1",
        "front": "¿Qué considera R² ajustado?",
        "back": "Cantidad de predictores y tamaño de muestra\n\nAjusta R² penalizando la complejidad del modelo.",
        "tag": "Regresión lineal múltiple"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-multiple-q1-cs",
        "title": "¿Cuántas variables independientes tiene la regresión múltiple?",
        "category": "Regresión lineal múltiple",
        "summary": "Dos o más. El modelo combina varios predictores para una respuesta cuantitativa."
      },
      {
        "id": "est-u3-multiple-q2-cs",
        "title": "¿Cómo se interpreta un coeficiente de X₁?",
        "category": "Regresión lineal múltiple",
        "summary": "Cambio esperado en Y manteniendo las demás X constantes. Se interpreta controlando los otros predictores."
      },
      {
        "id": "est-u3-multiple-q3-cs",
        "title": "¿Qué es el residuo?",
        "category": "Regresión lineal múltiple",
        "summary": "Y real menos Y predicha. e = Y − Ŷ."
      },
      {
        "id": "est-u3-multiple-q4-cs",
        "title": "¿Qué significa homocedasticidad?",
        "category": "Regresión lineal múltiple",
        "summary": "Varianza constante de los errores. La dispersión de errores debe mantenerse constante."
      },
      {
        "id": "est-u3-multiple-q5-cs",
        "title": "¿Qué es multicolinealidad?",
        "category": "Regresión lineal múltiple",
        "summary": "Dependencia lineal entre predictores. La multicolinealidad dificulta separar los efectos de las X."
      },
      {
        "id": "est-u3-multiple-q6-cs",
        "title": "¿Qué es una variable dummy?",
        "category": "Regresión lineal múltiple",
        "summary": "Indicadora, normalmente 0 o 1. Permite representar categorías mediante indicadores."
      },
      {
        "id": "est-u3-multiple-q7-cs",
        "title": "¿Qué evalúa la prueba F global?",
        "category": "Regresión lineal múltiple",
        "summary": "Significancia conjunta de los predictores. Contrasta si todos los coeficientes de pendiente son cero."
      },
      {
        "id": "est-u3-multiple-q8-cs",
        "title": "¿Qué prueba evalúa un coeficiente individual?",
        "category": "Regresión lineal múltiple",
        "summary": "t de Student. La prueba t contrasta un coeficiente individual."
      },
      {
        "id": "est-u3-multiple-q9-cs",
        "title": "¿Qué evalúa Durbin-Watson?",
        "category": "Regresión lineal múltiple",
        "summary": "Autocorrelación de residuos. Es un diagnóstico de dependencia serial de residuos."
      },
      {
        "id": "est-u3-multiple-q10-cs",
        "title": "¿Qué considera R² ajustado?",
        "category": "Regresión lineal múltiple",
        "summary": "Cantidad de predictores y tamaño de muestra. Ajusta R² penalizando la complejidad del modelo."
      }
    ]
  },
  {
    "id": "est-u3-arbol",
    "number": 5,
    "title": "Árboles de decisión",
    "shortTitle": "Árboles de decisión",
    "subtitle": "8 preguntas teóricas de alternativas",
    "sourceFile": "15 Árbol de decisiones Python.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "🌳",
    "sections": [
      {
        "id": "est-u3-arbol-s1",
        "title": "Árboles de decisión",
        "icon": "🌳",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-arbol-q1",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Cómo funciona un árbol de decisión?",
        "options": [
          "Mediante condiciones lógicas sucesivas",
          "Mediante rangos exclusivamente",
          "Mediante agrupamiento sin reglas",
          "Mediante una sola pendiente"
        ],
        "answer": 0,
        "explanation": "El PDF describe reglas y condiciones sucesivas.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q2",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué técnica es no supervisada según el esquema del PDF?",
        "options": [
          "Clasificación k-NN",
          "Agrupamiento",
          "Árbol de regresión",
          "Predicción supervisada"
        ],
        "answer": 1,
        "explanation": "Clustering y asociación son no supervisados.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q3",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué representa una hoja del árbol?",
        "options": [
          "Primera condición",
          "Variable de entrada exclusivamente",
          "Predicción final",
          "Función de activación"
        ],
        "answer": 2,
        "explanation": "La hoja termina el recorrido de decisión.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q4",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué predice un árbol de clasificación?",
        "options": [
          "Solo valores continuos",
          "Rangos de correlación",
          "Pesos de neuronas",
          "Categorías"
        ],
        "answer": 3,
        "explanation": "La clasificación asigna clases.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q5",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué predice un árbol de regresión?",
        "options": [
          "Valores numéricos",
          "Solo categorías nominales",
          "Hipótesis nulas",
          "Rangos ordinales exclusivamente"
        ],
        "answer": 0,
        "explanation": "La regresión estima una respuesta numérica.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q6",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué se utiliza en el ejemplo del PDF para evaluar la precisión?",
        "options": [
          "Solo la pendiente",
          "Tabla de contingencia y performance",
          "Solo Rho de Spearman",
          "Solo normalidad"
        ],
        "answer": 1,
        "explanation": "El ejemplo pide tabla de contingencia y precisión.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q7",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué nivel corresponde a la creación del modelo según el esquema del docente?",
        "options": [
          "Descriptivo",
          "Exploratorio",
          "Predictivo",
          "Relacional"
        ],
        "answer": 2,
        "explanation": "La creación del modelo aparece en el nivel predictivo.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      },
      {
        "id": "est-u3-arbol-q8",
        "sectionId": "est-u3-arbol-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué es el sobreajuste?",
        "options": [
          "Ausencia total de entrenamiento",
          "Normalidad de residuos",
          "Correlación perfecta necesariamente causal",
          "Buen ajuste de entrenamiento con mala generalización"
        ],
        "answer": 3,
        "explanation": "Es un concepto complementario de evaluación predictiva.",
        "hint": "Recuerda la finalidad y los conceptos de Árboles de decisión.",
        "tags": [
          "Árboles de decisión"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-arbol-q1-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Cómo funciona un árbol de decisión?",
        "back": "Mediante condiciones lógicas sucesivas\n\nEl PDF describe reglas y condiciones sucesivas.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q2-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué técnica es no supervisada según el esquema del PDF?",
        "back": "Agrupamiento\n\nClustering y asociación son no supervisados.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q3-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué representa una hoja del árbol?",
        "back": "Predicción final\n\nLa hoja termina el recorrido de decisión.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q4-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué predice un árbol de clasificación?",
        "back": "Categorías\n\nLa clasificación asigna clases.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q5-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué predice un árbol de regresión?",
        "back": "Valores numéricos\n\nLa regresión estima una respuesta numérica.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q6-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué se utiliza en el ejemplo del PDF para evaluar la precisión?",
        "back": "Tabla de contingencia y performance\n\nEl ejemplo pide tabla de contingencia y precisión.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q7-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué nivel corresponde a la creación del modelo según el esquema del docente?",
        "back": "Predictivo\n\nLa creación del modelo aparece en el nivel predictivo.",
        "tag": "Árboles de decisión"
      },
      {
        "id": "est-u3-arbol-q8-fc",
        "sectionId": "est-u3-arbol-s1",
        "front": "¿Qué es el sobreajuste?",
        "back": "Buen ajuste de entrenamiento con mala generalización\n\nEs un concepto complementario de evaluación predictiva.",
        "tag": "Árboles de decisión"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-arbol-q1-cs",
        "title": "¿Cómo funciona un árbol de decisión?",
        "category": "Árboles de decisión",
        "summary": "Mediante condiciones lógicas sucesivas. El PDF describe reglas y condiciones sucesivas."
      },
      {
        "id": "est-u3-arbol-q2-cs",
        "title": "¿Qué técnica es no supervisada según el esquema del PDF?",
        "category": "Árboles de decisión",
        "summary": "Agrupamiento. Clustering y asociación son no supervisados."
      },
      {
        "id": "est-u3-arbol-q3-cs",
        "title": "¿Qué representa una hoja del árbol?",
        "category": "Árboles de decisión",
        "summary": "Predicción final. La hoja termina el recorrido de decisión."
      },
      {
        "id": "est-u3-arbol-q4-cs",
        "title": "¿Qué predice un árbol de clasificación?",
        "category": "Árboles de decisión",
        "summary": "Categorías. La clasificación asigna clases."
      },
      {
        "id": "est-u3-arbol-q5-cs",
        "title": "¿Qué predice un árbol de regresión?",
        "category": "Árboles de decisión",
        "summary": "Valores numéricos. La regresión estima una respuesta numérica."
      },
      {
        "id": "est-u3-arbol-q6-cs",
        "title": "¿Qué se utiliza en el ejemplo del PDF para evaluar la precisión?",
        "category": "Árboles de decisión",
        "summary": "Tabla de contingencia y performance. El ejemplo pide tabla de contingencia y precisión."
      },
      {
        "id": "est-u3-arbol-q7-cs",
        "title": "¿Qué nivel corresponde a la creación del modelo según el esquema del docente?",
        "category": "Árboles de decisión",
        "summary": "Predictivo. La creación del modelo aparece en el nivel predictivo."
      },
      {
        "id": "est-u3-arbol-q8-cs",
        "title": "¿Qué es el sobreajuste?",
        "category": "Árboles de decisión",
        "summary": "Buen ajuste de entrenamiento con mala generalización. Es un concepto complementario de evaluación predictiva."
      }
    ]
  },
  {
    "id": "est-u3-red",
    "number": 6,
    "title": "Redes neuronales artificiales",
    "shortTitle": "Redes neuronales artificiales",
    "subtitle": "9 preguntas teóricas de alternativas",
    "sourceFile": "16_1_Redes neuronales artificiales.pdf",
    "color": "#168c87",
    "colorDark": "#10716d",
    "icon": "🧠",
    "sections": [
      {
        "id": "est-u3-red-s1",
        "title": "Redes neuronales artificiales",
        "icon": "🧠",
        "description": "Conceptos, interpretación y diferencias"
      }
    ],
    "questions": [
      {
        "id": "est-u3-red-q1",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Cuál es la finalidad de una red neuronal predictiva?",
        "options": [
          "Demostrar causalidad automáticamente",
          "Aprender patrones para predecir nuevas observaciones",
          "Ordenar datos exclusivamente",
          "Calcular solo medias"
        ],
        "answer": 1,
        "explanation": "Las redes aprenden patrones de los datos.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q2",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué recibe la capa de entrada?",
        "options": [
          "Predicción final exclusivamente",
          "Tabla de contingencia",
          "Variables predictoras",
          "Coeficiente R²"
        ],
        "answer": 2,
        "explanation": "La capa de entrada recibe las características.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q3",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué función cumplen los pesos?",
        "options": [
          "Contar exclusivamente las clases",
          "Sustituir las entradas",
          "Medir el p-valor",
          "Ponderar las entradas"
        ],
        "answer": 3,
        "explanation": "Los pesos controlan la contribución de cada entrada.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q4",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué hace la función de activación?",
        "options": [
          "Transforma la suma ponderada",
          "Elimina todas las variables",
          "Calcula exclusivamente R²",
          "Ordena observaciones por rango"
        ],
        "answer": 0,
        "explanation": "La salida depende de la activación aplicada.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q5",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué problema es de clasificación según el PDF?",
        "options": [
          "Tiempo de respuesta de un servidor",
          "Detección de spam",
          "Estimación de salario continuo",
          "Predicción de temperatura"
        ],
        "answer": 1,
        "explanation": "Spam es una categoría.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q6",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué problema es de regresión según el PDF?",
        "options": [
          "Detección de spam",
          "Clasificación de correos",
          "Tiempo de respuesta de un servidor",
          "Tipo de aprendizaje"
        ],
        "answer": 2,
        "explanation": "El tiempo es una respuesta numérica.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q7",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "easy",
        "prompt": "¿Qué modelos combina el ensamblado del ejemplo?",
        "options": [
          "Pearson, Spearman y ANOVA",
          "Solo dos redes idénticas",
          "Kolmogorov y Durbin-Watson",
          "W-J48, k-NN y red neuronal"
        ],
        "answer": 3,
        "explanation": "El caso práctico propone esos tres modelos.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q8",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué permite evaluar una tabla de contingencia en clasificación?",
        "options": [
          "Coincidencias entre clases reales y predichas",
          "Normalidad de todos los predictores",
          "Pendiente de una recta",
          "Cantidad de capas ocultas"
        ],
        "answer": 0,
        "explanation": "Compara las categorías observadas y predichas.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      },
      {
        "id": "est-u3-red-q9",
        "sectionId": "est-u3-red-s1",
        "type": "mcq",
        "difficulty": "medium",
        "prompt": "¿Qué relaciones pueden aprender las redes neuronales?",
        "options": [
          "Solo lineales",
          "Lineales y no lineales",
          "Solo inversas",
          "Solo de rangos"
        ],
        "answer": 1,
        "explanation": "El PDF destaca relaciones lineales y no lineales.",
        "hint": "Recuerda la finalidad y los conceptos de Redes neuronales artificiales.",
        "tags": [
          "Redes neuronales artificiales"
        ]
      }
    ],
    "flashcards": [
      {
        "id": "est-u3-red-q1-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Cuál es la finalidad de una red neuronal predictiva?",
        "back": "Aprender patrones para predecir nuevas observaciones\n\nLas redes aprenden patrones de los datos.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q2-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué recibe la capa de entrada?",
        "back": "Variables predictoras\n\nLa capa de entrada recibe las características.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q3-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué función cumplen los pesos?",
        "back": "Ponderar las entradas\n\nLos pesos controlan la contribución de cada entrada.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q4-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué hace la función de activación?",
        "back": "Transforma la suma ponderada\n\nLa salida depende de la activación aplicada.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q5-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué problema es de clasificación según el PDF?",
        "back": "Detección de spam\n\nSpam es una categoría.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q6-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué problema es de regresión según el PDF?",
        "back": "Tiempo de respuesta de un servidor\n\nEl tiempo es una respuesta numérica.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q7-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué modelos combina el ensamblado del ejemplo?",
        "back": "W-J48, k-NN y red neuronal\n\nEl caso práctico propone esos tres modelos.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q8-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué permite evaluar una tabla de contingencia en clasificación?",
        "back": "Coincidencias entre clases reales y predichas\n\nCompara las categorías observadas y predichas.",
        "tag": "Redes neuronales artificiales"
      },
      {
        "id": "est-u3-red-q9-fc",
        "sectionId": "est-u3-red-s1",
        "front": "¿Qué relaciones pueden aprender las redes neuronales?",
        "back": "Lineales y no lineales\n\nEl PDF destaca relaciones lineales y no lineales.",
        "tag": "Redes neuronales artificiales"
      }
    ],
    "cheatsheet": [
      {
        "id": "est-u3-red-q1-cs",
        "title": "¿Cuál es la finalidad de una red neuronal predictiva?",
        "category": "Redes neuronales artificiales",
        "summary": "Aprender patrones para predecir nuevas observaciones. Las redes aprenden patrones de los datos."
      },
      {
        "id": "est-u3-red-q2-cs",
        "title": "¿Qué recibe la capa de entrada?",
        "category": "Redes neuronales artificiales",
        "summary": "Variables predictoras. La capa de entrada recibe las características."
      },
      {
        "id": "est-u3-red-q3-cs",
        "title": "¿Qué función cumplen los pesos?",
        "category": "Redes neuronales artificiales",
        "summary": "Ponderar las entradas. Los pesos controlan la contribución de cada entrada."
      },
      {
        "id": "est-u3-red-q4-cs",
        "title": "¿Qué hace la función de activación?",
        "category": "Redes neuronales artificiales",
        "summary": "Transforma la suma ponderada. La salida depende de la activación aplicada."
      },
      {
        "id": "est-u3-red-q5-cs",
        "title": "¿Qué problema es de clasificación según el PDF?",
        "category": "Redes neuronales artificiales",
        "summary": "Detección de spam. Spam es una categoría."
      },
      {
        "id": "est-u3-red-q6-cs",
        "title": "¿Qué problema es de regresión según el PDF?",
        "category": "Redes neuronales artificiales",
        "summary": "Tiempo de respuesta de un servidor. El tiempo es una respuesta numérica."
      },
      {
        "id": "est-u3-red-q7-cs",
        "title": "¿Qué modelos combina el ensamblado del ejemplo?",
        "category": "Redes neuronales artificiales",
        "summary": "W-J48, k-NN y red neuronal. El caso práctico propone esos tres modelos."
      },
      {
        "id": "est-u3-red-q8-cs",
        "title": "¿Qué permite evaluar una tabla de contingencia en clasificación?",
        "category": "Redes neuronales artificiales",
        "summary": "Coincidencias entre clases reales y predichas. Compara las categorías observadas y predichas."
      },
      {
        "id": "est-u3-red-q9-cs",
        "title": "¿Qué relaciones pueden aprender las redes neuronales?",
        "category": "Redes neuronales artificiales",
        "summary": "Lineales y no lineales. El PDF destaca relaciones lineales y no lineales."
      }
    ]
  }
];

export const LAB2_DATA = {
  id: 'lab2',
  number: 2,
  shortTitle: 'Lab 2 · Cadenas LCEL',
  title: 'Parte 2: Composición de Cadenas con LangChain',
  subtitle: 'Runnables, sintaxis LCEL |, StrOutputParser, RunnableLambda y RunnableParallel',
  sourceFile: '2_Cadenas_de_LangChain.ipynb',
  color: '#1cb0f6',
  colorDark: '#1899d6',
  icon: '⛓️',
  sections: [
    {
      id: 'l2-s1',
      title: 'LCEL y Runnables',
      description: 'Interfaz Runnable (invoke, batch, stream), analogía de tuberías Unix, composición con |, input_schema y StrOutputParser.'
    },
    {
      id: 'l2-s2',
      title: 'RunnableLambda y normalización',
      description: 'Conversión de funciones Python y lambdas en Runnables, preprocesamiento con contractions y regex, y cadena de sentimiento de 5 pasos.'
    },
    {
      id: 'l2-s3',
      title: 'Combinación de cadenas en serie',
      description: 'Composición de cadenas como Runnables (grammar_chain | paragraph_generator_chain), disciplina de salida y compatibilidad de interfaces.'
    },
    {
      id: 'l2-s4',
      title: 'Cadenas paralelas con RunnableParallel',
      description: 'Identificación de paralelismo, orden serial vs paralelo, trampa del diccionario literal aislado y arquitectura paralela de 3 tareas LLM.'
    }
  ],
  questions: [
    {
      id: 'l2-q01',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'easy',
      prompt: 'En LangChain, ¿cómo se define exactamente un **Runnable**?',
      code: null,
      options: [
        'Una unidad de trabajo estándar que puede invocarse (`invoke`), procesarse por lotes (`batch`), ejecutarse en streaming (`stream`), transformarse y componerse en cadenas.',
        'Cualquier función pura de Python que reciba una cadena y devuelva un diccionario sin necesidad de envoltorios.',
        'Un tipo especial de modelo LLM que únicamente funciona en servidores Unix locales.',
        'Una base de datos temporal usada para almacenar respuestas cacheadas de Groq.'
      ],
      answer: 0,
      hint: 'Tanto `ChatPromptTemplate`, `ChatOpenAI`, `StrOutputParser` como las propias cadenas implementan esta interfaz.',
      explanation: 'En LangChain, un **runnable** es una unidad de trabajo con interfaz unificada: puede invocarse, ejecutarse por lotes, transmitirse en streaming, transformarse y encadenarse con otros runnables.',
      tags: ['runnable', 'lcel', 'fundamentos']
    },
    {
      id: 'l2-q02',
      sectionId: 'l2-s1',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'En LangChain, tanto `ChatPromptTemplate`, `ChatOpenAI`, `StrOutputParser` como una cadena compuesta `template | llm` son Runnables y comparten métodos como `invoke`, `batch` y `stream`.',
      code: 'chain = template | llm\nprompts = template.batch(questions, config=batch_config)\nresponses = llm.batch(prompts, config=batch_config)',
      answer: true,
      hint: 'Recuerda la comprobación de cordura donde se llamó `template.batch(...)` y `parser.batch(...)`.',
      explanation: 'Verdadero. La consistencia de la interfaz Runnable permite llamar a `invoke`, `batch` y `stream` en plantillas, modelos, analizadores de salida y también en las cadenas formadas a partir de ellos.',
      tags: ['runnable', 'batch', 'interfaz']
    },
    {
      id: 'l2-q03',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'En la sección 1, al ejecutar `prompts = template.batch(questions, config=batch_config)` seguido de `responses = llm.batch(prompts, config=batch_config)`, ¿qué demuestra este patrón?',
      code: 'questions = [\n    {"question": "A que país pertenece el pisco?"},\n    {"question": "Cuándo se fundó el Perú?"},\n    {"question": "Quién es el presidente del Perú?"},\n]\nprompts = template.batch(questions, config=batch_config)\nresponses = llm.batch(prompts, config=batch_config)',
      options: [
        'Que `ChatPromptTemplate` realiza llamadas directas a Groq sin necesitar `ChatOpenAI`.',
        'Que las plantillas también son Runnables y soportan `.batch()` para transformar lotes de diccionarios en lotes de prompts antes de enviarlos al LLM.',
        'Que `batch_config` solo afecta a `ChatPromptTemplate` y no tiene efecto sobre `llm`.',
        'Que el operador `|` es innecesario porque `template.batch` ya devuelve directamente objetos `AIMessage`.'
      ],
      answer: 1,
      hint: 'En Lab 1 usamos `llm.batch`, pero aquí probamos `batch` directamente sobre `template`.',
      explanation: 'Porque `ChatPromptTemplate` es un Runnable igual que `ChatOpenAI`, admite `.batch()` para generar en lote todos los prompts formateados que luego se pasan a `llm.batch(...)`.',
      tags: ['runnable', 'template', 'batch']
    },
    {
      id: 'l2-q04',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Para ilustrar el operador de tubería `|` de LCEL, el notebook ejecuta el siguiente comando Bash de Unix. ¿Cuál es su salida exacta?',
      code: '%%bash\necho hello pipes | rev | tr \'a-z\' \'A-Z\'',
      options: [
        '`HELLO PIPES`',
        '`sepip olleh`',
        '`SEPIP OLLEH`',
        '`PIPES HELLO`'
      ],
      answer: 2,
      hint: '`rev` invierte carácter por carácter la cadena completa, y luego `tr` convierte minúsculas a mayúsculas.',
      explanation: '`echo hello pipes` produce `hello pipes`, `rev` lo invierte carácter a carácter en `sepip olleh`, y `tr \'a-z\' \'A-Z\'` lo pasa a mayúsculas produciendo `SEPIP OLLEH`.',
      tags: ['lcel', 'unix-pipe', 'analogia']
    },
    {
      id: 'l2-q05',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el operador de LCEL que canaliza la salida de un Runnable directamente como entrada del siguiente.',
      code: 'template = ChatPromptTemplate.from_template("Answer the following question: {question}")\nchain = template ________ llm',
      acceptedAnswers: ['|'],
      wordBank: ['|', '>>', '+', '->'],
      hint: 'Es el mismo símbolo de tubería (pipe) usado en la línea de comandos de Unix.',
      explanation: 'LCEL utiliza el operador pipe `|` para componer Runnables de forma declarativa: `template | llm` envía el prompt generado por `template` hacia `llm`.',
      tags: ['lcel', 'pipe', 'sintaxis']
    },
    {
      id: 'l2-q06',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Cuál es el flujo exacto de transformación de datos cuando invocas `chain = template | llm` (sin parser al final)?',
      code: 'chain = template | llm\nanswer = chain.invoke({"question": "En qué año se fundó el Perú?"})',
      options: [
        'entrada → `ChatOpenAI` → `ChatPromptTemplate` → `str`',
        'entrada → `ChatPromptTemplate` → `StrOutputParser` → `ChatOpenAI`',
        'entrada → `AIMessage` → `ChatPromptTemplate` → `dict`',
        'entrada → `ChatPromptTemplate` → `ChatOpenAI` → `AIMessage`'
      ],
      answer: 3,
      hint: 'Sin `StrOutputParser`, la salida final sigue siendo el mensaje devuelto por `ChatOpenAI`.',
      explanation: 'Tal como indica el notebook, la cadena conecta `entrada → ChatPromptTemplate → ChatOpenAI → AIMessage`, por lo que todavía debes leer `answer.content` para ver solo el texto.',
      tags: ['lcel', 'flujo', 'aimessage']
    },
    {
      id: 'l2-q07',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Qué información clave te muestra `chain.input_schema.model_json_schema()` al inspeccionar una cadena LCEL como `chain = template | llm`?',
      code: 'template = ChatPromptTemplate.from_template("Answer the following question: {question}")\nchain = template | llm\nchain.input_schema.model_json_schema()',
      options: [
        'Un esquema JSON de Pydantic cuyo campo `required` indica explícitamente las propiedades obligatorias que debes pasar a `chain` (como `[\'question\']`).',
        'La lista completa de tokens consumidos durante la última llamada a Groq.',
        'El código fuente en Python de `ChatOpenAI` y `ChatPromptTemplate`.',
        'Las claves API configuradas en el entorno de Google Colab.'
      ],
      answer: 0,
      hint: 'El notebook menciona explícitamente el objeto Pydantic y su campo `required`.',
      explanation: '`chain.input_schema.model_json_schema()` devuelve el esquema JSON Pydantic de entrada de la cadena; su campo `required` muestra exactamente qué claves espera el primer Runnable de la cadena.',
      tags: ['pydantic', 'input_schema', 'lcel']
    },
    {
      id: 'l2-q08',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la clase del paquete `langchain_core.output_parsers` que extrae directamente el texto (`str`) de la respuesta del modelo para evitar escribir `.content` repetidamente.',
      code: 'from langchain_core.output_parsers import ________\n\nparser = StrOutputParser()\nchain = template | llm | parser',
      acceptedAnswers: ['StrOutputParser'],
      wordBank: ['StrOutputParser', 'JsonOutputParser', 'TextExtractor', 'ContentParser'],
      hint: 'Su nombre indica que analiza la salida hacia un `Str` (cadena de texto).',
      explanation: '`StrOutputParser` es el analizador de salida más sencillo de LangChain: convierte el `AIMessage` devuelto por el LLM en una cadena `str` lista para usar o encadenar.',
      tags: ['stroutputparser', 'output-parsers', 'lcel']
    },
    {
      id: 'l2-q09',
      sectionId: 'l2-s1',
      type: 'tf',
      difficulty: 'hard',
      prompt: 'Si defines `chain = template | llm | StrOutputParser()`, al invocar `res = chain.invoke({"question": "..."})` debes escribir `print(res.content)` para obtener la cadena de texto.',
      code: 'chain = template | llm | StrOutputParser()\nres = chain.invoke({"question": "Quién inventó el uso del simbolo pipe en los sistemas Unix?"})\nprint(res.content)',
      answer: false,
      hint: '¿Qué tipo de objeto devuelve `StrOutputParser()` al final de la cadena?',
      explanation: 'Falso. `StrOutputParser()` ya extrajo el texto y devolvió un `str` puro. Intentar leer `res.content` lanzará `AttributeError: \'str\' object has no attribute \'content\'`. Basta con usar `print(res)`.',
      tags: ['stroutputparser', 'attributeerror', 'trampa-examen']
    },
    {
      id: 'l2-q10',
      sectionId: 'l2-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'En el notebook se prueban `parser.invoke(\'parse this string\')` y `parser.batch([\'parse this string\', \'and this string too\'])` directamente sobre `parser = StrOutputParser()`. ¿Qué demuestra esto?',
      code: 'parser = StrOutputParser()\nparser.invoke(\'parse this string\')\nparser.batch([\'parse this string\', \'and this string too\'])',
      options: [
        'Que `StrOutputParser` corrige errores de traducción al español automáticamente.',
        'Que `StrOutputParser` también es un Runnable completo con soporte para `invoke`, `batch` y `stream`, y puede aceptar tanto `AIMessage` como `str`.',
        'Que `StrOutputParser` necesita estar conectado obligatoriamente a Groq para poder ejecutarse.',
        'Que `parser.batch` siempre concatena todas las cadenas de entrada en un único `str`.'
      ],
      answer: 1,
      hint: 'Todos los componentes centrales de LangChain implementan la interfaz Runnable.',
      explanation: 'Al ser un Runnable, `StrOutputParser` puede invocarse en solitario con `invoke` o `batch` además de integrarse en cadenas con `|`.',
      tags: ['stroutputparser', 'runnable', 'batch']
    },
    {
      id: 'l2-q11',
      sectionId: 'l2-s1',
      type: 'order',
      difficulty: 'easy',
      prompt: 'Ordena los componentes en una cadena LCEL estándar (como en el ejercicio "Traducción revisitada") para recibir un diccionario y devolver directamente un `str` traducido.',
      code: null,
      items: [
        'Diccionario de entrada con las variables del prompt (ej. idioma origen, destino y enunciado).',
        '`ChatPromptTemplate` que formatea las variables en mensajes de chat.',
        '`ChatOpenAI` (`llm`) que genera un `AIMessage` con la traducción.',
        '`StrOutputParser()` que extrae y devuelve el texto limpio como `str`.'
      ],
      hint: 'Sigue el flujo de izquierda a derecha en `template | llm | parser`.',
      explanation: 'La cadena LCEL fluye en orden estricto: el diccionario entra al `ChatPromptTemplate`, el prompt resultante pasa al `llm`, y el `AIMessage` se limpia con `StrOutputParser()`.',
      tags: ['lcel', 'flujo', 'stroutputparser']
    },
    {
      id: 'l2-q12',
      sectionId: 'l2-s1',
      type: 'match',
      difficulty: 'medium',
      prompt: 'Empareja cada componente o método de la sección 1 con su propósito exacto en LCEL.',
      code: null,
      pairs: [
        { left: 'ChatPromptTemplate', right: 'Transforma un diccionario de variables en mensajes de chat' },
        { left: 'ChatOpenAI', right: 'Invoca al modelo en Groq y devuelve un `AIMessage`' },
        { left: 'StrOutputParser', right: 'Convierte un `AIMessage` en una cadena `str` limpia' },
        { left: 'chain.input_schema.model_json_schema()', right: 'Inspecciona el esquema Pydantic y los campos `required` de entrada' }
      ],
      hint: 'Distingue los 3 runnables centrales de la utilidad de inspección de esquema.',
      explanation: 'Los tres runnables fundamentales (`ChatPromptTemplate`, `ChatOpenAI`, `StrOutputParser`) forman la cadena básica, y `input_schema.model_json_schema()` permite verificar qué datos exige la entrada.',
      tags: ['lcel', 'runnables', 'emparejar']
    },
    {
      id: 'l2-q13',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'easy',
      prompt: 'Dada una función común de Python `def double(x): return 2*x`, ¿qué ocurre al ejecutar `double.invoke(2)`?',
      code: 'def double(x):\n    return 2*x\n\ndouble.invoke(2)',
      options: [
        'Devuelve `4` porque LangChain modifica automáticamente todas las funciones de Python.',
        'Devuelve `None` y emite una advertencia de `GetPassWarning`.',
        'Lanza un `AttributeError` porque una función estándar de Python no tiene método `.invoke()`.',
        'Envía el número `2` al LLM en Groq para multiplicarlo por dos.'
      ],
      answer: 2,
      hint: 'Revisa el bloque `try / except AttributeError` del notebook.',
      explanation: 'Una función Python normal no es un Runnable de LangChain y carece de los métodos `invoke`, `batch` o `stream`, por lo que `double.invoke(2)` lanza `AttributeError`.',
      tags: ['runnablelambda', 'attributeerror', 'python']
    },
    {
      id: 'l2-q14',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la clase de `langchain_core.runnables` que convierte una función arbitraria de Python en un Runnable componible con LCEL.',
      code: 'from langchain_core.runnables import ________\n\nrunnable_double = RunnableLambda(double)\nrunnable_double.invoke(6)  # 12',
      acceptedAnswers: ['RunnableLambda'],
      wordBank: ['RunnableLambda', 'RunnableParallel', 'FunctionRunnable', 'LambdaChain'],
      hint: 'Combina el prefijo `Runnable` con `Lambda`.',
      explanation: '`RunnableLambda` envuelve cualquier función o expresión `lambda` de Python para dotarla de `invoke`, `batch`, `stream` y composición mediante `|`.',
      tags: ['runnablelambda', 'imports', 'lcel']
    },
    {
      id: 'l2-q15',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Qué valor devuelve exactamente la última línea del siguiente fragmento del notebook?',
      code: 'def double(x):\n    return 2*x\n\nrunnable_double = RunnableLambda(double)\nmultiply_by_eight = runnable_double | runnable_double | runnable_double\nmultiply_by_eight.invoke(11)',
      options: [
        '`22`',
        '`44`',
        '`66`',
        '`88`'
      ],
      answer: 3,
      hint: 'Aplica `double` tres veces en cascada: `11 -> 22 -> 44 -> ...`.',
      explanation: 'La cadena aplica `runnable_double` tres veces en serie: `11 * 2 = 22`, `22 * 2 = 44`, `44 * 2 = 88`.',
      tags: ['runnablelambda', 'composicion', 'traza']
    },
    {
      id: 'l2-q16',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué devuelve `runnable_double.batch([2, 4, 6, 8])`?',
      code: 'runnable_double = RunnableLambda(lambda x: 2 * x)\nrunnable_double.batch([2, 4, 6, 8])',
      options: [
        '`[4, 8, 12, 16]`',
        '`[2, 4, 6, 8, 2, 4, 6, 8]`',
        '`40`',
        'Lanza `TypeError` porque `batch` solo funciona con instancias de `ChatOpenAI`.'
      ],
      answer: 0,
      hint: 'Aplica la función elemento por elemento sobre toda la lista preservando el orden.',
      explanation: 'Al ser un Runnable, `runnable_double.batch([2, 4, 6, 8])` aplica `2 * x` a cada elemento de la lista y retorna `[4, 8, 12, 16]`.',
      tags: ['runnablelambda', 'batch', 'traza']
    },
    {
      id: 'l2-q17',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Dentro de la función `normalize_text(text)` del notebook, ¿qué transformación realiza específicamente `contractions.fix(text)`?',
      code: 'def normalize_text(text):\n    text = text.lower()\n    text = contractions.fix(text)\n    text = re.sub(r\'\\s+\', \' \', text).strip()\n    return text',
      options: [
        'Traduce automáticamente reseñas del inglés al español.',
        'Expande contracciones en inglés a su forma completa (por ejemplo, `isn\'t` → `is not`).',
        'Elimina todos los signos de puntuación y acentos del español.',
        'Recorta el texto a un máximo de 100 tokens para ahorrar cuota.'
      ],
      answer: 1,
      hint: 'Observa el comentario del notebook junto a esa línea: `#isn\'t -> is not`.',
      explanation: 'La librería `contractions` (`contractions.fix(text)`) expande contracciones inglesas como `isn\'t` en `is not` para homogeneizar el texto antes de enviarlo al LLM.',
      tags: ['normalize_text', 'contractions', 'preprocesamiento']
    },
    {
      id: 'l2-q18',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la expresión regular utilizada en `normalize_text` para colapsar múltiples espacios en blanco consecutivos en un solo espacio antes de aplicar `.strip()`.',
      code: 'import re\ntext = re.sub(________, \' \', text).strip()',
      acceptedAnswers: ["r'\\s+'", 'r"\\s+"', "'\\\\s+'", '"\\\\s+"'],
      wordBank: ["r'\\s+'", "r'\\w+'", "r'\\d+'", "r'^\\s$'"],
      hint: 'En regex, `\\s` representa cualquier carácter de espacio en blanco y `+` indica una o más repeticiones.',
      explanation: '`re.sub(r\'\\s+\', \' \', text).strip()` sustituye cualquier secuencia de uno o más espacios, tabulaciones o saltos de línea por un único espacio y elimina espacios sobrantes al inicio y final.',
      tags: ['regex', 'normalize_text', 'python']
    },
    {
      id: 'l2-q19',
      sectionId: 'l2-s2',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'Normalizar el texto de las opiniones (minúsculas, expansión de contracciones y limpieza de espacios extra) mediante un `RunnableLambda` antes del LLM puede mejorar la consistencia y precisión del análisis de sentimiento.',
      code: 'runnable_normalize_text = RunnableLambda(normalize_text)',
      answer: true,
      hint: 'Las opiniones reales de usuarios suelen contener mayúsculas mixtas, espacios duplicados y contracciones.',
      explanation: 'Verdadero. Preprocesar los datos con `RunnableLambda` elimina ruido e inconsistencias antes de construir el prompt, mejorando la calidad de las respuestas del modelo.',
      tags: ['preprocesamiento', 'runnablelambda', 'sentimiento']
    },
    {
      id: 'l2-q20',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'En la cadena de análisis de sentimiento, ¿por qué se inserta `prep_for_sentiment_template = RunnableLambda(lambda text: {"text": text})` entre `runnable_normalize_text` y `sentiment_template`?',
      code: 'prep_for_sentiment_template = RunnableLambda(lambda text: {"text": text})\nsentiment_template = ChatPromptTemplate.from_template(\n    "En una sola palabra, ya sea \'positiva\' o \'negativa\', expresa el sentimiento general del siguiente texto: {text}"\n)',
      options: [
        'Porque `ChatOpenAI` solo acepta diccionarios JSON y rechaza mensajes `HumanMessage`.',
        'Porque `normalize_text` devuelve una lista de palabras y hay que unirlas con `join`.',
        'Para adaptar explícitamente la salida `str` de `normalize_text` a un diccionario `{"text": ...}` con la clave exacta que espera el marcador `{text}` de `sentiment_template`.',
        'Para eliminar el campo `content` que genera `runnable_normalize_text`.'
      ],
      answer: 2,
      hint: 'Piensa en el contrato entrada/salida entre dos Runnables consecutivos.',
      explanation: '`runnable_normalize_text` produce un `str`, mientras que como mejor práctica `sentiment_template` espera un diccionario mapeando su placeholder `{text}`. `prep_for_sentiment_template` sirve como adaptador entre ambos.',
      tags: ['runnablelambda', 'adaptador', 'sentimiento']
    },
    {
      id: 'l2-q21',
      sectionId: 'l2-s2',
      type: 'order',
      difficulty: 'medium',
      prompt: 'Ordena los 5 Runnables que componen la cadena completa `sentiment_chain` del ejercicio de la sección 2.',
      code: null,
      items: [
        '`runnable_normalize_text` (normaliza cada reseña cruda)',
        '`prep_for_sentiment_template` (envuelve el texto en `{"text": text}`)',
        '`sentiment_template` (formatea el prompt de análisis de sentimiento)',
        '`llm` (genera el `AIMessage` con el sentimiento)',
        '`parser` (`StrOutputParser()` que devuelve `\'positiva\'` o `\'negativa\'` como `str`)'
      ],
      hint: 'Preprocesamiento → adaptación a dict → plantilla → modelo → parser.',
      explanation: 'La cadena de longitud 5 es: `runnable_normalize_text | prep_for_sentiment_template | sentiment_template | llm | parser`, procesando las reseñas crudas de principio a fin.',
      tags: ['sentiment_chain', 'lcel', 'ejercicio']
    },
    {
      id: 'l2-q22',
      sectionId: 'l2-s2',
      type: 'tf',
      difficulty: 'medium',
      prompt: '`RunnableLambda` únicamente acepta funciones nombradas definidas con `def`; si le pasas una expresión anónima `lambda` de Python lanzará un error.',
      code: 'prep_for_sentiment_template = RunnableLambda(lambda text: {"text": text})',
      answer: false,
      hint: 'Observa cómo se define `prep_for_sentiment_template` y `title_case` en el notebook.',
      explanation: 'Falso. `RunnableLambda` funciona tanto con funciones definidas con `def` (como `normalize_text`) como con funciones anónimas `lambda` (como `lambda text: {"text": text}`).',
      tags: ['runnablelambda', 'lambda', 'python']
    },
    {
      id: 'l2-q23',
      sectionId: 'l2-s2',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Una vez compuesta `sentiment_chain` (de longitud 5), ¿cómo la ejecutas sobre la lista original `reviews` respetando el límite de concurrencia de Groq?',
      code: 'sentiment_chain = (\n    runnable_normalize_text\n    | prep_for_sentiment_template\n    | sentiment_template\n    | llm\n    | parser\n)',
      options: [
        '`sentiment_chain.invoke(reviews)`',
        '`sentiment_chain.stream(reviews, max_concurrency=2)`',
        '`llm.batch(sentiment_chain(reviews))`',
        '`sentiment_chain.batch(reviews, config=batch_config)`'
      ],
      answer: 3,
      hint: 'Como la cadena completa es un Runnable, soporta el mismo método `.batch(..., config=batch_config)`.',
      explanation: 'Llamar a `sentiment_chain.batch(reviews, config=batch_config)` ejecuta los 5 pasos completos sobre cada reseña de la lista, limitando la concurrencia a 2 solicitudes simultáneas hacia Groq.',
      tags: ['sentiment_chain', 'batch', 'batch_config']
    },
    {
      id: 'l2-q24',
      sectionId: 'l2-s2',
      type: 'match',
      difficulty: 'medium',
      prompt: 'Relaciona cada operación de preprocesamiento y adaptación de la sección 2 con su resultado.',
      code: null,
      pairs: [
        { left: 'text.lower()', right: 'Unifica todo el texto a minúsculas' },
        { left: 'contractions.fix(text)', right: 'Expande contracciones en inglés como `isn\'t` a `is not`' },
        { left: 're.sub(r\'\\s+\', \' \', text).strip()', right: 'Elimina espacios múltiples internos y bordes sobrantes' },
        { left: 'RunnableLambda(lambda text: {"text": text})', right: 'Empaqueta un `str` en el diccionario que espera `sentiment_template`' }
      ],
      hint: 'Revisa las 3 líneas de `normalize_text` más el adaptador `prep_for_sentiment_template`.',
      explanation: 'Estas cuatro transformaciones garantizan que cualquier reseña cruda llegue limpia y con el formato de diccionario exacto que requiere la plantilla de sentimiento.',
      tags: ['normalize_text', 'runnablelambda', 'emparejar']
    },
    {
      id: 'l2-q25',
      sectionId: 'l2-s3',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué propiedad fundamental de LangChain permite escribir `corrected_generator_chain = grammar_chain | paragraph_generator_chain`?',
      code: 'corrected_generator_chain = grammar_chain | paragraph_generator_chain',
      options: [
        'Las cadenas compuestas son Runnables en sí mismas, por lo que pueden componerse con otras cadenas mediante `|`.',
        'Solo se pueden unir dos cadenas si ambas comparten el mismo objeto `ChatPromptTemplate`.',
        'Python sobrecarga `|` para ejecutar automáticamente cualquier par de variables en paralelo.',
        'Groq fusiona ambos prompts en una sola llamada de API para cobrar la mitad de tokens.'
      ],
      answer: 0,
      hint: 'Recuerda la regla clave de la sección 3: "las cadenas son a su vez ejecutables".',
      explanation: 'Porque toda cadena LCEL es también un Runnable, puede actuar como bloque de construcción dentro de una cadena superior mediante el mismo operador `|`.',
      tags: ['composicion', 'cadenas', 'runnable']
    },
    {
      id: 'l2-q26',
      sectionId: 'l2-s3',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'En el ejercicio de `grammar_chain`, el notebook recalca que debes asegurarte de que devuelva **solo** el texto corregido y ningún comentario adicional (como `"Aquí tienes tu frase corregida:"`). ¿Por qué es tan crítico cuando se encadena con `paragraph_generator_chain`?',
      code: 'corrected_generator_chain = grammar_chain | paragraph_generator_chain',
      options: [
        'Porque `StrOutputParser` lanza una excepción si el texto supera 10 palabras.',
        'Porque la salida completa de `grammar_chain` pasa tal cual como entrada a `paragraph_generator_chain`; cualquier comentario extra contaminaría la primera frase del párrafo generado.',
        'Porque Groq bloquea cuentas que reciban saludos o introducciones del asistente.',
        'Porque `paragraph_generator_chain` borra todo lo que venga después de dos puntos (`:`).'
      ],
      answer: 1,
      hint: 'Piensa en el principio de "disciplina de salida" cuando un LLM alimenta a otro LLM.',
      explanation: 'Al encadenar llamadas LLM, la salida de la primera cadena se convierte directamente en el dato de entrada de la segunda. Si el modelo agrega comentarios explicativos, esos textos se arrastran y arruinan la generación del párrafo.',
      tags: ['disciplina-salida', 'grammar_chain', 'prompting']
    },
    {
      id: 'l2-q27',
      sectionId: 'l2-s3',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'Por separación de responsabilidades, el ejercicio del notebook indica que `paragraph_generator_chain` NO debe contener lógica de corrección ortográfica ni gramatical, sino únicamente generar un párrafo cuya primera frase sea la entrada recibida.',
      code: null,
      answer: true,
      hint: 'Cada subcadena debe resolver una única tarea bien delimitada para ser modular y reutilizable.',
      explanation: 'Verdadero. El notebook especifica explícitamente que `paragraph_generator_chain` debe encargarse solo de generar el párrafo, dejando toda corrección ortográfica y gramatical a `grammar_chain`.',
      tags: ['modularidad', 'paragraph_generator_chain', 'diseno']
    },
    {
      id: 'l2-q28',
      sectionId: 'l2-s3',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Por qué es posible encadenar directamente `grammar_chain | paragraph_generator_chain` sin un `RunnableLambda` intermedio que envuelva la salida en un diccionario?',
      code: 'grammar_chain = grammar_template | llm | parser\nparagraph_generator_chain = paragraph_template | llm | parser\ncorrected_generator_chain = grammar_chain | paragraph_generator_chain',
      options: [
        'Porque `StrOutputParser()` devuelve un diccionario con todas las claves posibles.',
        'Porque `ChatOpenAI` ignora los marcadores de posición cuando forma parte de una cadena doble.',
        'Porque `grammar_chain` termina en `StrOutputParser()` (devolviendo un `str`) y `paragraph_template` tiene un único placeholder (p. ej. `{text}`), por lo que acepta un `str` directamente.',
        'Porque el operador `|` siempre ignora los tipos de entrada y salida en tiempo de ejecución.'
      ],
      answer: 2,
      hint: 'Recuerda del Lab 1 cuándo `ChatPromptTemplate.invoke(...)` acepta una cadena simple `str`.',
      explanation: 'Como `grammar_chain` termina en `StrOutputParser()` y entrega un `str`, y `paragraph_template` solo tiene un marcador de posición, LangChain vincula ese `str` al único placeholder sin necesidad de diccionario intermedio.',
      tags: ['compatibilidad', 'stroutputparser', 'placeholders']
    },
    {
      id: 'l2-q29',
      sectionId: 'l2-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la composición en serie para crear `corrected_generator_chain` reutilizando las dos subcadenas creadas en la sección 3.',
      code: 'corrected_generator_chain = grammar_chain | ________\nparagraphs = corrected_generator_chain.batch(thesis_statements, config=batch_config)',
      acceptedAnswers: ['paragraph_generator_chain'],
      wordBank: ['paragraph_generator_chain', 'sentiment_chain', 'RunnableParallel', 'StrOutputParser()'],
      hint: 'Es el nombre exacto de la segunda cadena creada en la sección 3.',
      explanation: '`corrected_generator_chain = grammar_chain | paragraph_generator_chain` corrige primero cada enunciado de tesis y luego genera el párrafo completo a partir del enunciado ya corregido.',
      tags: ['corrected_generator_chain', 'lcel', 'ejercicio']
    },
    {
      id: 'l2-q30',
      sectionId: 'l2-s3',
      type: 'tf',
      difficulty: 'hard',
      prompt: 'Si omites `StrOutputParser()` al final de `grammar_chain`, su salida sigue siendo un `str` limpio idéntico al texto corregido.',
      code: 'grammar_chain = grammar_template | llm  # sin parser',
      answer: false,
      hint: '¿Qué tipo devuelve `ChatOpenAI` cuando no hay un parser después?',
      explanation: 'Falso. Sin `StrOutputParser()`, `grammar_chain` devuelve un objeto `AIMessage` completo (con metadatos) en lugar de un `str` limpio. Incluir `StrOutputParser()` garantiza una interfaz textual limpia para la siguiente cadena.',
      tags: ['stroutputparser', 'aimessage', 'trampa-examen']
    },
    {
      id: 'l2-q31',
      sectionId: 'l2-s3',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Por qué en el problema de `thesis_statements` debemos ejecutar `grammar_chain` y `paragraph_generator_chain` en **serie** y no en **paralelo**?',
      code: null,
      options: [
        'Porque `RunnableParallel` no admite cadenas que usen `ChatOpenAI`.',
        'Porque Groq prohíbe ejecutar más de una plantilla distinta en el mismo notebook.',
        'Porque `batch_config` solo funciona con cadenas en serie.',
        'Porque `paragraph_generator_chain` necesita como entrada la salida ya corregida de `grammar_chain`; existe una dependencia de datos directa.'
      ],
      answer: 3,
      hint: 'Si las corrieras en paralelo, el generador de párrafos recibiría la frase original con errores.',
      explanation: 'Existe una dependencia secuencial: primero debe corregirse la ortografía y gramática de la tesis para que el párrafo generado comience con la oración ya corregida.',
      tags: ['serie-vs-paralelo', 'dependencia', 'arquitectura']
    },
    {
      id: 'l2-q32',
      sectionId: 'l2-s3',
      type: 'order',
      difficulty: 'medium',
      prompt: 'Ordena el recorrido de un enunciado de `thesis_statements` al ejecutarse `corrected_generator_chain.batch(thesis_statements, config=batch_config)`.',
      code: null,
      items: [
        'La plantilla de `grammar_chain` inserta el enunciado con errores tipográficos.',
        'El LLM corrige ortografía/gramática y `StrOutputParser` entrega solo la frase corregida (`str`).',
        'La plantilla de `paragraph_generator_chain` recibe esa frase corregida como primera oración.',
        'El LLM redacta el párrafo completo y `StrOutputParser` devuelve el párrafo final (`str`).'
      ],
      hint: 'Son dos viajes al LLM en serie: primero corrección, luego expansión a párrafo.',
      explanation: 'Cada enunciado realiza dos llamadas secuenciales al LLM: una para limpieza ortográfica/gramatical y otra para redactar el párrafo sobre el texto ya corregido.',
      tags: ['corrected_generator_chain', 'flujo', 'serie']
    },
    {
      id: 'l2-q33',
      sectionId: 'l2-s3',
      type: 'match',
      difficulty: 'easy',
      prompt: 'Relaciona cada elemento de la sección 3 con su papel en el flujo de corrección y redacción.',
      code: null,
      pairs: [
        { left: 'thesis_statements', right: 'Lista de 5 enunciados de física con errores tipográficos intencionales' },
        { left: 'grammar_chain', right: 'Subcadena que devuelve únicamente la oración corregida sin comentarios' },
        { left: 'paragraph_generator_chain', right: 'Subcadena que expande una oración en un párrafo sin corregir ortografía' },
        { left: 'corrected_generator_chain', right: 'Composición en serie `grammar_chain | paragraph_generator_chain`' }
      ],
      hint: 'Observa el propósito modular de cada variable del ejercicio.',
      explanation: 'Cada pieza cumple un rol claro: datos con errores controlados (`thesis_statements`), dos subcadenas especializadas y su composición final en serie.',
      tags: ['cadenas-serie', 'modularidad', 'emparejar']
    },
    {
      id: 'l2-q34',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'easy',
      prompt: 'Según el notebook, ¿cuál es el criterio fundamental para identificar que varias tareas pueden ejecutarse en **paralelo**?',
      code: 'text = \'construcción de grandes modelos lingüísticos con ingeniería de prompt\'\n# Tarea 1: Titular el texto (title_case)\n# Tarea 2: Contar palabras (count_words)',
      options: [
        'Que todas las tareas devuelvan exactamente el mismo tipo de dato (`str`).',
        'Que ninguna tarea necesite la salida de otra como su entrada, es decir, que puedan operar de forma independiente sobre la misma entrada.',
        'Que ninguna de las tareas utilice un modelo LLM.',
        'Que el número total de tareas sea exactamente igual a `max_concurrency`.'
      ],
      answer: 1,
      hint: 'Pregúntate: ¿contar palabras necesita primero el título en mayúsculas, o viceversa?',
      explanation: 'Si la salida de un proceso es entrada del otro, requieren ejecución en serie. Si operan de forma independiente sobre la misma entrada, pueden ejecutarse en paralelo con `RunnableParallel`.',
      tags: ['paralelismo', 'arquitectura', 'diseno']
    },
    {
      id: 'l2-q35',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'En el ejemplo de juguete de la sección 4, el notebook advierte `# And NOT count_words | title_case`. ¿Qué ocurre si ejecutas `(count_words | title_case).invoke(text)`?',
      code: 'title_case = RunnableLambda(lambda text: text.title())\ncount_words = RunnableLambda(lambda text: len(text.split()))\n\nserial_chain = title_case | count_words  # Funciona -> 9\n# ¿Qué pasa con count_words | title_case?',
      options: [
        'Funciona igual y devuelve `9` porque `title()` también acepta enteros.',
        'Devuelve `"9"` como cadena de texto.',
        'Falla con `AttributeError` porque `count_words` devuelve un `int` (`9`) y los enteros en Python no tienen método `.title()`.',
        'Ejecuta automáticamente ambas tareas en paralelo.'
      ],
      answer: 2,
      hint: 'Sigue los tipos de salida → entrada: `str -> len(split()) -> int -> .title()`.',
      explanation: '`title_case | count_words` funciona porque `str.title()` devuelve `str` y luego `count_words` cuenta palabras devolviendo `int`. Al invertir el orden, `count_words` entrega un `int` a `title_case`, que falla con `AttributeError: \'int\' object has no attribute \'title\'`.',
      tags: ['orden-serial', 'attributeerror', 'trampa-examen']
    },
    {
      id: 'l2-q36',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la clase de `langchain_core.runnables` que recibe un diccionario de Runnables y los ejecuta en paralelo sobre la misma entrada.',
      code: 'from langchain_core.runnables import RunnableLambda, ________\n\nparallel_chain = RunnableParallel({\'title\': title_case, \'word_count\': count_words})',
      acceptedAnswers: ['RunnableParallel'],
      wordBank: ['RunnableParallel', 'RunnableSequence', 'ParallelChain', 'RunnableMap'],
      hint: 'Se importa junto a `RunnableLambda` en la sección 4.',
      explanation: '`RunnableParallel` toma un diccionario `{clave: runnable}` y devuelve un nuevo diccionario con esas mismas claves asignadas a los resultados de cada rama.',
      tags: ['runnableparallel', 'imports', 'lcel']
    },
    {
      id: 'l2-q37',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Al ejecutar `parallel_chain.invoke(text)` con la definición del notebook, ¿qué estructura exacta devuelve?',
      code: 'text = \'construcción de grandes modelos lingüísticos con ingeniería de prompt\'\nparallel_chain = RunnableParallel({\'title\': title_case, \'word_count\': count_words})\nparallel_chain.invoke(text)',
      options: [
        'Una tupla `(\'Construcción De Grandes...\', 9)`.',
        'Una lista con dos cadenas `[\'title\', \'word_count\']`.',
        'Un `AIMessage` con los resultados en `content`.',
        'Un diccionario con las mismas claves definidas: `{\'title\': \'Construcción De Grandes Modelos Lingüísticos Con Ingeniería De Prompt\', \'word_count\': 9}`.'
      ],
      answer: 3,
      hint: 'Recuerda: la salida de `RunnableParallel` es un `dict` con las claves que tú elegiste.',
      explanation: '`RunnableParallel` entrega la misma entrada a todas las ramas y devuelve un diccionario cuyas claves coinciden con las especificadas (`\'title\'` y `\'word_count\'`) y cuyos valores son las salidas de cada runnable.',
      tags: ['runnableparallel', 'dict', 'salida']
    },
    {
      id: 'l2-q38',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Cómo se integra la salida de `parallel_chain` con un paso posterior en `final_chain = parallel_chain | describe_title`?',
      code: 'describe_title = RunnableLambda(lambda x: f"\'{x[\'title\']}\' tiene {x[\'word_count\']} palabras.")\nfinal_chain = parallel_chain | describe_title',
      options: [
        '`describe_title` recibe como parámetro `x` el diccionario producido por `parallel_chain` y accede a `x[\'title\']` y `x[\'word_count\']` para formatear la frase.',
        '`describe_title` recibe dos argumentos posicionales separados `(title, word_count)`.',
        '`parallel_chain` convierte automáticamente su diccionario en texto antes de pasarlo a `describe_title`.',
        '`final_chain` ejecuta `describe_title` en paralelo junto con `title_case` y `count_words`.'
      ],
      answer: 0,
      hint: 'Observa las claves que indexa `lambda x: ...` dentro de `describe_title`.',
      explanation: '`final_chain` combina ejecución paralela seguida de un paso en serie: `parallel_chain` emite un `dict` con `title` y `word_count`, y `describe_title` consume ese `dict` mediante `x[\'title\']` y `x[\'word_count\']`.',
      tags: ['runnableparallel', 'runnablelambda', 'composicion']
    },
    {
      id: 'l2-q39',
      sectionId: 'l2-s4',
      type: 'tf',
      difficulty: 'hard',
      prompt: 'Si escribes `parallel_chain = {\'title\': title_case, \'word_count\': count_words}` (sin `RunnableParallel` y sin encadenarlo con `|`), podrás ejecutar `parallel_chain.invoke(text)` sin errores porque LangChain lo convierte automáticamente en un Runnable.',
      code: 'parallel_chain = {\'title\': title_case, \'word_count\': count_words}\nparallel_chain.invoke(text)',
      answer: false,
      hint: 'Sin el operador `|` con otro Runnable, ¿qué tipo de objeto crea Python aquí?',
      explanation: 'Falso. Sin `RunnableParallel(...)` ni un operador `|` involucrando un Runnable, Python crea un `dict` común y corriente. Llamar a `.invoke(...)` falla con `AttributeError: \'dict\' object has no attribute \'invoke\'`.',
      tags: ['runnableparallel', 'dict-literal', 'trampa-examen']
    },
    {
      id: 'l2-q40',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Por qué `final_chain = {\'title\': title_case, \'word_count\': count_words} | describe_title` SÍ funciona con sintaxis literal de diccionario mientras que el diccionario aislado falla al invocarlo?',
      code: '# Funciona:\nfinal_chain = {\'title\': title_case, \'word_count\': count_words} | describe_title\n\n# Falla al invocar:\nparallel_chain = {\'title\': title_case, \'word_count\': count_words}',
      options: [
        'Porque `describe_title` modifica globalmente la clase `dict` de Python.',
        'Porque al usar el operador `|` junto a un Runnable (`describe_title`), LCEL coacciona automáticamente el diccionario literal a un `RunnableParallel`; sin `|`, Python solo ve un `dict` normal.',
        'Porque Python 3.12 agrega el método `.invoke()` a cualquier diccionario que contenga funciones.',
        'Porque `final_chain` ignora las claves del diccionario y ejecuta únicamente `describe_title`.'
      ],
      answer: 1,
      hint: 'La sobrecarga del operador `|` en el Runnable (`__ror__`) es lo que le permite a LCEL interpretar el `dict`.',
      explanation: 'Cuando un diccionario literal se combina con un Runnable mediante `|`, LCEL lo convierte automáticamente en `RunnableParallel`. Aislado, sigue siendo un `dict` estándar de Python. Por seguridad, `RunnableParallel(...)` siempre funciona.',
      tags: ['runnableparallel', 'dict-literal', 'lcel']
    },
    {
      id: 'l2-q41',
      sectionId: 'l2-s4',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'En el ejercicio final de la sección 4, la cadena principal es `prep_for_inputs | parallel_chain | output_formatter`. ¿Por qué la rama `\'statement\'` dentro de `parallel_chain` debe definirse como `RunnableLambda(lambda x: x[\'text\'])` y no devolver `x` tal cual?',
      code: 'prep_for_inputs = RunnableLambda(lambda text: {\'text\': text})\n\nparallel_chain = RunnableParallel({\n    \'statement\': RunnableLambda(lambda x: x[\'text\']),\n    \'sentiment\': sentiment_chain,\n    \'main_topic\': main_topic_chain,\n    \'followup\': followup_chain,\n})',
      options: [
        'Porque `output_formatter` espera que `responses[\'statement\']` sea una lista de palabras.',
        'Porque `sentiment_chain` borra el valor de `text` del diccionario antes de que lo lea `statement`.',
        'Porque `prep_for_inputs` ya convirtió la cadena original en `{\'text\': ...}`, así que `parallel_chain` recibe ese diccionario; extraer `x[\'text\']` recupera la cadena limpia que espera `output_formatter`.',
        'Porque `RunnableParallel` no permite claves que se llamen `text`.'
      ],
      answer: 2,
      hint: 'Piensa qué recibe exactamente cada rama de `parallel_chain` después de pasar por `prep_for_inputs`.',
      explanation: 'Después de `prep_for_inputs`, la entrada que llega a todas las ramas paralelas es `{\'text\': statement}`. Las 3 cadenas LLM usan esa clave `{text}` en sus plantillas, mientras que `\'statement\'` extrae `x[\'text\']` para entregar el `str` original a `output_formatter` (evitando imprimir `{\'text\': \'...\'} `).',
      tags: ['runnableparallel', 'prep_for_inputs', 'trampa-examen']
    },
    {
      id: 'l2-q42',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la expresión lambda dentro de `parallel_chain` para recuperar la cadena de texto original del diccionario creado por `prep_for_inputs` y asignarla a la clave `\'statement\'`.',
      code: 'prep_for_inputs = RunnableLambda(lambda text: {\'text\': text})\n\nparallel_chain = RunnableParallel({\n    \'statement\': RunnableLambda(lambda x: ________),\n    \'sentiment\': sentiment_chain,\n    \'main_topic\': main_topic_chain,\n    \'followup\': followup_chain,\n})',
      acceptedAnswers: ["x['text']", 'x["text"]', "x.get('text')", 'x.get("text")'],
      wordBank: ["x['text']", "x['statement']", "x.content", "str(x)"],
      hint: '`prep_for_inputs` creó un diccionario con la clave `\'text\'`.',
      explanation: 'Como `prep_for_inputs` entrega `{\'text\': statement}`, la rama `\'statement\'` extrae `x[\'text\']` para que `output_formatter` imprima el enunciado original limpio.',
      tags: ['runnableparallel', 'lambda', 'ejercicio']
    },
    {
      id: 'l2-q43',
      sectionId: 'l2-s4',
      type: 'order',
      difficulty: 'hard',
      prompt: 'Ordena las 3 etapas de la cadena principal del ejercicio paralelo de la sección 4 (más su ejecución por lotes).',
      code: null,
      items: [
        '`prep_for_inputs`: convierte cada enunciado `str` en `{\'text\': statement}`.',
        '`RunnableParallel`: ejecuta en paralelo `sentiment_chain`, `main_topic_chain`, `followup_chain` y extrae `\'statement\': x[\'text\']`.',
        '`output_formatter`: recibe el diccionario de 4 claves (`statement`, `sentiment`, `main_topic`, `followup`) y construye el bloque de texto resumido.',
        'Ejecutar `full_chain.batch(statements, config=batch_config)` e imprimir las salidas formateadas.'
      ],
      hint: 'Adaptación de entrada → ramificación paralela → formateo de salida → ejecución por lotes.',
      explanation: 'La arquitectura de longitud 3 (`prep_for_inputs | parallel_chain | output_formatter`) prepara el diccionario, paraleliza las 3 tareas LLM + preservación del texto original y formatea el resultado final.',
      tags: ['runnableparallel', 'arquitectura', 'ejercicio']
    },
    {
      id: 'l2-q44',
      sectionId: 'l2-s4',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'En un `RunnableParallel`, todas las ramas reciben exactamente la misma entrada de forma independiente y sus resultados se combinan en un diccionario de salida con las claves definidas.',
      code: 'parallel_chain = RunnableParallel({\'title\': title_case, \'word_count\': count_words})',
      answer: true,
      hint: 'Tanto `title_case` como `count_words` reciben `text` sin modificarse mutuamente.',
      explanation: 'Verdadero. Cada rama del `RunnableParallel` opera de manera independiente sobre la misma entrada y su resultado se almacena bajo la clave correspondiente del diccionario devuelto.',
      tags: ['runnableparallel', 'conceptos', 'paralelismo']
    },
    {
      id: 'l2-q45',
      sectionId: 'l2-s4',
      type: 'match',
      difficulty: 'hard',
      prompt: 'Empareja cada expresión de la sección 4 con su comportamiento exacto al ejecutarse.',
      code: null,
      pairs: [
        { left: 'RunnableParallel({\'title\': title_case, \'word_count\': count_words})', right: 'Runnable paralelo explícito y seguro incluso sin operador `|`' },
        { left: '{\'title\': title_case, \'word_count\': count_words} | describe_title', right: 'Diccionario literal convertido a paralelo por LCEL gracias al `|`' },
        { left: '{\'title\': title_case, \'word_count\': count_words}.invoke(text)', right: 'Lanza `AttributeError: \'dict\' object has no attribute \'invoke\'`' },
        { left: '(count_words | title_case).invoke(text)', right: 'Lanza `AttributeError` porque un `int` no tiene método `.title()`' }
      ],
      hint: 'Distingue qué expresiones son válidas en LCEL y cuál de los dos `AttributeError` provoca cada error.',
      explanation: 'Dominar estas cuatro distinciones te protege de las trampas más frecuentes de LCEL: orden de tipos en cadenas seriales y coerción de diccionarios literales a `RunnableParallel`.',
      tags: ['runnableparallel', 'errores', 'emparejar']
    },
    {
      id: 'l2-q46',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Las siglas del lenguaje declarativo de LangChain que permite encadenar Runnables con el operador de tubería `|` son ________.',
      code: null,
      acceptedAnswers: ['LCEL', 'LangChain Expression Language'],
      wordBank: ['LCEL', 'LGraph', 'ReAct', 'JSON'],
      hint: 'Corresponde a *LangChain Expression Language*.',
      explanation: '**LCEL** (*LangChain Expression Language*) es la sintaxis declarativa basada en tuberías (`|`) para componer Runnables con soporte nativo para `invoke`, `batch` y `stream`.',
      tags: ['lcel', 'conceptos', 'fundamentos']
    },
    {
      id: 'l2-q47',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'En LangChain, la unidad de trabajo estándar que puede invocarse (`invoke`), procesarse por lotes (`batch`), transmitirse (`stream`) y componerse en cadenas se denomina ________.',
      code: null,
      acceptedAnswers: ['Runnable', 'runnable'],
      wordBank: ['Runnable', 'Callable', 'Pipeline', 'Connector'],
      hint: 'Tanto `ChatPromptTemplate`, `ChatOpenAI`, `StrOutputParser` como las propias cadenas implementan esta interfaz.',
      explanation: 'Un **Runnable** es la abstracción base de LCEL: expone una interfaz uniforme que permite combinar cualquier componente o cadena mediante el operador `|`.',
      tags: ['runnable', 'lcel', 'fundamentos']
    },
    {
      id: 'l2-q48',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la llamada sobre `chain` para obtener el esquema JSON de Pydantic que describe las variables de entrada esperadas por la cadena.',
      code: 'template = ChatPromptTemplate.from_template("Answer the following question: {question}")\nchain = template | llm\nchain.________',
      acceptedAnswers: ['input_schema.model_json_schema()', 'input_schema.model_json_schema'],
      wordBank: ['input_schema.model_json_schema()', 'schema.to_json()', 'get_input_schema()', 'output_schema.model_json_schema()'],
      hint: 'Accede primero a `input_schema` y luego invoca el método de Pydantic `model_json_schema()`.',
      explanation: '`chain.input_schema.model_json_schema()` devuelve el esquema JSON Pydantic del primer Runnable de la cadena, permitiendo verificar las claves requeridas antes de invocarla.',
      tags: ['pydantic', 'input_schema', 'lcel']
    },
    {
      id: 'l2-q49',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la clave del esquema JSON devuelto por `chain.input_schema.model_json_schema()` que lista las propiedades obligatorias que debes proporcionar al invocar la cadena.',
      code: 'schema = chain.input_schema.model_json_schema()\nprint(schema["________"])  # [\'question\']',
      acceptedAnswers: ['required', '"required"', "'required'"],
      wordBank: ['required', 'properties', 'inputs', 'mandatory'],
      hint: 'En JSON Schema y Pydantic, esta clave en inglés indica los campos obligatorios.',
      explanation: 'El campo `required` del esquema JSON Pydantic muestra explícitamente qué variables (como `[\'question\']`) son obligatorias al invocar la cadena.',
      tags: ['pydantic', 'required', 'input_schema']
    },
    {
      id: 'l2-q50',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el módulo exacto de LangChain desde el cual se importa `StrOutputParser`.',
      code: 'from ________ import StrOutputParser',
      acceptedAnswers: ['langchain_core.output_parsers'],
      wordBank: ['langchain_core.output_parsers', 'langchain_core.parsers', 'langchain.output_parsers', 'langchain_openai.parsers'],
      hint: 'Pertenece al paquete `langchain_core`, submódulo `output_parsers`.',
      explanation: 'Los analizadores de salida estándar como `StrOutputParser` se importan desde `langchain_core.output_parsers`.',
      tags: ['stroutputparser', 'imports', 'output-parsers']
    },
    {
      id: 'l2-q51',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el módulo exacto de LangChain desde el cual se importan `RunnableLambda` y `RunnableParallel`.',
      code: 'from ________ import RunnableLambda, RunnableParallel',
      acceptedAnswers: ['langchain_core.runnables'],
      wordBank: ['langchain_core.runnables', 'langchain.runnables', 'langchain_core.chains', 'langchain_core.lcel'],
      hint: 'Pertenece al paquete `langchain_core`, submódulo `runnables`.',
      explanation: 'Tanto `RunnableLambda` como `RunnableParallel` residen en `langchain_core.runnables`, núcleo de la composición en LCEL.',
      tags: ['runnablelambda', 'runnableparallel', 'imports']
    },
    {
      id: 'l2-q52',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el tipo exacto de excepción de Python que se lanza al ejecutar `double.invoke(2)` sobre una función común sin envolverla en `RunnableLambda` (y también al llamar `.invoke()` en un `dict` literal aislado).',
      code: 'def double(x):\n    return 2 * x\n\ntry:\n    double.invoke(2)\nexcept ________ as e:\n    print(e)',
      acceptedAnswers: ['AttributeError'],
      wordBank: ['AttributeError', 'TypeError', 'ValueError', 'RuntimeError'],
      hint: 'Es el error que lanza Python cuando un objeto no posee el método o atributo solicitado.',
      explanation: 'Una función estándar de Python, un `dict` aislado o un `str` (tras `StrOutputParser`) carecen de `.invoke` o `.content`, provocando siempre un `AttributeError`.',
      tags: ['attributeerror', 'runnablelambda', 'trampa-examen']
    },
    {
      id: 'l2-q53',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la llamada de la librería `contractions` dentro de `normalize_text` utilizada para expandir contracciones inglesas como `isn\'t` → `is not`.',
      code: 'def normalize_text(text):\n    text = text.lower()\n    text = ________(text)  # isn\'t -> is not\n    text = re.sub(r\'\\s+\', \' \', text).strip()\n    return text',
      acceptedAnswers: ['contractions.fix', 'contractions.fix()'],
      wordBank: ['contractions.fix', 'contractions.expand', 'contractions.normalize', 'contractions.clean'],
      hint: 'Combina el nombre del módulo `contractions` con el método `.fix`.',
      explanation: '`contractions.fix(text)` reemplaza contracciones del inglés por su forma expandida (`isn\'t` → `is not`), reduciendo ruido antes de pasar el texto al LLM.',
      tags: ['contractions', 'normalize_text', 'preprocesamiento']
    },
    {
      id: 'l2-q54',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la función del módulo `re` de Python empleada en `normalize_text` para reemplazar secuencias de múltiples espacios por un único espacio.',
      code: 'import re\ntext = ________(r\'\\s+\', \' \', text).strip()',
      acceptedAnswers: ['re.sub', 're.sub()'],
      wordBank: ['re.sub', 're.replace', 're.match', 're.split'],
      hint: 'Es la abreviatura de *substitute* en el módulo `re`.',
      explanation: '`re.sub(patron, reemplazo, texto)` sustituye todas las coincidencias de la expresión regular `r\'\\s+\'` por un espacio simple antes de recortar los extremos con `.strip()`.',
      tags: ['regex', 'normalize_text', 'python']
    },
    {
      id: 'l2-q55',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la función anónima `lambda` dentro de `prep_for_sentiment_template` que empaqueta la cadena normalizada en un diccionario con la clave `"text"` esperada por la plantilla.',
      code: 'prep_for_sentiment_template = RunnableLambda(________)',
      acceptedAnswers: [
        'lambda text: {"text": text}',
        "lambda text: {'text': text}",
        'lambda x: {"text": x}',
        "lambda x: {'text': x}",
        'lambda t: {"text": t}',
        "lambda t: {'text': t}"
      ],
      wordBank: [
        'lambda text: {"text": text}',
        'lambda text: [text]',
        'lambda text: text["text"]',
        'lambda text: str(text)'
      ],
      hint: 'Recibe `text` y retorna el diccionario `{"text": text}`.',
      explanation: '`RunnableLambda(lambda text: {"text": text})` actúa como adaptador explícito entre la salida `str` de `runnable_normalize_text` y el marcador `{text}` de `sentiment_template`.',
      tags: ['runnablelambda', 'lambda', 'adaptador']
    },
    {
      id: 'l2-q56',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la composición LCEL del notebook que encadena `runnable_double` tres veces en serie para multiplicar cualquier número por 8 (`11` → `88`).',
      code: 'runnable_double = RunnableLambda(double)\nmultiply_by_eight = ________\nmultiply_by_eight.invoke(11)  # 88',
      acceptedAnswers: [
        'runnable_double | runnable_double | runnable_double',
        'runnable_double|runnable_double|runnable_double'
      ],
      wordBank: [
        'runnable_double | runnable_double | runnable_double',
        'runnable_double * 3',
        'runnable_double + runnable_double + runnable_double',
        'RunnableParallel(runnable_double, 3)'
      ],
      hint: 'Conecta el mismo Runnable tres veces usando el operador pipe `|`.',
      explanation: 'Al ser un Runnable, `runnable_double` puede componerse consigo mismo: `runnable_double | runnable_double | runnable_double` aplica `2 * x` tres veces (`11 → 22 → 44 → 88`).',
      tags: ['runnablelambda', 'composicion', 'lcel']
    },
    {
      id: 'l2-q57',
      sectionId: 'l2-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la composición LCEL en serie que une las dos subcadenas de la sección 3 (primero corrección gramatical y luego generación de párrafo).',
      code: 'corrected_generator_chain = ________\nparagraphs = corrected_generator_chain.batch(thesis_statements, config=batch_config)',
      acceptedAnswers: [
        'grammar_chain | paragraph_generator_chain',
        'grammar_chain|paragraph_generator_chain'
      ],
      wordBank: [
        'grammar_chain | paragraph_generator_chain',
        'paragraph_generator_chain | grammar_chain',
        'grammar_chain + paragraph_generator_chain',
        'RunnableParallel(grammar_chain, paragraph_generator_chain)'
      ],
      hint: 'Primero va la cadena de corrección (`grammar_chain`), seguida de `|` y la cadena generadora.',
      explanation: 'Como las cadenas son Runnables, `grammar_chain | paragraph_generator_chain` pasa el texto limpio corregido directamente como entrada para redactar el párrafo.',
      tags: ['corrected_generator_chain', 'cadenas-serie', 'lcel']
    },
    {
      id: 'l2-q58',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la composición en serie válida entre `title_case` y `count_words` respetando la compatibilidad de tipos (`str → str → int`) para evitar un `AttributeError`.',
      code: 'title_case = RunnableLambda(lambda text: text.title())\ncount_words = RunnableLambda(lambda text: len(text.split()))\n\nserial_chain = ________\nserial_chain.invoke(text)  # 9',
      acceptedAnswers: ['title_case | count_words', 'title_case|count_words'],
      wordBank: ['title_case | count_words', 'count_words | title_case', 'title_case + count_words', 'count_words.invoke(title_case)'],
      hint: '`count_words` devuelve un `int`, el cual no tiene método `.title()`, por lo que debe ir segundo.',
      explanation: '`title_case | count_words` transforma `str` a `str` y luego cuenta palabras devolviendo `int`. Invertir el orden (`count_words | title_case`) falla con `AttributeError`.',
      tags: ['orden-serial', 'attributeerror', 'trampa-examen']
    },
    {
      id: 'l2-q59',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa la cadena principal de 3 pasos del ejercicio paralelo de la sección 4 que prepara el diccionario, ejecuta las ramas paralelas y formatea la salida final.',
      code: 'full_chain = ________\nformatted_outputs = full_chain.batch(statements, config=batch_config)',
      acceptedAnswers: [
        'prep_for_inputs | parallel_chain | output_formatter',
        'prep_for_inputs|parallel_chain|output_formatter'
      ],
      wordBank: [
        'prep_for_inputs | parallel_chain | output_formatter',
        'parallel_chain | prep_for_inputs | output_formatter',
        'output_formatter | parallel_chain | prep_for_inputs',
        'prep_for_inputs | output_formatter | parallel_chain'
      ],
      hint: 'Sigue el flujo exacto: preparación de entrada → ejecución paralela → formateador de salida.',
      explanation: '`prep_for_inputs | parallel_chain | output_formatter` convierte cada texto en `{\'text\': ...}`, ejecuta sentimiento, tema principal, seguimiento y `\'statement\'` en paralelo, y consolida el reporte final.',
      tags: ['runnableparallel', 'arquitectura', 'ejercicio']
    },
    {
      id: 'l2-q60',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la cadena LCEL básica de 3 componentes que formatea la plantilla, invoca al modelo y extrae el texto limpio como `str`.',
      code: 'parser = StrOutputParser()\nchain = ________\nres = chain.invoke({"question": "¿Qué es LCEL?"})  # devuelve str',
      acceptedAnswers: [
        'template | llm | parser',
        'template|llm|parser',
        'template | llm | StrOutputParser()',
        'template|llm|StrOutputParser()'
      ],
      wordBank: [
        'template | llm | parser',
        'llm | template | parser',
        'parser | llm | template',
        'template | parser | llm'
      ],
      hint: 'El orden natural de izquierda a derecha es plantilla → modelo → analizador de salida.',
      explanation: 'La cadena canónica `template | llm | parser` transforma el diccionario en mensajes de chat, genera un `AIMessage` con `llm` y lo convierte en un `str` puro con `StrOutputParser()`.',
      tags: ['lcel', 'stroutputparser', 'flujo']
    },
    {
      id: 'l2-q61',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'En la arquitectura de LangChain, la unidad básica de trabajo que implementa una interfaz uniforme para invocación, procesamiento por lotes, streaming y composición se denomina ________.',
      code: null,
      acceptedAnswers: ['runnable', 'ejecutable', 'runnables', 'ejecutables'],
      wordBank: ['runnable', 'conector', 'plantilla', 'esquema'],
      hint: 'Plantillas, modelos, analizadores de salida y cadenas completas comparten esta abstracción.',
      explanation: 'Un **runnable** (ejecutable) es la unidad fundamental de trabajo en LangChain: ofrece los métodos estándar `invoke`, `batch` y `stream`, y permite componerse fácilmente en cadenas.',
      tags: ['runnable', 'fundamentos', 'teoria']
    },
    {
      id: 'l2-q62',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'El lenguaje declarativo propio de LangChain diseñado para componer ejecutables en flujos reutilizables de manera clara y concisa se llama ________.',
      code: null,
      acceptedAnswers: ['LCEL', 'LangChain Expression Language', 'lenguaje de expresión de langchain', 'lenguaje de expresion de langchain'],
      wordBank: ['LCEL', 'SQL', 'Pydantic', 'ReAct'],
      hint: 'Sus siglas en inglés corresponden a *LangChain Expression Language*.',
      explanation: '**LCEL** (*LangChain Expression Language*) es el lenguaje declarativo de LangChain para construir y componer cadenas a partir de ejecutables.',
      tags: ['lcel', 'fundamentos', 'teoria']
    },
    {
      id: 'l2-q63',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Inspirado en la línea de comandos de Unix, el operador de LangChain que canaliza la salida de un ejecutable directamente como entrada del siguiente se conoce como operador de ________.',
      code: null,
      acceptedAnswers: ['tubería', 'tuberia', 'pipe', '|', 'barra vertical'],
      wordBank: ['tubería', 'asignación', 'concatenación', 'iteración'],
      hint: 'Se representa con la barra vertical `|` y conecta pasos de izquierda a derecha.',
      explanation: 'El operador de **tubería** (*pipe*, `|`) toma la analogía de Unix (`cmd1 | cmd2`) para enviar la salida de un ejecutable directamente a la entrada del siguiente.',
      tags: ['pipe', 'lcel', 'teoria']
    },
    {
      id: 'l2-q64',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'La secuencia reutilizable de procesamiento que se forma al encadenar varios ejecutables ordenados en LangChain recibe el nombre de ________.',
      code: null,
      acceptedAnswers: ['cadena', 'chain', 'cadenas', 'cadena LCEL'],
      wordBank: ['cadena', 'lote', 'esquema', 'mensaje'],
      hint: 'Da nombre al propio framework LangChain y a todo el laboratorio 2.',
      explanation: 'Una **cadena** (*chain*) es una secuencia reutilizable compuesta por múltiples ejecutables conectados entre sí, que a su vez puede invocarse o componerse con otras cadenas.',
      tags: ['chain', 'lcel', 'teoria']
    },
    {
      id: 'l2-q65',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'El esquema de entrada (`input_schema`) de una cadena en LangChain, que valida los datos recibidos y expone sus propiedades obligatorias en formato JSON, se basa en modelos de la librería ________.',
      code: null,
      acceptedAnswers: ['Pydantic', 'pydantic'],
      wordBank: ['Pydantic', 'NumPy', 'Pandas', 'Requests'],
      hint: 'Es la biblioteca estándar en Python para validación de datos y generación de JSON Schema usada por LangChain.',
      explanation: 'El `input_schema` de cualquier cadena de LangChain es un modelo **Pydantic**, lo que permite validar tipos e inspeccionar las claves requeridas mediante `model_json_schema()`.',
      tags: ['pydantic', 'input_schema', 'teoria']
    },
    {
      id: 'l2-q66',
      sectionId: 'l2-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Los componentes centrales de LangChain encargados de transformar, estructurar o extraer la información útil de la respuesta cruda devuelta por un LLM se denominan ________.',
      code: null,
      acceptedAnswers: ['analizadores de salida', 'output parsers', 'output parser', 'analizador de salida', 'parsers de salida', 'StrOutputParser'],
      wordBank: ['analizadores de salida', 'conectores de framework', 'plantillas de entrada', 'gestores de concurrencia'],
      hint: 'Un ejemplo básico del laboratorio es `StrOutputParser`, que extrae una cadena limpia desde un `AIMessage`.',
      explanation: 'Los **analizadores de salida** (*output parsers*) convierten las respuestas estructuradas o crudas del LLM en formatos directamente utilizables por el resto de la aplicación (como `str` o JSON).',
      tags: ['output-parsers', 'lcel', 'teoria']
    },
    {
      id: 'l2-q67',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Para incorporar una función personalizada de Python dentro de una cadena LCEL y otorgarle soporte para `invoke`, `batch` y `|`, debe envolverse con la clase ejecutable ________.',
      code: null,
      acceptedAnswers: ['RunnableLambda', 'runnable lambda'],
      wordBank: ['RunnableLambda', 'RunnableParallel', 'StrOutputParser', 'ChatPromptTemplate'],
      hint: 'Su nombre combina `Runnable` con el concepto de función anónima en Python.',
      explanation: '**`RunnableLambda`** envuelve cualquier función o expresión `lambda` de Python convirtiéndola en un ejecutable compatible con toda la interfaz y composición de LCEL.',
      tags: ['runnablelambda', 'funciones', 'teoria']
    },
    {
      id: 'l2-q68',
      sectionId: 'l2-s2',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Antes de clasificar el sentimiento de reseñas con un LLM, aplicar limpieza determinista (convertir a minúsculas, expandir contracciones y eliminar espacios extra) constituye una etapa de ________.',
      code: null,
      acceptedAnswers: ['normalización', 'normalizacion', 'normalización de texto', 'normalizacion de texto', 'preprocesamiento', 'preprocesamiento de texto', 'limpieza de texto'],
      wordBank: ['normalización', 'paralelización', 'streaming', 'inyección de prompt'],
      hint: 'Uniforma el texto de entrada para reducir ruido y mejorar la precisión del modelo.',
      explanation: 'La **normalización** (o preprocesamiento de texto) estandariza las entradas mediante pasos deterministas antes del LLM, reduciendo variaciones innecesarias y mejorando la calidad del análisis de sentimiento.',
      tags: ['normalizacion', 'preprocesamiento', 'teoria']
    },
    {
      id: 'l2-q69',
      sectionId: 'l2-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'En LangChain es posible conectar una cadena completa directamente a la entrada de otra cadena mediante el operador de tubería porque todas las cadenas también son ________.',
      code: null,
      acceptedAnswers: ['ejecutables', 'runnables', 'runnable', 'ejecutable', 'porque las cadenas también son ejecutables', 'porque las cadenas tambien son ejecutables'],
      wordBank: ['ejecutables', 'diccionarios literales', 'analizadores de salida', 'cadenas de texto'],
      hint: 'Comparten exactamente la misma interfaz base que sus componentes internos.',
      explanation: 'Las cadenas se pueden componer con otras cadenas porque las propias cadenas también son **ejecutables** (*runnables*), manteniendo la composabilidad recursiva de LCEL.',
      tags: ['composicion', 'runnable', 'teoria']
    },
    {
      id: 'l2-q70',
      sectionId: 'l2-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'Separar la corrección gramatical de la generación de párrafos en dos cadenas enfocadas en objetivos independientes refleja el principio de diseño de software conocido como ________.',
      code: null,
      acceptedAnswers: ['modularidad', 'separación de responsabilidades', 'separacion de responsabilidades', 'responsabilidad única', 'responsabilidad unica', 'una sola tarea', 'composición modular', 'composicion modular'],
      wordBank: ['modularidad', 'monolitismo', 'paralelismo forzado', 'concurrencia ciega'],
      hint: 'Permite probar, depurar y reutilizar cada cadena por separado asignando una sola tarea a cada una.',
      explanation: 'La **modularidad** (o separación de responsabilidades / una sola tarea por cadena) hace que los sistemas LLM sean más fáciles de probar, mantener, reutilizar y componer de forma confiable.',
      tags: ['modularidad', 'diseno', 'teoria']
    },
    {
      id: 'l2-q71',
      sectionId: 'l2-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Cuando la salida generada por una tarea es requisito obligatorio como entrada de la siguiente (por ejemplo, corregir la gramática antes de redactar un párrafo), las cadenas deben ejecutarse ________.',
      code: null,
      acceptedAnswers: ['en serie', 'serial', 'secuencial', 'de forma secuencial', 'secuencialmente', 'en secuencia'],
      wordBank: ['en serie', 'en paralelo', 'aleatoriamente', 'sin conexión'],
      hint: 'Es lo opuesto a la ejecución paralela y respeta la dependencia paso a paso.',
      explanation: 'Cuando existe dependencia de datos entre procesos, la ejecución debe ser **en serie** (serial o secuencial) para garantizar que el segundo paso reciba el resultado ya transformado por el primero.',
      tags: ['serial', 'cadenas-serie', 'teoria']
    },
    {
      id: 'l2-q72',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Para poder ejecutar múltiples tareas o ramas en paralelo sobre una misma entrada sin depender del orden entre ellas, la condición fundamental es que sean ________ entre sí.',
      code: null,
      acceptedAnswers: ['independientes', 'independiente', 'autónomas', 'autonomas'],
      wordBank: ['independientes', 'secuenciales', 'dependientes', 'idénticas'],
      hint: 'Ninguna rama necesita el resultado de otra para poder calcular el suyo.',
      explanation: 'El paralelismo en cadenas solo es válido cuando las tareas son **independientes** entre sí: todas parten de la misma entrada y ninguna requiere la salida de otra rama.',
      tags: ['paralelismo', 'diseno', 'teoria']
    },
    {
      id: 'l2-q73',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Al combinar los resultados producidos por todas sus ramas simultáneas, una cadena paralela en LangChain devuelve siempre una estructura de datos de tipo ________.',
      code: null,
      acceptedAnswers: ['diccionario', 'dict', 'diccionario de python'],
      wordBank: ['diccionario', 'entero', 'cadena de texto', 'booleano'],
      hint: 'Asocia el nombre (clave) de cada rama paralela con su respectivo resultado.',
      explanation: 'Una cadena paralela devuelve siempre un **diccionario** (`dict`) cuyas claves coinciden con los nombres definidos para cada rama y cuyos valores contienen sus salidas individuales.',
      tags: ['runnableparallel', 'diccionario', 'teoria']
    },
    {
      id: 'l2-q74',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'La clase de LangChain diseñada explícitamente para ejecutar varias ramas independientes de forma simultánea sobre una misma entrada y recolectar sus salidas nombradas se llama ________.',
      code: null,
      acceptedAnswers: ['RunnableParallel', 'runnable parallel'],
      wordBank: ['RunnableParallel', 'RunnableLambda', 'StrOutputParser', 'ChatOpenAI'],
      hint: 'Su nombre une `Runnable` con el tipo de ejecución simultánea.',
      explanation: '**`RunnableParallel`** recibe un mapeo de ramas nombradas, envía la misma entrada en paralelo a todas ellas y consolida sus resultados en un diccionario.',
      tags: ['runnableparallel', 'paralelismo', 'teoria']
    },
    {
      id: 'l2-q75',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'Si defines un diccionario literal de ejecutables de forma aislada (sin envolverlo en `RunnableParallel` ni conectarlo con el operador de tubería) e intentas invocarlo, Python lo trata como un diccionario normal y lanza un error de ________.',
      code: null,
      acceptedAnswers: ['atributo', 'AttributeError', 'error de atributo'],
      wordBank: ['atributo', 'sintaxis', 'índice', 'clave'],
      hint: 'Los diccionarios estándar de Python no poseen el método `.invoke()`, por lo que falla el acceso a ese miembro.',
      explanation: 'Sin el operador `|` ni `RunnableParallel`, no ocurre coerción automática de LCEL: Python trata el objeto como un `dict` común y al buscar `.invoke` lanza un error de **atributo** (`AttributeError`).',
      tags: ['attributeerror', 'runnableparallel', 'teoria']
    },
    {
      id: 'l2-q76',
      sectionId: 'l2-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'En la arquitectura paralela multi-tarea del laboratorio, cuando antes de la bifurcación se ejecuta `prep_for_inputs` para empaquetar el enunciado bajo una clave, cada una de las ramas paralelas recibe como entrada un ________.',
      code: null,
      acceptedAnswers: ['diccionario', 'dict', 'diccionario de python'],
      wordBank: ['diccionario', 'número entero', 'objeto AIMessage', 'booleano'],
      hint: 'Contiene la clave `"text"` esperada por las plantillas de sentimiento, tema principal y seguimiento.',
      explanation: '`prep_for_inputs` transforma el texto original en un **diccionario** (`{"text": ...}`), de modo que todas las ramas paralelas reciben ese mismo diccionario (y la rama `statement` extrae `x["text"]` de él).',
      tags: ['runnableparallel', 'arquitectura', 'teoria']
    }
  ],
  flashcards: [
    {
      id: 'l2-f01',
      sectionId: 'l2-s1',
      front: '¿Qué es un Runnable en LangChain y qué métodos básicos ofrece?',
      back: 'Es una unidad de trabajo componible que implementa una interfaz estándar con `invoke`, `batch` y `stream`, además de composición declarativa con el operador `|` de LCEL.',
      code: 'prompts = template.batch(questions, config=batch_config)\nresponses = llm.batch(prompts, config=batch_config)',
      tag: 'Runnables'
    },
    {
      id: 'l2-f02',
      sectionId: 'l2-s1',
      front: '¿Cómo funciona la analogía Unix pipe en el notebook (`echo hello pipes | rev | tr \'a-z\' \'A-Z\'`)?',
      back: 'Cada programa pasa su salida como entrada al siguiente: `hello pipes` → `rev` (`sepip olleh`) → `tr` (`SEPIP OLLEH`). LCEL hace lo mismo entre Runnables con `|`.',
      code: 'echo hello pipes | rev | tr \'a-z\' \'A-Z\'  # -> SEPIP OLLEH',
      tag: 'LCEL'
    },
    {
      id: 'l2-f03',
      sectionId: 'l2-s1',
      front: '¿Para qué sirve `chain.input_schema.model_json_schema()`?',
      back: 'Devuelve el esquema JSON de Pydantic que describe la entrada esperada por la cadena; su campo `required` indica explícitamente qué claves obligatorias debes pasar al invocarla.',
      code: 'chain = template | llm\nchain.input_schema.model_json_schema()',
      tag: 'Pydantic'
    },
    {
      id: 'l2-f04',
      sectionId: 'l2-s1',
      front: '¿Qué hace `StrOutputParser()` y qué error común debes evitar al usarlo?',
      back: 'Convierte el `AIMessage` devuelto por `ChatOpenAI` en un `str` puro. Trampa: no vuelvas a acceder a `.content` sobre el resultado de la cadena, porque `str` no tiene `.content` (`AttributeError`).',
      code: 'chain = template | llm | StrOutputParser()\ntexto = chain.invoke({"question": "..."})  # ya es str',
      tag: 'Trampa de Examen'
    },
    {
      id: 'l2-f05',
      sectionId: 'l2-s2',
      front: '¿Cómo se convierte una función Python en un Runnable y cómo se encadena?',
      back: 'Se envuelve con `RunnableLambda(fn)`. Sin envolverla, `fn.invoke(...)` lanza `AttributeError`. Una vez envuelta, soporta `invoke`, `batch` y `|`, por ejemplo `multiply_by_eight = runnable_double | runnable_double | runnable_double` (`invoke(11)` → `88`).',
      code: 'runnable_double = RunnableLambda(double)\nmultiply_by_eight = runnable_double | runnable_double | runnable_double\nmultiply_by_eight.invoke(11)  # 88',
      tag: 'RunnableLambda'
    },
    {
      id: 'l2-f06',
      sectionId: 'l2-s2',
      front: '¿Qué tres pasos ejecuta `normalize_text(text)` en la sección 2?',
      back: '1) Convierte a minúsculas (`text.lower()`), 2) expande contracciones en inglés (`contractions.fix(text)`), y 3) colapsa espacios extra y limpia bordes (`re.sub(r\'\\s+\', \' \', text).strip()`).',
      code: 'def normalize_text(text):\n    text = text.lower()\n    text = contractions.fix(text)\n    return re.sub(r\'\\s+\', \' \', text).strip()',
      tag: 'Normalización'
    },
    {
      id: 'l2-f07',
      sectionId: 'l2-s2',
      front: '¿Cuáles son los 5 pasos de `sentiment_chain` en la sección 2?',
      back: '`runnable_normalize_text | prep_for_sentiment_template | sentiment_template | llm | parser`. El paso 2 (`RunnableLambda(lambda text: {"text": text})`) adapta el `str` normalizado al diccionario esperado por la plantilla.',
      code: 'sentiment_chain = (\n    runnable_normalize_text\n    | prep_for_sentiment_template\n    | sentiment_template | llm | parser\n)',
      tag: 'Cadenas'
    },
    {
      id: 'l2-f08',
      sectionId: 'l2-s3',
      front: '¿Qué exige la disciplina de salida al encadenar `grammar_chain | paragraph_generator_chain`?',
      back: '`grammar_chain` debe instruir al LLM para devolver únicamente el texto corregido (sin comentarios adicionales) y terminar en `StrOutputParser()`, para pasar un `str` limpio directamente al único placeholder de `paragraph_generator_chain`.',
      code: 'corrected_generator_chain = grammar_chain | paragraph_generator_chain',
      tag: 'Cadenas en Serie'
    },
    {
      id: 'l2-f09',
      sectionId: 'l2-s4',
      front: '¿Por qué `title_case | count_words` funciona pero `count_words | title_case` falla?',
      back: '`title_case` recibe `str` y devuelve `str`, compatible con `count_words`. En cambio, `count_words` devuelve un `int`, y llamar `.title()` sobre un `int` produce `AttributeError`.',
      code: 'serial_chain = title_case | count_words  # OK\n# count_words | title_case -> AttributeError',
      tag: 'Trampa de Examen'
    },
    {
      id: 'l2-f10',
      sectionId: 'l2-s4',
      front: '¿Cómo funciona `RunnableParallel` y qué tipo de dato devuelve?',
      back: 'Recibe un diccionario `{clave: runnable}`, envía la misma entrada de forma independiente a cada rama en paralelo y devuelve un `dict` con esas mismas claves mapeadas a cada resultado.',
      code: 'parallel_chain = RunnableParallel({\'title\': title_case, \'word_count\': count_words})',
      tag: 'Paralelismo'
    },
    {
      id: 'l2-f11',
      sectionId: 'l2-s4',
      front: '¿Cuál es la trampa de la sintaxis literal de diccionario para cadenas paralelas?',
      back: '`{\'a\': r1, \'b\': r2} | r3` funciona porque `|` con un Runnable dispara la coerción de LCEL a `RunnableParallel`. Pero un diccionario aislado `p = {\'a\': r1, \'b\': r2}` es solo un `dict` de Python y `p.invoke(x)` falla con `AttributeError`.',
      code: 'p = {\'title\': title_case, \'word_count\': count_words}\np.invoke(text)  # AttributeError: \'dict\' object has no attribute \'invoke\'',
      tag: 'Trampa de Examen'
    },
    {
      id: 'l2-f12',
      sectionId: 'l2-s4',
      front: 'En el ejercicio paralelo final, ¿por qué usamos `\'statement\': RunnableLambda(lambda x: x[\'text\'])`?',
      back: 'Porque `prep_for_inputs` ya convirtió el enunciado en `{\'text\': statement}` para las 3 plantillas LLM. La rama `\'statement\'` extrae `x[\'text\']` para pasar el texto original limpio a `output_formatter`.',
      code: 'parallel_chain = RunnableParallel({\n    \'statement\': RunnableLambda(lambda x: x[\'text\']),\n    \'sentiment\': sentiment_chain,\n    \'main_topic\': main_topic_chain,\n    \'followup\': followup_chain,\n})',
      tag: 'Arquitectura'
    }
  ],
  cheatsheet: [
    {
      id: 'l2-c01',
      title: 'Cadena LCEL básica + StrOutputParser',
      category: 'LCEL',
      summary: 'Encadena plantilla, modelo y analizador de salida con `|` para obtener directamente un `str` y consulta su entrada con `input_schema`.',
      code: 'chain = template | llm | StrOutputParser()\nchain.input_schema.model_json_schema()\nres = chain.invoke({"question": "¿Qué es LCEL?"})',
      pitfall: 'Acceder a `res.content` cuando ya incluiste `StrOutputParser()` lanza `AttributeError` porque `res` ya es un `str`.'
    },
    {
      id: 'l2-c02',
      title: 'Funciones personalizadas con RunnableLambda',
      category: 'Runnables',
      summary: 'Envuelve funciones Python o expresiones `lambda` para darles `invoke`, `batch`, `stream` y composición en tuberías `|`.',
      code: 'runnable_double = RunnableLambda(double)\nmultiply_by_eight = runnable_double | runnable_double | runnable_double\nmultiply_by_eight.invoke(11)  # 88',
      pitfall: 'Llamar a `double.invoke(2)` directamente sobre una función Python sin envolverla en `RunnableLambda` lanza `AttributeError`.'
    },
    {
      id: 'l2-c03',
      title: 'Pipeline de normalización + sentimiento (5 pasos)',
      category: 'Preprocesamiento',
      summary: 'Limpia texto (`lower`, `contractions.fix`, `re.sub`), adáptalo a `{"text": text}` y pásalo por `template | llm | parser`.',
      code: 'sentiment_chain = (\n    RunnableLambda(normalize_text)\n    | RunnableLambda(lambda t: {"text": t})\n    | sentiment_template | llm | StrOutputParser()\n)\nsentiment_chain.batch(reviews, config=batch_config)',
      pitfall: 'Olvidar `.strip()` o usar un patrón regex distinto de `r\'\\s+\'` deja espacios sobrantes en las reseñas normalizadas.'
    },
    {
      id: 'l2-c04',
      title: 'Cadenas de cadenas en serie',
      category: 'Composición',
      summary: 'Como las cadenas son Runnables, puedes encadenar `grammar_chain | paragraph_generator_chain` cuando existe dependencia secuencial.',
      code: 'grammar_chain = grammar_template | llm | parser\nparagraph_generator_chain = paragraph_template | llm | parser\ncorrected_generator_chain = grammar_chain | paragraph_generator_chain',
      pitfall: 'Si `grammar_chain` devuelve comentarios extra del modelo o no incluye `StrOutputParser()`, contaminará la entrada de la segunda cadena.'
    },
    {
      id: 'l2-c05',
      title: 'RunnableParallel vs diccionario literal',
      category: 'Paralelismo',
      summary: 'Ejecuta ramas independientes en paralelo sobre la misma entrada y combina sus salidas en un diccionario.',
      code: '# Seguro siempre:\nparallel_chain = RunnableParallel({"title": title_case, "word_count": count_words})\n# Literal válido solo cuando hay operador |:\nfinal_chain = {"title": title_case, "word_count": count_words} | describe_title',
      pitfall: 'Definir `p = {"a": r1, "b": r2}` sin `RunnableParallel` ni `|` y llamar `p.invoke(x)` produce `AttributeError: \'dict\' object has no attribute \'invoke\'`.'
    },
    {
      id: 'l2-c06',
      title: 'Patrón paralelo multi-tarea con preservación de texto',
      category: 'Arquitectura',
      summary: 'Prepara el dict con `prep_for_inputs`, paraleliza las tareas LLM + extracción de `x[\'text\']` y consolida con `output_formatter`.',
      code: 'full_chain = (\n    RunnableLambda(lambda text: {"text": text})\n    | RunnableParallel({\n        "statement": RunnableLambda(lambda x: x["text"]),\n        "sentiment": sentiment_chain,\n        "main_topic": main_topic_chain,\n        "followup": followup_chain,\n    })\n    | output_formatter\n)',
      pitfall: 'Usar `lambda x: x` en `"statement"` pasaría el diccionario `{"text": "..."}` en lugar del `str` original que espera `output_formatter`.'
    }
  ]
};

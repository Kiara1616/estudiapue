export const LAB5_DATA = {
  id: 'lab5',
  number: 5,
  shortTitle: 'Lab 5 · Herramientas & Agentes',
  title: 'Parte 5: Herramientas (Tools) y Agentes ReAct',
  subtitle: '@tool, Pydantic args_schema, bind_tools, create_agent (LangGraph), ReAct y Open-Meteo',
  sourceFile: '5_herramientas_y_agentes.ipynb',
  color: '#ff9600',
  colorDark: '#d97e00',
  icon: '🤖',
  sections: [
    {
      id: 'l5-s1',
      title: 'Creación de Herramientas y Pydantic',
      description: 'ChatGroq, RunnableLambda vs Tool Calling, decorador @tool, atributos, .invoke(dict) y esquemas Pydantic args_schema.'
    },
    {
      id: 'l5-s2',
      title: 'bind_tools y Ejecución Manual',
      description: 'llm.bind_tools, tool_choice, regla de oro de tool_calls, tool_map, call_tools, errores en lenguaje natural y Wikipedia.'
    },
    {
      id: 'l5-s3',
      title: 'Agentes ReAct con create_agent',
      description: 'create_agent sobre LangGraph, ciclo ReAct, agent_config, draw_mermaid(), secuencia de 4 mensajes y system_prompt CoT.'
    },
    {
      id: 'l5-s4',
      title: 'Agentes en LCEL y Calidad del Aire',
      description: 'Adaptadores LCEL convert_to_agent_state y agent_state_parser, API Open-Meteo/CAMS, trampa bool y consulta de control.'
    }
  ],
  questions: [
    // ===================== SECCIÓN 1: Creación de Herramientas y Pydantic =====================
    {
      id: 'l5-q01',
      sectionId: 'l5-s1',
      type: 'mcq',
      difficulty: 'easy',
      prompt: 'A diferencia de las partes anteriores que usaban `ChatOpenAI` con `base_url`, ¿qué clase de modelo y qué valor de `temperature` utiliza la Parte 5?',
      code: `llm = ChatGroq(
    model=model_name,
    api_key=api_key,
    temperature=temperature,
)`,
      options: [
        'ChatGroq (de langchain_groq) con temperature = 0 para decisiones deterministas de uso de herramientas.',
        'ChatOpenAI con temperature = 0.9 y use_responses_api=True.',
        'GroqCompletions con temperature = 0.7 y sin api_key.',
        'ChatAnthropic con temperature = 1.0 y recursion_limit = 5.'
      ],
      answer: 0,
      hint: 'Observa las importaciones y la celda de configuración compartida de la Parte 5.',
      explanation: 'En la Parte 5 se importa ChatGroq desde langchain_groq y se fija temperature = 0 en la configuración compartida para que el modelo sea consistente al elegir herramientas y argumentos.',
      tags: ['configuracion', 'chatgroq', 'mcq']
    },
    {
      id: 'l5-q02',
      sectionId: 'l5-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Cuál es la diferencia fundamental entre integrar una función Python mediante `RunnableLambda` y ofrecerla mediante *Tool Calling* (llamadas a herramientas)?',
      code: null,
      options: [
        'RunnableLambda solo acepta números enteros, mientras que las herramientas solo aceptan texto.',
        'RunnableLambda se ejecuta de forma fija en el flujo de la cadena, mientras que con herramientas el LLM decide dinámicamente cuándo usarlas y qué argumentos pasarles.',
        'Las herramientas no requieren definir funciones en Python porque el LLM escribe el código.',
        'RunnableLambda solo funciona dentro de LangGraph y nunca en cadenas LCEL.'
      ],
      answer: 1,
      hint: 'Piensa en quién decide si la función se ejecuta o no para una entrada dada.',
      explanation: 'Un RunnableLambda siempre se ejecuta en el punto fijo donde se coloca en la cadena. Con Tool Calling, el LLM evalúa la entrada del usuario y decide dinámicamente si conviene usar una herramienta y con qué argumentos.',
      tags: ['runnablelambda', 'tool', 'calling', 'mcq']
    },
    {
      id: 'l5-q03',
      sectionId: 'l5-s1',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué principio aprendido en la Parte 4 (datos estructurados) sirve de base directa para el mecanismo de llamadas a herramientas en la Parte 5?',
      code: null,
      options: [
        'El uso de Gradio para construir formularios web.',
        'El uso de FewShotChatMessagePromptTemplate para resumir artículos.',
        'La capacidad del LLM de generar salidas conformes a una estructura/esquema específico (en este caso, nombre de herramienta y argumentos tipados).',
        'El almacenamiento del historial de conversación en una lista global.'
      ],
      answer: 2,
      hint: '¿Cómo comunica el LLM qué herramienta quiere usar y con qué parámetros?',
      explanation: 'Al igual que en la generación de datos estructurados, en Tool Calling el LLM produce una salida ajustada a un esquema: indica exactamente el nombre de la herramienta y un diccionario de argumentos conforme a su esquema.',
      tags: ['datos', 'estructurados', 'herramientas', 'mcq']
    },
    {
      id: 'l5-q04',
      sectionId: 'l5-s1',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'Al decorar una función Python simple con `@tool` (sin `args_schema`), el docstring de la función es completamente opcional porque LangChain solo necesita los nombres de los parámetros.',
      code: null,
      answer: false,
      hint: 'Recuerda de dónde obtiene LangChain el atributo `.description` que lee el LLM.',
      explanation: 'Falso. El docstring es necesario porque LangChain lo convierte en el atributo `.description` de la herramienta y se lo envía al LLM para que sepa cuándo y cómo utilizarla (salvo cuando se suministra una clase Pydantic con docstring en `args_schema`).',
      tags: ['docstring', 'obligatorio', 'tool', 'tf']
    },
    {
      id: 'l5-q05',
      sectionId: 'l5-s1',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'Tras decorar `add` con `@tool`, ¿qué ocurre si intentas ejecutar `add(3, 4)` como una función normal de Python?',
      code: `@tool
def add(a: int, b: int) -> int:
    """Sumar números"""
    return a + b

add(3, 4)`,
      options: [
        'Devuelve 7 normalmente porque @tool conserva la firma de función callable.',
        'Devuelve un diccionario {"a": 3, "b": 4} sin calcular la suma.',
        'Envía automáticamente los números a Groq para que el LLM los sume.',
        'Lanza una excepción (TypeError o AttributeError), porque `add` ya es un objeto herramienta y debe invocarse con `add.invoke({"a": 3, "b": 4})`.'
      ],
      answer: 3,
      hint: 'Observa el bloque try/except del notebook justo bajo "Invocar herramientas".',
      explanation: '¡Trampa clásica! Al aplicar `@tool`, `add` deja de ser una función literal de Python. Llamarla con `add(3, 4)` lanza TypeError o AttributeError; siempre debe usarse `add.invoke({"a": 3, "b": 4})` con un diccionario de argumentos.',
      tags: ['trampa', 'invocacion', 'tool', 'mcq']
    },
    {
      id: 'l5-q06',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el método necesario para ejecutar directamente la herramienta `add` pasándole su diccionario de argumentos:',
      code: `resultado = add.________({'a': 3, 'b': 5})`,
      acceptedAnswers: ['invoke'],
      wordBank: ['invoke', 'call', 'run_func', 'execute'],
      hint: 'Es el mismo método estándar de los Runnables de LangChain.',
      explanation: 'Las herramientas de LangChain son Runnables y se ejecutan mediante `.invoke(dict)` mapeando los nombres de parámetros esperados a sus valores.',
      tags: ['invocar', 'herramienta', 'fill']
    },
    {
      id: 'l5-q07',
      sectionId: 'l5-s1',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'En la clase Pydantic `Add(BaseModel)` usada para definir el esquema de la herramienta `add`, ¿qué indica el primer argumento `...` dentro de `Field(..., description="Primer número")`?',
      code: `class Add(BaseModel):
    """Utilízalo si necesitas sumar dos números."""
    a: int = Field(..., description="Primer número")
    b: int = Field(..., description="Segundo número")`,
      options: [
        'Indica que el campo es obligatorio (requerido).',
        'Indica que el campo acepta una lista infinita de enteros.',
        'Indica que el valor por defecto del campo es None.',
        'Indica que Pydantic omitirá la validación de tipo para ese atributo.'
      ],
      answer: 0,
      hint: 'En Pydantic, cuando no hay un valor por defecto pero se quiere pasar metadatos a Field, se usa Ellipsis.',
      explanation: 'En Pydantic, `...` (Ellipsis) como primer argumento de `Field(...)` declara explícitamente que el campo es requerido (obligatorio), además de permitir adjuntar su `description` para el LLM.',
      tags: ['ellipsis', 'pydantic', 'field', 'mcq']
    },
    {
      id: 'l5-q08',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el parámetro del decorador `@tool` para asociar la clase Pydantic `Multiply` como esquema de argumentos:',
      code: `@tool(________=Multiply)
def multiply(a: int, b: int) -> int:
    return a * b`,
      acceptedAnswers: ['args_schema'],
      wordBank: ['args_schema', 'pydantic_model', 'input_schema', 'schema'],
      hint: 'Su nombre en inglés combina "args" y "schema" separados por guion bajo.',
      explanation: 'El parámetro `args_schema` del decorador `@tool(args_schema=Multiply)` vincula la clase Pydantic para describir y validar los argumentos de la herramienta.',
      tags: ['asociar', 'pydantic', 'tool', 'fill']
    },
    {
      id: 'l5-q09',
      sectionId: 'l5-s1',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'Cuando se asocia una clase Pydantic con docstring mediante `@tool(args_schema=Add)`, ya no es obligatorio escribir otro docstring directamente dentro de la función `add`.',
      code: null,
      answer: true,
      hint: 'Revisa el comentario justo debajo de `@tool(args_schema=Add)` en el notebook.',
      explanation: 'Verdadero. El notebook señala explícitamente que ya no es necesario incluir el docstring en la función porque LangChain toma la descripción desde el docstring de la clase Pydantic asociada.',
      tags: ['docstring', 'args_schema', 'tf']
    },
    {
      id: 'l5-q10',
      sectionId: 'l5-s1',
      type: 'order',
      difficulty: 'medium',
      prompt: 'Ordena los pasos para construir y verificar la herramienta `multiply` con esquema Pydantic:',
      code: null,
      items: [
        'Definir class Multiply(BaseModel) con docstring y campos a, b usando Field(..., description=...)',
        'Decorar def multiply(a: int, b: int) -> int con @tool(args_schema=Multiply)',
        'Comprobar la herramienta ejecutando multiply.invoke({"a": 6, "b": 7})'
      ],
      hint: 'Primero se declara el esquema, luego se decora la función y finalmente se prueba con .invoke().',
      explanation: 'La clase Pydantic debe existir antes de pasarla a `@tool(args_schema=Multiply)`, y una vez creada la herramienta se valida llamando a `.invoke(...)` con un diccionario.',
      tags: ['crear', 'herramienta', 'pydantic', 'order']
    },
    {
      id: 'l5-q11',
      sectionId: 'l5-s1',
      type: 'match',
      difficulty: 'easy',
      prompt: 'Empareja cada atributo o elemento de una herramienta creada con `@tool` con lo que representa:',
      code: null,
      pairs: [
        { left: 'add.name', right: 'Nombre de la herramienta derivado de la función Python' },
        { left: 'add.description', right: 'Texto creado a partir del docstring para orientar al LLM' },
        { left: 'add.args', right: 'Esquema de parámetros y tipos inferidos o de Pydantic' },
        { left: 'Field(..., description=...)', right: 'Declara un campo obligatorio con explicación para el modelo' }
      ],
      hint: 'Revisa los tres atributos inspeccionados en "Creación de herramientas sencillas" y la clase Add.',
      explanation: 'Las herramientas exponen `.name`, `.description` y `.args` para comunicar su contrato al LLM, y Pydantic enriquece los argumentos con `Field(..., description=...)`.',
      tags: ['atributos', 'tool', 'match']
    },

    // ===================== SECCIÓN 2: bind_tools y Ejecución Manual =====================
    {
      id: 'l5-q12',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué método se invoca sobre una instancia `llm` para informarle qué lista de herramientas tiene disponibles?',
      code: `tools = [add, multiply]
llm_with_tools = llm.bind_tools(tools)`,
      options: [
        'llm.add_functions(tools)',
        'llm.bind_tools(tools)',
        'llm.with_tools_schema(tools)',
        'llm.register_runnables(tools)'
      ],
      answer: 1,
      hint: 'Su nombre en inglés significa literalmente "vincular herramientas".',
      explanation: '`llm.bind_tools(tools)` devuelve una versión del modelo vinculada a las definiciones de herramientas para que pueda proponer llamadas en `response.tool_calls`.',
      tags: ['vincular', 'herramientas', 'mcq']
    },
    {
      id: 'l5-q13',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Si vinculamos `[add, multiply]` mediante `llm_with_tools = llm.bind_tools(tools)` e invocamos `llm_with_tools.invoke("Quién eres?")`, ¿qué sucede?',
      code: null,
      options: [
        'El modelo lanza un error porque la pregunta no contiene números.',
        'El modelo llama obligatoriamente a `add` con ceros antes de responder.',
        'El modelo responde normalmente con un AIMessage textual en `response.content` sin proponer llamadas de herramientas.',
        'El modelo devuelve None porque no encontró una herramienta compatible.'
      ],
      answer: 2,
      hint: 'Vincular herramientas amplía las capacidades del LLM sin impedirle responder preguntas normales.',
      explanation: 'Cuando la consulta no requiere ninguna herramienta vinculada, el modelo responde como un chat normal llenando `response.content` y dejando `tool_calls` vacío.',
      tags: ['consultas', 'sin', 'herramientas', 'mcq']
    },
    {
      id: 'l5-q14',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el argumento de `bind_tools` utilizado en el notebook para pedir explícitamente al modelo que proponga la herramienta `multiply`:',
      code: `response = llm.bind_tools(tools, ________="multiply").invoke("Cuánto es 1234 por 5678?")`,
      acceptedAnswers: ['tool_choice'],
      wordBank: ['tool_choice', 'force_tool', 'selected_tool', 'tool_name'],
      hint: 'En inglés se traduce como "elección de herramienta".',
      explanation: 'Pasar `tool_choice="multiply"` a `llm.bind_tools(tools, tool_choice="multiply")` indica explícitamente al modelo que proponga esa herramienta en `response.tool_calls`.',
      tags: ['forzar', 'herramienta', 'fill']
    },
    {
      id: 'l5-q15',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Cuál es la regla de oro de la subsección **"Los LLM no llaman a las herramientas"**?',
      code: null,
      options: [
        'Los LLM ejecutan código Python directamente dentro de la GPU del proveedor.',
        'Los LLM solo pueden proponer herramientas si `temperature` es mayor a 0.5.',
        'Los LLM reemplazan automáticamente `response.content` con el valor retornado por la función.',
        'Los LLM NO ejecutan herramientas; únicamente emiten una recomendación estructurada en `response.tool_calls` (con `name` y `args`), y es nuestra aplicación quien la invoca.'
      ],
      answer: 3,
      hint: '¿Quién ejecuta realmente `multiply.invoke({"a": 1234, "b": 5678})`?',
      explanation: 'Regla clave de examen: el LLM nunca ejecuta funciones externas. Solo genera un objeto estructurado en `response.tool_calls` indicando el nombre de la herramienta y sus argumentos; el código cliente (o un agente) es quien realiza la ejecución real.',
      tags: ['regla', 'oro', 'tool', 'mcq']
    },
    {
      id: 'l5-q16',
      sectionId: 'l5-s2',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'Cuando `llm_with_tools.invoke("Cuánto es 1234 por 5678?")` propone una llamada a herramienta, `response.content` ya contiene el resultado calculado `7006652`.',
      code: null,
      answer: false,
      hint: 'Recuerda que el LLM todavía no ha ejecutado la herramienta.',
      explanation: 'Falso. Al proponer una herramienta, `response.content` suele venir vacío o con texto breve, pero NUNCA con el resultado ejecutado por la herramienta; la instrucción para ejecutarla está en `response.tool_calls`.',
      tags: ['response', 'content', 'tool_calls', 'tf']
    },
    {
      id: 'l5-q17',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'En la función manual `call_tools(response)`, ¿por qué se utiliza el diccionario `tool_map = {"add": add, "multiply": multiply}` y se valida `if name not in tool_map`?',
      code: `tool_map = {"add": add, "multiply": multiply}
for tool_call in response.tool_calls:
    name = tool_call["name"]
    if name not in tool_map:
        raise ValueError(f"Herramienta no disponible: {name}")
    result = tool_map[name].invoke(tool_call["args"])`,
      options: [
        'Porque `tool_call["name"]` es solo un string que no puede invocarse directamente, y `tool_map` mapea ese nombre al objeto herramienta real actuando como lista blanca segura.',
        'Porque Python no permite importar funciones de otros módulos sin un diccionario.',
        'Porque `bind_tools` elimina los nombres de las herramientas al invocar Groq.',
        'Porque LangGraph exige que todas las herramientas se guarden en un JSON.'
      ],
      answer: 0,
      hint: 'No puedes ejecutar `"multiply".invoke(...)`, y tampoco debes ejecutar cualquier nombre arbitrario que invente un modelo.',
      explanation: '`tool_call["name"]` es una cadena de texto, no el objeto Tool. `tool_map` resuelve el nombre a la instancia real (`tool_to_call is multiply`) y actúa como lista blanca (allowlist) rechazando herramientas no autorizadas.',
      tags: ['allowlist', 'tool_map', 'mcq']
    },
    {
      id: 'l5-q18',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Cuál es la limitación arquitectónica principal de la cadena manual `chain = llm_with_tools | RunnableLambda(call_tools)` construida en la Sección 1?',
      code: `chain = llm_with_tools | RunnableLambda(call_tools)
chain.invoke("¿Cuánto es 1234 por 5678?")`,
      options: [
        'No puede ejecutar más de una multiplicación en todo el notebook.',
        'Devuelve el resultado crudo de la herramienta, pero NO reenvía ese resultado al LLM para que elabore una respuesta en lenguaje natural o encadene nuevas llamadas.',
        'Ignora las preguntas normales como "Who are you?" y siempre falla.',
        'Requiere conectarse obligatoriamente a Wikipedia en cada llamada.'
      ],
      answer: 1,
      hint: 'Piensa en qué problema vienen a resolver los agentes en la Sección 2.',
      explanation: 'La cadena ingenua con `call_tools` ejecuta la herramienta una vez y entrega el resultado en crudo, sin devolverlo al LLM para razonar o redactar una respuesta final. Ese ciclo de realimentación es lo que incorporan los agentes.',
      tags: ['limitacion', 'call_tools', 'mcq']
    },
    {
      id: 'l5-q19',
      sectionId: 'l5-s2',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Qué enseñanza práctica deja el experimento con `"Cuánto es nueve millones doce más trece mil trescientos sesenta y tres?"` (`9000012 + 13363`)?',
      code: `natural_language_prompt = "Cuánto es nueve millones doce más trece mil trescientos sesenta y tres?"
natural_language_response = llm_with_tools.invoke(natural_language_prompt)
natural_language_result = call_tools(natural_language_response)`,
      options: [
        'Que Python suma mal números mayores a un millón.',
        'Que `add` no soporta números escritos con más de seis dígitos.',
        'Que el uso de herramientas no es infalible: aunque `add` calcule exacto, el LLM puede equivocarse al extraer los argumentos numéricos desde lenguaje natural en `tool_calls`.',
        'Que `tool_map` falla si el prompt está escrito en español.'
      ],
      answer: 2,
      hint: 'Si la herramienta suma perfecto pero el resultado no coincide con `9000012 + 13363`, ¿dónde ocurrió el error?',
      explanation: 'La aritmética de `add` es exacta, pero depende de que el LLM convierta correctamente "nueve millones doce" en `9000012` dentro de `tool_calls`. Por eso siempre conviene inspeccionar `tool_calls` y verificar resultados.',
      tags: ['errores', 'lenguaje', 'natural', 'mcq']
    },
    {
      id: 'l5-q20',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la clave del diccionario `tool_call` que contiene los parámetros extraídos por el LLM para pasarlos a `.invoke(...)`:',
      code: `tool_call = response.tool_calls[0]
tool_call_args = tool_call["________"]
tool_to_call_name = tool_call["name"]`,
      acceptedAnswers: ['args'],
      wordBank: ['args', 'params', 'kwargs', 'values'],
      hint: 'Es una abreviatura de 4 letras de "arguments".',
      explanation: 'Cada elemento en `response.tool_calls` incluye `"name"` (nombre de la herramienta) y `"args"` (diccionario de argumentos conforme al esquema de la herramienta).',
      tags: ['estructura', 'tool_calls', 'fill']
    },
    {
      id: 'l5-q21',
      sectionId: 'l5-s2',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'En `get_wikipedia_intro(topic: str)`, cuando un artículo no existe en Wikipedia en español, la librería lanza siempre `WikipediaException` y nunca se necesita comprobar `page.exists()`.',
      code: null,
      answer: false,
      hint: 'Revisa las líneas `page = wiki.page(topic)` y `if not page.exists():` en el código de la función.',
      explanation: 'Falso. La función comprueba explícitamente `if not page.exists():` para retornar un mensaje claro cuando la página no existe; `except WikipediaException` captura errores de consulta/API de Wikipedia.',
      tags: ['herramienta', 'wikipedia', 'tf']
    },
    {
      id: 'l5-q22',
      sectionId: 'l5-s2',
      type: 'order',
      difficulty: 'medium',
      prompt: 'Ordena los pasos para ejecutar manualmente una herramienta a partir de `response = llm_with_tools.invoke(...)`:',
      code: null,
      items: [
        'Obtener la propuesta: tool_call = response.tool_calls[0]',
        'Extraer el nombre tool_call["name"] y los argumentos tool_call["args"]',
        'Resolver el objeto herramienta real consultando tool_map[tool_to_call_name]',
        'Ejecutar tool_to_call.invoke(tool_call_args)'
      ],
      hint: 'Primero lees la llamada propuesta, separas nombre/argumentos, buscas en el mapa y finalmente invocas.',
      explanation: 'Ese es exactamente el flujo paso a paso demostrado antes de encapsularlo en la función `call_tools(response)`.',
      tags: ['ejecucion', 'manual', 'herramientas', 'order']
    },
    {
      id: 'l5-q23',
      sectionId: 'l5-s2',
      type: 'match',
      difficulty: 'medium',
      prompt: 'Empareja cada expresión de la Sección 1 con su propósito exacto:',
      code: null,
      pairs: [
        { left: 'response.tool_calls', right: 'Lista de dicts con name y args propuestos por el LLM' },
        { left: 'tool_map[name]', right: 'Traduce el nombre en texto al objeto herramienta permitido' },
        { left: 'page.exists()', right: 'Verifica si existe el artículo solicitado en Wikipedia' },
        { left: "page.summary.split('\\n')[0]", right: 'Extrae únicamente el primer párrafo del resumen' }
      ],
      hint: 'Relaciona los dos primeros con ejecución manual y los dos últimos con `get_wikipedia_intro`.',
      explanation: 'Cada pieza cumple un rol específico: `tool_calls` contiene las propuestas, `tool_map` habilita su ejecución segura, `page.exists()` valida la página y `split("\\n")[0]` devuelve el primer párrafo.',
      tags: ['tool', 'calling', 'wikipedia', 'match']
    },

    // ===================== SECCIÓN 3: Agentes ReAct con create_agent =====================
    {
      id: 'l5-q24',
      sectionId: 'l5-s3',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué paso crucial incorpora un **agente** frente a la ejecución manual de herramientas de la Sección 1?',
      code: null,
      options: [
        'Elimina la necesidad de definir esquemas Pydantic para las herramientas.',
        'Impide que el LLM responda consultas que no necesiten herramientas.',
        'Sustituye a Groq por un modelo local sin conexión a internet.',
        'Devuelve el resultado de las herramientas ejecutadas nuevamente al LLM para que redacte la respuesta final o decida realizar nuevas llamadas.'
      ],
      answer: 3,
      hint: 'Piensa en el ciclo de retroalimentación entre modelo y herramientas.',
      explanation: 'Un agente cierra el ciclo: ejecuta las herramientas propuestas por el LLM y le devuelve los resultados (como ToolMessage) para que razone, haga más llamadas si hace falta o genere una respuesta final útil.',
      tags: ['rol', 'agente', 'mcq']
    },
    {
      id: 'l5-q25',
      sectionId: 'l5-s3',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Sobre qué tecnología de grafos construye el ciclo de agente la función `from langchain.agents import create_agent`?',
      code: `from langchain.agents import create_agent
agent = create_agent(llm, tools=tools).with_config(agent_config)`,
      options: [
        'Sobre LangGraph, alternando nodos de modelo y herramientas sin tener que definir el grafo manualmente.',
        'Sobre Gradio Blocks, ejecutando callbacks de navegador.',
        'Sobre WikipediaAPI, indexando páginas en memoria.',
        'Sobre StrOutputParser, encadenando diccionarios literales.'
      ],
      answer: 0,
      hint: 'Esta librería representa el flujo de trabajo como un grafo de nodos y aristas.',
      explanation: '`create_agent` utiliza LangGraph bajo el capó para construir un grafo cíclico que alterna el nodo del modelo y el nodo de ejecución de herramientas hasta obtener la respuesta final.',
      tags: ['create_agent', 'langgraph', 'mcq']
    },
    {
      id: 'l5-q26',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el nombre del constructor importado de `langchain.agents` usado para crear el agente ReAct:',
      code: `from langchain.agents import create_agent
agent = ________(llm, tools=tools).with_config(agent_config)`,
      acceptedAnswers: ['create_agent'],
      wordBank: ['create_agent', 'build_graph', 'AgentExecutor', 'bind_agent'],
      hint: 'Es la función moderna de LangChain sobre LangGraph que aparece en las importaciones.',
      explanation: '`create_agent(llm, tools=tools)` construye el agente ReAct sobre LangGraph y permite encadenar `.with_config(agent_config)`.',
      tags: ['construccion', 'agente', 'fill']
    },
    {
      id: 'l5-q27',
      sectionId: 'l5-s3',
      type: 'mcq',
      difficulty: 'medium',
      prompt: '¿Para qué se aplica `.with_config(agent_config)` donde `agent_config = {"recursion_limit": 20, "max_concurrency": 2}`?',
      code: `agent_config = {"recursion_limit": 20, "max_concurrency": 2}
agent = create_agent(llm, tools=tools).with_config(agent_config)`,
      options: [
        'Para obligar al agente a llamar siempre exactamente 20 veces a cada herramienta.',
        'Para limitar el número máximo de pasos del ciclo evitando bucles infinitos (`recursion_limit`) y controlar la concurrencia máxima (`max_concurrency`).',
        'Para fijar la temperatura del modelo en 20 y restringir los tokens de salida a 2.',
        'Para limitar la cantidad de caracteres de `system_prompt`.'
      ],
      answer: 1,
      hint: 'Un grafo cíclico puede quedar atrapado llamando herramientas sin parar si no tiene tope.',
      explanation: 'Dado que un agente ReAct es un grafo cíclico, `recursion_limit: 20` protege contra ciclos infinitos acotando las iteraciones máximas, y `max_concurrency: 2` controla ejecuciones paralelas.',
      tags: ['agent_config', 'recursion_limit', 'mcq']
    },
    {
      id: 'l5-q28',
      sectionId: 'l5-s3',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'La instrucción `print(agent.get_graph().draw_mermaid())` necesita conectarse a un servidor externo para generar la descripción textual del grafo en sintaxis Mermaid.',
      code: null,
      answer: false,
      hint: 'Lee el comentario del notebook justo encima de `draw_mermaid()`.',
      explanation: 'Falso. El notebook aclara expresamente que `draw_mermaid()` genera la descripción del grafo en sintaxis Mermaid **localmente**, sin depender de un servicio externo para dibujar una imagen.',
      tags: ['inspeccion', 'draw_mermaid', 'tf']
    },
    {
      id: 'l5-q29',
      sectionId: 'l5-s3',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'Al invocar directamente un agente creado con `create_agent`, se debe pasar un diccionario con la clave `"messages"` conteniendo una lista, por ejemplo `agent.invoke({"messages": ["Cuánto es 19944 por 2342?"]})`.',
      code: null,
      answer: true,
      hint: 'Recuerda qué estructura espera el estado del grafo del agente.',
      explanation: 'Verdadero. El estado del agente contiene la clave `messages` (lista de mensajes), y `invoke` devuelve el estado final con todos los mensajes generados durante la ejecución.',
      tags: ['formato', 'entrada', 'agente', 'tf']
    },
    {
      id: 'l5-q30',
      sectionId: 'l5-s3',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'Al ejecutar `agent.invoke({"messages": ["Cuánto es 19944 por 2342?"]})` con la herramienta `multiply`, ¿cuál es la secuencia exacta de tipos de mensajes que queda en `agent_state["messages"]`?',
      code: null,
      options: [
        'SystemMessage -> HumanMessage -> ToolMessage -> StrOutput',
        'HumanMessage -> ToolMessage -> AIMessage -> HumanMessage',
        'AIMessage -> HumanMessage -> AIMessage -> ToolMessage',
        'HumanMessage -> AIMessage (con tool_calls) -> ToolMessage (resultado de multiply) -> AIMessage (respuesta final)'
      ],
      answer: 3,
      hint: 'Empieza por el usuario, luego el modelo pide la herramienta, la herramienta responde y el modelo redacta el final.',
      explanation: 'El ciclo ReAct de una llamada produce exactamente 4 mensajes en el estado: (1) HumanMessage del usuario, (2) AIMessage solicitando `multiply` en `tool_calls`, (3) ToolMessage con el valor devuelto, y (4) AIMessage con la respuesta final.',
      tags: ['secuencia', 'mensajes', 'react', 'mcq']
    },
    {
      id: 'l5-q31',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el método auxiliar de los mensajes de LangGraph usado en el bucle para imprimir de forma clara cada turno de `agent_state["messages"]`:',
      code: `for message in agent_state['messages']:
    message.________()`,
      acceptedAnswers: ['pretty_print'],
      wordBank: ['pretty_print', 'to_string', 'format_msg', 'show_chat'],
      hint: 'En inglés significa "impresión bonita".',
      explanation: 'Los mensajes de LangChain/LangGraph incorporan el método `.pretty_print()` para mostrar encabezados claros (`Human Message`, `Ai Message`, `Tool Message`) y sus argumentos o contenido.',
      tags: ['visualizacion', 'mensajes', 'fill']
    },
    {
      id: 'l5-q32',
      sectionId: 'l5-s3',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Qué parámetro de `create_agent` recibe las instrucciones globales del agente, y qué técnica de prompting aplica la frase `"Piensa detenidamente si necesitas recurrir a una herramienta o no..."`?',
      code: `agent = create_agent(
    llm,
    tools=tools,
    system_prompt=system_message
).with_config(agent_config)`,
      options: [
        'El parámetro `system_prompt`, aplicando Chain-of-Thought (CoT) de tipo «zero-shot».',
        'El parámetro `few_shot_examples`, aplicando búsqueda semántica.',
        'El parámetro `state_modifier`, aplicando fine-tuning supervisado.',
        'El parámetro `tool_choice`, forzando el uso de todas las herramientas.'
      ],
      answer: 0,
      hint: 'Se inspecciona la firma con `signature(create_agent)` y el notebook nombra explícitamente el tipo de CoT.',
      explanation: 'En `create_agent`, el parámetro `system_prompt` inyecta las instrucciones de sistema; frases como "Piensa detenidamente..." corresponden a zero-shot Chain-of-Thought (CoT) para mejorar el criterio de uso de herramientas.',
      tags: ['system_prompt', 'zero', 'shot', 'mcq']
    },
    {
      id: 'l5-q33',
      sectionId: 'l5-s3',
      type: 'order',
      difficulty: 'hard',
      prompt: 'Ordena cronológicamente los 4 mensajes generados en `agent_state["messages"]` cuando el agente usa `multiply` para responder una consulta:',
      code: null,
      items: [
        'HumanMessage: "Cuánto es 19944 por 2342?"',
        'AIMessage: propone tool_calls con name="multiply" y args={"a": 19944, "b": 2342}',
        'ToolMessage: devuelve el resultado numérico calculado por la herramienta multiply',
        'AIMessage: redacta la respuesta final al usuario incorporando el resultado'
      ],
      hint: 'Usuario -> Decisión del LLM -> Ejecución de herramienta -> Respuesta final del LLM.',
      explanation: 'Esta secuencia de 4 mensajes ilustra el corazón del patrón ReAct: razonar sobre la acción, ejecutarla, observar el resultado en un ToolMessage y responder finalmente.',
      tags: ['traza', 'ciclo', 'react', 'order']
    },
    {
      id: 'l5-q34',
      sectionId: 'l5-s3',
      type: 'match',
      difficulty: 'medium',
      prompt: 'Empareja cada componente de la Sección 2 con su función dentro del agente:',
      code: null,
      pairs: [
        { left: 'create_agent', right: 'Construye el grafo ReAct sobre LangGraph con modelo y tools' },
        { left: 'recursion_limit', right: 'Tope máximo de pasos del agente para prevenir ciclos infinitos' },
        { left: 'ToolMessage', right: 'Mensaje que devuelve al LLM el resultado real de una herramienta' },
        { left: 'system_prompt', right: 'Parámetro de create_agent para inyectar instrucciones globales' }
      ],
      hint: 'Distingue el constructor, el parámetro de seguridad, el tipo de mensaje y las instrucciones.',
      explanation: 'Juntos permiten crear agentes seguros y controlables: `create_agent` arma el grafo, `recursion_limit` acota iteraciones, `ToolMessage` retorna resultados y `system_prompt` guía la decisión.',
      tags: ['elementos', 'agentes', 'langgraph', 'match']
    },

    // ===================== SECCIÓN 4: Agentes en LCEL y Calidad del Aire =====================
    {
      id: 'l5-q35',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'easy',
      prompt: '¿Qué función cumple el ejecutable personalizado `convert_to_agent_state` al integrar un agente dentro de una cadena LCEL?',
      code: `convert_to_agent_state = RunnableLambda(lambda prompt: {'messages': [prompt]})`,
      options: [
        'Convierte el diccionario de salida del agente en un archivo CSV.',
        'Recibe un string `prompt` y lo envuelve en `{"messages": [prompt]}`, el formato de estado que espera el agente.',
        'Elimina los mensajes de herramienta antes de enviarlos a Groq.',
        'Traduce automáticamente las coordenadas de latitud y longitud.'
      ],
      answer: 1,
      hint: 'Sin este paso tendrías que escribir `{"messages": [...]}` manualmente en cada llamada.',
      explanation: '`convert_to_agent_state` adapta una cadena de texto simple al diccionario `{"messages": [prompt]}` que espera el grafo de `create_agent`.',
      tags: ['adaptador', 'entrada', 'lcel', 'mcq']
    },
    {
      id: 'l5-q36',
      sectionId: 'l5-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa el índice de lista usado en `agent_state_parser` para obtener únicamente el texto del último mensaje (la respuesta final del agente):',
      code: `agent_state_parser = RunnableLambda(
    lambda final_agent_state: final_agent_state['messages'][________].content
)`,
      acceptedAnswers: ['-1'],
      wordBank: ['-1', '0', '1', '-2'],
      hint: 'En Python, ¿qué índice accede siempre al último elemento de una lista sin importar cuántos mensajes haya?',
      explanation: 'Tanto si el agente usó herramientas (4 o más mensajes) como si no (2 mensajes), la respuesta final siempre es el último mensaje de `final_agent_state["messages"]`, accesible con `[-1].content`.',
      tags: ['parser', 'estado', 'final', 'fill']
    },
    {
      id: 'l5-q37',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Una vez construida la cadena `chain = convert_to_agent_state | agent | agent_state_parser`, ¿qué interfaz de entrada y salida ofrece `chain.invoke(...)`?',
      code: `chain = convert_to_agent_state | agent | agent_state_parser
chain.invoke('En qué año fue fundada NVIDIA?')`,
      options: [
        'Recibe un diccionario `{"messages": [...]}` y devuelve una lista de objetos ToolMessage.',
        'Recibe una lista de herramientas y devuelve un grafo Mermaid.',
        'Recibe directamente un string y devuelve directamente el string de la respuesta final del agente.',
        'Solo acepta llamadas con `.stream()` y bloquea `.batch()`.'
      ],
      answer: 2,
      hint: 'Observa qué recibe el primer eslabón y qué retorna el último eslabón de la tubería.',
      explanation: 'Gracias a los dos `RunnableLambda` adaptadores, el agente se comporta en LCEL como una función limpia `str -> str`, compatible también con `.batch(...)`.',
      tags: ['composicion', 'lcel', 'agentes', 'mcq']
    },
    {
      id: 'l5-q38',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'En el ejercicio del agente de calidad del aire, ¿qué característica clave tienen los datos obtenidos por `get_air_quality_category_for_location`?',
      code: `params={
    "latitude": latitude,
    "longitude": longitude,
    "current": "european_aqi",
    "timezone": "UTC",
}`,
      options: [
        'Son mediciones físicas tomadas en tiempo real por un sensor en el dispositivo del usuario.',
        'Provienen de artículos de Wikipedia actualizados cada año.',
        'Requieren una clave de pago obligatoria de OpenAI para consultar las coordenadas.',
        'Son estimaciones de modelos de Open-Meteo y CAMS (no una medición directa en sitio) con el parámetro `current=european_aqi` y marca horaria UTC.'
      ],
      answer: 3,
      hint: 'Lee la nota introductoria y el docstring de `get_air_quality_category_for_location`.',
      explanation: 'Los datos proceden de modelos atmosféricos de Open-Meteo y CAMS (`current="european_aqi"`, `timezone="UTC"`), por lo que representan una estimación de modelo con su hora UTC y no una lectura directa de sensor local.',
      tags: ['open', 'meteo', 'cams', 'mcq']
    },
    {
      id: 'l5-q39',
      sectionId: 'l5-s4',
      type: 'tf',
      difficulty: 'easy',
      prompt: 'Antes de realizar la petición HTTP a Open-Meteo, `get_air_quality_category_for_location` valida que la latitud esté en `[-90, 90]` y la longitud en `[-180, 180]`.',
      code: null,
      answer: true,
      hint: 'Revisa la primera condición `if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):`.',
      explanation: 'Verdadero. La validación preventiva evita llamadas HTTP innecesarias y devuelve un mensaje descriptivo si el LLM propusiera coordenadas fuera de rango geográfico.',
      tags: ['validacion', 'coordenadas', 'tf']
    },
    {
      id: 'l5-q40',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'hard',
      prompt: 'En `get_air_quality_category_for_location`, ¿por qué la validación numérica verifica explícitamente `isinstance(euro_aqi, bool)` además de `not isinstance(euro_aqi, (int, float))`?',
      code: `if (isinstance(euro_aqi, bool) or not isinstance(euro_aqi, (int, float))
        or not math.isfinite(euro_aqi) or euro_aqi < 0):
    return "No se encontraron datos actuales de calidad del aire para esas coordenadas."`,
      options: [
        'Porque en Python `bool` es una subclase de `int` (`isinstance(True, int)` es `True`), así que sin ese chequeo un booleano pasaría la validación numérica.',
        'Porque la API de Open-Meteo siempre devuelve `True` cuando la calidad del aire es Buena.',
        'Porque `math.isfinite()` convierte los enteros en booleanos.',
        'Porque Pydantic no soporta el tipo `float` en Python 3.'
      ],
      answer: 0,
      hint: '¿Qué devuelve `isinstance(True, int)` en el intérprete de Python?',
      explanation: '¡Gran trampa de Python! En Python `bool` hereda de `int`, por lo que `isinstance(True, (int, float))` evalúa a `True` (y `True == 1 <= 20` daría categoría "Buena"). Descartar `isinstance(euro_aqi, bool)` previene ese fallo silencioso.',
      tags: ['trampa', 'python', 'isinstance', 'mcq']
    },
    {
      id: 'l5-q41',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'medium',
      prompt: 'Según la tabla de umbrales AQI europeo implementada en el notebook, ¿qué categoría corresponde a un valor `euro_aqi = 65`?',
      code: `for upper, category in (
    (20, "Buena"), (40, "Aceptable"), (60, "Moderada"),
    (80, "Mala"), (100, "Muy mala"), (float("inf"), "Extremadamente mala")
):
    if euro_aqi <= upper:
        ...`,
      options: [
        'Moderada',
        'Mala',
        'Muy mala',
        'Aceptable'
      ],
      answer: 1,
      hint: 'Recorre los límites superiores en orden: 20, 40, 60, 80, 100...',
      explanation: 'El bucle evalúa en orden: 65 no es <= 20, ni <= 40, ni <= 60; el primer umbral que cumple es `<= 80`, devolviendo la categoría "Mala".',
      tags: ['umbrales', 'aqi', 'europeo', 'mcq']
    },
    {
      id: 'l5-q42',
      sectionId: 'l5-s4',
      type: 'mcq',
      difficulty: 'hard',
      prompt: '¿Qué advertencia práctica señala el notebook al permitir que el LLM proporcione las coordenadas (latitud y longitud) de una ciudad para consultar la herramienta de calidad del aire?',
      code: null,
      options: [
        'Que el LLM siempre se niega a dar coordenadas geográficas por políticas de privacidad.',
        'Que las coordenadas de Open-Meteo deben enviarse en grados Kelvin.',
        'Que el LLM puede equivocarse o alucinar las coordenadas; para consultas libres precisas en producción debe incorporarse un servicio de geocodificación.',
        'Que `requests.get` no acepta números de punto flotante negativos.'
      ],
      answer: 2,
      hint: 'Piensa en qué ocurriría si el modelo recuerda mal la latitud de Korobosea o de una ciudad pequeña.',
      explanation: 'El notebook advierte que el modelo puede equivocarse al sugerir coordenadas de memoria; por ello, en aplicaciones reales con consultas abiertas se recomienda usar un servicio de geocodificación confiable.',
      tags: ['riesgo', 'geolocalizacion', 'llm', 'mcq']
    },
    {
      id: 'l5-q43',
      sectionId: 'l5-s4',
      type: 'tf',
      difficulty: 'medium',
      prompt: 'En `air_quality_agent_test_prompts`, la consulta `"¿Dónde está ubicada la ciudad de Roma?"` funciona como caso de control para comprobar que el agente responde adecuadamente sin invocar innecesariamente la herramienta de calidad del aire.',
      code: null,
      answer: true,
      hint: 'Lee el comentario en el código junto a esa cuarta pregunta de prueba.',
      explanation: 'Verdadero. El comentario del código explica: `# Make sure agent behaves as expected when not needing to make a tool call`, verificando que el agente no abuse de la herramienta.',
      tags: ['consulta', 'control', 'tf']
    },
    {
      id: 'l5-q44',
      sectionId: 'l5-s4',
      type: 'order',
      difficulty: 'medium',
      prompt: 'Ordena el recorrido de una consulta desde que entra a `air_quality_chain` hasta que se obtiene el texto final:',
      code: null,
      items: [
        'El usuario envía un texto simple (str), por ejemplo "¿Cuál es la calidad del aire en Mumbai?"',
        'convert_to_agent_state transforma el string en {"messages": [prompt]}',
        'air_quality_agent razona con air_quality_system_message y ejecuta air_quality_tool si corresponde',
        'agent_state_parser extrae final_agent_state["messages"][-1].content y devuelve el string final'
      ],
      hint: 'Sigue el orden exacto de la tubería `convert_to_agent_state | air_quality_agent | agent_state_parser`.',
      explanation: 'Esta composición LCEL encapsula por completo el estado interno del grafo de LangGraph ofreciendo una interfaz limpia `str -> str` compatible con `.invoke()` y `.batch()`.',
      tags: ['pipeline', 'completo', 'air_quality_chain', 'order']
    },
    {
      id: 'l5-q45',
      sectionId: 'l5-s4',
      type: 'match',
      difficulty: 'hard',
      prompt: 'Empareja cada rango del índice AQI europeo (Open-Meteo / CAMS) con su categoría exacta en el notebook:',
      code: null,
      pairs: [
        { left: '0 a 20 (<= 20)', right: 'Buena' },
        { left: '21 a 40 (<= 40)', right: 'Aceptable' },
        { left: '61 a 80 (<= 80)', right: 'Mala' },
        { left: 'Mayor a 100 (> 100)', right: 'Extremadamente mala' }
      ],
      hint: 'Los 6 niveles suben de 20 en 20: Buena, Aceptable, Moderada, Mala, Muy mala y Extremadamente mala.',
      explanation: 'La escala AQI europea implementada en el notebook divide los intervalos de 20 en 20: <=20 Buena, <=40 Aceptable, <=60 Moderada, <=80 Mala, <=100 Muy mala y >100 Extremadamente mala.',
      tags: ['escala', 'europea', 'calidad', 'match']
    },

    // ===================== PRÁCTICA ESCRITA DE EXAMEN (FILL-IN-THE-BLANK) =====================
    {
      id: 'l5-q46',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la clase de modelo importada desde `langchain_groq` que reemplaza a `ChatOpenAI` en toda la Parte 5:',
      code: `# Importado desde langchain_groq
llm = ________(
    model=model_name,
    api_key=api_key,
    temperature=0,
)`,
      acceptedAnswers: ['ChatGroq'],
      wordBank: ['ChatGroq', 'ChatOpenAI', 'GroqLLM', 'GroqChat'],
      hint: 'Sigue la convención `Chat<Proveedor>` en PascalCase.',
      explanation: 'En la Parte 5 se importa `ChatGroq` desde `langchain_groq` y se configura con `temperature=0` para obtener decisiones consistentes al invocar herramientas.',
      tags: ['chatgroq', 'langchain_groq', 'examen', 'fill']
    },
    {
      id: 'l5-q47',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el decorador de LangChain que transforma una función Python con docstring en una herramienta autodescriptiva invocable:',
      code: `________
def add(a: int, b: int) -> int:
    """Sumar números"""
    return a + b`,
      acceptedAnswers: ['@tool', 'tool'],
      wordBank: ['@tool', '@runnable', '@function_tool', '@agent_tool'],
      hint: 'Se importa desde `langchain_core.tools` y lleva `@` seguido de "herramienta" en inglés.',
      explanation: 'El decorador `@tool` (importado de `langchain_core.tools`) convierte una función Python en un objeto Tool autodescriptivo con `.name`, `.description`, `.args` y `.invoke(dict)`.',
      tags: ['decorador', 'tool', 'examen', 'fill']
    },
    {
      id: 'l5-q48',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el atributo de una herramienta creada con `@tool` que contiene el texto del docstring leído por el LLM para saber cuándo usarla:',
      code: `print(add.name)        # 'add'
print(add.________)    # 'Sumar números'
print(add.args)        # esquema de argumentos`,
      acceptedAnswers: ['description', '.description'],
      wordBank: ['description', 'docstring', 'summary', 'help'],
      hint: 'En inglés significa literalmente "descripción".',
      explanation: 'LangChain extrae el docstring de la función (o de la clase Pydantic en `args_schema`) y lo expone en el atributo `.description`, que se envía al modelo junto con `.name` y `.args`.',
      tags: ['description', 'atributos', 'examen', 'fill']
    },
    {
      id: 'l5-q49',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa la clase base de `pydantic` de la que heredan los esquemas de argumentos (como `Add` y `Multiply`) para asociarlos con `@tool(args_schema=...)`:',
      code: `# Esquema de validación de argumentos con Pydantic
class Add(________):
    """Utilízalo si necesitas sumar dos números."""
    a: int = Field(..., description="Primer número")
    b: int = Field(..., description="Segundo número")`,
      acceptedAnswers: ['BaseModel'],
      wordBank: ['BaseModel', 'BaseTool', 'ToolSchema', 'DataModel'],
      hint: 'Es la clase fundamental de Pydantic para declarar modelos de datos validados.',
      explanation: 'Los esquemas Pydantic heredan de `BaseModel` y utilizan `Field(..., description=...)` (con elipsis `...` para campos obligatorios) para documentar y validar cada argumento de la herramienta.',
      tags: ['pydantic', 'basemodel', 'examen', 'fill']
    },
    {
      id: 'l5-q50',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el método del modelo `llm` que le vincula una lista de herramientas disponibles para habilitar *Tool Calling*:',
      code: `tools = [add, multiply]
llm_with_tools = llm.________(tools)`,
      acceptedAnswers: ['bind_tools', '.bind_tools'],
      wordBank: ['bind_tools', 'add_tools', 'with_tools', 'attach_tools'],
      hint: 'Significa literalmente "vincular herramientas" en snake_case.',
      explanation: '`llm.bind_tools(tools)` entrega al modelo los esquemas de las herramientas disponibles para que pueda proponer llamadas estructuradas en `response.tool_calls`.',
      tags: ['bind_tools', 'tool-calling', 'examen', 'fill']
    },
    {
      id: 'l5-q51',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el atributo del `AIMessage` devuelto por `llm_with_tools.invoke(...)` donde el LLM entrega la lista de llamadas propuestas (`name` y `args`):',
      code: `response = llm_with_tools.invoke("Cuánto es 1234 por 5678?")
tool_call = response.________[0]`,
      acceptedAnswers: ['tool_calls', '.tool_calls'],
      wordBank: ['tool_calls', 'tools', 'function_calls', 'calls'],
      hint: 'En plural en snake_case: "llamadas a herramientas".',
      explanation: 'Siguiendo la regla de oro, el LLM no ejecuta herramientas; únicamente emite recomendaciones estructuradas dentro de la lista `response.tool_calls`.',
      tags: ['tool_calls', 'regla-oro', 'examen', 'fill']
    },
    {
      id: 'l5-q52',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el nombre del diccionario (lista blanca / allowlist) usado en `call_tools` para traducir el string `tool_call["name"]` al objeto herramienta real antes de invocarlo:',
      code: `# Diccionario allowlist definido en el laboratorio: {"add": add, "multiply": multiply}
for tool_call in response.tool_calls:
    name = tool_call["name"]
    result = ________[name].invoke(tool_call["args"])`,
      acceptedAnswers: ['tool_map'],
      wordBank: ['tool_map', 'tools', 'llm_with_tools', 'agent_config'],
      hint: 'Su nombre en snake_case combina "tool" y "map" (mapa de herramientas).',
      explanation: '`tool_map` traduce el nombre textual (`"multiply"`) a la instancia real (`multiply`) y actúa como lista blanca rechazando cualquier herramienta no autorizada.',
      tags: ['tool_map', 'allowlist', 'examen', 'fill']
    },
    {
      id: 'l5-q53',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa el método del objeto `page` de `wikipediaapi` utilizado dentro de `get_wikipedia_intro` para comprobar si el artículo solicitado existe antes de leer `page.summary`:',
      code: `wiki = wikipediaapi.Wikipedia(user_agent="LaboratorioLLM/1.0", language="es")
page = wiki.page(topic)
if not page.________():
    return f"No se encontró una página de Wikipedia para '{topic}'."`,
      acceptedAnswers: ['exists', 'exists()'],
      wordBank: ['exists', 'is_valid', 'found', 'has_summary'],
      hint: 'Es un verbo en tercera persona singular en inglés que significa "existe".',
      explanation: '`page.exists()` devuelve `True` si el artículo existe en Wikipedia y `False` en caso contrario, evitando devolver un resumen vacío sin explicar el problema al agente.',
      tags: ['wikipedia', 'exists', 'examen', 'fill']
    },
    {
      id: 'l5-q54',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa la clave del diccionario `agent_config` que establece el número máximo de pasos del ciclo ReAct para prevenir bucles infinitos en el grafo de LangGraph:',
      code: `agent_config = {"________": 20, "max_concurrency": 2}
agent = create_agent(llm, tools=tools).with_config(agent_config)`,
      acceptedAnswers: ['recursion_limit', '"recursion_limit"', "'recursion_limit'"],
      wordBank: ['recursion_limit', 'max_iterations', 'step_limit', 'loop_limit'],
      hint: 'En inglés combina "recursion" y "limit" separados por guion bajo.',
      explanation: '`recursion_limit` limita cuántas iteraciones puede dar el grafo cíclico de LangGraph (en el laboratorio se fija en `20`) protegiendo contra ciclos infinitos.',
      tags: ['recursion_limit', 'langgraph', 'examen', 'fill']
    },
    {
      id: 'l5-q55',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el método encadenado sobre `create_agent(...)` para aplicar `agent_config` (con `recursion_limit` y `max_concurrency`) a todas las invocaciones del agente:',
      code: `agent = create_agent(llm, tools=tools).________(agent_config)`,
      acceptedAnswers: ['with_config', '.with_config'],
      wordBank: ['with_config', 'set_config', 'configure', 'bind_config'],
      hint: 'Empieza por `with_` seguido de `config`.',
      explanation: '`.with_config(agent_config)` asocia de forma persistente el diccionario de configuración al Runnable del agente para no tener que pasar `config=` en cada `.invoke()`.',
      tags: ['with_config', 'agent_config', 'examen', 'fill']
    },
    {
      id: 'l5-q56',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa el método llamado sobre `agent.get_graph()` para generar localmente (sin servicios externos) la descripción textual del grafo del agente en sintaxis Mermaid:',
      code: `print(agent.get_graph().________())`,
      acceptedAnswers: ['draw_mermaid', 'draw_mermaid()'],
      wordBank: ['draw_mermaid', 'to_mermaid', 'render_graph', 'show_diagram'],
      hint: 'Combina el verbo "draw" (dibujar) con el nombre del formato "mermaid".',
      explanation: '`agent.get_graph().draw_mermaid()` genera localmente el código textual en sintaxis Mermaid que describe los nodos y aristas del grafo LangGraph.',
      tags: ['draw_mermaid', 'langgraph', 'examen', 'fill']
    },
    {
      id: 'l5-q57',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'easy',
      prompt: 'Completa el nombre exacto de la clase de mensaje que contiene el resultado devuelto por la herramienta ejecutada en el paso 3 del ciclo ReAct:',
      code: `# Secuencia exacta en agent_state["messages"] al usar una herramienta:
# 1. HumanMessage -> 2. AIMessage (tool_calls) -> 3. ________ -> 4. AIMessage (respuesta final)`,
      acceptedAnswers: ['ToolMessage'],
      wordBank: ['ToolMessage', 'FunctionMessage', 'ResultMessage', 'SystemMessage'],
      hint: 'Combina "Tool" y "Message" en PascalCase.',
      explanation: 'En un ciclo ReAct con una herramienta se generan 4 mensajes: `HumanMessage`, `AIMessage` (con `tool_calls`), `ToolMessage` (con el resultado real de la herramienta) y `AIMessage` (respuesta final).',
      tags: ['toolmessage', 'react', 'examen', 'fill']
    },
    {
      id: 'l5-q58',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'code',
      difficulty: 'medium',
      prompt: 'Completa el parámetro de `create_agent` que recibe las instrucciones globales del sistema (como el zero-shot CoT `"Piensa detenidamente..."`):',
      code: `agent = create_agent(
    llm,
    tools=tools,
    ________=system_message
).with_config(agent_config)`,
      acceptedAnswers: ['system_prompt'],
      wordBank: ['system_prompt', 'system_message', 'state_modifier', 'instructions'],
      hint: 'Aunque la variable se llama `system_message`, el parámetro de `create_agent` termina en `_prompt`.',
      explanation: '`create_agent` acepta el parámetro `system_prompt` para inyectar las instrucciones globales que guían el criterio del agente sobre cuándo usar herramientas.',
      tags: ['system_prompt', 'create_agent', 'examen', 'fill']
    },
    {
      id: 'l5-q59',
      sectionId: 'l5-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa el valor asignado a `"current"` en la petición HTTP a la API de Open-Meteo/CAMS para solicitar el índice europeo actual de calidad del aire:',
      code: `params = {
    "latitude": latitude,
    "longitude": longitude,
    "current": "________",
    "timezone": "UTC",
}`,
      acceptedAnswers: ['european_aqi', '"european_aqi"', "'european_aqi'"],
      wordBank: ['european_aqi', 'us_aqi', 'air_quality', 'pm2_5'],
      hint: 'Indica explícitamente el índice AQI europeo en snake_case.',
      explanation: 'La herramienta `get_air_quality_category_for_location` solicita `"current": "european_aqi"` con `"timezone": "UTC"` a Open-Meteo/CAMS y clasifica el valor en los 6 umbrales europeos.',
      tags: ['european_aqi', 'open-meteo', 'examen', 'fill']
    },
    {
      id: 'l5-q60',
      sectionId: 'l5-s4',
      type: 'fill',
      subtype: 'code',
      difficulty: 'hard',
      prompt: 'Completa el tipo de Python que se descarta explícitamente en la validación numérica de `euro_aqi` porque en Python es subclase de `int` (`isinstance(True, int)` es `True`):',
      code: `if (isinstance(euro_aqi, ________) or not isinstance(euro_aqi, (int, float))
        or not math.isfinite(euro_aqi) or euro_aqi < 0):
    return "No se encontraron datos actuales de calidad del aire para esas coordenadas."`,
      acceptedAnswers: ['bool'],
      wordBank: ['bool', 'str', 'NoneType', 'complex'],
      hint: 'Es el tipo de datos de `True` y `False` en Python (4 letras).',
      explanation: 'En Python `bool` hereda de `int`, por lo que `True` pasaría `isinstance(euro_aqi, (int, float))` y se clasificaría erróneamente como `<= 20` ("Buena"). Por eso se verifica primero `isinstance(euro_aqi, bool)`.',
      tags: ['bool', 'trampa-python', 'examen', 'fill']
    },

    // ===================== TEORÍA ESCRITA DE EXAMEN (PURE THEORY FILL) =====================
    {
      id: 'l5-q61',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'La técnica que permite aumentar un LLM con funciones externas para resolver tareas donde el modelo es débil o incapaz (como cálculos exactos o consultas a APIs) se denomina ________.',
      code: null,
      acceptedAnswers: ['uso de herramientas', 'tool calling', 'llamadas a herramientas', 'llamada a herramientas', 'herramientas'],
      wordBank: ['uso de herramientas', 'few-shot prompting', 'fine-tuning', 'recorte de historial'],
      hint: 'En inglés se conoce como "tool calling".',
      explanation: 'El **uso de herramientas** (*tool calling*) extiende al LLM con funciones externas deterministas o conectadas a datos en vivo para superar sus limitaciones nativas.',
      tags: ['teoria', 'tool-calling', 'concepto', 'examen', 'fill']
    },
    {
      id: 'l5-q62',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'La diferencia clave entre RunnableLambda y el uso de herramientas es que RunnableLambda se ejecuta siempre en un punto fijo, mientras que en tool calling es el ________ quien decide dinámicamente si llamar a la función.',
      code: null,
      acceptedAnswers: ['LLM', 'modelo', 'modelo de lenguaje'],
      wordBank: ['LLM', 'parser', 'usuario', 'compilador'],
      hint: 'El propio modelo evalúa la consulta del usuario y decide si necesita o no la herramienta.',
      explanation: 'A diferencia de un `RunnableLambda` fijo en LCEL, en *tool calling* es el **LLM** (modelo) quien razona sobre la entrada y decide dinámicamente cuándo proponer una herramienta y con qué argumentos.',
      tags: ['teoria', 'runnablelambda', 'tool-calling', 'examen', 'fill']
    },
    {
      id: 'l5-q63',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'La capacidad aprendida en la Parte 4 que sirve de base para que el LLM especifique con exactitud qué herramienta usar y con qué argumentos tipados es la generación de ________.',
      code: null,
      acceptedAnswers: ['datos estructurados', 'salida estructurada', 'salidas estructuradas', 'structured output'],
      wordBank: ['datos estructurados', 'texto libre', 'interfaces web', 'historiales de chat'],
      hint: 'Permite obligar al modelo a responder siguiendo un esquema estricto de campos y tipos.',
      explanation: 'El mecanismo de *tool calling* se apoya directamente en la generación de **datos estructurados** (salida estructurada), ya que el modelo emite el nombre de la herramienta y sus argumentos ajustados a un esquema.',
      tags: ['teoria', 'datos-estructurados', 'fundamentos', 'examen', 'fill']
    },
    {
      id: 'l5-q64',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Al decorar una función Python con @tool, LangChain convierte automáticamente el ________ de la función en la descripción que se envía al LLM para que sepa cuándo usarla.',
      code: null,
      acceptedAnswers: ['docstring', 'cadena de documentación', 'cadena de documentacion', 'documentación', 'documentacion'],
      wordBank: ['docstring', 'valor de retorno', 'decorador', 'tipo de retorno'],
      hint: 'Es el texto entre comillas triples colocado al inicio del cuerpo de la función Python.',
      explanation: 'LangChain extrae el **docstring** (cadena de documentación) de la función decorada con `@tool` y lo asigna al atributo `.description`, que orienta al LLM al decidir qué herramienta elegir.',
      tags: ['teoria', 'docstring', 'tool', 'examen', 'fill']
    },
    {
      id: 'l5-q65',
      sectionId: 'l5-s1',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'La librería de Python utilizada junto con args_schema para definir, documentar con descripciones y validar el esquema de argumentos de una herramienta es ________.',
      code: null,
      acceptedAnswers: ['Pydantic', 'pydantic'],
      wordBank: ['Pydantic', 'Gradio', 'LangGraph', 'WikipediaAPI'],
      hint: 'Provee las clases `BaseModel` y `Field` usadas en las Partes 4 y 5.',
      explanation: '**Pydantic** permite declarar clases de esquema con `BaseModel` y `Field(..., description=...)` para validar tipos y enriquecer la documentación de argumentos enviada al LLM.',
      tags: ['teoria', 'pydantic', 'args_schema', 'examen', 'fill']
    },
    {
      id: 'l5-q66',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'La regla de oro sobre el uso de herramientas establece que los LLM nunca ________ directamente la herramienta; solo recomiendan llamarla con un nombre y sus argumentos.',
      code: null,
      acceptedAnswers: ['ejecutan', 'invocan', 'llaman', 'corren'],
      wordBank: ['ejecutan', 'describen', 'recomiendan', 'proponen'],
      hint: 'Quien corre realmente el código de la función es la aplicación cliente o el agente, no el modelo.',
      explanation: 'Los LLM jamás **ejecutan** funciones por sí mismos: únicamente generan una recomendación estructurada en `tool_calls`, y corresponde a nuestro código (o al agente) invocar la herramienta real.',
      tags: ['teoria', 'regla-oro', 'tool-calling', 'examen', 'fill']
    },
    {
      id: 'l5-q67',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'En el objeto de respuesta devuelto por un modelo con herramientas vinculadas, la estructura que almacena el nombre de la herramienta recomendada y sus argumentos se denomina ________.',
      code: null,
      acceptedAnswers: ['tool_calls', 'llamadas a herramientas'],
      wordBank: ['tool_calls', 'tool_map', 'args_schema', 'system_prompt'],
      hint: 'Es el atributo en snake_case de `AIMessage` donde llegan las propuestas con `name` y `args`.',
      explanation: 'Cuando el LLM decide usar una herramienta, rellena la lista **`tool_calls`** en su respuesta con diccionarios que contienen el nombre (`name`) y los argumentos (`args`) propuestos.',
      tags: ['teoria', 'tool_calls', 'mensajes', 'examen', 'fill']
    },
    {
      id: 'l5-q68',
      sectionId: 'l5-s2',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'La cadena ingenua llm_with_tools | RunnableLambda(call_tools) no es todavía un agente porque no devuelve el ________ de la herramienta al modelo para continuar razonando o redactar la respuesta final.',
      code: null,
      acceptedAnswers: ['resultado', 'salida', 'valor', 'retorno'],
      wordBank: ['resultado', 'docstring', 'esquema', 'parámetro'],
      hint: 'Sin ese ciclo de retroalimentación, el usuario solo recibe el valor crudo calculado por la función.',
      explanation: 'Una cadena manual con `call_tools` ejecuta la función y termina ahí; le falta realimentar el **resultado** (salida) de vuelta al LLM para que elabore una respuesta en lenguaje natural o encadene más acciones.',
      tags: ['teoria', 'limitaciones', 'agentes', 'examen', 'fill']
    },
    {
      id: 'l5-q69',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'Un sistema capaz de razonar sobre el uso de herramientas, ejecutarlas e integrar sus resultados de vuelta en el LLM se denomina ________.',
      code: null,
      acceptedAnswers: ['agente', 'agent'],
      wordBank: ['agente', 'parser', 'placeholder', 'chatbot estático'],
      hint: 'Cierra el ciclo de retroalimentación entre el modelo de lenguaje y las herramientas externas.',
      explanation: 'Un **agente** orquesta automáticamente el ciclo completo: el LLM propone herramientas, el sistema las ejecuta y devuelve sus resultados al modelo hasta producir la respuesta final.',
      tags: ['teoria', 'agente', 'definicion', 'examen', 'fill']
    },
    {
      id: 'l5-q70',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'easy',
      prompt: 'El patrón de arquitectura de agentes que combina pasos de razonamiento del modelo con acciones o uso de herramientas dentro de un ciclo iterativo se llama ________.',
      code: null,
      acceptedAnswers: ['ReAct', 'react', 'Reasoning and Acting'],
      wordBank: ['ReAct', 'LCEL', 'REST', 'JSON'],
      hint: 'Su nombre une las abreviaturas en inglés de Reasoning (razonar) y Acting (actuar).',
      explanation: 'El patrón **ReAct** (*Reasoning + Acting*) alterna razonamiento del LLM y ejecución de acciones/herramientas observando cada resultado antes de decidir el siguiente paso.',
      tags: ['teoria', 'react', 'arquitectura', 'examen', 'fill']
    },
    {
      id: 'l5-q71',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'La función create_agent construye el ciclo iterativo del agente como un grafo de nodos y conexiones apoyándose sobre la librería ________.',
      code: null,
      acceptedAnswers: ['LangGraph', 'langgraph'],
      wordBank: ['LangGraph', 'Gradio', 'Pydantic', 'Requests'],
      hint: 'Su nombre combina "Lang" con la palabra inglesa para grafo.',
      explanation: '`create_agent` utiliza **LangGraph** bajo el capó para modelar el flujo cíclico entre el nodo del LLM y el nodo de ejecución de herramientas.',
      tags: ['teoria', 'langgraph', 'grafos', 'examen', 'fill']
    },
    {
      id: 'l5-q72',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Configurar el parámetro recursion_limit dentro de agent_config protege al grafo cíclico del agente previniendo ________.',
      code: null,
      acceptedAnswers: ['ciclos infinitos', 'bucles infinitos', 'ciclos sin fin', 'bucles sin fin', 'recursión infinita', 'recursion infinita'],
      wordBank: ['ciclos infinitos', 'alucinaciones numéricas', 'errores de sintaxis', 'pérdida de contexto'],
      hint: 'Sin un tope máximo de iteraciones, un agente podría quedarse llamando herramientas sin detenerse.',
      explanation: 'Al ser un grafo cíclico, fijar `recursion_limit` acota el número máximo de pasos del agente y previene **ciclos infinitos** (bucles sin fin) que consumirían cuota y tiempo indefinidamente.',
      tags: ['teoria', 'recursion_limit', 'seguridad', 'examen', 'fill']
    },
    {
      id: 'l5-q73',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Dentro del estado de mensajes del agente, el tipo de mensaje que representa la respuesta devuelta por una herramienta ya ejecutada se llama ________.',
      code: null,
      acceptedAnswers: ['ToolMessage', 'mensaje de herramienta', 'mensaje herramienta'],
      wordBank: ['ToolMessage', 'HumanMessage', 'SystemMessage', 'ChatPromptValue'],
      hint: 'Es el tercer mensaje en la traza ReAct estándar, justo entre los dos `AIMessage`.',
      explanation: 'Cuando el nodo de herramientas ejecuta una función, inserta su salida en el estado del agente como un **`ToolMessage`** (mensaje de herramienta) para que el LLM la lea en la siguiente iteración.',
      tags: ['teoria', 'toolmessage', 'react', 'examen', 'fill']
    },
    {
      id: 'l5-q74',
      sectionId: 'l5-s3',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'Indicar en el system_prompt del agente una instrucción como "Piensa detenidamente si necesitas recurrir a una herramienta o no" aplica la técnica de prompting llamada ________.',
      code: null,
      acceptedAnswers: ['zero-shot CoT', 'cadena de pensamiento', 'CoT', 'zero-shot chain-of-thought', 'chain-of-thought', 'zero shot cot'],
      wordBank: ['zero-shot CoT', 'few-shot prompting', 'tool_choice', 'fine-tuning'],
      hint: 'Solicita al modelo reflexionar paso a paso sin proporcionarle ejemplos previos.',
      explanation: 'Pedirle al modelo que piense cuidadosamente sin darle ejemplos explícitos corresponde a **zero-shot CoT** (*Chain-of-Thought* o cadena de pensamiento), mejorando su criterio al decidir si invocar una herramienta.',
      tags: ['teoria', 'cot', 'system_prompt', 'examen', 'fill']
    },
    {
      id: 'l5-q75',
      sectionId: 'l5-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'hard',
      prompt: 'En el agente de calidad del aire del Laboratorio 5, los datos obtenidos de Open-Meteo y CAMS son ________ de modelo atmosférico y no mediciones directas de sensores locales.',
      code: null,
      acceptedAnswers: ['estimaciones', 'predicciones', 'modelos', 'estimación', 'estimacion'],
      wordBank: ['estimaciones', 'mediciones físicas', 'encuestas', 'constantes fijas'],
      hint: 'Provienen de modelos numéricos atmosféricos, por lo que no equivalen a una lectura física tomada en sitio.',
      explanation: 'El notebook aclara explícitamente que Open-Meteo y CAMS entregan **estimaciones** (o predicciones) basadas en modelos atmosféricos con marca horaria UTC, y no lecturas directas de un sensor local.',
      tags: ['teoria', 'open-meteo', 'cams', 'examen', 'fill']
    },
    {
      id: 'l5-q76',
      sectionId: 'l5-s4',
      type: 'fill',
      subtype: 'theory',
      difficulty: 'medium',
      prompt: 'Para no depender de que el LLM adivine o alucine las coordenadas geográficas de una ciudad en producción, el laboratorio recomienda incorporar un servicio externo de ________.',
      code: null,
      acceptedAnswers: ['geocodificación', 'geocodificacion', 'geocoding', 'geolocalización', 'geolocalizacion'],
      wordBank: ['geocodificación', 'traducción automática', 'resumen de texto', 'compresión de datos'],
      hint: 'Es el proceso o servicio que convierte el nombre de una ubicación en latitud y longitud precisas.',
      explanation: 'Dado que un LLM puede equivocarse al estimar latitud y longitud de memoria, en aplicaciones reales se recomienda usar un servicio externo de **geocodificación** (*geocoding*) confiable.',
      tags: ['teoria', 'geocodificacion', 'produccion', 'examen', 'fill']
    }
  ],
  flashcards: [
    {
      id: 'l5-f01',
      sectionId: 'l5-s1',
      tag: 'Concepto',
      front: '¿En qué se diferencia `RunnableLambda` de *Tool Calling*?',
      back: '`RunnableLambda` se ejecuta siempre en un punto fijo de la cadena. En *Tool Calling*, el LLM analiza la consulta y decide dinámicamente si necesita una herramienta y con qué argumentos llamarla.',
      code: null
    },
    {
      id: 'l5-f02',
      sectionId: 'l5-s1',
      tag: 'Trampa',
      front: '¿Por qué falla `add(3, 4)` en una función decorada con `@tool` y cómo debe invocarse?',
      back: 'Porque `@tool` transforma la función en un objeto Tool (Runnable), no en una función Python callable; llamarla con `()` lanza `TypeError`/`AttributeError`. Debe ejecutarse con `.invoke(dict)`.',
      code: `add.invoke({'a': 3, 'b': 5})`
    },
    {
      id: 'l5-f03',
      sectionId: 'l5-s1',
      tag: 'Pydantic',
      front: '¿Qué significa `...` en `a: int = Field(..., description="Primer número")` y cómo se asocia al decorador `@tool`?',
      back: 'Elipsis `...` indica que el campo es obligatorio (requerido). La clase Pydantic se vincula pasando `@tool(args_schema=Add)` y su docstring sustituye al docstring de la función.',
      code: `class Add(BaseModel):
    """Utilízalo si necesitas sumar dos números."""
    a: int = Field(..., description="Primer número")
    b: int = Field(..., description="Segundo número")

@tool(args_schema=Add)
def add(a: int, b: int) -> int:
    return a + b`
    },
    {
      id: 'l5-f04',
      sectionId: 'l5-s2',
      tag: 'Regla de Oro',
      front: '¿Por qué se afirma que "los LLM NO ejecutan herramientas"?',
      back: 'Porque el modelo únicamente genera un JSON/dict estructurado en `response.tool_calls` con `name` y `args` recomendando qué ejecutar. Es tu código (o un agente) quien invoca la herramienta real.',
      code: null
    },
    {
      id: 'l5-f05',
      sectionId: 'l5-s2',
      tag: 'Código',
      front: '¿Cómo se vinculan herramientas a un modelo y cómo se fuerza una herramienta específica?',
      back: 'Con `llm.bind_tools(tools)`. Para forzar una herramienta concreta durante pruebas se añade `tool_choice="multiply"`.',
      code: `llm.bind_tools(tools, tool_choice="multiply").invoke("1234 por 5678")`
    },
    {
      id: 'l5-f06',
      sectionId: 'l5-s2',
      tag: 'Seguridad',
      front: '¿Por qué `call_tools` usa `tool_map` y cuál es la limitación de `llm_with_tools | RunnableLambda(call_tools)`?',
      back: '`tool_map` traduce el string `tool_call["name"]` al objeto Tool real actuando como lista blanca segura. Su limitación es que NO reenvía el resultado al LLM para redactar una respuesta final.',
      code: null
    },
    {
      id: 'l5-f07',
      sectionId: 'l5-s2',
      tag: 'Limitación',
      front: '¿Qué demostró el prompt `"nueve millones doce más trece mil trescientos sesenta y tres"`?',
      back: 'Que aunque la herramienta suma sin errores, el sistema puede fallar si el LLM extrae mal los números escritos en lenguaje natural al construir `tool_calls`. Siempre verifica los argumentos.',
      code: null
    },
    {
      id: 'l5-f08',
      sectionId: 'l5-s3',
      tag: 'Arquitectura',
      front: '¿Qué construye `create_agent(llm, tools=tools).with_config(agent_config)`?',
      back: 'Construye un agente con patrón ReAct sobre **LangGraph** que alterna llamadas al modelo y ejecución de herramientas, protegido por `recursion_limit` en `agent_config` para evitar ciclos infinitos.',
      code: `agent_config = {"recursion_limit": 20, "max_concurrency": 2}
agent = create_agent(llm, tools=tools).with_config(agent_config)`
    },
    {
      id: 'l5-f09',
      sectionId: 'l5-s3',
      tag: 'Traza ReAct',
      front: '¿Cuál es la secuencia exacta de los 4 mensajes en `agent_state["messages"]` tras usar una herramienta?',
      back: '1) `HumanMessage` (pregunta), 2) `AIMessage` (con `tool_calls`), 3) `ToolMessage` (resultado de la herramienta), 4) `AIMessage` (respuesta final redactada para el usuario).',
      code: null
    },
    {
      id: 'l5-f10',
      sectionId: 'l5-s3',
      tag: 'Prompting',
      front: '¿Cómo se inyecta un mensaje de sistema con zero-shot CoT en `create_agent`?',
      back: 'Usando el parámetro `system_prompt=system_message` con instrucciones como *"Piensa detenidamente si necesitas recurrir a una herramienta o no..."* y *"NUNCA comentar tu proceso de reflexión"*.',
      code: null
    },
    {
      id: 'l5-f11',
      sectionId: 'l5-s4',
      tag: 'LCEL',
      front: '¿Cómo se adapta un agente de LangGraph para que funcione como cadena LCEL `str -> str`?',
      back: 'Encadenando `convert_to_agent_state | agent | agent_state_parser`, donde el primero crea `{"messages": [prompt]}` y el segundo extrae `final_agent_state["messages"][-1].content`.',
      code: `convert_to_agent_state = RunnableLambda(lambda p: {'messages': [p]})
agent_state_parser = RunnableLambda(lambda s: s['messages'][-1].content)
chain = convert_to_agent_state | agent | agent_state_parser`
    },
    {
      id: 'l5-f12',
      sectionId: 'l5-s4',
      tag: 'Trampa Python',
      front: '¿Por qué `get_air_quality_category_for_location` comprueba `isinstance(euro_aqi, bool)`?',
      back: 'Porque en Python `bool` hereda de `int` (`isinstance(True, int)` es `True`). Sin descartar `bool` explícitamente, un booleano pasaría `isinstance(x, (int, float))` como número válido.',
      code: null
    }
  ],
  cheatsheet: [
    {
      id: 'l5-c01',
      title: 'Herramientas con @tool y Pydantic args_schema',
      category: 'Herramientas',
      summary: 'Convierte funciones Python en herramientas autodescriptivas (`.name`, `.description`, `.args`) usando docstrings y clases Pydantic con `Field(..., description=...)`.',
      code: 'from pydantic import BaseModel, Field\nfrom langchain_core.tools import tool\n\nclass Multiply(BaseModel):\n    """Usar para multiplicar dos números enteros."""\n    a: int = Field(..., description="Primer número")\n    b: int = Field(..., description="Segundo número")\n\n@tool(args_schema=Multiply)\ndef multiply(a: int, b: int) -> int:\n    return a * b',
      pitfall: 'Llamar `add(3, 4)` directamente sobre una función decorada con `@tool` lanza `TypeError`/`AttributeError`; invócala siempre con `add.invoke({"a": 3, "b": 4})`.'
    },
    {
      id: 'l5-c02',
      title: 'bind_tools, tool_calls y tool_map',
      category: 'Tool Calling',
      summary: 'Vincula herramientas al modelo con `llm.bind_tools(tools)` (o fuerza una con `tool_choice="multiply"`) y ejecuta propuestas validando contra una lista blanca `tool_map`.',
      code: 'tools = [add, multiply]\nres = llm.bind_tools(tools, tool_choice="multiply").invoke("1234 por 5678")\ntc = res.tool_calls[0]\ntool_map = {"add": add, "multiply": multiply}\ntool_map[tc["name"]].invoke(tc["args"])',
      pitfall: 'Creer que el LLM ejecuta la herramienta: el LLM solo propone `name` y `args` en `response.tool_calls`, y la cadena manual `call_tools` NO devuelve el resultado al modelo.'
    },
    {
      id: 'l5-c03',
      title: 'Herramienta Wikipedia y Límites de Extracción',
      category: 'APIs Externas',
      summary: 'Consulta fuentes externas verificando `page.exists()`, extrayendo el primer párrafo con `page.summary.split("\\n")[0]` y capturando `WikipediaException`.',
      code: 'wiki = wikipediaapi.Wikipedia(\n    user_agent="LaboratorioLLM/1.0", language="es", timeout=15, max_retries=1\n)\npage = wiki.page(topic)\nif not page.exists():\n    return f"No se encontró una página de Wikipedia para \'{topic}\'."\nreturn page.summary.split("\\n")[0]',
      pitfall: 'Asumir que Tool Calling es infalible: con números escritos en lenguaje natural ("nueve millones doce"), el LLM puede extraer mal los argumentos hacia `tool_calls`.'
    },
    {
      id: 'l5-c04',
      title: 'Agentes ReAct con create_agent (LangGraph)',
      category: 'Agentes',
      summary: 'Orquesta el ciclo modelo <-> herramienta sobre LangGraph con `create_agent`, `system_prompt` (zero-shot CoT), `agent_config` y visualización local con `draw_mermaid()`.',
      code: 'from langchain.agents import create_agent\n\nagent_config = {"recursion_limit": 20, "max_concurrency": 2}\nagent = create_agent(llm, tools=tools, system_prompt=system_message).with_config(agent_config)\nstate = agent.invoke({"messages": ["Cuánto es 19944 por 2342?"]})\nfor m in state["messages"]:\n    m.pretty_print()',
      pitfall: 'Omitir `recursion_limit` en `agent_config` deja expuesto un grafo cíclico a iteraciones excesivas, o confundir los 4 mensajes del ciclo (`Human -> AI(tool_calls) -> ToolMessage -> AI`).'
    },
    {
      id: 'l5-c05',
      title: 'Integración de Agentes en Cadenas LCEL',
      category: 'LCEL',
      summary: 'Envuelve el agente con dos `RunnableLambda` (`convert_to_agent_state` y `agent_state_parser`) para ofrecer una interfaz limpia `str -> str` compatible con `.batch()`.',
      code: 'convert_to_agent_state = RunnableLambda(lambda prompt: {"messages": [prompt]})\nagent_state_parser = RunnableLambda(lambda s: s["messages"][-1].content)\nchain = convert_to_agent_state | agent | agent_state_parser\nchain.invoke("En qué año fue fundada NVIDIA?")',
      pitfall: 'Acceder a `messages[1]` en vez de `messages[-1]` falla cuando el agente usa herramientas porque la respuesta final queda en la posición 3 o posterior.'
    },
    {
      id: 'l5-c06',
      title: 'Agente de Calidad del Aire (Open-Meteo / CAMS)',
      category: 'Producción',
      summary: 'Consulta estimaciones `current=european_aqi` en UTC con validación de coordenadas, chequeo de `bool`, umbrales AQI (`<=20 Buena`..`>100 Extremadamente mala`) y consulta de control.',
      code: 'if (isinstance(euro_aqi, bool) or not isinstance(euro_aqi, (int, float))\n        or not math.isfinite(euro_aqi) or euro_aqi < 0):\n    return "No se encontraron datos actuales de calidad del aire."\n# Categorías: <=20 Buena, <=40 Aceptable, <=60 Moderada, <=80 Mala, <=100 Muy mala, >100 Extremadamente mala',
      pitfall: 'En Python `bool` hereda de `int` (`isinstance(True, int)` es `True`), y un LLM puede alucinar coordenadas geográficas si no se usa un servicio de geocodificación en producción.'
    }
  ]
};

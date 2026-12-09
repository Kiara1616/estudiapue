/**
 * EstudiaPue — Zero-dependency Python / LCEL Syntax Highlighter & Prompt Formatter
 * XSS-safe: all raw text is HTML-escaped before any span/tag wrapping.
 */

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Safely escapes HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
export function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

const PY_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await',
  'break', 'case', 'class', 'continue', 'def', 'del', 'elif', 'else',
  'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in',
  'is', 'lambda', 'match', 'nonlocal', 'not', 'or', 'pass', 'raise',
  'return', 'try', 'while', 'with', 'yield',
]);

const LANGCHAIN_CLASSES = new Set([
  'ChatOpenAI',
  'ChatGroq',
  'OpenAI',
  'ChatPromptTemplate',
  'PromptTemplate',
  'FewShotChatMessagePromptTemplate',
  'FewShotPromptTemplate',
  'StrOutputParser',
  'JsonOutputParser',
  'PydanticOutputParser',
  'RunnableLambda',
  'RunnableParallel',
  'RunnablePassthrough',
  'RunnableSequence',
  'RunnableWithMessageHistory',
  'HumanMessage',
  'AIMessage',
  'SystemMessage',
  'ToolMessage',
  'BaseMessage',
  'MessagesPlaceholder',
  'InMemoryChatMessageHistory',
  'ChatMessageHistory',
  'BaseModel',
  'Field',
  'create_agent',
  'create_tool_calling_agent',
  'AgentExecutor',
  'StateGraph',
  'MemorySaver',
  'InMemorySaver',
  'TypedDict',
  'Literal',
  'Optional',
  'Annotated',
  'List',
  'Dict',
]);

const PY_BUILTINS = new Set([
  'print', 'len', 'str', 'int', 'float', 'bool', 'list', 'dict', 'set',
  'tuple', 'range', 'enumerate', 'zip', 'isinstance', 'type', 'super',
  'open', 'sum', 'min', 'max', 'sorted', 'round', 'abs', 'any', 'all',
  'load_dotenv', 'getenv',
]);

/**
 * Highlights blank markers (e.g. ________) inside an already-escaped string token.
 * @param {string} escapedStr
 * @returns {string}
 */
function highlightBlanksInsideEscaped(escapedStr) {
  return escapedStr.replace(/_{4,}/g, (m) => `<span class="tok-blank">${m}</span>`);
}

// Single-pass tokenizer regex for Python + LangChain LCEL
const PYTHON_TOKEN_REGEX = new RegExp(
  [
    '(?<comment>#[^\\n]*)',
    '(?<string>[fFrRbBuU]{0,2}(?:"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'))',
    '(?<blank>_{4,})',
    '(?<decorator>@[A-Za-z_]\\w*(?:\\.[A-Za-z_]\\w*)*)',
    '(?<number>\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b)',
    '(?<ident>\\b[A-Za-z_]\\w*\\b)',
    '(?<pipe>\\|)',
  ].join('|'),
  'g'
);

/**
 * Highlights Python & LangChain LCEL snippets safely.
 * Escapes all HTML characters so untrusted or code angle brackets cannot inject HTML.
 * @param {string} code
 * @returns {string}
 */
export function highlightPython(code) {
  if (code === null || code === undefined) return '';
  const raw = String(code);
  let output = '';
  let lastIndex = 0;

  PYTHON_TOKEN_REGEX.lastIndex = 0;
  let match;

  while ((match = PYTHON_TOKEN_REGEX.exec(raw)) !== null) {
    const start = match.index;
    if (start > lastIndex) {
      output += escapeHtml(raw.slice(lastIndex, start));
    }

    const token = match[0];
    const groups = match.groups || {};

    if (groups.comment !== undefined) {
      output += `<span class="tok-comment">${escapeHtml(token)}</span>`;
    } else if (groups.string !== undefined) {
      const escaped = escapeHtml(token);
      output += `<span class="tok-string">${highlightBlanksInsideEscaped(escaped)}</span>`;
    } else if (groups.blank !== undefined) {
      output += `<span class="tok-blank">${escapeHtml(token)}</span>`;
    } else if (groups.decorator !== undefined) {
      output += `<span class="tok-decorator">${escapeHtml(token)}</span>`;
    } else if (groups.number !== undefined) {
      output += `<span class="tok-number">${escapeHtml(token)}</span>`;
    } else if (groups.pipe !== undefined) {
      output += `<span class="tok-op">${escapeHtml(token)}</span>`;
    } else if (groups.ident !== undefined) {
      const escaped = escapeHtml(token);
      if (PY_KEYWORDS.has(token)) {
        output += `<span class="tok-keyword">${escaped}</span>`;
      } else if (LANGCHAIN_CLASSES.has(token)) {
        output += `<span class="tok-class">${escaped}</span>`;
      } else if (PY_BUILTINS.has(token)) {
        output += `<span class="tok-builtin">${escaped}</span>`;
      } else {
        // Check if identifier is immediately followed by '(' for function/method call highlight
        const afterToken = raw.slice(PYTHON_TOKEN_REGEX.lastIndex);
        if (/^\s*\(/.test(afterToken)) {
          output += `<span class="tok-func">${escaped}</span>`;
        } else {
          output += escaped;
        }
      }
    } else {
      output += escapeHtml(token);
    }

    lastIndex = PYTHON_TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < raw.length) {
    output += escapeHtml(raw.slice(lastIndex));
  }

  return output;
}

/**
 * Escapes HTML and converts `inline code` to <code class="inline-code">...</code>
 * and **bold** to <strong>...</strong>.
 * @param {string} text
 * @returns {string}
 */
export function formatPromptText(text) {
  if (text === null || text === undefined) return '';
  const escaped = escapeHtml(text);

  return escaped.replace(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/g, (token) => {
    if (token.startsWith('`') && token.endsWith('`')) {
      const inner = token.slice(1, -1);
      return `<code class="inline-code">${inner}</code>`;
    }
    if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      return `<strong>${inner}</strong>`;
    }
    return token;
  });
}

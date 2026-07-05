/**
 * Utility functions
 */

export function $(sel, ctx = document) {
  return ctx.querySelector(sel);
}

export function $$(sel, ctx = document) {
  return [...ctx.querySelectorAll(sel)];
}

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'className') node.className = v;
    else if (k === 'dataset') Object.assign(node.dataset, v);
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') node.innerHTML = v;
    else node.setAttribute(k, v);
  }
  for (const child of children) {
    if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  }
  return node;
}

export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

export function showToast(msg, duration = 2500) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

export function formatMinutes(mins) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function debounce(fn, ms = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/**
 * Simple Java syntax highlighting
 */
export function highlightJava(code) {
  return escapeHtml(code)
    // Keywords
    .replace(/\b(public|private|protected|static|final|abstract|class|interface|extends|implements|new|return|if|else|while|for|do|switch|case|break|continue|try|catch|finally|throw|throws|import|package|void|int|long|double|float|boolean|char|byte|short|null|true|false|this|super|enum|default|synchronized|volatile|transient|instanceof|var)\b/g, '<span class="kw">$1</span>')
    // Types
    .replace(/\b(String|Integer|Long|Double|Float|Boolean|Character|Object|List|Map|Set|Queue|Deque|ArrayList|HashMap|HashSet|LinkedList|PriorityQueue|Arrays|Collections|Stream|Optional|CompletableFuture|Future|ExecutorService|Thread|Runnable|Callable|TreeNode|ListNode|Node)\b/g, '<span class="type">$1</span>')
    // Annotations
    .replace(/@(\w+)/g, '<span class="ann">@$1</span>')
    // Strings
    .replace(/(&quot;[^&]*?&quot;|"[^"]*?")/g, '<span class="str">$1</span>')
    // Numbers
    .replace(/\b(\d+)\b/g, '<span class="num">$1</span>')
    // Single-line comments
    .replace(/(\/\/.*?)(\n|$)/g, '<span class="cmt">$1</span>$2')
    // Multi-line comments
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="cmt">$1</span>');
}

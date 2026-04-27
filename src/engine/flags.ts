export function evalExpr(expr: string, flags: Record<string, any>): boolean {
  const s = expr.trim();

  if (s.includes('||')) {
    return s.split('||').some(part => evalExpr(part, flags));
  }
  if (s.includes('&&')) {
    return s.split('&&').every(part => evalExpr(part, flags));
  }

  const cmpMatch = s.match(/^(.+?)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
  if (cmpMatch) {
    const [, leftRaw, op, rightRaw] = cmpMatch;
    const left = resolve(leftRaw.trim(), flags);
    const right = resolve(rightRaw.trim(), flags);
    switch (op) {
      case '==': return left === right;
      case '!=': return left !== right;
      case '>=': return Number(left) >= Number(right);
      case '<=': return Number(left) <= Number(right);
      case '>': return Number(left) > Number(right);
      case '<': return Number(left) < Number(right);
    }
  }

  const val = resolve(s, flags);
  return !!val;
}

function resolve(token: string, flags: Record<string, any>): any {
  if (token === 'true') return true;
  if (token === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(token)) return parseFloat(token);
  if (/^".*"$|^'.*'$/.test(token)) return token.slice(1, -1);
  return flags[token];
}

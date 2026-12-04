__d(
  "WAWebHatchJsonText",
  ["WAWebHatchVmDebugRedact"],
  function (t, n, r, o, a, i, l) {
    var e = "  ",
      s = 32,
      u = new Set(["{", "}", "[", "]", ":", ","]),
      c = new Set([" ", "	", "\n", "\r"]);
    function d(e) {
      var t = e.endsWith(
        o("WAWebHatchVmDebugRedact").VM_DEBUG_TRUNCATION_MARKER,
      )
        ? e.slice(
            0,
            -o("WAWebHatchVmDebugRedact").VM_DEBUG_TRUNCATION_MARKER.length,
          )
        : e;
      return (
        m(t) + "\n" + o("WAWebHatchVmDebugRedact").VM_DEBUG_TRUNCATION_MARKER
      );
    }
    function m(e) {
      for (
        var t = {
            afterOpen: !1,
            depth: 0,
            escaped: !1,
            inString: !1,
            out: "",
            pendingBreak: !1,
            pendingSpace: !1,
            wordEnd: !1,
          },
          n = 0;
        n < e.length;
        n++
      )
        t.inString ? p(t, e[n]) : _(t, e[n]);
      return t.out;
    }
    function p(e, t) {
      ((e.out += t),
        e.escaped
          ? (e.escaped = !1)
          : t === "\\"
            ? (e.escaped = !0)
            : t === '"' && (e.inString = !1));
    }
    function _(e, t) {
      c.has(t)
        ? (e.pendingSpace = !0)
        : t === "}" || t === "]"
          ? f(e, t)
          : (g(e, t), h(e, t));
    }
    function f(e, t) {
      ((e.depth = Math.max(e.depth - 1, 0)),
        !e.afterOpen && e.out.length > 0 && (e.out += C(e.depth)),
        (e.out += t),
        (e.afterOpen = !1),
        (e.pendingBreak = !1),
        (e.pendingSpace = !1),
        (e.wordEnd = !1));
    }
    function g(e, t) {
      (e.pendingBreak
        ? ((e.out += C(e.depth)), (e.pendingBreak = !1))
        : e.pendingSpace && e.wordEnd && y(t) && (e.out += " "),
        (e.pendingSpace = !1));
    }
    function h(e, t) {
      ((e.afterOpen = !1), (e.wordEnd = !1));
      e: {
        if (t === "{" || t === "[") {
          ((e.out += t),
            (e.depth += 1),
            (e.afterOpen = !0),
            (e.pendingBreak = !0));
          break e;
        }
        if (t === ",") {
          ((e.out += t), (e.pendingBreak = !0));
          break e;
        }
        if (t === ":") {
          e.out += ": ";
          break e;
        }
        if (t === '"') {
          ((e.out += t), (e.inString = !0));
          break e;
        }
        {
          ((e.out += t), (e.wordEnd = !0));
          break e;
        }
      }
    }
    function y(e) {
      return !u.has(e) && e !== '"';
    }
    function C(t) {
      return "\n" + e.repeat(Math.min(t, s));
    }
    ((l.formatTruncatedJsonText = d), (l.formatJsonText = m));
  },
  98,
);

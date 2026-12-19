__d(
  "WAWebUnifiedResponseLatexDelimiters",
  [],
  function (t, n, r, o, a, i) {
    var e = [
      ["$$", "$$"],
      ["\\[", "\\]"],
      ["\\(", "\\)"],
      ["$", "$"],
    ];
    function l(e) {
      var t = e.footer_sections,
        n = e.sections,
        r = y(n, u),
        o = t && y(t, u);
      return r === n && o === t
        ? e
        : babelHelpers.extends({}, e, { footer_sections: o, sections: r });
    }
    function s(t) {
      var n = t.trim();
      for (var r of e) {
        var o = r[0],
          a = r[1];
        if (n.length > o.length + a.length && n.startsWith(o) && n.endsWith(a))
          return n.slice(o.length, n.length - a.length);
      }
      return t;
    }
    function u(e) {
      var t = c(e.view_model);
      return t === e.view_model
        ? e
        : babelHelpers.extends({}, e, { view_model: t });
    }
    function c(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "primitive" in t
        ) {
          var n = t.primitive,
            r = t;
          if (n != null) {
            var o = d(n);
            return o === n ? r : babelHelpers.extends({}, r, { primitive: o });
          }
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "primitives" in t
        ) {
          var a = t.primitives,
            i = t;
          if (Array.isArray(a)) {
            var l = y(a, d);
            return l === a ? i : babelHelpers.extends({}, i, { primitives: l });
          }
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          "text_content" in t
        ) {
          var s = t.text_content,
            u = t;
          if (s != null) {
            var c = p(s);
            return c === s
              ? u
              : babelHelpers.extends({}, u, { text_content: c });
          }
        }
        return e;
      }
    }
    function d(e) {
      e: {
        var t = e;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "GenAIMarkdownTextUXPrimitive"
        ) {
          var n = t;
          return p(n);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "GenATableUXPrimitive"
        ) {
          var r = t;
          if (Array.isArray(r.rows)) {
            var o = y(r.rows, m);
            return o === r.rows ? r : babelHelpers.extends({}, r, { rows: o });
          }
        }
        return e;
      }
    }
    function m(e) {
      if (e == null || !Array.isArray(e.markdown_cells)) return e;
      var t = y(e.markdown_cells, _);
      return t === e.markdown_cells
        ? e
        : babelHelpers.extends({}, e, { markdown_cells: t });
    }
    function p(e) {
      var t = f(e.inline_entities);
      return t === e.inline_entities
        ? e
        : babelHelpers.extends({}, e, { inline_entities: t });
    }
    function _(e) {
      if (e == null) return e;
      var t = f(e.inline_entities);
      return t === e.inline_entities
        ? e
        : babelHelpers.extends({}, e, { inline_entities: t });
    }
    function f(e) {
      return Array.isArray(e) ? y(e, g) : e;
    }
    function g(e) {
      e: {
        var t = e == null ? void 0 : e.metadata;
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.__typename === "GenAILatexItem"
        ) {
          var n = t;
          if (typeof n.latex_expression == "string") {
            var r = s(n.latex_expression);
            return r === n.latex_expression
              ? e
              : babelHelpers.extends({}, e, { metadata: h(n, r) });
          }
        }
        return e;
      }
    }
    function h(e, t) {
      return babelHelpers.extends({}, e, { latex_expression: t });
    }
    function y(e, t) {
      var n = e.map(t);
      return n.every(function (t, n) {
        return t === e[n];
      })
        ? e
        : n;
    }
    ((i.withBareLatexExpressions = l), (i.stripLatexDelimiters = s));
  },
  66,
);

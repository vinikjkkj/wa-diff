__d(
  "WAWebContactImportCSVValidation",
  [
    "WALogger",
    "WAWebContactImportCSVParsingUtils",
    "WAWebContactImportTypedError",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (e) {
        function t(t) {
          var n;
          return (
            (n =
              e.call(
                this,
                o("WAWebContactImportTypedError").FileError.FORMAT,
              ) || this),
            (n.issue = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebContactImportTypedError").WAWebContactImportTypedError);
    async function u(e, t, n, r) {
      if ((r === void 0 && (r = {}), !b(t)))
        return { result: t, separator: null };
      var a = r.fullFileProbe === !0,
        i = a ? e : e.slice(0, g),
        l = a ? void 0 : h,
        s = await Promise.all(
          C.map(function (e) {
            return c(i, e, l, n);
          }),
        ),
        u = [],
        m = [];
      for (var p of s)
        p.status === "failed"
          ? m.push(p.error)
          : p.candidate != null &&
            u.push({ candidate: p.candidate, result: p.result });
      if (m.length === s.length) throw m[0];
      d(m, s.length);
      var _ = u.length === 1 ? u[0] : null;
      return _ == null
        ? { result: t, separator: null }
        : {
            result: a
              ? _.result
              : await o("WAWebContactImportCSVParsingUtils").loadPapaParse(
                  e,
                  _.candidate.delimiter,
                ),
            separator: _.candidate.separator,
          };
    }
    async function c(e, t, n, r) {
      try {
        var a = await o("WAWebContactImportCSVParsingUtils").loadPapaParse(
            e,
            t.delimiter,
            n,
          ),
          i = r(a.data, t.delimiter, a.errors.some(f));
        return {
          candidate: i != null && i.data.length >= y ? t : null,
          result: a,
          status: "completed",
        };
      } catch (e) {
        return { error: e, status: "failed" };
      }
    }
    function d(t, n) {
      if (t.length !== 0) {
        var a = t
          .map(function (e) {
            return r("getErrorSafe")(e).name;
          })
          .join(",");
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[contact-import] delimiter probe failed for ",
              " of ",
              " delimiters: ",
              "",
            ])),
          t.length,
          n,
          a,
        );
      }
    }
    function m(e, t) {
      var n,
        r = I(e),
        o = v(r, t.meta.delimiter);
      if (o != null) throw new s(o);
      var a = t.errors.find(f);
      if (a != null) {
        var i = k(r, t.meta.delimiter),
          l = a.index != null ? T(r.slice(0, a.index)) + 1 : 1,
          u = a.row,
          c = a.index == null && u != null && (n = i[u]) != null ? n : l;
        throw new s(_(a, c));
      }
    }
    function p(e, t, n, r) {
      r === void 0 && (r = null);
      var o = t.data,
        a = o[n];
      if (a != null)
        for (
          var i = I(e), l = k(i, t.meta.delimiter), u = n + 1;
          u < o.length;
          u++
        ) {
          var c,
            d = o[u];
          if (!(D(d) || d.length === a.length)) {
            var m = (c = l[u]) != null ? c : u + 1;
            throw r != null
              ? new s({
                  actualColumnCount: d.length,
                  expectedColumnCount: a.length,
                  physicalRow: m,
                  reason: "separator_column_count",
                  separator: r,
                })
              : new s({
                  actualColumnCount: d.length,
                  expectedColumnCount: a.length,
                  physicalRow: m,
                  reason: "column_count",
                });
          }
        }
    }
    function _(e, t) {
      return e.code === "InvalidQuotes"
        ? { physicalRow: t, reason: "invalid_quotes" }
        : e.code === "MissingQuotes"
          ? { physicalRow: t, reason: "missing_quotes" }
          : { physicalRow: t, reason: "parse_error" };
    }
    function f(e) {
      return e.type !== "FieldMismatch" && e.code !== "UndetectableDelimiter";
    }
    var g = 64 * 1024,
      h = 100,
      y = 2,
      C = [
        { delimiter: "	", separator: "tab" },
        { delimiter: ";", separator: "semicolon" },
      ];
    function b(e) {
      return e.errors.some(function (e) {
        return e.code === "UndetectableDelimiter";
      });
    }
    function v(e, t) {
      for (var n = !0, r = null, o = 1, a = 0; a < e.length; a++) {
        var i = e[a];
        if (i === '"') {
          if (!n) return { physicalRow: o, reason: "invalid_quotes" };
          var l = S(e, a + 1, o, t);
          if (l.issue != null) return l.issue;
          ((a = l.endIndex), (o = l.physicalRow), (n = !1));
        } else if (
          i === "\r" ||
          i ===
            `
`
        ) {
          var s = E(e, a);
          if (s.endIndex < e.length - 1) {
            if (r == null) r = s.lineEnding;
            else if (s.lineEnding !== r)
              return {
                actualLineEnding: s.lineEnding,
                expectedLineEnding: r,
                physicalRow: o,
                reason: "mixed_line_endings",
              };
          }
          ((a = s.endIndex), o++, (n = !0));
        } else L(e, a, t) ? ((a += t.length - 1), (n = !0)) : (n = !1);
      }
      return null;
    }
    function S(e, t, n, r) {
      for (var o = n, a = t; a < e.length; a++) {
        var i = e[a];
        if (
          i === "\r" ||
          i ===
            `
`
        )
          ((a = E(e, a).endIndex), o++);
        else if (i === '"') {
          if (e[a + 1] === '"') {
            a++;
            continue;
          }
          var l = R(e, a + 1, r),
            s = e[l];
          return s != null &&
            !L(e, l, r) &&
            s !== "\r" &&
            s !==
              `
`
            ? {
                endIndex: a,
                issue: { physicalRow: o, reason: "invalid_quotes" },
                physicalRow: o,
              }
            : { endIndex: a, issue: null, physicalRow: o };
        }
      }
      return {
        endIndex: e.length,
        issue: { physicalRow: n, reason: "missing_quotes" },
        physicalRow: o,
      };
    }
    function R(e, t, n) {
      for (var r = t; !L(e, r, n) && (e[r] === " " || e[r] === "	"); ) r++;
      return r;
    }
    function L(e, t, n) {
      return n !== "" && e.startsWith(n, t);
    }
    function E(e, t) {
      return e[t] === "\r"
        ? e[t + 1] ===
          `
`
          ? { endIndex: t + 1, lineEnding: "CRLF" }
          : { endIndex: t, lineEnding: "CR" }
        : { endIndex: t, lineEnding: "LF" };
    }
    function k(e, t) {
      for (var n = [1], r = !0, o = !1, a = 1, i = 0; i < e.length; i++) {
        var l = e[i];
        o
          ? l === '"'
            ? e[i + 1] === '"'
              ? i++
              : (o = !1)
            : (l === "\r" ||
                l ===
                  `
`) &&
              ((i = E(e, i).endIndex), a++)
          : l === "\r" ||
              l ===
                `
`
            ? ((i = E(e, i).endIndex), a++, n.push(a), (r = !0))
            : l === t
              ? (r = !0)
              : (l === '"' && r && (o = !0), (r = !1));
      }
      return n;
    }
    function I(e) {
      return e.charCodeAt(0) === 65279 ? e.slice(1) : e;
    }
    function T(e) {
      var t = e.match(/\r\n|\r|\n/g);
      return t == null ? 0 : t.length;
    }
    function D(e) {
      return e.every(function (e) {
        return e.trim() === "";
      });
    }
    ((l.WAWebContactImportCSVFormatError = s),
      (l.recoverUndetectableCSVDelimiter = u),
      (l.validateCSVParseResult = m),
      (l.validateCSVColumnCounts = p));
  },
  98,
);

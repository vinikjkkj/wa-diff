__d(
  "FileValidationUtils",
  ["isStringNullOrEmpty"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        ".csv",
        "text/csv",
        "text/plain",
        "text/x-csv",
        "application/csv",
        "application/x-csv",
        "text/x-comma-separated-values",
        "text/comma-separated-values",
        "application/vnd.ms-excel",
      ],
      s = { ".csv": e, "text/csv": e };
    function u(e) {
      var t = new Set();
      return (
        e.forEach(function (e) {
          (t.add(e),
            s[e] != null &&
              s[e].forEach(function (e) {
                t.add(e);
              }));
        }),
        Array.from(t)
      );
    }
    function c(e, t) {
      var n = [],
        r = [];
      for (var o of e) {
        var a = void 0;
        for (var i of t)
          if (i(o, e) != null) {
            a = i(o, e);
            break;
          }
        a != null ? n.push(a) : r.push(o);
      }
      return { validFiles: r, errors: n };
    }
    function d(e, t) {
      return function (n) {
        return e.some(function (e) {
          return h(e, n);
        })
          ? null
          : t(n.name);
      };
    }
    function m(e, t) {
      return function (n) {
        var r = n.name,
          o = n.size;
        return e != null && o / 1024 > e ? t(r) : null;
      };
    }
    function p(e, t) {
      return e.filter(function (e) {
        return !t.some(function (t) {
          return y(t, e);
        });
      });
    }
    function _(e, t) {
      return t.filter(function (t) {
        return !y(t, e);
      });
    }
    function f(e, t, n) {
      var r = n.allowMultiple ? e : e.slice(0, 1);
      return p(r, t);
    }
    function g(e, t, n) {
      return f(t, e, n);
    }
    function h(e, t) {
      var n = t.name,
        o = t.type;
      return e === "*"
        ? !0
        : new RegExp(e.replace("+", "\\+").replace("*", "\\w+")).test(
            r("isStringNullOrEmpty")(o) ? n : o,
          );
    }
    function y(e, t) {
      return (
        e.name === t.name &&
        e.type === t.type &&
        e.size === t.size &&
        e.lastModified === t.lastModified
      );
    }
    ((l.ALL_CSV_TYPES = e),
      (l.addCrossBrowserFileTypes = u),
      (l.validateFiles = c),
      (l.createFileTypeValidator = d),
      (l.createFileSizeValidator = m),
      (l.dedupeNewFiles = p),
      (l.removeFile = _),
      (l.getUniqueNewFiles = f),
      (l.getUniqueDeletedFiles = g),
      (l.areFilesEqual = y));
  },
  98,
);

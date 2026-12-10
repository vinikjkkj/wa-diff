__d(
  "WAWebEmployeePendingGroupNotAdded",
  ["fbt", "WAWebFbtIntlList", "WDSToastImperativeHost"],
  function (t, n, r, o, a, i, l, s) {
    var e = 3,
      u = 64,
      c = 128,
      d = 4,
      m = "\u2026",
      p = new RegExp(
        "(\\uD83C\\uDFF4[\\uDB40\\uDC20-\\uDB40\\uDC7E]{3,6}\\uDB40\\uDC7F)|(?![\\t\\n\\v\\f\\r\\u0085\\u200C\\u200D])[\\p{Cc}\\p{Cf}\\p{Cs}\\u034F\\u115F\\u1160\\u17B4\\u17B5\\u2065\\u2800\\u3164\\uFFA0\\uFFF0-\\uFFF8\\uFFFC\\uDB40\\uDC00-\\uDB40\\uDCFF\\uDB40\\uDDF0-\\uDB43\\uDFFF]",
        "gu",
      ),
      _ = new RegExp("[\\t\\n\\v\\f\\r\\u0085\\u2028\\u2029\\p{Zs}]+", "gu"),
      f = new RegExp("\\p{L}", "u"),
      g = new RegExp("\\p{N}", "gu"),
      h = /[@\uFE6B\uFF20]/,
      y = T();
    function C(e, t) {
      var n = e.missing,
        r = e.names,
        o = e.participants;
      if (r == null && n == null) return null;
      var a = S(o, r != null ? r : []),
        i = [].concat(
          t.map(function (e) {
            return a.get(e);
          }),
          (n != null ? n : []).map(R),
        ),
        l = i.filter(Boolean);
      return { names: l, unnamed: i.length - l.length };
    }
    function b(e) {
      D(e) > 0 &&
        o("WDSToastImperativeHost").showWDSToast({
          message: x(e),
          testid: "employee-meeting-group-not-found-toast",
        });
    }
    function v(e) {
      return D(e) === 0 ? null : $(e);
    }
    function S(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e, r) {
          var o = R(t[r]);
          o != null && !n.has(e) && n.set(e, o);
        }),
        n
      );
    }
    function R(e) {
      if (e == null) return null;
      var t = e
        .replace(p, function (e, t) {
          return t != null ? t : "";
        })
        .replace(_, " ")
        .trim();
      return L(t) ? E(t) : null;
    }
    function L(e) {
      var t, n;
      return (
        f.test(e) &&
        ((t = (n = e.match(g)) == null ? void 0 : n.length) != null ? t : 0) <=
          d &&
        !h.test(e)
      );
    }
    function E(e) {
      var t = I(e),
        n = k(t);
      if (n === t.length) return e;
      var r =
        n > 0 ? t.slice(0, n).join("") : Array.from(t[0]).slice(0, c).join("");
      return "" + r.trimEnd() + m;
    }
    function k(e) {
      for (var t = 0, n = 0; n < e.length; n++)
        if (((t += Array.from(e[n]).length), n === u || t > c)) return n;
      return e.length;
    }
    function I(e) {
      return y == null
        ? Array.from(e)
        : Array.from(y.segment(e), function (e) {
            var t = e.segment;
            return t;
          });
    }
    function T() {
      var e,
        t =
          (e = Object.getOwnPropertyDescriptor(Intl, "Segmenter")) == null
            ? void 0
            : e.value;
      return typeof t == "function"
        ? new t(void 0, { granularity: "grapheme" })
        : null;
    }
    function D(e) {
      var t = e.names,
        n = e.unnamed;
      return t.length + n;
    }
    function x(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "one" &&
          "name" in e
        ) {
          var t = e.name;
          return s._(/*BTDS*/ "", [s._param("name", t)]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "listed" &&
          "names" in e &&
          "last" in e
        ) {
          var n = e.names,
            o = e.last;
          return s._(/*BTDS*/ "", [
            s._param("names", r("WAWebFbtIntlList")(n, "NONE", "COMMA")),
            s._param("last_name", o),
          ]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "some" &&
          "names" in e &&
          "others" in e
        ) {
          var a = e.names,
            i = e.others;
          return s._(/*BTDS*/ "", [
            s._plural(i, "number"),
            s._param("names", r("WAWebFbtIntlList")(a, "NONE", "COMMA")),
          ]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "count" &&
          "count" in e
        ) {
          var l = e.count;
          return s._(/*BTDS*/ "", [s._plural(l, "number")]);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(P(e));
    }
    function $(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "one" &&
          "name" in e
        ) {
          var t = e.name;
          return s._(/*BTDS*/ "", [s._param("name", t)]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "listed" &&
          "names" in e &&
          "last" in e
        ) {
          var n = e.names,
            o = e.last;
          return s._(/*BTDS*/ "", [
            s._param("names", r("WAWebFbtIntlList")(n, "NONE", "COMMA")),
            s._param("last_name", o),
          ]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "some" &&
          "names" in e &&
          "others" in e
        ) {
          var a = e.names,
            i = e.others;
          return s._(/*BTDS*/ "", [
            s._plural(i, "number"),
            s._param("names", r("WAWebFbtIntlList")(a, "NONE", "COMMA")),
          ]);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "count" &&
          "count" in e
        ) {
          var l = e.count;
          return s._(/*BTDS*/ "", [s._plural(l, "number")]);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(P(e));
    }
    function P(t) {
      var n = t.names,
        r = t.unnamed,
        o = r === 0 && n.length <= e ? n : n.slice(0, e - 1),
        a = n.length + r - o.length,
        i = o.at(-1);
      return i == null
        ? { kind: "count", count: a }
        : a > 0
          ? { kind: "some", names: o, others: a }
          : o.length === 1
            ? { kind: "one", name: i }
            : { kind: "listed", names: o.slice(0, -1), last: i };
    }
    ((l.getNotAddedPeople = C),
      (l.showNotAddedBeforeCreate = b),
      (l.getNotAddedAfterCreateText = v));
  },
  226,
);

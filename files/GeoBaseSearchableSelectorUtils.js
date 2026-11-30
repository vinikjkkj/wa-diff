__d(
  "GeoBaseSearchableSelectorUtils",
  [
    "fbt",
    "SearchableEntry",
    "emptyFunction",
    "groupArray",
    "isStringNullOrEmpty",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (e || (e = o("react"))).useMemo;
    function c(e, t) {
      return u(
        function () {
          return e == null || e.length === 0
            ? null
            : t != null
              ? t([].concat(e))
              : e.length === 1
                ? e[0].getTitle()
                : s._(/*BTDS*/ "", [s._plural(e.length, "number")]);
        },
        [t, e],
      );
    }
    function d(e) {
      return u(
        function () {
          if (Array.isArray(e)) {
            var t = new Map(
              e.map(function (e) {
                var t = e.disabledMessage,
                  n = e.id;
                return [n, t];
              }),
            );
            return {
              getDisabled: function (n) {
                return t.has(n.getUniqueID());
              },
              getDisabledMessage: function (n) {
                return t.get(n.getUniqueID());
              },
            };
          }
          return typeof e == "function"
            ? {
                getDisabled: function (n) {
                  return e(n) !== !1;
                },
                getDisabledMessage: function (n) {
                  var t = e(n);
                  return typeof t == "boolean" ? null : t;
                },
              }
            : {
                getDisabled: r("emptyFunction").thatReturnsFalse,
                getDisabledMessage: r("emptyFunction").thatReturnsNull,
              };
        },
        [e],
      );
    }
    var m = { matches: !1, message: null };
    function p(e, t) {
      if (e != null) {
        var n = new Map(e);
        return function (e) {
          var t = e.getUniqueID();
          return n.has(t) ? { matches: !0, message: n.get(t) } : m;
        };
      }
      return t != null
        ? function (e) {
            var n = t(e);
            return n === !1 || n == null
              ? m
              : { matches: !0, message: typeof n == "boolean" ? null : n };
          }
        : function () {
            return m;
          };
    }
    function _(e, t) {
      return u(
        function () {
          var n = p(
              Array.isArray(e)
                ? e.map(function (e) {
                    var t = e.errorMessage,
                      n = e.id;
                    return [n, t];
                  })
                : null,
              typeof e == "function" ? e : null,
            ),
            r = p(
              Array.isArray(t)
                ? t.map(function (e) {
                    var t = e.id,
                      n = e.warningMessage;
                    return [t, n];
                  })
                : null,
              typeof t == "function" ? t : null,
            );
          return {
            getSeverityState: function (t) {
              var e = n(t);
              if (e.matches)
                return { severity: "error", severityLabel: e.message };
              var o = r(t);
              return o.matches
                ? { severity: "warning", severityLabel: o.message }
                : { severity: null, severityLabel: null };
            },
          };
        },
        [e, t],
      );
    }
    function f(e, t) {
      return u(
        function () {
          if (!t) return e;
          var n = r("groupArray")(e, function (e) {
              var t = e.getType();
              return r("isStringNullOrEmpty")(t) ? "" : t;
            }),
            o = [];
          for (var a in n) {
            var i = n[a];
            (a != null && o.push(a), o.push.apply(o, i));
          }
          return o;
        },
        [e, t],
      );
    }
    function g(e, t) {
      return u(
        function () {
          var n = [];
          for (var o of e)
            o instanceof r("SearchableEntry") && !t(o) && n.push(o);
          return n;
        },
        [e, t],
      );
    }
    function h(e) {
      return u(
        function () {
          if (Array.isArray(e)) {
            var t = new Set(
              e.map(function (e) {
                var t = e.id;
                return t;
              }),
            );
            return {
              getVerified: function (n) {
                return t.has(n.getUniqueID());
              },
            };
          }
          return typeof e == "function"
            ? {
                getVerified: function (n) {
                  return e(n) !== !1;
                },
              }
            : { getVerified: r("emptyFunction").thatReturnsFalse };
        },
        [e],
      );
    }
    ((l.useButtonLabel = c),
      (l.useDisabledEntries = d),
      (l.useEntrySeverities = _),
      (l.useCategories = f),
      (l.useEnabledEntries = g),
      (l.useVerifiedEntries = h));
  },
  226,
);

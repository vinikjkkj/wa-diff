__d(
  "QPLSapienzPlugin",
  ["QPLEvent", "QuickLogActionType", "QuickLogEvents"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      return (e || (e = o("QPLEvent"))).getMarkerId(t) + "/" + n;
    }
    function u(t) {
      var n = (e || (e = o("QPLEvent"))).getMarkerId(t),
        a = r("QuickLogEvents")[n];
      return a == null ? n.toString() : a.moduleName + "/" + a.name;
    }
    function c(e) {
      var t = Object.keys(r("QuickLogActionType")).find(function (t) {
        return r("QuickLogActionType")[t] === e;
      });
      return t != null ? t : e.toString();
    }
    function d(e) {
      return e != null ? e : {};
    }
    function m(e) {
      var t = e
        ? babelHelpers.extends(
            {},
            d(e.annotations),
            d(e.annotations_int),
            d(e.annotations_double),
            d(e.annotations_bool),
            d(e.annotations_string_array),
            d(e.annotations_int_array),
            d(e.annotations_double_array),
            d(e.annotations_bool_array),
          )
        : {};
      return t;
    }
    function p(e) {
      return e ? babelHelpers.extends({}, e.metadata) : {};
    }
    function _(e, t, n, r) {
      var o = window.__sapienzPublishQplCallback__;
      o != null &&
        o({
          id: s(t, n),
          name: u(t),
          action: c(e),
          annotations: m(r.logData),
          metadata: p(r.logData),
          duration: r.durationMs,
        });
    }
    function f() {
      return {
        onMarkerEnd: function (t, n, r, o, a) {
          _(t, n, r, a);
        },
      };
    }
    var g = { getQplSapienzListener: f };
    l.default = g;
  },
  98,
);

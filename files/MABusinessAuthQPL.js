__d(
  "MABusinessAuthQPL",
  ["QPLUserFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        FB_WEB_FLOW: (e = r("qpl"))._(936380272, "2813"),
        IG_OAUTH_TO_OIDC_MIGRATION: e._(936392064, "2847"),
        IG_WEB_FLOW: e._(936387740, "2833"),
        WABA_WEB_FLOW: e._(936391180, "3183"),
      };
    function u(e, t, n, o) {
      r("QPLUserFlow").start(e, {
        annotations: { string: { buenopath: o, product_flow: n } },
        joinOptions: { joinId: t },
      });
    }
    function c(e, t) {
      r("QPLUserFlow").addPoint(e, t);
    }
    function d(e) {
      r("QPLUserFlow").endSuccess(e, { partialCompleteForFurtherJoin: !0 });
    }
    function m(e) {
      r("QPLUserFlow").endSuccess(e);
    }
    function p(e) {
      r("QPLUserFlow").endCancel(e);
    }
    function _(e, t) {
      r("QPLUserFlow").endFailure(e, t);
    }
    function f(e, t) {
      r("QPLUserFlow").addAnnotations(e, t);
    }
    ((l.QPLEvents = s),
      (l.start = u),
      (l.addPoint = c),
      (l.endDummy = d),
      (l.endSuccess = m),
      (l.endCancel = p),
      (l.endFailure = _),
      (l.addAnnotations = f));
  },
  98,
);

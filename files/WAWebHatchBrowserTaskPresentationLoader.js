__d(
  "WAWebHatchBrowserTaskPresentationLoader",
  [
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebLazyLoadedRetriable",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = _(),
      c = null,
      d = (s || (s = n("Promise"))).resolve();
    function m(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch());
      var n = p();
      d = d
        .then(function () {
          return n;
        })
        .then(function (n) {
          if (
            o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch() === t
          )
            try {
              n.applyHatchBrowserTaskPresentationPayload(e);
            } catch (e) {
              f("apply", r("getErrorSafe")(e));
            }
        }, r("WAWebNoop"));
    }
    function p() {
      if (c != null) return c;
      var e = u();
      return (
        (c = e),
        e.then(r("WAWebNoop"), function () {
          ((c = null), (u = _()));
        }),
        e
      );
    }
    function _() {
      return r("WAWebLazyLoadedRetriable")(
        function () {
          return r("JSResourceForInteraction")(
            "WAWebHatchBrowserTaskPresentationStore",
          )
            .__setRef("WAWebHatchBrowserTaskPresentationLoader")
            .load();
        },
        "HatchBrowserTaskPresentationStore",
        {
          onFinalFailure: function (t) {
            return f("store-load", t);
          },
        },
      );
    }
    function f(t, n) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-bt/",
              "-failed",
            ])),
          t,
        )
        .catching(n)
        .sendLogs("hatch-bt-" + t + "-failed");
    }
    l.applyHatchBrowserTaskPresentationPayloadLater = m;
  },
  98,
);

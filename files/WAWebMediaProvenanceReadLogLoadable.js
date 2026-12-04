__d(
  "WAWebMediaProvenanceReadLogLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebMediaProvenanceGates",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("WAWebLazyLoadedRetriable")(function () {
      return r("JSResourceForInteraction")("WAWebMediaProvenanceReadLog")
        .__setRef("WAWebMediaProvenanceReadLogLoadable")
        .load();
    }, "WAWebMediaProvenanceReadLog");
    function s(t) {
      try {
        if (
          !o("WAWebMediaProvenanceGates").isMediaProvenanceLoggingEnabled() ||
          (t.isEligible == null ? void 0 : t.isEligible()) === !1
        )
          return;
        e()
          .then(function (e) {
            var n = e.logRead;
            return n(t);
          })
          .catch(r("WAWebNoop"));
      } catch (t) {
        try {
          e()
            .then(function (e) {
              var t = e.logFailed;
              return t();
            })
            .catch(r("WAWebNoop"));
        } catch (e) {}
      }
    }
    l.logMediaProvenanceRead = s;
  },
  98,
);

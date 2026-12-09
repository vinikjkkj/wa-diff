__d(
  "WAWebMediaProvenanceOperationLogger",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebLazyLoadedRetriable",
    "WAWebMediaProvenanceGates",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebMediaProvenanceOperationRow")
          .__setRef("WAWebMediaProvenanceOperationLogger")
          .load();
      }, "WAWebMediaProvenanceOperationRow"),
      u = { result: "success" },
      c = { result: "skipped" },
      d = { begin: r("WAWebNoop"), end: r("WAWebNoop") };
    function m(e) {
      return { result: "failure", failureReason: e };
    }
    function p(e) {
      return { result: "engine_error", engineErrorCode: e };
    }
    function _(e) {
      return { result: "exception", error: e };
    }
    async function f(e, t, n) {
      var r;
      try {
        r = await t(e.begin);
      } catch (t) {
        throw (C(e, _(t)), t);
      }
      return (
        C(e, function () {
          return b(n, r);
        }),
        r
      );
    }
    function g(e) {
      var t = e.isEligible,
        n = e.mediaFormat,
        r = e.mediaType,
        a = e.operation,
        i = e.sizeBucket,
        l = e.startedAt;
      try {
        if (
          !o("WAWebMediaProvenanceGates").isMediaProvenanceLoggingEnabled() ||
          (t == null ? void 0 : t()) === !1
        )
          return d;
        var u = h(),
          c = l != null ? l : self.performance.now(),
          m = !1;
        return {
          begin: function () {
            try {
              c = self.performance.now();
            } catch (e) {
              v();
            }
          },
          end: function (t, o) {
            if (!m) {
              m = !0;
              try {
                var e = {
                  configProps: u,
                  durationMs: Math.round(
                    (o != null ? o : self.performance.now()) - c,
                  ),
                  mediaFormat: n,
                  mediaType: r,
                  operation: a,
                  outcome: y(t),
                  sizeBucket: i,
                };
                s()
                  .then(function (t) {
                    var n = t.logMediaProvenanceOperationRow;
                    return n(e);
                  })
                  .catch(function () {
                    return v();
                  });
              } catch (e) {
                v();
              }
            }
          },
        };
      } catch (e) {
        return (v(), d);
      }
    }
    function h() {
      return {
        allowedFields: o("WAWebABProps").getABPropConfigValue(
          "system_provenance_allowed_fields",
        ),
        allowedValues: o("WAWebABProps").getABPropConfigValue(
          "system_provenance_allowed_values",
        ),
        config: o("WAWebABProps").getABPropConfigValue(
          "media_provenance_config",
        ),
      };
    }
    function y(e) {
      return typeof e == "function" ? e() : e;
    }
    function C(e, t) {
      try {
        e.end(t);
      } catch (e) {
        v();
      }
    }
    function b(e, t) {
      try {
        return e(t);
      } catch (e) {
        return _(e);
      }
    }
    function v() {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[media-sgi] provenance operation logging failed",
            ])),
        )
        .sendLogs("media-sgi-provenance-operation-logging-failed");
    }
    ((l.SUCCESS = u),
      (l.SKIPPED = c),
      (l.failure = m),
      (l.engineReadEnd = p),
      (l.exceptionEnd = _),
      (l.withMediaProvenanceOperationLog = f),
      (l.startMediaProvenanceOperation = g));
  },
  98,
);

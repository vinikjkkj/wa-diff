__d(
  "WAWebHatchSignupLoggingLazy",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, a) {
      r("JSResourceForInteraction")("WAWebHatchSignupLogging")
        .__setRef("WAWebHatchSignupLoggingLazy")
        .load()
        .then(function (e) {
          return e.logHatchSignupStarted(t, n, a);
        })
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[Hatch] signup_started logging failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-signup-started-logging-failed");
        });
    }
    l.logHatchSignupStarted = s;
  },
  98,
);

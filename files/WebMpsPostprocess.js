__d(
  "WebMpsPostprocess",
  ["MpsErrors", "WmiErrorReport", "getSafeQplErrorMessage"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t, n) {
      var r = function (t, n, r) {
        o("WmiErrorReport").reportWmiError(
          o("MpsErrors").MpsErrors.classify(t, n, "write_failed"),
          { loggerSubject: r },
        );
      };
      await Promise.all(
        t.map(async function (t) {
          var a = t.process(e, n),
            i =
              a instanceof Promise
                ? await a.catch(function (e) {
                    return (
                      o("WmiErrorReport").reportWmiError(
                        o("MpsErrors").MpsErrors.classify(
                          e,
                          t.name,
                          "write_failed",
                        ),
                      ),
                      null
                    );
                  })
                : a;
          i != null &&
            i.size > 0 &&
            i.forEach(function (e, n) {
              r(e, t.name, String(n));
            });
        }),
      ).catch(function (e) {
        r(e, "non_critical_postprocessors");
      });
    }
    async function s(e, t, n) {
      var r = new Map(),
        a = async function () {
          n.messageToQpl
            .all(
              e.map(function (e) {
                return e.message.messageId;
              }),
            )
            .addPoint(i.name + "_start");
          var t;
          try {
            t = await i.process(e, n);
          } catch (n) {
            var a = o("MpsErrors").MpsErrors.classify(
              n,
              i.name,
              "write_failed",
            );
            t = new Map(
              e.map(function (e) {
                return [e.message.messageId, a];
              }),
            );
          }
          for (var l of t != null ? t : []) {
            var s = l[0],
              u = l[1];
            {
              var c = o("MpsErrors").MpsErrors.classify(
                u,
                i.name,
                "write_failed",
              );
              (r.set(s, c),
                n.messageToQpl.addAnnotations(s, {
                  string: { error_code: o("MpsErrors").MpsErrors.codeOf(c) },
                }),
                n.messageToQpl.endFail(
                  s,
                  i.name.toLowerCase() + "-error",
                  o("getSafeQplErrorMessage").getSafeQPLErrorMessage(c),
                ));
            }
          }
          n.messageToQpl
            .all(
              e.map(function (e) {
                return e.message.messageId;
              }),
            )
            .addPoint(i.name + "_end");
        };
      for (var i of t) await a();
      return r;
    }
    ((l.runNonCriticalPostprocessor = e), (l.runCriticalPostprocessor = s));
  },
  98,
);

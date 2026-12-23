__d(
  "WAWebHatchConnectionsHandOffQpl",
  ["WAWebMeEpdCountry", "WAWebQplFlow", "WAWebQplFlowWrapper", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("qpl")._(261885929, "655");
    function s() {
      var t = o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown()
          ? null
          : o("WAWebQplFlow").startQplFlow(e),
        n = t != null,
        r = function () {
          var e = n;
          return ((n = !1), e);
        };
      return {
        drop: function () {
          r() &&
            t != null &&
            o("WAWebQplFlowWrapper").QPL.markerDiscard(e, {
              instanceKey: t.getQPLAttrs().instanceKey,
            });
        },
        end: function (n) {
          r() && (n ? t == null || t.endCancel() : t == null || t.endSuccess());
        },
      };
    }
    l.startHatchConnectionsHandOffQpl = s;
  },
  98,
);

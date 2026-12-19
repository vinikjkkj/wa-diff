__d(
  "WAWebHatchConnectionsLoadQpl",
  ["WAWebMeEpdCountry", "WAWebQplFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s() {
      var t;
      (t = e) == null || t.cancel();
      var n = u();
      return ((e = n), n);
    }
    function u() {
      var e = !o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown(),
        t = e
          ? o("WAWebQplFlow").startQplFlow(r("qpl")._(261897364, "3380"), {
              annotations: { string: { feature_entry_point: "settings" } },
            })
          : null,
        n = e
          ? o("WAWebQplFlow").startQplFlow(r("qpl")._(261890288, "3816"))
          : null;
      return {
        cancel: function () {
          var e, r;
          ((e = t) == null || e.endCancel(),
            (r = n) == null || r.endCancel(),
            (t = null),
            (n = null));
        },
        endPageLoad: function () {
          var e;
          ((e = t) == null || e.endSuccess(), (t = null));
        },
        endRecommendationsLoad: function () {
          var e;
          ((e = n) == null || e.endSuccess(), (n = null));
        },
      };
    }
    l.startHatchConnectionsLoadQpl = s;
  },
  98,
);

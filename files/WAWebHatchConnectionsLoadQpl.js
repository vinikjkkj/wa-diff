__d(
  "WAWebHatchConnectionsLoadQpl",
  ["WAWebMeEpdCountry", "WAWebQplFlow", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s(t, n) {
      var r;
      (t === void 0 && (t = "settings"), (r = e) == null || r.cancel());
      var o = u(t, n !== "pending");
      return ((e = o), o);
    }
    function u(e, t) {
      var n = !o("WAWebMeEpdCountry").isMeInEpdCountryOrUnknown(),
        a = n
          ? o("WAWebQplFlow").startQplFlow(r("qpl")._(261897364, "3380"), {
              annotations: { string: { feature_entry_point: e } },
            })
          : null,
        i =
          n && t
            ? o("WAWebQplFlow").startQplFlow(r("qpl")._(261890288, "3816"))
            : null;
      return {
        cancel: function () {
          var e, t;
          ((e = a) == null || e.endCancel(),
            (t = i) == null || t.endCancel(),
            (a = null),
            (i = null));
        },
        endPageLoad: function () {
          var e;
          ((e = a) == null || e.endSuccess(), (a = null));
        },
        endRecommendationsLoad: function () {
          var e;
          ((e = i) == null || e.endSuccess(), (i = null));
        },
      };
    }
    l.startHatchConnectionsLoadQpl = s;
  },
  98,
);

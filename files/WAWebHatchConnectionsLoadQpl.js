__d(
  "WAWebHatchConnectionsLoadQpl",
  ["WAWebQplFlow", "qpl"],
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
      var e = o("WAWebQplFlow").startQplFlow(r("qpl")._(261897364, "3380"), {
          annotations: { string: { feature_entry_point: "settings" } },
        }),
        t = o("WAWebQplFlow").startQplFlow(r("qpl")._(261890288, "3816"));
      return {
        cancel: function () {
          var n, r;
          ((n = e) == null || n.endCancel(),
            (r = t) == null || r.endCancel(),
            (e = null),
            (t = null));
        },
        endPageLoad: function () {
          var t;
          ((t = e) == null || t.endSuccess(), (e = null));
        },
        endRecommendationsLoad: function () {
          var e;
          ((e = t) == null || e.endSuccess(), (t = null));
        },
      };
    }
    l.startHatchConnectionsLoadQpl = s;
  },
  98,
);

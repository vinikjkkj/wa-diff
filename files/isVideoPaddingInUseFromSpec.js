__d(
  "isVideoPaddingInUseFromSpec",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t,
        n,
        r,
        o,
        a,
        i,
        l = e.creative,
        s =
          l == null ||
          (t = l.degrees_of_freedom_spec) == null ||
          (t = t.creative_features_spec) == null
            ? void 0
            : t.pac_recomposition;
      if (
        (s == null ? void 0 : s.enroll_status) !== "OPT_IN" ||
        (s == null ||
        (n = s.customizations) == null ||
        (n = n.recomposition_type) == null
          ? void 0
          : n.vertical) !== "smart_padding"
      )
        return !1;
      var u = l == null ? void 0 : l.asset_feed_spec,
        c = (r = u == null ? void 0 : u.videos) != null ? r : [];
      if (
        c.length < 2 ||
        ((o = u == null ? void 0 : u.images) != null ? o : []).length > 0
      )
        return !1;
      var d =
          (a = u == null ? void 0 : u.asset_customization_rules) != null
            ? a
            : [],
        m = function (t) {
          var e;
          return (
            Object.keys((e = t.customization_spec) != null ? e : {}).length ===
            0
          );
        },
        p =
          (i = d.find(m)) == null || (i = i.video_label) == null
            ? void 0
            : i.name;
      return d.some(function (e) {
        var t;
        return (
          !m(e) &&
          ((t = e.video_label) == null ? void 0 : t.name) != null &&
          e.video_label.name !== p
        );
      });
    }
    i.default = e;
  },
  66,
);

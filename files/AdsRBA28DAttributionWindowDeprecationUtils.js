__d(
  "AdsRBA28DAttributionWindowDeprecationUtils",
  [
    "AdsRBA28DAttributionWindowDeprecationUtils_adAccount.graphql",
    "relay-runtime",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "AdsRBA28DAttributionWindowDeprecationUtils_adAccount.graphql",
            ));
    function u(e) {
      var t = e == null ? void 0 : e.attr_window_deprecation_group;
      return t === "c28_only_headsup"
        ? "c28_only_headsup"
        : t === "c28_only"
          ? "c28_only"
          : t === "c28_7d_default"
            ? "c28_7d_default"
            : t === "vt_only"
              ? "vt_only"
              : t === "c28_and_vt"
                ? "c28_and_vt"
                : t === "web_launch"
                  ? "web_launch"
                  : t === "app_launch"
                    ? "app_launch"
                    : "no_dep";
    }
    function c(e) {
      if (e == null) return u(null);
      var t = o("relay-runtime").readInlineData(s, e);
      return u({
        attr_window_deprecation_group: t.attr_window_deprecation_group,
      });
    }
    ((l.getExperimentGroup = u), (l.getExperimentGroupFromRelay = c));
  },
  98,
);

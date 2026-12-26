__d(
  "AdsBusinessConstraintsAccountControlInfoDataProviderPlugin",
  [
    "AdsBusinessConstraintsAccountControlInfoDataLoader",
    "loadObjectMapProvider",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        initialState: r(
          "loadObjectMapProvider",
        ).withSingleKeyLoader_USE_SPARINGLY(function (e) {
          return o("AdsBusinessConstraintsAccountControlInfoDataLoader")
            .loadAccountControlInfoForAccount(e)
            .then(function (e) {
              var t,
                n,
                r,
                o,
                a,
                i,
                l,
                s,
                u,
                c,
                d,
                m,
                p,
                _,
                f =
                  (t =
                    (n = e.data) == null || (n = n[0]) == null
                      ? void 0
                      : n.audience_controls) != null
                    ? t
                    : {},
                g =
                  (r =
                    (o = e.data) == null || (o = o[0]) == null
                      ? void 0
                      : o.placement_controls) != null
                    ? r
                    : {},
                h =
                  (a =
                    (i = e.data) == null || (i = i[0]) == null
                      ? void 0
                      : i.placement_controls_per_objective) != null
                    ? a
                    : {},
                y =
                  (l =
                    (s = e.data) == null || (s = s[0]) == null
                      ? void 0
                      : s.status) != null
                    ? l
                    : "",
                C =
                  (u =
                    (c = e.data) == null || (c = c[0]) == null
                      ? void 0
                      : c.campaigns_with_error) != null
                    ? u
                    : [],
                b =
                  (d =
                    (m = e.data) == null || (m = m[0]) == null
                      ? void 0
                      : m.is_age_restriction_enabled) != null
                    ? d
                    : !1,
                v =
                  (p =
                    (_ = e.data) == null || (_ = _[0]) == null
                      ? void 0
                      : _.is_gender_exclusion_enabled) != null
                    ? p
                    : !1;
              return {
                audience_controls: f,
                placement_controls: g,
                placement_controls_per_objective: h,
                status: y,
                campaigns_with_error: C,
                is_age_restriction_enabled: b,
                is_gender_exclusion_enabled: v,
              };
            });
        }),
      },
      s = e;
    l.default = s;
  },
  98,
);

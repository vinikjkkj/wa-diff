__d(
  "AdsReelsTrendingAdsUtils",
  [
    "AdsInterfacesLogger",
    "AdsReachFrequencyCreationConstants",
    "AdsReachFrequencyGKUtils",
    "AdsReelsTrendingAdsConstants",
    "AdsReelsTrendingAdsUtilsPublisherTopicsQuery.graphql",
    "AdsReelsTrendingAdsUtilsTentpoleTopicsQuery.graphql",
    "ReelsTrendingAdsTopicsMetadataInfo",
    "RelayHooks",
    "justknobx",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["age_range"],
      s,
      u,
      c;
    function d(e) {
      return (e == null ? void 0 : e.trending_topics_spec) != null;
    }
    function m(e) {
      return e.trending_topics_spec != null;
    }
    function p(e) {
      return (
        d(e) && (e == null ? void 0 : e.noTrendingTopicsSelectedError) === !0
      );
    }
    var _ = {
      TRENDING_HOUSE_HOME: (c = o("AdsReachFrequencyGKUtils"))
        .isAccountEligibleForRTAHomeParentingTopics,
      TRENDING_PARENTING_CHILDREN_FAMILY:
        c.isAccountEligibleForRTAHomeParentingTopics,
      TRENDING_SPANISH: c.isAccountEligibleForRTASpanishTopic,
      TRENDING_VIDEO_GAMING: c.isAccountEligibleForRTAVideoGamingTopic,
    };
    function f() {
      return Object.keys(o("ReelsTrendingAdsTopicsMetadataInfo").topics).filter(
        function (e) {
          var t, n;
          return (
            o("ReelsTrendingAdsTopicsMetadataInfo").topics[e].is_configurable &&
            ((t = (n = _[e]) == null ? void 0 : n.call(_)) != null ? t : !0)
          );
        },
      );
    }
    function g(e) {
      var t;
      return (t = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e]) == null
        ? void 0
        : t.fbt;
    }
    function h(e, t, a, l) {
      if (e == null) {
        (a([]), l == null || l([]));
        return;
      }
      var u = o("RelayHooks").fetchQuery(
        t,
        s !== void 0
          ? s
          : (s = n("AdsReelsTrendingAdsUtilsTentpoleTopicsQuery.graphql")),
        { ad_account_id: e },
      );
      r("promiseDone")(
        u.toPromise(),
        function (e) {
          var t,
            n,
            r =
              (t =
                e == null ||
                (n = e.value) == null ||
                (n = n.xfb_rta_program_membership) == null ||
                (n = n.tentpole_topics) == null
                  ? void 0
                  : n.topics) != null
                ? t
                : [];
          (a(
            r.map(function (e) {
              return e.topic_key;
            }),
          ),
            l == null ||
              l(
                r.map(function (e) {
                  return y(e);
                }),
              ));
        },
        function (t) {
          var n;
          (r("AdsInterfacesLogger").log({
            eventName:
              "brand_ads_reels_trending_ads_ppm_eligibility_fetch_failure",
            data: ((n = {}), (n.event_source = i.id), (n.ad_account_id = e), n),
          }),
            a([]),
            l == null || l([]));
        },
      );
    }
    function y(e) {
      var t = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e.topic_key],
        n = t == null ? void 0 : t.event_start_date_override;
      return n != null &&
        !v(e.topic_key) &&
        o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForExtendedTentpoleDates()
        ? {
            topic_key: e.topic_key,
            program_id: e.program_id,
            start_date: n,
            end_date: t == null ? void 0 : t.event_end_date_override,
            status: e.status,
          }
        : {
            topic_key: e.topic_key,
            program_id: e.program_id,
            start_date: e.start_date,
            end_date: e.end_date,
            status: e.status,
          };
    }
    function C(e, t, a) {
      if (e == null) {
        a([]);
        return;
      }
      var l = o("RelayHooks").fetchQuery(
        t,
        u !== void 0
          ? u
          : (u = n("AdsReelsTrendingAdsUtilsPublisherTopicsQuery.graphql")),
        { ad_account_id: e },
      );
      r("promiseDone")(
        l.toPromise(),
        function (e) {
          var t, n;
          a(
            ((t =
              e == null ||
              (n = e.value) == null ||
              (n = n.xfb_rta_program_membership) == null ||
              (n = n.publisher_topics) == null
                ? void 0
                : n.topics) != null
              ? t
              : []
            ).map(function (e) {
              return e.topic_key;
            }),
          );
        },
        function (t) {
          var n;
          (r("AdsInterfacesLogger").log({
            eventName:
              "brand_ads_reels_trending_ads_ppm_eligibility_fetch_failure",
            data: ((n = {}), (n.event_source = i.id), (n.ad_account_id = e), n),
          }),
            a([]));
        },
      );
    }
    function b(e) {
      var t = R(e == null ? void 0 : e.trending_topics_spec);
      return t
        ? o("AdsReelsTrendingAdsConstants")
            .DEFAULT_TENTPOLE_MIN_CAMPAIGN_DURATION
        : o("AdsReelsTrendingAdsConstants")
            .DEFAULT_REGULAR_MIN_CAMPAIGN_DURATION;
    }
    function v(e) {
      var t;
      return (
        r("justknobx")._("5880") &&
        ((t = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e]) == null
          ? void 0
          : t.is_always_on) === !0
      );
    }
    function S(e) {
      var t;
      return (
        ((t = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e]) == null
          ? void 0
          : t.is_tentpole) === !0 && !v(e)
      );
    }
    function R(e) {
      var t;
      return e == null
        ? !1
        : ((t = e == null ? void 0 : e.trending_topics) != null ? t : []).some(
            S,
          );
    }
    function L(e) {
      var t,
        n = o("ReelsTrendingAdsTopicsMetadataInfo").topics;
      return (
        (t = e == null ? void 0 : e.trending_topics) != null ? t : []
      ).some(function (e) {
        var t;
        return ((t = n[e]) == null ? void 0 : t.is_publisher) === !0;
      });
    }
    function E(e) {
      var t;
      if (e == null) return !1;
      var n = (t = e == null ? void 0 : e.trending_topics) != null ? t : [],
        r = o("ReelsTrendingAdsTopicsMetadataInfo").topics;
      return n.some(function (e) {
        var t;
        return ((t = r[e]) == null ? void 0 : t.is_international) === !0;
      });
    }
    var k = {
      canEditAgeGender: !0,
      canEditCountry: !0,
      canEditGeoMarkets: !0,
      canEditRegions: !0,
    };
    function I(e) {
      if (!R(e))
        return L(e)
          ? babelHelpers.extends({}, k, {
              canEditGeoMarkets: o(
                "AdsReachFrequencyGKUtils",
              ).isAccountEligibleForRTATentpoleDMATargeting(),
            })
          : k;
      var t = o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForRTATentpoleAgeGenderEditing(),
        n = o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForRTATentpoleLocationEditing(),
        r = o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForRTATentpoleDMATargeting(),
        a = o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForRTATentpoleRegionTargeting();
      return t || n
        ? {
            canEditAgeGender: t,
            canEditCountry: n,
            canEditGeoMarkets: r,
            canEditRegions: a,
          }
        : {
            canEditAgeGender: !1,
            canEditCountry: E(e),
            canEditGeoMarkets: r,
            canEditRegions: a,
          };
    }
    function T(e) {
      return Array.isArray(e) && e.length > 0;
    }
    function D(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function x(e) {
      return Array.isArray(e)
        ? e.filter(function (e) {
            return typeof e == "string";
          })
        : [];
    }
    function $(e) {
      return Array.isArray(e)
        ? e
            .map(function (e) {
              return D(e).country;
            })
            .filter(function (e) {
              return typeof e == "string";
            })
        : [];
    }
    function P(e, t) {
      return Object.fromEntries(
        Object.entries(e).map(function (e) {
          var n = e[0],
            r = e[1];
          return [n, t(n) && T(r) ? [] : r];
        }),
      );
    }
    function N(t, n) {
      var r = n.canEditAgeGender,
        a = n.canEditCountry,
        i = n.canEditGeoMarkets,
        l = n.canEditRegions,
        s = t;
      if (
        !r &&
        (s.age_min !==
          o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MIN ||
          s.age_max !==
            o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MAX ||
          s.age_range != null ||
          T(s.genders))
      ) {
        var u = s,
          c = u.age_range,
          d = babelHelpers.objectWithoutPropertiesLoose(u, e);
        s = babelHelpers.extends({}, d, {
          age_max: o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MAX,
          age_min: o("AdsReachFrequencyCreationConstants").DEFAULT_AGE_MIN,
          genders: [],
        });
      }
      !(r && a) &&
        T(s.excluded_custom_audiences) &&
        (s = babelHelpers.extends({}, s, { excluded_custom_audiences: [] }));
      var m = function (t) {
          return t === "regions" ? !l : !a || (t === "geo_markets" && !i);
        },
        p = function (t) {
          return t !== "countries" && t !== "location_types" && m(t);
        },
        _ = function (t) {
          return t !== "location_types" && m(t);
        },
        f = D(s.geo_locations);
      if (
        Object.keys(f).some(function (e) {
          return p(e) && T(f[e]);
        })
      ) {
        var g = Array.from(
            new Set(
              [].concat(x(f.countries), p("regions") ? $(f.regions) : []),
            ),
          ),
          h = P(f, p);
        (g.length === 0 &&
          p("geo_markets") &&
          T(f.geo_markets) &&
          !Object.entries(h).some(function (e) {
            var t = e[0],
              n = e[1];
            return t !== "countries" && t !== "location_types" && T(n);
          }) &&
          g.push("US"),
          (s = babelHelpers.extends({}, s, {
            geo_locations: babelHelpers.extends({}, h, { countries: g }),
          })));
      }
      var y = D(s.excluded_geo_locations);
      return (
        Object.keys(y).some(function (e) {
          return _(e) && T(y[e]);
        }) &&
          (s = babelHelpers.extends({}, s, {
            excluded_geo_locations: P(y, _),
          })),
        s
      );
    }
    function M(e) {
      var t;
      if (e == null) return !1;
      var n = (t = e == null ? void 0 : e.trending_topics) != null ? t : [],
        r = o("ReelsTrendingAdsTopicsMetadataInfo").topics,
        a = n.some(function (e) {
          var t;
          return (
            ((t = r[e]) == null ? void 0 : t.lock_schedule_to_event) === !0
          );
        });
      return (
        a &&
        !o(
          "AdsReachFrequencyGKUtils",
        ).isAccountEligibleForRTATentpoleScheduleChange()
      );
    }
    var w = {
      TRENDING_SPANISH: ["US"],
      TRENDING_HALLOWEEN: ["US"],
      TRENDING_DIA_DE_MUERTOS: ["MX"],
      TRENDING_GAMING_G_STAR: ["KR"],
      TRENDING_BEAUTY_MEGA_SALE_DAYS: ["KR"],
      TRENDING_INDIA_WINTER_FESTIVE_SEASON: ["IN"],
      TRENDING_NEW_YEAR_NEW_START: ["US"],
    };
    function A(e) {
      var t = e.find(function (e) {
        return w[e] != null;
      });
      return t != null ? w[t] : null;
    }
    function F(e) {
      var t;
      return A((t = e == null ? void 0 : e.trending_topics) != null ? t : []);
    }
    function O(e, t) {
      var n,
        r,
        a =
          (n =
            (r = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e]) == null
              ? void 0
              : r.countries) != null
            ? n
            : [];
      return a.length === 0 || (t != null && a.includes(t));
    }
    function B(e) {
      var t;
      if (e == null) return !1;
      var n = (t = e == null ? void 0 : e.trending_topics) != null ? t : [],
        r = o("ReelsTrendingAdsTopicsMetadataInfo").topics;
      return n.some(function (e) {
        var t;
        return (
          ((t = r[e]) == null ? void 0 : t.disable_age_gender_editing) === !0
        );
      });
    }
    function W(e, t) {
      var n,
        r =
          (n = o("ReelsTrendingAdsTopicsMetadataInfo").topics[e]) == null
            ? void 0
            : n.countries;
      return r == null || r.length === 0 ? !0 : r.includes(t);
    }
    ((l.getIsReelsTrendingAdsFromFlowState = d),
      (l.getIsReelsTrendingAdsFromPrediction = m),
      (l.getIsReelsTrendingAdsWithMissingTopicsError = p),
      (l.getConfigurableTopics = f),
      (l.getTopicLabel = g),
      (l.fetchTentpoleTopics = h),
      (l.fetchPublisherTopics = C),
      (l.getMinDurationForRTACampaign = b),
      (l.isAlwaysOnTopic = v),
      (l.isTentpoleTopicKey = S),
      (l.isTentpoleTopic = R),
      (l.isPublisherTopic = L),
      (l.isInternationalTentpoleTopic = E),
      (l.getRTAAudienceEditPermissions = I),
      (l.clearLockedRTAAudienceFields = N),
      (l.shouldDisableScheduleUpdate = M),
      (l.getForcedTargetingCountries = A),
      (l.getForcedTargetingCountriesForSpec = F),
      (l.isTopicVisibleForCountry = O),
      (l.isAgeAndGenderEditingDisabledForRTA = B),
      (l.isTopicAvailableInCountry = W));
  },
  98,
);

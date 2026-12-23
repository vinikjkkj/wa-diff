__d(
  "AdsPlacementAPISpecDefaultsUtils",
  [
    "AdsAPIAudienceNetworkPosition",
    "AdsAPIDevicePlatform",
    "AdsAPIFacebookPosition",
    "AdsAPIInstagramPosition",
    "AdsAPIMessengerPosition",
    "AdsAPIOculusPosition",
    "AdsAPIStreamingServicesPosition",
    "AdsAPITargetFields",
    "AdsAPIThreadsPosition",
    "AdsAPIWhatsAppPosition",
    "AdsAccountLevelPlacementExclusionsUtils",
    "AdsMobileDeviceTypes",
    "AdsPlacementPluginList",
    "AdsReduceImmutableCPUExperiment",
    "AdsUserDeviceTypes",
    "AdsWhatsAppPlacementUtils",
    "gkx",
    "immutable",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "facebook/feed",
      s = new Set([e, "instagram/stream"]);
    function u() {
      return r("gkx")("2554") && r("qex")._("832") === !0;
    }
    function c(e, t) {
      var n = [];
      for (var r of e)
        if (typeof r == "string") {
          for (var o of Object.values(t))
            if (r === o) {
              n.push(o);
              break;
            }
        }
      return n;
    }
    function d(e) {
      return c(I("facebook", e).toArray(), r("AdsAPIFacebookPosition"));
    }
    function m(e) {
      return c(I("instagram", e).toArray(), r("AdsAPIInstagramPosition"));
    }
    function p(e) {
      return c(
        I("audience_network", e).toArray(),
        r("AdsAPIAudienceNetworkPosition"),
      );
    }
    function _(e) {
      return c(I("messenger", e).toArray(), r("AdsAPIMessengerPosition"));
    }
    function f(e) {
      return c(I("oculus", e).toArray(), r("AdsAPIOculusPosition"));
    }
    function g(e) {
      return c(
        I("streaming_services", e).toArray(),
        r("AdsAPIStreamingServicesPosition"),
      );
    }
    function h(e) {
      return c(I("whatsapp", e).toArray(), r("AdsAPIWhatsAppPosition"));
    }
    function y(e) {
      return c(I("threads", e).toArray(), r("AdsAPIThreadsPosition"));
    }
    function C(e) {
      var t,
        n,
        o,
        a = v(e),
        i = babelHelpers.extends({}, e, {
          spec: babelHelpers.extends(
            {},
            e.spec,
            ((t = {}),
            (t[(o = r("AdsAPITargetFields")).DEVICE_PLATFORMS] = a),
            t),
          ),
        }),
        l = babelHelpers.extends(
          {},
          e.spec,
          ((n = {}),
          (n[o.PUBLISHER_PLATFORMS] = R(i).toArray()),
          (n[o.FACEBOOK_POSITIONS] = d(i)),
          (n[o.INSTAGRAM_POSITIONS] = m(i)),
          (n[o.AUDIENCE_NETWORK_POSITIONS] = p(i)),
          (n[o.MESSENGER_POSITIONS] = _(i)),
          (n[o.OCULUS_POSITIONS] = f(i)),
          (n[o.STREAMING_SERVICES_POSITIONS] = g(i)),
          (n[o.DEVICE_PLATFORMS] = a),
          n),
        ),
        s = h(i);
      if (
        (s.length > 0 && (l[r("AdsAPITargetFields").WHATSAPP_POSITIONS] = s),
        r("gkx")("5403"))
      ) {
        var u = y(i);
        u.length > 0 && (l[r("AdsAPITargetFields").THREADS_POSITIONS] = u);
      }
      return l;
    }
    function b(e) {
      return r("immutable").Set(v(e));
    }
    function v(e) {
      var t = o("AdsPlacementPluginList")
        .getPositions(e)
        .filter(function (t) {
          var n = t.isInactiveByDefault;
          return !n || !n(e);
        });
      return S(t, e);
    }
    function S(e, t) {
      var n = c(
          Object.values(r("AdsAPIDevicePlatform")),
          r("AdsAPIDevicePlatform"),
        ),
        o = function (n, r) {
          return !n.getIneligibilityReason(
            babelHelpers.extends({}, t, {
              spec: babelHelpers.extends({}, t.spec, { device_platforms: [r] }),
            }),
          );
        };
      return u()
        ? n.filter(function (t) {
            return e.some(function (e) {
              return o(e, t);
            });
          })
        : e
            .map(function (e) {
              return r("immutable").Set(
                n.filter(function (t) {
                  return o(e, t);
                }),
              );
            })
            .reduce(function (e, t) {
              return e.union(t);
            }, r("immutable").Set())
            .toArray();
    }
    function R(e) {
      return L(e).map(function (e) {
        var t = e.apiPublisherPlatform;
        return t;
      });
    }
    function L(e) {
      return o("AdsPlacementPluginList")
        .getAllPlatforms()
        .filter(function (t) {
          var n = t.isEnabled;
          return n(e.capabilities);
        })
        .filter(function (t) {
          return E(t, e);
        });
    }
    function E(e, t) {
      return e.key === "facebook" &&
        o("AdsWhatsAppPlacementUtils").isWhatsAppDestinationEnabledAndSelected(
          t,
        )
        ? I(e.key, t).some(function (e) {
            return e != null;
          })
        : e.positions.some(function (e) {
            return N(e, t);
          });
    }
    function k(e, t) {
      var n,
        r,
        a,
        i,
        l = o(
          "AdsAccountLevelPlacementExclusionsUtils",
        ).getAccountLevelPlacementExclusionsPerPlatform(e);
      return t === "facebook"
        ? new Set(
            (n =
              (r = l.get("facebook")) == null ? void 0 : r.excludedPositions) !=
              null
              ? n
              : [],
          )
        : t === "audience_network"
          ? new Set(
              (a =
                (i = l.get("audience_network")) == null
                  ? void 0
                  : i.excludedPositions) != null
                ? a
                : [],
            )
          : new Set();
    }
    function I(e, t) {
      var n = k(t.accountPlacementExclusions, e);
      if (o("AdsReduceImmutableCPUExperiment").isReduceImmutableCPUEnabled())
        return D(e, t, T(e, t, n))
          .map(function (e) {
            var t = e.apiPosition;
            return t;
          })
          .filter(Boolean);
      var r = o("AdsPlacementPluginList")
        .getAllPlatforms()
        .filter(function (n) {
          var r = n.isEnabled,
            o = n.key;
          return o === e && r(t.capabilities);
        })
        .flatMap(function (e) {
          var t = e.positions;
          return t;
        })
        .filter(function (e) {
          var n = e.isEnabled;
          return n(t.capabilities, t.account);
        })
        .filter(function (e) {
          return !n.has(e.apiPosition) && N(e, t);
        })
        .filter(function (e) {
          return (
            t.isReelsTrendingAds !== !0 || e.getIneligibilityReason(t) == null
          );
        });
      return D(e, t, r)
        .map(function (e) {
          var t = e.apiPosition;
          return t;
        })
        .filter(function (e) {
          return !!e;
        });
    }
    function T(e, t, n) {
      var a = o("AdsPlacementPluginList")
        .getAllPlatforms()
        .find(function (t) {
          var n = t.key;
          return n === e;
        });
      return a == null || !a.isEnabled(t.capabilities)
        ? r("immutable").OrderedSet()
        : a.positions.filter(function (e) {
            return (
              e.isEnabled(t.capabilities, t.account) &&
              !n.has(e.apiPosition) &&
              N(e, t) &&
              (t.isReelsTrendingAds !== !0 ||
                e.getIneligibilityReason(t) == null)
            );
          });
    }
    function D(e, t, n) {
      if (
        e !== "facebook" ||
        !o("AdsWhatsAppPlacementUtils").isWhatsAppDestinationEnabledAndSelected(
          t,
        )
      )
        return n;
      var r = n.some(function (e) {
        var t = e.apiPosition;
        return t === "feed";
      });
      return r
        ? n
        : n.filter(function (e) {
            var t = e.apiPosition;
            return !o(
              "AdsWhatsAppPlacementUtils",
            ).isCTWAFacebookPositionRequiringFeed(t);
          });
    }
    function x(e, t) {
      var n = k(t.accountPlacementExclusions, e),
        r = o("AdsPlacementPluginList")
          .getAllPlatforms()
          .filter(function (n) {
            var r = n.isEnabled,
              o = n.key;
            return o === e && r(t.capabilities);
          })
          .flatMap(function (e) {
            var t = e.positions;
            return t;
          })
          .filter(function (e) {
            var n = e.isEnabled;
            return n(t.capabilities, t.account);
          })
          .filter(function (e) {
            return !n.has(e.apiPosition) && N(e, t);
          });
      return D(e, t, r)
        .map(function (e) {
          var t = e.apiPosition;
          return t;
        })
        .filter(function (e) {
          return !!e;
        });
    }
    function $(e, t) {
      var n = o("AdsPlacementPluginList")
        .getAllPlatforms()
        .find(function (n) {
          var r = n.isEnabled,
            o = n.key;
          return o === e && r(t.capabilities);
        });
      return n == null
        ? r("immutable").Set()
        : n.positions.filter(function (e) {
            return (
              e.isEnabled(t.capabilities, t.account) &&
              M(e, t) &&
              e.apiPosition != null
            );
          });
    }
    function P(e) {
      return o("AdsPlacementPluginList")
        .getPositions(e)
        .filter(function (t) {
          return M(t, e);
        })
        .map(function (e) {
          var t = e.key;
          return t;
        })
        .toArray();
    }
    function N(t, n) {
      return n.isHp1 === !0
        ? t.key === e && M(t, n)
        : t.isEnabled(n.capabilities, n.account) &&
            !t.getIneligibilityReason(n) &&
            (!t.isInactiveByDefault || !t.isInactiveByDefault(n));
    }
    function M(e, t) {
      return (
        e.isEnabled(t.capabilities, t.account) && !e.getIneligibilityReason(t)
      );
    }
    function w(e) {
      switch (e) {
        case r("AdsUserDeviceTypes").ANDROID:
        case r("AdsUserDeviceTypes").IOS:
          return { userOS: [e], userDevices: [] };
        case r("AdsUserDeviceTypes").FEATURE_PHONE:
          return {
            userOS: [],
            userDevices: [r("AdsUserDeviceTypes").FEATURE_PHONE],
          };
        case r("AdsUserDeviceTypes").DIRECT_INSTALL:
          return {
            userOS: [r("AdsUserDeviceTypes").ANDROID],
            userDevices: [
              r("AdsMobileDeviceTypes").ANDROID_SMARTPHONE,
              r("AdsMobileDeviceTypes").ANDROID_TABLET,
            ],
          };
        default:
          return { userOS: [], userDevices: [] };
      }
    }
    ((l.HP1_SELECTABLE_POSITION_PLUGIN_KEYS = s),
      (l.getPlacementSpecWithDefaults = C),
      (l.getDevicePlatforms = b),
      (l.getPublisherPlatforms = R),
      (l.getPublisherPlatformPlugins = L),
      (l.getExcludedAPIPositionsForPlatform = k),
      (l.getPositionsForPlatform = I),
      (l.getPositionsForPlatformWithEligibility = x),
      (l.getEligiblePositionPluginsForPlatform = $),
      (l.getAllEligibleGroupsKeySet = P),
      (l.getUserDeviceAndOS = w));
  },
  98,
);

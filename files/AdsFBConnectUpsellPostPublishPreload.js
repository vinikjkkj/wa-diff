__d(
  "AdsFBConnectUpsellPostPublishPreload",
  [
    "AdsAccountStore",
    "AdsDataAtom",
    "AdsFBConnectUpsellPostPublishCandidate",
    "AdsFBConnectUpsellPostPublishDiagnostics",
    "AdsFBConnectUpsellPostPublishRootOpportunityQuery$Parameters",
    "AdsFBConnectUpsellPostPublishRootQuery$Parameters",
    "AdsInstagramAccountLinkedPageProvider",
    "AdsLoggedInInstagramAccountProvider",
    "AdsPostPublishGuidanceActivateActionFlux",
    "AdsPostPublishGuidanceCoordinatorDataProvider",
    "FBLogger",
    "JSResourceForInteraction",
    "Promise",
    "RelayHooks",
    "clearTimeout",
    "getErrorSafe",
    "gkx",
    "ifRequired",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 5e3;
    function c() {
      try {
        return r("gkx")("30604") === !0;
      } catch (e) {
        return !1;
      }
    }
    var d = {
        getPreloadProps: function (t) {
          var e = t.adAccountID,
            n = t.adgroupID,
            o = { input: { ad_account_id: e, adgroup_id: n } },
            a = { fetchPolicy: "network-only" };
          return c()
            ? {
                queries: {
                  opportunityRef: {
                    options: a,
                    parameters: r(
                      "AdsFBConnectUpsellPostPublishRootOpportunityQuery$Parameters",
                    ),
                    variables: o,
                  },
                },
              }
            : {
                queries: {
                  queryRef: {
                    options: a,
                    parameters: r(
                      "AdsFBConnectUpsellPostPublishRootQuery$Parameters",
                    ),
                    variables: o,
                  },
                },
              };
        },
        root: r("JSResourceForInteraction")(
          "AdsFBConnectUpsellPostPublishRoot.react",
        ).__setRef("AdsFBConnectUpsellPostPublishPreload"),
      },
      m = null,
      p = null,
      _ = null,
      f = new Set();
    function g() {
      return m;
    }
    function h(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function y() {
      for (var e of f) e();
    }
    function C() {
      return r("ifRequired")("AdsManagerRelayEnvironment", function (e) {
        return e;
      });
    }
    function b(e, t, n) {
      (o(
        "AdsFBConnectUpsellPostPublishDiagnostics",
      ).logFBConnectPostPublishDiagnostic(t, "error", { adAccountID: n }),
        r("FBLogger")("ads_fb_connect_upsell_post_publish")
          .catching(r("getErrorSafe")(e))
          .warn("Could not preload Facebook prompt eligibility."));
    }
    function v(e, t) {
      var n;
      return e.active !== !0
        ? "inactive"
        : e.hasFragments !== !0
          ? "no_fragments"
          : e.enabledCards.includes("FBConnectUpsell")
            ? t.active
              ? t.eligibility.FBConnectUpsell == null
                ? "eligibility_entry_missing"
                : t.fragmentSpec !== e.fragmentSpec
                  ? "fragment_spec_changed"
                  : ((n = m) == null ? void 0 : n.activationID) ===
                      t.activationID
                    ? "already_preloaded"
                    : null
              : "coordinator_inactive"
            : "card_not_enabled";
    }
    function S(e, t, n) {
      n === void 0 && (n = C);
      var a = function (n, r, a) {
        return o(
          "AdsFBConnectUpsellPostPublishDiagnostics",
        ).logFBConnectPostPublishDiagnostic(n, r, {
          adAccountID: e,
          details: a,
        });
      };
      if (_ != null) {
        a("arm", "already_armed");
        return;
      }
      var l = null,
        u = function () {
          (r("clearTimeout")(c),
            l != null &&
              ((s || (s = r("AdsDataAtom"))).unregister(l), (l = null)),
            _ === u && (_ = null));
        },
        c = r("setTimeout")(function () {
          (a("arm", "expired_without_activation"), u());
        }, 0);
      _ = u;
      try {
        l = (s || (s = r("AdsDataAtom"))).register(function (i) {
          var l = i.action;
          if (
            l.type === o("AdsPostPublishGuidanceActivateActionFlux").actionType
          ) {
            var c = l;
            (s || (s = r("AdsDataAtom"))).addPostDispatchCallback(function () {
              u();
              var i = "activation";
              try {
                var l = r("AdsPostPublishGuidanceCoordinatorDataProvider")(),
                  s = v(c, l);
                if (s != null) {
                  a("activation", s);
                  return;
                }
                i = "candidate";
                var d = o(
                    "AdsFBConnectUpsellPostPublishCandidate",
                  ).getFBConnectPostPublishCandidateResult(l.fragmentSpec, e),
                  m = d.candidate,
                  p = d.details,
                  _ = d.reason;
                if ((a("candidate", _, p), m == null)) return;
                i = "preload";
                var f = t();
                if (f == null) {
                  a("preload", "identity_lost");
                  return;
                }
                var g = n();
                if (g == null) {
                  a("preload", "relay_environment_missing");
                  return;
                }
                (R(l, m, f, t, g), a("preload", "started"));
              } catch (t) {
                b(t, i, e);
              }
            });
          }
        }, i.id);
      } catch (t) {
        (u(), b(t, "arm", e));
      }
    }
    function R(t, a, i, l, c) {
      var _ = t.activationID,
        f = function (t, n) {
          return o(
            "AdsFBConnectUpsellPostPublishDiagnostics",
          ).logFBConnectPostPublishDiagnostic("preload", t, {
            adAccountID: a.adAccountID,
            details: n,
          });
        },
        g = o("RelayHooks").loadEntryPoint(
          {
            getEnvironment: function () {
              return c;
            },
          },
          d,
          a,
        ),
        h = 0,
        C = !1,
        v = [],
        S = function () {
          (r("clearTimeout")(R),
            v.splice(0).forEach(function (e) {
              return e();
            }),
            m === E && ((m = null), (p = null), y()),
            (!C || h === 0) && g.dispose());
        },
        R = r("setTimeout")(function () {
          (S(),
            f("eligibility_deadline_elapsed"),
            r("FBLogger")("ads_fb_connect_upsell_post_publish").warn(
              "Facebook prompt eligibility deadline elapsed; no prompt was admitted.",
            ));
        }, u),
        L = function () {
          try {
            var e,
              t = r("AdsPostPublishGuidanceCoordinatorDataProvider")();
            return (
              m === E &&
              t.active &&
              t.activationID === _ &&
              ((e = t.eligibility.FBConnectUpsell) == null
                ? void 0
                : e.status) !== "timed_out" &&
              l() != null
            );
          } catch (e) {
            return (b(e, "preload", a.adAccountID), !1);
          }
        },
        E = {
          activationID: _,
          candidate: a,
          context: i,
          entryPointReference: g,
          environment: c,
          isCurrent: L,
          resolveEligibility: function () {
            (C || f("eligibility_resolved"), (C = !0), r("clearTimeout")(R));
          },
          retain: function () {
            return (
              h++,
              function () {
                (h--,
                  (e || (e = n("Promise"))).resolve().then(function () {
                    h === 0 && S();
                  }));
              }
            );
          },
        },
        k = function () {
          var e = function () {
            try {
              var e,
                t = r("AdsPostPublishGuidanceCoordinatorDataProvider")(),
                n = l(),
                o = null;
              (t.active
                ? t.activationID !== _
                  ? (o = "activation_changed")
                  : ((e = t.eligibility.FBConnectUpsell) == null
                        ? void 0
                        : e.status) === "timed_out"
                    ? (o = "timed_out")
                    : ((n == null ? void 0 : n.instagramActorID) !==
                        i.instagramActorID ||
                        (n == null ? void 0 : n.instagramUserV2ID) !==
                          i.instagramUserV2ID) &&
                      (o = "identity_changed")
                : (o = "coordinator_inactive"),
                o != null && (m === E && f("invalidated", { cause: o }), S()));
            } catch (e) {
              (S(), b(e, "preload", a.adAccountID));
            }
          };
          (s || (s = r("AdsDataAtom"))).addPostDispatchCallback(e);
        };
      try {
        var I = function () {
          var e = T.addListener(k);
          v.push(function () {
            return e.remove();
          });
        };
        for (var T of new Set(
          [].concat(
            r("AdsAccountStore").getSelectedAccount.getStores(),
            r("AdsAccountStore").getSelectedAccountID.getStores(),
          ),
        ))
          I();
        var D = function () {
          var e = (s || (s = r("AdsDataAtom"))).addListener(x, k);
          v.push(function () {
            return e.remove();
          });
        };
        for (var x of [
          r("AdsInstagramAccountLinkedPageProvider").provider,
          r("AdsLoggedInInstagramAccountProvider").provider,
          r("AdsPostPublishGuidanceCoordinatorDataProvider").provider,
        ])
          D();
        (p == null || p(), (m = E), (p = S), y());
      } catch (e) {
        throw (S(), e);
      }
    }
    ((l.getFBConnectPostPublishPreload = g),
      (l.subscribeToFBConnectPostPublishPreload = h),
      (l.armFBConnectPostPublishPreload = S));
  },
  98,
);

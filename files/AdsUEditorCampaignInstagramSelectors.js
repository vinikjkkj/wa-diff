__d(
  "AdsUEditorCampaignInstagramSelectors",
  [
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsBusinessInstagramAccountStore",
    "AdsCPBUtils",
    "AdsConnectedInstagramAccountsWithIABPStore",
    "AdsFeedApplicabilityUtils",
    "AdsFluxHooks",
    "AdsInstagramApplicabilityUtils",
    "AdsInstagramAvailabilityUtils",
    "AdsInstagramIdentityUtils",
    "AdsInstagramUserIdMigrationUtils",
    "AdsLoadStateUtils_LEGACY",
    "AdsLoadState_LEGACY",
    "AdsLoggedInInstagramAccountProvider",
    "AdsManagerIGLoginUtils",
    "AdsPageInstagramAccountStore_RELAY",
    "AdsPlacementAPISpecReaderUtils",
    "AdsPlacementsInstagramFeedPositionPlugin",
    "AdsPromotableBusinessInstagramAccountsWithIABPProvider",
    "AdsUEditorAdgroupBulkSelectors",
    "AdsUEditorCampaignInstagramSelectorsUtils",
    "AdsUEditorCampaignInstagramSelectors_useBusinessInstagramAccountsMapRelaySelectorFragment.graphql",
    "AdsUEditorCampaignInstagramSelectors_useBusinessInstagramAccountsWithIABPFragment.graphql",
    "AdsUEditorCampaignSelectors",
    "AdsUniformValue",
    "LaminarReactHooks",
    "LoadObject",
    "RelayHooks",
    "TypeCoercionUtils",
    "adsConvertAdObjectRecordToPlainJS",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsUEditorAccountSelector",
    "adsUEditorAdPlainObjectsForSelectedAdgroupsSelector",
    "adsUEditorSelectedAdgroupIDsSelector",
    "gkx",
    "isFalsey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = function (t, n) {
        return r("AdsBusinessInstagramAccountStore").get({
          legacy_account_id: t,
          business_id: n,
        });
      },
      c = r("gkx")("15449")
        ? r("AdsConnectedInstagramAccountsWithIABPStore")
        : null,
      d =
        c != null
          ? c
          : r(
              "AdsPromotableBusinessInstagramAccountsWithIABPProvider",
            ).toFluxStore(),
      m = function (t) {
        if (c != null) {
          var e, n, o;
          return c.get({
            business_id:
              (e = t == null || (n = t.business) == null ? void 0 : n.id) !=
              null
                ? e
                : "",
            legacy_account_id:
              (o = t == null ? void 0 : t.account_id) != null ? o : "",
          });
        } else
          return h(
            t,
            r("AdsPromotableBusinessInstagramAccountsWithIABPProvider")
              .toFluxStore()
              .getState(),
          );
      },
      p = r("AdsLoggedInInstagramAccountProvider").toFluxStore(),
      _ = { loadState: r("AdsLoadState_LEGACY").LOADED, data: [] },
      f = r("adsCreateStoreSelector")(
        [r("AdsAccountStore"), r("AdsBusinessInstagramAccountStore")],
        function () {
          var e = r("AdsAccountStore").getSelectedAccount().getValue(),
            t = e == null ? void 0 : e.business;
          return !e || !t
            ? _
            : o("AdsLoadStateUtils_LEGACY").fromLoadObjectTreatEmptyAsLoading(
                u(e.account_id, t.id),
              );
        },
        { name: i.id + ".businessInstagramAccounts" },
      ),
      g = r("adsCreateStoreSelector")(
        [r("AdsAccountStore"), d],
        function () {
          var e = r("AdsAccountStore").getSelectedAccount().getValue();
          return m(e);
        },
        { name: i.id + ".businessInstagramAccountsWithIABP" },
      );
    function h(e, t) {
      var n = e == null ? void 0 : e.business;
      return !e || !n
        ? r("LoadObject").withValue({ data: [] }, { creatorModuleID: i.id })
        : t.get(e.account_id);
    }
    function y(e) {
      var t = r("AdsConnectedInstagramAccountsWithIABPStore").fluxGetSelector(),
        n = o("AdsFluxHooks").useAdsSelector(t);
      if (c != null) {
        var a, i, l, s;
        return n({
          business_id:
            (a = e == null || (i = e.business) == null ? void 0 : i.id) != null
              ? a
              : "",
          legacy_account_id:
            (l =
              e == null || (s = e.account_id) == null
                ? void 0
                : s.toString()) != null
              ? l
              : "",
        });
      }
    }
    function C(t) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d = o("RelayHooks").useFragment(
          e !== void 0
            ? e
            : (e = n(
                "AdsUEditorCampaignInstagramSelectors_useBusinessInstagramAccountsWithIABPFragment.graphql",
              )),
          t,
        ),
        m = {
          account_id: (a = d == null ? void 0 : d.account_id) != null ? a : "",
          business: {
            id:
              (i = d == null || (l = d.business) == null ? void 0 : l.id) !=
              null
                ? i
                : "",
            name:
              (s = d == null || (u = d.business) == null ? void 0 : u.name) !=
              null
                ? s
                : "",
          },
        },
        p = o("LaminarReactHooks").useProvider(
          r("AdsPromotableBusinessInstagramAccountsWithIABPProvider"),
        );
      return (c = y(m)) != null ? c : h(m, p);
    }
    function b(e) {
      var t,
        a = o("RelayHooks").useFragment(
          s !== void 0
            ? s
            : (s = n(
                "AdsUEditorCampaignInstagramSelectors_useBusinessInstagramAccountsMapRelaySelectorFragment.graphql",
              )),
          e,
        ),
        l = C(a);
      if (l.isLoading())
        return r("LoadObject").loading(
          r("LoadObject").forwardMetadata(l, i.id),
        );
      var u = (t = l.getValue()) == null ? void 0 : t.data;
      if (u == null)
        return r("LoadObject").withValue(null, { creatorModuleID: i.id });
      var c = u.reduce(function (e, t) {
        if (
          o("TypeCoercionUtils").coerceEmptyStringToUndefined(t.id_v2) &&
          r("gkx")("15449")
        ) {
          var n;
          e[(n = t.id_v2) != null ? n : t.id] = t;
        } else e[t.id] = t;
        return e;
      }, {});
      return r("LoadObject").withValue(c, { creatorModuleID: i.id });
    }
    var v = r("adsCreateStoreSelector")(
      [r("AdsAccountStore"), p],
      function () {
        var e = r("AdsAccountStore").getSelectedAccount().getValue();
        return o("AdsManagerIGLoginUtils").getIsIGLogin(e)
          ? p.getState().get()
          : r("LoadObject").withValue(null, { creatorModuleID: i.id });
      },
      { name: i.id + ".loggedInInstagramAccountSelector" },
    );
    function S(e, t, n, a, i) {
      if (o("AdsManagerIGLoginUtils").getIsIGLogin(e))
        return a.isLoading()
          ? null
          : { instagramAccount: a.getValue(), isLoggedInAccount: !0 };
      if (!(t instanceof r("AdsUniformValue"))) return null;
      var l = t.getValue();
      if (r("isFalsey")(l)) return null;
      var s = n(l);
      return o("AdsLoadStateUtils_LEGACY").isLoaded(s)
        ? {
            instagramAccount: o(
              "AdsInstagramIdentityUtils",
            ).getEligibleInstagramAccount(!!e.business, s, i),
            isLoggedInAccount: !1,
          }
        : null;
    }
    function R(e) {
      var t;
      if (e == null) return null;
      var n = (t = e.instagramAccount) == null ? void 0 : t.id;
      return e.isLoggedInAccount || !r("isFalsey")(n) ? n : null;
    }
    function L(e) {
      var t,
        n = e == null || (t = e.instagramAccount) == null ? void 0 : t.id_v2;
      return n == null
        ? null
        : o(
            "AdsInstagramUserIdMigrationUtils",
          ).convertIGIDV2FromStringToStrongType(n);
    }
    var E = r("adsCreateSelector")(
        [
          r("adsUEditorAccountSelector"),
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          r("AdsPageInstagramAccountStore_RELAY").fluxGetSelector(),
          r("adsUEditorSelectedAdgroupIDsSelector"),
          v,
        ],
        function (t, n, r, o, a) {
          return R(S(t, n, r, a, !0));
        },
        { name: i.id + ".eligibleInstagramAccountIDWithBusiness" },
      ),
      k = r("adsCreateSelector")(
        [
          r("adsUEditorAccountSelector"),
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          r("AdsPageInstagramAccountStore_RELAY").fluxGetSelector(),
          r("adsUEditorSelectedAdgroupIDsSelector"),
          v,
        ],
        function (t, n, r, o, a) {
          return L(S(t, n, r, a, !0));
        },
        { name: i.id + ".eligibleInstagramAccountIDV2WithBusiness" },
      ),
      I = r("adsCreateSelector")(
        [
          r("adsUEditorAccountSelector"),
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          r("AdsPageInstagramAccountStore_RELAY").fluxGetSelector(),
          r("adsUEditorSelectedAdgroupIDsSelector"),
          v,
        ],
        function (t, n, r, o, a) {
          return R(S(t, n, r, a, !1));
        },
        { name: i.id + ".eligibleInstagramAccountID" },
      ),
      T = r("adsCreateSelector")(
        [
          r("adsUEditorAccountSelector"),
          o("AdsUEditorAdgroupBulkSelectors").pageID,
          r("AdsPageInstagramAccountStore_RELAY").fluxGetSelector(),
          r("adsUEditorSelectedAdgroupIDsSelector"),
          v,
        ],
        function (t, n, r, o, a) {
          return L(S(t, n, r, a, !1));
        },
        { name: i.id + ".eligibleInstagramAccountIDV2" },
      ),
      D = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.some(function (e) {
            var t = e.spec;
            return r("AdsInstagramApplicabilityUtils").hasPlacementForPlatform(
              t,
              "instagram",
            );
          });
        },
        { name: i.id },
      ),
      x = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.every(function (e) {
            var t = e.spec;
            return r("AdsInstagramApplicabilityUtils").hasPlacementForPlatform(
              t,
              "instagram",
            );
          });
        },
        { name: i.id },
      ),
      $ = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.some(function (e) {
            var t = e.spec;
            return (
              r("AdsInstagramApplicabilityUtils").hasPlacementForPlatform(
                t,
                "threads",
              ) ||
              o("AdsPlacementAPISpecReaderUtils").isActiveThreadsPosition(
                t,
                "threads_stream",
              )
            );
          });
        },
        { name: i.id },
      ),
      P = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.every(function (e) {
            var t = e.spec;
            return (
              r("AdsInstagramApplicabilityUtils").hasPlacementForPlatform(
                t,
                "threads",
              ) ||
              o("AdsPlacementAPISpecReaderUtils").isActiveThreadsPosition(
                t,
                "threads_stream",
              )
            );
          });
        },
        { name: i.id },
      ),
      N = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        o("AdsUEditorCampaignInstagramSelectorsUtils")
          .someEligibilityInfoHaveInstagramPlacementOnly,
        { name: i.id + ".someHaveInstagramPlacementOnly" },
      ),
      M = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.some(function (e) {
            var t = e.spec;
            return o(
              "AdsFeedApplicabilityUtils",
            ).placementSpecHasFacebookPlacement(t);
          });
        },
        { name: i.id },
      );
    function w(e, t, n) {
      var a = t.some(function (e) {
          var t = e.campaign,
            n = e.campaignGroup,
            a = n.objective;
          return (
            o("AdsCPBUtils").isCPBCampaign(
              n,
              r("adsConvertAdObjectRecordToPlainJS")(t),
            ) &&
            (a === r("AdsAPIObjectives").LINK_CLICKS ||
              a === r("AdsAPIObjectives").CONVERSIONS)
          );
        }),
        i =
          n &&
          r("AdsPlacementsInstagramFeedPositionPlugin").getIneligibilityReason(
            n,
          ),
        l = t.every(function (t) {
          var n = t.campaignGroup,
            r = n.objective;
          return o("AdsInstagramAvailabilityUtils").supportsObjective(r, e);
        });
      return l && !a && !i;
    }
    var A = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccount,
          r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector"),
          o("AdsUEditorCampaignSelectors").eligibilityInformationSelector,
        ],
        function (t, n, r) {
          var e;
          return w((e = t.getValue()) == null ? void 0 : e.capabilities, n, r);
        },
        { name: i.id },
      ),
      F = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.every(function (e) {
            var t = e.spec;
            return r(
              "AdsInstagramApplicabilityUtils",
            ).placementSpecHasInstagramStoryPlacementOnly(t);
          });
        },
        { name: i.id },
      ),
      O = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return B(t);
        },
        { name: i.id },
      );
    function B(e) {
      return e.some(function (e) {
        var t = e.spec;
        return r(
          "AdsInstagramApplicabilityUtils",
        ).placementSpecHasStoryPlacement(t);
      });
    }
    var W = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.some(function (e) {
            var t = e.spec;
            return r(
              "AdsInstagramApplicabilityUtils",
            ).placementSpecHasInstagramStoryPlacementOnly(t);
          });
        },
        { name: i.id },
      ),
      q = r("adsCreateSelector")(
        [o("AdsUEditorCampaignSelectors").eligibilityInformationArray],
        function (t) {
          return t.some(function (e) {
            var t = e.spec;
            return r(
              "AdsInstagramApplicabilityUtils",
            ).placementSpecHasStreamPlacement(t);
          });
        },
        { name: i.id },
      ),
      U = r("adsCreateSelector")(
        [r("adsUEditorAdPlainObjectsForSelectedAdgroupsSelector")],
        function (t) {
          return t.every(function (e) {
            var t = e.adgroup;
            return r("AdsInstagramApplicabilityUtils").hasInstagramActor(t);
          });
        },
        { name: i.id },
      );
    ((l.AdsConnectedInstagramAccountsWithIABPReverseInteropStore = c),
      (l.BUSINESS_INSTAGRAM_ACCOUNTS_NOT_SUPPORTED = _),
      (l.businessInstagramAccounts = f),
      (l.businessInstagramAccountsWithIABP = g),
      (l.useBusinessInstagramAccountsWithIABP = C),
      (l.useBusinessInstagramAccountsMap = b),
      (l.loggedInInstagramAccountSelector = v),
      (l.eligibleInstagramAccountIDWithBusiness = E),
      (l.eligibleInstagramAccountIDV2WithBusiness = k),
      (l.eligibleInstagramAccountID = I),
      (l.eligibleInstagramAccountIDV2 = T),
      (l.someHaveInstagramPlacement = D),
      (l.allHaveInstagramPlacement = x),
      (l.someHaveThreadsPlacement = $),
      (l.allHaveThreadsPlacement = P),
      (l.someHaveInstagramPlacementOnly = N),
      (l.someHaveFacebookPlacement = M),
      (l.getIsInstagramEligible = w),
      (l.isInstagramEligibile = A),
      (l.allHaveInstagramStoryPlacementOnly = F),
      (l.someHaveInstagramStoryPlacement = O),
      (l.someHaveInstagramStoryPlacementLogic = B),
      (l.someHaveInstagramStoryPlacementOnly = W),
      (l.someHaveInstagramStreamPlacement = q),
      (l.allHaveInstagramActor = U));
  },
  98,
);

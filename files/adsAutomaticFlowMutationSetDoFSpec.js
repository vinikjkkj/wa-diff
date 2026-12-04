__d(
  "adsAutomaticFlowMutationSetDoFSpec",
  [
    "AdCreativeFeatureActionTypeUtils",
    "AdsAPIAdgroupRecordUtils",
    "AdsAdgroupRecordAccessors",
    "AdsAssetFeedUtils",
    "AdsAutomaticFlowUtils",
    "AdsCFPCarriedExplicitOptOutMutators",
    "AdsCreativeEnrollmentDefaultOnStoreUtils",
    "AdsCreativeFeaturesPlatformSubfeatureMutators",
    "AdsFlexibleFormatAdexUtils",
    "AdsMetadataConnectedSourcesUtils",
    "AdsMutators",
    "AdsSiteLinksExplicitOptOutUtils",
    "AdsUEditorAdgroupCachedUtils",
    "AdsUEditorAdgroupPartnershipAdsMutators",
    "AdsUEditorMessagingDestinationUtils",
    "PEFunnelLogger",
    "adsConvertAdObjectRecordToPlainJS",
    "isTruthy",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, a, i) {
      var l,
        d = e,
        p = !!(
          (l = e.creative) != null &&
          (l = l.degrees_of_freedom_spec) != null &&
          l.creative_features_spec
        ),
        _ = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.get(e);
      return (
        t ? (d = c(d, a, i)) : (d = m(d, n)),
        p &&
          (d = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.set(_, d)),
        (d = t ? s(d, a, i) : u(d, a, i)),
        o(
          "AdsCFPCarriedExplicitOptOutMutators",
        ).mutateAdgroupToKeepCarriedExplicitOptOutsForSEWrite(e, d, a, i)
      );
    }
    function s(e, t, n, a) {
      a === void 0 && (a = "update-subfeatures");
      var i = o("AdsMutators").chain(
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.degrees_of_freedom_type.set(
          "USER_ENROLLED_AUTOFLOW",
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.enroll_status.set(
          "OPT_IN",
        ),
        r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.action_metadata.type.set(
          t,
        ),
      )(e);
      return (
        (i = r(
          "AdsAdgroupRecordAccessors",
        ).metadata.ad_standard_enhancements_edit_source.set(n, i)),
        a === "update-subfeatures" &&
          (i = o(
            "AdsCreativeFeaturesPlatformSubfeatureMutators",
          ).setSESubfeatureEnrollStatus(i, !0, t)),
        i
      );
    }
    function u(e, t, n) {
      var a,
        i = e;
      return (
        ((a = e.creative) == null || (a = a.degrees_of_freedom_spec) == null
          ? void 0
          : a.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW" &&
          (i = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.degrees_of_freedom_type.delete(i)),
        (i = o("AdsMutators").chain(
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.enroll_status.set(
            "OPT_OUT",
          ),
          r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.action_metadata.type.set(
            t,
          ),
        )(i)),
        (i = r(
          "AdsAdgroupRecordAccessors",
        ).metadata.ad_standard_enhancements_edit_source.set(n, i)),
        (i = o(
          "AdsCreativeFeaturesPlatformSubfeatureMutators",
        ).setSESubfeatureEnrollStatus(i, !1, t)),
        i
      );
    }
    function c(e, t, n) {
      var o = e;
      return (
        (o = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.delete(o)),
        s(o, t, n)
      );
    }
    function d(e) {
      return r(
        "AdsAdgroupRecordAccessors",
      ).creative.degrees_of_freedom_spec.delete(e);
    }
    function m(e, t) {
      var n = e;
      if (t != null) {
        var a = o("AdsUEditorAdgroupCachedUtils").getNonAutomaticFlowDoFSpec(
          t,
          e.id,
        );
        if (a != null)
          return r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.set(a, n);
      }
      return d(n);
    }
    function p(e) {
      var t,
        n,
        a = e;
      (((t = e.creative) == null || (t = t.degrees_of_freedom_spec) == null
        ? void 0
        : t.degrees_of_freedom_type) === "USER_ENROLLED_AUTOFLOW" &&
        (a = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.degrees_of_freedom_type.delete(a)),
        (a = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.standard_enhancements.delete(
          a,
        )),
        (a = o(
          "AdsCreativeFeaturesPlatformSubfeatureMutators",
        ).adsDeleteSESubfeaturesSpecMutator(a)));
      var i =
        r("qex")._("3278") === !0
          ? a
          : r("adsConvertAdObjectRecordToPlainJS")(a);
      return (
        o("AdsAssetFeedUtils").getAssetFeedValueKeyCount(
          (n = i.creative) == null || (n = n.degrees_of_freedom_spec) == null
            ? void 0
            : n.creative_features_spec,
        ) === 0 &&
          (a = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.delete(a)),
        a
      );
    }
    function _(e, t, n) {
      var r,
        a = o("AdsAutomaticFlowUtils").isEligibleForAutomaticFlowLite(e, t),
        i = !!(
          (r = t.adgroup.creative) != null &&
          (r = r.degrees_of_freedom_spec) != null &&
          (r = r.creative_features_spec) != null &&
          r.standard_enhancements
        ),
        l = t.adgroup;
      return a && !i ? g(l, n(), void 0) : !a && i ? p(l) : l;
    }
    function f(e, t, n, a, i, l, s) {
      var u,
        c = s != null && s.length > 1,
        d = c ? s : a != null ? [a] : null,
        m =
          d != null &&
          d.length > 0 &&
          d.every(function (n) {
            return o(
              "AdsAutomaticFlowUtils",
            ).isEligibleForAPlusCUseExistingPost(e, t, n, i);
          }),
        _ = !!(
          (u = t.adgroup.creative) != null &&
          (u = u.degrees_of_freedom_spec) != null &&
          (u = u.creative_features_spec) != null &&
          u.standard_enhancements
        ),
        f = t.adgroup;
      if (m)
        return (
          (f = g(f, n(), l)),
          n().shouldOptIn &&
            (f = o(
              "AdsCreativeFeaturesPlatformSubfeatureMutators",
            ).adsDebundledStandardEnhancementsExistingPostSpecMutator(
              e,
              f,
              t,
              d,
            )),
          f
        );
      _ && (f = p(f));
      var h =
        d != null &&
        d.length > 0 &&
        d.some(function (e) {
          var t,
            n =
              (t = e.partnership_ads_identities) == null
                ? void 0
                : t.secondary_identities;
          return r("isTruthy")(n) && n.length > 0;
        });
      return (
        h &&
          (f = o(
            "AdsUEditorAdgroupPartnershipAdsMutators",
          ).removeUnsupportedAdvantagePlusCreativeFeatures(f)),
        f
      );
    }
    function g(e, t, n) {
      return o(
        "AdsCFPCarriedExplicitOptOutMutators",
      ).mutateAdgroupToKeepCarriedExplicitOptOutsForSEWrite(
        e,
        t.shouldOptIn ? c(e, t.optInSource, n) : u(e, t.optInSource, n),
        t.optInSource,
        n,
      );
    }
    function h(e, t, n, a, i) {
      var l, s, u;
      i === void 0 && (i = !1);
      var c = e,
        d =
          (l = e.creative) == null ||
          (l = l.creative_sourcing_spec) == null ||
          (l = l.catalog) == null
            ? void 0
            : l.enroll_status,
        m =
          (s = e.creative) == null ||
          (s = s.creative_sourcing_spec) == null ||
          (s = s.catalog) == null ||
          (s = s.action_metadata) == null
            ? void 0
            : s.type,
        p =
          (u = e.creative) == null ||
          (u = u.degrees_of_freedom_spec) == null ||
          (u = u.creative_features_spec) == null
            ? void 0
            : u.product_extensions;
      if (d != null && m != null && p == null) {
        var _ =
            i !== !0 &&
            d === "OPT_IN" &&
            !o(
              "AdCreativeFeatureActionTypeUtils",
            ).isExplicitAdvertiserActionType(m) &&
            o(
              "AdsCreativeEnrollmentDefaultOnStoreUtils",
            ).isCreativeEnrollmentDefaultOnVetoedForSelectedAccount(
              "product_extensions",
            ),
          f = i === !0 || _ ? "OPT_OUT" : d,
          g =
            i === !0
              ? "STICKY"
              : _
                ? "DEFAULT_OFF"
                : o(
                    "AdsMetadataConnectedSourcesUtils",
                  ).convertAdsConnectedSourcesCatalogActionSourceToPEActionSource(
                    m,
                  );
        (o("PEFunnelLogger").logPEAutoToggledForExistingPost(
          { adgroup_id: e.id },
          {
            isPartnershipAd: t,
            isStickyOptOut: i === !0,
            enrollStatus: f,
            actionType: g,
          },
        ),
          (c = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status.set(
            f,
            c,
          )),
          (c = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
            g,
            c,
          )),
          n !== !0 &&
            a !== !0 &&
            !i &&
            ((c = r(
              "AdsAdgroupRecordAccessors",
            ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.customizations.pe_carousel.enroll_status.set(
              "OPT_IN",
              c,
            )),
            (c = r(
              "AdsAdgroupRecordAccessors",
            ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.customizations.pe_carousel.action_metadata.type.set(
              "DEFAULT",
              c,
            ))));
      }
      return c;
    }
    function y(e, t) {
      var n,
        a,
        i,
        l = t,
        s =
          (n = e.creative) == null ||
          (n = n.degrees_of_freedom_spec) == null ||
          (n = n.creative_features_spec) == null ||
          (n = n.site_extensions) == null
            ? void 0
            : n.enroll_status,
        u =
          (a = e.creative) == null ||
          (a = a.degrees_of_freedom_spec) == null ||
          (a = a.creative_features_spec) == null ||
          (a = a.site_extensions) == null ||
          (a = a.action_metadata) == null
            ? void 0
            : a.type,
        c =
          (i = e.creative) == null || (i = i.creative_sourcing_spec) == null
            ? void 0
            : i.site_links_spec;
      if (s != null && u != null && c != null) {
        var d,
          m,
          p,
          _,
          f,
          g,
          h,
          y = o("AdsFlexibleFormatAdexUtils").coerceFeatureActionToSourceAction(
            u,
          ),
          C = (d = c == null ? void 0 : c.size) != null ? d : 0,
          b =
            (m = e.creative) == null || (m = m.creative_sourcing_spec) == null
              ? void 0
              : m.site_links_data_consented,
          v =
            o("AdsSiteLinksExplicitOptOutUtils").hasExplicitSiteLinksOptOut({
              dataConsentSource:
                b == null || (p = b.action_metadata) == null ? void 0 : p.type,
              dataConsentStatus: b == null ? void 0 : b.enroll_status,
              formatConsentSource: u,
              formatConsentStatus: s,
            }) && !r("justknobx")._("7719")
              ? b
              : null,
          S =
            (_ = v == null ? void 0 : v.enroll_status) != null
              ? _
              : C > 0
                ? "OPT_IN"
                : "OPT_OUT";
        ((l = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.enroll_status.set(
          s,
          l,
        )),
          (l = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.site_extensions.action_metadata.type.set(
            u,
            l,
          )),
          (l = r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.site_links_data_consented.enroll_status.set(
            S,
            l,
          )),
          (l = r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.site_links_data_consented.action_metadata.type.set(
            (f =
              (g =
                v == null || (h = v.action_metadata) == null
                  ? void 0
                  : h.type) != null
                ? g
                : y) != null
              ? f
              : "DEFAULT",
            l,
          )),
          (l = r(
            "AdsAdgroupRecordAccessors",
          ).creative.creative_sourcing_spec.site_links_data_consented.scope.set(
            "DATA_CONSENT_ELIGIBLE",
            l,
          )));
      }
      return l;
    }
    function C(e, t, n, a) {
      var i = t;
      if (
        o("AdsUEditorMessagingDestinationUtils").isCTM(n) &&
        e != null &&
        o("AdsAutomaticFlowUtils").isSupportedCTMPEExistingPost(e) &&
        a &&
        o(
          "AdsAPIAdgroupRecordUtils",
        ).isExistingPostMultiPhotoAdsOrPublishedStatus(t)
      ) {
        var l,
          s =
            (l = r("AdsAdgroupRecordAccessors").creative.degrees_of_freedom_spec
              .creative_features_spec.multi_photo_to_video.enroll_status) !=
            null
              ? l
              : "OPT_IN",
          u = s !== "OPT_OUT";
        ((i = r(
          "AdsAdgroupRecordAccessors",
        ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status.set(
          u ? "OPT_IN" : "OPT_OUT",
          i,
        )),
          (i = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
            "MANUAL",
            i,
          )));
      } else
        o("AdsUEditorMessagingDestinationUtils").isCTM(n) &&
          e != null &&
          o("AdsAutomaticFlowUtils").isSupportedCTMPEExistingPost(e) &&
          a &&
          ((i = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.enroll_status.set(
            "OPT_IN",
            i,
          )),
          (i = r(
            "AdsAdgroupRecordAccessors",
          ).creative.degrees_of_freedom_spec.creative_features_spec.product_extensions.action_metadata.type.set(
            "MANUAL",
            i,
          )));
      return i;
    }
    ((l.adsAutomaticFlowMutationSetDoFSpec = e),
      (l.adsOptInStandardEnhancementsMutator = s),
      (l.adsOptOutStandardEnhancementsMutator = u),
      (l.adsDeleteDoFSpecMutator = d),
      (l.adsDeleteStandardEnhancementSpecMutator = p),
      (l.adsAutomaticFlowLiteSpecMutator = _),
      (l.adsStandardEnhancementsExistingPostSpecMutator = f),
      (l.adsStandardEnhancementsMutator = g),
      (l.adsSetProductExtensionsExistingPostMutator = h),
      (l.adsSetSiteExtensionsExistingPostMutator = y),
      (l.adsUseSMCProductExtensionExistingPostSpecMutator = C));
  },
  98,
);

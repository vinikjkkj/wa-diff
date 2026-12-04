__d(
  "adsVideoPaddingDefaultOn",
  [
    "AdsAdgroupSpecUtils",
    "AdsCFPCarriedExplicitOptOutUtils",
    "AdsCreativeFeatureCustomizationUtils",
    "AdsCreativeFlexAssetUtils",
    "AdsPACRelaxationUtils",
    "AdsVideoEnhancementUtils",
    "FBLogger",
    "adsPreloadVideoEnhancementForSelectedAsset",
    "adsVideoPaddingLateAdoption",
    "adsVideoPaddingLogger",
    "isVideoPaddingInUseFromSpec",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "FULLSCREEN_VERTICAL";
    function s(e) {
      return e === "sbg";
    }
    function u(e) {
      if (
        !o(
          "AdsVideoEnhancementUtils",
        ).shouldDefaultOnVideoPaddingWithoutCropStep()
      )
        return !1;
      var t = o("AdsPACRelaxationUtils").getAccountSegment("silent"),
        n = s(t),
        r = e.priorOptIn,
        a = e.adgroupIDs.length > 0,
        i = a && (r != null ? r : n),
        l = null;
      return (
        a
          ? t === "sensitive"
            ? (l = "sensitive_account")
            : e.isCarriedExplicitOptOut === !0 &&
              (l = "carried_explicit_opt_out")
          : (l = "no_adgroups"),
        o("adsVideoPaddingLogger").logVideoPaddingDefaultOnDecision({
          accountSegment: t,
          adgroupIDs: e.adgroupIDs,
          isDuplicationDraft: e.isDuplicationDraft,
          isOptedIn: i,
          skipReason: l,
          status: n ? "DEFAULT_ON" : "DEFAULT_OFF",
          trigger: e.trigger,
          videoID: String(e.videoID),
        }),
        n && a && r == null
      );
    }
    function c() {
      if (
        !o(
          "AdsVideoEnhancementUtils",
        ).shouldDefaultOnVideoPaddingWithoutCropStep()
      )
        return "not_in_rollout";
      var e = o("AdsPACRelaxationUtils").getAccountSegment("silent");
      return e === "sensitive"
        ? "sensitive_account"
        : s(e)
          ? null
          : "segment_default_off";
    }
    function d(e, t) {
      var n,
        a,
        i = o("AdsAdgroupSpecUtils").getVideoID(e);
      if (i == null || String(i) !== String(t)) return null;
      var l =
        (n = e.creative) == null ||
        (n = n.degrees_of_freedom_spec) == null ||
        (n = n.creative_features_spec) == null ||
        (n = n.pac_recomposition) == null
          ? void 0
          : n.enroll_status;
      return l == null
        ? null
        : l !== "OPT_IN" ||
            ((a = o(
              "AdsCreativeFeatureCustomizationUtils",
            ).getCreativeFeatureCustomizations(e, "pac_recomposition")) ==
              null || (a = a.recomposition_type) == null
              ? void 0
              : a.vertical) !== "smart_padding"
          ? !1
          : r("isVideoPaddingInUseFromSpec")(e.toJS())
            ? !0
            : null;
    }
    function m(t) {
      var n,
        a = t.eligibility,
        i = t.hostID,
        l = t.videoID,
        s = t.adObjectsList.map(function (e) {
          return e.adgroup;
        }),
        c = s
          .map(function (e) {
            return e.id;
          })
          .filter(Boolean);
      if (
        o("AdsVideoEnhancementUtils").getVideoPaddingIneligibleReason({
          hasPlacementSpecificMedia: a.hasPlacementSpecificMedia,
          isInstagramVideoSeed: a.isInstagramVideoSeed,
          isSourceAtTargetRatio: o(
            "AdsVideoEnhancementUtils",
          ).isVideoSourceAtPaddingTargetRatio(a.sourceVideo),
        }) != null
      )
        return !1;
      if (
        i == null &&
        !o("adsVideoPaddingLateAdoption").isVideoPaddingAdoptionSessionOpen()
      )
        return (
          r("FBLogger")("am_feature_media_picker").warn(
            "Video padding default-on recorded outside an open adoption session",
          ),
          !1
        );
      if (
        o(
          "adsVideoPaddingLateAdoption",
        ).hasPendingVideoPaddingAdoptionForAdgroups(l, c)
      )
        return !1;
      var m = s.filter(function (e) {
        return !o("AdsCreativeFlexAssetUtils").hasMultiMediaOrPostInMSS(e);
      });
      if (m.length === 0 && s.length > 0)
        return (
          o("adsVideoPaddingLogger").logVideoPaddingLateAdoption({
            adgroupCount: s.length,
            adoptionVisibility: null,
            cardRendered: !1,
            commitCallsite: null,
            duplicationCopyID: null,
            heldUntilClose: null,
            msSinceSave: 0,
            origin: "default_on",
            outcome: "skipped",
            skipReason: "mmu_ad",
            staleAdgroupCount: null,
            trigger: t.trigger,
            videoID: String(l),
          }),
          !1
        );
      var p = m.map(function (e) {
          return d(e, l);
        }),
        _ = m.map(function (e, t) {
          return (
            p[t] == null &&
            o(
              "AdsCFPCarriedExplicitOptOutUtils",
            ).shouldDefaultKeepCarriedExplicitOptOut(
              function () {
                return [e];
              },
              function (e) {
                return o(
                  "AdsCFPCarriedExplicitOptOutUtils",
                ).getCarriedFeatureSpec(e, "pac_recomposition");
              },
            )
          );
        }),
        f = p.map(function (e, t) {
          return _[t] ? !1 : e;
        }),
        g = m
          .filter(function (e, t) {
            return f[t] == null;
          })
          .map(function (e) {
            return e.id;
          })
          .filter(Boolean),
        h = f.filter(function (e) {
          return e != null;
        });
      return u({
        adgroupIDs: m
          .map(function (e) {
            return e.id;
          })
          .filter(Boolean),
        isCarriedExplicitOptOut: _.length > 0 && _.every(Boolean),
        isDuplicationDraft: t.isDuplicationDraft,
        priorOptIn: g.length > 0 || h.length === 0 ? null : h.some(Boolean),
        trigger: t.trigger,
        videoID: l,
      })
        ? (o("adsVideoPaddingLateAdoption").recordPendingVideoPaddingAdoption(
            l,
            {
              adgroupIDs: g,
              croppingChangeSets: t.croppingChangeSets,
              editorContext: t.editorContext,
              videoEnhancementTabSelections: ((n = {}), (n[e] = "adjusted"), n),
            },
            {
              isStaleAtWriteTime: function (t) {
                var e = o("AdsAdgroupSpecUtils").getVideoID(t);
                return e == null
                  ? (r("FBLogger")("am_feature_media_picker").warn(
                      "Video padding default-on wrote to an ad whose base video was unreadable at write time",
                    ),
                    !1)
                  : String(e) !== String(l);
              },
              hostID: i,
              origin: "default_on",
              trigger: t.trigger,
            },
          ),
          !0)
        : !1;
    }
    function p(e, t) {
      var n = {
          hasPlacementSpecificMedia: e.hasPlacementSpecificMedia,
          isInstagramVideoSeed: e.isInstagramVideoSeed,
          sourceVideo: babelHelpers.extends({}, t, { loadState: "LOADED" }),
        },
        o = m({
          adObjectsList: e.adObjectsList,
          croppingChangeSets: e.croppingChangeSets,
          editorContext: e.editorContext,
          eligibility: n,
          hostID: e.hostID,
          isDuplicationDraft: e.isDuplicationDraft,
          trigger: "encoding_after_close",
          videoID: t.id,
        });
      o &&
        r("adsPreloadVideoEnhancementForSelectedAsset")(
          t.id,
          { source: "upload", trigger: "encoding_after_close" },
          n,
        );
    }
    ((l.isVideoPaddingDefaultOnSegment = s),
      (l.decideVideoPaddingDefaultOn = u),
      (l.getVideoPaddingDefaultOnDeclineReason = c),
      (l.getPriorVideoPaddingOptIn = d),
      (l.recordDefaultOnVideoPaddingAdoption = m),
      (l.handleVideoPaddingEncodedAfterClose = p));
  },
  98,
);

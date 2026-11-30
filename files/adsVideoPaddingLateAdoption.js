__d(
  "adsVideoPaddingLateAdoption",
  [
    "AdsAutomatedAdSpecMutationReason",
    "AdsAutomatedAdSpecMutationUseCaseName",
    "AdsCreativeFlexAssetUtils",
    "AdsUEditorAdgroupApplyLatePaddedVideoAction",
    "AdsVideoEnhancementUtils",
    "FBLogger",
    "adsAutomatedAdSpecMutation",
    "adsUEditorAdgroupLatePaddedVideoMutator",
    "adsVideoPaddingLogger",
    "adsVideoPaddingSeenAtAdoption",
    "immutable",
    "performanceNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Map();
    function u() {
      return Array.from(s).flatMap(function (e) {
        var t = e[0],
          n = e[1];
        return n.map(function (e) {
          return [t, e];
        });
      });
    }
    function c(e) {
      var t;
      return (t = s.get(String(e))) != null ? t : [];
    }
    function d(e, t) {
      var n,
        r = ((n = s.get(e)) != null ? n : []).filter(function (e) {
          return e !== t;
        });
      r.length === 0 ? s.delete(e) : s.set(e, r);
    }
    function m(e, t) {
      var n = new Set(t.map(String));
      return e.pending.adgroupIDs.some(function (e) {
        return n.has(String(e));
      });
    }
    var p = !1,
      _ = !1,
      f = null,
      g = !1;
    function h(t, n, a) {
      var i,
        l,
        u,
        d,
        p,
        _ = String(t),
        f = c(_).filter(function (e) {
          return !m(e, n.adgroupIDs);
        });
      s.set(
        _,
        [].concat(f, [
          {
            adoptionVisibility: o(
              "adsVideoPaddingLogger",
            ).getVideoPaddingVisibility(_),
            cardRendered:
              (a == null ? void 0 : a.hostID) == null &&
              o("adsVideoPaddingLogger").wasVideoPaddingCardRendered(_),
            commitCallsite:
              (a == null ? void 0 : a.hostID) != null
                ? (i = a == null ? void 0 : a.commitCallsite) != null
                  ? i
                  : "encoding_after_close"
                : null,
            duplicationCopyID:
              (l = a == null ? void 0 : a.duplicationCopyID) != null ? l : null,
            hostID: (u = a == null ? void 0 : a.hostID) != null ? u : null,
            isStaleAtWriteTime: a == null ? void 0 : a.isStaleAtWriteTime,
            onRenderUnusable: null,
            origin:
              (d = a == null ? void 0 : a.origin) != null ? d : "in_step_save",
            pending: n,
            readyResults: null,
            savedAt: (e || (e = r("performanceNow")))(),
            trigger: (p = a == null ? void 0 : a.trigger) != null ? p : null,
          },
        ]),
      );
    }
    function y() {
      for (var e of u()) {
        var t = e[0],
          n = e[1];
        n.hostID == null && (d(t, n), D(t, n, "wizard_reopened"));
      }
    }
    function C() {
      (y(), (p = !0), (_ = !1), (f = null), (g = !1));
    }
    function b() {
      p = !1;
      var e = f;
      if (e != null) {
        var t = "modal_close";
        (_ && (t = g ? "cancel_from_crop" : "cancel_after_media"),
          P(e, null, { callsite: t, origin: "default_on" }));
      } else if (_)
        for (var n of u()) {
          var r = n[0],
            o = n[1];
          o.hostID == null &&
            o.origin === "default_on" &&
            (d(r, o), D(r, o, "cancelled_from_media"));
        }
      ((f = null), (g = !1));
    }
    function v() {
      _ = !0;
    }
    function S(e, t) {
      ((f = e),
        (g = t),
        !t &&
          P(e, null, {
            callsite: _ ? "cancel_after_media" : "modal_close",
            origin: "default_on",
          }));
    }
    function R() {
      return p;
    }
    function L(e, t) {
      for (var n of u()) {
        var r = n[0],
          o = n[1];
        ((t == null ? void 0 : t.keepDefaultOn) === !0 &&
          o.origin === "default_on") ||
          (m(o, e) &&
            (d(r, o),
            D(
              r,
              o,
              o.origin === "default_on"
                ? "crop_step_seen"
                : "replaced_by_new_save",
            )));
      }
    }
    function E(e, t) {
      return c(e).some(function (e) {
        return m(e, t);
      });
    }
    function k(e) {
      var t, n;
      return (t =
        (n = c(e).find(function (e) {
          return e.hostID == null;
        })) == null
          ? void 0
          : n.origin) != null
        ? t
        : null;
    }
    function I(e) {
      return e.origin === "default_on" && e.adoptionVisibility === "not_shown"
        ? null
        : e.adoptionVisibility;
    }
    function T(e, t) {
      return (
        t.cardRendered ||
        (t.hostID == null &&
          o("adsVideoPaddingLogger").wasVideoPaddingCardRendered(e))
      );
    }
    function D(t, n, a) {
      o("adsVideoPaddingLogger").logVideoPaddingLateAdoption({
        adgroupCount: n.pending.adgroupIDs.length,
        adoptionVisibility: I(n),
        cardRendered: T(t, n),
        commitCallsite: n.commitCallsite,
        duplicationCopyID: n.duplicationCopyID,
        heldUntilClose: null,
        msSinceSave: (e || (e = r("performanceNow")))() - n.savedAt,
        origin: n.origin,
        outcome: "skipped",
        skipReason: a,
        staleAdgroupCount: null,
        trigger: n.trigger,
        videoID: t,
      });
    }
    function x(e) {
      return c(e).length > 0;
    }
    function $(e) {
      return c(e).some(function (e) {
        return e.hostID == null;
      });
    }
    function P(e, t, n) {
      for (var r of u()) {
        var o,
          a = r[0],
          i = r[1];
        if (
          !(
            i.hostID != null ||
            ((n == null ? void 0 : n.origin) != null && i.origin !== n.origin)
          )
        ) {
          ((i.commitCallsite =
            (o = n == null ? void 0 : n.callsite) != null
              ? o
              : "crop_step_close"),
            (i.cardRendered = T(a, i)));
          var l = i.readyResults;
          l != null
            ? (d(a, i), A(a, i, e, l, !0))
            : ((i.hostID = e), (i.onRenderUnusable = t));
        }
      }
    }
    function N(e, t) {
      var n = String(e);
      for (var r of [].concat(c(n))) M(n, r, t);
    }
    function M(e, t, n) {
      if (n == null) {
        (d(e, t),
          D(e, t, "whole_failed"),
          t.onRenderUnusable == null || t.onRenderUnusable());
        return;
      }
      if (
        !n.some(function (e) {
          return e.status === "success" && e.videoID !== "";
        })
      ) {
        (d(e, t),
          D(e, t, "no_publishable_id"),
          t.onRenderUnusable == null || t.onRenderUnusable());
        return;
      }
      if (w(t, n)) {
        (d(e, t),
          D(e, t, "server_default_off"),
          t.onRenderUnusable == null || t.onRenderUnusable());
        return;
      }
      var r = t.hostID;
      if (r == null) {
        t.readyResults = n;
        return;
      }
      (d(e, t), A(e, t, r, n, !1));
    }
    function w(e, t) {
      var n;
      return (
        e.origin === "default_on" &&
        ((n = t.get("FULLSCREEN_VERTICAL")) == null
          ? void 0
          : n.shouldDefaultOn) !== !0
      );
    }
    function A(t, n, a, l, s) {
      var u = n.pending,
        c = {
          croppingChangeSets: u.croppingChangeSets,
          videoEnhancementResults: l.map(function (e) {
            return babelHelpers.extends(
              {},
              o("AdsVideoEnhancementUtils").PENDING_PADDED_VIDEO_DATA,
              e,
            );
          }),
          videoEnhancementTabSelections: u.videoEnhancementTabSelections,
        },
        d = n.isStaleAtWriteTime,
        m = 0,
        p = 0,
        _ = 0,
        f = 0;
      o("adsAutomatedAdSpecMutation").maybeHandleAutomatedAdSpecMutation(!s, {
        adgroupIDs: [].concat(u.adgroupIDs),
        mutationFn: function () {
          r("AdsUEditorAdgroupApplyLatePaddedVideoAction").dispatch(
            {
              adgroupIDs: u.adgroupIDs,
              hostID: a,
              mutator: function (t) {
                if ((_++, (d == null ? void 0 : d(t)) === !0)) return (m++, t);
                if (o("AdsCreativeFlexAssetUtils").hasMultiMediaOrPostInMSS(t))
                  return (p++, t);
                var e = r("adsUEditorAdgroupLatePaddedVideoMutator")(
                  t,
                  u.editorContext,
                  c,
                );
                return (f++, r("immutable").is(e, t) ? t : e);
              },
            },
            {
              line: "532",
              module: "adsVideoPaddingLateAdoption.js",
              moduleID: i.id,
            },
          );
        },
        reasons: new Set([
          r("AdsAutomatedAdSpecMutationReason").MISSING_TRIGGER,
        ]),
        useCaseName: r("AdsAutomatedAdSpecMutationUseCaseName")
          .ADS_ADGROUP_SET_LATE_PADDED_VIDEO_WHOLE_RENDER_SETTLED,
      });
      var g = d != null && m === u.adgroupIDs.length,
        h = m + p,
        y = u.adgroupIDs.length > 0 && h === u.adgroupIDs.length,
        C = p > 0 && p === u.adgroupIDs.length,
        b = !g && !y && _ > h && f === 0;
      (b &&
        (r("FBLogger")("am_feature_media_picker").warn(
          "Late padded video write threw for every ad it reached",
        ),
        n.onRenderUnusable == null || n.onRenderUnusable()),
        n.origin === "default_on" &&
          f > 0 &&
          o("adsVideoPaddingSeenAtAdoption").recordVideoPaddingSeenAtAdoption(
            u.adgroupIDs,
            !1,
          ));
      var v = null;
      (g
        ? (v = "stale_seed")
        : C
          ? (v = "mmu_ad")
          : y
            ? (v = "stale_seed")
            : b && (v = "write_failed"),
        o("adsVideoPaddingLogger").logVideoPaddingLateAdoption({
          adgroupCount: u.adgroupIDs.length,
          adoptionVisibility: I(n),
          cardRendered: T(t, n),
          commitCallsite: n.commitCallsite,
          duplicationCopyID: n.duplicationCopyID,
          heldUntilClose: s,
          msSinceSave: (e || (e = r("performanceNow")))() - n.savedAt,
          origin: n.origin,
          outcome: v == null ? "applied" : "skipped",
          skipReason: v,
          staleAdgroupCount: d != null ? m : null,
          trigger: n.trigger,
          videoID: t,
        }));
    }
    function F() {
      (s.clear(), (p = !1), (_ = !1), (f = null), (g = !1));
    }
    ((l.recordPendingVideoPaddingAdoption = h),
      (l.clearUncommittedVideoPaddingAdoptions = y),
      (l.openVideoPaddingAdoptionSession = C),
      (l.closeVideoPaddingAdoptionSession = b),
      (l.noteVideoPaddingWizardCancelled = v),
      (l.commitDefaultOnVideoPaddingAdoptionsAtMediaStepClose = S),
      (l.isVideoPaddingAdoptionSessionOpen = R),
      (l.dropVideoPaddingAdoptionsForAdgroups = L),
      (l.hasPendingVideoPaddingAdoptionForAdgroups = E),
      (l.getUncommittedVideoPaddingAdoptionOrigin = k),
      (l.hasPendingVideoPaddingAdoption = x),
      (l.hasUncommittedVideoPaddingAdoption = $),
      (l.commitPendingVideoPaddingAdoptions = P),
      (l.settleVideoPaddingWholeRender = N),
      (l.resetVideoPaddingLateAdoptionForTesting = F));
  },
  98,
);

__d(
  "adsVideoPaddingLogger",
  [
    "AdsInterfacesLogger",
    "AdsVideoEnhancementUtils",
    "CurrentAdAccount",
    "ExecutionEnvironment",
    "performanceNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map([
        ["FULLSCREEN_VERTICAL", 0.5625],
        ["VERTICAL", 0.8],
        ["SQUARE", 1],
        ["FOUR_BY_THREE", 1.3333333333333333],
        ["FULLSCREEN_LANDSCAPE", 1.7777777777777777],
        ["SIXTEEN_BY_NINE", 1.7777777777777777],
        ["HORIZONTAL", 1.91],
      ]);
    function c(e) {
      var t = u.get(e);
      return t == null
        ? null
        : o("AdsVideoEnhancementUtils").getVideoAspectRatioBucket(t);
    }
    function d(e) {
      return {
        request_id: e.requestID,
        ad_account_id: e.adAccountID,
        video_id: e.videoID,
        endpoint: e.endpoint,
        source: e.source,
        trigger: e.trigger,
      };
    }
    var m = new Map(),
      p = new Map();
    function _(e, t) {
      return e + ":" + t;
    }
    function f(t) {
      var n,
        o = _(t.videoID, t.endpoint);
      (m.set(o, (e || (e = r("performanceNow")))()),
        p.set(o, { adAccountID: t.adAccountID, requestID: t.requestID }),
        R.set(t.videoID, t.adAccountID),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_requested",
          data:
            ((n = {}),
            (n.metadata = JSON.stringify(
              babelHelpers.extends({}, d(t), {
                n_target_aspect_ratios: t.nTargetAspectRatios,
                account_segment: t.accountSegment,
                duplication_copy_ids: t.duplicationCopyIDs,
              }),
            )),
            n),
        }));
    }
    function g(e) {
      var t, n, o, a, i, l, s;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_response",
        data:
          ((s = {}),
          (s.metadata = JSON.stringify(
            babelHelpers.extends({}, d(e), {
              attempt: e.attempt,
              answer_kind: e.answerKind,
              latency_ms: e.latencyMs,
              error_message: e.errorMessage,
              failure_type:
                (t = (n = e.failure) == null ? void 0 : n.failureType) != null
                  ? t
                  : null,
              timed_out:
                (o = (a = e.failure) == null ? void 0 : a.timedOut) != null
                  ? o
                  : null,
              timeout_ms:
                (i = (l = e.failure) == null ? void 0 : l.timeoutMs) != null
                  ? i
                  : null,
              served_from_cache: e.servedFromCache,
              variants: e.variants,
            }),
          )),
          s),
      });
    }
    function h(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_resolved",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, d(e), {
              outcome: e.outcome,
              after_timeout: e.afterTimeout,
              attempts: e.attempts,
              unresolved_aspect_ratios: e.unresolvedAspectRatios.map(c),
              total_latency_ms: e.totalLatencyMs,
            }),
          )),
          t),
      });
    }
    function y(e) {
      return e === "preview" ? "video_padding_preview" : "video_padding_whole";
    }
    function C(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_deduped",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, d(e), {
              suppressed_trigger: e.suppressedTrigger,
            }),
          )),
          t),
      });
    }
    function b(e) {
      var t,
        n = S(
          e.videoID,
          e.endpoint === "video_padding_preview" ? "preview" : "whole",
        );
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_dropped_stale",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, d(e), {
              response_video_id: e.responseVideoID,
              attempt: e.attempt,
              variant_status: e.variantStatus,
              had_playable_url: e.hadPlayableURL,
              ms_since_request: n,
              current_base_type: e.currentBaseType,
              current_base_id: e.currentBaseID,
            }),
          )),
          t),
      });
    }
    function v(e, t) {
      var n,
        o,
        a,
        i = p.get(_(e, y(t)));
      return {
        ad_account_id:
          (n =
            (o = i == null ? void 0 : i.adAccountID) != null
              ? o
              : r("CurrentAdAccount").getID()) != null
            ? n
            : null,
        request_id: (a = i == null ? void 0 : i.requestID) != null ? a : null,
      };
    }
    function S(t, n) {
      var o = m.get(_(t, y(n)));
      return o == null ? null : (e || (e = r("performanceNow")))() - o;
    }
    var R = new Map(),
      L = new Set();
    function E(e) {
      L.add(e);
    }
    function k(e) {
      for (var t of R) {
        var n,
          o,
          a = t[0],
          i = t[1];
        if (!(L.has(a) || B(a) !== "not_shown")) {
          L.add(a);
          var l = (n = S(a, "whole")) != null ? n : S(a, "preview");
          r("AdsInterfacesLogger").log({
            eventName: "ads_pac_video_padding_crop_step_never_entered",
            data:
              ((o = {}),
              (o.metadata = JSON.stringify({
                video_id: a,
                ad_account_id: i,
                recorded_by: e,
                generation_requested: !0,
                ms_since_request: l,
              })),
              o),
          });
        }
      }
    }
    var I = !1;
    function T() {
      I ||
        ((I = !0),
        (s || (s = r("ExecutionEnvironment"))).canUseDOM &&
          window.addEventListener("pagehide", function () {
            return k("page_hide");
          }));
    }
    function D() {
      (m.clear(),
        R.clear(),
        L.clear(),
        p.clear(),
        F.clear(),
        W.clear(),
        V.clear(),
        M.clear(),
        $.clear());
    }
    function x() {
      (k("next_wizard_open"), D());
    }
    var $ = new Set();
    function P(e) {
      var t,
        n = e.videoID + ":" + e.trigger;
      $.has(n) ||
        ($.add(n),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_request_skipped",
          data:
            ((t = {}),
            (t.metadata = JSON.stringify({
              ad_account_id: e.adAccountID,
              video_id: e.videoID,
              trigger: e.trigger,
              reason: e.reason,
              source_aspect_ratio_bucket: e.sourceAspectRatioBucket,
            })),
            t),
        }));
    }
    function N() {
      D();
    }
    var M = new Set();
    function w(e) {
      var t,
        n = e.videoID + ":" + e.trigger;
      M.has(n) ||
        (M.add(n),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_suppressed_for_instagram",
          data:
            ((t = {}),
            (t.metadata = JSON.stringify({
              ad_account_id: e.adAccountID,
              video_id: e.videoID,
              trigger: e.trigger,
              suppressed_exposure: e.suppressedExposure,
              had_9x16_placement: e.had9x16Placement,
            })),
            t),
        }));
    }
    var A = {
        not_shown: 0,
        saw_buffering_only: 1,
        saw_preview: 2,
        saw_whole: 3,
      },
      F = new Map();
    function O(e, t) {
      var n,
        r = (n = F.get(e)) != null ? n : "not_shown";
      A[t] > A[r] && F.set(e, t);
    }
    function B(e) {
      var t;
      return (t = F.get(e)) != null ? t : "not_shown";
    }
    var W = new Set();
    function q(e) {
      W.add(e);
    }
    function U(e) {
      return W.has(e);
    }
    var V = new Set();
    function H(e) {
      var t,
        n = e.detail,
        o = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.state === "defaulted_to_target" &&
            "whileGenerating" in e
          ) {
            var t = e.whileGenerating;
            return { while_generating: t };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.state === "buffering_shown"
          )
            return {};
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.state === "tabs_shown" &&
            "previewReady" in e &&
            "publishReady" in e &&
            "shouldDefaultOn" in e
          ) {
            var n = e.previewReady,
              r = e.publishReady,
              o = e.shouldDefaultOn;
            return { preview_ready: n, publish_ready: r, should_default_on: o };
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(n);
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_card_state",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends(
              {},
              o,
              { state: n.state },
              v(e.videoID, "whole"),
              {
                video_id: e.videoID,
                aspect_ratio: c(e.aspectRatio),
                ms_since_step_entry: e.msSinceStepEntry,
              },
            ),
          )),
          t),
      });
    }
    function G(e) {
      var t;
      (V.add(e.videoID),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_tab_clicked",
          data:
            ((t = {}),
            (t.metadata = JSON.stringify(
              babelHelpers.extends({}, v(e.videoID, "whole"), {
                video_id: e.videoID,
                aspect_ratio: c(e.aspectRatio),
                tab: e.tab,
                preview_ready: e.previewReady,
                publish_ready: e.publishReady,
              }),
            )),
            t),
        }));
    }
    function z(e) {
      var t;
      (V.add(e.videoID),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_radio_changed",
          data:
            ((t = {}),
            (t.metadata = JSON.stringify(
              babelHelpers.extends({}, v(e.videoID, "whole"), {
                video_id: e.videoID,
                aspect_ratio: c(e.aspectRatio),
                from: e.from,
                to: e.to,
                preview_ready: e.previewReady,
                publish_ready: e.publishReady,
                sticky_write: e.stickyWrite,
              }),
            )),
            t),
        }));
    }
    function j(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_preview_shown",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, v(e.videoID, e.track), {
              video_id: e.videoID,
              aspect_ratio: c(e.aspectRatio),
              track: e.track,
              ms_since_step_entry: e.msSinceStepEntry,
            }),
          )),
          t),
      });
    }
    function K(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_error_shown",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, v(e.videoID, e.failedTrack), {
              video_id: e.videoID,
              aspect_ratio: c(e.aspectRatio),
              failed_track: e.failedTrack,
              ms_since_request: e.msSinceRequest,
            }),
          )),
          t),
      });
    }
    function Q(e) {
      var t,
        n,
        o = e.videoID,
        a = o != null && V.has(o),
        i =
          e.adoptedRatios.length > 0
            ? a
              ? "user_action"
              : "default"
            : a
              ? "rejected"
              : null;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_save_outcome",
        data:
          ((n = {}),
          (n.adgroup_id = e.adgroupID),
          (n.metadata = JSON.stringify({
            video_id: e.videoID,
            afs_written: e.afsWritten,
            cfs_written: e.cfsWritten,
            enroll_status: e.enrollStatus,
            vertical_value: e.verticalValue,
            adopted_ratios: e.adoptedRatios.map(c),
            publish_video_id: e.publishVideoID,
            afs_reason_not_written: e.afsReasonNotWritten,
            cfs_reason_not_written: e.cfsReasonNotWritten,
            reason_not_written:
              (t = e.afsReasonNotWritten) != null ? t : e.cfsReasonNotWritten,
            adoption_visibility: o == null ? "not_shown" : B(o),
            should_default_on: e.shouldDefaultOn,
            adopted_via: i,
            pending_late_adoption: e.pendingLateAdoption,
          })),
          n),
      });
    }
    function X(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_whole_swapped_in",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, v(e.videoID, "whole"), {
              video_id: e.videoID,
              aspect_ratio: c(e.aspectRatio),
              ms_on_preview: e.msOnPreview,
            }),
          )),
          t),
      });
    }
    function Y(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_reverted_to_original",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify(
            babelHelpers.extends({}, v(e.videoID, e.failedTrack), {
              video_id: e.videoID,
              aspect_ratio: c(e.aspectRatio),
              failed_track: e.failedTrack,
            }),
          )),
          t),
      });
    }
    function J(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_late_adoption",
        data:
          ((t = {}),
          (t.metadata = JSON.stringify({
            video_id: e.videoID,
            adgroup_count: e.adgroupCount,
            origin: e.origin,
            trigger: e.trigger,
            commit_callsite: e.commitCallsite,
            duplication_copy_id: e.duplicationCopyID,
            adopted_via:
              e.origin === "default_on" && e.outcome === "applied"
                ? "DEFAULT_OPTED_IN_FIRST_TIME"
                : null,
            outcome: e.outcome,
            skip_reason: e.skipReason,
            stale_adgroup_count: e.staleAdgroupCount,
            adoption_visibility: e.adoptionVisibility,
            card_rendered: e.cardRendered,
            held_until_close: e.heldUntilClose,
            ms_since_save: e.msSinceSave,
          })),
          t),
      });
    }
    function Z(e) {
      var t;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_late_adoption",
        data:
          ((t = {}),
          (t.adgroup_id = e.adgroupIDs[0]),
          (t.status = e.status),
          (t.metadata = JSON.stringify({
            video_id: e.videoID,
            adgroup_count: e.adgroupIDs.length,
            outcome: "decided",
            origin: "default_on",
            trigger: e.trigger,
            account_segment: e.accountSegment,
            is_duplication_draft: e.isDuplicationDraft,
            is_opted_in: e.isOptedIn,
            adopted_via:
              e.status === "DEFAULT_ON" && e.isOptedIn
                ? "DEFAULT_OPTED_IN_FIRST_TIME"
                : null,
            skip_reason: e.skipReason,
          })),
          t),
      });
    }
    function ee(e) {
      var t,
        n,
        o = e.videoID;
      r("AdsInterfacesLogger").log({
        eventName: "ads_pac_video_padding_post_wizard_notice",
        data:
          ((n = {}),
          (n.adgroup_id = e.adgroupID),
          (n.metadata = JSON.stringify(
            babelHelpers.extends(
              {},
              o == null
                ? {
                    ad_account_id:
                      (t = r("CurrentAdAccount").getID()) != null ? t : null,
                    request_id: null,
                  }
                : v(o, "whole"),
              { video_id: o, surface: e.surface, action: e.action },
            ),
          )),
          n),
      });
    }
    function te(e) {
      var t,
        n,
        o = (t = S(e.videoID, "whole")) != null ? t : S(e.videoID, "preview");
      (L.add(e.videoID),
        r("AdsInterfacesLogger").log({
          eventName: "ads_pac_video_padding_crop_step_never_entered",
          data:
            ((n = {}),
            (n.adgroup_id = e.adgroupID),
            (n.metadata = JSON.stringify({
              video_id: e.videoID,
              recorded_by: "wizard_exit",
              source: e.uploadState === "library" ? "library" : "upload",
              upload_state: e.uploadState,
              exit_method: e.exitMethod,
              active_step: e.activeStep,
              crop_skipped: e.cropSkipped,
              generation_requested: o != null,
              ms_since_request: o,
              preview_status: e.previewStatus,
              whole_status: e.wholeStatus,
              qe_param_value: e.qeParamValue,
            })),
            n),
        }));
    }
    ((l.logVideoPaddingRequested = f),
      (l.logVideoPaddingResponse = g),
      (l.logVideoPaddingResolved = h),
      (l.getVideoPaddingEndpoint = y),
      (l.logVideoPaddingDeduped = C),
      (l.logVideoPaddingDroppedStale = b),
      (l.getMsSinceVideoPaddingRequest = S),
      (l.noteVideoPaddingCropStepEntered = E),
      (l.sweepUnofferedVideoPaddingRenders = k),
      (l.listenForVideoPaddingPageHide = T),
      (l.resetVideoPaddingSessionLogging = x),
      (l.logVideoPaddingRequestSkipped = P),
      (l.resetVideoPaddingLoggerForTesting = N),
      (l.logVideoPaddingSuppressedForInstagram = w),
      (l.noteVideoPaddingVisibility = O),
      (l.getVideoPaddingVisibility = B),
      (l.noteVideoPaddingCardRendered = q),
      (l.wasVideoPaddingCardRendered = U),
      (l.logVideoPaddingCardState = H),
      (l.logVideoPaddingTabClicked = G),
      (l.logVideoPaddingRadioChanged = z),
      (l.logVideoPaddingPreviewShown = j),
      (l.logVideoPaddingErrorShown = K),
      (l.logVideoPaddingSaveOutcome = Q),
      (l.logVideoPaddingWholeSwappedIn = X),
      (l.logVideoPaddingRevertedToOriginal = Y),
      (l.logVideoPaddingLateAdoption = J),
      (l.logVideoPaddingDefaultOnDecision = Z),
      (l.logVideoPaddingPostWizardNotice = ee),
      (l.logVideoPaddingCropStepNeverEntered = te));
  },
  98,
);

__d(
  "AdsDraftPublishRealtimeClient",
  [
    "AdAsyncRequestStatus",
    "AdDraftFragmentValidationStatus",
    "AdDraftPublishStatuses",
    "AdsAPIDraftPublishStatusPaths",
    "AdsAccountStore",
    "AdsApplicationIDs",
    "AdsCopyCopyCompletedDataActionFlux",
    "AdsDataAtom",
    "AdsDraftAppendPublishErrorDataAction",
    "AdsDraftDraftCurrentDraftLoadedDataActionFlux",
    "AdsDraftDraftDiscardedNotificationAction",
    "AdsDraftDraftFragmentBatchCreatedDataActionFlux",
    "AdsDraftDraftFragmentBatchDeletedDataAction",
    "AdsDraftDraftFragmentBatchDeletedDataActionFlux",
    "AdsDraftDraftFragmentBatchUpdatedDataActionFlux",
    "AdsDraftDraftFragmentValidatedDataAction",
    "AdsDraftDraftPublishCompletedDataActionFlux",
    "AdsDraftDraftPublishDataActionFlux",
    "AdsDraftDraftPublishFailedErrorDataActionFlux",
    "AdsDraftDraftPublishInProgressDataAction",
    "AdsDraftDraftPublishInProgressDataActionFlux",
    "AdsDraftDraftSetCurrentDraftSuccessDataActionFlux",
    "AdsDraftFragmentStore",
    "AdsDraftFragmentValidateDataManager",
    "AdsDraftFragmentValidationProvider",
    "AdsDraftPublishDataManager",
    "AdsDraftPublishDataProvider",
    "AdsDraftPublishFragmentStartedAction",
    "AdsDraftPublishPublishStartedAction",
    "AdsDraftPublishQPLUserFlowLogging",
    "AdsDraftPublishRealtimeConnection",
    "AdsDraftSelectionStore",
    "AdsPEPublishStartedActionFlux",
    "AdsPEServerImportActions",
    "FBLogger",
    "PowerEditorConfig.experimental",
    "QPLSharing",
    "adsDraftActivePublishSelector",
    "adsDraftGetAdsErrorFromDraftError",
    "adsDraftGetFragmentStatusesFromPublishResponse",
    "adsDraftIsApplicationIDPowerEditor",
    "adsMgmtLogger",
    "adsPELockedAndPublishingSelectors",
    "clearTimeout",
    "dangerouslyBypassDispatchError",
    "debounce",
    "expectationViolation",
    "filterMapKeysToArray",
    "findIterable",
    "forEachObject",
    "getByPath",
    "gkx",
    "performanceNow",
    "qex",
    "setByPath",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["error_code"],
      s = ["count"],
      u = ["error_code"],
      c = ["count", "fragment"],
      d = ["error_code"],
      m,
      p,
      _ = r("getByPath")(
        r("PowerEditorConfig.experimental"),
        ["config", "DRAFT", "PUBLISH_REALTIME_UPDATE_TIMEOUT"],
        1e3,
      ),
      f = r("getByPath")(
        r("PowerEditorConfig.experimental"),
        ["config", "DRAFT", "VALIDATION_REALTIME_UPDATE_TIMEOUT"],
        15e3,
      ),
      g = !1,
      h = !1,
      y = null,
      C = new Map(),
      b = new Map(),
      v = new Map(),
      S = {
        handleDispatch: D,
        handleAppendCompleted: z,
        handleFragmentCompleted: M,
        handleFragmentDeleted: V,
        handleFragmentStarted: j,
        handlePublishCompleted: G,
        handlePublishStarted: K,
        handleValidation: Z,
        pushWaitTimeout: _,
      };
    function R(e) {
      return (
        e === r("AdDraftPublishStatuses").PRE_PUBLISH ||
        e === r("AdDraftPublishStatuses").FAILED ||
        e === r("AdDraftPublishStatuses").SUCCEEDED
      );
    }
    function L(e, t, n) {
      n === void 0 && (n = !1);
      var o = b.get(e) === !0;
      (o
        ? n && ((o = !1), b.set(e, o))
        : ((o = t != null && R(t)), b.set(e, o)),
        o
          ? r("findIterable")(b.values(), function (e) {
              return !e;
            }) == null && te()
          : ne());
    }
    function E() {
      g || ((m || (m = r("AdsDataAtom"))).register(D), x(), $(), (g = !0));
    }
    function k() {
      (r("AdsDraftPublishRealtimeConnection").startBuffering(), (h = !0));
    }
    function I(e) {
      e.forEach(function (e) {
        var t = e.id;
        r("clearTimeout")(C.get(t));
        var n = r("setTimeout")(function () {
          var n = r("AdsDraftFragmentValidationProvider")().get(e.id);
          ((n == null ||
            n.validation_status ===
              r("AdDraftFragmentValidationStatus").NEEDS_VALIDATION) &&
            (r("AdsDraftFragmentValidateDataManager").forceValidationFor(e),
            r("FBLogger")("ads").warn(
              "No validation received. Polling on fragment %s",
              t,
            )),
            C.delete(t));
        }, f);
        C.set(t, n);
      });
    }
    function T(e) {
      (r("clearTimeout")(C.get(e)), C.delete(e));
    }
    function D(e) {
      var t,
        n = e.action;
      if (r("adsDraftIsApplicationIDPowerEditor")(n.adsApplicationID))
        switch (n.type) {
          case o("AdsDraftDraftCurrentDraftLoadedDataActionFlux").actionType: {
            r("AdsDraftPublishRealtimeConnection").subscribe(
              n.accountID,
              n.draftID,
            );
            break;
          }
          case o("AdsDraftDraftSetCurrentDraftSuccessDataActionFlux")
            .actionType:
            r("AdsDraftPublishRealtimeConnection").subscribe(
              n.accountID,
              n.draftID,
            );
            break;
          case o("AdsDraftDraftPublishInProgressDataActionFlux").actionType: {
            h &&
              n.response &&
              (r("dangerouslyBypassDispatchError")(function () {
                r("AdsDraftPublishRealtimeConnection").stopBuffering();
              }),
              (h = !1));
            break;
          }
          case r("AdsPEPublishStartedActionFlux").actionType:
            L(n.asyncRequestSetID, r("AdDraftPublishStatuses").IN_PROGRESS);
            break;
          case o("AdsDraftDraftPublishCompletedDataActionFlux").actionType:
          case o("AdsDraftDraftPublishFailedErrorDataActionFlux").actionType: {
            var a;
            if (
              ((a = n.response) == null ? void 0 : a.async_request_set_id) !=
              null
            ) {
              var i,
                l,
                s,
                u = (i = n.response) == null ? void 0 : i.async_request_set_id;
              L(
                u,
                (l = (s = n.response) == null ? void 0 : s.status) != null
                  ? l
                  : r("AdDraftPublishStatuses").FAILED,
              );
            }
            break;
          }
          case r("AdsCopyCopyCompletedDataActionFlux").actionType: {
            (m || (m = r("AdsDataAtom"))).waitFor([
              r("AdsDraftFragmentStore").getDispatchToken(),
            ]);
            var c = n.fragments.map(function (e) {
              return r("AdsDraftFragmentStore").getCached(e.id);
            });
            I(c);
            break;
          }
          case o("AdsPEServerImportActions")
            .fragmentDownloadCompletedActionType:
          case r("AdsDraftDraftFragmentBatchCreatedDataActionFlux").actionType:
          case r("AdsDraftDraftFragmentBatchUpdatedDataActionFlux").actionType:
            (n == null ? void 0 : n.shouldValidate) !== !1 && I(n.fragments);
            break;
          case r("AdsDraftDraftPublishDataActionFlux").actionType:
            (t = n.fragmentIDs) == null ||
              t.forEach(function (e) {
                return T(e);
              });
            break;
          case r("AdsDraftDraftFragmentBatchDeletedDataActionFlux").actionType:
            n.fragments.forEach(function (e, t) {
              return T(t);
            });
            break;
        }
    }
    function x() {
      var e = r("AdsAccountStore").getSelectedAccountID();
      if (e != null) {
        var t = r("AdsDraftSelectionStore").getCached(e);
        t.isDone() &&
          t.value != null &&
          r("AdsDraftPublishRealtimeConnection").subscribe(e, t.value);
      }
    }
    function $() {
      var e;
      ((e = r("AdsDraftPublishRealtimeConnection")).addListener("d", V),
        e.addListener("a", z),
        e.addListener("validation_completed", Z),
        e.addListener("validation_failed", Z),
        e.addListener("draft_discarded", ee),
        r("gkx")("22313") || P());
    }
    function P() {
      var e;
      ((e = r("AdsDraftPublishRealtimeConnection")).addListener("ps", K),
        e.addListener("c", G),
        e.addListener("fs", j),
        e.addListener("f", M));
    }
    function N(e) {
      var t = r("AdsDraftPublishDataProvider")().draftID,
        n = t !== e;
      return (
        n &&
          r("FBLogger")("ads").warn(
            "Received a push notification for draft %s, but we're currently %s! This could happen if the publish is taking place in a different session / browser tab.",
            e,
            t != null ? "publishing " + t : "not publishing",
          ),
        n
      );
    }
    function M(t, n, o) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "FRAGMENT_COMPLETED", {
        data: {
          string: {
            fragment_id: t.fragment.fragment_id,
            draft_id: o,
            error_message: t.fragment.error_message,
            ad_object_id: t.fragment.ad_object_id,
            ad_object_type: t.fragment.ad_object_type,
            source: t.fragment.source,
            status: t.fragment.status,
            action: t.fragment.action,
            www_request_id: t.fragment.www_request_id,
            opes_mid: t.fragment.opes_mid,
          },
          int: { error_code: t.fragment.error_code },
        },
      }),
        ae());
      var a = b.get(t.async_request_set_id),
        l = t.fragment.fragment_id;
      (a == null &&
        r("FBLogger")("ads").warn(
          "Received FRAGMENT_COMPLETED for %s before receiving PUBLISH_STARTED! This should not happen. Draft ID: %s",
          l,
          o,
        ),
        v.has(l) ||
          r("FBLogger")("ads").warn(
            "Received FRAGMENT_COMPLETED for %s before receiving FRAGMENT_STARTED! This should not happen. Draft ID: %s",
            l,
            o,
          ),
        v.delete(l));
      var s = N(o);
      if (s) {
        H([t.fragment], o);
        return;
      }
      var u = r("adsDraftActivePublishSelector")().value;
      if (!u) {
        r("expectationViolation")(
          "Received FRAGMENT_PUBLISHED, but publish status is missing!",
        );
        return;
      }
      var c = t.fragment.ad_object_id,
        d = r("adsDraftGetFragmentStatusesFromPublishResponse")(u);
      if (!d.length) {
        r("FBLogger")("ads").mustfix(
          "fragmentStatus data missing for a current publish of draft ID %s.publishStatus data: %s",
          o,
          JSON.stringify(u),
        );
        return;
      }
      var m = d.find(function (e) {
          return e.ad_object_id === c;
        }),
        p = t.fragment,
        _ = p.error_code,
        f = babelHelpers.objectWithoutPropertiesLoose(p, e),
        g = f;
      (_ != null && (g.error_code = _.toString()),
        m != null ? Object.assign(m, g) : c && d.push(g),
        r("setByPath")(
          u,
          r("AdsAPIDraftPublishStatusPaths").FRAGMENT_STATUSES.DATA,
          d,
        ));
      var h = babelHelpers.extends({}, u, oe(t));
      (L(t.async_request_set_id, r("AdDraftPublishStatuses").IN_PROGRESS),
        r("gkx")("11746")
          ? U.dispatch(t.async_request_set_id, o, h)
          : r("AdsDraftDraftPublishInProgressDataAction").dispatch(
              {
                adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                draftID: o,
                response: h,
              },
              {
                line: "584",
                module: "AdsDraftPublishRealtimeClient.js",
                moduleID: i.id,
              },
            ));
    }
    function w(e) {
      var t = new Map(),
        n = r("debounce")(function () {
          (r("AdsDraftDraftFragmentBatchDeletedDataAction").dispatch(
            { fragments: t, forceDelete: e },
            {
              line: "597",
              module: "AdsDraftPublishRealtimeClient.js",
              moduleID: i.id,
            },
          ),
            (t = new Map()));
        }, 100);
      return function (e) {
        (t.set(e.id, e), n());
      };
    }
    var A = w(!0),
      F = w(!1),
      O = r("getByPath")(
        r("PowerEditorConfig.experimental"),
        ["config", "DRAFT", "FRAGMENT_STARTED_DEBOUNCE_TIMEOUT"],
        250,
      );
    function B() {
      var e = new Map(),
        t = function () {
          var t = Array.from(e.values());
          ((e = new Map()),
            t.length > 0 &&
              r("AdsDraftPublishFragmentStartedAction").dispatch(
                { fragments: t },
                {
                  line: "636",
                  module: "AdsDraftPublishRealtimeClient.js",
                  moduleID: i.id,
                },
              ));
        },
        n = r("debounce")(t, O);
      return {
        cancel: function () {
          ((e = new Map()), n.reset());
        },
        dispatch: function (r) {
          (e.set(r.fragmentID, {
            adObjectErrorCode: r.adObjectErrorCode,
            adObjectID: r.adObjectID,
            adObjectType: r.adObjectType,
            fragmentID: r.fragmentID,
          }),
            n());
        },
      };
    }
    var W = B();
    function q() {
      var e = new Map(),
        t = r("debounce")(function () {
          (e.forEach(function (e) {
            r("AdsDraftDraftPublishInProgressDataAction").dispatch(
              {
                adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                draftID: e.draftID,
                response: e.response,
              },
              {
                line: "685",
                module: "AdsDraftPublishRealtimeClient.js",
                moduleID: i.id,
              },
            );
          }),
            e.clear());
        }, 250);
      return {
        cancel: function (r) {
          (e.delete(r), e.size === 0 && t.reset());
        },
        dispatch: function (r, o, a) {
          (e.set(r, { draftID: o, response: a }), t());
        },
      };
    }
    var U = q();
    function V(e) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "FRAGMENT_DELETED", {
        data: {
          string: {
            fragment_id: e.id,
            draft_id: e.ad_draft_id,
            ad_object_id: e.ad_object_id,
          },
        },
      }),
        F(e));
    }
    function H(e, t) {
      e.forEach(function (e) {
        e.status === r("AdAsyncRequestStatus").SUCCESS &&
          A({
            action: e.action,
            ad_draft_id: t,
            ad_object_id: e.ad_object_id,
            ad_object_type: e.ad_object_type,
            id: e.fragment_id,
            status: e.status,
          });
      });
    }
    function G(e, t, n) {
      var a, i;
      (b.has(e.async_request_set_id) ||
        r("FBLogger")("ads").warn(
          "Received PUBLISH_COMPLETED before receiving PUBLISH_STARTED! This should not happen. Draft ID: %s",
          n,
        ),
        ae(),
        L(e.async_request_set_id, e.status));
      var l = N(n);
      if (l) {
        var c = e.fragment_statuses;
        H(c, n);
        return;
      }
      (U.cancel(e.async_request_set_id), W.cancel());
      var d = e.count,
        m = babelHelpers.objectWithoutPropertiesLoose(e, s),
        p = o("adsPELockedAndPublishingSelectors").adsPELockedIDsSelector(),
        _ = (a = r("adsDraftActivePublishSelector")().value) != null ? a : {},
        f = m.fragment_statuses.map(function (e) {
          var t = e.error_code,
            n = babelHelpers.objectWithoutPropertiesLoose(e, u),
            r = n;
          return (t != null && (r.error_code = t.toString()), r);
        }),
        g = babelHelpers.extends(
          {},
          _,
          oe(e),
          m,
          ((i = {}), (i.fragment_statuses = { data: f }), i),
        ),
        h = r("AdsDraftPublishDataProvider")().requestMetadata;
      r("AdsDraftPublishDataManager").handlePublishCompleted(
        n,
        g,
        p,
        h.has(e.async_request_set_id.toString()),
      );
    }
    function z(e, t, n) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "APPEND_COMPLETED", {
        data: {
          int: {
            canceled_fragment_count: e.count.canceled,
            errored_fragment_count: e.count.error,
            initial_fragment_count: e.count.initial,
            in_progress_fragment_count: e.count.in_progress,
            success_fragment_count: e.count.success,
          },
        },
      }),
        !N(n) &&
          e.error &&
          r("AdsDraftAppendPublishErrorDataAction").dispatch(
            { error: r("adsDraftGetAdsErrorFromDraftError")(e.error) },
            {
              line: "836",
              module: "AdsDraftPublishRealtimeClient.js",
              moduleID: i.id,
            },
          ));
    }
    function j(e, t, n) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "FRAGMENT_STARTED", {
        data: {
          string: {
            async_request_set_id: e.async_request_set_id,
            fragment_id: e.fragment.fragment_id,
          },
          int: {
            canceled_fragment_count: e.count.canceled,
            errored_fragment_count: e.count.error,
            initial_fragment_count: e.count.initial,
            in_progress_fragment_count: e.count.in_progress,
            success_fragment_count: e.count.success,
          },
        },
      }),
        ae());
      var o = b.get(e.async_request_set_id),
        a = e.fragment.fragment_id;
      if (
        (v.set(
          a,
          e.timestamp_in_ms
            ? (p || (p = r("performanceNow")))() - e.timestamp_in_ms
            : 0,
        ),
        o == null &&
          r("FBLogger")("ads").warn(
            "Received FRAGMENT_STARTED for %s before receiving PUBLISH_STARTED! This should not happen. Draft ID: %s",
            a,
            n,
          ),
        !N(n))
      ) {
        if ((T(a), r("gkx")("11746"))) {
          W.dispatch({
            adObjectID: e.fragment.ad_object_id,
            adObjectType: e.fragment.ad_object_type,
            adObjectErrorCode: e.fragment.error_code,
            fragmentID: a,
          });
          return;
        }
        r("AdsDraftPublishFragmentStartedAction").dispatch(
          {
            fragments: [
              {
                adObjectID: e.fragment.ad_object_id,
                adObjectType: e.fragment.ad_object_type,
                adObjectErrorCode: e.fragment.error_code,
                fragmentID: a,
              },
            ],
          },
          {
            line: "899",
            module: "AdsDraftPublishRealtimeClient.js",
            moduleID: i.id,
          },
        );
      }
    }
    function K(e, t, n) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "PUBLISH_STARTED", {
        data: {
          string: { async_request_set_id: e.async_request_set_id },
          int: {
            canceled_fragment_count: e.count.canceled,
            errored_fragment_count: e.count.error,
            initial_fragment_count: e.count.initial,
            in_progress_fragment_count: e.count.in_progress,
            success_fragment_count: e.count.success,
          },
        },
      }),
        ae());
      var o = e.count,
        a = e.fragment,
        l = babelHelpers.objectWithoutPropertiesLoose(e, c),
        s = Object.keys(a).map(function (e) {
          T(e);
          var t = a[e],
            n = t.error_code,
            r = babelHelpers.objectWithoutPropertiesLoose(t, d),
            o = r;
          return (n != null && (o.error_code = n.toString()), o);
        });
      L(e.async_request_set_id, r("AdDraftPublishStatuses").IN_PROGRESS);
      var u = babelHelpers.extends({}, l, oe(e), {
        status: r("AdDraftPublishStatuses").IN_PROGRESS,
        fragment_statuses: { data: s },
      });
      r("AdsDraftPublishPublishStartedAction").dispatch(
        { draftID: n, response: u },
        {
          line: "956",
          module: "AdsDraftPublishRealtimeClient.js",
          moduleID: i.id,
        },
      );
    }
    var Q = new Map();
    function X() {
      Q.size !== 0 &&
        (r("AdsDraftDraftFragmentValidatedDataAction").dispatch(
          { fragments: Q },
          {
            line: "968",
            module: "AdsDraftPublishRealtimeClient.js",
            moduleID: i.id,
          },
        ),
        (Q = new Map()));
    }
    var Y = r("debounce")(function () {
      X();
    }, 500);
    function J() {
      var e = Y.isPending();
      (Y(), !e && r("qex")._("5883") === !0 && X());
    }
    function Z(e) {
      r("QPLSharing").emitPoint("PUBLISH_REQUEST", "VALIDATION_COMPLETED", {
        data: { string: { fragment_id: e.id, ad_object_id: e.ad_object_id } },
      });
      var t = r("AdsDraftFragmentValidationProvider")().get(e.id);
      if (
        !(
          t != null &&
          t.fragment_version.toString() !== e.fragment_version.toString()
        )
      ) {
        if (
          e.validation_status !==
          r("AdDraftFragmentValidationStatus").NEEDS_VALIDATION
        )
          T(e.id);
        else {
          var n,
            o = (n = Q.get(e.id)) != null ? n : t;
          o != null &&
            o.validation_status !==
              r("AdDraftFragmentValidationStatus").NEEDS_VALIDATION &&
            I([e]);
        }
        (Q.set(e.id, e), J());
      }
    }
    function ee(e, t, n) {
      (r("QPLSharing").emitPoint("PUBLISH_REQUEST", "DRAFT_DISCARDED", {
        data: { string: { draft_version: e.draft_version } },
      }),
        r("AdsDraftDraftDiscardedNotificationAction").dispatch(
          { draftID: n, draftVersion: e.draft_version },
          {
            line: "1045",
            module: "AdsDraftPublishRealtimeClient.js",
            moduleID: i.id,
          },
        ));
    }
    function te() {
      y != null && (r("clearTimeout")(y), (y = null));
    }
    function ne() {
      (te(), (y = r("setTimeout")(re, _)));
    }
    function re() {
      var e = r("AdsDraftPublishDataProvider")().draftID;
      r("FBLogger")("ads").warn(
        "Publish of %s might be stalled as there have not been realtime updates for a while (more details on https://fburl.com/rti/fnz52pwv). Falling back to getting status from the API directly",
        e,
      );
      var t = r("filterMapKeysToArray")(b, function (e) {
        return e === !1;
      });
      e != null &&
        (r("AdsDraftPublishDataManager").fetchAndDispatchPublishStatus(e, t),
        r("adsMgmtLogger")("realtime_publish_stalled", {}));
    }
    function oe(e) {
      if (!e || !e.count) return null;
      var t = {};
      return (
        r("forEachObject")(e.count, function (e, n) {
          t[n + "_count"] = e;
        }),
        t
      );
    }
    function ae() {
      o("AdsDraftPublishQPLUserFlowLogging").logToAllPublishUserFlows({
        bool: { has_used_gqls: !0 },
      });
    }
    ((l.__debug = S),
      (l.isPublishStatusFinished = R),
      (l.updatePublishStatus = L),
      (l.init = E),
      (l.bufferUntilPublishStatusFetched = k));
  },
  98,
);

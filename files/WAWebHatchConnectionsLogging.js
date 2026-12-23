__d(
  "WAWebHatchConnectionsLogging",
  [
    "WAWebBrokerGlobalAppState",
    "WAWebHatchConnectionsAiSession",
    "WAWebHatchLogging",
    "WAWebHatchPeerInvite",
    "WAWebUnifiedSession",
    "WAWebUserPrefsHasLoggedIn",
    "WAWebWamEnumFeatureEntryPoint",
    "WAWebWamEnumHatchActionType",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        featureEntryPoint: (e = o("WAWebWamEnumFeatureEntryPoint"))
          .FEATURE_ENTRY_POINT.SETTINGS,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CONNECTIONS_HATCH,
      },
      c = {
        featureEntryPoint: e.FEATURE_ENTRY_POINT.CHAT,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_CHAT,
      },
      d = {
        featureEntryPoint: e.FEATURE_ENTRY_POINT.INVITE_LINK,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
      },
      m = {
        connection_accept_tap: {
          actionType: (s = o("WAWebWamEnumHatchActionType")).HATCH_ACTION_TYPE
            .CONNECTION_ACCEPT_TAP,
          columns: u,
        },
        connection_card_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_CARD_IMPRESSION,
          columns: c,
        },
        connection_card_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_CARD_TAP,
          columns: c,
        },
        connection_confirm_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_CONFIRM_RESULT,
          columns: u,
        },
        connection_confirm_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_CONFIRM_TAP,
          columns: u,
        },
        connection_detail_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_DETAIL_IMPRESSION,
          columns: u,
        },
        connection_disconnect_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_DISCONNECT_RESULT,
          columns: u,
        },
        connection_disconnect_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_DISCONNECT_TAP,
          columns: u,
        },
        connection_history_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_HISTORY_IMPRESSION,
          columns: u,
        },
        connection_ignore_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_IGNORE_TAP,
          columns: u,
        },
        connection_invite_link_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_INVITE_LINK_RESULT,
          columns: d,
        },
        connection_invite_link_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_INVITE_LINK_TAP,
          columns: d,
        },
        connection_invite_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_INVITE_TAP,
          columns: u,
        },
        connection_link_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_LINK_RESULT,
          columns: u,
        },
        connection_not_them_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_NOT_THEM_TAP,
          columns: u,
        },
        connection_permission_add_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_ADD_TAP,
          columns: u,
        },
        connection_permission_edit_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_EDIT_TAP,
          columns: u,
        },
        connection_permission_remove_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_REMOVE_RESULT,
          columns: u,
        },
        connection_permission_remove_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_REMOVE_TAP,
          columns: u,
        },
        connection_permission_sheet_impression: {
          actionType:
            s.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_SHEET_IMPRESSION,
          columns: u,
        },
        connection_permissions_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_PERMISSIONS_IMPRESSION,
          columns: u,
        },
        connection_recommendation_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_RECOMMENDATION_IMPRESSION,
          columns: u,
        },
        connection_request_cancel_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_REQUEST_CANCEL_TAP,
          columns: u,
        },
        connection_request_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_REQUEST_RESULT,
          columns: u,
        },
        connection_request_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_REQUEST_TAP,
          columns: u,
        },
        connection_share_link_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTION_SHARE_LINK_TAP,
          columns: c,
        },
        connections_page_impression: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTIONS_PAGE_IMPRESSION,
          columns: u,
        },
        connections_refresh_result: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTIONS_REFRESH_RESULT,
          columns: u,
        },
        connections_refresh_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTIONS_REFRESH_TAP,
          columns: u,
        },
        connections_search_tap: {
          actionType: s.HATCH_ACTION_TYPE.CONNECTIONS_SEARCH_TAP,
          columns: u,
        },
      },
      p = { contact_request: u, pending: u, request_card: c, share_card: c },
      _ = {
        group_activity: e.FEATURE_ENTRY_POINT.GROUP_ACTIVITY,
        invite_link: e.FEATURE_ENTRY_POINT.INVITE_LINK,
        settings: e.FEATURE_ENTRY_POINT.SETTINGS,
      },
      f = {
        expired: "refused",
        failed: "failed",
        not_sent: "not_sent_on_muse",
        sent: "sent",
        stale: null,
        unreadable: "failed",
      },
      g = {
        already_paired: "already_connected",
        conflict: "conflict",
        connected: "connected",
        expired: "expired",
        failed: "failed",
        invalid: "invalid",
        no_chat: "no_chat",
        requested: "requested",
      },
      h = {
        already_paired: "already_connected",
        expired: "expired",
        failed: "failed",
        invalid: "invalid",
        posted: "posted",
      },
      y = new Set(),
      C = null,
      b = new Set(),
      v = new Set();
    function S(e, t, n) {
      B(e, t, n);
    }
    function R(e, t, n) {
      q(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .CONNECTION_INTRO_IMPRESSION,
        babelHelpers.extends({}, W(p[e], n), { aiSessionId: t, fields: {} }),
      );
    }
    function L(e, t, n, r, a) {
      q(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .CONNECTION_ACCEPT_RESULT,
        babelHelpers.extends({}, W(p[t], a), {
          aiSessionId: n,
          fields: { accept_status: e, failure_reason: $(e, r) },
        }),
      );
    }
    function E(e, t) {
      var n = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      n !== C && (y.clear(), (C = n));
      var r = t.card_type + "|" + e;
      y.has(r) ||
        !B(
          babelHelpers.extends({}, t, { action: "connection_card_impression" }),
          o(
            "WAWebHatchConnectionsAiSession",
          ).readHatchConnectionsCardAiSessionId(t.card_type, e),
        ) ||
        y.add(r);
    }
    function k(e, t, n) {
      var r = M(t),
        o = r === "no_answer" ? v : b;
      b.has(e) ||
        o.has(e) ||
        !B(
          {
            action: "connection_invite_link_result",
            failure_reason: $(r, N(t)),
            open_status: r,
          },
          n,
        ) ||
        o.add(e);
    }
    function I(e) {
      return e.kind === "stale" && e.failureClass != null
        ? "failed"
        : f[e.kind];
    }
    function T(e, t) {
      return t != null ? t : g[e];
    }
    function D(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "ok" &&
          "value" in e
        ) {
          var t = e.value;
          return g[t];
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "refused" &&
          "outcome" in e
        ) {
          var n = e.outcome;
          return g[n];
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "conflict"
        )
          return "conflict";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "gone"
        )
          return "gone";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failed"
        ) {
          var r,
            o = e;
          return (r = o.reason) != null ? r : "failed";
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function x(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "ok"
        )
          return e === "confirm" ? "confirmed" : "removed";
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "conflict"
        )
          return "conflict";
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "gone"
        )
          return "gone";
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "not_ready"
        )
          return "not_ready";
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "failed"
        ) {
          var n,
            r = t;
          return (n = r.reason) != null ? n : "failed";
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "unknown"
        )
          return "failed";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function $(e, t) {
      return e === "failed" || e === "no_answer"
        ? t != null
          ? t
          : "other"
        : null;
    }
    function P(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failed"
        ) {
          var t = e;
          return t.failureClass;
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "conflict"
        )
          return "rejected";
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "ok") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "gone")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function N(e) {
      return ((typeof e == "object" && e !== null) || typeof e == "function") &&
        e.kind === "Failure" &&
        e.reason === "TIMEOUT"
        ? "timed_out"
        : ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "Failure" &&
            e.reason === "NO_CHANNEL"
          ? "no_channel"
          : ((typeof e == "object" && e !== null) || typeof e == "function") &&
              e.kind === "Failure" &&
              e.reason === "TRANSPORT"
            ? "unreachable"
            : ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.kind === "Failure"
              ? "other"
              : ((typeof e == "object" && e !== null) ||
                    typeof e == "function") &&
                  e.kind === "Rejected"
                ? "rejected"
                : ((typeof e == "object" && e !== null) ||
                      typeof e == "function") &&
                    (e.kind === "Ok" || e.kind === "Unreadable")
                  ? "malformed"
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function M(e) {
      if (e.kind === "Failure" && e.reason === "TIMEOUT") return "no_answer";
      var t = o("WAWebHatchPeerInvite").decodeHatchPeerInviteOpenResult(e),
        n = t.outcome,
        r = t.reason;
      return n === "invalid" && r === "pending_request"
        ? "pending_request"
        : h[n];
    }
    function w(e) {
      return e === "remove_from_directory"
        ? "remove"
        : e === "stop_conversation"
          ? "stop_conversation"
          : "disconnect";
    }
    function A(e) {
      return e.kind === "ok"
        ? "done"
        : e.kind === "gone"
          ? "gone"
          : e.kind === "conflict" || e.kind === "failed"
            ? "failed"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.kind,
                );
              })();
    }
    function F(e) {
      return e.kind === "ok"
        ? "removed"
        : e.kind === "gone"
          ? "gone"
          : e.kind === "conflict" || e.kind === "failed"
            ? "failed"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e.kind,
                );
              })();
    }
    function O(e, t) {
      return e === "ok"
        ? t > 0
          ? "has_items"
          : "empty"
        : e === "failed" || e === "not_found"
          ? "error"
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    function B(e, t, n) {
      var r = m[e.action];
      return q(
        r.actionType,
        babelHelpers.extends({}, W(r.columns, n), {
          aiSessionId: t,
          fields: U(e),
        }),
      );
    }
    function W(e, t) {
      return (
        t === void 0 && (t = "settings"),
        e === u ? babelHelpers.extends({}, e, { featureEntryPoint: _[t] }) : e
      );
    }
    function q(e, t) {
      return (
        !r("WAWebBrokerGlobalAppState").isLogoutInProgress &&
        o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight() &&
        o("WAWebHatchLogging").logHatchConnectionsJourney(e, t)
      );
    }
    function U(e) {
      var t = {};
      for (var n of Object.entries(e)) {
        var r = n[0],
          o = n[1];
        r !== "action" &&
          (typeof o == "boolean" || typeof o == "string") &&
          (t[r] = o);
      }
      return t;
    }
    ((l.logHatchConnections = S),
      (l.logHatchConnectionIntro = R),
      (l.logHatchConnectionAcceptResult = L),
      (l.logHatchConnectionCardImpression = E),
      (l.logHatchConnectionInviteLinkResult = k),
      (l.hatchConnectionRequestStatus = I),
      (l.hatchConnectionAcceptStatus = T),
      (l.hatchConnectionPendingAcceptStatus = D),
      (l.hatchConnectionConfirmStatus = x),
      (l.hatchConnectionFailureReason = $),
      (l.hatchConnectionResultFailureClass = P),
      (l.hatchConnectionFailureClass = N),
      (l.hatchConnectionOpenStatus = M),
      (l.hatchConnectionDisconnectEffect = w),
      (l.hatchConnectionDisconnectStatus = A),
      (l.hatchConnectionRemoveStatus = F),
      (l.hatchConnectionHistoryListState = O));
  },
  98,
);

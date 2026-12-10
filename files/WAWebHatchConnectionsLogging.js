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
      s = {
        featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
          .FEATURE_ENTRY_POINT.SETTINGS,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CONNECTIONS_HATCH,
      },
      u = {
        featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
          .FEATURE_ENTRY_POINT.CHAT,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.MUSE_CHAT,
      },
      c = {
        featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
          .FEATURE_ENTRY_POINT.INVITE_LINK,
        hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
      },
      d = {
        connection_accept_tap: {
          actionType: (e = o("WAWebWamEnumHatchActionType")).HATCH_ACTION_TYPE
            .CONNECTION_ACCEPT_TAP,
          columns: s,
        },
        connection_card_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_CARD_IMPRESSION,
          columns: u,
        },
        connection_card_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_CARD_TAP,
          columns: u,
        },
        connection_confirm_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_CONFIRM_RESULT,
          columns: s,
        },
        connection_confirm_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_CONFIRM_TAP,
          columns: s,
        },
        connection_detail_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_DETAIL_IMPRESSION,
          columns: s,
        },
        connection_disconnect_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_DISCONNECT_RESULT,
          columns: s,
        },
        connection_disconnect_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_DISCONNECT_TAP,
          columns: s,
        },
        connection_history_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_HISTORY_IMPRESSION,
          columns: s,
        },
        connection_ignore_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_IGNORE_TAP,
          columns: s,
        },
        connection_invite_link_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_INVITE_LINK_RESULT,
          columns: c,
        },
        connection_invite_link_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_INVITE_LINK_TAP,
          columns: c,
        },
        connection_invite_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_INVITE_TAP,
          columns: s,
        },
        connection_link_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_LINK_RESULT,
          columns: s,
        },
        connection_not_them_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_NOT_THEM_TAP,
          columns: s,
        },
        connection_permission_add_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_ADD_TAP,
          columns: s,
        },
        connection_permission_edit_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_EDIT_TAP,
          columns: s,
        },
        connection_permission_remove_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_REMOVE_RESULT,
          columns: s,
        },
        connection_permission_remove_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_REMOVE_TAP,
          columns: s,
        },
        connection_permission_sheet_impression: {
          actionType:
            e.HATCH_ACTION_TYPE.CONNECTION_PERMISSION_SHEET_IMPRESSION,
          columns: s,
        },
        connection_permissions_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_PERMISSIONS_IMPRESSION,
          columns: s,
        },
        connection_recommendation_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_RECOMMENDATION_IMPRESSION,
          columns: s,
        },
        connection_request_cancel_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_REQUEST_CANCEL_TAP,
          columns: s,
        },
        connection_request_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_REQUEST_RESULT,
          columns: s,
        },
        connection_request_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_REQUEST_TAP,
          columns: s,
        },
        connection_share_link_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTION_SHARE_LINK_TAP,
          columns: u,
        },
        connections_page_impression: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTIONS_PAGE_IMPRESSION,
          columns: s,
        },
        connections_refresh_result: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTIONS_REFRESH_RESULT,
          columns: s,
        },
        connections_refresh_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTIONS_REFRESH_TAP,
          columns: s,
        },
        connections_search_tap: {
          actionType: e.HATCH_ACTION_TYPE.CONNECTIONS_SEARCH_TAP,
          columns: s,
        },
      },
      m = { pending: s, request_card: u, share_card: u },
      p = {
        expired: "refused",
        failed: "failed",
        not_sent: "not_sent_on_muse",
        sent: "sent",
        stale: null,
        unreadable: "failed",
      },
      _ = {
        already_paired: "already_connected",
        conflict: "conflict",
        connected: "connected",
        expired: "expired",
        failed: "failed",
        invalid: "invalid",
        no_chat: "no_chat",
        requested: "requested",
      },
      f = {
        already_paired: "already_connected",
        expired: "expired",
        failed: "failed",
        invalid: "invalid",
        posted: "posted",
      },
      g = new Set(),
      h = null,
      y = new Set(),
      C = new Set();
    function b(e, t) {
      M(e, t);
    }
    function v(e, t) {
      w(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .CONNECTION_INTRO_IMPRESSION,
        babelHelpers.extends({}, m[e], { aiSessionId: t, fields: {} }),
      );
    }
    function S(e, t, n) {
      w(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .CONNECTION_ACCEPT_RESULT,
        babelHelpers.extends({}, m[t], {
          aiSessionId: n,
          fields: { accept_status: e },
        }),
      );
    }
    function R(e, t) {
      var n = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      n !== h && (g.clear(), (h = n));
      var r = t.card_type + "|" + e;
      g.has(r) ||
        !M(
          babelHelpers.extends({}, t, { action: "connection_card_impression" }),
          o(
            "WAWebHatchConnectionsAiSession",
          ).readHatchConnectionsCardAiSessionId(t.card_type, e),
        ) ||
        g.add(r);
    }
    function L(e, t, n) {
      var r = D(t),
        o = r === "no_answer" ? C : y;
      y.has(e) ||
        o.has(e) ||
        !M({ action: "connection_invite_link_result", open_status: r }, n) ||
        o.add(e);
    }
    function E(e) {
      return p[e];
    }
    function k(e, t) {
      return t != null ? t : _[e];
    }
    function I(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "ok" &&
          "value" in e
        ) {
          var t = e.value;
          return _[t];
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "refused" &&
          "outcome" in e
        ) {
          var n = e.outcome;
          return _[n];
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
    function T(e, t) {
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
    function D(e) {
      if (e.kind === "Failure" && e.reason === "TIMEOUT") return "no_answer";
      var t = o("WAWebHatchPeerInvite").decodeHatchPeerInviteOpenResult(e),
        n = t.outcome,
        r = t.reason;
      return n === "invalid" && r === "pending_request"
        ? "pending_request"
        : f[n];
    }
    function x(e) {
      return e === "remove_from_directory"
        ? "remove"
        : e === "stop_conversation"
          ? "stop_conversation"
          : "disconnect";
    }
    function $(e) {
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
    function P(e) {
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
    function N(e, t) {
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
    function M(e, t) {
      var n = d[e.action];
      return w(
        n.actionType,
        babelHelpers.extends({}, n.columns, { aiSessionId: t, fields: A(e) }),
      );
    }
    function w(e, t) {
      return (
        !r("WAWebBrokerGlobalAppState").isLogoutInProgress &&
        o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight() &&
        o("WAWebHatchLogging").logHatchConnectionsJourney(e, t)
      );
    }
    function A(e) {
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
    ((l.logHatchConnections = b),
      (l.logHatchConnectionIntro = v),
      (l.logHatchConnectionAcceptResult = S),
      (l.logHatchConnectionCardImpression = R),
      (l.logHatchConnectionInviteLinkResult = L),
      (l.hatchConnectionRequestStatus = E),
      (l.hatchConnectionAcceptStatus = k),
      (l.hatchConnectionPendingAcceptStatus = I),
      (l.hatchConnectionConfirmStatus = T),
      (l.hatchConnectionOpenStatus = D),
      (l.hatchConnectionDisconnectEffect = x),
      (l.hatchConnectionDisconnectStatus = $),
      (l.hatchConnectionRemoveStatus = P),
      (l.hatchConnectionHistoryListState = N));
  },
  98,
);

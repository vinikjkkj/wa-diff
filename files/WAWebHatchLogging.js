__d(
  "WAWebHatchLogging",
  [
    "ArtifactSharedFalcoEvent",
    "WALogger",
    "WAWebHatchApprovalLoggingCard",
    "WAWebHatchFrontendGating",
    "WAWebHatchLoggingOrigin",
    "WAWebHatchPermissionsFailureReason",
    "WAWebHatchUserJourneyWamEvent",
    "WAWebThreadJourneyLogger",
    "WAWebUnifiedSession",
    "WAWebWamEnumConnectorPermissionFlow",
    "WAWebWamEnumConnectorType",
    "WAWebWamEnumFeatureEntryPoint",
    "WAWebWamEnumHatchActionType",
    "WAWebWamEnumTsSurface",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d;
    function m(e) {
      y(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .BROWSER_CARD_IMPRESSION,
        e,
        JSON.stringify({ browser_card_state: e.state }),
      );
    }
    function p(e) {
      var t = e.terminalReason,
        n = t != null && t.trim() !== "";
      y(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .BROWSER_CARD_IMPRESSION_ERROR,
        { chat: e.chat, isEligible: e.isEligible, taskID: e.taskID },
        n ? JSON.stringify({ browser_failure_reason: t }) : void 0,
      );
    }
    function _(e) {
      g(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.BROWSER_CARD_TAP,
        void 0,
        e,
      );
    }
    function f(e, t) {
      g(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .BROWSER_TAKE_CONTROL_TAP,
        e,
        t,
      );
    }
    function g(e, t, n) {
      ke(e, {
        chat: n,
        hatchUserJourneyMetadata:
          t != null ? JSON.stringify({ browser_surface: t }) : void 0,
      });
    }
    var h = new Map();
    function y(e, t, n) {
      var r,
        o = t.taskID.slice(t.taskID.lastIndexOf(":") + 1);
      if (!(!t.isEligible || o.trim() === "")) {
        var a = h.get(e);
        ((r = a) == null ? void 0 : r.has(o)) !== !0 &&
          ke(e, { chat: t.chat, hatchUserJourneyMetadata: n }) &&
          (a == null && ((a = new Set()), h.set(e, a)), a.add(o));
      }
    }
    function C(e, t) {
      try {
        ke(
          e === "surface_impression"
            ? o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                .IDEA_SURFACE_IMPRESSION
            : e === "card_tap"
              ? o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.IDEA_CARD_TAP
              : e === "task_confirm_tap"
                ? o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                    .IDEA_TASK_CONFIRM_TAP
                : e === "prompt_sent"
                  ? o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                      .IDEA_PROMPT_SENT
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })(),
          { chat: t },
        );
      } catch (e) {}
    }
    function b(e) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .REQUEST_WELCOME_MSG_SENT,
        e,
      );
    }
    function v(e) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.TAP_UNLINK_BUTTON,
        e,
      );
    }
    function S(e) {
      ke(o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.UNLINK_SUCCESS, e);
    }
    function R(e, t, n) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_BOTTOM_SHEET_IMPRESSION,
        babelHelpers.extends({}, n, { hitlIsMulti: e, hitlTypes: L(t) }),
      );
    }
    function L(e) {
      return e
        .map(function (e) {
          return e.trim() === "" ? "unknown" : e;
        })
        .join(", ");
    }
    function E(e) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_DETAIL_IMPRESSION,
        babelHelpers.extends({}, e, { hitlIsMulti: !1 }),
      );
    }
    function k(e, t) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.HITL_LEGAL_LINK_TAP,
        babelHelpers.extends({}, t, { hitlLegalLink: e }),
      );
    }
    function I(e) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_CHECKOUT_PREVIEW_TAP,
        e,
      );
    }
    function T(e, t) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_PAYMENT_DETAILS_IMPRESSION,
        babelHelpers.extends({}, t, { hitlIsMulti: !1, hitlTypes: L([e]) }),
      );
    }
    function D(e, t) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_CART_DETAILS_IMPRESSION,
        babelHelpers.extends({}, t, { hitlIsMulti: !1, hitlTypes: L([e]) }),
      );
    }
    function x(e, t) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_ORDER_SUMMARY_IMPRESSION,
        babelHelpers.extends({}, t, { hitlIsMulti: !1, hitlTypes: L([e]) }),
      );
    }
    function $(e, t) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_WALLET_PICKER_IMPRESSION,
        babelHelpers.extends({}, t, { hitlIsMulti: !1, hitlTypes: L([e]) }),
      );
    }
    function P(e, t, n) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .HITL_WALLET_CARD_SELECTED,
        babelHelpers.extends({}, n, {
          hatchUserJourneyMetadata: o(
            "WAWebHatchApprovalLoggingCard",
          ).stringifyHatchHitlMetadata(
            babelHelpers.extends(
              {},
              o("WAWebHatchApprovalLoggingCard").readHatchHitlMetadata(
                n == null ? void 0 : n.hatchUserJourneyMetadata,
              ),
              { payment_switch_result: t },
            ),
          ),
          hitlIsMulti: !1,
          hitlTypes: L([e]),
        }),
      );
    }
    function N(e, t, n) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.HITL_DECISION_TAP,
        babelHelpers.extends({}, n, {
          rawHitlAlwaysScope: t,
          rawHitlDecisionKind: e,
        }),
      );
    }
    function M(e, t, n) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE.HITL_DECISION_RESULT,
        babelHelpers.extends({}, n, {
          hatchUserJourneyMetadata: o(
            "WAWebHatchApprovalLoggingCard",
          ).stringifyHatchHitlMetadata(
            babelHelpers.extends(
              {},
              o("WAWebHatchApprovalLoggingCard").readHatchHitlMetadata(
                n == null ? void 0 : n.hatchUserJourneyMetadata,
              ),
              { decision_result: t },
            ),
          ),
          rawHitlDecisionKind: e,
        }),
      );
    }
    var w = {
        card_impression: (c = o("WAWebWamEnumHatchActionType"))
          .HATCH_ACTION_TYPE.SECURE_CREDENTIAL_CARD_IMPRESSION,
        card_tap: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_CARD_TAP,
        sheet_impression:
          c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_SHEET_IMPRESSION,
        save_tap: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_SAVE_TAP,
        cancel_tap: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_CANCEL_TAP,
        save_success: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_SAVE_SUCCESS,
        setting_page_tap:
          c.HATCH_ACTION_TYPE.SETTING_PAGE_SECURE_CREDENTIAL_TAP,
        list_impression: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_LIST_IMPRESSION,
        null_state_impression:
          c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_NULL_STATE_IMPRESSION,
        detail_impression:
          c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_DETAIL_IMPRESSION,
        edit_save_tap: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_EDIT_SAVE_TAP,
        delete_tap: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_DELETE_TAP,
        delete_confirm: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_DELETE_CONFIRM,
        delete_cancel_tap:
          c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_DELETE_CANCEL_TAP,
        delete_success: c.HATCH_ACTION_TYPE.SECURE_CREDENTIAL_DELETE_SUCCESS,
      },
      A = {
        chat: o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.CHAT,
        settings: o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT
          .SETTINGS,
      },
      F = {
        chat: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD,
        settings: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_INFO_PAGE,
      };
    function O(e, t, n) {
      ke(w[e], W(t, n));
    }
    function B(t, n, r) {
      try {
        ke(
          o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .SECURE_CREDENTIAL_SAVE_ERROR,
          babelHelpers.extends({}, W(n, r), {
            hatchUserJourneyMetadata: JSON.stringify({
              secure_credential_failure_reason: t.reason,
              secure_credential_failure_reason_raw: t.raw,
            }),
          }),
        );
      } catch (t) {
        try {
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-secure-credentials: save error logging failed",
              ])),
          );
        } catch (e) {}
      }
    }
    function W(e, t) {
      var n = {
        chat: t == null ? void 0 : t.chat,
        featureEntryPoint: A[e],
        hatchSurface: F[e],
      };
      return (
        (t == null ? void 0 : t.kind) === "custom_connector" &&
          ((n.connectorType = o(
            "WAWebWamEnumConnectorType",
          ).CONNECTOR_TYPE.CUSTOM),
          t.connectorId != null && (n.connectorId = t.connectorId)),
        n
      );
    }
    var q = {
        connect_message_impression:
          c.HATCH_ACTION_TYPE.CONNECTOR_CONNECT_MESSAGE_IMPRESSION,
        connect_message_tapped:
          c.HATCH_ACTION_TYPE.CONNECTOR_CONNECT_MESSAGE_TAPPED,
        bottom_sheet_impression:
          c.HATCH_ACTION_TYPE.CONNECTOR_BOTTOM_SHEET_IMPRESSION,
        bottom_sheet_connect_tap:
          c.HATCH_ACTION_TYPE.CONNECTOR_BOTTOM_SHEET_CONNECT_TAP,
        cancel_tap: c.HATCH_ACTION_TYPE.CONNECTOR_CANCEL_TAP,
        auth_web_start: c.HATCH_ACTION_TYPE.CONNECTOR_AUTH_WEB_START,
        auth_success: c.HATCH_ACTION_TYPE.CONNECTOR_AUTH_SUCCESS,
        auth_error: c.HATCH_ACTION_TYPE.CONNECTOR_AUTH_ERROR,
        connectors_tap: c.HATCH_ACTION_TYPE.CONNECTORS_TAP,
        connect_tap: c.HATCH_ACTION_TYPE.CONNECT_TAP,
        add_account_tap: c.HATCH_ACTION_TYPE.CONNECTOR_ADD_ACCOUNT_TAP,
        add_account_web_start:
          c.HATCH_ACTION_TYPE.CONNECTOR_ADD_ACCOUNT_WEB_START,
        add_account_success: c.HATCH_ACTION_TYPE.CONNECTOR_ADD_ACCOUNT_SUCCESS,
        add_account_error: c.HATCH_ACTION_TYPE.CONNECTOR_ADD_ACCOUNT_ERROR,
        search_tap: c.HATCH_ACTION_TYPE.CONNECTOR_SEARCH_TAP,
        search_success: c.HATCH_ACTION_TYPE.CONNECTOR_SEARCH_SUCCESS,
        permission_tap: c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_TAP,
        permission_web_start:
          c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_WEB_START,
        permission_success: c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_SUCCESS,
        permission_error: c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_ERROR,
        permission_decision_tap:
          c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_DECISION_TAP,
        permission_impression:
          c.HATCH_ACTION_TYPE.CONNECTOR_PERMISSION_IMPRESSION,
        legal_link_tap: c.HATCH_ACTION_TYPE.CONNECTOR_LEGAL_LINK_TAP,
        disconnect_tap: c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_TAP,
        disconnect_success: c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_SUCCESS,
        disconnect_error: c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_ERROR,
        disconnect_bottom_sheet_impression:
          c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_BOTTOM_SHEET_IMPRESSION,
        disconnect_confirm_tap:
          c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_CONFIRM_TAP,
        disconnect_cancel_tap:
          c.HATCH_ACTION_TYPE.CONNECTOR_DISCONNECT_CANCEL_TAP,
      },
      U = {
        web: (d = o("WAWebWamEnumConnectorType")).CONNECTOR_TYPE.WEB,
        native: d.CONNECTOR_TYPE.NATIVE,
        device: d.CONNECTOR_TYPE.DEVICE,
        custom: d.CONNECTOR_TYPE.CUSTOM,
      },
      V = {
        new_auth_needed: o("WAWebWamEnumConnectorPermissionFlow")
          .CONNECTOR_PERMISSION_FLOW.NEW_AUTH_NEEDED,
        device: o("WAWebWamEnumConnectorPermissionFlow")
          .CONNECTOR_PERMISSION_FLOW.DEVICE,
      };
    function H(e, t) {
      if (o("WAWebHatchFrontendGating").isHatchConnectorsEnabled()) {
        var n = t == null ? void 0 : t.connectorType,
          r = t == null ? void 0 : t.permissionFlow;
        ke(q[e], {
          chat: t == null ? void 0 : t.chat,
          connectorId: t == null ? void 0 : t.connectorId,
          connectorPermissionDecisionType:
            t == null ? void 0 : t.permissionDecisionType,
          connectorPermissionFlow: r != null ? V[r] : void 0,
          connectorPermissionType: t == null ? void 0 : t.permissionType,
          connectorType: n != null ? U[n] : void 0,
          featureEntryPoint:
            (t == null ? void 0 : t.featureEntryPoint) != null
              ? A[t.featureEntryPoint]
              : void 0,
          hatchUserJourneyMetadata: G(
            t == null ? void 0 : t.failure,
            t == null ? void 0 : t.entry,
          ),
        });
      }
    }
    function G(e, t) {
      if (!(e == null && t == null)) {
        var n = {};
        return (
          e != null &&
            ((n.connector_failure_reason = e.reason),
            (n.connector_failure_reason_raw =
              e.httpStatus != null ? e.reason + "." + e.httpStatus : e.reason)),
          t != null && (n.connector_entry = t),
          JSON.stringify(n)
        );
      }
    }
    var z = new Set();
    function j(e, t) {
      !o("WAWebHatchFrontendGating").isHatchConnectorsEnabled() ||
        z.has(e) ||
        (z.add(e), H("connect_message_impression", t));
    }
    var K = {
      muse_library_tap: c.HATCH_ACTION_TYPE.MUSE_LIBRARY_TAP,
      muse_library_artifact_tab_tap:
        c.HATCH_ACTION_TYPE.MUSE_LIBRARY_ARTIFACT_TAB_TAP,
      muse_library_artifact_tab_impression:
        c.HATCH_ACTION_TYPE.MUSE_LIBRARY_ARTIFACT_TAB_IMPRESSION,
      artifact_tap: c.HATCH_ACTION_TYPE.ARTIFACT_TAP,
      artifact_impression: c.HATCH_ACTION_TYPE.ARTIFACT_IMPRESSION,
      artifact_overflow_menu_tap:
        c.HATCH_ACTION_TYPE.ARTIFACT_OVERFLOW_MENU_TAP,
      artifact_download_tap: c.HATCH_ACTION_TYPE.ARTIFACT_DOWNLOAD_TAP,
      artifact_rename_tap: c.HATCH_ACTION_TYPE.ARTIFACT_RENAME_TAP,
      artifact_pin_tap: c.HATCH_ACTION_TYPE.ARTIFACT_PIN_TAP,
      artifact_delete_tap: c.HATCH_ACTION_TYPE.ARTIFACT_DELETE_TAP,
      artifact_share_tap: c.HATCH_ACTION_TYPE.ARTIFACT_SHARE_TAP,
      artifact_delete_confirm_tap:
        c.HATCH_ACTION_TYPE.ARTIFACT_DELETE_CONFIRM_TAP,
      artifact_delete_cancel_tap:
        c.HATCH_ACTION_TYPE.ARTIFACT_DELETE_CANCEL_TAP,
      artifact_deleted: c.HATCH_ACTION_TYPE.ARTIFACT_DELETED,
      artifact_publish_sheet_impression:
        c.HATCH_ACTION_TYPE.ARTIFACT_PUBLISH_SHEET_IMPRESSION,
      artifact_publish_tap: c.HATCH_ACTION_TYPE.ARTIFACT_PUBLISH_TAP,
      artifact_publish_consent_impression:
        c.HATCH_ACTION_TYPE.ARTIFACT_PUBLISH_CONSENT_IMPRESSION,
      artifact_publish_consent_tap:
        c.HATCH_ACTION_TYPE.ARTIFACT_PUBLISH_CONSENT_TAP,
      artifact_publish_consent_cancel:
        c.HATCH_ACTION_TYPE.ARTIFACT_PUBLISH_CONSENT_CANCEL,
      artifact_share_sheet_impression:
        c.HATCH_ACTION_TYPE.ARTIFACT_SHARE_SHEET_IMPRESSION,
      artifact_share_sheet_tap: c.HATCH_ACTION_TYPE.ARTIFACT_SHARE_SHEET_TAP,
      artifact_share_sheet_unpublish:
        c.HATCH_ACTION_TYPE.ARTIFACT_SHARE_SHEET_UNPUBLISH,
      artifact_forward_sheet_impression:
        c.HATCH_ACTION_TYPE.ARTIFACT_FORWARD_SHEET_IMPRESSION,
      artifact_downloaded: c.HATCH_ACTION_TYPE.ARTIFACT_DOWNLOADED,
      artifact_renamed: c.HATCH_ACTION_TYPE.ARTIFACT_RENAMED,
      artifact_pinned: c.HATCH_ACTION_TYPE.ARTIFACT_PINNED,
    };
    function Q(e, t, n) {
      ke(K[e], { chat: n, featureEntryPoint: A[t] });
    }
    function X(e) {
      r("ArtifactSharedFalcoEvent").log(function () {
        return {
          ai_session_id: o(
            "WAWebThreadJourneyLogger",
          ).ThreadJourneyLogger.getAiSessionId("hatch"),
          feature_entry_point: e,
        };
      });
    }
    function Y(e, t, n) {
      ke(
        o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
          .ARTIFACT_OVERFLOW_MENU_TAP,
        {
          chat: n,
          featureEntryPoint: A[t],
          hatchUserJourneyMetadata: JSON.stringify({ share_gate: e }),
        },
      );
    }
    function J(e, t) {
      try {
        ke(
          e.outcome === "success"
            ? o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                .SUBSCRIPTION_READ_SUCCESS
            : o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                .SUBSCRIPTION_READ_ERROR,
          {
            chat: t,
            hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_INFO_PAGE,
            hatchUserJourneyMetadata: JSON.stringify(Z(e)),
          },
        );
      } catch (e) {}
    }
    function Z(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.outcome === "success" &&
          e.isTopUpUnreadable === !0 &&
          "source" in e
        ) {
          var t = e.source;
          return {
            subscription_read_source: t,
            subscription_topup_unreadable: !0,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.outcome === "success" &&
          e.isTopUpUnreadable === !1 &&
          "source" in e
        ) {
          var n = e.source;
          return { subscription_read_source: n };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.outcome === "error" &&
          "reason" in e &&
          "source" in e
        ) {
          var r = e.reason,
            o = e.source;
          return {
            subscription_failure_reason: r,
            subscription_read_source: o,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    var ee = {
        category_tap: c.HATCH_ACTION_TYPE.PERMISSION_CATEGORY_TAP,
        default_selected: c.HATCH_ACTION_TYPE.PERMISSION_DEFAULT_SELECTED,
        granular_mode_selected:
          c.HATCH_ACTION_TYPE.GRANULAR_PERMISSION_MODE_SELECTED,
        impression: c.HATCH_ACTION_TYPE.PERMISSIONS_IMPRESSION,
        reset_confirm_tap: c.HATCH_ACTION_TYPE.PERMISSIONS_RESET_CONFIRM_TAP,
        reset_tap: c.HATCH_ACTION_TYPE.PERMISSIONS_RESET_TAP,
        update_error: c.HATCH_ACTION_TYPE.PERMISSION_UPDATE_ERROR,
      },
      te = {
        connector: "connector",
        protocol: "protocol",
        schedule: "scheduled_task",
        space: "space",
        website: "website",
      },
      ne = {
        connector_default: "connector_default",
        network_default: "web_access_default",
      };
    function re(e, t) {
      try {
        if (oe(e)) return;
        ke(ee[e.action], {
          chat: t,
          featureEntryPoint:
            e.action === "impression"
              ? o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.SETTINGS
              : void 0,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.PERMISSIONS_HATCH,
          hatchUserJourneyMetadata: ue(ae(e)),
        });
      } catch (e) {}
    }
    function oe(e) {
      return (
        e.action === "update_error" &&
        o("WAWebHatchPermissionsFailureReason").hatchPermissionsFailureReason(
          e.result,
        ) == null
      );
    }
    function ae(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "settings" in e &&
          (e.settings === null || e.settings === void 0)
        )
          return { list_state: "error" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "settings" in e
        ) {
          var t = e.settings;
          return {
            connector_default: t.connectorDefault,
            list_state: "has_items",
            web_access_default: t.networkDefault,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "default_selected" &&
          "field" in e &&
          "mode" in e
        ) {
          var n = e.field,
            r = e.mode;
          return { permission_field: ne[n], permission_mode: r };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "category_tap" &&
          "owner" in e
        ) {
          var a = e.owner;
          return { permission_owner: te[a] };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "granular_mode_selected" &&
          "mode" in e &&
          "owner" in e
        ) {
          var i = e.mode,
            l = e.owner;
          return { permission_mode: i, permission_owner: te[l] };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "reset_tap" || e.action === "reset_confirm_tap")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "update_error" &&
          "result" in e &&
          "updateType" in e
        ) {
          var s = e.result,
            u = e.updateType;
          return {
            failure_reason: o(
              "WAWebHatchPermissionsFailureReason",
            ).hatchPermissionsFailureReason(s),
            update_type: u,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    var ie = {
      delete_cancel_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_DELETE_CANCEL_TAP,
      delete_confirm_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_DELETE_CONFIRM_TAP,
      delete_error: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_DELETE_ERROR,
      delete_success: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_DELETE_SUCCESS,
      delete_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_DELETE_TAP,
      edit_in_chat_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_EDIT_IN_CHAT_TAP,
      impression: c.HATCH_ACTION_TYPE.SCHEDULED_TASKS_IMPRESSION,
      run_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_RUN_TAP,
      task_tap: c.HATCH_ACTION_TYPE.SCHEDULED_TASK_TAP,
    };
    function le(e, t) {
      try {
        ke(ie[e.action], {
          chat: t,
          featureEntryPoint:
            e.action === "impression"
              ? o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.SETTINGS
              : void 0,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE
            .SCHEDULED_TASKS_HATCH,
          hatchUserJourneyMetadata: ue(se(e)),
        });
      } catch (e) {}
    }
    function se(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "listState" in e
        ) {
          var t = e.listState;
          return { list_state: t };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "task_tap" &&
          "category" in e &&
          "runStatus" in e
        ) {
          var n = e.category,
            r = e.runStatus;
          return {
            run_status: r,
            schedule_type: n === "reminder" ? "one_time" : "recurring",
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "run_tap" &&
          "runStatus" in e
        ) {
          var o = e.runStatus;
          return { run_status: o };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "edit_in_chat_tap" ||
            e.action === "delete_tap" ||
            e.action === "delete_confirm_tap" ||
            e.action === "delete_cancel_tap" ||
            e.action === "delete_success")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "delete_error" &&
          "failureReason" in e
        ) {
          var a = e.failureReason;
          return { failure_reason: a };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function ue(e) {
      var t = Object.keys(e)
        .filter(function (t) {
          return e[t] != null;
        })
        .sort();
      return t.length === 0
        ? void 0
        : JSON.stringify(
            Object.fromEntries(
              t.map(function (t) {
                return [t, e[t]];
              }),
            ),
          );
    }
    function ce(e, t, n) {
      try {
        return ke(e, {
          chat: n,
          featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
            .FEATURE_ENTRY_POINT.CHAT,
          hatchUserJourneyMetadata: ue(t),
        });
      } catch (e) {
        return !1;
      }
    }
    var de = {
      discard_tap: c.HATCH_ACTION_TYPE.IDENTITY_DISCARD_TAP,
      document_tap: c.HATCH_ACTION_TYPE.IDENTITY_DOCUMENT_TAP,
      edit_tap: c.HATCH_ACTION_TYPE.IDENTITY_EDIT_TAP,
      impression: c.HATCH_ACTION_TYPE.IDENTITY_IMPRESSION,
      save_error: c.HATCH_ACTION_TYPE.IDENTITY_SAVE_ERROR,
      save_success: c.HATCH_ACTION_TYPE.IDENTITY_SAVE_SUCCESS,
    };
    function me(e, t) {
      try {
        if (!o("WAWebHatchFrontendGating").isHatchIdentityEnabled()) return;
        ke(de[e.action], {
          chat: t,
          featureEntryPoint:
            e.action === "impression"
              ? o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.SETTINGS
              : void 0,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.IDENTITY_HATCH,
          hatchUserJourneyMetadata: JSON.stringify(pe(e)),
        });
      } catch (e) {}
    }
    function pe(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "listState" in e
        ) {
          var t = e.listState;
          return { list_state: t };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "save_error" &&
          "document" in e &&
          "failureReason" in e
        ) {
          var n = e.document,
            r = e.failureReason;
          return { document_type: n, failure_reason: r };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "document_tap" ||
            e.action === "edit_tap" ||
            e.action === "save_success" ||
            e.action === "discard_tap") &&
          "document" in e
        ) {
          var o = e.document;
          return { document_type: o };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    var _e = {
      agent_reset_confirm_tap: c.HATCH_ACTION_TYPE.AGENT_RESET_CONFIRM_TAP,
      agent_reset_error: c.HATCH_ACTION_TYPE.AGENT_RESET_ERROR,
      agent_reset_success: c.HATCH_ACTION_TYPE.AGENT_RESET_SUCCESS,
      agent_reset_tap: c.HATCH_ACTION_TYPE.AGENT_RESET_TAP,
      ai_training_keep_confirm_tap:
        c.HATCH_ACTION_TYPE.AI_TRAINING_KEEP_CONFIRM_TAP,
      ai_training_off_confirm_tap:
        c.HATCH_ACTION_TYPE.AI_TRAINING_OFF_CONFIRM_TAP,
      ai_training_toggle_tap: c.HATCH_ACTION_TYPE.AI_TRAINING_TOGGLE_TAP,
      ai_training_update_error: c.HATCH_ACTION_TYPE.AI_TRAINING_UPDATE_ERROR,
      data_export_cancel_tap: c.HATCH_ACTION_TYPE.DATA_EXPORT_CANCEL_TAP,
      data_export_confirm_tap: c.HATCH_ACTION_TYPE.DATA_EXPORT_CONFIRM_TAP,
      data_export_error: c.HATCH_ACTION_TYPE.DATA_EXPORT_ERROR,
      data_export_success: c.HATCH_ACTION_TYPE.DATA_EXPORT_SUCCESS,
      data_export_tap: c.HATCH_ACTION_TYPE.DATA_EXPORT_TAP,
      import_file_selected: c.HATCH_ACTION_TYPE.IMPORT_FILE_SELECTED,
      import_generate_memory_tap:
        c.HATCH_ACTION_TYPE.IMPORT_GENERATE_MEMORY_TAP,
      import_memory_submit_error:
        c.HATCH_ACTION_TYPE.IMPORT_MEMORY_SUBMIT_ERROR,
      import_memory_submit_tap: c.HATCH_ACTION_TYPE.IMPORT_MEMORY_SUBMIT_TAP,
      import_memory_tap: c.HATCH_ACTION_TYPE.IMPORT_MEMORY_TAP,
      import_prompt_copy_tap: c.HATCH_ACTION_TYPE.IMPORT_PROMPT_COPY_TAP,
      import_see_full_prompt_tap:
        c.HATCH_ACTION_TYPE.IMPORT_SEE_FULL_PROMPT_TAP,
      import_upload_data_files_tap:
        c.HATCH_ACTION_TYPE.IMPORT_UPLOAD_DATA_FILES_TAP,
      import_upload_tap: c.HATCH_ACTION_TYPE.IMPORT_UPLOAD_TAP,
      impression: c.HATCH_ACTION_TYPE.DATA_CONTROLS_IMPRESSION,
    };
    function fe(e, t) {
      try {
        ke(_e[e.action], {
          chat: t,
          featureEntryPoint:
            e.action === "impression"
              ? o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.SETTINGS
              : void 0,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE
            .DATA_CONTROLS_HATCH,
          hatchUserJourneyMetadata: ue(ge(e)),
        });
      } catch (e) {}
    }
    function ge(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "trainingEnabled" in e
        ) {
          var t = e.trainingEnabled;
          return { training_enabled: t == null ? null : String(t) };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "ai_training_toggle_tap" &&
          "trainingEnabled" in e
        ) {
          var n = e.trainingEnabled;
          return { training_enabled: String(n) };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "ai_training_off_confirm_tap" ||
            e.action === "ai_training_keep_confirm_tap")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "ai_training_update_error" &&
          "failureReason" in e &&
          "trainingEnabled" in e
        ) {
          var r = e.failureReason,
            o = e.trainingEnabled;
          return { failure_reason: r, training_enabled: String(o) };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "data_export_tap" ||
            e.action === "data_export_confirm_tap" ||
            e.action === "data_export_cancel_tap")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "data_export_success"
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "data_export_error" &&
          "failureReason" in e
        ) {
          var a = e.failureReason;
          return { failure_reason: a };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "agent_reset_tap" ||
            e.action === "agent_reset_confirm_tap" ||
            e.action === "agent_reset_success")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "agent_reset_error" &&
          "failureReason" in e
        ) {
          var i = e.failureReason;
          return { failure_reason: i };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.action === "import_memory_tap" ||
            e.action === "import_generate_memory_tap" ||
            e.action === "import_prompt_copy_tap" ||
            e.action === "import_see_full_prompt_tap" ||
            e.action === "import_memory_submit_tap" ||
            e.action === "import_upload_tap" ||
            e.action === "import_file_selected" ||
            e.action === "import_upload_data_files_tap")
        )
          return {};
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "import_memory_submit_error" &&
          "failureReason" in e
        ) {
          var l = e.failureReason;
          return { failure_reason: l };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function he(e, t) {
      try {
        ke(
          o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .SETTING_PAGE_IMPRESSION,
          {
            chat: t,
            featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
              .FEATURE_ENTRY_POINT.CHAT,
            hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_INFO_PAGE,
            hatchUserJourneyMetadata: ue({ rows_shown: e.join(",") }),
          },
        );
      } catch (e) {}
    }
    var ye = {
        impression: c.HATCH_ACTION_TYPE.ACTIVITY_IMPRESSION,
        item_tap: c.HATCH_ACTION_TYPE.ACTIVITY_ITEM_TAP,
      },
      Ce = {
        complete: "complete",
        failed: "error",
        in_progress: "in_progress",
      };
    function be(e, t) {
      try {
        ke(ye[e.action], {
          chat: t,
          featureEntryPoint:
            e.action === "impression"
              ? o("WAWebWamEnumFeatureEntryPoint").FEATURE_ENTRY_POINT.SETTINGS
              : void 0,
          hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE.ACTIVITY_HATCH,
          hatchUserJourneyMetadata: ue(ve(e)),
        });
      } catch (e) {}
    }
    function ve(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "impression" &&
          "listState" in e
        ) {
          var t = e.listState;
          return { list_state: t };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.action === "item_tap" &&
          "goalState" in e
        ) {
          var n = e.goalState;
          return { item_status: n == null ? null : Ce[n] };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    var Se = new Set([
      "browser",
      "checkout",
      "connector",
      "device",
      "media",
      "network",
      "tool",
      "warning",
    ]);
    function Re(e, t) {
      try {
        e: {
          var n = e;
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.action === "impression" &&
            "listState" in n &&
            "entryPoint" in n
          ) {
            var r = n.listState,
              a = n.entryPoint;
            ke(
              o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                .APPROVAL_HISTORY_IMPRESSION,
              {
                chat: t,
                featureEntryPoint: A[a],
                hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE
                  .APPROVAL_HISTORY_HATCH,
                hatchUserJourneyMetadata: ue({ list_state: r }),
              },
            );
            break e;
          }
          if (
            ((typeof n == "object" && n !== null) || typeof n == "function") &&
            n.action === "item_tap" &&
            "record" in n
          ) {
            var i,
              l = n.record;
            ke(
              o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
                .APPROVAL_HISTORY_ITEM_TAP,
              {
                chat: t,
                hatchSurface: o("WAWebWamEnumTsSurface").TS_SURFACE
                  .APPROVAL_HISTORY_HATCH,
                hatchUserJourneyMetadata: ue({
                  approval_status: l.status,
                  approval_type:
                    l.iconKey != null && Se.has(l.iconKey) ? l.iconKey : null,
                }),
                rawHitlDecisionKind: (i = l.decision) != null ? i : void 0,
              },
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              n,
          );
        }
      } catch (e) {}
    }
    function Le(e, t) {
      try {
        var n;
        return ke(e, {
          aiSessionId: (n = t.aiSessionId) != null ? n : void 0,
          chat: t.chat,
          featureEntryPoint: t.featureEntryPoint,
          hatchSurface: t.hatchSurface,
          hatchUserJourneyMetadata: ue(t.fields),
        });
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-connections: journey row failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-connections-journey-log-failed"),
          !1
        );
      }
    }
    function Ee(e, t) {
      try {
        var n;
        ke(e, {
          approvalId: (n = t.approvalId) != null ? n : void 0,
          chat: t.chat,
          featureEntryPoint: o("WAWebWamEnumFeatureEntryPoint")
            .FEATURE_ENTRY_POINT.SETTINGS,
          hatchUserJourneyMetadata: ue(t.fields),
        });
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-wallet: journey row failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-wallet-journey-log-failed");
      }
    }
    function ke(e, t) {
      var n, r, a, i, l;
      if (!o("WAWebHatchFrontendGating").isHatchIntegrationEnabled()) return !1;
      var s = new (o("WAWebHatchUserJourneyWamEvent").HatchUserJourneyWamEvent)(
        {
          approvalId: t == null ? void 0 : t.approvalId,
          connectorId: t == null ? void 0 : t.connectorId,
          connectorPermissionDecisionType:
            t == null ? void 0 : t.connectorPermissionDecisionType,
          connectorPermissionFlow:
            t == null ? void 0 : t.connectorPermissionFlow,
          connectorPermissionType:
            t == null ? void 0 : t.connectorPermissionType,
          connectorType: t == null ? void 0 : t.connectorType,
          featureEntryPoint: t == null ? void 0 : t.featureEntryPoint,
          hatchActionType: e,
          hatchSurface: t == null ? void 0 : t.hatchSurface,
          hatchUserJourneyMetadata:
            t == null ? void 0 : t.hatchUserJourneyMetadata,
          hitlIsMulti: t == null ? void 0 : t.hitlIsMulti,
          hitlLegalLink: t == null ? void 0 : t.hitlLegalLink,
          hitlTypes: t == null ? void 0 : t.hitlTypes,
          rawHitlAlwaysScope: t == null ? void 0 : t.rawHitlAlwaysScope,
          rawHitlDecisionKind: t == null ? void 0 : t.rawHitlDecisionKind,
          unifiedSessionId:
            (n =
              (r = t == null ? void 0 : t.unifiedSessionId) != null
                ? r
                : o(
                    "WAWebUnifiedSession",
                  ).UnifiedSessionManager.getSessionId()) != null
              ? n
              : void 0,
          aiSessionId:
            (a =
              (i = t == null ? void 0 : t.aiSessionId) != null
                ? i
                : o(
                    "WAWebThreadJourneyLogger",
                  ).ThreadJourneyLogger.getAiSessionId("hatch")) != null
              ? a
              : void 0,
          rawBotEntryPoint:
            (l = t == null ? void 0 : t.rawBotEntryPoint) != null
              ? l
              : o("WAWebHatchLoggingOrigin").getRawBotEntryPoint({
                  botEntryPointOverride: t == null ? void 0 : t.botEntryPoint,
                  chat: t == null ? void 0 : t.chat,
                }),
        },
      );
      return (s.commit(), !0);
    }
    ((l.logHatchBrowserCardImpression = m),
      (l.logHatchBrowserCardImpressionError = p),
      (l.logHatchBrowserCardTap = _),
      (l.logHatchBrowserTakeControlTap = f),
      (l.logHatchBrowserActionType = g),
      (l.logHatchIdeaAction = C),
      (l.logHatchRequestWelcomeMsgSent = b),
      (l.logHatchTapUnlinkButton = v),
      (l.logHatchUnlinkSuccess = S),
      (l.logHatchHitlBottomSheetImpression = R),
      (l.logHatchHitlDetailImpression = E),
      (l.logHatchHitlLegalLinkTap = k),
      (l.logHatchHitlCheckoutPreviewTap = I),
      (l.logHatchHitlPaymentDetailsImpression = T),
      (l.logHatchHitlCartDetailsImpression = D),
      (l.logHatchHitlOrderSummaryImpression = x),
      (l.logHatchHitlWalletPickerImpression = $),
      (l.logHatchHitlWalletCardSelected = P),
      (l.logHatchHitlDecisionTap = N),
      (l.logHatchHitlDecisionResult = M),
      (l.logHatchSecureCredential = O),
      (l.logHatchSecureCredentialSaveError = B),
      (l.logHatchConnector = H),
      (l.logHatchConnectorCardImpression = j),
      (l.logHatchArtifact = Q),
      (l.logHatchArtifactShared = X),
      (l.logHatchArtifactMenuOpened = Y),
      (l.logHatchSubscriptionRead = J),
      (l.logHatchPermission = re),
      (l.logHatchScheduledTasks = le),
      (l.logHatchShoppingJourney = ce),
      (l.logHatchIdentity = me),
      (l.logHatchDataControls = fe),
      (l.logHatchSettingPageImpression = he),
      (l.logHatchActivity = be),
      (l.logHatchApprovalHistory = Re),
      (l.logHatchConnectionsJourney = Le),
      (l.logHatchWalletJourney = Ee));
  },
  98,
);

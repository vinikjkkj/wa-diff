__d(
  "WAWebGroupMembershipFormFalcoLogger",
  [
    "GroupMembershipFormUserJourneyFalcoEvent",
    "WAWebFalcoCanonicalAppVersion",
    "WAWebFalcoCanonicalMdId",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupMembershipFormDevStore",
    "WAWebGroupMembershipFormGating",
    "WAWebGroupMembershipFormRequesterSessionStore",
    "WAWebGroupMembershipFormTypes",
    "WAWebPonyfillsCryptoRandomUUID",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = null;
      return {
        log: function (a) {
          var r = m(a);
          (d() &&
            (n == null &&
              (n = o(
                "WAWebGroupMembershipFormRequesterSessionStore",
              ).getGroupMembershipFormRequesterSessionId(e)),
            c(r, n, t, null)),
            a.type === "form_submitted" &&
              n != null &&
              ((n = null),
              o(
                "WAWebGroupMembershipFormRequesterSessionStore",
              ).endGroupMembershipFormRequesterSession(e)));
        },
      };
    }
    function s(e, t, n) {
      var a = null;
      return {
        log: function (l) {
          var i = p(l, n);
          d() &&
            (a == null && (a = r("WAWebPonyfillsCryptoRandomUUID")()),
            c(
              i,
              a,
              t,
              o("WAWebGroupJoinRequestMetricUtils").getSanitizedJid(e),
            ));
        },
      };
    }
    function u(e) {
      return { questionCount: e.questions.length, memberTagPrompt: f(e) };
    }
    function c(e, t, n, o) {
      r("GroupMembershipFormUserJourneyFalcoEvent").log(function () {
        var a = r("WAWebFalcoCanonicalMdId")();
        return babelHelpers.extends({}, e, {
          membership_form_session_id: t,
          entry_point: n != null ? n : void 0,
          group_id: o != null && o !== "" ? o : void 0,
          app_version: r("WAWebFalcoCanonicalAppVersion")(),
          md_id: a != null ? String(a) : void 0,
        });
      });
    }
    function d() {
      return (
        !o("WAWebGroupMembershipFormDevStore").isGMFDevMode() &&
        o(
          "WAWebGroupMembershipFormGating",
        ).isGroupMembershipFormLoggingEnabled()
      );
    }
    function m(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_shown" &&
          "shape" in e
        ) {
          var t = e.shape;
          return babelHelpers.extends(
            { group_membership_form_action_type: "requester_form_displayed" },
            _(t),
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_submitted"
        )
          return {
            group_membership_form_action_type: "requester_form_submitted",
            is_successful: !0,
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_submit_failed" &&
          "failure" in e
        ) {
          var n = e.failure;
          return {
            group_membership_form_action_type: "requester_form_submitted",
            is_successful: !1,
            failure_reason: h(n),
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_abandoned"
        )
          return {
            group_membership_form_action_type: "requester_form_abandoned",
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "update_prompt_shown" &&
          "reason" in e
        ) {
          var r = e.reason;
          return {
            group_membership_form_action_type:
              "requester_update_prompt_displayed",
            unsupported_reason: r,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "update_prompt_tapped" &&
          "reason" in e
        ) {
          var o = e.reason;
          return {
            group_membership_form_action_type: "requester_update_prompt_tapped",
            unsupported_reason: o,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function p(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "editor_opened"
        )
          return babelHelpers.extends(
            { group_membership_form_action_type: "admin_editor_displayed" },
            g(t),
          );
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "editor_abandoned" &&
          "hasUnsavedChanges" in e
        ) {
          var n = e.hasUnsavedChanges;
          return {
            group_membership_form_action_type: "admin_editor_abandoned",
            has_unsaved_changes: n,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_saved" &&
          "shape" in e
        ) {
          var r = e.shape;
          return babelHelpers.extends(
            { group_membership_form_action_type: "admin_form_saved" },
            g(t),
            { is_successful: !0 },
            _(r),
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_save_failed" &&
          "failure" in e
        ) {
          var o = e.failure;
          return babelHelpers.extends(
            { group_membership_form_action_type: "admin_form_saved" },
            g(t),
            { is_successful: !1, failure_reason: o },
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_deleted"
        )
          return {
            group_membership_form_action_type: "admin_form_deleted",
            is_successful: !0,
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "form_delete_failed" &&
          "failure" in e
        ) {
          var a = e.failure;
          return {
            group_membership_form_action_type: "admin_form_deleted",
            is_successful: !1,
            failure_reason: a,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "setup_tip_shown"
        )
          return {
            group_membership_form_action_type: "admin_setup_tip_displayed",
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "answers_opened"
        )
          return {
            group_membership_form_action_type: "admin_answers_displayed",
          };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "answers_result" &&
          "state" in e
        ) {
          var i = e.state;
          return {
            group_membership_form_action_type: "admin_answers_result",
            answers_state: i,
          };
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function _(e) {
      return {
        membership_form_question_count: String(e.questionCount),
        membership_form_member_tag_prompt: e.memberTagPrompt,
      };
    }
    function f(e) {
      var t;
      return o(
        "WAWebGroupMembershipFormTypes",
      ).requiresGroupMembershipFormMemberTag(e)
        ? ((t = e.memberTagPrompt) != null ? t : "").trim() === ""
          ? "default_label"
          : "custom"
        : "none";
    }
    function g(e) {
      return e == null ? {} : { save_type: e ? "update" : "create" };
    }
    function h(e) {
      return e === "too_large" || e === "empty_form" ? "unknown" : e;
    }
    ((l.createGroupMembershipFormRequesterLogger = e),
      (l.createGroupMembershipFormAdminLogger = s),
      (l.getGroupMembershipFormLogShape = u));
  },
  98,
);

__d(
  "WAWebGroupMembershipFormGating",
  [
    "WAWebABProps",
    "WAWebGroupRootKeyGatingUtils",
    "WAWebUserPrefsStore",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = s(e, "string");
      return typeof t == "symbol" ? t : t + "";
    }
    function s(e, t) {
      if (typeof e != "object" || !e) return e;
      var n =
        e[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n !== void 0) {
        var r = n.call(e, t || "default");
        if (typeof r != "object") return r;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t === "string" ? String : Number)(e);
    }
    var u = [
        "group_membership_form_join_enabled",
        "group_membership_form_max_questions",
        "group_membership_form_on_group_creation_enabled",
        "group_membership_form_question_max_length",
        "mex_group_get_group_info_by_invite_code",
        "mex_group_get_linked_group_info_enabled",
        "groups_mex_fetch_membership_approval_requests_enabled",
      ],
      c = "WAWebGMFPlaceholderABPropOverrides",
      d = 1;
    function m() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_setting_enabled",
      );
    }
    function p() {
      var e;
      return (e = $("group_membership_form_join_enabled")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "group_membership_form_join_enabled",
          );
    }
    function _() {
      var e;
      return (
        m() &&
        ((e = $("group_membership_form_on_group_creation_enabled")) != null
          ? e
          : o("WAWebABProps").getABPropConfigValue(
              "group_membership_form_on_group_creation_enabled",
            ))
      );
    }
    function f() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_review_enabled",
      );
    }
    function g() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_gem_enabled",
      );
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_logging_enabled",
      );
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_drop_answers_on_invalid_reporting_token",
      );
    }
    function C() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_key_fingerprint_send_enabled",
      );
    }
    function b() {
      return (
        o("WAWebGroupRootKeyGatingUtils").isGroupRootKeyEnabled() && g() && C()
      );
    }
    function v() {
      var e,
        t =
          (e = P("group_membership_form_max_questions")) != null
            ? e
            : o("WAWebABProps").getABPropConfigValue(
                "group_membership_form_max_questions",
              );
      return Math.max(d, Math.floor(t));
    }
    function S() {
      var e;
      return Math.floor(
        (e = P("group_membership_form_question_max_length")) != null
          ? e
          : o("WAWebABProps").getABPropConfigValue(
              "group_membership_form_question_max_length",
            ),
      );
    }
    function R() {
      return o("WAWebABProps").getABPropConfigValue("mex_group_join");
    }
    function L() {
      return o("WAWebABProps").getABPropConfigValue("mex_groups_create_group");
    }
    function E() {
      var e;
      return (e = $("mex_group_get_group_info_by_invite_code")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "mex_group_get_group_info_by_invite_code",
          );
    }
    function k() {
      return o("WAWebABProps").getABPropConfigValue(
        "mex_group_get_group_info_by_add_request",
      );
    }
    function I() {
      var e;
      return (e = $("mex_group_get_linked_group_info_enabled")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "mex_group_get_linked_group_info_enabled",
          );
    }
    function T() {
      var e;
      return (e = $("groups_mex_fetch_membership_approval_requests_enabled")) !=
        null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "groups_mex_fetch_membership_approval_requests_enabled",
          );
    }
    function D(t, n) {
      var o;
      if (N()) {
        var a = M(),
          i = a[t],
          l = babelHelpers.objectWithoutPropertiesLoose(a, [t].map(e)),
          s =
            n == null
              ? l
              : babelHelpers.extends({}, l, ((o = {}), (o[t] = n), o));
        r("WAWebUserPrefsStore").set(c, Object.keys(s).length === 0 ? null : s);
      }
    }
    function x() {
      return N() ? M() : {};
    }
    function $(e) {
      var t = x()[e];
      return typeof t == "boolean" ? t : null;
    }
    function P(e) {
      var t = x()[e];
      return typeof t == "number" && Number.isFinite(t) ? t : null;
    }
    function N() {
      return !r("gkx")("26258") || r("gkx")("16539");
    }
    function M() {
      var e = r("WAWebUserPrefsStore").get(c);
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      return (
        u.forEach(function (n) {
          var r = e[n];
          (typeof r == "boolean" || typeof r == "number") && (t[n] = r);
        }),
        t
      );
    }
    ((l.isGroupMembershipFormSettingEnabled = m),
      (l.isGroupMembershipFormJoinEnabled = p),
      (l.isGroupMembershipFormOnGroupCreationEnabled = _),
      (l.isGroupMembershipFormReviewEnabled = f),
      (l.isGroupMembershipFormGemEnabled = g),
      (l.isGroupMembershipFormLoggingEnabled = h),
      (l.shouldDropAnswersOnInvalidReportingToken = y),
      (l.isGroupMembershipFormKeyFingerprintSendEnabled = C),
      (l.isPostJoinVerificationEnabled = b),
      (l.getGroupMembershipFormMaxQuestions = v),
      (l.getGroupMembershipFormQuestionMaxLength = S),
      (l.isMexGroupJoinEnabled = R),
      (l.isMexGroupCreateEnabled = L),
      (l.isMexGroupInviteInfoEnabled = E),
      (l.isMexGroupAddRequestInfoEnabled = k),
      (l.isMexLinkedGroupInfoEnabled = I),
      (l.isMexMembershipApprovalRequestsEnabled = T),
      (l.updateGroupMembershipFormPlaceholderOverride = D),
      (l.getGroupMembershipFormPlaceholderOverrides = x));
  },
  98,
);

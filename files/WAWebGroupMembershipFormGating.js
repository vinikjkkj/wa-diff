__d(
  "WAWebGroupMembershipFormGating",
  ["WAWebABProps", "WAWebUserPrefsStore", "gkx"],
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
      return (e = D("group_membership_form_join_enabled")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "group_membership_form_join_enabled",
          );
    }
    function _() {
      var e;
      return (
        m() &&
        ((e = D("group_membership_form_on_group_creation_enabled")) != null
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
      return o("WAWebABProps").getABPropConfigValue("group_enc_key_enabled");
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_gem_enabled",
      );
    }
    function y() {
      return o("WAWebABProps").getABPropConfigValue(
        "group_membership_form_logging_enabled",
      );
    }
    function C() {
      var e,
        t =
          (e = x("group_membership_form_max_questions")) != null
            ? e
            : o("WAWebABProps").getABPropConfigValue(
                "group_membership_form_max_questions",
              );
      return Math.max(d, Math.floor(t));
    }
    function b() {
      var e;
      return Math.floor(
        (e = x("group_membership_form_question_max_length")) != null
          ? e
          : o("WAWebABProps").getABPropConfigValue(
              "group_membership_form_question_max_length",
            ),
      );
    }
    function v() {
      return o("WAWebABProps").getABPropConfigValue("mex_group_join");
    }
    function S() {
      return o("WAWebABProps").getABPropConfigValue("mex_groups_create_group");
    }
    function R() {
      var e;
      return (e = D("mex_group_get_group_info_by_invite_code")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "mex_group_get_group_info_by_invite_code",
          );
    }
    function L() {
      return o("WAWebABProps").getABPropConfigValue(
        "mex_group_get_group_info_by_add_request",
      );
    }
    function E() {
      var e;
      return (e = D("mex_group_get_linked_group_info_enabled")) != null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "mex_group_get_linked_group_info_enabled",
          );
    }
    function k() {
      var e;
      return (e = D("groups_mex_fetch_membership_approval_requests_enabled")) !=
        null
        ? e
        : o("WAWebABProps").getABPropConfigValue(
            "groups_mex_fetch_membership_approval_requests_enabled",
          );
    }
    function I(t, n) {
      var o;
      if ($()) {
        var a = P(),
          i = a[t],
          l = babelHelpers.objectWithoutPropertiesLoose(a, [t].map(e)),
          s =
            n == null
              ? l
              : babelHelpers.extends({}, l, ((o = {}), (o[t] = n), o));
        r("WAWebUserPrefsStore").set(c, Object.keys(s).length === 0 ? null : s);
      }
    }
    function T() {
      return $() ? P() : {};
    }
    function D(e) {
      var t = T()[e];
      return typeof t == "boolean" ? t : null;
    }
    function x(e) {
      var t = T()[e];
      return typeof t == "number" && Number.isFinite(t) ? t : null;
    }
    function $() {
      return !r("gkx")("26258") || r("gkx")("16539");
    }
    function P() {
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
      (l.isGroupEncKeyEnabled = g),
      (l.isGroupMembershipFormGemEnabled = h),
      (l.isGroupMembershipFormLoggingEnabled = y),
      (l.getGroupMembershipFormMaxQuestions = C),
      (l.getGroupMembershipFormQuestionMaxLength = b),
      (l.isMexGroupJoinEnabled = v),
      (l.isMexGroupCreateEnabled = S),
      (l.isMexGroupInviteInfoEnabled = R),
      (l.isMexGroupAddRequestInfoEnabled = L),
      (l.isMexLinkedGroupInfoEnabled = E),
      (l.isMexMembershipApprovalRequestsEnabled = k),
      (l.updateGroupMembershipFormPlaceholderOverride = I),
      (l.getGroupMembershipFormPlaceholderOverrides = T));
  },
  98,
);

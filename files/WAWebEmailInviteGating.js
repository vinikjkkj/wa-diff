__d(
  "WAWebEmailInviteGating",
  [
    "WAWebABProps",
    "WAWebEmailInviteM3Gating",
    "WAWebGroupType",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["canSendEmailInvites"];
    function s() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_email_invites_group_info",
      );
    }
    function u() {
      return !o("WAWebWorkFeature").isWork() && s();
    }
    function c(t) {
      var n = t.canSendEmailInvites,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return f(r) && s() && (!d() || n);
    }
    function d() {
      return o("WAWebEmailInviteM3Gating").isEmailInviteServerSendEnabled();
    }
    function m(e, t) {
      return e === o("WAWebGroupType").GroupType.DEFAULT && t !== !0;
    }
    function p() {
      return o("WAWebEmailInviteM3Gating").isEmailInviteM3Enabled();
    }
    function _(e, t) {
      var n;
      ((n = e.groupMetadata) == null ? void 0 : n.participants.iAmAdmin()) ===
        !0 && t();
    }
    function f(e) {
      var t = e.iAmAdmin,
        n = e.isInviteLinkRestricted,
        r = e.isSupportGroup;
      return t && !r && !n;
    }
    ((l.isEmailInviteEntryPointEnabled = s),
      (l.isInviteFriendByEmailEnabled = u),
      (l.isInviteByEmailEnabled = c),
      (l.isEmailInviteServerSendEnabled = d),
      (l.isPrivateEmailInviteGroup = m),
      (l.isEmailInviteM3Enabled = p),
      (l.runIfGroupEmailInviteAdmin = _),
      (l.hasGroupEmailInvitePermission = f));
  },
  98,
);

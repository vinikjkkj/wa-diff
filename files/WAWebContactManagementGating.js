__d(
  "WAWebContactManagementGating",
  [
    "WAWebABProps",
    "WAWebContactSaveEligibility",
    "WAWebPrimaryFeatures",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return s() && u();
    }
    function s() {
      return !o("WAWebWorkFeature").isWork();
    }
    function u() {
      return o("WAWebPrimaryFeatures").primaryFeatureEnabled(
        "companion_contact_change_enabled",
      );
    }
    function c() {
      return (
        e() &&
        o("WAWebABProps").getABPropConfigValue("web_group_bulk_add_contact")
      );
    }
    function d() {
      return e();
    }
    function m() {
      return e();
    }
    function p() {
      return e();
    }
    function _() {
      return e();
    }
    function f() {
      return e();
    }
    function g() {
      return e();
    }
    function h() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_phone_number_link_add_contact",
      );
    }
    function y(e, t, n) {
      return o("WAWebContactSaveEligibility").canSaveContact(e) && !t && n;
    }
    function C() {
      var e = Number.parseInt(
        o("WAWebABProps").getABPropConfigValue(
          "native_contact_companion_nux_learn_more_article_id",
        ),
        10,
      );
      return (Number.isNaN(e) && (e = 0x43bafc6a5bf34), e);
    }
    ((l.contactManagementEnabled = e),
      (l.contactManagementSupported = s),
      (l.bulkAddContactGroupInfoEnabled = c),
      (l.addContactChatHeaderEnabled = d),
      (l.addContactChatListEnabled = m),
      (l.addContactGroupMemberEnabled = p),
      (l.addContactFMXCardEnabled = _),
      (l.addContactNewChatDrawerEnabled = f),
      (l.addContactPhoneNumberLinkEnabled = g),
      (l.addContactPhoneNumberLinkABPropEnabled = h),
      (l.shouldShowAddContactButton = y),
      (l.getNativeContactLearnMoreArticleId = C));
  },
  98,
);

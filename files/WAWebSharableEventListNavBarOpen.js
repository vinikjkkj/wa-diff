__d(
  "WAWebSharableEventListNavBarOpen",
  [],
  function (t, n, r, o, a, i) {
    var e = null;
    function l() {
      e = "nav_bar";
    }
    function s() {
      e = "chat_list_banner";
    }
    function u() {
      e = "onboarding_nux";
    }
    function c() {
      e = "canceled_notification";
    }
    function d() {
      e === "nav_bar" && (e = null);
    }
    function m() {
      var t = e;
      return ((e = null), t);
    }
    ((i.noteSharableEventListOpeningFromNavBar = l),
      (i.noteSharableEventListOpeningFromChatListBanner = s),
      (i.noteSharableEventListOpeningFromOnboardingNux = u),
      (i.noteSharableEventListOpeningFromCanceledNotification = c),
      (i.clearSharableEventListOpeningFromNavBar = d),
      (i.consumeSharableEventListOpeningSource = m));
  },
  66,
);

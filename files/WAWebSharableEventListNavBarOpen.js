__d(
  "WAWebSharableEventListNavBarOpen",
  [],
  function (t, n, r, o, a, i) {
    var e = null;
    function l() {
      e = "nav_bar";
    }
    function s() {
      e = "onboarding_nux";
    }
    function u() {
      e = "canceled_notification";
    }
    function c() {
      e === "nav_bar" && (e = null);
    }
    function d() {
      var t = e;
      return ((e = null), t);
    }
    ((i.noteSharableEventListOpeningFromNavBar = l),
      (i.noteSharableEventListOpeningFromOnboardingNux = s),
      (i.noteSharableEventListOpeningFromCanceledNotification = u),
      (i.clearSharableEventListOpeningFromNavBar = c),
      (i.consumeSharableEventListOpeningSource = d));
  },
  66,
);

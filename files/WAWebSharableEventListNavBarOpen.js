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
      e === "nav_bar" && (e = null);
    }
    function c() {
      var t = e;
      return ((e = null), t);
    }
    ((i.noteSharableEventListOpeningFromNavBar = l),
      (i.noteSharableEventListOpeningFromOnboardingNux = s),
      (i.clearSharableEventListOpeningFromNavBar = u),
      (i.consumeSharableEventListOpeningSource = c));
  },
  66,
);

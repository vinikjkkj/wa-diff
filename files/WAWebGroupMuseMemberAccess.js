__d(
  "WAWebGroupMuseMemberAccess",
  ["WAWebGroupMuseMemberEligibility", "WAWebGroupMuseMemberGating"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebGroupMuseMemberGating").isGroupMuseMemberAccessEnabled() && u()
      );
    }
    function s() {
      return (
        o(
          "WAWebGroupMuseMemberGating",
        ).isGroupMuseMemberAccessEnabledWithoutExposure() && u()
      );
    }
    function u() {
      return (
        o("WAWebGroupMuseMemberEligibility").isParentManagedAccount() === !1
      );
    }
    ((l.isGroupMuseMemberAccessOpen = e),
      (l.isGroupMuseMemberAccessOpenWithoutExposure = s));
  },
  98,
);

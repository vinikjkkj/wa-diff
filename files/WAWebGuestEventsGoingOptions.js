__d(
  "WAWebGuestEventsGoingOptions",
  ["WAWebGuestEventsStrings.react"],
  function (t, n, r, o, a, i, l) {
    var e = 9;
    function s(t, n, r) {
      var a = Math.max(0, Math.min(t != null ? t : 0, e)),
        i = Array.from({ length: a + 1 }, function (e, t) {
          return t;
        }),
        l = c(n, r);
      return (
        l > a && i.push(l),
        i.map(function (e) {
          var t = e === 0 ? "going" : "going_with_guest";
          return {
            selection: t,
            extraGuestCount: e,
            label:
              e > 0 && (a > 1 || e > a)
                ? o("WAWebGuestEventsStrings.react").getGoingWithGuestsLabel(e)
                : o("WAWebGuestEventsStrings.react").getGuestEventsRsvpLabel(t),
            key: e > 1 ? t + "_" + e : t,
            isSelected: u(t, e, n, l),
          };
        })
      );
    }
    function u(e, t, n, r) {
      return e === n && (e !== "going_with_guest" || t === c(n, r));
    }
    function c(e, t) {
      return e === "going_with_guest" ? Math.max(1, t != null ? t : 1) : 0;
    }
    ((l.GUEST_EVENTS_MAX_ADDITIONAL_GUESTS = e),
      (l.getGoingOptions = s),
      (l.isGoingOptionSelected = u),
      (l.getSavedExtraGuestCount = c));
  },
  98,
);

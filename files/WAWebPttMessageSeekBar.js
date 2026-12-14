__d(
  "WAWebPttMessageSeekBar",
  ["fbt", "WAWebClock", "WAWebMessageSmoothRangeInput", "react"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      var t =
        o("WAWebClock").Clock.durationStr(e.currentTime) +
        " / " +
        o("WAWebClock").Clock.durationStr(e.duration);
      return u.jsx(o("WAWebMessageSmoothRangeInput").SmoothRangeInput, {
        ariaLabel: s._(/*BTDS*/ ""),
        value: e.currentTime,
        valueText: t,
        min: 0,
        max: e.duration,
        smallSkip: 1,
        largeSkip: 10,
        onChange: e.onSeek,
        onCommit: e.onCommit,
        disabled: e.disabled,
        testid: e.testid,
        theme: d(e),
      });
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d(e) {
      return e.appearance === "neutral"
        ? o("WAWebMessageSmoothRangeInput").SmoothRangeInputTheme.NEUTRAL
        : m(e);
    }
    function m(e) {
      var t = e.outgoing,
        n = e.played;
      return (function (e) {
        if (Array.isArray(e) && e.length === 2 && e[0] === !0 && e[1] === !0)
          return o("WAWebMessageSmoothRangeInput").SmoothRangeInputTheme
            .AUDIO_OUTGOING_PLAYED;
        if (Array.isArray(e) && e.length === 2 && e[0] === !0 && e[1] === !1)
          return o("WAWebMessageSmoothRangeInput").SmoothRangeInputTheme
            .AUDIO_OUTGOING_UNPLAYED;
        if (Array.isArray(e) && e.length === 2 && e[0] === !1 && e[1] === !0)
          return o("WAWebMessageSmoothRangeInput").SmoothRangeInputTheme
            .AUDIO_INCOMING_PLAYED;
        if (Array.isArray(e) && e.length === 2 && e[0] === !1 && e[1] === !1)
          return o("WAWebMessageSmoothRangeInput").SmoothRangeInputTheme
            .AUDIO_INCOMING_UNPLAYED;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })([t, n]);
    }
    l.default = c;
  },
  226,
);

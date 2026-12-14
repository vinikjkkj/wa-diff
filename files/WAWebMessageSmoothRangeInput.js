__d(
  "WAWebMessageSmoothRangeInput",
  [
    "$InternalEnum",
    "WAWebMessageSmoothRangeInput.stylex",
    "WAWebPttComposerRangeInput.react",
    "clamp",
    "react",
    "stylex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useCallback,
      m = c.useState,
      p = n("$InternalEnum").Mirrored([
        "AUDIO_OUTGOING_UNPLAYED",
        "AUDIO_OUTGOING_PLAYED",
        "AUDIO_INCOMING_UNPLAYED",
        "AUDIO_INCOMING_PLAYED",
        "NEUTRAL",
      ]);
    function _(t) {
      var n = t.ariaLabel,
        a = t.disabled,
        i = t.largeSkip,
        l = t.max,
        s = t.min,
        c = t.onChange,
        p = t.onCommit,
        _ = t.smallSkip,
        g = t.testid,
        h = t.theme,
        y = t.value,
        C = t.valueText,
        b = m(null),
        v = b[0],
        S = b[1],
        R = d(
          function (e) {
            (S(e), c == null || c(e));
          },
          [S, c],
        ),
        L = d(
          function (e) {
            (S(null), p == null || p(e));
          },
          [S, p],
        ),
        E = v != null ? v : y,
        k = 100 * r("clamp")((E - s) / (l - s), 0, 1),
        I = { width: k + "%" },
        T = { transform: "translateX(" + k + "%)" },
        D = f(h),
        x = D.progressStyle,
        $ = D.thumbStyle,
        P = D.trackStyle;
      return u.jsx(r("WAWebPttComposerRangeInput.react"), {
        ariaLabel: n,
        value: y,
        valueText: C,
        min: 0,
        max: l,
        smallSkip: _,
        largeSkip: i,
        onChange: R,
        onCommit: L,
        disabled: a,
        testid: g,
        children: u.jsxs(
          "div",
          babelHelpers.extends(
            {},
            (e || (e = r("stylex"))).props(
              o("WAWebMessageSmoothRangeInput.stylex").styles.container,
            ),
            {
              children: [
                u.jsx(
                  "div",
                  babelHelpers.extends(
                    {},
                    e.props(
                      o("WAWebMessageSmoothRangeInput.stylex").styles.track,
                      P,
                    ),
                  ),
                ),
                u.jsx(
                  "span",
                  babelHelpers.extends(
                    {},
                    e.props(
                      o("WAWebMessageSmoothRangeInput.stylex").styles.progress,
                      x,
                      a === !0 &&
                        o("WAWebMessageSmoothRangeInput.stylex").styles
                          .progressDisabled,
                    ),
                    { style: I },
                  ),
                ),
                u.jsx("div", {
                  className: "x78zum5 xh8yej3 xdj266r xmpx0yj xat24cr x1eiic4d",
                  children: u.jsx("div", {
                    className: "x1n2onr6 x1tcabb7 xh8yej3",
                    style: T,
                    children: u.jsx(
                      "div",
                      babelHelpers.extends(
                        {},
                        e.props(
                          o("WAWebMessageSmoothRangeInput.stylex").styles.thumb,
                          $,
                          a === !0 &&
                            o("WAWebMessageSmoothRangeInput.stylex").styles
                              .thumbDisabled,
                        ),
                      ),
                    ),
                  }),
                }),
              ],
            },
          ),
        ),
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      return e === p.NEUTRAL
        ? {
            trackStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
              .trackNeutral,
            thumbStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
              .fillNeutral,
            progressStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
              .fillNeutral,
          }
        : e === p.AUDIO_OUTGOING_UNPLAYED
          ? {
              trackStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                .trackOutgoing,
              thumbStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                .thumbOutgoingUnplayed,
              progressStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                .progressOutgoingUnplayed,
            }
          : e === p.AUDIO_OUTGOING_PLAYED
            ? {
                trackStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                  .trackOutgoing,
                thumbStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                  .thumbOutgoingPlayed,
                progressStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                  .progressOutgoingPlayed,
              }
            : e === p.AUDIO_INCOMING_UNPLAYED
              ? {
                  trackStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                    .trackIncoming,
                  thumbStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                    .thumbIncomingUnplayed,
                  progressStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                    .progressIncomingUnplayed,
                }
              : e === p.AUDIO_INCOMING_PLAYED
                ? {
                    trackStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                      .trackIncoming,
                    thumbStyle: o("WAWebMessageSmoothRangeInput.stylex").styles
                      .thumbIncomingPlayed,
                    progressStyle: o("WAWebMessageSmoothRangeInput.stylex")
                      .styles.progressIncomingPlayed,
                  }
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    ((l.SmoothRangeInputTheme = p), (l.SmoothRangeInput = _));
  },
  98,
);

__d(
  "WAWebPttMessagePlaybackRateButton",
  [
    "fbt",
    "WAWebPttPrefs",
    "WAWebUnstyledButton.react",
    "WDSFocusStateStyles",
    "react",
    "useWAWebIsKeyboardUser",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = {
        wrapper: {
          position: "x10l6tqk",
          display: "x78zum5",
          alignItems: "x6s0dn4",
          justifyContent: "xl56j7k",
          width: "xh8yej3",
          height: "x5yr21d",
          userSelect: "x87ps6o",
          $$css: !0,
        },
      };
    function d(e) {
      var t = e.onClick,
        n = e.playbackRate,
        a = e.playbackRateButtonIsVisible,
        i = e.testid,
        l = r("useWAWebIsKeyboardUser")(),
        s = l.isKeyboardUser,
        d = function () {
          (o("WAWebPttPrefs").PttPrefs.delayClearPlaybackRateControl(), t());
        },
        _ = -1;
      return (
        a && (_ = 0),
        u.jsx(r("WAWebUnstyledButton.react"), {
          "aria-hidden": !a,
          "aria-label": p(n),
          xstyle: [
            c.wrapper,
            s && o("WDSFocusStateStyles").WDSFocusStateStyles.genericFocus,
          ],
          tabIndex: _,
          testid: i,
          onClick: d,
          children: u.jsx("div", {
            className:
              "x9f619 x900493 x1nn3v0j x1gabggj x1120s5i xaso8d8 x1nxh6w3 xk50ysn x17t9dm2 x2b8uid xcpsgoo x1142k65 x9okykr x3hdh8v xr0m5pc x1muecih",
            children: m(n),
          }),
        })
      );
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m(e) {
      switch (e) {
        case 1:
          return s._(/*BTDS*/ "");
        case 1.5:
          return s._(/*BTDS*/ "");
        case 2:
          return s._(/*BTDS*/ "");
      }
    }
    function p(e) {
      return e === 1
        ? s._(/*BTDS*/ "")
        : e === 1.5
          ? s._(/*BTDS*/ "")
          : e === 2
            ? s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    l.default = d;
  },
  226,
);

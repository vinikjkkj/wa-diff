__d(
  "WAWebMessageHoverBarContext",
  ["WAWebBoolFunc", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e.createContext,
      c = {
        isAvailable: !1,
        onHoverStart: function () {},
        onHoverEnd: function () {},
        onFocusStart: function () {},
        onFocusEnd: function () {},
        cancelDismiss: function () {},
        isBridgeActiveForMsg: o("WAWebBoolFunc").returnFalse,
        isBarPointerRaised: o("WAWebBoolFunc").returnFalse,
        onMessageMenuOpen: function () {},
        onMessageMenuClose: function () {},
        menuOwnerMsgId: null,
        hoverBarMsgId: null,
      },
      d = u(c),
      m = d;
    l.default = m;
  },
  98,
);

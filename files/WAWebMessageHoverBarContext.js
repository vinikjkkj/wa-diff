__d(
  "WAWebMessageHoverBarContext",
  ["WAWebBoolFunc", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e || (e = o("react"))).createContext,
      u = {
        isAvailable: !1,
        onHoverStart: function () {},
        onHoverEnd: function () {},
        onFocusStart: function () {},
        onFocusEnd: function () {},
        onBubbleLeave: function () {},
        isBridgeActiveForMsg: o("WAWebBoolFunc").returnFalse,
        isBarPointerRaised: o("WAWebBoolFunc").returnFalse,
        onMessageMenuOpen: function () {},
        onMessageMenuClose: function () {},
        menuOwnerMsgId: null,
        hoverBarMsgId: null,
      },
      c = s(u),
      d = c;
    l.default = d;
  },
  98,
);

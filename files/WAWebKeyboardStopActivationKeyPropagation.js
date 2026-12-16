__d(
  "WAWebKeyboardStopActivationKeyPropagation",
  ["WAWebKeyboardIsKeyActivation"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      r("WAWebKeyboardIsKeyActivation")(e) &&
        (e.stopPropagation(), e.nativeEvent.stopImmediatePropagation());
    }
    l.default = e;
  },
  98,
);

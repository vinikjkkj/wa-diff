__d(
  "WAWebBizOrderGetFriendlyRandomIdAction",
  ["InsecureRandom"],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = typeof BigInt == "function" ? BigInt : Number;
      return e(
        String(Date.now()) + r("InsecureRandom").random().toFixed(4).slice(-4),
      )
        .toString(36)
        .toUpperCase();
    }
    l.default = e;
  },
  98,
);

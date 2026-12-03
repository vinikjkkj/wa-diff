__d(
  "WAWebCommsConfig",
  ["WAWebCommsConfigBase", "WAWebUserPrefsMultiDevice"],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebCommsConfigBase").createGetCommsConfig({
      getRoutingInfo: async function () {
        return o("WAWebUserPrefsMultiDevice").getRoutingInfo();
      },
      isRegistered: o("WAWebUserPrefsMultiDevice").isRegistered,
      storageReady: Promise.resolve(),
    });
    l.getCommsConfig = e;
  },
  98,
);

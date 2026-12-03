__d(
  "WAWebSystemMessagePluginIsHidden",
  [
    "WAWebPluginCreateRegistryLookup",
    "WAWebSystemMessagePluginIsHiddenRegistry",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebPluginCreateRegistryLookup").createMsgTypeRegistryLookup(
      r("WAWebSystemMessagePluginIsHiddenRegistry"),
    );
    function s(t, n) {
      var r;
      return (
        ((r = e(t, n)) == null || r.isHidden == null
          ? void 0
          : r.isHidden()) === !0
      );
    }
    l.isSystemMessageHidden = s;
  },
  98,
);

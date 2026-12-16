__d(
  "WAWebSyncdGatingUtils",
  ["WALogger", "WAWebABProps", "getErrorSafe", "justknobx"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = !1;
    function u() {
      return o("WAWebABProps").getABPropConfigValue(
        "syncd_inline_mutations_max_count",
      );
    }
    function c() {
      return o("WAWebABProps").getABPropConfigValue(
        "syncd_patch_protobuf_max_size",
      );
    }
    function d() {
      return o("WAWebABProps").getABPropConfigValue(
        "syncd_wait_for_key_timeout_days",
      );
    }
    function m() {
      try {
        return r("justknobx")._("3989");
      } catch (t) {
        return (
          s ||
            ((s = !0),
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "syncd: single-flight persist knob unreadable, using single-flight",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("syncd-single-flight-persist-knob-unreadable")),
          !0
        );
      }
    }
    ((l.getSyncdInlineMutationsMaxCount = u),
      (l.getSyncdPatchProtobufMaxSize = c),
      (l.getSyncdWaitForKeyTimeoutDays = d),
      (l.isSingleFlightCollectionStatePersistEnabled = m));
  },
  98,
);

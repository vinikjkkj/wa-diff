__d(
  "WAWebMediaPartialVideoSidecarGating",
  ["WALogger", "justknobx"],
  function (t, n, r, o, a, i, l) {
    var e;
    function s() {
      try {
        return r("justknobx")._("8918");
      } catch (t) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "media.partialVideoSidecarCheck: knob read failed, defaulting on",
              ])),
          ),
          !0
        );
      }
    }
    l.isPartialVideoSidecarCheckEnabled = s;
  },
  98,
);

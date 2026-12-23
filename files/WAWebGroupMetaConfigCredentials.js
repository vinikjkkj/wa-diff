__d(
  "WAWebGroupMetaConfigCredentials",
  ["WALogger", "WATimeUtils", "WAWebCanonicalGating", "WAWebCanonicalUtils"],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      if (
        !(
          !o("WAWebCanonicalGating").isCanonicalEnabled() ||
          o("WAWebCanonicalUtils").isCanonicalPresent()
        )
      ) {
        var t = o("WATimeUtils").monotonicTime();
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] waiting for canonical credentials",
            ])),
        ),
          await o("WAWebCanonicalUtils").waitForCanonicalPresent(),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] canonical credentials ready after ",
                "ms",
              ])),
            o("WATimeUtils").monotonicTimeSince(t),
          ));
      }
    }
    l.waitForGroupMetaConfigCredentials = u;
  },
  98,
);

__d(
  "WAWebEphemeralKeyPairPrefetch",
  ["WALogger", "WAWebCryptoCurve25519", "WAWebNoop", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null;
    function u(t) {
      t.then(function () {
        var t = o("WAWebCryptoCurve25519").keyPair();
        ((s = t),
          t.catch(function (t) {
            (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[socket] ephemeral key pair prefetch failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t)),
              (s = null));
          }));
      }, r("WAWebNoop"));
    }
    async function c() {
      var e = s;
      return (
        (s = null),
        e != null
          ? { keyPair: await e, isPrefetched: !0 }
          : {
              keyPair: await o("WAWebCryptoCurve25519").keyPair(),
              isPrefetched: !1,
            }
      );
    }
    ((l.prefetchEphemeralKeyPairWhenReady = u), (l.takeEphemeralKeyPair = c));
  },
  98,
);

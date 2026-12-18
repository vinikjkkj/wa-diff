__d(
  "WAWebSharedPrekeyBundle",
  [
    "JSResourceForInteraction",
    "WAByteArray",
    "WACryptoLibrary",
    "WALogger",
    "WAResultOrError",
    "WATimeUtils",
    "WAWebBackendJobs.flow",
    "WAWebBotUtils",
    "WAWebCoexV2BotWid",
    "WAWebCryptoLibraryDbCallbacksApi",
    "WAWebCryptoLibrarySessionApi",
    "WAWebFetchPrekeysJob",
    "WAWebSharedPrekeyBundleGating",
    "WAWebSharedPrekeyBundleStorage",
    "WAWebSignalSessionApi",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["aeaEvidence"],
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 36 * o("WATimeUtils").HOUR_SECONDS,
      f = 30,
      g = r("JSResourceForInteraction")("WAWebAgentSignalDataCleanup").__setRef(
        "WAWebSharedPrekeyBundle",
      ),
      h = null,
      y = !1,
      C = null,
      b = null,
      v = 0,
      S = !1,
      R = new Set(),
      L = null;
    function E(e) {
      return (
        o("WAWebBotUtils").isSimpleSignalBotWid(e) &&
        !o("WAWebWidFactory")
          .asUserWidOrThrow(e)
          .equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID) &&
        o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled()
      );
    }
    function k(e) {
      e.some(E) && T();
    }
    function I(e) {
      e.some(E) && !B() && T();
    }
    function T() {
      var e = D() != null;
      return (
        !e &&
          C == null &&
          !U() &&
          x(!1).catch(function (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[bot] shared prekey bundle warm-up fetch failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }),
        e
      );
    }
    function D() {
      var e = h;
      return e != null && O(e) ? e : null;
    }
    async function x(e) {
      o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled() &&
        (await w());
      var t = D();
      if (C == null && !e && t != null) return t;
      var n = C != null ? C : F();
      return t == null
        ? n
        : n.catch(function (e) {
            if (!O(t)) throw e;
            return (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[bot] shared prekey bundle fetch failed, using the stored bundle",
                    ])),
                )
                .catching(r("getErrorSafe")(e)),
              t
            );
          });
    }
    async function $(e) {
      var t = e.keyBundle,
        n = e.regId,
        r = e.ts;
      if (!U()) {
        var a = v;
        await w();
        var i = h;
        if (t == null) {
          i != null && i.keyInfo.regId !== n && (await z());
          return;
        }
        if (r == null) {
          (o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[bot] agent retry receipt with <keys> has no t, the resend fetches",
              ])),
          ),
            await z());
          return;
        }
        (i == null || i.timeSec <= r) &&
          (await q({ keyInfo: Q(t, n), timeSec: r }, a));
      }
    }
    async function P() {
      if (!S) {
        var e = b;
        ((b = Promise.resolve()),
          v++,
          await e,
          j(),
          await H(),
          S ||
            (await V(
              o(
                "WAWebSharedPrekeyBundleStorage",
              ).removeStoredSharedPrekeyBundle(),
            )));
      }
    }
    function N() {
      return ((S = !0), (b = Promise.resolve()), v++, j(), H());
    }
    async function M(t) {
      var n = t.keyInfo,
        a = t.plaintext,
        i = t.to,
        l = await o("WAWebCryptoLibraryDbCallbacksApi")
          .getCryptoDbCallbacks()
          .getRegistrationInfo();
      if (l == null) throw r("err")("[bot] no registration info");
      var s = n.aeaEvidence,
        u = babelHelpers.objectWithoutPropertiesLoose(n, e),
        c = await o("WACryptoLibrary").createOutgoingSession(
          l,
          babelHelpers.extends(
            {},
            o("WAWebCryptoLibrarySessionApi").toRawInitialSessionInfo(
              o("WAWebSignalSessionApi").toSignalPrekeyBundle(u),
            ),
            { oneTimeKey: null },
          ),
        );
      if (!c.success) {
        var d;
        throw (
          ((d = h) == null ? void 0 : d.keyInfo) === n && z(),
          r("err")(c.error)
        );
      }
      var m = c.value,
        p = await o("WACryptoLibrary").encryptContent(
          {
            loadSession: function () {
              return Promise.resolve(m);
            },
            handleNewSession: function () {
              return (
                (m = null),
                Promise.resolve(o("WAResultOrError").makeResult())
              );
            },
          },
          o("WAWebWidToJid").widToDeviceJid(i),
          a,
          null,
        );
      if (!p.success) throw r("err")(p.error);
      if (
        o("WAWebBackendJobs.flow").CiphertextType.cast(p.value.type) !==
        o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
      )
        throw r("err")("[bot] one-shot encrypt produced a " + p.value.type);
      return {
        ciphertext: o("WAByteArray").uint8ArrayToBuffer(p.value.ciphertext),
        type: o("WAWebBackendJobs.flow").CiphertextType.Pkmsg,
      };
    }
    function w() {
      if ((A(), b != null)) return b;
      var e = v,
        t = o("WAWebSharedPrekeyBundleStorage")
          .readStoredSharedPrekeyBundle()
          .then(
            function (t) {
              var n, r;
              G(e) &&
                !S &&
                t != null &&
                t.timeSec >
                  ((n = (r = h) == null ? void 0 : r.timeSec) != null
                    ? n
                    : -1 / 0) &&
                ((h = t), (y = !0));
            },
            function (e) {
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[bot] stored shared prekey bundle not read",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            },
          );
      return ((b = t), t);
    }
    function A() {
      g.load()
        .then(function (e) {
          var t = e.deleteStoredAgentSignalDataOnce;
          return t();
        })
        .catch(function (e) {
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[bot] stored agent Signal data not deleted",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        });
    }
    function F() {
      var e = W()
        .then(
          function (e) {
            return ((L = null), e);
          },
          function (e) {
            throw ((L = o("WATimeUtils").unixTime()), e);
          },
        )
        .finally(function () {
          C = null;
        });
      return ((C = e), e);
    }
    function O(e) {
      return o("WATimeUtils").unixTime() < e.timeSec + _;
    }
    function B() {
      var e = L;
      return e != null && o("WATimeUtils").unixTime() < e + f;
    }
    async function W() {
      var e = v,
        t = o("WATimeUtils").unixTime(),
        n = await o("WAWebFetchPrekeysJob").fetchPrekeys([
          o("WAWebBotUtils").SHARED_PREKEY_BUNDLE_WID,
        ]),
        a = n.errors,
        i = n.prekeyBundles,
        l = i[0];
      if (l == null) {
        var s;
        throw (s = a[0]) != null
          ? s
          : r("err")("[bot] no shared prekey bundle in response");
      }
      var u = { keyInfo: l, timeSec: t };
      return (await q(u, e), u);
    }
    async function q(e, t) {
      var n = o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled();
      (n && (!G(t) || S)) ||
        ((h = e),
        (y = n),
        n &&
          (await V(
            o("WAWebSharedPrekeyBundleStorage")
              .writeStoredSharedPrekeyBundle(e)
              .catch(K),
          )));
    }
    function U() {
      return (
        S && o("WAWebSharedPrekeyBundleGating").isSharedPrekeyBundleEnabled()
      );
    }
    function V(e) {
      return (
        R.add(e),
        e.finally(function () {
          R.delete(e);
        })
      );
    }
    async function H() {
      await Promise.allSettled(Array.from(R));
    }
    function G(e) {
      return e === v;
    }
    function z() {
      var e = y;
      return (
        (h = null),
        (y = !1),
        e
          ? V(
              o("WAWebSharedPrekeyBundleStorage")
                .removeStoredSharedPrekeyBundle()
                .catch(K),
            )
          : Promise.resolve()
      );
    }
    function j() {
      y && ((h = null), (y = !1));
    }
    function K(e) {
      o("WALogger")
        .WARN(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "[bot] stored shared prekey bundle not updated",
            ])),
        )
        .catching(r("getErrorSafe")(e));
    }
    function Q(e, t) {
      var n = e.deviceIdentity,
        r = e.identity,
        a = e.key,
        i = e.kyberKey,
        l = e.skey;
      return {
        deviceIdentity: n,
        identity: r,
        key: a,
        kyberKey: i,
        regId: t,
        skey: l,
        wid: o("WAWebBotUtils").SHARED_PREKEY_BUNDLE_WID,
      };
    }
    ((l.shouldEncryptWithSharedPrekeyBundle = E),
      (l.warmSharedPrekeyBundleForAgentWids = k),
      (l.warmSharedPrekeyBundleForMentionedWids = I),
      (l.warmSharedPrekeyBundle = T),
      (l.getUsableSharedPrekeyBundle = D),
      (l.getSharedPrekeyBundle = x),
      (l.applyRetryReceiptToSharedPrekeyBundle = $),
      (l.deleteSharedPrekeyBundle = P),
      (l.closeSharedPrekeyBundleStore = N),
      (l.encryptWithSharedPrekeyBundle = M));
  },
  98,
);

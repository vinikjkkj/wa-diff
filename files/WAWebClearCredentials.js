__d(
  "WAWebClearCredentials",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebCryptoEncKeyHelper",
    "WAWebCryptoEncryptionSaltHelper",
    "WAWebLocalStorageClearOnLogout",
    "WAWebSignalStorage",
    "WAWebUserPrefsClearLocalState",
    "WAWebUserPrefsGeneral",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsMultiDevice",
    "WAWebWamLabelSyncTrackingReporter",
    "cr:18917",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = r("JSResourceForInteraction")("WAWebSharedPrekeyBundle").__setRef(
        "WAWebClearCredentials",
      );
    async function f() {
      var t,
        a =
          n("cr:18917") == null
            ? void 0
            : n("cr:18917").endCanonicalAuthSession();
      a != null && (await a);
      var i = !1;
      try {
        o("WAWebUserPrefsGeneral").setBrowserId();
      } catch (t) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:clearState error",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .tags("logout"));
      }
      try {
        o("WAWebUserPrefsMeUser").setUnknownId();
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "ws2:setUnknownId error",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .tags("logout");
      }
      try {
        o("WAWebUserPrefsMeUser").setMePn();
      } catch (e) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:setMePn error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout"));
      }
      try {
        await o("WAWebUserPrefsMultiDevice").clearRegistrationInfo();
      } catch (e) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:clearRegistrationInfo error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout"));
      }
      await ((t = _.getModuleIfRequired()) == null
        ? void 0
        : t.closeSharedPrekeyBundleStore());
      try {
        await o("WAWebSignalStorage").destroy();
      } catch (e) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:destroySignal error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout"));
      }
      try {
        (await o("WAWebCryptoEncKeyHelper").deleteEncKeysAndCache(),
          await o("WAWebCryptoEncryptionSaltHelper").deleteSalt());
      } catch (e) {
        i = !0;
      }
      try {
        o("WAWebWamLabelSyncTrackingReporter").resetLabelSyncTrackingState();
      } catch (e) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:resetLabelSyncTrackingState error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout"));
      }
      o("WAWebLocalStorageClearOnLogout").clearLocalStorageKeysOnLogout();
      try {
        await o("WAWebUserPrefsClearLocalState").clearAllLocalState();
      } catch (e) {
        ((i = !0),
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "ws2:clearAllLocalState error",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("logout"));
      }
      return i;
    }
    l.default = f;
  },
  98,
);

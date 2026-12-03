__d(
  "WAWebHandleOrgsDirtyBit",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebCallsOnlyGating",
    "WAWebOrgGatingUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c() {
      if (
        o("WAWebCallsOnlyGating").isCallsOnlyModeEnabled() ||
        !o("WAWebOrgGatingUtils").isOrgsEnabled()
      )
        return !0;
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[org-dirty-bit] syncing orgs",
          ])),
      );
      try {
        var t = await o("WAWebBackendApi").frontendSendAndReceive(
          "syncOrgsInBackground",
          { bypassCooldown: !0, forceDirectory: !0 },
        );
        return (
          t ||
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-dirty-bit] kept: the org sync did not finish",
                ])),
            ),
          t
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-dirty-bit] org sync failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-dirty-bit-failed"),
          !1
        );
      }
    }
    l.handleOrgsDirtyBit = c;
  },
  98,
);

__d(
  "WAWebStoreTcToken",
  [
    "JSResourceForInteraction",
    "WAArrayBufferUtils",
    "WALogger",
    "WAWebABProps",
    "WAWebApiOrphanTcToken",
    "WAWebBackendApi",
    "WAWebGetChatRecordByAccountLid",
    "WAWebLazyLoadedRetriable",
    "WAWebLidMigrationUtils",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebSchemaChat",
    "WAWebSchemaOrphanTcToken",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebLearnedPnAPI")
          .__setRef("WAWebStoreTcToken")
          .load();
      }, "LearnedPnAPI");
    async function u(e, t, n, r) {
      var a = t != null ? t : o("WAWebLidMigrationUtils").toLid(e),
        i = await d(e, a),
        l = { tcToken: r, tcTokenTimestamp: n };
      if (i == null) {
        var s = await o("WAWebSchemaOrphanTcToken")
          .getOrphanTcTokenTable()
          .get((a != null ? a : e).toString());
        if (!m(s, r, n)) return;
        (await o("WAWebApiOrphanTcToken").createOrUpdateOrphanTcToken(
          a != null ? a : e,
          l,
        ),
          c(a));
        return;
      }
      m(i, r, n) &&
        (await o("WAWebSchemaChat").getChatTable().merge(i.id, l),
        c(
          i.accountLid != null
            ? o("WAWebWidFactory").createUserLidOrThrow(i.accountLid)
            : a,
        ),
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
          (await o("WAWebBackendApi").frontendSendAndReceive(
            "syncTcTokenChat",
            babelHelpers.extends(
              { chatId: o("WAWebWidFactory").createUserWidOrThrow(i.id) },
              l,
            ),
          )));
    }
    async function c(t) {
      if (
        !(
          t == null ||
          !o("WAWebABProps").getABPropConfigValue(
            "username_pn_sharing_receiver_enabled",
          )
        )
      )
        try {
          var n = await s(),
            a = n.invalidateLearnedPnFetchCooldown;
          a(t);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[pn-sharing] invalidating the PN fetch cooldown failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("pn-sharing-invalidate-fetch-cooldown-failed", {
              sampling: 0.01,
            });
        }
    }
    async function d(e, t) {
      if (t == null)
        return o("WAWebSchemaChat").getChatTable().get(e.toString());
      var n = await o(
          "WAWebGetChatRecordByAccountLid",
        ).getChatRecordByAccountLid(t),
        r = n[0];
      return r;
    }
    function m(e, t, n) {
      return !(
        ((e == null ? void 0 : e.tcToken) != null &&
          o("WAArrayBufferUtils").arrayBuffersEqualUNSAFE(e.tcToken, t)) ||
        ((e == null ? void 0 : e.tcTokenTimestamp) != null &&
          e.tcTokenTimestamp > n)
      );
    }
    l.storeTcToken = u;
  },
  98,
);

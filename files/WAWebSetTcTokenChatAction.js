__d(
  "WAWebSetTcTokenChatAction",
  [
    "JSResourceForInteraction",
    "WAArrayBufferUtils",
    "WALogger",
    "WAWebABProps",
    "WAWebApiOrphanTcToken",
    "WAWebChatCollection",
    "WAWebChatGetExistingBridge",
    "WAWebLazyLoadedRetriable",
    "WAWebLidMigrationUtils",
    "WAWebProfilePicThumbCollection",
    "WAWebSchemaChat",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebLearnedPnAPI")
          .__setRef("WAWebSetTcTokenChatAction")
          .load();
      }, "LearnedPnAPI");
    async function c(t, n, r, a) {
      var i;
      if (a != null && t.isRegularUser()) {
        var l = n != null ? n : o("WAWebLidMigrationUtils").toLid(t),
          s = l
            ? await o("WAWebChatCollection").ChatCollection.getChatByAccountLid(
                l,
              )
            : null;
        if (
          (s == null &&
            (s = await o("WAWebChatGetExistingBridge").getExisting(t)),
          s == null)
        ) {
          (await o("WAWebApiOrphanTcToken").createOrUpdateOrphanTcToken(
            l != null ? l : t,
            { tcToken: a, tcTokenTimestamp: r },
          ),
            d(l));
          return;
        }
        if (
          !(
            (s.tcToken != null &&
              o("WAArrayBufferUtils").arrayBuffersEqualUNSAFE(s.tcToken, a)) ||
            (s.tcTokenTimestamp != null && s.tcTokenTimestamp > r)
          )
        ) {
          var u = !1;
          s.tcToken == null &&
            o("WAWebProfilePicThumbCollection").ProfilePicThumbCollection.get(
              s.id,
            ) == null &&
            (u = !0);
          var c = { tcToken: a, tcTokenTimestamp: r };
          (s.set(c),
            u &&
              (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[ProfilePicIqTC] fetch pp after tc token received",
                  ])),
              ),
              o(
                "WAWebProfilePicThumbCollection",
              ).ProfilePicThumbCollection.find(s.id)),
            await o("WAWebSchemaChat").getChatTable().merge(s.id.toString(), c),
            d((i = s.accountLid) != null ? i : l));
        }
      }
    }
    async function d(e) {
      if (
        !(
          e == null ||
          !o("WAWebABProps").getABPropConfigValue(
            "username_pn_sharing_receiver_enabled",
          )
        )
      )
        try {
          var t = await u(),
            n = t.invalidateLearnedPnFetchCooldown;
          n(e);
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[pn-sharing] invalidating the PN fetch cooldown failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("pn-sharing-invalidate-fetch-cooldown-failed", {
              sampling: 0.01,
            });
        }
    }
    function m(e) {
      var t = e.chatId,
        n = e.tcToken,
        r = e.tcTokenTimestamp,
        a = o("WAWebChatCollection").ChatCollection.get(t);
      a != null && a.set({ tcToken: n, tcTokenTimestamp: r });
    }
    ((l.handleIncomingTcToken = c), (l.syncTcTokenChat = m));
  },
  98,
);

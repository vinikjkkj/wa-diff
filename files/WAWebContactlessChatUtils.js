__d(
  "WAWebContactlessChatUtils",
  [
    "fbt",
    "WALogger",
    "WAPromiseCache",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebChatCollection",
    "WAWebContactQueryService",
    "WAWebContactSyncLogger",
    "WAWebFindChatAction",
    "WAWebHttpErrors",
    "WAWebMsgGetters",
    "WAWebQueryExistsJob",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = /^\+*[\d ()-]+$/;
    async function c(e, t) {
      t === void 0 && (t = !1);
      var n = o("WAWebChatCollection").ChatCollection.getLatestChatForWid(e);
      if (t)
        return (
          n ||
          (
            await o("WAWebFindChatAction").findOrCreateLatestChat(
              e,
              "newChatFlow",
            )
          ).chat
        );
      var r = !!(
        n != null &&
        n.msgs.some(function (e) {
          return (
            o("WAWebMsgGetters").isRealMessage(e) &&
            !o("WAWebUserUtils").isMeAccount(e.senderObj.id)
          );
        })
      );
      return r ? n : null;
    }
    function d() {
      return new (r("WAPromiseCache"))(p, {
        maxCached: 100,
        maxAge: 1 / 0,
        shouldCache: function (t) {
          return !!t;
        },
      });
    }
    function m(e) {
      var t = s._(/*BTDS*/ ""),
        n = s._(/*BTDS*/ "");
      return e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.status === 429
        ? { text: s._(/*BTDS*/ ""), retryStr: null }
        : (e instanceof o("WAWebHttpErrors").HttpNetworkError &&
            (n = s._(/*BTDS*/ "")),
          { text: n, retryStr: t });
    }
    async function p(t) {
      var n = await (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebContactQueryService").ContactQueryService,
            ).queryPhoneExistsDeferred
          : o("WAWebQueryExistsJob").queryPhoneExistsDeferred
      )(
        t,
        o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.UNKNOWN_CONTACT_SEARCH,
      );
      if (n == null) return null;
      var a = await _(n.result, t),
        i = n.profile;
      return a == null || i == null
        ? a
        : babelHelpers.extends({}, a, {
            profileRefresh: i
              .then(function (e) {
                return e == null ? null : _(e, t);
              })
              .catch(function (t) {
                return (
                  o("WALogger")
                    .WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[contactless-chat] profile refresh failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(t))
                    .tags("contact-sync")
                    .sendLogs("contactless-chat-profile-refresh-failed"),
                  null
                );
              }),
          });
    }
    async function _(e, t) {
      var n,
        r,
        o = e.wid;
      if (!o) return null;
      var a = !!e.biz,
        i = await c(o, a);
      return {
        chat: i,
        wid: o,
        isBusiness: a,
        verifiedName:
          (n = e.bizInfo) == null || (n = n.verifiedName) == null
            ? void 0
            : n.name,
        verifiedLevel:
          (r = e.bizInfo) == null || (r = r.verifiedName) == null
            ? void 0
            : r.level,
        username: e.username,
        searchQuery: t,
        isUsernameSearch: !1,
      };
    }
    ((l.PHONE_NUMBER_VALIDATION_REGEX = u),
      (l.getChatByWid = c),
      (l.queryExistsAndGetChatCached = d),
      (l.getErrorStr = m),
      (l.queryExistsAndGetChat = p));
  },
  226,
);

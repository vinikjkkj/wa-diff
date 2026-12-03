__d(
  "WAWebNewsletterOfflineGapFill",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebBoolFunc",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebJidToWid",
    "WAWebMessageProcessorCache",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMsgHistoryUtils",
    "WAWebSchemaChat",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map();
    function u(e, t) {
      var n,
        r = s.size === 0;
      return (
        s.set(e, Math.max(t, (n = s.get(e)) != null ? n : 0)),
        r
          ? o("WAWebEventsWaitForOfflineDeliveryEnd")
              .waitForOfflineDeliveryEnd({ ignoreInit: !0 })
              .then(function () {
                return o(
                  "WAWebMessageProcessorCache",
                ).messageProcessorCache.checkpointQueueWait();
              })
              .then(
                function () {
                  return d(c());
                },
                function (e) {
                  throw (c(), e);
                },
              )
          : Promise.resolve()
      );
    }
    function c() {
      var e = Array.from(s);
      return (s.clear(), e);
    }
    function d(t) {
      var n = Promise.resolve(),
        a = function () {
          var t = i[0],
            a = i[1];
          n = n.then(function () {
            return m(t, a).catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter] offline gap fill failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            });
          });
        };
      for (var i of t) a();
      return n;
    }
    async function m(e, t) {
      var n = await o("WAWebNewsletterDBUtils").bulkGetMessagesByServerIds(
        [t - 1],
        e,
      );
      if (!(n.size > 0)) {
        var r = o("WAWebNewsletterGatingUtils").getMaxMsgCountFromServer(),
          a = await o("WAWebNewsletterDBUtils").bulkGetMessagesByServerIds(
            Array.from({ length: r }, function (e, n) {
              return t - r + n;
            }),
            e,
          ),
          i = a.get(Math.max.apply(Math, Array.from(a.keys())));
        (i == null ? void 0 : i.serverId) == null ||
          !(await p(e)) ||
          !(await o("WAWebNewsletterDBUtils").isSubscribedNewsletter(e)) ||
          !o("WAWebNewsletterGatingUtils").isNewerPostsCatchUpEnabled() ||
          !o("WAWebNewsletterGatingUtils").isUnreadDividerLikeChatsEnabled() ||
          (await o("WAWebNewsletterMsgHistoryUtils").fillMsgHistoryGaps({
            jid: e,
            msgs: [i],
            range: { start: i.serverId, end: t - 1 },
            countFillerAsUnread: o("WAWebBoolFunc").returnTrue,
          }),
          o("WAWebBackendApi").frontendFireAndForget(
            "updateNewsletterUnreadMsgCount",
            { id: o("WAWebJidToWid").newsletterJidToWid(e) },
          ));
      }
    }
    async function p(e) {
      var t,
        n = await o("WAWebSchemaChat").getChatTable().get(e);
      return ((t = n == null ? void 0 : n.unreadCount) != null ? t : 0) > 0;
    }
    l.fillGapBelowOfflinePost = u;
  },
  98,
);

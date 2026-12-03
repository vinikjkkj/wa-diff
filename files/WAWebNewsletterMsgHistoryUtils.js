__d(
  "WAWebNewsletterMsgHistoryUtils",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebMsgGetters",
    "WAWebNewsletterBackendAddOnsUtils",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterGetMessagesJob",
    "WAWebNewsletterSystemMessages",
    "WAWebNewsletterUpdateMsgsRecordsJob",
    "WAWebNewsletterValidationUtils",
    "WAWebNullFunc",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return e.serverId == null
        ? t.serverId == null
          ? 0
          : 1
        : t.serverId == null
          ? -1
          : e.serverId - t.serverId;
    }
    function u(e, t) {
      t === void 0 && (t = new Set());
      for (
        var n = [],
          r = function () {
            var r = e[i - 1].serverId,
              a = e[i].serverId;
            if (a == null || r == null) return 0;
            var l = a - r;
            if (l <= 1) return 0;
            var s = Array.from({ length: l - 1 }, function (e, t) {
              return t + r + 1;
            }).filter(function (e) {
              return (
                e >=
                  o("WAWebNewsletterSystemMessages")
                    .EARLIEST_AVAILABLE_MESSAGE_ID && !t.has(e)
              );
            });
            if (s.length <= 0) return 0;
            for (; s.length > 0; )
              n.push(
                s.splice(
                  0,
                  o("WAWebNewsletterGatingUtils").getMaxMsgCountFromServer(),
                ),
              );
          },
          a,
          i = 1;
        i < e.length;
        i++
      )
        a = r();
      return n;
    }
    async function c(t) {
      var n = t.jid,
        a = t.msgs,
        i = t.range,
        l = t.serverIdsToSkip,
        c = l === void 0 ? new Set() : l,
        m = t.countFillerAsUnread;
      if (a.length < 2 && i == null) return a;
      var p = a[0].serverId,
        _ = a[a.length - 1].serverId;
      if (p == null || _ == null) return [];
      if (
        p >= o("WAWebNewsletterDBUtils").TEMPORARY_SERVER_ID_LOWER_BOUND ||
        _ >= o("WAWebNewsletterDBUtils").TEMPORARY_SERVER_ID_LOWER_BOUND ||
        (_ - p + 1 === a.length && i == null)
      )
        return a;
      var f;
      if (i != null) {
        var g = i.end,
          h = i.start,
          y = { serverId: Math.min(h, g) - 1 },
          C = { serverId: Math.max(h, g) + 1 };
        f = u([y].concat(a).concat(C), c);
      } else f = u(a, c);
      if (f.length === 0) return a;
      var b = f.map(async function (e) {
          var t = await o("WAWebNewsletterGetMessagesJob")
            .getNewsletterMessages(
              o("WAWebNewsletterValidationUtils").toNewsletterJidOrThrow(
                String(n),
              ),
              e.length,
              { after: e[0] - 1 },
            )
            .catch(o("WAWebNullFunc").returnNull);
          if (t != null)
            return (
              o("WAWebBackendApi").frontendFireAndForget(
                "updateNewsletterMessages",
                t,
              ),
              await o("WAWebNewsletterBackendAddOnsUtils").updateAddOnDbRecords(
                t,
              ),
              t.msgs
            );
        }),
        v = (await Promise.all(b)).flat().filter(Boolean),
        S = Math.max.apply(
          Math,
          [0].concat(
            v
              .filter(function (e) {
                return e.id.fromMe;
              })
              .map(function (e) {
                var t;
                return (t = e.serverId) != null ? t : 0;
              }),
          ),
        ),
        R = new Set(
          m == null
            ? []
            : v.filter(function (e) {
                var t;
                return (
                  ((t = e.serverId) != null ? t : 0) > S &&
                  o("WAWebMsgGetters").countsTowardChatUnread(e) &&
                  m(e)
                );
              }),
        ),
        L = Array.from(R).concat(
          await d(
            n,
            v.filter(function (e) {
              return !R.has(e);
            }),
          ),
        );
      return (
        R.size > 0
          ? await o("WAWebNewsletterUpdateMsgsRecordsJob")
              .addNewsletterMsgsRecordsJob(L)
              .waitUntilCompleted()
              .catch(function (t) {
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[fillMsgHistoryGaps] storing unread gap posts failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t));
              })
          : o("WAWebNewsletterUpdateMsgsRecordsJob")
              .addNewsletterMsgsRecordsJob(L)
              .fireAndForget(),
        a.concat(L).sort(s)
      );
    }
    async function d(e, t) {
      return !t.some(o("WAWebMsgGetters").countsTowardChatUnread) ||
        !(await o("WAWebNewsletterDBUtils").isSubscribedNewsletter(
          o("WAWebNewsletterValidationUtils").toNewsletterJidOrThrow(String(e)),
        )) ||
        !o("WAWebNewsletterGatingUtils").isNewerPostsCatchUpEnabled()
        ? t
        : t.map(function (e) {
            return babelHelpers.extends({}, e, { read: !0 });
          });
    }
    ((l.identifyMsgGaps = u), (l.fillMsgHistoryGaps = c));
  },
  98,
);

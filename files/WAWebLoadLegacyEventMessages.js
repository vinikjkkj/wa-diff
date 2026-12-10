__d(
  "WAWebLoadLegacyEventMessages",
  [
    "WALogger",
    "WAWebAddonHydrationUtils",
    "WAWebBackendRuntime",
    "WAWebCollectionConstants",
    "WAWebDBGetEventMessagesForChat",
    "WAWebDBMessageFindLocal",
    "WAWebMessageQueryService",
    "WAWebMsgCollection",
    "WAWebMsgModel",
    "WAWebMsgType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      return u(t)
        .catch(function (e) {
          if (
            !t.aborted &&
            r("getErrorSafe")(e).message ===
              o("WAWebDBGetEventMessagesForChat")
                .LEGACY_EVENT_PAGE_ANCHOR_MISSING
          )
            return u(t);
          throw e;
        })
        .catch(function (n) {
          throw (
            t.aborted ||
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Unable to load legacy events",
                    ])),
                )
                .catching(r("getErrorSafe")(n))
                .sendLogs("legacy-events-load-failed"),
            n
          );
        });
    }
    async function u(e) {
      var t = new Map();
      async function n(r) {
        var a;
        if (!e.aborted) {
          var i = await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebMessageQueryService").MessageQueryService,
                ).msgFindEvents
              : o("WAWebDBMessageFindLocal").msgFindEvents
          )(
            babelHelpers.extends(
              { count: o("WAWebCollectionConstants").PAGE_SIZE },
              r != null && { anchor: r },
            ),
          );
          for (var l of i)
            if (l.type === o("WAWebMsgType").MSG_TYPE.EVENT_CREATION) {
              var s,
                u =
                  (s = o("WAWebMsgCollection").MsgCollection.get(l.id)) != null
                    ? s
                    : new (o("WAWebMsgModel").Msg)(l);
              t.set(u.id.toString(), u);
            }
          var c = (a = i.at(-1)) == null ? void 0 : a.id;
          i.length === o("WAWebCollectionConstants").PAGE_SIZE &&
            c != null &&
            !c.equals(r) &&
            (await n(c));
        }
      }
      await n();
      var r = Array.from(t.values());
      return (
        !e.aborted &&
          r.length > 0 &&
          (await o("WAWebAddonHydrationUtils").hydrateAddons({
            ids: r.map(function (e) {
              return e.id;
            }),
            hydrationType: o("WAWebMsgType").MSG_TYPE.EVENT_RESPONSE,
          })),
        r
      );
    }
    l.loadLegacyEventMessages = s;
  },
  98,
);

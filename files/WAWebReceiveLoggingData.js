__d(
  "WAWebReceiveLoggingData",
  [
    "WALogger",
    "WAWebApiBulkGetChats",
    "WAWebBoolFunc",
    "WAWebChatThreadLoggingUtils",
    "WAWebEphemeralityResolver",
    "WAWebLidAwareContactsDB",
    "WAWebRuntimeEnvironmentUtils",
    "WAWebUserUtils",
    "WAWebWamBotProfile",
    "WAWebWamMsgUtils",
    "WAWebWidFactory",
    "WAWebWorkerSafeBackendApi",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = await Promise.all([
          d(e),
          c(e),
          u(e),
          o("WAWebChatThreadLoggingUtils").getMeHasUsername(),
          o("WAWebChatThreadLoggingUtils").getMeHasUsernamePin(),
        ]),
        n = t[0],
        r = t[1],
        a = t[2],
        i = t[3],
        l = t[4];
      return {
        botProfiles: n,
        chatData: r,
        contactData: a,
        meHasUsername: i,
        meHasUsernamePin: l,
      };
    }
    async function u(t) {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "getContactData: for ",
            " msgs",
          ])),
        t.length,
      );
      var n = new Set(
        t
          .filter(function (e) {
            return e.id.remote.isUser();
          })
          .map(function (e) {
            return e.id.remote.toJid();
          }),
      );
      n.add(o("WAWebUserUtils").getMeUserOrThrow().toJid());
      var a = Array.from(n),
        i;
      return o("WAWebRuntimeEnvironmentUtils").isWorker()
        ? ((i = await r("WAWebLidAwareContactsDB").bulkGet(a)),
          new Map(
            i.map(function (e, t) {
              return [
                a[t],
                {
                  ephemeralDuration: o(
                    "WAWebEphemeralityResolver",
                  ).getEphemeralDurationForUser(e),
                  shouldBlockByCountry: o("WAWebBoolFunc").returnFalse,
                  shouldBlockByTos: o("WAWebBoolFunc").returnFalse,
                },
              ];
            }),
          ))
        : o("WAWebWorkerSafeBackendApi").workerSafeSendAndReceive(
            "getContactData",
            { ids: a.map(o("WAWebWidFactory").createWid) },
          );
    }
    async function c(e) {
      return o("WAWebApiBulkGetChats").bulkGetChats(
        e.map(function (e) {
          return e.from;
        }),
      );
    }
    async function d(e) {
      var t = new Map();
      for (var n of e) {
        var r =
          n.from != null
            ? o("WAWebWamMsgUtils").getWamBotTypeWid(n.from, n.author)
            : null;
        r != null && r.isBot() && t.set(r.toString(), r);
      }
      return new Map(
        await Promise.all(
          Array.from(t, async function (e) {
            var t = e[0],
              n = e[1];
            return [t, await o("WAWebWamBotProfile").getWamBotProfile(n)];
          }),
        ),
      );
    }
    l.getReceiveLoggingData = s;
  },
  98,
);

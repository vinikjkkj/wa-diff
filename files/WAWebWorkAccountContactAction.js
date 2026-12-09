__d(
  "WAWebWorkAccountContactAction",
  [
    "WALogger",
    "WAWebAeaHistoryChatType",
    "WAWebBackendApi",
    "WAWebHandleMsgTypes",
    "WAWebLidAwareContactsDB",
    "WAWebLidMigrationUtils",
    "WAWebPromiseQueue",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new (o("WAWebPromiseQueue").PromiseQueue)();
    async function u(e, t) {
      var n, r;
      if (
        !(
          t !== !0 ||
          (e.type !== o("WAWebHandleMsgTypes").MESSAGE_TYPE.CHAT &&
            e.type !== o("WAWebHandleMsgTypes").MESSAGE_TYPE.GROUP)
        )
      ) {
        var a =
          (n = (r = e.participantLid) != null ? r : e.senderLid) != null
            ? n
            : e.author;
        if (a.isUser()) {
          var i = o("WAWebWidFactory").asUserWidOrThrow(a);
          !i.isRegularUser() ||
            o("WAWebUserUtils").isMeAccount(i) ||
            (await d([i]));
        }
      }
    }
    async function c(e) {
      await d(
        e
          .filter(function (e) {
            var t = e.nonE2EeType;
            return (
              o("WAWebAeaHistoryChatType").AeaHistoryChatType.cast(t) ===
              o("WAWebAeaHistoryChatType").AeaHistoryChatType.WORK
            );
          })
          .map(function (e) {
            var t = e.user;
            return t;
          }),
      );
    }
    async function d(t) {
      t.length !== 0 &&
        (await s.enqueue(async function () {
          try {
            await m(t);
          } catch (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[wawo] failed to store the Work account flag",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("wawo-work-account-contact-store-failed");
          }
        }));
    }
    async function m(e) {
      var t = await r("WAWebLidAwareContactsDB").bulkGet(
          e.map(function (e) {
            return e.toJid();
          }),
        ),
        n = e.filter(function (e, n) {
          var r;
          return ((r = t[n]) == null ? void 0 : r.isWorkAccount) !== !0;
        });
      n.length !== 0 &&
        (await r("WAWebLidAwareContactsDB").bulkCreateOrMerge(
          n.map(function (e) {
            return { id: e.toJid(), isWorkAccount: !0 };
          }),
          "WorkAccountContactAction.persistNewWorkAccounts",
        ),
        n.forEach(p));
    }
    function p(e) {
      var t = o("WAWebLidMigrationUtils").toUserLid(e);
      t != null &&
        o("WAWebBackendApi").frontendFireAndForget(
          "propagateAccountFieldsToLidContact",
          { isWorkAccount: !0, lid: t },
        );
    }
    ((l.rememberWorkSender = u), (l.rememberWorkAccountsFromHistory = c));
  },
  98,
);

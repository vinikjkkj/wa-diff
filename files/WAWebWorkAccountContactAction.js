__d(
  "WAWebWorkAccountContactAction",
  [
    "WALogger",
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
      s,
      u = new (o("WAWebPromiseQueue").PromiseQueue)();
    async function c(e, t) {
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
            (await p([i]));
        }
      }
    }
    async function d(e) {
      await p(
        e.filter(function (e) {
          return e.isRegularUser() && !o("WAWebUserUtils").isMeAccount(e);
        }),
      );
    }
    async function m(t) {
      try {
        var n = await r("WAWebLidAwareContactsDB").get(t.toJid());
        return (n == null ? void 0 : n.isWorkAccount) === !0;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[wawo] failed to read the Work account flag",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("wawo-work-account-contact-read-failed"),
          !1
        );
      }
    }
    async function p(e) {
      e.length !== 0 &&
        (await u.enqueue(async function () {
          try {
            await _(e);
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[wawo] failed to store the Work account flag",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("wawo-work-account-contact-store-failed");
          }
        }));
    }
    async function _(e) {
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
        n.forEach(f));
    }
    function f(e) {
      var t = o("WAWebLidMigrationUtils").toUserLid(e);
      t != null &&
        o("WAWebBackendApi").frontendFireAndForget(
          "propagateAccountFieldsToLidContact",
          { isWorkAccount: !0, lid: t },
        );
    }
    ((l.rememberWorkSender = c),
      (l.rememberWorkAccountsFromContactSync = d),
      (l.isWorkAccountContact = m),
      (l.rememberWorkAccounts = p));
  },
  98,
);

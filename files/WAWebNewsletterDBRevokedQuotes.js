__d(
  "WAWebNewsletterDBRevokedQuotes",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebLazyLoadedRetriable",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNewsletterDBRevokedMsgQuery",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterRevokedQuote",
    "WAWebRuntimeEnvironmentUtils",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebNewsletterStoredReplyRepairJob",
        )
          .__setRef("WAWebNewsletterDBRevokedQuotes")
          .load();
      }, "NewsletterStoredReplyRepairJob"),
      m = new Map(),
      p = !1,
      _ = !1,
      f = 0,
      g = function () {};
    function h(e) {
      g = e;
    }
    function y(t) {
      if (t.length !== 0) {
        o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
          o("WAWebBackendApi").frontendFireAndForget("updateReplyQuotes", {
            updates: t.map(function (e) {
              var t = e.id,
                n = e.quotedMsg;
              return { id: t, quotedMsg: n };
            }),
          });
        try {
          g(t);
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] failed to notify repaired reply quotes",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-revoked-quote-repair-notification-failed");
        }
      }
    }
    async function C(e) {
      var t = e.filter(E);
      if (
        t.length === 0 ||
        !o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterReceivingAdminRepliesEnabled()
      )
        return e;
      var n = await k(t, e);
      return n.size === 0 ? e : L(e, n);
    }
    function b(e) {
      var t = e.flatMap(function (e) {
        var t = e.key,
          n = e.serverId;
        return n == null ? [] : [{ key: t, serverId: n }];
      });
      t.length > 0 &&
        D("updates:" + T(t), function (e) {
          return e.repairStoredNewsletterReplyQuotes(t);
        });
    }
    function v(e) {
      e.length > 0 &&
        D("parked:" + e.join(), function (t) {
          return t.recheckParkedHistoryRepairs(e);
        });
    }
    function S() {
      D("resume", function (e) {
        return e.startStoredNewsletterReplyQuoteRepair();
      });
    }
    function R(e) {
      var t = e.id,
        n = e.protocolMessageKey,
        a = e.quotedStanzaID;
      if (e.kind === o("WAWebMsgType").MsgKind.ProtocolRevoke && n != null) {
        b([{ key: n, serverId: e.serverId }]);
        return;
      }
      if (!(a == null || !E(e) || !N())) {
        var i = new (r("WAWebMsgKey"))({ id: a, remote: t.remote, fromMe: !1 }),
          l = x();
        M(i).then(function (e) {
          e &&
            l === f &&
            D("reply:" + t.toString(), function (e) {
              return e.repairStoredNewsletterReplyQuotesByKey([t]);
            });
        });
      }
    }
    function L(e, t) {
      return e.map(function (e) {
        var n = e.quotedStanzaID;
        if (n == null || !E(e)) return e;
        var r = e.id.remote;
        return t.has(I(r, n))
          ? babelHelpers.extends({}, e, {
              quotedMsg: o(
                "WAWebNewsletterRevokedQuote",
              ).createNewsletterRevokedQuote({ channel: r, quotedStanzaID: n }),
            })
          : e;
      });
    }
    function E(e) {
      return (
        o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
        e.quotedMsg != null &&
        e.quotedMsg.type !== o("WAWebMsgType").MSG_TYPE.REVOKED &&
        !r("isStringNullOrEmpty")(e.quotedStanzaID)
      );
    }
    async function k(e, t) {
      var n = new Set();
      t.forEach(function (e) {
        e.type === o("WAWebMsgType").MSG_TYPE.REVOKED &&
          o("WAWebMsgGetters").getIsNewsletterMsg(e) &&
          n.add(I(e.id.remote, e.id.id));
      });
      var a = new Map();
      return (
        e.forEach(function (e) {
          var t = e.id,
            o = e.quotedStanzaID;
          if (o != null) {
            var i = I(t.remote, o);
            n.has(i) ||
              a.set(
                i,
                new (r("WAWebMsgKey"))({ id: o, remote: t.remote, fromMe: !1 }),
              );
          }
        }),
        await Promise.all(
          Array.from(a, async function (e) {
            var t = e[0],
              a = e[1];
            try {
              (await o(
                "WAWebNewsletterDBRevokedMsgQuery",
              ).isNewsletterQuotedMessageRevoked(a)) && n.add(t);
            } catch (e) {
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter] failed to look up a deleted quoted update",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("newsletter-revoked-quote-lookup-failed");
            }
          }),
        ),
        n
      );
    }
    function I(e, t) {
      return e.toString() + "_" + t;
    }
    function T(e) {
      return e
        .map(function (e) {
          var t = e.key;
          return t.toString();
        })
        .join();
    }
    function D(e, t) {
      N() && (x(), m.set(e, t), $());
    }
    function x() {
      return (
        _ ||
          ((_ = !0),
          o("WAWebBackendEventBus").BackendEventBus.onLogout(function () {
            (f++, m.clear());
          }),
          o("WAWebBackendEventBus").BackendEventBus.onOfflineDeliveryEnd($)),
        f
      );
    }
    function $() {
      if (!N()) {
        m.clear();
        return;
      }
      p ||
        m.size === 0 ||
        ((p = !0),
        d().then(
          function (e) {
            p = !1;
            var t = f,
              n = Array.from(m.values());
            (m.clear(),
              N() &&
                n.forEach(function (n) {
                  Promise.resolve()
                    .then(function () {
                      return t === f ? n(e) : void 0;
                    })
                    .catch(P);
                }));
          },
          function (e) {
            ((p = !1), P(e));
          },
        ));
    }
    function P(e) {
      o("WALogger")
        .ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[newsletter] failed to repair stored reply quotes",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("newsletter-revoked-quote-repair-failed");
    }
    function N() {
      return (
        !o("WAWebRuntimeEnvironmentUtils").isServiceWorker() &&
        o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterReceivingAdminRepliesEnabled()
      );
    }
    async function M(e) {
      try {
        return await o(
          "WAWebNewsletterDBRevokedMsgQuery",
        ).isNewsletterQuotedMessageRevoked(e);
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] could not recheck the quoted update after storage",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("newsletter-revoked-quote-reconcile-lookup-failed"),
          !0
        );
      }
    }
    ((l.setStoredReplyQuoteRepairRecoveryHandler = h),
      (l.notifyStoredReplyQuoteRepairRecovery = y),
      (l.replaceRevokedNewsletterQuotes = C),
      (l.scheduleStoredNewsletterQuoteRepair = b),
      (l.scheduleParkedHistoryRepairRecheck = v),
      (l.resumeStoredNewsletterReplyQuoteRepair = S),
      (l.repairQuotesAfterNewsletterMessageStored = R),
      (l.replaceQuotesOfRevokedUpdates = L),
      (l.isReplyQuotingLiveUpdate = E),
      (l.toUpdateId = I));
  },
  98,
);

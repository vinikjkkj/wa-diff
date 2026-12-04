__d(
  "WAWebInviteSharableEventGuestsAction",
  [
    "$InternalEnum",
    "WALogger",
    "WAWebLidMigrationUtils",
    "WAWebSendMsgResultAction",
    "WAWebSendSharableEventInvitesAction",
    "WAWebSharableEventAddInvitationsJob",
    "WAWebSharableEventFailureLogger",
    "WAWebSharableEventInviteFailedDialog.react",
    "WAWebWamEnumEventV2ErrorType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = n("$InternalEnum")({
        Sent: "sent",
        Partial: "partial",
        Failed: "failed",
      });
    async function _(e, t, n, r) {
      var a = await f(e, t, n, r),
        i = a.failure,
        l = a.result;
      if (i == null) return l;
      var s = await o(
        "WAWebSharableEventInviteFailedDialog.react",
      ).askAfterSharableEventInviteFailure(i);
      return s ? (n == null || n.sendTapped(t.length), _(e, t, n, r)) : l;
    }
    async function f(t, n, r, a) {
      var i = n.flatMap(function (e) {
          var t = o("WAWebLidMigrationUtils").toUserLid(e.id);
          return t == null ? [] : [t];
        }),
        l = n.length - i.length;
      if (
        (l > 0 &&
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[sharable_event][invite] ",
                " picked contacts have no LID",
              ])),
            l,
          ),
        i.length === 0)
      )
        return (
          r == null || r.addFailed(null),
          {
            result: { outcome: p.Failed, invited: [] },
            failure: { successfulCount: 0, canRetry: !1 },
          }
        );
      try {
        var u = await o(
            "WAWebSharableEventAddInvitationsJob",
          ).addSharableEventInvitations(t, i),
          c = new Set(
            u.newlyAddedLids.map(function (e) {
              return e.toString();
            }),
          ),
          d = i.filter(function (e) {
            return c.has(e.toString());
          });
        if (
          (o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[sharable_event][invite] invited eventId=",
                " picked=",
                " withoutLid=",
                " newlyAdded=",
                " successful=",
                " invalid=",
                " failed=",
                " retryable=",
                "",
              ])),
            t,
            n.length,
            l,
            d.length,
            u.successfulCount,
            u.invalidCount,
            u.failedCount,
            String(u.isRetryable),
          ),
          d.length > 0)
        ) {
          var m = await g(t, d, a);
          m.isSent
            ? r == null || r.messageSent(d.length)
            : r == null || r.messageFailed(m.error, m.errorType);
        }
        var _ = n.filter(function (e) {
          var t, n;
          return c.has(
            (t =
              (n = o("WAWebLidMigrationUtils").toUserLid(e.id)) == null
                ? void 0
                : n.toString()) != null
              ? t
              : "",
          );
        });
        return l === 0 && u.failedCount === 0 && u.invalidCount === 0
          ? { result: { outcome: p.Sent, invited: _ }, failure: null }
          : (r == null || r.addPartiallyFailed(),
            {
              result: { outcome: p.Partial, invited: _ },
              failure: {
                successfulCount: u.successfulCount,
                canRetry: u.isRetryable && u.failedCount > 0,
              },
            });
      } catch (e) {
        return (
          o("WAWebSharableEventFailureLogger").logSharableEventFailure(
            "invite",
            e,
          ),
          r == null || r.addFailed(e),
          {
            result: { outcome: p.Failed, invited: [] },
            failure: { successfulCount: 0, canRetry: !0 },
          }
        );
      }
    }
    async function g(e, t, n) {
      try {
        var a,
          i,
          l,
          s = await o(
            "WAWebSendSharableEventInvitesAction",
          ).sendSharableEventInvites(e, t, n);
        if (s == null)
          return (
            o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][invite] invite message not sent: no stored event eventId=",
                  "",
                ])),
              e,
            ),
            { isSent: !1 }
          );
        var p =
          (a =
            (i = (l = s.msg) == null ? void 0 : l.id.id) != null
              ? i
              : s.msgId) != null
            ? a
            : "unknown";
        return s.messageSendResult !==
          o("WAWebSendMsgResultAction").SendMsgResult.OK
          ? (o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][invite] invite message not sent eventId=",
                  " msgId=",
                  " result=",
                  "",
                ])),
              e,
              p,
              s.messageSendResult,
            ),
            {
              errorType:
                s.messageSendResult ===
                o("WAWebSendMsgResultAction").SendMsgResult.ERROR_NETWORK
                  ? o("WAWebWamEnumEventV2ErrorType").EVENT_V2_ERROR_TYPE
                      .NETWORK_UNAVAILABLE
                  : void 0,
              isSent: !1,
            })
          : (o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][invite] invite message sent eventId=",
                  " msgId=",
                  " recipients=",
                  "",
                ])),
              e,
              p,
              t.length,
            ),
            { isSent: !0 });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[sharable_event][invite] sending invite messages failed eventId=",
                  "",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("sharable-event-invite-message-failed"),
          { error: t, isSent: !1 }
        );
      }
    }
    ((l.SharableEventInviteOutcome = p), (l.inviteSharableEventGuests = _));
  },
  98,
);

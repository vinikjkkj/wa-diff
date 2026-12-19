__d(
  "WAWebBizBroadcastStatusCohorts",
  [
    "WALogger",
    "WAWebBizBroadcastBlockedUserIds",
    "WAWebBizBroadcastStatusAudienceRows",
    "WAWebLidAwareContactsDB",
    "WAWebWid",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n;
      try {
        n = await u(t);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Status audience data read failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-status-audience-data-unavailable", {
              sampling: 0,
              sendLogsType: o("WALogger").SendLogsType.COUNTING_STAT,
              skipFBLoggerReporting: !0,
            }),
          { kind: "unavailable", reason: "data_unavailable" }
        );
      }
      if (n.kind === "unavailable") return n;
      var a = n,
        i = a.audience,
        l = a.blockedUsers,
        s = a.contacts,
        c = new Set(i.viewers),
        d = i.recipients.filter(function (e) {
          return s.has(e) && !l.has(e);
        });
      return {
        kind: "available",
        notViewed: d.filter(function (e) {
          return !c.has(e);
        }),
        viewed: d.filter(function (e) {
          return c.has(e);
        }),
      };
    }
    async function u(e) {
      var t = await o(
        "WAWebBizBroadcastStatusAudienceRows",
      ).getStatusRecipientsAndViewers(e);
      if (t == null)
        return { kind: "unavailable", reason: "identity_unmapped" };
      var n = await Promise.all([
          c(),
          o("WAWebBizBroadcastBlockedUserIds").getBlockedUserIds(),
        ]),
        r = n[0],
        a = n[1];
      return { audience: t, blockedUsers: a, contacts: r, kind: "inputs" };
    }
    async function c() {
      var e = await r("WAWebLidAwareContactsDB").all();
      return new Set(
        e
          .filter(function (e) {
            return (
              e.type === "in" &&
              r("WAWebWid").isStringLid(e.id) &&
              !r("WAWebWid").isBot(e.id) &&
              !r("WAWebWid").isPSA(e.id) &&
              !e.isEnterprise &&
              e.isHosted !== !0 &&
              e.isOrHasBeenHosted !== !0
            );
          })
          .map(function (e) {
            return o("WAWebWidFactory").createUserLidOrThrow(e.id);
          }),
      );
    }
    l.computeStatusCohorts = s;
  },
  98,
);

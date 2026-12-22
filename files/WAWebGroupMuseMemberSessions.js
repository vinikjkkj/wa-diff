__d(
  "WAWebGroupMuseMemberSessions",
  [
    "WAWebGroupMetadataCollection",
    "WAWebGroupMuseMemberGating",
    "WAWebGroupMuseMemberTicketGQL",
    "WAWebGroupMuseMemberVmTransport",
    "WAWebHatchVmApi",
    "WAWebL10N",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = {
        detail: "Group member session hold was released",
        kind: "failure",
        reason: "NO_CHANNEL",
      },
      u = { kind: "refused", refusal: "not_enabled" },
      c = new Map();
    function d(e) {
      var t, n;
      if (
        !o(
          "WAWebGroupMuseMemberGating",
        ).isGroupMuseMemberAccessEnabledWithoutExposure()
      )
        return { kind: "refused", refusal: "gate_off" };
      var r = (t = c.get(e)) != null ? t : m(e);
      return (
        (n = r.stopWatching) != null ||
          (r.stopWatching = y(e, function () {
            return r.transport.invalidate();
          })),
        { hold: _(r), kind: "session" }
      );
    }
    function m(e) {
      var t = new (r("WAWebGroupMuseMemberVmTransport"))({
          acceptLanguage: r("WAWebL10N").getFullLocale(),
          requestTicket: function () {
            return p(e);
          },
        }),
        n = {
          groupWid: e,
          holds: 0,
          linger: null,
          stopWatching: null,
          transport: t,
        };
      return (c.set(e, n), n);
    }
    async function p(e) {
      if (o("WAWebGroupMuseMemberGating").areGroupMuseMemberEntryPointsHidden())
        return u;
      var t = await o(
        "WAWebGroupMuseMemberTicketGQL",
      ).requestGroupMuseMemberTicket(e);
      return (
        t.kind === "refused" &&
          t.refusal === "not_enabled" &&
          o("WAWebGroupMuseMemberGating").hideGroupMuseMemberEntryPoints(),
        t
      );
    }
    function _(e) {
      ((e.holds += 1),
        e.linger != null && (self.clearTimeout(e.linger), (e.linger = null)));
      var t = e.transport,
        n = !1,
        r = function () {
          return n;
        },
        a = f(t, r);
      return {
        api: new (o("WAWebHatchVmApi").WAWebHatchVmApi)(a),
        connectionID: function () {
          return t.connectionID();
        },
        invalidate: function () {
          n || t.invalidate();
        },
        pinnedApi: function (n) {
          return new (o("WAWebHatchVmApi").WAWebHatchVmApi)(f(t.pinned(n), r));
        },
        refusal: function () {
          return t.refusal();
        },
        release: function () {
          n || ((n = !0), g(e));
        },
        remainingSessionMs: function () {
          return t.remainingSessionMs();
        },
        resetAttempt: function () {
          return t.resetAttempt();
        },
        transport: a,
      };
    }
    function f(e, t) {
      return {
        openStream: function (r, o) {
          return t() ? null : e.openStream(r, o);
        },
        send: function (r) {
          return t() ? Promise.resolve(s) : e.send(r);
        },
      };
    }
    function g(t) {
      ((t.holds -= 1),
        t.holds === 0 &&
          (t.linger = self.setTimeout(function () {
            return h(t);
          }, e)));
    }
    function h(e) {
      (c.get(e.groupWid) === e && c.delete(e.groupWid),
        e.stopWatching == null || e.stopWatching(),
        e.transport.invalidate());
    }
    function y(e, t) {
      var n,
        a =
          (n = r("WAWebGroupMetadataCollection").get(e)) == null
            ? void 0
            : n.participants;
      if (a == null) return null;
      var i = function (n) {
        o("WAWebUserUtils").isMeAccount(n.id) &&
          queueMicrotask(function () {
            a.iAmMember() || t();
          });
      };
      return (
        a.on("remove", i),
        function () {
          a.off("remove", i);
        }
      );
    }
    l.acquireGroupMuseMemberSession = d;
  },
  98,
);

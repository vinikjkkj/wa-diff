__d(
  "WAWebOrgManagedChannelsRepository",
  [
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebNetworkStatus",
    "WAWebNewsletterMetadataCollection",
    "WAWebOrgAdminGraphQL",
    "WAWebOrgManagedRows",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e5,
      u = 60 * 1e3,
      c = 60 * 1e3,
      d = [],
      m = new Map(),
      p = new Map(),
      _ = new Map(),
      f = new Map(),
      g = new Map(),
      h = A();
    function y() {
      return h;
    }
    function C(e, t) {
      return (
        m.set(t, e),
        function () {
          m.delete(t);
        }
      );
    }
    function b(e) {
      var t,
        n = (t = p.get(e)) == null ? void 0 : t.pendingRead;
      if (n != null) return n;
      var r = k(e, function () {
          return T(e);
        }),
        o = p.get(e);
      return (
        o != null && p.set(e, babelHelpers.extends({}, o, { pendingRead: r })),
        r
      );
    }
    async function v(e) {
      var t;
      (await ((t = p.get(e)) == null ? void 0 : t.pendingRead),
        Array.from(m.values()).includes(e) && (await b(e)));
    }
    function S(e, t) {
      return k(
        e,
        async function () {
          var n = await t();
          if (n.status !== "success") return n;
          await T(e);
          var r = N(e).channels.find(function (e) {
            return e.id === n.channel.id;
          });
          return (r == null && E(e, n.channel), n);
        },
        !0,
      );
    }
    function R(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        g.set(t, { keptUntil: o("WATimeUtils").unixTimeMs() + c, name: n });
        var r = N(e);
        r.channels.some(function (e) {
          return e.id === t && e.name !== n;
        }) &&
          M(
            e,
            babelHelpers.extends({}, r, {
              channels: r.channels.map(function (e) {
                return e.id === t
                  ? babelHelpers.extends({}, e, { name: n })
                  : e;
              }),
            }),
          );
      }
    }
    function L(e) {
      (_.set(e, o("WATimeUtils").unixTimeMs() + s),
        h.listStateByOrgID.forEach(function (e, t) {
          var n = P(e.channels);
          n.length !== e.channels.length &&
            M(t, babelHelpers.extends({}, e, { channels: n }));
        }));
    }
    function E(e, t) {
      f.set(t.id, o("WATimeUtils").unixTimeMs() + u);
      var n = N(e),
        r = P(
          [].concat(
            x([t]),
            n.channels.filter(function (e) {
              return e.id !== t.id;
            }),
          ),
        );
      M(e, babelHelpers.extends({}, n, { channels: r }));
    }
    function k(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var o = p.get(e),
        a =
          o == null
            ? t()
            : o.tail.then(
                function () {
                  return t();
                },
                function () {
                  return t();
                },
              );
      return (
        p.set(e, {
          pendingRead: n
            ? null
            : (r = o == null ? void 0 : o.pendingRead) != null
              ? r
              : null,
          tail: a,
        }),
        a.then(
          function () {
            return I(e, a);
          },
          function () {
            return I(e, a);
          },
        ),
        a
      );
    }
    function I(e, t) {
      var n = p.get(e);
      if (n != null) {
        var r = n.pendingRead === t ? null : n.pendingRead;
        n.tail === t && r == null
          ? p.delete(e)
          : r !== n.pendingRead &&
            p.set(e, babelHelpers.extends({}, n, { pendingRead: r }));
      }
    }
    function T(e) {
      var t = P(N(e).channels);
      return (
        M(e, {
          channels: t,
          error: null,
          status: t.length === 0 ? "loading" : "refreshing",
        }),
        D(e)
      );
    }
    async function D(t) {
      try {
        var n = await o("WAWebOrgAdminGraphQL").loadOrgAdminChannels(t);
        M(t, { channels: $(t, x(P(n))), error: null, status: "ready" });
      } catch (n) {
        var a = o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-admin] managed channels request failed: ",
              "",
            ])),
          o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(n),
        );
        r("WAWebNetworkStatus").online &&
          a
            .catching(r("getErrorSafe")(n))
            .sendLogs("org-admin-managed-channels-load-failed");
        var i = N(t);
        M(t, {
          channels: i.channels,
          error: r("getErrorSafe")(n),
          status: "error",
        });
      }
    }
    function x(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.map(function (e) {
        var n = g.get(e.id);
        return n == null || n.name === e.name || n.keptUntil <= t
          ? (g.delete(e.id), e)
          : babelHelpers.extends({}, e, { name: n.name });
      });
    }
    function $(e, t) {
      t.forEach(function (e) {
        var t = e.id;
        return f.delete(t);
      });
      var n = o("WATimeUtils").unixTimeMs();
      return [].concat(
        N(e).channels.filter(function (e) {
          var t,
            r = e.id;
          return ((t = f.get(r)) != null ? t : 0) > n;
        }),
        t,
      );
    }
    function P(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.filter(function (e) {
        var n,
          a,
          i = e.id;
        return (
          ((n = _.get(i)) != null ? n : 0) <= t &&
          ((a = r("WAWebNewsletterMetadataCollection").get(
            o("WAJids").toNewsletterJid(i),
          )) == null
            ? void 0
            : a.terminated) !== !0
        );
      });
    }
    function N(e) {
      var t;
      return (t = h.listStateByOrgID.get(e)) != null
        ? t
        : { channels: d, error: null, status: "idle" };
    }
    function M(e, t) {
      var n = new Map(h.listStateByOrgID);
      (n.set(
        e,
        babelHelpers.extends({}, t, {
          channels: o("WAWebOrgManagedRows").keepRowsIfEqual(
            N(e).channels,
            t.channels,
          ),
        }),
      ),
        (h = babelHelpers.extends({}, h, { listStateByOrgID: n })),
        w());
    }
    function w() {
      m.forEach(function (e, t) {
        return t();
      });
    }
    function A() {
      return { listStateByOrgID: new Map() };
    }
    ((l.getOrgManagedChannelsRepositorySnapshot = y),
      (l.subscribeToOrgManagedChannelsRepository = C),
      (l.refreshOrgManagedChannels = b),
      (l.refreshOrgManagedChannelsAfterPendingRead = v),
      (l.runOrgManagedChannelCreation = S),
      (l.renameOrgManagedChannel = R),
      (l.removeOrgManagedChannel = L));
  },
  98,
);

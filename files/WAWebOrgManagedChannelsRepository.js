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
      u = 15 * 1e3,
      c = 60 * 1e3,
      d = 60 * 1e3,
      m = [],
      p = new Map(),
      _ = new Map(),
      f = new Map(),
      g = new Map(),
      h = new Map(),
      y = new Map(),
      C = B();
    function b() {
      return C;
    }
    function v(e, t) {
      return (
        p.set(t, e),
        function () {
          p.delete(t);
        }
      );
    }
    function S(e) {
      var t,
        n = (t = _.get(e)) == null ? void 0 : t.pendingRead;
      if (n != null) return n;
      var r = D(e, function () {
          return $(e);
        }),
        o = _.get(e);
      return (
        o != null && _.set(e, babelHelpers.extends({}, o, { pendingRead: r })),
        r
      );
    }
    function R(e) {
      var t,
        n = (t = f.get(e)) != null ? t : 0;
      return A(e).status !== "error" &&
        Math.abs(o("WATimeUtils").unixTimeMs() - n) < u
        ? Promise.resolve()
        : S(e);
    }
    async function L(e) {
      var t;
      (await ((t = _.get(e)) == null ? void 0 : t.pendingRead),
        Array.from(p.values()).includes(e) && (await S(e)));
    }
    function E(e, t) {
      return D(
        e,
        async function () {
          var n = await t();
          if (n.status !== "success") return n;
          await $(e);
          var r = A(e).channels.find(function (e) {
            return e.id === n.channel.id;
          });
          return (r == null && T(e, n.channel), n);
        },
        !0,
      );
    }
    function k(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        y.set(t, { keptUntil: o("WATimeUtils").unixTimeMs() + d, name: n });
        var r = A(e);
        r.channels.some(function (e) {
          return e.id === t && e.name !== n;
        }) &&
          F(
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
    function I(e) {
      (g.set(e, o("WATimeUtils").unixTimeMs() + s),
        C.listStateByOrgID.forEach(function (e, t) {
          var n = w(e.channels);
          n.length !== e.channels.length &&
            F(t, babelHelpers.extends({}, e, { channels: n }));
        }));
    }
    function T(e, t) {
      h.set(t.id, o("WATimeUtils").unixTimeMs() + c);
      var n = A(e),
        r = w(
          [].concat(
            N([t]),
            n.channels.filter(function (e) {
              return e.id !== t.id;
            }),
          ),
        );
      F(e, babelHelpers.extends({}, n, { channels: r }));
    }
    function D(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var o = _.get(e),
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
        _.set(e, {
          pendingRead: n
            ? null
            : (r = o == null ? void 0 : o.pendingRead) != null
              ? r
              : null,
          tail: a,
        }),
        a.then(
          function () {
            return x(e, a);
          },
          function () {
            return x(e, a);
          },
        ),
        a
      );
    }
    function x(e, t) {
      var n = _.get(e);
      if (n != null) {
        var r = n.pendingRead === t ? null : n.pendingRead;
        n.tail === t && r == null
          ? _.delete(e)
          : r !== n.pendingRead &&
            _.set(e, babelHelpers.extends({}, n, { pendingRead: r }));
      }
    }
    function $(e) {
      var t = A(e),
        n = t.channels,
        r = t.status,
        o = w(n);
      return (
        F(e, {
          channels: o,
          error: null,
          status: r === "ready" || o.length > 0 ? "refreshing" : "loading",
        }),
        P(e)
      );
    }
    async function P(t) {
      f.set(t, o("WATimeUtils").unixTimeMs());
      try {
        var n = await o("WAWebOrgAdminGraphQL").loadOrgAdminChannels(t);
        F(t, { channels: M(t, N(w(n))), error: null, status: "ready" });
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
        var i = A(t);
        F(t, {
          channels: i.channels,
          error: r("getErrorSafe")(n),
          status: "error",
        });
      }
    }
    function N(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.map(function (e) {
        var n = y.get(e.id);
        return n == null || n.name === e.name || n.keptUntil <= t
          ? (y.delete(e.id), e)
          : babelHelpers.extends({}, e, { name: n.name });
      });
    }
    function M(e, t) {
      t.forEach(function (e) {
        var t = e.id;
        return h.delete(t);
      });
      var n = o("WATimeUtils").unixTimeMs();
      return [].concat(
        A(e).channels.filter(function (e) {
          var t,
            r = e.id;
          return ((t = h.get(r)) != null ? t : 0) > n;
        }),
        t,
      );
    }
    function w(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.filter(function (e) {
        var n,
          a,
          i = e.id;
        return (
          ((n = g.get(i)) != null ? n : 0) <= t &&
          ((a = r("WAWebNewsletterMetadataCollection").get(
            o("WAJids").toNewsletterJid(i),
          )) == null
            ? void 0
            : a.terminated) !== !0
        );
      });
    }
    function A(e) {
      var t;
      return (t = C.listStateByOrgID.get(e)) != null
        ? t
        : { channels: m, error: null, status: "idle" };
    }
    function F(e, t) {
      var n = new Map(C.listStateByOrgID);
      (n.set(
        e,
        babelHelpers.extends({}, t, {
          channels: o("WAWebOrgManagedRows").keepRowsIfEqual(
            A(e).channels,
            t.channels,
          ),
        }),
      ),
        (C = babelHelpers.extends({}, C, { listStateByOrgID: n })),
        O());
    }
    function O() {
      p.forEach(function (e, t) {
        return t();
      });
    }
    function B() {
      return { listStateByOrgID: new Map() };
    }
    ((l.getOrgManagedChannelsRepositorySnapshot = b),
      (l.subscribeToOrgManagedChannelsRepository = v),
      (l.refreshOrgManagedChannels = S),
      (l.refreshOrgManagedChannelsUnlessRecent = R),
      (l.refreshOrgManagedChannelsAfterPendingRead = L),
      (l.runOrgManagedChannelCreation = E),
      (l.renameOrgManagedChannel = k),
      (l.removeOrgManagedChannel = I));
  },
  98,
);

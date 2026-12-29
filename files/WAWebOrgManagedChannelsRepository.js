__d(
  "WAWebOrgManagedChannelsRepository",
  [
    "WAJids",
    "WALogger",
    "WATimeUtils",
    "WAWebNetworkStatus",
    "WAWebNewsletterMetadataCollection",
    "WAWebOrgAdminAccessAfterRefusal",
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
      C = new Map(),
      b = U();
    function v() {
      return b;
    }
    function S(e, t) {
      return (
        p.set(t, e),
        function () {
          p.delete(t);
        }
      );
    }
    function R(e) {
      var t,
        n = (t = _.get(e)) == null ? void 0 : t.pendingRead;
      if (n != null) return n;
      var r = $(e, function () {
          return N(e);
        }),
        o = _.get(e);
      return (
        o != null && _.set(e, babelHelpers.extends({}, o, { pendingRead: r })),
        r
      );
    }
    function L(e) {
      var t,
        n = (t = f.get(e)) != null ? t : 0;
      return B(e).status !== "error" &&
        Math.abs(o("WATimeUtils").unixTimeMs() - n) < u
        ? Promise.resolve()
        : R(e);
    }
    async function E(e) {
      var t;
      (await ((t = _.get(e)) == null ? void 0 : t.pendingRead),
        Array.from(p.values()).includes(e) && (await R(e)));
    }
    function k(e, t) {
      return $(
        e,
        async function () {
          var n = await t();
          if (n.status !== "success") return n;
          await N(e);
          var r = B(e).channels.find(function (e) {
            return e.id === n.channel.id;
          });
          return (r == null && x(e, n.channel), n);
        },
        !0,
      );
    }
    function I(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        y.set(t, { keptUntil: o("WATimeUtils").unixTimeMs() + d, name: n });
        var r = B(e);
        r.channels.some(function (e) {
          return e.id === t && e.name !== n;
        }) &&
          W(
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
    function T(e, t, n) {
      var r = w(e, t, n);
      b.listStateByOrgID.forEach(function (t, n) {
        t.channels.some(function (t) {
          return t.id === e && t.followerCount !== r;
        }) &&
          W(
            n,
            babelHelpers.extends({}, t, {
              channels: t.channels.map(function (t) {
                return t.id === e
                  ? babelHelpers.extends({}, t, { followerCount: r })
                  : t;
              }),
            }),
          );
      });
    }
    function D(e) {
      (g.set(e, o("WATimeUtils").unixTimeMs() + s),
        b.listStateByOrgID.forEach(function (e, t) {
          var n = O(e.channels);
          n.length !== e.channels.length &&
            W(t, babelHelpers.extends({}, e, { channels: n }));
        }));
    }
    function x(e, t) {
      h.set(t.id, o("WATimeUtils").unixTimeMs() + c);
      var n = B(e),
        r = O(
          [].concat(
            A([t]),
            n.channels.filter(function (e) {
              return e.id !== t.id;
            }),
          ),
        );
      W(e, babelHelpers.extends({}, n, { channels: r }));
    }
    function $(e, t, n) {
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
            return P(e, a);
          },
          function () {
            return P(e, a);
          },
        ),
        a
      );
    }
    function P(e, t) {
      var n = _.get(e);
      if (n != null) {
        var r = n.pendingRead === t ? null : n.pendingRead;
        n.tail === t && r == null
          ? _.delete(e)
          : r !== n.pendingRead &&
            _.set(e, babelHelpers.extends({}, n, { pendingRead: r }));
      }
    }
    function N(e) {
      var t = B(e),
        n = t.channels,
        r = t.status,
        o = O(n);
      return (
        W(e, {
          channels: o,
          error: null,
          status: r === "ready" || o.length > 0 ? "refreshing" : "loading",
        }),
        M(e)
      );
    }
    async function M(t) {
      f.set(t, o("WATimeUtils").unixTimeMs());
      try {
        var n = o("WATimeUtils").monotonicTime(),
          a = (await o("WAWebOrgAdminGraphQL").loadOrgAdminChannels(t)).map(
            function (e) {
              return babelHelpers.extends({}, e, {
                followerCount: w(e.id, e.followerCount, n),
              });
            },
          );
        W(t, { channels: F(t, A(O(a))), error: null, status: "ready" });
      } catch (n) {
        o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(n);
        var i = o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-admin] managed channels request failed: ",
              "",
            ])),
          o("WAWebOrgAdminGraphQL").getOrgAdminServerFailureReason(n),
        );
        r("WAWebNetworkStatus").online &&
          i
            .catching(r("getErrorSafe")(n))
            .sendLogs("org-admin-managed-channels-load-failed");
        var l = B(t);
        W(t, {
          channels: l.channels,
          error: r("getErrorSafe")(n),
          status: "error",
        });
      }
    }
    function w(e, t, n) {
      var r = C.get(e);
      return t == null || (r != null && r.askedAt > n)
        ? r == null
          ? void 0
          : r.followerCount
        : (C.set(e, { askedAt: n, followerCount: t }), t);
    }
    function A(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.map(function (e) {
        var n = y.get(e.id);
        return n == null || n.name === e.name || n.keptUntil <= t
          ? (y.delete(e.id), e)
          : babelHelpers.extends({}, e, { name: n.name });
      });
    }
    function F(e, t) {
      t.forEach(function (e) {
        var t = e.id;
        return h.delete(t);
      });
      var n = o("WATimeUtils").unixTimeMs();
      return [].concat(
        B(e).channels.filter(function (e) {
          var t,
            r = e.id;
          return ((t = h.get(r)) != null ? t : 0) > n;
        }),
        t,
      );
    }
    function O(e) {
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
    function B(e) {
      var t;
      return (t = b.listStateByOrgID.get(e)) != null
        ? t
        : { channels: m, error: null, status: "idle" };
    }
    function W(e, t) {
      var n = new Map(b.listStateByOrgID);
      (n.set(
        e,
        babelHelpers.extends({}, t, {
          channels: o("WAWebOrgManagedRows").keepRowsIfEqual(
            B(e).channels,
            t.channels,
          ),
        }),
      ),
        (b = babelHelpers.extends({}, b, { listStateByOrgID: n })),
        q());
    }
    function q() {
      p.forEach(function (e, t) {
        return t();
      });
    }
    function U() {
      return { listStateByOrgID: new Map() };
    }
    ((l.getOrgManagedChannelsRepositorySnapshot = v),
      (l.subscribeToOrgManagedChannelsRepository = S),
      (l.refreshOrgManagedChannels = R),
      (l.refreshOrgManagedChannelsUnlessRecent = L),
      (l.refreshOrgManagedChannelsAfterPendingRead = E),
      (l.runOrgManagedChannelCreation = k),
      (l.renameOrgManagedChannel = I),
      (l.updateOrgManagedChannelFollowerCount = T),
      (l.removeOrgManagedChannel = D));
  },
  98,
);

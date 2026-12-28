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
      C = W();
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
      var r = x(e, function () {
          return P(e);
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
      return F(e).status !== "error" &&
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
      return x(
        e,
        async function () {
          var n = await t();
          if (n.status !== "success") return n;
          await P(e);
          var r = F(e).channels.find(function (e) {
            return e.id === n.channel.id;
          });
          return (r == null && D(e, n.channel), n);
        },
        !0,
      );
    }
    function k(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        y.set(t, { keptUntil: o("WATimeUtils").unixTimeMs() + d, name: n });
        var r = F(e);
        r.channels.some(function (e) {
          return e.id === t && e.name !== n;
        }) &&
          O(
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
    function I(e, t) {
      C.listStateByOrgID.forEach(function (n, r) {
        n.channels.some(function (n) {
          return n.id === e && n.followerCount !== t;
        }) &&
          O(
            r,
            babelHelpers.extends({}, n, {
              channels: n.channels.map(function (n) {
                return n.id === e
                  ? babelHelpers.extends({}, n, { followerCount: t })
                  : n;
              }),
            }),
          );
      });
    }
    function T(e) {
      (g.set(e, o("WATimeUtils").unixTimeMs() + s),
        C.listStateByOrgID.forEach(function (e, t) {
          var n = A(e.channels);
          n.length !== e.channels.length &&
            O(t, babelHelpers.extends({}, e, { channels: n }));
        }));
    }
    function D(e, t) {
      h.set(t.id, o("WATimeUtils").unixTimeMs() + c);
      var n = F(e),
        r = A(
          [].concat(
            M([t]),
            n.channels.filter(function (e) {
              return e.id !== t.id;
            }),
          ),
        );
      O(e, babelHelpers.extends({}, n, { channels: r }));
    }
    function x(e, t, n) {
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
            return $(e, a);
          },
          function () {
            return $(e, a);
          },
        ),
        a
      );
    }
    function $(e, t) {
      var n = _.get(e);
      if (n != null) {
        var r = n.pendingRead === t ? null : n.pendingRead;
        n.tail === t && r == null
          ? _.delete(e)
          : r !== n.pendingRead &&
            _.set(e, babelHelpers.extends({}, n, { pendingRead: r }));
      }
    }
    function P(e) {
      var t = F(e),
        n = t.channels,
        r = t.status,
        o = A(n);
      return (
        O(e, {
          channels: o,
          error: null,
          status: r === "ready" || o.length > 0 ? "refreshing" : "loading",
        }),
        N(e)
      );
    }
    async function N(t) {
      f.set(t, o("WATimeUtils").unixTimeMs());
      try {
        var n = await o("WAWebOrgAdminGraphQL").loadOrgAdminChannels(t);
        O(t, { channels: w(t, M(A(n))), error: null, status: "ready" });
      } catch (n) {
        o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(n);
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
        var i = F(t);
        O(t, {
          channels: i.channels,
          error: r("getErrorSafe")(n),
          status: "error",
        });
      }
    }
    function M(e) {
      var t = o("WATimeUtils").unixTimeMs();
      return e.map(function (e) {
        var n = y.get(e.id);
        return n == null || n.name === e.name || n.keptUntil <= t
          ? (y.delete(e.id), e)
          : babelHelpers.extends({}, e, { name: n.name });
      });
    }
    function w(e, t) {
      t.forEach(function (e) {
        var t = e.id;
        return h.delete(t);
      });
      var n = o("WATimeUtils").unixTimeMs();
      return [].concat(
        F(e).channels.filter(function (e) {
          var t,
            r = e.id;
          return ((t = h.get(r)) != null ? t : 0) > n;
        }),
        t,
      );
    }
    function A(e) {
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
    function F(e) {
      var t;
      return (t = C.listStateByOrgID.get(e)) != null
        ? t
        : { channels: m, error: null, status: "idle" };
    }
    function O(e, t) {
      var n = new Map(C.listStateByOrgID);
      (n.set(
        e,
        babelHelpers.extends({}, t, {
          channels: o("WAWebOrgManagedRows").keepRowsIfEqual(
            F(e).channels,
            t.channels,
          ),
        }),
      ),
        (C = babelHelpers.extends({}, C, { listStateByOrgID: n })),
        B());
    }
    function B() {
      p.forEach(function (e, t) {
        return t();
      });
    }
    function W() {
      return { listStateByOrgID: new Map() };
    }
    ((l.getOrgManagedChannelsRepositorySnapshot = b),
      (l.subscribeToOrgManagedChannelsRepository = v),
      (l.refreshOrgManagedChannels = S),
      (l.refreshOrgManagedChannelsUnlessRecent = R),
      (l.refreshOrgManagedChannelsAfterPendingRead = L),
      (l.runOrgManagedChannelCreation = E),
      (l.renameOrgManagedChannel = k),
      (l.updateOrgManagedChannelFollowerCount = I),
      (l.removeOrgManagedChannel = T));
  },
  98,
);

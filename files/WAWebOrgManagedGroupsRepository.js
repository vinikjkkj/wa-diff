__d(
  "WAWebOrgManagedGroupsRepository",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebNetworkStatus",
    "WAWebOrgAdminAccessAfterRefusal",
    "WAWebOrgAdminGroupParticipantsAction",
    "WAWebOrgAdminRefusal",
    "WAWebOrgManagedGroupDetailAdapter",
    "WAWebOrgManagedGroupListAdapter",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 15e3,
      c = 60 * 1e3,
      d = [],
      m = new Set(),
      p = new Map(),
      _ = new Map(),
      f = new Set(),
      g = new Set(),
      h = new Map(),
      y = new Set(),
      C = new Map(),
      b = new Set(),
      v = ne();
    function S() {
      return v;
    }
    function R(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function L(e) {
      var t = le(e);
      return _.has(t)
        ? D(e)
        : (G(e),
          re(e, t, function () {
            return W(e);
          }));
    }
    function E(e) {
      return H(h.get(e), u) ? Promise.resolve() : L(e);
    }
    function k(e, t) {
      var n = se(e, t);
      return _.has(n)
        ? x(e, t)
        : (j(e, t),
          re(e, n, function () {
            return w(e, t);
          }));
    }
    async function I(e, t) {
      (await oe(e, [
        {
          read: function () {
            return F(e, t);
          },
          taskKey: se(e, t),
        },
      ]),
        Q(e, t).status === "error" && (await L(e)));
    }
    async function T(e, t) {
      (await oe(e, [
        {
          read: function () {
            return W(e);
          },
          taskKey: le(e),
        },
        {
          read: function () {
            return z(e, t);
          },
          taskKey: se(e, t),
        },
      ]),
        O(e, t));
    }
    function D(e) {
      var t = le(e);
      return (
        g.add(t),
        _.delete(t),
        re(e, t, async function () {
          B(t, K(e)) && (await W(e));
        })
      );
    }
    function x(e, t) {
      var n = se(e, t);
      return (
        g.add(n),
        _.delete(n),
        re(e, n, async function () {
          B(n, Q(e, t)) && (await w(e, t));
        })
      );
    }
    function $(e, t) {
      return (
        ie(e),
        ae(e, function () {
          return t({
            refreshGroupAfterMutation: function (n) {
              return A(e, n);
            },
          });
        })
      );
    }
    function P(e, t) {
      var n = K(e);
      n.groups.some(function (e) {
        var n = e.gid;
        return n === t.gid;
      }) ||
        (C.set(se(e, t.gid), o("WATimeUtils").unixTimeMs()),
        X(e, babelHelpers.extends({}, n, { groups: [t].concat(n.groups) })));
    }
    function N(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        var r = t.toString();
        b.forEach(function (e) {
          return e.set(r, n);
        });
        var a = v,
          i = a.listStateByOrgID,
          l = i.get(e),
          s =
            l == null
              ? void 0
              : l.groups.find(function (e) {
                  var t = e.gid;
                  return (
                    o(
                      "WAWebOrgAdminGroupParticipantsAction",
                    ).getOrgAdminGroupJid(t) === r
                  );
                });
        s != null &&
          s.subject !== n &&
          ee({
            listStateByOrgID: Z(e, babelHelpers.extends({}, s, { subject: n })),
          });
      }
    }
    function M(e, t, n, r) {
      var o,
        a = new Set(
          n.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        i = new Map(v.emailInviteNotSentByOrgID.get(e)),
        l = [].concat(
          ((o = i.get(t)) != null ? o : []).filter(function (e) {
            var t = e.key;
            return !a.has(t);
          }),
          n.filter(function (e) {
            return e.source === "roster" && r.has(e.rosterEntry.id);
          }),
        );
      if (l.length > 0) i.set(t, l);
      else if (!i.delete(t)) return;
      var s = new Map(v.emailInviteNotSentByOrgID);
      (s.set(e, i), ee({ emailInviteNotSentByOrgID: s }));
    }
    async function w(e, t) {
      (await z(e, t), Q(e, t).status === "error" && L(e));
    }
    async function A(e, t) {
      (await F(e, t), Q(e, t).status === "error" && (await W(e)));
    }
    async function F(e, t) {
      await z(e, t);
      var n = Q(e, t),
        r = n.group,
        o = n.status;
      o === "ready" && r != null && y.has(e) && P(e, r);
    }
    function O(e, t) {
      var n = Q(e, t);
      if (!(n.status !== "ready" || n.group == null)) {
        var r = Z(e, n.group);
        r !== v.listStateByOrgID && ee({ listStateByOrgID: r });
      }
    }
    function B(e, t) {
      var n = t.error,
        r = t.status;
      return (
        r === "error" &&
        g.has(e) &&
        !o("WAWebOrgAdminRefusal").isOrgAdminRefusal(n)
      );
    }
    async function W(t) {
      (f.delete(le(t)),
        g.delete(le(t)),
        h.set(t, o("WATimeUtils").unixTimeMs()),
        G(t));
      var n = U();
      try {
        var a = (
          await o("WAWebOrgManagedGroupListAdapter").loadOrgManagedGroupList(t)
        ).map(function (e) {
          return V(e, n);
        });
        (y.add(t), X(t, { error: null, groups: q(t, a), status: "ready" }));
      } catch (n) {
        o("WAWebOrgAdminAccessAfterRefusal").checkOrgAdminAccessAfterRefusal(n);
        var i = K(t),
          l = r("getErrorSafe")(n),
          s = o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group list refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          s.catching(l).sendLogs("org-managed-groups-list-refresh-failed"),
          f.add(le(t)),
          X(t, { error: l, groups: i.groups, status: "error" }));
      } finally {
        b.delete(n);
      }
    }
    function q(e, t) {
      return (
        t.forEach(function (t) {
          var n = t.gid;
          return C.delete(se(e, n));
        }),
        [].concat(
          K(e).groups.filter(function (t) {
            var n = t.gid;
            return H(C.get(se(e, n)), c);
          }),
          t,
        )
      );
    }
    function U() {
      var e = new Map();
      return (b.add(e), e);
    }
    function V(e, t) {
      var n = t.get(
        o("WAWebOrgAdminGroupParticipantsAction").getOrgAdminGroupJid(e.gid),
      );
      return n == null ? e : babelHelpers.extends({}, e, { subject: n });
    }
    function H(e, t) {
      var n = o("WATimeUtils").unixTimeMs() - (e != null ? e : 0);
      return n >= 0 && n < t;
    }
    function G(e) {
      var t = K(e),
        n = t.groups,
        r = n.length > 0 || y.has(e);
      X(e, { error: null, groups: n, status: r ? "refreshing" : "loading" });
    }
    async function z(e, t) {
      (f.delete(se(e, t)), g.delete(se(e, t)));
      var n = Q(e, t);
      Y(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
      var a = U();
      try {
        var i = V(
          await o(
            "WAWebOrgManagedGroupDetailAdapter",
          ).loadOrgManagedGroupDetail(e, t),
          a,
        );
        ee({
          detailStateByOrgID: J(e, t, {
            error: null,
            group: i,
            status: "ready",
          }),
          listStateByOrgID: Z(e, i),
        });
      } catch (n) {
        var l = Q(e, t),
          u = r("getErrorSafe")(n),
          c = o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group detail refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          c.catching(u).sendLogs("org-managed-group-detail-refresh-failed"),
          f.add(se(e, t)),
          Y(e, t, { error: u, group: l.group, status: "error" }));
      } finally {
        b.delete(a);
      }
    }
    function j(e, t) {
      var n = Q(e, t);
      Y(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
    }
    function K(e) {
      var t;
      return (t = v.listStateByOrgID.get(e)) != null
        ? t
        : { error: null, groups: d, status: "idle" };
    }
    function Q(e, t) {
      var n, r;
      return (n =
        (r = v.detailStateByOrgID.get(e)) == null ? void 0 : r.get(t)) != null
        ? n
        : { error: null, group: null, status: "idle" };
    }
    function X(e, t) {
      var n = new Map(v.listStateByOrgID);
      (n.set(e, t), ee({ listStateByOrgID: n }));
    }
    function Y(e, t, n) {
      ee({ detailStateByOrgID: J(e, t, n) });
    }
    function J(e, t, n) {
      var r,
        o = new Map(v.detailStateByOrgID),
        a = new Map((r = o.get(e)) != null ? r : []);
      return (a.set(t, n), o.set(e, a), o);
    }
    function Z(e, t) {
      var n = K(e),
        r = n.groups.findIndex(function (e) {
          return e.gid === t.gid;
        });
      return r === -1
        ? v.listStateByOrgID
        : new Map(v.listStateByOrgID).set(
            e,
            babelHelpers.extends({}, n, {
              groups: n.groups.map(function (e, n) {
                var o;
                return n === r
                  ? babelHelpers.extends({}, e, t, {
                      pictureURI: (o = e.pictureURI) != null ? o : t.pictureURI,
                    })
                  : e;
              }),
            }),
          );
    }
    function ee(e) {
      ((v = babelHelpers.extends({}, v, e)), te());
    }
    function te() {
      m.forEach(function (e) {
        return e();
      });
    }
    function ne() {
      return {
        detailStateByOrgID: new Map(),
        emailInviteNotSentByOrgID: new Map(),
        listStateByOrgID: new Map(),
      };
    }
    function re(e, t, n) {
      var r = _.get(t);
      if (r != null) return r;
      var o = ae(e, n).finally(function () {
        _.get(t) === o && _.delete(t);
      });
      return (_.set(t, o), o);
    }
    function oe(e, t) {
      return (
        ie(e),
        t.forEach(function (e) {
          var t = e.taskKey;
          return f.add(t);
        }),
        ae(e, async function () {
          (await Promise.resolve(),
            await Promise.all(
              t
                .filter(function (e) {
                  var t = e.taskKey;
                  return f.has(t);
                })
                .map(function (e) {
                  var t = e.read;
                  return t();
                }),
            ));
        })
      );
    }
    function ae(e, t) {
      var n = p.get(e),
        r = n == null ? t() : n.then(t),
        o = r
          .then(
            function () {},
            function () {},
          )
          .finally(function () {
            p.get(e) === o && p.delete(e);
          });
      return (p.set(e, o), r);
    }
    function ie(e) {
      _.delete(le(e));
      var t = "detail\0" + e + "\0";
      _.forEach(function (e, n) {
        n.startsWith(t) && _.delete(n);
      });
    }
    function le(e) {
      return "list\0" + e;
    }
    function se(e, t) {
      return "detail\0" + e + "\0" + t;
    }
    ((l.getOrgManagedGroupsRepositorySnapshot = S),
      (l.subscribeToOrgManagedGroupsRepository = R),
      (l.refreshOrgManagedGroups = L),
      (l.refreshOrgManagedGroupsUnlessRecent = E),
      (l.refreshOrgManagedGroup = k),
      (l.refreshOrgManagedGroupAfterPendingReads = I),
      (l.refreshOrgManagedGroupAndListAfterPendingReads = T),
      (l.refreshOrgManagedGroupsIfFailed = D),
      (l.refreshOrgManagedGroupIfFailed = x),
      (l.runOrgManagedGroupsMutation = $),
      (l.addOrgManagedGroupPreview = P),
      (l.renameOrgManagedGroup = N),
      (l.recordOrgManagedGroupEmailInvites = M));
  },
  98,
);

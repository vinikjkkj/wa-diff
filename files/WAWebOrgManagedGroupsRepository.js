__d(
  "WAWebOrgManagedGroupsRepository",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebNetworkStatus",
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
      g = new Map(),
      h = new Set(),
      y = new Map(),
      C = j();
    function b() {
      return C;
    }
    function v(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function S(e) {
      var t = J(e),
        n = _.get(t);
      return n != null
        ? n
        : (A(e),
          K(e, t, function () {
            return N(e);
          }));
    }
    function R(e) {
      return w(g.get(e), u) ? Promise.resolve() : S(e);
    }
    function L(e, t) {
      var n = Z(e, t),
        r = _.get(n);
      return r != null
        ? r
        : (O(e, t),
          K(e, n, async function () {
            (await F(e, t), W(e, t).status === "error" && S(e));
          }));
    }
    function E(e, t) {
      return Q(e, [
        {
          read: function () {
            return $(e, t);
          },
          taskKey: Z(e, t),
        },
      ]);
    }
    async function k(e, t) {
      (await Q(e, [
        {
          read: function () {
            return N(e);
          },
          taskKey: J(e),
        },
        {
          read: function () {
            return F(e, t);
          },
          taskKey: Z(e, t),
        },
      ]),
        P(e, t));
    }
    function I(e, t) {
      return (
        Y(e),
        X(e, function () {
          return t({
            refreshGroupAfterMutation: function (n) {
              return $(e, n);
            },
            refreshGroups: function () {
              return N(e);
            },
          });
        })
      );
    }
    function T(e, t) {
      var n = B(e);
      n.groups.some(function (e) {
        var n = e.gid;
        return n === t.gid;
      }) ||
        (y.set(Z(e, t.gid), o("WATimeUtils").unixTimeMs()),
        q(e, babelHelpers.extends({}, n, { groups: [t].concat(n.groups) })));
    }
    function D(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        var r = C,
          o = r.listStateByOrgID,
          a = o.get(e),
          i =
            a == null
              ? void 0
              : a.groups.find(function (e) {
                  var n = e.gid;
                  return n === t;
                });
        i != null &&
          i.subject !== n &&
          G({
            listStateByOrgID: H(e, babelHelpers.extends({}, i, { subject: n })),
          });
      }
    }
    function x(e, t, n, r) {
      var o,
        a = new Set(
          n.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        i = new Map(C.emailInviteNotSentByOrgID.get(e)),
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
      var s = new Map(C.emailInviteNotSentByOrgID);
      (s.set(e, i), G({ emailInviteNotSentByOrgID: s }));
    }
    async function $(e, t) {
      await F(e, t);
      var n = W(e, t),
        r = n.group,
        o = n.status;
      o === "error" ? await N(e) : r != null && h.has(e) && T(e, r);
    }
    function P(e, t) {
      var n = W(e, t);
      if (!(n.status !== "ready" || n.group == null)) {
        var r = H(e, n.group);
        r !== C.listStateByOrgID && G({ listStateByOrgID: r });
      }
    }
    async function N(t) {
      (f.delete(J(t)), g.set(t, o("WATimeUtils").unixTimeMs()), A(t));
      try {
        var n = await o(
          "WAWebOrgManagedGroupListAdapter",
        ).loadOrgManagedGroupList(t);
        (h.add(t), q(t, { error: null, groups: M(t, n), status: "ready" }));
      } catch (n) {
        var a = B(t),
          i = r("getErrorSafe")(n),
          l = o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group list refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          l.catching(i).sendLogs("org-managed-groups-list-refresh-failed"),
          f.add(J(t)),
          q(t, { error: i, groups: a.groups, status: "error" }));
      }
    }
    function M(e, t) {
      return (
        t.forEach(function (t) {
          var n = t.gid;
          return y.delete(Z(e, n));
        }),
        [].concat(
          B(e).groups.filter(function (t) {
            var n = t.gid;
            return w(y.get(Z(e, n)), c);
          }),
          t,
        )
      );
    }
    function w(e, t) {
      var n = o("WATimeUtils").unixTimeMs() - (e != null ? e : 0);
      return n >= 0 && n < t;
    }
    function A(e) {
      var t = B(e),
        n = t.groups,
        r = n.length > 0 || h.has(e);
      q(e, { error: null, groups: n, status: r ? "refreshing" : "loading" });
    }
    async function F(e, t) {
      f.delete(Z(e, t));
      var n = W(e, t);
      U(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupDetailAdapter",
        ).loadOrgManagedGroupDetail(e, t);
        G({
          detailStateByOrgID: V(e, t, {
            error: null,
            group: a,
            status: "ready",
          }),
          listStateByOrgID: H(e, a),
        });
      } catch (n) {
        var i = W(e, t),
          l = r("getErrorSafe")(n),
          u = o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group detail refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          u.catching(l).sendLogs("org-managed-group-detail-refresh-failed"),
          f.add(Z(e, t)),
          U(e, t, { error: l, group: i.group, status: "error" }));
      }
    }
    function O(e, t) {
      var n = W(e, t);
      U(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
    }
    function B(e) {
      var t;
      return (t = C.listStateByOrgID.get(e)) != null
        ? t
        : { error: null, groups: d, status: "idle" };
    }
    function W(e, t) {
      var n, r;
      return (n =
        (r = C.detailStateByOrgID.get(e)) == null ? void 0 : r.get(t)) != null
        ? n
        : { error: null, group: null, status: "idle" };
    }
    function q(e, t) {
      var n = new Map(C.listStateByOrgID);
      (n.set(e, t), G({ listStateByOrgID: n }));
    }
    function U(e, t, n) {
      G({ detailStateByOrgID: V(e, t, n) });
    }
    function V(e, t, n) {
      var r,
        o = new Map(C.detailStateByOrgID),
        a = new Map((r = o.get(e)) != null ? r : []);
      return (a.set(t, n), o.set(e, a), o);
    }
    function H(e, t) {
      var n = B(e),
        r = n.groups.findIndex(function (e) {
          return e.gid === t.gid;
        });
      return r === -1
        ? C.listStateByOrgID
        : new Map(C.listStateByOrgID).set(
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
    function G(e) {
      ((C = babelHelpers.extends({}, C, e)), z());
    }
    function z() {
      m.forEach(function (e) {
        return e();
      });
    }
    function j() {
      return {
        detailStateByOrgID: new Map(),
        emailInviteNotSentByOrgID: new Map(),
        listStateByOrgID: new Map(),
      };
    }
    function K(e, t, n) {
      var r = _.get(t);
      if (r != null) return r;
      var o = X(e, n).finally(function () {
        _.get(t) === o && _.delete(t);
      });
      return (_.set(t, o), o);
    }
    function Q(e, t) {
      return (
        Y(e),
        t.forEach(function (e) {
          var t = e.taskKey;
          return f.add(t);
        }),
        X(e, async function () {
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
    function X(e, t) {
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
    function Y(e) {
      _.delete(J(e));
      var t = "detail\0" + e + "\0";
      _.forEach(function (e, n) {
        n.startsWith(t) && _.delete(n);
      });
    }
    function J(e) {
      return "list\0" + e;
    }
    function Z(e, t) {
      return "detail\0" + e + "\0" + t;
    }
    ((l.getOrgManagedGroupsRepositorySnapshot = b),
      (l.subscribeToOrgManagedGroupsRepository = v),
      (l.refreshOrgManagedGroups = S),
      (l.refreshOrgManagedGroupsUnlessRecent = R),
      (l.refreshOrgManagedGroup = L),
      (l.refreshOrgManagedGroupAfterPendingReads = E),
      (l.refreshOrgManagedGroupAndListAfterPendingReads = k),
      (l.runOrgManagedGroupsMutation = I),
      (l.addOrgManagedGroupPreview = T),
      (l.renameOrgManagedGroup = D),
      (l.recordOrgManagedGroupEmailInvites = x));
  },
  98,
);

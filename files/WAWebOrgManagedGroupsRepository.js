__d(
  "WAWebOrgManagedGroupsRepository",
  [
    "WALogger",
    "WAWebNetworkStatus",
    "WAWebOrgManagedGroupDetailAdapter",
    "WAWebOrgManagedGroupListAdapter",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = [],
      c = new Set(),
      d = new Map(),
      m = new Map(),
      p = new Set(),
      _ = O();
    function f() {
      return _;
    }
    function g(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function h(e) {
      var t = V(e),
        n = m.get(t);
      return n != null
        ? n
        : (I(e),
          B(e, t, function () {
            return k(e);
          }));
    }
    function y(e, t) {
      var n = H(e, t),
        r = m.get(n);
      return r != null
        ? r
        : (D(e, t),
          B(e, n, async function () {
            (await T(e, t), $(e, t).status === "error" && h(e));
          }));
    }
    async function C(e, t) {
      (await W(e, [
        {
          read: function () {
            return k(e);
          },
          taskKey: V(e),
        },
        {
          read: function () {
            return T(e, t);
          },
          taskKey: H(e, t),
        },
      ]),
        E(e, t));
    }
    function b(e, t) {
      return (
        U(e),
        q(e, function () {
          return t({
            refreshGroupAfterMutation: function (n) {
              return L(e, n);
            },
            refreshGroups: function () {
              return k(e);
            },
          });
        })
      );
    }
    function v(e, t) {
      var n = x(e);
      n.groups.some(function (e) {
        var n = e.gid;
        return n === t.gid;
      }) || P(e, babelHelpers.extends({}, n, { groups: [t].concat(n.groups) }));
    }
    function S(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        var r = _,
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
          A({
            listStateByOrgID: w(e, babelHelpers.extends({}, i, { subject: n })),
          });
      }
    }
    function R(e, t, n, r) {
      var o,
        a = new Set(
          n.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        i = new Map(_.emailInviteNotSentByOrgID.get(e)),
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
      var s = new Map(_.emailInviteNotSentByOrgID);
      (s.set(e, i), A({ emailInviteNotSentByOrgID: s }));
    }
    async function L(e, t) {
      (await Promise.all([k(e), T(e, t)]), E(e, t));
    }
    function E(e, t) {
      var n = $(e, t);
      if (!(n.status !== "ready" || n.group == null)) {
        var r = w(e, n.group);
        r !== _.listStateByOrgID && A({ listStateByOrgID: r });
      }
    }
    async function k(t) {
      p.delete(V(t));
      var n = x(t);
      P(t, {
        error: null,
        groups: n.groups,
        status: n.groups.length === 0 ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupListAdapter",
        ).loadOrgManagedGroupList(t);
        P(t, { error: null, groups: a, status: "ready" });
      } catch (n) {
        var i = x(t),
          l = r("getErrorSafe")(n),
          s = o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group list refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          s.catching(l).sendLogs("org-managed-groups-list-refresh-failed"),
          p.add(V(t)),
          P(t, { error: l, groups: i.groups, status: "error" }));
      }
    }
    function I(e) {
      var t = x(e);
      P(e, {
        error: null,
        groups: t.groups,
        status: t.groups.length === 0 ? "loading" : "refreshing",
      });
    }
    async function T(e, t) {
      p.delete(H(e, t));
      var n = $(e, t);
      N(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupDetailAdapter",
        ).loadOrgManagedGroupDetail(e, t);
        A({
          detailStateByOrgID: M(e, t, {
            error: null,
            group: a,
            status: "ready",
          }),
          listStateByOrgID: w(e, a),
        });
      } catch (n) {
        var i = $(e, t),
          l = r("getErrorSafe")(n),
          u = o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group detail refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          u.catching(l).sendLogs("org-managed-group-detail-refresh-failed"),
          p.add(H(e, t)),
          N(e, t, { error: l, group: i.group, status: "error" }));
      }
    }
    function D(e, t) {
      var n = $(e, t);
      N(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
    }
    function x(e) {
      var t;
      return (t = _.listStateByOrgID.get(e)) != null
        ? t
        : { error: null, groups: u, status: "idle" };
    }
    function $(e, t) {
      var n, r;
      return (n =
        (r = _.detailStateByOrgID.get(e)) == null ? void 0 : r.get(t)) != null
        ? n
        : { error: null, group: null, status: "idle" };
    }
    function P(e, t) {
      var n = new Map(_.listStateByOrgID);
      (n.set(e, t), A({ listStateByOrgID: n }));
    }
    function N(e, t, n) {
      A({ detailStateByOrgID: M(e, t, n) });
    }
    function M(e, t, n) {
      var r,
        o = new Map(_.detailStateByOrgID),
        a = new Map((r = o.get(e)) != null ? r : []);
      return (a.set(t, n), o.set(e, a), o);
    }
    function w(e, t) {
      var n = x(e),
        r = n.groups.findIndex(function (e) {
          return e.gid === t.gid;
        });
      return r === -1
        ? _.listStateByOrgID
        : new Map(_.listStateByOrgID).set(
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
    function A(e) {
      ((_ = babelHelpers.extends({}, _, e)), F());
    }
    function F() {
      c.forEach(function (e) {
        return e();
      });
    }
    function O() {
      return {
        detailStateByOrgID: new Map(),
        emailInviteNotSentByOrgID: new Map(),
        listStateByOrgID: new Map(),
      };
    }
    function B(e, t, n) {
      var r = m.get(t);
      if (r != null) return r;
      var o = q(e, n).finally(function () {
        m.get(t) === o && m.delete(t);
      });
      return (m.set(t, o), o);
    }
    function W(e, t) {
      return (
        U(e),
        t.forEach(function (e) {
          var t = e.taskKey;
          return p.add(t);
        }),
        q(e, async function () {
          (await Promise.resolve(),
            await Promise.all(
              t
                .filter(function (e) {
                  var t = e.taskKey;
                  return p.has(t);
                })
                .map(function (e) {
                  var t = e.read;
                  return t();
                }),
            ));
        })
      );
    }
    function q(e, t) {
      var n = d.get(e),
        r = n == null ? t() : n.then(t),
        o = r
          .then(
            function () {},
            function () {},
          )
          .finally(function () {
            d.get(e) === o && d.delete(e);
          });
      return (d.set(e, o), r);
    }
    function U(e) {
      m.delete(V(e));
      var t = "detail\0" + e + "\0";
      m.forEach(function (e, n) {
        n.startsWith(t) && m.delete(n);
      });
    }
    function V(e) {
      return "list\0" + e;
    }
    function H(e, t) {
      return "detail\0" + e + "\0" + t;
    }
    ((l.getOrgManagedGroupsRepositorySnapshot = f),
      (l.subscribeToOrgManagedGroupsRepository = g),
      (l.refreshOrgManagedGroups = h),
      (l.refreshOrgManagedGroup = y),
      (l.refreshOrgManagedGroupAndListAfterPendingReads = C),
      (l.runOrgManagedGroupsMutation = b),
      (l.addOrgManagedGroupPreview = v),
      (l.renameOrgManagedGroup = S),
      (l.recordOrgManagedGroupEmailInvites = R));
  },
  98,
);

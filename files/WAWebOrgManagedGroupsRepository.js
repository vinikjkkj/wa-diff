__d(
  "WAWebOrgManagedGroupsRepository",
  [
    "WALogger",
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
      _ = F();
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
      var t = U(e),
        n = m.get(t);
      return n != null
        ? n
        : (k(e),
          O(e, t, function () {
            return E(e);
          }));
    }
    function y(e, t) {
      var n = V(e, t),
        r = m.get(n);
      return r != null
        ? r
        : (T(e, t),
          O(e, n, async function () {
            (await I(e, t), x(e, t).status === "error" && h(e));
          }));
    }
    async function C(e, t) {
      (await B(e, [
        {
          read: function () {
            return E(e);
          },
          taskKey: U(e),
        },
        {
          read: function () {
            return I(e, t);
          },
          taskKey: V(e, t),
        },
      ]),
        L(e, t));
    }
    function b(e, t) {
      return (
        q(e),
        W(e, function () {
          return t({
            refreshGroupAfterMutation: function (n) {
              return R(e, n);
            },
            refreshGroups: function () {
              return E(e);
            },
          });
        })
      );
    }
    function v(e, t) {
      var n = D(e);
      n.groups.some(function (e) {
        var n = e.gid;
        return n === t.gid;
      }) || $(e, babelHelpers.extends({}, n, { groups: [t].concat(n.groups) }));
    }
    function S(e, t, n, r) {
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
      (s.set(e, i), w({ emailInviteNotSentByOrgID: s }));
    }
    async function R(e, t) {
      (await Promise.all([E(e), I(e, t)]), L(e, t));
    }
    function L(e, t) {
      var n = x(e, t);
      if (!(n.status !== "ready" || n.group == null)) {
        var r = M(e, n.group);
        r !== _.listStateByOrgID && w({ listStateByOrgID: r });
      }
    }
    async function E(t) {
      p.delete(U(t));
      var n = D(t);
      $(t, {
        error: null,
        groups: n.groups,
        status: n.groups.length === 0 ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupListAdapter",
        ).loadOrgManagedGroupList(t);
        $(t, { error: null, groups: a, status: "ready" });
      } catch (n) {
        var i = D(t),
          l = r("getErrorSafe")(n);
        (o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group list refresh failed",
              ])),
          )
          .catching(l)
          .sendLogs("org-managed-groups-list-refresh-failed"),
          p.add(U(t)),
          $(t, { error: l, groups: i.groups, status: "error" }));
      }
    }
    function k(e) {
      var t = D(e);
      $(e, {
        error: null,
        groups: t.groups,
        status: t.groups.length === 0 ? "loading" : "refreshing",
      });
    }
    async function I(e, t) {
      p.delete(V(e, t));
      var n = x(e, t);
      P(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupDetailAdapter",
        ).loadOrgManagedGroupDetail(e, t);
        w({
          detailStateByOrgID: N(e, t, {
            error: null,
            group: a,
            status: "ready",
          }),
          listStateByOrgID: M(e, a),
        });
      } catch (n) {
        var i = x(e, t),
          l = r("getErrorSafe")(n);
        (o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group detail refresh failed",
              ])),
          )
          .catching(l)
          .sendLogs("org-managed-group-detail-refresh-failed"),
          p.add(V(e, t)),
          P(e, t, { error: l, group: i.group, status: "error" }));
      }
    }
    function T(e, t) {
      var n = x(e, t);
      P(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
    }
    function D(e) {
      var t;
      return (t = _.listStateByOrgID.get(e)) != null
        ? t
        : { error: null, groups: u, status: "idle" };
    }
    function x(e, t) {
      var n, r;
      return (n =
        (r = _.detailStateByOrgID.get(e)) == null ? void 0 : r.get(t)) != null
        ? n
        : { error: null, group: null, status: "idle" };
    }
    function $(e, t) {
      var n = new Map(_.listStateByOrgID);
      (n.set(e, t), w({ listStateByOrgID: n }));
    }
    function P(e, t, n) {
      w({ detailStateByOrgID: N(e, t, n) });
    }
    function N(e, t, n) {
      var r,
        o = new Map(_.detailStateByOrgID),
        a = new Map((r = o.get(e)) != null ? r : []);
      return (a.set(t, n), o.set(e, a), o);
    }
    function M(e, t) {
      var n = D(e),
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
    function w(e) {
      ((_ = babelHelpers.extends({}, _, e)), A());
    }
    function A() {
      c.forEach(function (e) {
        return e();
      });
    }
    function F() {
      return {
        detailStateByOrgID: new Map(),
        emailInviteNotSentByOrgID: new Map(),
        listStateByOrgID: new Map(),
      };
    }
    function O(e, t, n) {
      var r = m.get(t);
      if (r != null) return r;
      var o = W(e, n).finally(function () {
        m.get(t) === o && m.delete(t);
      });
      return (m.set(t, o), o);
    }
    function B(e, t) {
      return (
        q(e),
        t.forEach(function (e) {
          var t = e.taskKey;
          return p.add(t);
        }),
        W(e, async function () {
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
    function W(e, t) {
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
    function q(e) {
      m.delete(U(e));
      var t = "detail\0" + e + "\0";
      m.forEach(function (e, n) {
        n.startsWith(t) && m.delete(n);
      });
    }
    function U(e) {
      return "list\0" + e;
    }
    function V(e, t) {
      return "detail\0" + e + "\0" + t;
    }
    ((l.getOrgManagedGroupsRepositorySnapshot = f),
      (l.subscribeToOrgManagedGroupsRepository = g),
      (l.refreshOrgManagedGroups = h),
      (l.refreshOrgManagedGroup = y),
      (l.refreshOrgManagedGroupAndListAfterPendingReads = C),
      (l.runOrgManagedGroupsMutation = b),
      (l.addOrgManagedGroupPreview = v),
      (l.recordOrgManagedGroupEmailInvites = S));
  },
  98,
);

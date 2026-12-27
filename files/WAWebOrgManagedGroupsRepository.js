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
      c = [],
      d = new Set(),
      m = new Map(),
      p = new Map(),
      _ = new Set(),
      f = new Map(),
      g = new Set(),
      h = U();
    function y() {
      return h;
    }
    function C(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function b(e) {
      var t = j(e),
        n = p.get(t);
      return n != null
        ? n
        : ($(e),
          V(e, t, function () {
            return x(e);
          }));
    }
    function v(e) {
      var t,
        n = o("WATimeUtils").unixTimeMs() - ((t = f.get(e)) != null ? t : 0);
      return n >= 0 && n < u ? Promise.resolve() : b(e);
    }
    function S(e, t) {
      var n = K(e, t),
        r = p.get(n);
      return r != null
        ? r
        : (N(e, t),
          V(e, n, async function () {
            (await P(e, t), w(e, t).status === "error" && b(e));
          }));
    }
    async function R(e, t) {
      (await H(e, [
        {
          read: function () {
            return x(e);
          },
          taskKey: j(e),
        },
        {
          read: function () {
            return P(e, t);
          },
          taskKey: K(e, t),
        },
      ]),
        D(e, t));
    }
    function L(e, t) {
      return (
        z(e),
        G(e, function () {
          return t({
            refreshGroupAfterMutation: function (n) {
              return T(e, n);
            },
            refreshGroups: function () {
              return x(e);
            },
          });
        })
      );
    }
    function E(e, t) {
      var n = M(e);
      n.groups.some(function (e) {
        var n = e.gid;
        return n === t.gid;
      }) || A(e, babelHelpers.extends({}, n, { groups: [t].concat(n.groups) }));
    }
    function k(e, t, n) {
      if (!(n == null || n.trim() === "")) {
        var r = h,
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
          W({
            listStateByOrgID: B(e, babelHelpers.extends({}, i, { subject: n })),
          });
      }
    }
    function I(e, t, n, r) {
      var o,
        a = new Set(
          n.map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        i = new Map(h.emailInviteNotSentByOrgID.get(e)),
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
      var s = new Map(h.emailInviteNotSentByOrgID);
      (s.set(e, i), W({ emailInviteNotSentByOrgID: s }));
    }
    async function T(e, t) {
      (await Promise.all([x(e), P(e, t)]), D(e, t));
    }
    function D(e, t) {
      var n = w(e, t);
      if (!(n.status !== "ready" || n.group == null)) {
        var r = B(e, n.group);
        r !== h.listStateByOrgID && W({ listStateByOrgID: r });
      }
    }
    async function x(t) {
      (_.delete(j(t)), f.set(t, o("WATimeUtils").unixTimeMs()), $(t));
      try {
        var n = await o(
          "WAWebOrgManagedGroupListAdapter",
        ).loadOrgManagedGroupList(t);
        (g.add(t), A(t, { error: null, groups: n, status: "ready" }));
      } catch (n) {
        var a = M(t),
          i = r("getErrorSafe")(n),
          l = o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group list refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          l.catching(i).sendLogs("org-managed-groups-list-refresh-failed"),
          _.add(j(t)),
          A(t, { error: i, groups: a.groups, status: "error" }));
      }
    }
    function $(e) {
      var t = M(e),
        n = t.groups,
        r = n.length > 0 || g.has(e);
      A(e, { error: null, groups: n, status: r ? "refreshing" : "loading" });
    }
    async function P(e, t) {
      _.delete(K(e, t));
      var n = w(e, t);
      F(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
      try {
        var a = await o(
          "WAWebOrgManagedGroupDetailAdapter",
        ).loadOrgManagedGroupDetail(e, t);
        W({
          detailStateByOrgID: O(e, t, {
            error: null,
            group: a,
            status: "ready",
          }),
          listStateByOrgID: B(e, a),
        });
      } catch (n) {
        var i = w(e, t),
          l = r("getErrorSafe")(n),
          u = o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[org-admin] managed-group detail refresh failed",
              ])),
          );
        (r("WAWebNetworkStatus").online &&
          u.catching(l).sendLogs("org-managed-group-detail-refresh-failed"),
          _.add(K(e, t)),
          F(e, t, { error: l, group: i.group, status: "error" }));
      }
    }
    function N(e, t) {
      var n = w(e, t);
      F(e, t, {
        error: null,
        group: n.group,
        status: n.group == null ? "loading" : "refreshing",
      });
    }
    function M(e) {
      var t;
      return (t = h.listStateByOrgID.get(e)) != null
        ? t
        : { error: null, groups: c, status: "idle" };
    }
    function w(e, t) {
      var n, r;
      return (n =
        (r = h.detailStateByOrgID.get(e)) == null ? void 0 : r.get(t)) != null
        ? n
        : { error: null, group: null, status: "idle" };
    }
    function A(e, t) {
      var n = new Map(h.listStateByOrgID);
      (n.set(e, t), W({ listStateByOrgID: n }));
    }
    function F(e, t, n) {
      W({ detailStateByOrgID: O(e, t, n) });
    }
    function O(e, t, n) {
      var r,
        o = new Map(h.detailStateByOrgID),
        a = new Map((r = o.get(e)) != null ? r : []);
      return (a.set(t, n), o.set(e, a), o);
    }
    function B(e, t) {
      var n = M(e),
        r = n.groups.findIndex(function (e) {
          return e.gid === t.gid;
        });
      return r === -1
        ? h.listStateByOrgID
        : new Map(h.listStateByOrgID).set(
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
    function W(e) {
      ((h = babelHelpers.extends({}, h, e)), q());
    }
    function q() {
      d.forEach(function (e) {
        return e();
      });
    }
    function U() {
      return {
        detailStateByOrgID: new Map(),
        emailInviteNotSentByOrgID: new Map(),
        listStateByOrgID: new Map(),
      };
    }
    function V(e, t, n) {
      var r = p.get(t);
      if (r != null) return r;
      var o = G(e, n).finally(function () {
        p.get(t) === o && p.delete(t);
      });
      return (p.set(t, o), o);
    }
    function H(e, t) {
      return (
        z(e),
        t.forEach(function (e) {
          var t = e.taskKey;
          return _.add(t);
        }),
        G(e, async function () {
          (await Promise.resolve(),
            await Promise.all(
              t
                .filter(function (e) {
                  var t = e.taskKey;
                  return _.has(t);
                })
                .map(function (e) {
                  var t = e.read;
                  return t();
                }),
            ));
        })
      );
    }
    function G(e, t) {
      var n = m.get(e),
        r = n == null ? t() : n.then(t),
        o = r
          .then(
            function () {},
            function () {},
          )
          .finally(function () {
            m.get(e) === o && m.delete(e);
          });
      return (m.set(e, o), r);
    }
    function z(e) {
      p.delete(j(e));
      var t = "detail\0" + e + "\0";
      p.forEach(function (e, n) {
        n.startsWith(t) && p.delete(n);
      });
    }
    function j(e) {
      return "list\0" + e;
    }
    function K(e, t) {
      return "detail\0" + e + "\0" + t;
    }
    ((l.getOrgManagedGroupsRepositorySnapshot = y),
      (l.subscribeToOrgManagedGroupsRepository = C),
      (l.refreshOrgManagedGroups = b),
      (l.refreshOrgManagedGroupsUnlessRecent = v),
      (l.refreshOrgManagedGroup = S),
      (l.refreshOrgManagedGroupAndListAfterPendingReads = R),
      (l.runOrgManagedGroupsMutation = L),
      (l.addOrgManagedGroupPreview = E),
      (l.renameOrgManagedGroup = k),
      (l.recordOrgManagedGroupEmailInvites = I));
  },
  98,
);

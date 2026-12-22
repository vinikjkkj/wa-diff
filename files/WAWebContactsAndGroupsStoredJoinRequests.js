__d(
  "WAWebContactsAndGroupsStoredJoinRequests",
  [
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendRuntime",
    "WAWebContactsAndGroupsGroupJoinRequests",
    "WAWebGroupMembershipApprovalRequestModel",
    "WAWebGroupMembershipRequestsService",
    "WAWebReleaseToEventLoop",
    "chunkArray",
    "err",
    "getErrorSafe",
    "once",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 1e4,
      d = 6,
      m = 100,
      p = new WeakMap(),
      _ = new WeakMap();
    async function f(t) {
      var n = t.filter(function (e) {
          return !p.has(e);
        }),
        a = g(n);
      n.forEach(function (e) {
        p.set(
          e,
          a.then(
            function (t) {
              if (t.has(e)) throw (p.delete(e), t.get(e));
            },
            function (t) {
              throw (p.delete(e), t);
            },
          ),
        );
      });
      var i = await Promise.allSettled(
          t.map(function (e) {
            var t;
            return (t = p.get(e)) != null ? t : Promise.resolve();
          }),
        ),
        l = i.flatMap(function (e) {
          return e.status === "rejected" ? [e.reason] : [];
        });
      if (l.length > 0) {
        var s = r("getErrorSafe")(l[0]);
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "loadStoredJoinRequests: failed to read the stored join requests of ",
                  " groups",
                ])),
              l.length,
            )
            .catching(s),
          s
        );
      }
    }
    async function g(e) {
      var t = r("once")(L),
        n = r("once")(L),
        a = new Map(),
        i = [];
      await h(e, function (e) {
        return S(e, t)
          .then(function (t) {
            return (b(e, t), y(t));
          })
          .then(
            function (t) {
              t.length > 0 && i.push({ chat: e, models: t });
            },
            function (t) {
              a.set(e, t);
            },
          );
      });
      var l = i.filter(function (e) {
        var t = e.chat,
          n = e.models,
          r = o("WAWebContactsAndGroupsGroupJoinRequests").getGroupJoinRequests(
            t,
          );
        if (r == null) return !1;
        try {
          return (r.add(n, { merge: !0 }), !0);
        } catch (e) {
          return (a.set(t, e), !1);
        }
      });
      await h(l, function (e) {
        return C(e, n).catch(function (t) {
          a.set(e.chat, t);
        });
      });
      var u = e.filter(function (e) {
        return (
          o("WAWebContactsAndGroupsGroupJoinRequests").getGroupJoinRequests(
            e,
          ) == null
        );
      }).length;
      return (
        u > 0 &&
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "loadStoredJoinRequests: skipped ",
                " groups whose join requests aren't a collection",
              ])),
            u,
          ),
        a
      );
    }
    async function h(e, t) {
      var n = [].concat(e),
        r = function () {
          var e = n.shift();
          return e == null ? Promise.resolve() : t(e).then(r);
        };
      await Promise.all(Array.from({ length: d }, r));
    }
    function y(e) {
      var t = [];
      return r("chunkArray")(e, m)
        .reduce(function (e, n) {
          return e
            .then(function () {
              return o("WAWebReleaseToEventLoop").releaseToEventLoop();
            })
            .then(function () {
              n.forEach(function (e) {
                t.push(new (r("WAWebGroupMembershipApprovalRequestModel"))(e));
              });
            });
        }, Promise.resolve())
        .then(function () {
          return t;
        });
    }
    function C(e, t) {
      var n = e.chat,
        r = e.models,
        o = r.map(function (e) {
          var t = e.id;
          return t;
        });
      return S(n, t).then(
        function (e) {
          return v(n, o, e);
        },
        function (e) {
          throw (_.set(n, o), e);
        },
      );
    }
    function b(e, t) {
      var n = _.get(e);
      n != null && (_.delete(e), v(e, n, t));
    }
    function v(e, t, n) {
      var r = new Set(
          n.map(function (e) {
            var t = e.id;
            return t.toString();
          }),
        ),
        a = t.filter(function (e) {
          return !r.has(e.toString());
        });
      if (a.length > 0) {
        var i;
        (i = o("WAWebContactsAndGroupsGroupJoinRequests").getGroupJoinRequests(
          e,
        )) == null || i.remove(a);
      }
    }
    function S(e, t) {
      return new Promise(function (n, o) {
        var a = window.setTimeout(function () {
          return o(r("err")("reading stored join requests timed out"));
        }, c);
        R(e, t).then(
          function (e) {
            (window.clearTimeout(a), n(e));
          },
          function (e) {
            (window.clearTimeout(a), o(e));
          },
        );
      });
    }
    function R(e, t) {
      return (
        o("WAWebBackendRuntime").isWebDiBackendEnabled()
          ? o("WAWebBackendRuntime").runtime(
              o("WAWebGroupMembershipRequestsService")
                .GroupMembershipRequestsService,
            ).getMembershipApprovalRequests
          : o("WAWebApiMembershipApprovalRequestStore")
              .getMembershipApprovalRequests
      )(e.id).catch(function (n) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "readStoredRequests: a group's read failed, reading every stored request",
                ])),
            )
            .catching(r("getErrorSafe")(n)),
          t().then(function (t) {
            var n;
            return (n = t.get(e.id.toString())) != null ? n : [];
          })
        );
      });
    }
    function L() {
      return o("WAWebApiMembershipApprovalRequestStore")
        .getAllMembershipApprovalRequests()
        .then(E);
    }
    function E(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = e.groupId,
            o = e.request,
            a = (n = t.get(r)) != null ? n : [];
          (a.push(o), t.set(r, a));
        }),
        t
      );
    }
    l.loadStoredJoinRequests = f;
  },
  98,
);

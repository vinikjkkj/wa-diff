__d(
  "WAWebContactsAndGroupsStoredJoinRequests",
  [
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendRuntime",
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
      u = 1e4,
      c = 6,
      d = 100,
      m = new WeakMap();
    async function p(t) {
      var n = t.filter(function (e) {
          return !m.has(e);
        }),
        a = _(n);
      n.forEach(function (e) {
        m.set(
          e,
          a.then(
            function (t) {
              if (t.has(e)) throw (m.delete(e), t.get(e));
            },
            function (t) {
              throw (m.delete(e), t);
            },
          ),
        );
      });
      var i = await Promise.allSettled(
          t.map(function (e) {
            var t;
            return (t = m.get(e)) != null ? t : Promise.resolve();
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
    async function _(e) {
      var t = r("once")(y),
        n = new Map(),
        o = [],
        a = [].concat(e),
        i = function () {
          var e = a.shift();
          return e == null
            ? Promise.resolve()
            : g(e, t)
                .then(f)
                .then(
                  function (t) {
                    t.length > 0 && o.push({ chat: e, models: t });
                  },
                  function (t) {
                    n.set(e, t);
                  },
                )
                .then(i);
        };
      return (
        await Promise.all(Array.from({ length: c }, i)),
        o.forEach(function (e) {
          var t = e.chat,
            r = e.models;
          try {
            var o;
            (o = t.groupMetadata) == null ||
              o.membershipApprovalRequests.add(r, { merge: !0 });
          } catch (e) {
            n.set(t, e);
          }
        }),
        n
      );
    }
    function f(e) {
      var t = [];
      return r("chunkArray")(e, d)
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
    function g(e, t) {
      return new Promise(function (n, o) {
        var a = window.setTimeout(function () {
          return o(r("err")("reading stored join requests timed out"));
        }, u);
        h(e, t).then(
          function (e) {
            (window.clearTimeout(a), n(e));
          },
          function (e) {
            (window.clearTimeout(a), o(e));
          },
        );
      });
    }
    function h(e, t) {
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
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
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
    function y() {
      return o("WAWebApiMembershipApprovalRequestStore")
        .getAllMembershipApprovalRequests()
        .then(C);
    }
    function C(e) {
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
    l.loadStoredJoinRequests = p;
  },
  98,
);

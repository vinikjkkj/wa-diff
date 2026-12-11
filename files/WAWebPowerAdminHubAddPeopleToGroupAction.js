__d(
  "WAWebPowerAdminHubAddPeopleToGroupAction",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseTimeout",
    "WAWebPowerAdminHubDirectAddMembersAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3e4,
      u = "429",
      c = 3e3;
    async function d(t, n) {
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          o(
            "WAWebPowerAdminHubDirectAddMembersAction",
          ).directAddPowerAdminHubMembers(t, n),
          s,
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-admin-hub] add to group: outcome unknown",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          {
            receipts: n.map(function (e) {
              return { code: null, status: "unknown", wid: e };
            }),
            type: "sent",
          }
        );
      }
    }
    async function m(e, t) {
      var n = [],
        r = !1;
      return (
        await e.reduce(async function (e, a, i) {
          (await e, i > 0 && !r && (await o("WAPromiseDelays").delayMs(c)));
          var l = r ? _(t) : await f(a, t);
          ((r = p(l)), n.push({ group: a, result: l }));
        }, Promise.resolve()),
        n
      );
    }
    function p(e) {
      return e.receipts.some(function (e) {
        var t = e.code;
        return t === u;
      });
    }
    function _(e) {
      return {
        receipts: e.map(function (e) {
          return { code: u, status: "failed", wid: e };
        }),
        type: "sent",
      };
    }
    async function f(e, t) {
      var n = await d(e, t);
      return p(n) ? (await o("WAPromiseDelays").delayMs(c), d(e, t)) : n;
    }
    ((l.addPeopleToGroup = d), (l.addPeopleToGroupsInTurn = m));
  },
  98,
);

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
    async function d(e, t) {
      try {
        return await p(e, t);
      } catch (e) {
        return _(e, t);
      }
    }
    async function m(e, t) {
      var n = [],
        r = null;
      return (
        await e.reduce(async function (e, a, i) {
          if ((await e, r != null)) {
            n.push({ group: a, result: g(t, r.code) });
            return;
          }
          i > 0 && (await o("WAPromiseDelays").delayMs(c));
          var l = await h(a, t),
            s = l.answered,
            d = l.result;
          (s ? f(d) && (r = { code: u }) : (r = { code: null }),
            n.push({ group: a, result: d }));
        }, Promise.resolve()),
        n
      );
    }
    function p(e, t) {
      return o("WAPromiseTimeout").promiseTimeout(
        o(
          "WAWebPowerAdminHubDirectAddMembersAction",
        ).directAddPowerAdminHubMembers(e, t),
        s,
      );
    }
    function _(t, n) {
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
    function f(e) {
      return e.receipts.some(function (e) {
        var t = e.code;
        return t === u;
      });
    }
    function g(e, t) {
      return {
        receipts: e.map(function (e) {
          return { code: t, status: "failed", wid: e };
        }),
        type: "sent",
      };
    }
    async function h(e, t) {
      try {
        var n = await p(e, t);
        return f(n)
          ? (await o("WAPromiseDelays").delayMs(c),
            { answered: !0, result: await p(e, t) })
          : { answered: !0, result: n };
      } catch (e) {
        return { answered: !1, result: _(e, t) };
      }
    }
    ((l.addPeopleToGroup = d), (l.addPeopleToGroupsInTurn = m));
  },
  98,
);

__d(
  "WAWebPowerAdminHubAddPeopleToGroupsAction",
  ["WAPromiseDelays", "WAWebPowerAdminHubAddPeopleToGroupAction"],
  function (t, n, r, o, a, i, l) {
    var e = "429",
      s = 3e3;
    async function u(e, t, n) {
      var r = [],
        a = !1,
        i = !1;
      return (
        await e.reduce(async function (e, l) {
          if ((await e, !n.aborted)) {
            if (i) {
              r.push({ group: l, result: m(t) });
              return;
            }
            if ((a && (await o("WAPromiseDelays").delayMs(s)), !n.aborted)) {
              var u = await c(l, t, n);
              ((a = a || u.type === "sent"),
                (i = d(u)),
                r.push({ group: l, result: u }));
            }
          }
        }, Promise.resolve()),
        r
      );
    }
    async function c(e, t, n) {
      var r = await o(
        "WAWebPowerAdminHubAddPeopleToGroupAction",
      ).addPeopleToGroup(e, t);
      return d(r)
        ? (await o("WAPromiseDelays").delayMs(s),
          n.aborted
            ? r
            : o("WAWebPowerAdminHubAddPeopleToGroupAction").addPeopleToGroup(
                e,
                t,
              ))
        : r;
    }
    function d(t) {
      return t.receipts.some(function (t) {
        var n = t.code;
        return n === e;
      });
    }
    function m(t) {
      return {
        receipts: t.map(function (t) {
          return { code: e, status: "failed", wid: t };
        }),
        type: "sent",
      };
    }
    l.addPeopleToGroupsInTurn = u;
  },
  98,
);

__d(
  "MAIBALWIFormProposalPressTimeline",
  ["MAIBAApplyProgressCard.react", "MAIBALWIFormProposalUserPress", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.actions,
        n = e.children,
        o = e.presses,
        a = e.ref,
        i = o.map(function (e, t) {
          if (e == null) return null;
          var n = e.label,
            a = e.progress,
            i = e.result,
            l = o.slice(0, t).filter(Boolean).pop();
          return s.jsxs(
            s.Fragment,
            {
              children: [
                s.jsx(r("MAIBALWIFormProposalUserPress"), {
                  isAfterUserPress:
                    l != null && l.progress == null && l.result == null,
                  text: n,
                }),
                a != null
                  ? s.jsx("div", {
                      className: "xg87l8a",
                      children: s.jsx(r("MAIBAApplyProgressCard.react"), {
                        easeOverMs: a.easeOverMs,
                        isDone: !1,
                        progress: 5,
                        startedAt: a.startedAt,
                        title: a.title,
                      }),
                    })
                  : null,
                i != null
                  ? s.jsx("div", { className: "xg87l8a", children: i })
                  : null,
              ],
            },
            t,
          );
        });
      return s.jsxs("div", {
        ref: a,
        tabIndex: -1,
        children: [
          s.jsxs("div", {
            "aria-atomic": !1,
            role: "status",
            children: [i, n],
          }),
          t != null
            ? s.jsx("div", { className: "x78zum5 x14vqqas", children: t })
            : null,
        ],
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);

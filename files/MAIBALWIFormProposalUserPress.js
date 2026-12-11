__d(
  "MAIBALWIFormProposalUserPress",
  ["MAIBACollapsibleUserBubble.react", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.isAfterUserPress,
        n = t === void 0 ? !1 : t,
        o = e.text;
      return s.jsx(
        "div",
        babelHelpers.extends(
          {},
          {
            0: { className: "xuk3077 x78zum5 xdt5ytf x1yztbdb xx4vt8u" },
            1: { className: "xuk3077 x78zum5 xdt5ytf x1yztbdb xg87l8a" },
          }[!!n << 0],
          {
            children: s.jsx(r("MAIBACollapsibleUserBubble.react"), {
              messageContent: o,
            }),
          },
        ),
      );
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);

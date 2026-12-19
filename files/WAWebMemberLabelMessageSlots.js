__d(
  "WAWebMemberLabelMessageSlots",
  ["WAWebMemberLabelHooks", "WAWebMemberLabelRenderer.react", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = {
        besideNameRow: {
          flexWrap: "x1a02dak",
          alignItems: "x6s0dn4",
          columnGap: "x17zd0t2",
          rowGap: "x1dbijih",
          $$css: !0,
        },
        besideNameLabel: {
          display: "x78zum5",
          flexWrap: "x1a02dak",
          alignItems: "x6s0dn4",
          columnGap: "x17zd0t2",
          rowGap: "x1dbijih",
          $$css: !0,
        },
      },
      c = {
        besideName: null,
        besideNameLabelXstyle: null,
        besideNameRowXstyle: null,
        belowName: null,
      };
    function d(e, t, n, a, i) {
      var l = o("WAWebMemberLabelHooks").useMessageMemberLabelLayout(e, a, i);
      if (l == null) return c;
      var d = s.jsx(r("WAWebMemberLabelRenderer.react"), {
        memberLabelArgs: { from: "message", chat: e, sender: a },
        onClick: n,
        pillColorWid: l === "text_below_name" ? null : t,
      });
      return l === "pill_beside_name"
        ? {
            besideName: d,
            besideNameLabelXstyle: u.besideNameLabel,
            besideNameRowXstyle: u.besideNameRow,
            belowName: null,
          }
        : babelHelpers.extends({}, c, { belowName: d });
    }
    l.useMessageMemberLabelSlots = d;
  },
  98,
);

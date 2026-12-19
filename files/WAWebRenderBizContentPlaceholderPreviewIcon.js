__d(
  "WAWebRenderBizContentPlaceholderPreviewIcon",
  ["WAWebBizContentPlaceholderTreatment", "WDSIconIcKey.react", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      return o(
        "WAWebBizContentPlaceholderTreatment",
      ).shouldShowUtilityPlaceholder(
        e.msg.bizContentPlaceholderType,
        e.msg.hsmTag,
      )
        ? null
        : s.jsx(r("WDSIconIcKey.react"), {
            width: 20,
            height: 20,
            "aria-hidden": !0,
          });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);

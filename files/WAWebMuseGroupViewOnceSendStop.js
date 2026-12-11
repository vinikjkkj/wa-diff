__d(
  "WAWebMuseGroupViewOnceSendStop",
  [
    "fbt",
    "WAWebMuseGroupAgentPresence",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return o("WAWebMuseGroupAgentPresence").hasMuseGroupAgent(e)
        ? (o("WAWebToastManager").ToastManager.open(
            u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ),
          !0)
        : !1;
    }
    l.stopViewOnceSendInMuseGroup = c;
  },
  226,
);

__d(
  "WAWebGhostBadgeActions",
  [
    "WAWebBizAiMetaOneDialogRequestStore",
    "WAWebGhostBadgeLogEvents",
    "WAWebNoop",
    "WAWebWamEnumWsuaAction",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      (o("WAWebGhostBadgeLogEvents").logGhostBadge(
        o("WAWebWamEnumWsuaAction").WSUA_ACTION.CLICK,
        e,
        t,
      ),
        o(
          "WAWebBizAiMetaOneDialogRequestStore",
        ).requestMetaOneDialogForAnyBusiness(t, r("WAWebNoop")));
    }
    l.openGhostBadgeMetaOne = e;
  },
  98,
);

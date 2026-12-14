__d(
  "WAWebVoipOpenCreateCallLinksPopup",
  [
    "WAWebLoadableWDSDialog.react",
    "WAWebModalManager",
    "WAWebVoipCreateCallLinksPopupLoadable.react",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      if (r("gkx")("8066")) {
        o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(
          s.jsx(
            o("WAWebVoipCreateCallLinksPopupLoadable.react")
              .WAWebVoipCreateCallLinksEntityDialogLoadable,
            babelHelpers.extends({}, e, { isEntityDialog: !0 }),
          ),
        );
        return;
      }
      o("WAWebModalManager").ModalManager.open(
        s.jsx(
          o("WAWebVoipCreateCallLinksPopupLoadable.react")
            .WAWebVoipCreateCallLinksPopupLoadable,
          babelHelpers.extends({}, e),
        ),
      );
    }
    l.openCreateCallLinksPopup = u;
  },
  98,
);

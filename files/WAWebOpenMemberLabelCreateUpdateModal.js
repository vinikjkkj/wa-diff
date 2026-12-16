__d(
  "WAWebOpenMemberLabelCreateUpdateModal",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadableWDSDialog.react",
    "WAWebMemberLabelCreateUpdateModalLoadable.react",
    "WAWebModalManager",
    "gkx",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebMemberLabelCreateUpdateModal.react",
        )
          .__setRef("WAWebOpenMemberLabelCreateUpdateModal")
          .load();
        return e.MemberLabelCreateUpdateModal;
      }, "MemberLabelCreateUpdateModal"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          var e = t.error;
          return s.jsx(
            o("WAWebLoadableWDSDialog.react").WAWebLoadableWDSDialogLoading,
            { error: e != null },
          );
        },
        renderLoadingImmediately: !0,
      });
    function d(e, t) {
      if (r("gkx")("8066")) {
        o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(
          s.jsx(
            c,
            babelHelpers.extends({}, e, {
              afterEntityDialogExit: t,
              isEntityDialog: !0,
            }),
          ),
        );
        return;
      }
      o("WAWebModalManager").ModalManager.open(
        s.jsx(
          r("WAWebMemberLabelCreateUpdateModalLoadable.react"),
          babelHelpers.extends({}, e),
        ),
      );
    }
    l.openMemberLabelCreateUpdateModal = d;
  },
  98,
);

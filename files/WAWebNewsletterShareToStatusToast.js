__d(
  "WAWebNewsletterShareToStatusToast",
  [
    "fbt",
    "WAWebSendMsgResultAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 6e5;
    function d(e) {
      return (
        e !== o("WAWebSendMsgResultAction").SendMsgResult.OK &&
        e !== o("WAWebSendMsgResultAction").SendMsgResult.ERROR_CANCELLED
      );
    }
    function m(e) {
      o("WAWebToastManager").ToastManager.open(
        u.jsx(o("WAWebToast.react").Toast, { id: e, msg: s._(/*BTDS*/ "") }),
      );
    }
    function p() {
      var e = o("WAWebToast.react").genId(
        "newsletter-share-to-status-preparing",
      );
      return (
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, {
            id: e,
            duration: c,
            msg: s._(/*BTDS*/ ""),
          }),
        ),
        function () {
          return o("WAWebToastManager").ToastManager.close(e);
        }
      );
    }
    ((l.isStatusSendFailed = d),
      (l.showShareToStatusFailedToast = m),
      (l.showPreparingStatusToast = p));
  },
  226,
);

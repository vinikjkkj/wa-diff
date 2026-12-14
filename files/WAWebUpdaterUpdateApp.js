__d(
  "WAWebUpdaterUpdateApp",
  [
    "fbt",
    "WALogger",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUpdater",
    "WAWebUpdaterDownloadStateType",
    "WDSIconIcDownload.react",
    "WDSToastImperativeHost",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    window.updater = o("WAWebUpdater").Updater;
    async function m() {
      o("WDSToastImperativeHost").showWDSToast({
        testid: "toast-body",
        align: "start",
        type: "default",
        Icon: r("WDSIconIcDownload.react"),
        message: s._(/*BTDS*/ ""),
      });
      var t = await o("WAWebUpdater").Updater.update();
      t ===
      o("WAWebUpdaterDownloadStateType").DownloadState.UPDATE_NOT_AVAILABLE
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "Got unsupported message but no newer release found",
              ])),
          ),
          o("WAWebToastManager").ToastManager.open(
            d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ))
        : t ===
            o("WAWebUpdaterDownloadStateType").DownloadState.UPDATE_DOWNLOADED
          ? await o("WAWebUpdater").Updater.restart()
          : o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "Got unsupported message but updater errored",
                ])),
            );
    }
    l.updateApp = m;
  },
  226,
);

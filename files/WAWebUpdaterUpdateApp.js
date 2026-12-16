__d(
  "WAWebUpdaterUpdateApp",
  [
    "fbt",
    "WALogger",
    "WAWebUpdater",
    "WAWebUpdaterDownloadStateType",
    "WDSIconIcDownload.react",
    "WDSIconIcInfo.react",
    "WDSToastImperativeHost",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u;
    window.updater = o("WAWebUpdater").Updater;
    async function c() {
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
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "default",
            Icon: r("WDSIconIcInfo.react"),
            message: s._(/*BTDS*/ ""),
          }))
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
    l.updateApp = c;
  },
  226,
);

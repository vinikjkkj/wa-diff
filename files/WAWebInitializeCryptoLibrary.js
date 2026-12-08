__d(
  "WAWebInitializeCryptoLibrary",
  ["WACryptoLibraryConfig", "WAWebABProps", "WAWebPQGatingUtils", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      o("WACryptoLibraryConfig").setCryptoLibraryConfig({
        signalFutureMessagesMax: o("WAWebABProps").getABPropConfigValue(
          "web_signal_future_messages_max",
        ),
        S508658AutoAcknowledgeStaleSessions: !0,
        isPqKeysUploadEnabled: o("WAWebPQGatingUtils").isPqKeysUploadEnabled(),
        isPq1on1MessageEnabled:
          o("WAWebPQGatingUtils").isPq1on1MessageEnabled(),
        loadPqKeysForDigest: e,
        archiveReplacedSessionOnRebuild:
          r("justknobx")._("9095") &&
          o("WAWebABProps").getABPropConfigValue(
            "web_archive_replaced_session_on_rebuild",
          ),
      });
    }
    l.initializeCryptoLibrary = e;
  },
  98,
);

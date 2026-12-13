__d(
  "WAWebAlbumsHdCopies",
  [
    "WAWebDualUploadsPreferredMsg",
    "WAWebMessageAssociationUIUtils",
    "WAWebMsgType",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return r("compactMap")(e, function (e) {
        return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE ? u(e) : null;
      });
    }
    function s(e) {
      return r("compactMap")(e, function (e) {
        return e.type === o("WAWebMsgType").MSG_TYPE.IMAGE
          ? o("WAWebDualUploadsPreferredMsg").getHdChildMsg(e)
          : null;
      });
    }
    function u(e) {
      var t;
      return e.id.fromMe
        ? (t = o("WAWebDualUploadsPreferredMsg").findPairedHdChild(
            o("WAWebMessageAssociationUIUtils").getHiddenAssociatedMessages(
              e.id,
            ),
            e.type,
          )) == null
          ? void 0
          : t.hdChild
        : o("WAWebDualUploadsPreferredMsg").getHdChildMsg(e);
    }
    ((l.getAlbumHdCopies = e), (l.getAlbumDownloadHdCopies = s));
  },
  98,
);

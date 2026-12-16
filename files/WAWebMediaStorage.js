__d(
  "WAWebMediaStorage",
  [
    "WALogger",
    "WAWebMediaDataUtils",
    "WAWebMediaObject",
    "WAWebMediaStore",
    "WAWebMmsMsgMediaType",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = {};
    function c(e, t) {
      e.addMsg(t);
    }
    function d(e, t) {
      ((t.mediaObject = null),
        e.removeMsg(t),
        !e.hasAssociatedMsgsOrStickers() &&
          (h(
            e.filehash,
            o("WAWebMediaDataUtils").shouldUseLruMediaStore(
              o("WAWebMmsMsgMediaType").getMsgMediaType(t),
            ),
          ),
          e.delete()));
    }
    function m() {
      var e = u;
      u = {};
      for (var t in e) e[t].delete();
    }
    function p(e) {
      var t = u[e];
      return t instanceof o("WAWebMediaObject").MediaObject ? t : null;
    }
    function _(t) {
      if (Object.hasOwn(u, t)) {
        var n = u[t],
          r = n.msgs.some(function (e) {
            var t;
            return (t = e[0]) == null ? void 0 : t.from.isBot();
          });
        if (!r) return n;
        var a = n.msgs.length,
          i = n.mediaBlob != null,
          l = n.downloadStage;
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[media-fwd] getOrCreateMediaObject bot hash=",
              " cnt=",
              " blob=",
              " dl=",
              "",
            ])),
          t,
          a,
          i,
          l,
        );
      }
      return (u[t] = new (o("WAWebMediaObject").MediaObject)());
    }
    function f(e, t) {
      e.addSticker(t);
    }
    function g(e, t) {
      ((t.mediaObject = null),
        e.removeSticker(t),
        !e.hasAssociatedMsgsOrStickers() && (h(e.filehash), e.delete()));
    }
    function h(e, t) {
      (t === void 0 && (t = !0),
        !r("isStringNullOrEmpty")(e) &&
          (delete u[e],
          t &&
            o("WAWebMediaStore")
              .LruMediaStore.del(e)
              .catch(function (e) {
                o("WALogger").ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[Media Storage] del ArrayBuffer failed",
                    ])),
                );
              })));
    }
    ((l.associateMediaWithMsg = c),
      (l.disassociateMediaFromMsg = d),
      (l.delistAndDeleteAllMedia = m),
      (l.getKnownMediaObject = p),
      (l.getOrCreateMediaObject = _),
      (l.associateMediaWithSticker = f),
      (l.disassociateMediaFromSticker = g));
  },
  98,
);

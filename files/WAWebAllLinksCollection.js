__d(
  "WAWebAllLinksCollection",
  [
    "WAWebAllMediaCollection",
    "WAWebAllMsgTypeCollectionUtils",
    "WAWebForwardedBotMessageUtils",
    "WAWebMsgLinks",
    "WAWebMsgQueryUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.filter(function (e) {
        return (
          o("WAWebMsgLinks").getGalleryLinks(e).length > 0 &&
          !o("WAWebForwardedBotMessageUtils").isMaskedForwardedBotCopy(e)
        );
      });
    }
    var s = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var r = n.prototype;
        return (
          (r.getNextMsgs = function (t) {
            var e = t.count,
              n = t.direction,
              r = t.msgKeyAnchor;
            return o("WAWebMsgQueryUtils").queryMedia(
              void 0,
              Math.min(
                o("WAWebAllMsgTypeCollectionUtils").HARD_LIMIT_MAX_COUNT,
                e,
              ),
              n,
              r,
              "allLinks",
            );
          }),
          (r.filterMsgs = function (n, r) {
            var t = e(n);
            return o(
              "WAWebAllMsgTypeCollectionUtils",
            ).filterOnlyMsgsFromChatAndGroup(t);
          }),
          n
        );
      })(o("WAWebAllMediaCollection").WAWebAllMediaCollection),
      u = new s();
    ((l.WAWebAllLinksCollection = s), (l.AllLinksCollection = u));
  },
  98,
);

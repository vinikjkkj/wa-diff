__d(
  "WAWebStickerPackStickerCollection",
  [
    "Promise",
    "WATimeUtils",
    "WAWebFetchFirstPartyStickersAction",
    "WAWebFirstPartyStickerPackSounds",
    "WAWebNoop",
    "WAWebStickerCollection",
    "WAWebStickerConstants",
    "WAWebStickerPackPlaceholder",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (t) {
        function a(e, n) {
          var r;
          ((r = t.call(this) || this),
            (r.stickerPackId = e),
            (r.isFirstParty = n),
            (r._firstPartyFetchTimestamp = null));
          var o,
            a = r;
          return (
            Object.defineProperty(r, "fetchState", {
              get: function () {
                return o;
              },
              set: function (t) {
                o !== t && ((o = t), a.trigger("change:fetchState", t));
              },
            }),
            r
          );
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i.fetch = function (a) {
            var t,
              i = this,
              l =
                this.isFirstParty &&
                o("WATimeUtils").unixTime() -
                  ((t = this._firstPartyFetchTimestamp) != null ? t : 0) >=
                  o("WAWebStickerConstants").STICKER_PACK_FETCH_TIMEOUT;
            if (
              ((a === !0 || l) &&
                this.fetchState !==
                  o("WAWebStickerCollection").FETCH_STATE.PENDING &&
                delete this._fetchPromise,
              this._fetchPromise)
            )
              return this._fetchPromise;
            if (
              ((this.fetchState = o(
                "WAWebStickerCollection",
              ).FETCH_STATE.PENDING),
              o("WAWebStickerPackPlaceholder").isStickerPackPlaceholderId(
                this.stickerPackId,
              ))
            )
              return (
                (this._fetchPromise = new (e || (e = n("Promise")))(
                  r("WAWebNoop"),
                )),
                this._fetchPromise
              );
            var s;
            if (this.isFirstParty)
              ((this._firstPartyFetchTimestamp = o("WATimeUtils").unixTime()),
                (s = o(
                  "WAWebFetchFirstPartyStickersAction",
                ).fetchFirstPartyStickers(this.stickerPackId)));
            else return (e || (e = n("Promise"))).resolve();
            return (
              (this._fetchPromise = s
                .then(
                  o("WAWebFirstPartyStickerPackSounds")
                    .getFirstPartyStickerPackContents,
                )
                .then(function (e) {
                  var t = e.hasMissedSounds,
                    n = e.soundsByStickerId,
                    r = e.stickers;
                  (i.set(r),
                    o(
                      "WAWebFirstPartyStickerPackSounds",
                    ).attachFirstPartyStickerPackSounds(n, function (e) {
                      return i.get(e);
                    }),
                    t && (i._firstPartyFetchTimestamp = null),
                    (i.fetchState = o(
                      "WAWebStickerCollection",
                    ).FETCH_STATE.SUCCESS));
                })
                .catch(function () {
                  i.fetchState = o("WAWebStickerCollection").FETCH_STATE.ERROR;
                })),
              this._fetchPromise
            );
          }),
          a
        );
      })(o("WAWebStickerCollection").StickerCollectionImpl);
    ((s.comparator = function (e, t) {
      return e.index < t.index ? -1 : e.index > t.index ? 1 : 0;
    }),
      (l.default = s));
  },
  98,
);

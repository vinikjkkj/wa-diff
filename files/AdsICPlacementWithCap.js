__d(
  "AdsICPlacementWithCap",
  [
    "AHGLogUtils",
    "AdsICFilterIfNoLeftSpace",
    "AdsICPlacement",
    "immutable",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = (function (e) {
      function t(t, n, o, a) {
        var i;
        return (
          a === void 0 && (a = r("immutable").Map()),
          (i = e.call(this, t, n, Array.from(a.keys())) || this),
          (i.$AdsICPlacementWithCap$p_1 = o),
          (i.$AdsICPlacementWithCap$p_2 = o),
          (i.$AdsICPlacementWithCap$p_3 = new (r("AdsICFilterIfNoLeftSpace"))(
            i.$AdsICPlacementWithCap$p_2,
          )),
          (i.$AdsICPlacementWithCap$p_4 = a),
          (i.$AdsICPlacementWithCap$p_5 = a),
          (i.$AdsICPlacementWithCap$p_6 = a.map(function (e) {
            return new (r("AdsICFilterIfNoLeftSpace"))(e);
          })),
          i
        );
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getAvailableCap = function () {
          return this.$AdsICPlacementWithCap$p_2;
        }),
        (n.resetCap = function () {
          var e = this,
            t = this.$AdsICPlacementWithCap$p_1,
            n = this.__visibleMessages.size;
          ((this.$AdsICPlacementWithCap$p_2 = t - n),
            (this.$AdsICPlacementWithCap$p_5 =
              this.$AdsICPlacementWithCap$p_4.map(function (t, n) {
                var r,
                  o,
                  a =
                    (r =
                      (o = e.__visibleMessagesInMessageGroups.get(n)) == null
                        ? void 0
                        : o.size) != null
                      ? r
                      : 0;
                return t - a;
              })),
            o("AHGLogUtils").logResetCap(
              this.getName(),
              this.$AdsICPlacementWithCap$p_2,
            ));
        }),
        (n.__customLogicForShowingMessage = function (t, n, r) {
          var e = t.moveAllowlistedToFront();
          (this.$AdsICPlacementWithCap$p_7(e, n, r),
            this.$AdsICPlacementWithCap$p_8(e));
        }),
        (n.__updateCapIfNewVisibleMessageAdded = function (t, n, r) {
          (t || r) && this.__updateCap(n);
        }),
        (n.__showMessage = function (n, r) {
          var t = e.prototype.__showMessage.call(this, n, r);
          return (this.__updateCapIfNewVisibleMessageAdded(t, n, r), t);
        }),
        (n.__updateCap = function (t) {
          this.$AdsICPlacementWithCap$p_2 = Math.max(
            0,
            this.$AdsICPlacementWithCap$p_2 - 1,
          );
          var e = t.getMessageGroup();
          if (e != null) {
            var n;
            this.$AdsICPlacementWithCap$p_5 =
              this.$AdsICPlacementWithCap$p_5.set(
                e,
                Math.max(
                  0,
                  ((n = this.$AdsICPlacementWithCap$p_5.get(e)) != null
                    ? n
                    : 0) - 1,
                ),
              );
          }
        }),
        (n.$AdsICPlacementWithCap$p_7 = function (t, n, o) {
          var e = this;
          t.getAll().forEach(function (t) {
            var a = t.getMessageGroup(),
              i = null;
            (a != null &&
              ((i = e.$AdsICPlacementWithCap$p_6.get(a)),
              r("observeRuntimeType")(
                i,
                "AdsICPlacementWithCap.messageGroupCapRule",
              ),
              i.setAvailableCap(e.$AdsICPlacementWithCap$p_5.get(a))),
              e.$AdsICPlacementWithCap$p_3.setAvailableCap(
                e.$AdsICPlacementWithCap$p_2,
              ));
            var l = i == null || i.filter(t, n),
              s = e.$AdsICPlacementWithCap$p_3.filter(t, n);
            l && s
              ? e.__checkQEAndShowMessage(t, n, o)
              : i != null && !l
                ? e.__updateInvalidMessage(i, t)
                : e.__updateInvalidMessage(e.$AdsICPlacementWithCap$p_3, t);
          });
        }),
        (n.$AdsICPlacementWithCap$p_8 = function (t) {
          var e = t.getAll();
          e.size == 0 ||
            this.__visibleMessages.size == 0 ||
            this.__visibleMessages.forEach(function (t) {
              o("AHGLogUtils").logEligibleMessages(e, t);
            });
        }),
        t
      );
    })(r("AdsICPlacement"));
    l.default = e;
  },
  98,
);

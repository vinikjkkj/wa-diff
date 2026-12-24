__d(
  "WAWebDragHoverChatSwitch",
  [],
  function (t, n, r, o, a, i) {
    var e = 600,
      l = 0,
      s = null;
    function u() {
      p();
      var e = function () {
        return s !== e;
      };
      return ((s = e), e);
    }
    function c(e) {
      return e != null && e === s;
    }
    function d() {
      s = null;
    }
    function m() {
      p();
      var e = l;
      return function () {
        return e !== l;
      };
    }
    function p() {
      ((l += 1), d());
    }
    var _ = (function () {
      function t() {
        var e = this;
        ((this.$1 = null),
          (this.$2 = function () {
            e.cancel();
          }));
      }
      var n = t.prototype;
      return (
        (n.start = function (n) {
          var t = this;
          (this.cancel(),
            window.addEventListener("dragend", this.$2, !0),
            (this.$1 = self.setTimeout(function () {
              (t.cancel(), n());
            }, e)));
        }),
        (n.cancel = function () {
          this.$1 != null &&
            (self.clearTimeout(this.$1),
            (this.$1 = null),
            window.removeEventListener("dragend", this.$2, !0));
        }),
        t
      );
    })();
    ((i.DRAG_HOVER_CHAT_SWITCH_DELAY_MS = e),
      (i.startDragHoverChatOpen = u),
      (i.isCurrentDragHoverOpen = c),
      (i.forgetDragHoverOpen = d),
      (i.startDragChatOpen = m),
      (i.supersedeDragChatOpens = p),
      (i.DragHoverChatSwitch = _));
  },
  66,
);

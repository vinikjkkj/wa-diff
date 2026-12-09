__d(
  "WAWebMultiSelection",
  [
    "$InternalEnum",
    "WAWebChatGetters",
    "WAWebChatModel",
    "WAWebEventEmitter",
    "WAWebMuteGetters",
    "isEmptyIterable",
    "isEmptyObject",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored(["Boolean", "Number"]),
      s = (function (t) {
        function n(n, r, o) {
          var a;
          (o === void 0 && (o = e.Boolean), (a = t.call(this) || this));
          var i = new Map();
          return (
            (a.list = n),
            (a.$MultiSelection$p_2 = 0),
            (a.selected = n.reduce(function (t, n, r) {
              return (
                (t[r] = o === e.Number ? 0 : !1),
                i.has(n) || i.set(n, r),
                t
              );
            }, {})),
            (a.$MultiSelection$p_1 = i),
            (a.getter = r),
            (a.selectedDataType = o),
            a
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.init = function (t) {
            var e = this;
            if (
              (t === void 0 && (t = []), !r("isEmptyObject")(this.selected))
            ) {
              if (r("isEmptyIterable")(t)) {
                this.unsetAll();
                return;
              }
              var n = new Map(),
                o = 0;
              ((this.selected = t.reduce(function (t, r, a) {
                var i = e.$MultiSelection$p_1.get(r),
                  l = i != null ? e.selected[i] : !1;
                return ((t[a] = l), l && (o += 1), n.has(r) || n.set(r, a), t);
              }, {})),
                (this.list = t),
                (this.$MultiSelection$p_1 = n),
                (this.$MultiSelection$p_2 = o));
            }
          }),
          (a.unsetAll = function () {
            var t = this,
              n = this.selectedDataType === e.Number ? 0 : !1,
              r = Object.keys(this.selected)
                .map(Number)
                .filter(function (e) {
                  return !!t.selected[e];
                });
            this.$MultiSelection$p_3(r, n, !0);
          }),
          (a.reset = function (t) {
            var e = this;
            t === void 0 && (t = !0);
            var n = !1;
            (Object.keys(this.selected).forEach(function (r) {
              var o = Number(r);
              if (e.selected[o]) {
                var a = e.getter(e.list[o]);
                (e.isListening(a) && e.trigger(a, !0, !0, t), (n = !0));
              }
            }),
              n && this.trigger("change", !0, !0, t));
          }),
          (a.set = function (t, n, r) {
            if (
              (n === void 0 && (n = !0),
              r === void 0 && (r = !0),
              !!this.list.length)
            ) {
              var e = Math.min(Math.max(t, -1), this.list.length - 1);
              if (!(e < 0)) {
                var o = this.list[e];
                if (o) {
                  this.selected[e] !== n &&
                    (this.$MultiSelection$p_4(e, n),
                    this.$MultiSelection$p_5(o, n, r));
                  var a = n ? 1 : -1;
                  this.$MultiSelection$p_6(
                    n,
                    r,
                    this.isUnreadChat(o) ? a : 0,
                    this.isMutedChat(o) ? 0 : a,
                  );
                }
              }
            }
          }),
          (a.setVal = function (t, n, r) {
            (n === void 0 && (n = !0), r === void 0 && (r = !0));
            var e = this.$MultiSelection$p_7(t, n);
            this.set(e, n, r);
          }),
          (a.setVals = function (t, n, r) {
            (n === void 0 && (n = !0), r === void 0 && (r = !0));
            var e = [];
            for (var o of t) o && e.push(this.$MultiSelection$p_7(o, n));
            this.$MultiSelection$p_3(e, n, r);
          }),
          (a.getVal = function (t) {
            var e = this.$MultiSelection$p_1.get(t);
            return this.selected[e != null ? e : -1];
          }),
          (a.setFirst = function (n) {
            (n === void 0 && (n = !0),
              !r("isEmptyIterable")(this.list) &&
                this.set(0, this.selectedDataType === e.Number ? 1 : !0, n));
          }),
          (a.setLast = function (n) {
            (n === void 0 && (n = !0),
              !r("isEmptyIterable")(this.list) &&
                this.set(
                  this.list.length - 1,
                  this.selectedDataType === e.Number ? 1 : !0,
                  n,
                ));
          }),
          (a.getSelected = function () {
            var e = this;
            return this.list.reduce(function (t, n, r) {
              return (e.selected[r] && t.push(n), t);
            }, []);
          }),
          (a.getSelectedCount = function () {
            return this.$MultiSelection$p_2;
          }),
          (a.isSelected = function (t) {
            return !!this.getVal(t);
          }),
          (a.isUnreadChat = function (t) {
            return t instanceof o("WAWebChatModel").Chat
              ? o("WAWebChatGetters").getHasUnread(t)
              : !1;
          }),
          (a.isMutedChat = function (t) {
            return t instanceof o("WAWebChatModel").Chat
              ? o("WAWebMuteGetters").getIsMuted(t.mute)
              : !1;
          }),
          (a.isInList = function (t) {
            return this.$MultiSelection$p_1.has(t);
          }),
          (a.$MultiSelection$p_7 = function (t, n) {
            var e = this.$MultiSelection$p_1.get(t);
            return (
              e == null &&
                ((e = this.list.length),
                this.list.push(t),
                this.$MultiSelection$p_1.set(t, e),
                (this.selected[e] = typeof n == "number" ? 0 : !1)),
              e
            );
          }),
          (a.$MultiSelection$p_4 = function (t, n) {
            var e = !!this.selected[t],
              r = !!n;
            ((this.selected[t] = n),
              e !== r && (this.$MultiSelection$p_2 += r ? 1 : -1));
          }),
          (a.$MultiSelection$p_3 = function (t, n, r) {
            var e = 0,
              o = 0,
              a = !1,
              i = !!n,
              l = i ? 1 : -1;
            for (var s of t) {
              var u = this.list[s];
              if (!(!u || this.selected[s] === n)) {
                var c = !!this.selected[s] !== i;
                (this.$MultiSelection$p_4(s, n),
                  this.$MultiSelection$p_5(u, n, r),
                  c &&
                    ((e += this.isUnreadChat(u) ? l : 0),
                    (o += this.isMutedChat(u) ? 0 : l)),
                  (a = !0));
              }
            }
            a && this.$MultiSelection$p_6(n, r, e, o);
          }),
          (a.$MultiSelection$p_5 = function (t, n, r) {
            var e = this.getter(t);
            this.isListening(e) && this.trigger(e, n, r);
          }),
          (a.$MultiSelection$p_6 = function (t, n, r, o) {
            (r !== 0 &&
              this.isListening("unread_chat") &&
              this.trigger("unread_chat", r),
              o !== 0 &&
                this.isListening("unmuted_chat") &&
                this.trigger("unmuted_chat", o),
              this.trigger("change", t, n));
          }),
          n
        );
      })(r("WAWebEventEmitter"));
    l.default = s;
  },
  98,
);

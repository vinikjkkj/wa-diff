__d(
  "WAWebLottieStickerCacheCap",
  ["WAWebLruCacheMap"],
  function (t, n, r, o, a, i, l) {
    var e = 128,
      s = 64,
      u = 600 * 1e3,
      c = 60 * 1e3;
    function d(t) {
      return typeof WeakRef != "function" ? null : new p(t - e);
    }
    function m(e, t) {
      e(function (e) {
        return e != null ? e : t;
      });
    }
    var p = (function (t) {
      function n(n) {
        var r;
        return (
          (r = t.call(this, { sizeLimit: e }) || this),
          (r.$WeakTierLruCacheMap$p_1 = new Map()),
          (r.$WeakTierLruCacheMap$p_2 = 0),
          (r.$WeakTierLruCacheMap$p_3 = s),
          (r.$WeakTierLruCacheMap$p_4 = new Map()),
          (r.$WeakTierLruCacheMap$p_5 = null),
          (r.$WeakTierLruCacheMap$p_6 = n),
          r
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var r = n.prototype;
      return (
        (r.clear = function () {
          (this.$WeakTierLruCacheMap$p_1.clear(),
            (this.$WeakTierLruCacheMap$p_2 = 0),
            this.$WeakTierLruCacheMap$p_4.clear(),
            t.prototype.clear.call(this));
        }),
        (r.delete = function (n) {
          var e,
            r,
            o = t.prototype.delete.call(this, n);
          return (
            (this.$WeakTierLruCacheMap$p_2 -=
              (e =
                (r = this.$WeakTierLruCacheMap$p_1.get(n)) == null
                  ? void 0
                  : r.length) != null
                ? e
                : 0),
            this.$WeakTierLruCacheMap$p_1.delete(n),
            this.$WeakTierLruCacheMap$p_4.delete(n),
            o
          );
        }),
        (r.get = function (n) {
          var e,
            r =
              (e = t.prototype.get.call(this, n)) != null
                ? e
                : this.$WeakTierLruCacheMap$p_7(n);
          return (r != null && this.$WeakTierLruCacheMap$p_8(n, r), r);
        }),
        (r.has = function (t) {
          return this.get(t) != null;
        }),
        (r.set = function (n, r) {
          var e,
            o = (e = this.$WeakTierLruCacheMap$p_1.get(n)) != null ? e : [];
          return (
            o.some(function (e) {
              return e.deref() === r;
            }) ||
              (o.push(new WeakRef(r)),
              this.$WeakTierLruCacheMap$p_2++,
              this.$WeakTierLruCacheMap$p_1.set(n, o)),
            this.$WeakTierLruCacheMap$p_9(),
            this.$WeakTierLruCacheMap$p_8(n, r),
            t.prototype.set.call(this, n, r)
          );
        }),
        (r.$WeakTierLruCacheMap$p_7 = function (n) {
          var e = this.$WeakTierLruCacheMap$p_1.get(n);
          if (e == null) return null;
          var r = this.$WeakTierLruCacheMap$p_10(n, e);
          if (r.length === 0) return null;
          var o = r[r.length - 1];
          return (t.prototype.set.call(this, n, o), o);
        }),
        (r.$WeakTierLruCacheMap$p_10 = function (t, n) {
          var e = [],
            r = n.filter(function (t) {
              var n = t.deref();
              return n == null ? !1 : (e.push(n), !0);
            });
          return (
            (this.$WeakTierLruCacheMap$p_2 -= n.length - r.length),
            r.length === 0
              ? this.$WeakTierLruCacheMap$p_1.delete(t)
              : r.length !== n.length &&
                this.$WeakTierLruCacheMap$p_1.set(t, r),
            e
          );
        }),
        (r.$WeakTierLruCacheMap$p_8 = function (t, n) {
          var e = this;
          if (
            (this.$WeakTierLruCacheMap$p_4.delete(t),
            this.$WeakTierLruCacheMap$p_4.set(t, {
              expiresAt: Date.now() + u,
              value: n,
            }),
            this.$WeakTierLruCacheMap$p_4.size > this.$WeakTierLruCacheMap$p_6)
          ) {
            var r = this.$WeakTierLruCacheMap$p_4.keys().next().value;
            r != null && this.$WeakTierLruCacheMap$p_4.delete(r);
          }
          this.$WeakTierLruCacheMap$p_5 == null &&
            (this.$WeakTierLruCacheMap$p_5 = self.setTimeout(function () {
              return e.$WeakTierLruCacheMap$p_11();
            }, u));
        }),
        (r.$WeakTierLruCacheMap$p_11 = function () {
          var e = this,
            t = Date.now(),
            n = 1 / 0;
          for (var r of this.$WeakTierLruCacheMap$p_4) {
            var o = r[0],
              a = r[1];
            if (a.expiresAt <= t) {
              this.$WeakTierLruCacheMap$p_4.delete(o);
              continue;
            }
            (a.expiresAt - t > u && (a.expiresAt = t + u),
              (n = Math.min(n, a.expiresAt)));
          }
          if (this.$WeakTierLruCacheMap$p_4.size === 0) {
            this.$WeakTierLruCacheMap$p_5 = null;
            return;
          }
          var i = Math.min(u, Math.max(c, n - t));
          this.$WeakTierLruCacheMap$p_5 = self.setTimeout(function () {
            return e.$WeakTierLruCacheMap$p_11();
          }, i);
        }),
        (r.$WeakTierLruCacheMap$p_9 = function () {
          if (
            !(this.$WeakTierLruCacheMap$p_2 < this.$WeakTierLruCacheMap$p_3)
          ) {
            for (var e of this.$WeakTierLruCacheMap$p_1) {
              var t = e[0],
                n = e[1];
              this.$WeakTierLruCacheMap$p_10(t, n);
            }
            this.$WeakTierLruCacheMap$p_3 = Math.max(
              s,
              this.$WeakTierLruCacheMap$p_2 * 2,
            );
          }
        }),
        n
      );
    })(o("WAWebLruCacheMap").LruCacheMap);
    ((l.createLottieStickerCache = d), (l.adoptCachedLottie = m));
  },
  98,
);

__d(
  "LexicalExtensionSignals.dev",
  [],
  function $module_LexicalExtensionSignals_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    var i = Symbol["for"]("preact-signals");
    function t() {
      if (e > 1) {
        e--;
        return;
      }
      var i,
        t = false;
      !(function () {
        var i = f;
        f = void 0;
        while (void 0 !== i) {
          var _t = i.S;
          if (_t.v === i.v)
            for (var _n = _t.t; void 0 !== _n; _n = _n.x)
              if (_n.i === i.i) _n.i = _t.i;
          i = i.o;
        }
      })();
      while (void 0 !== h) {
        var _n2 = h;
        h = void 0;
        c++;
        while (void 0 !== _n2) {
          var _o = _n2.u;
          _n2.u = void 0;
          _n2.f &= -3;
          if (!(8 & _n2.f) && w(_n2))
            try {
              _n2.c();
            } catch (n) {
              if (!t) {
                i = n;
                t = true;
              }
            }
          _n2 = _o;
        }
      }
      c = 0;
      e--;
      if (t) throw i;
    }
    function n(i) {
      if (e > 0) return i();
      d = ++u;
      e++;
      try {
        return i();
      } finally {
        t();
      }
    }
    var o, s, h;
    function r(i) {
      var t = o,
        n = s;
      o = void 0;
      s = void 0;
      try {
        return i();
      } finally {
        o = t;
        s = n;
      }
    }
    var f,
      e = 0,
      c = 0,
      u = 0,
      d = 0,
      v = 0;
    function l(i) {
      if (void 0 === o) return;
      var t = i.n;
      if (void 0 === t || t.t !== o) {
        t = { i: 0, S: i, p: o.s, n: void 0, t: o, e: void 0, x: void 0, r: t };
        if (void 0 !== o.s) o.s.n = t;
        o.s = t;
        i.n = t;
        if (32 & o.f) i.S(t);
        return t;
      } else if (-1 === t.i) {
        t.i = 0;
        if (void 0 !== t.n) {
          t.n.p = t.p;
          if (void 0 !== t.p) t.p.n = t.n;
          t.p = o.s;
          t.n = void 0;
          o.s.n = t;
          o.s = t;
        }
        return t;
      }
    }
    function a(i, t) {
      this.v = i;
      this.i = 0;
      this.n = void 0;
      this.t = void 0;
      this.l = 0;
      this.W = null == t ? void 0 : t.watched;
      this.Z = null == t ? void 0 : t.unwatched;
      this.name = null == t ? void 0 : t.name;
    }
    a.prototype.brand = i;
    a.prototype.h = function () {
      return true;
    };
    a.prototype.S = function (i) {
      var _this = this;
      var t = this.t;
      if (t !== i && void 0 === i.e) {
        i.x = t;
        this.t = i;
        if (void 0 !== t) t.e = i;
        else
          r(function () {
            var i;
            null == (i = _this.W) || i.call(_this);
          });
      }
    };
    a.prototype.U = function (i) {
      var _this2 = this;
      if (void 0 !== this.t) {
        var _t2 = i.e,
          _n3 = i.x;
        if (void 0 !== _t2) {
          _t2.x = _n3;
          i.e = void 0;
        }
        if (void 0 !== _n3) {
          _n3.e = _t2;
          i.x = void 0;
        }
        if (i === this.t) {
          this.t = _n3;
          if (void 0 === _n3)
            r(function () {
              var i;
              null == (i = _this2.Z) || i.call(_this2);
            });
        }
      }
    };
    a.prototype.subscribe = function (i) {
      var _this3 = this;
      return j(
        function () {
          var t = _this3.value;
          r(function () {
            return i(t);
          });
        },
        { name: "sub" },
      );
    };
    a.prototype.valueOf = function () {
      return this.value;
    };
    a.prototype.toString = function () {
      return this.value + "";
    };
    a.prototype.toJSON = function () {
      return this.value;
    };
    a.prototype.peek = function () {
      var _this4 = this;
      return r(function () {
        return _this4.value;
      });
    };
    Object.defineProperty(a.prototype, "value", {
      get: function get() {
        var i = l(this);
        if (void 0 !== i) i.i = this.i;
        return this.v;
      },
      set: function set(i) {
        if (i !== this.v) {
          if (c > 100) throw new Error("Cycle detected");
          !(function (i) {
            if (0 !== e && 0 === c)
              if (i.l !== d) {
                i.l = d;
                f = { S: i, v: i.v, i: i.i, o: f };
              }
          })(this);
          this.v = i;
          this.i++;
          v++;
          e++;
          try {
            for (var _i = this.t; void 0 !== _i; _i = _i.x) _i.t.N();
          } finally {
            t();
          }
        }
      },
    });
    function y(i, t) {
      return new a(i, t);
    }
    function w(i) {
      for (var _t3 = i.s; void 0 !== _t3; _t3 = _t3.n)
        if (_t3.S.i !== _t3.i || !_t3.S.h() || _t3.S.i !== _t3.i) return true;
      return false;
    }
    function _(i) {
      for (var _t4 = i.s; void 0 !== _t4; _t4 = _t4.n) {
        var _n4 = _t4.S.n;
        if (void 0 !== _n4) _t4.r = _n4;
        _t4.S.n = _t4;
        _t4.i = -1;
        if (void 0 === _t4.n) {
          i.s = _t4;
          break;
        }
      }
    }
    function b(i) {
      var t,
        n = i.s;
      while (void 0 !== n) {
        var _i2 = n.p;
        if (-1 === n.i) {
          n.S.U(n);
          if (void 0 !== _i2) _i2.n = n.n;
          if (void 0 !== n.n) n.n.p = _i2;
        } else t = n;
        n.S.n = n.r;
        if (void 0 !== n.r) n.r = void 0;
        n = _i2;
      }
      i.s = t;
    }
    function p(i, t) {
      a.call(this, void 0, t);
      this.x = i;
      this.s = void 0;
      this.g = v - 1;
      this.f = 4;
    }
    p.prototype = new a();
    p.prototype.h = function () {
      this.f &= -3;
      if (1 & this.f) return false;
      if (32 == (36 & this.f)) return true;
      this.f &= -5;
      if (this.g === v) return true;
      this.g = v;
      this.f |= 1;
      if (this.i > 0 && !w(this)) {
        this.f &= -2;
        return true;
      }
      var i = o;
      try {
        _(this);
        o = this;
        var _i3 = this.x();
        if (16 & this.f || this.v !== _i3 || 0 === this.i) {
          this.v = _i3;
          this.f &= -17;
          this.i++;
        }
      } catch (i) {
        this.v = i;
        this.f |= 16;
        this.i++;
      }
      o = i;
      b(this);
      this.f &= -2;
      return true;
    };
    p.prototype.S = function (i) {
      if (void 0 === this.t) {
        this.f |= 36;
        for (var _i4 = this.s; void 0 !== _i4; _i4 = _i4.n) _i4.S.S(_i4);
      }
      a.prototype.S.call(this, i);
    };
    p.prototype.U = function (i) {
      if (void 0 !== this.t) {
        a.prototype.U.call(this, i);
        if (void 0 === this.t) {
          this.f &= -33;
          for (var _i5 = this.s; void 0 !== _i5; _i5 = _i5.n) _i5.S.U(_i5);
        }
      }
    };
    p.prototype.N = function () {
      if (!(2 & this.f)) {
        this.f |= 6;
        for (var _i6 = this.t; void 0 !== _i6; _i6 = _i6.x) _i6.t.N();
      }
    };
    Object.defineProperty(p.prototype, "value", {
      get: function get() {
        if (1 & this.f) throw new Error("Cycle detected");
        var i = l(this);
        this.h();
        if (void 0 !== i) i.i = this.i;
        if (16 & this.f) throw this.v;
        return this.v;
      },
    });
    function g(i, t) {
      return new p(i, t);
    }
    function S(i) {
      var n = i.m;
      i.m = void 0;
      if ("function" == typeof n) {
        e++;
        var _s = o;
        o = void 0;
        try {
          n();
        } catch (t) {
          i.f &= -2;
          i.f |= 8;
          m(i);
          throw t;
        } finally {
          o = _s;
          t();
        }
      }
    }
    function m(i) {
      for (var _t5 = i.s; void 0 !== _t5; _t5 = _t5.n) _t5.S.U(_t5);
      i.x = void 0;
      i.s = void 0;
      S(i);
    }
    function x(i) {
      if (o !== this) throw new Error("Out-of-order effect");
      b(this);
      o = i;
      this.f &= -2;
      if (8 & this.f) m(this);
      t();
    }
    function E(i, t) {
      this.x = i;
      this.m = void 0;
      this.s = void 0;
      this.u = void 0;
      this.f = 32;
      this.name = null == t ? void 0 : t.name;
      if (s) s.push(this);
    }
    E.prototype.c = function () {
      var i = this.S();
      try {
        if (8 & this.f) return;
        if (void 0 === this.x) return;
        var _t6 = this.x();
        if ("function" == typeof _t6) this.m = _t6;
      } finally {
        i();
      }
    };
    E.prototype.S = function () {
      if (1 & this.f) throw new Error("Cycle detected");
      this.f |= 1;
      this.f &= -9;
      S(this);
      _(this);
      e++;
      var i = o;
      o = this;
      return x.bind(this, i);
    };
    E.prototype.N = function () {
      if (!(2 & this.f)) {
        this.f |= 2;
        this.u = h;
        h = this;
      }
    };
    E.prototype.d = function () {
      this.f |= 8;
      if (!(1 & this.f)) m(this);
    };
    E.prototype.dispose = function () {
      this.d();
    };
    function j(i, t) {
      var n = new E(i, t);
      try {
        n.c();
      } catch (i) {
        n.d();
        throw i;
      }
      var o = n.d.bind(n);
      o[typeof Symbol === "function" ? Symbol.dispose : "@@dispose"] = o;
      return o;
    }

    exports.batch = n;
    exports.computed = g;
    exports.effect = j;
    exports.signal = y;
    exports.untracked = r;
  },
  null,
);

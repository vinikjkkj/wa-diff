__d(
  "WAWebStateConcern",
  [
    "WALogger",
    "WAWebBaseMirror",
    "WAWebBaseModel",
    "WAWebCollections",
    "WAWebProxyStateFactory",
    "WAWebSocketModel",
    "WAWebStreamModel",
    "cr:11133",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    n("WAWebCollections");
    function d(e) {
      return typeof e == "string"
        ? e
        : e.toString
          ? e.toString()
          : "Invalid Object";
    }
    function m(t, n, r, a) {
      var i = {
          $ProxyState$ComponentName: { value: t },
          proxyBitMask: {
            value: o("WAWebBaseMirror").genBitMask(n.prototype.mirrorMask, r),
          },
        },
        l = function (r) {
          var n = { enumerable: !0 };
          ((n.get = function () {
            return this.$ProxyState$state.get(r);
          }),
            (n.set = function () {
              o("WALogger").ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    'READ ONLY: prop "',
                    '" in <',
                    " /> not writable",
                  ])),
                r,
                t,
              );
            }),
            a ||
              (n.set = function (e) {
                this.$ProxyState$state.set(r, e);
              }),
            (i[r] = n));
        };
      for (var s of r) l(s);
      function u(e) {
        o("WAWebProxyStateFactory").initializeProxyState(this, e);
      }
      return (
        (u.prototype = Object.create(n.prototype, i)),
        (u.prototype.constructor = u),
        u
      );
    }
    var p = (function () {
      function e(e) {
        var t = e.componentName,
          n = e.isReadOnly,
          r = n === void 0 ? !1 : n,
          a = e.isStrong,
          i = e.keys,
          l = e.name;
        ((this.componentName = t),
          (this.name = l),
          (this.$1 = a),
          (this.keys = i));
        var u = o("WAWebProxyStateFactory").ProxyStates[l];
        (u ||
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  'Unknown StateHOC concern type "',
                  '"',
                ])),
              l,
            )
            .sendLogs("state-hoc-error"),
          (this.$2 = u),
          (this.$3 = m(t, u, i, r)));
      }
      var t = e.prototype;
      return (
        (t.getModel = function (t) {
          return t instanceof this.$2 ? t.$ProxyState$state : t;
        }),
        (t.getModelAndValidate = function (t) {
          var e = t instanceof this.$2 ? t.$ProxyState$state : t;
          return e
            ? e instanceof o("WAWebBaseModel").BaseModel
              ? e
              : (o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " given invalid object for ",
                        ": ",
                        "",
                      ])),
                    this.componentName,
                    this.name,
                    d(e),
                  )
                  .sendLogs("state-hoc-error"),
                null)
            : (((n("cr:11133") == null ? void 0 : n("cr:11133")()) === !0
                ? o("WAWebSocketModel").Socket.hasSynced === !0
                : o("WAWebStreamModel").Stream.mode ===
                  o("WAWebStreamModel").StreamMode.MAIN) &&
                o("WALogger")
                  .ERROR(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        " was not supplied the ",
                        " model with keys ",
                        ".",
                      ])),
                    this.componentName,
                    this.name,
                    String(this.keys),
                  )
                  .sendLogs("state-hoc-error"),
              null);
        }),
        (t.createProxy = function (t) {
          return new this.$3(t);
        }),
        (t.attachConcern = function (t) {
          var e = t.model,
            n = t.onChange,
            r = t.proxyBitMask;
          (e.incObservers(!this.$1), e.mirror.addListener(n, r, this));
        }),
        (t.detachConcern = function (t, n) {
          (t.decObservers(), t.mirror.removeListener(n));
        }),
        e
      );
    })();
    l.default = p;
  },
  98,
);

__d(
  "Dialog",
  [
    "fbt",
    "Animation",
    "Arbiter",
    "AsyncRequest",
    "Button",
    "CSS",
    "ContextualThing",
    "DOM",
    "Env",
    "Event",
    "FBLogger",
    "Focus",
    "Form",
    "HTML",
    "Keys",
    "Locale",
    "PageTransitions",
    "Parent",
    "Run",
    "ServerJS",
    "Style",
    "URI",
    "Vector",
    "bind",
    "createArrayFromMixed",
    "emptyFunction",
    "getObjectValues",
    "getOverlayZIndex",
    "goURI",
    "removeFromArray",
    "shield",
  ],
  function $module_Dialog(
    global,
    require,
    importDefault,
    importNamespace,
    requireLazy,
    module,
    exports,
    fbt,
  ) {
    var _importDefault_closure_Env,
      _importDefault_closure_URI,
      _supportsPositionFixed = function () {
        var e = document.body;
        if (!e) return !1;
        var t = document.createElement("div"),
          n = document.createElement("div");
        (e.insertBefore(t, e.firstChild),
          e.insertBefore(n, e.firstChild),
          (t.style.position = "fixed"),
          (t.style.top = "20px"));
        var r = t.offsetTop !== n.offsetTop;
        return (
          e.removeChild(t),
          e.removeChild(n),
          (_supportsPositionFixed =
            importDefault("emptyFunction").thatReturns(r)),
          r
        );
      },
      _Dialog = (function () {
        function Dialog(e) {
          var t = this;
          ((this._renderDialog = function () {
            var e;
            if (
              (t.$66(),
              t.pushOntoStack(),
              (t.$36.style.height = null),
              t.$36 && t.$36.style.display
                ? ((t.$36.style.visibility = "hidden"),
                  (t.$36.style.display = ""),
                  t.resetDialogPosition(),
                  (t.$36.style.visibility = ""),
                  (t.$36.dialog = t))
                : t.resetDialogPosition(),
              clearInterval((e = t.active_hiding) != null ? e : void 0),
              (t.active_hiding = window.setInterval(t.$67.bind(t), 500)),
              (t.$48 = !1),
              t.$9)
            ) {
              var n = importNamespace("Form").getFirstElement(t.$20, [
                'input[type="text"]',
                "textarea",
                'input[type="password"]',
              ]);
              n
                ? window.setTimeout(
                    importNamespace("Form").focusFirst.bind(t, t.$20),
                    0,
                  )
                : (t.$48 = !0);
            }
            var r =
              importDefault("Vector").getElementDimensions(t.$20).y +
              importDefault("Vector").getElementPosition(t.$20).y;
            return (Dialog.$1.push(r), (t.$12 = r), Dialog.$68(), t);
          }),
            (this.$67 = function () {
              t.last_offset_height != t.$20.offsetHeight &&
                ((t.last_offset_height = t.$20.offsetHeight),
                t.resetDialogPosition());
            }),
            (this.$57 = function (e) {
              var n;
              t.$36 && (t.$36.style.display = "none");
              var r = document.documentElement;
              if (
                (r &&
                  importNamespace("CSS").removeClass(
                    r,
                    "generic_dialog_overflow_mode",
                  ),
                clearInterval((n = t.active_hiding) != null ? n : void 0),
                t.$12)
              ) {
                var o = Dialog.$1;
                (o.splice(o.indexOf(t.$12), 1), Dialog.$68());
              }
              (t.$41 &&
                document.activeElement &&
                importDefault("DOM").contains(t.$36, document.activeElement) &&
                importNamespace("Focus").set(t.$41),
                !e && t.destroy());
            }),
            (this.$61 = function (e) {
              var n = typeof e == "string" ? Dialog.$58(t.$13, e) : e;
              if (n) {
                if (
                  (n.href != null && importDefault("goURI")(n.href, !0),
                  n.sjsp != null)
                ) {
                  var r = n.sjsp;
                  new (importDefault("ServerJS"))().handle(r);
                }
                var o = Dialog.call_or_eval(n, n.handler);
                o !== !1 &&
                  (n.name == "cancel"
                    ? t.cancel()
                    : t.$29 != null
                      ? (new (importDefault("ServerJS"))().handle(t.$29),
                        t.hide())
                      : Dialog.call_or_eval(t, t.$28, { button: n }) !== !1 &&
                        t.hide());
              }
            }),
            (this.$63 = function (e, n, r) {
              var o = t.getFormData();
              (r && (o[r.name] = r.name),
                t.$24 && (o = babelHelpers.extends({}, o, t.$24)));
              var a = new (importDefault("AsyncRequest"))()
                .setURI(n)
                .setData(o)
                .setMethod(e)
                .setNectarModuleDataSafe(t.$15)
                .setReadOnly(e == "GET");
              return (t.setAsync(a), !1);
            }),
            (this.pushOntoStack = function () {
              var e = Dialog._stack;
              (e.length ||
                importDefault("Arbiter").inform("layer_shown", {
                  type: "Dialog",
                }),
                importDefault("removeFromArray")(e, t),
                e.push(t));
              for (var n = e.length - 2; n >= 0; n--) {
                var r = e[n];
                !r.$32 && !r.$8 ? r.$57() : r.$47 || r.$57(!0);
              }
            }),
            (this.$45 = !0),
            (this.$9 = !0),
            (this.$48 = !1),
            (this.$25 = !0),
            (this.$37 = []),
            (this.$49 = 125),
            (this.$50 = "dialog_" + Dialog.$2++),
            (this.$20 = null),
            (this.$36 = null),
            (this.$40 = null),
            (this.$39 = null),
            (this.$15 = null),
            (this.$41 = null),
            (this.$13 = []),
            this.$53(),
            e && this.$54(e),
            Dialog._init());
        }
        var _proto = Dialog.prototype;
        return (
          (_proto.show = function () {
            return (
              (this.$46 = !0),
              this.$8 ? this.$45 && this.showLoading() : this.$55(),
              this
            );
          }),
          (_proto.showLoading = function () {
            return (
              (this.$33 = !0),
              importNamespace("CSS").addClass(this.$26, "dialog_loading_shown"),
              this._renderDialog(),
              this
            );
          }),
          (_proto.hide = function () {
            return !this.$46 && !this.$33
              ? this
              : ((this.$46 = !1),
                this.$11 && (window.clearTimeout(this.$11), (this.$11 = null)),
                this.$25 && Dialog._stack.length <= 1 ? this.$56() : this.$57(),
                this);
          }),
          (_proto.cancel = function () {
            (!this.$14 || this.$14() !== !1) && this.hide();
          }),
          (_proto.getRoot = function () {
            return this.$36;
          }),
          (_proto.getBody = function () {
            return importDefault("DOM").scry(this.$36, "div.dialog_body")[0];
          }),
          (_proto.getButtonElement = function (t) {
            var e = typeof t == "string" ? Dialog.$58(this.$13, t) : t;
            if (!e || !e.name) return null;
            var n = importDefault("DOM").scry(this.$40, "input"),
              r = function (n) {
                return n.name == e.name;
              };
            return n.filter(r)[0] || null;
          }),
          (_proto.getContentNode = function () {
            return importDefault("DOM").find(this.$20, "div.dialog_content");
          }),
          (_proto.getFormData = function () {
            return importNamespace("Form").serialize(this.getContentNode());
          }),
          (_proto.setAllowCrossPageTransition = function (t) {
            return ((this.$23 = t), this);
          }),
          (_proto.setAllowCrossQuicklingNavigation = function (t) {
            return ((this.$22 = t), this);
          }),
          (_proto.setShowing = function () {
            return (this.show(), this);
          }),
          (_proto.setHiding = function () {
            return (this.hide(), this);
          }),
          (_proto.setTitle = function (t) {
            var e = this.$35.title,
              n = this.$35.title_inner,
              r = this.$35.content;
            return (
              importDefault("DOM").setContent(n, this.$59(t || "", !0)),
              importNamespace("CSS").conditionShow(e, !!t),
              importNamespace("CSS").conditionClass(
                r,
                "dialog_content_titleless",
                !t,
              ),
              this
            );
          }),
          (_proto.setBody = function (t) {
            return (
              importDefault("DOM").setContent(this.$35.body, this.$59(t)),
              this
            );
          }),
          (_proto.setHiddenFields = function (t) {
            return (
              importDefault("DOM").setContent(
                this.$35.hidden_fields,
                this.$59(t),
              ),
              this
            );
          }),
          (_proto.setExtraData = function (t) {
            return ((this.$24 = t), this);
          }),
          (_proto.setReturnData = function (t) {
            return ((this.$42 = t), this);
          }),
          (_proto.setShowLoading = function (t) {
            return ((this.$45 = t), this);
          }),
          (_proto.setFullBleed = function (t) {
            return (
              (this.$27 = t),
              this.$60(),
              importNamespace("CSS").conditionClass(this.$36, "full_bleed", t),
              this
            );
          }),
          (_proto.setCausalElement = function (t) {
            return ((this.$15 = t), this);
          }),
          (_proto.setUserData = function (t) {
            return ((this.$51 = t), this);
          }),
          (_proto.getUserData = function () {
            return this.$51;
          }),
          (_proto.setAutohide = function (t) {
            return (
              t
                ? this.$46
                  ? (this.$11 = window.setTimeout(
                      importDefault("shield")(this.hide, this),
                      t,
                    ))
                  : (this.$10 = t)
                : ((this.$10 = null),
                  this.$11 &&
                    (window.clearTimeout(this.$11), (this.$11 = null))),
              this
            );
          }),
          (_proto.setSummary = function (t) {
            var e = this.$35.summary;
            return (
              importDefault("DOM").setContent(e, this.$59(t || "")),
              importNamespace("CSS").conditionShow(e, !!t),
              this
            );
          }),
          (_proto.setButtons = function (t) {
            var e, n;
            Array.isArray(t) ? (e = t) : (e = Array.from(arguments));
            for (var r = 0; r < e.length; ++r) {
              var o = e[r];
              typeof o == "string" &&
                ((n = Dialog.$58(Dialog.$3, o)), (e[r] = n));
            }
            this.$13 = e;
            var a = [];
            if (e && e.length > 0) {
              for (var i = 0; i < e.length; i++)
                if (((n = e[i]), !!n)) {
                  var l = importDefault("DOM").create("input", {
                      type: "button",
                      name: n.name || "",
                      value: n.label,
                    }),
                    s = importDefault("DOM").create(
                      "label",
                      { className: "uiButton uiButtonLarge uiButtonConfirm" },
                      l,
                    );
                  (n.className &&
                    (n.className.split(/\s+/).forEach(function (e) {
                      importNamespace("CSS").addClass(s, e);
                    }),
                    importNamespace("CSS").hasClass(s, "inputaux") &&
                      (importNamespace("CSS").removeClass(s, "inputaux"),
                      importNamespace("CSS").removeClass(s, "uiButtonConfirm")),
                    importNamespace("CSS").hasClass(s, "uiButtonSpecial") &&
                      importNamespace("CSS").removeClass(s, "uiButtonConfirm")),
                    n.icon &&
                      importDefault("DOM").prependContent(
                        s,
                        importDefault("DOM").create("img", {
                          src: n.icon,
                          className: "img mrs",
                        }),
                      ),
                    n.disabled && importDefault("Button").setEnabled(s, !1),
                    importDefault("Event").listen(
                      l,
                      "click",
                      this.$61.bind(this, n.name),
                    ));
                  for (var u in n)
                    u.indexOf("data-") === 0 &&
                      u.length > 5 &&
                      l.setAttribute(u, n[u]);
                  a.push(s);
                }
            }
            return (
              importDefault("DOM").setContent(this.$35.buttons, a),
              this.$62(),
              this
            );
          }),
          (_proto.setButtonsMessage = function (t) {
            return (
              importDefault("DOM").setContent(
                this.$35.button_message,
                this.$59(t || ""),
              ),
              (this.$31 = !!t),
              this.$62(),
              this
            );
          }),
          (_proto.$62 = function () {
            var e = this.$13.length > 0 || this.$31;
            (importNamespace("CSS").conditionShow(this.$35.button_wrapper, e),
              importNamespace("CSS").conditionClass(
                this.$36,
                "omitDialogFooter",
                !e,
              ));
          }),
          (_proto.setClickButtonOnEnter = function (t, n) {
            var e = this;
            return (
              (this.$17 = t),
              this.$16 ||
                (this.$16 = importDefault("Event").listen(
                  this.$35.body,
                  "keypress",
                  function (t) {
                    var r = t.getTarget();
                    return (
                      r &&
                        r.id === e.$17 &&
                        importDefault("Event").getKeyCode(t) ===
                          importDefault("Keys").RETURN &&
                        (e.$61(n), t.kill()),
                      !0
                    );
                  },
                )),
              this
            );
          }),
          (_proto.setStackable = function (t, n) {
            return ((this.$32 = t), (this.$47 = t && n), this);
          }),
          (_proto.setHandler = function (t) {
            return ((this.$28 = t), this);
          }),
          (_proto.setHandlerSJSP = function (t) {
            return ((this.$29 = t), this);
          }),
          (_proto.setCancelHandler = function (t) {
            return ((this.$14 = Dialog.call_or_eval.bind(null, this, t)), this);
          }),
          (_proto.setCloseHandler = function (t) {
            return ((this.$18 = Dialog.call_or_eval.bind(null, this, t)), this);
          }),
          (_proto.setCloseHandlerSJSP = function (t) {
            return ((this.$19 = t), this);
          }),
          (_proto.clearHandler = function () {
            return this.setHandler(null);
          }),
          (_proto.setPostURI = function (t, n, r) {
            var e = this,
              o = n === void 0 ? !0 : n;
            return r &&
              (
                _importDefault_closure_Env ||
                (_importDefault_closure_Env = importDefault("Env"))
              ).isCQuick
              ? (importDefault("PageTransitions").go(t), this)
              : (o
                  ? this.setHandler(this.$63.bind(this, "POST", t))
                  : this.setHandler(function () {
                      (importNamespace("Form").post(t, e.getFormData()),
                        e.hide());
                    }),
                this);
          }),
          (_proto.setGetURI = function (t) {
            return (this.setHandler(this.$63.bind(this, "GET", t)), this);
          }),
          (_proto.setModal = function (t) {
            return (
              (this.$34 = t),
              importNamespace("CSS").conditionClass(
                this.$36,
                "generic_dialog_modal",
                t,
              ),
              this
            );
          }),
          (_proto.setSemiModal = function (t) {
            var e = this;
            return (
              t
                ? (this.setModal(!0),
                  (this.$43 = importDefault("Event").listen(
                    this.$36,
                    "click",
                    function (t) {
                      importDefault("DOM").contains(e.$40, t.getTarget()) ||
                        e.hide();
                    },
                  )))
                : this.$43 && this.$43.remove(),
              (this.$44 = t),
              this
            );
          }),
          (_proto.setWideDialog = function (t) {
            return ((this.$52 = t), this.$60(), this);
          }),
          (_proto.setContentWidth = function (t) {
            return ((this.$21 = t), this.$60(), this);
          }),
          (_proto.setTitleLoading = function (t) {
            var e = t === void 0 ? !0 : t,
              n = importDefault("DOM").find(this.$40, "h2.dialog_title");
            return (
              n && importNamespace("CSS").conditionClass(n, "loading", e),
              this
            );
          }),
          (_proto.setSecure = function (t) {
            return (
              importNamespace("CSS").conditionClass(
                this.$35.title,
                "secure",
                t,
              ),
              this
            );
          }),
          (_proto.setClassName = function (t) {
            var e = this;
            return (
              t.split(/\s+/).forEach(function (t) {
                return importNamespace("CSS").addClass(e.$36, t);
              }),
              this
            );
          }),
          (_proto.setFadeEnabled = function (t) {
            return ((this.$25 = t), this);
          }),
          (_proto.setFooter = function (t) {
            var e = this.$35.footer;
            return (
              importDefault("DOM").setContent(e, this.$59(t || "")),
              importNamespace("CSS").conditionShow(e, !!t),
              this
            );
          }),
          (_proto.setAutoFocus = function (t) {
            return ((this.$9 = t), this);
          }),
          (_proto.setTop = function (t) {
            return ((this.$49 = t), this.$64(), this);
          }),
          (_proto.onloadRegister = function (t) {
            var e = this;
            return (
              importDefault("createArrayFromMixed")(t).forEach(function (t) {
                var n = t;
                (typeof n == "string" &&
                  (importDefault("FBLogger")("fb_desktop_web").warn(
                    "Dialog.js Function usage: " + n,
                  ),
                  (n = new Function(n))),
                  e.$37.push(n.bind(e)));
              }),
              this
            );
          }),
          (_proto.onloadRegisterSJSP = function (t) {
            return ((this.$38 = t), this);
          }),
          (_proto.setAsyncURL = function (t) {
            return this.setAsync(new (importDefault("AsyncRequest"))(t));
          }),
          (_proto.setAsync = function (t) {
            var e = this,
              n = function (r) {
                if (e.$8 == t) {
                  e.$8 = null;
                  var n = r.getPayload(),
                    o = n;
                  (e.$33 && (e.$46 = !0),
                    typeof o == "string" ? e.setBody(o) : e.$54(o),
                    e.$55());
                }
              },
              r = t.getData();
            ((r.__d = 1), t.setData(r));
            var o = t.getHandler() || importDefault("emptyFunction");
            t.setHandler(function (e) {
              (o(e), n(e));
            });
            var a = t,
              i = a.getErrorHandler() || importDefault("emptyFunction"),
              l =
                a.getTransportErrorHandler() || importDefault("emptyFunction"),
              s = function () {
                ((e.$8 = null),
                  (e.$33 = !1),
                  e.$46 && e.$47 ? e.$55() : e.$57(e.$32));
              },
              u = a.getServerDialogCancelHandler() || s;
            return (
              a
                .setAllowCrossPageTransition(this.$23)
                .setErrorHandler(function (e) {
                  (s(), i(e));
                })
                .setTransportErrorHandler(function (e) {
                  (s(), l(e));
                })
                .setServerDialogCancelHandler(u),
              t.send(),
              (this.$8 = t),
              this.$46 && this.show(),
              this
            );
          }),
          (_proto.$59 = function (t, n) {
            n === void 0 && (n = !1);
            var e = t;
            return (
              typeof e == "string"
                ? n || (e = new (importDefault("HTML"))(e))
                : (e = importDefault("HTML").replaceJSONWrapper(e)),
              e instanceof importDefault("HTML") && e.setDeferred(!0),
              e
            );
          }),
          (_proto.$55 = function () {
            this.$46 &&
              (this.$10 &&
                !this.$8 &&
                !this.$11 &&
                (this.$11 = window.setTimeout(
                  importDefault("bind")(this, "hide"),
                  this.$10,
                )),
              importNamespace("CSS").removeClass(
                this.$26,
                "dialog_loading_shown",
              ),
              (this.$33 = !1),
              this._renderDialog(),
              this.$65(),
              (this.$41 = document.activeElement),
              importNamespace("Focus").set(this.$26));
          }),
          (_proto.$65 = function () {
            if (this.$38 != null) {
              var e = this.$38;
              (new (importDefault("ServerJS"))().handle(e), (this.$38 = null));
            }
            if (this.$37 != null) {
              for (var t = 0; t < this.$37.length; ++t)
                try {
                  this.$37[t]();
                } catch (e) {}
              this.$37 = [];
            }
          }),
          (_proto.$60 = function () {
            var e = 2 * (Dialog.$5 + Dialog.$4);
            (this.$21
              ? ((e += this.$21), this.$27 || (e += 2 * Dialog.$6))
              : this.$52
                ? (e += Dialog.SIZE.WIDE)
                : (e += Dialog.SIZE.STANDARD),
              (this.$40.style.width = e + "px"));
          }),
          (_proto.$66 = function () {
            if (!this.$30 && this.$15) {
              for (
                var e = importDefault("getOverlayZIndex")(this.$15),
                  t = this.$15;
                !e && (t = importNamespace("ContextualThing").getContext(t));
              )
                e = importDefault("getOverlayZIndex")(t);
              ((this.$30 = e > (this.$34 ? 400 : 200)),
                importDefault("Style").set(
                  this.$36,
                  "z-index",
                  this.$30 ? e : "",
                ));
            }
          }),
          (_proto.$53 = function () {
            ((this.$36 = importDefault("DOM").create("div", {
              className: "generic_dialog",
              id: this.$50,
            })),
              (this.$36.style.display = "none"),
              importDefault("DOM").appendContent(document.body, this.$36),
              this.$40 ||
                (this.$40 = importDefault("DOM").create("div", {
                  className: "generic_dialog_popup",
                })),
              this.$36.appendChild(this.$40),
              importNamespace("CSS").addClass(this.$36, "pop_dialog"),
              importNamespace("Locale").isRTL() &&
                importNamespace("CSS").addClass(this.$36, "pop_dialog_rtl"),
              importDefault("DOM").setContent(
                this.$40,
                importDefault("DOM").create(
                  "div",
                  { className: "pop_container_advanced" },
                  importDefault("DOM").create("div", {
                    className: "pop_content",
                    id: "pop_content",
                  }),
                ),
              ));
            var e = importDefault("DOM").find(this.$40, "div.pop_content");
            (e.setAttribute("tabIndex", "0"),
              e.setAttribute("role", "alertdialog"),
              (this.$26 = this.$20 = e));
            var t = importDefault("DOM").create(
                "div",
                { className: "dialog_loading" },
                fbt._(/*BTDS*/ ""),
              ),
              n = importDefault("DOM").create("span"),
              r = importDefault("DOM").create(
                "h2",
                {
                  className: "dialog_title hidden_elem",
                  id: "title_" + this.$50,
                },
                n,
              ),
              o = importDefault("DOM").create("div", {
                className: "dialog_summary hidden_elem",
              }),
              a = importDefault("DOM").create("div", {
                className: "dialog_body",
              }),
              i = importDefault("DOM").create("div", {
                className: "rfloat mlm",
              }),
              l = importDefault("DOM").create("div", {
                className: "dialog_buttons_msg",
              }),
              s = importDefault("DOM").create(
                "div",
                { className: "dialog_buttons clearfix hidden_elem" },
                [i, l],
              ),
              u = importDefault("DOM").create("div", {
                className: "dialog_footer hidden_elem",
              }),
              c = importDefault("DOM").create("div", {
                className: "hidden_elem",
              }),
              d = importDefault("DOM").create(
                "div",
                { className: "dialog_content" },
                [o, a, s, u, c],
              );
            ((this.$35 = {
              summary: o,
              body: a,
              buttons: i,
              button_message: l,
              button_wrapper: s,
              footer: u,
              hidden_fields: c,
              content: d,
              title: r,
              title_inner: n,
            }),
              importDefault("DOM").setContent(this.$26, [r, d, t]));
          }),
          (_proto.resetDialogPosition = function () {
            this.$40 && this.$64();
          }),
          (_proto.$64 = function () {
            var e = 2 * Dialog.$7,
              t = importDefault("Vector").getViewportDimensions(),
              n = t.x - e,
              r = t.y - e,
              o = 2 * Dialog.$4,
              a = importDefault("Vector").getElementDimensions(this.$20),
              i = a.x + o,
              l = a.y + o,
              s = this.$49,
              u = n - i,
              c = r - l;
            c < 0
              ? (s = Dialog.$7)
              : s > c && (s = Dialog.$7 + Math.max(c, 0) / 2);
            var d = _supportsPositionFixed();
            (d || (s += importDefault("Vector").getScrollPosition().y),
              importDefault("Style").set(this.$40, "marginTop", s + "px"));
            var m = d && (u < 0 || c < 0);
            importNamespace("CSS").conditionClass(
              this.$36,
              "generic_dialog_fixed_overflow",
              m,
            );
            var p = document.documentElement;
            p &&
              importNamespace("CSS").conditionClass(
                p,
                "generic_dialog_overflow_mode",
                m,
              );
          }),
          (_proto.$56 = function (t) {
            if (this.$40)
              try {
                new (importDefault("Animation"))(this.$36)
                  .duration(0)
                  .checkpoint()
                  .to("opacity", 0)
                  .hide()
                  .duration(250)
                  .ondone(this.$57.bind(this, t))
                  .go();
              } catch (e) {
                this.$57(t);
              }
          }),
          (_proto.destroy = function () {
            var e;
            if (
              (this.$69(),
              clearInterval((e = this.active_hiding) != null ? e : void 0),
              this.$36 &&
                (importDefault("DOM").remove(this.$36), (this.$36 = null)),
              this.$16 && this.$16.remove(),
              this.$18 && this.$18({ return_data: this.$42 }),
              this.$19 != null)
            ) {
              var t = this.$19;
              new (importDefault("ServerJS"))().handle(t);
            }
          }),
          (_proto.$54 = function (t) {
            var e = babelHelpers.extends({}, t);
            for (var n in e) {
              if (n == "onloadRegister") {
                this.onloadRegister(e[n]);
                continue;
              } else if (n == "onloadRegisterSJSP") {
                this.onloadRegisterSJSP(e[n]);
                continue;
              }
              var r = this["set" + n.substr(0, 1).toUpperCase() + n.substr(1)];
              r.apply(this, importDefault("createArrayFromMixed")(e[n]));
            }
          }),
          (_proto.$70 = function () {
            var e =
              importDefault("Vector").getElementDimensions(this.$20).y +
              importDefault("Vector").getElementPosition(this.$20).y;
            ((Dialog.$1[Dialog.$1.length - 1] = e), Dialog.$68());
          }),
          (_proto.$69 = function () {
            var e = Dialog._stack,
              t = e[e.length - 1] === this;
            (importDefault("removeFromArray")(e, this),
              e.length
                ? t && e[e.length - 1].show()
                : importDefault("Arbiter").inform("layer_hidden", {
                    type: "Dialog",
                  }));
          }),
          (Dialog.$68 = function () {
            Dialog.max_bottom = Math.max.apply(Math, Dialog.$1);
          }),
          (Dialog.newButton = function (t, n, r, o) {
            var e = { name: t, label: n, className: void 0, handler: void 0 };
            return (r && (e.className = r), o && (e.handler = o), e);
          }),
          (Dialog.getCurrent = function () {
            var e = Dialog._stack;
            return e.length ? e[e.length - 1] : null;
          }),
          (Dialog.hideCurrent = function () {
            var e = Dialog.getCurrent();
            e && e.hide();
          }),
          (Dialog.hideFirstDialogButton = function () {
            var e = Dialog.getCurrent();
            e &&
              importNamespace("CSS").addClass(
                importDefault("DOM").scry(e.getRoot(), "div.dialog_buttons")[0],
                "hidden_elem",
              );
          }),
          (Dialog.bootstrap = function (t, n, r, o, a, i) {
            var e = n || {};
            Object.assign(
              e,
              new (
                _importDefault_closure_URI ||
                (_importDefault_closure_URI = importDefault("URI"))
              )(t).getQueryData(),
            );
            var l = o || (r ? "GET" : "POST"),
              s = importNamespace("Parent").byClass(i, "stat_elem") || i;
            if (
              (s && importNamespace("CSS").hasClass(s, "async_saving")) ||
              !(s instanceof HTMLElement)
            )
              return !1;
            var u = new (importDefault("AsyncRequest"))()
                .setReadOnly(!!r)
                .setMethod(l)
                .setRelativeTo(i)
                .setStatusElement(s)
                .setURI(t)
                .setNectarModuleDataSafe(i)
                .setData(e),
              c = new Dialog(a).setCausalElement(i).setAsync(u);
            return (c.show(), !1);
          }),
          (Dialog.showFromModel = function (t, n) {
            var e = new Dialog(t).setCausalElement(n).show();
            t.hiding && e.hide();
          }),
          (Dialog.$58 = function (t, n) {
            if (t) {
              for (var e = 0; e < t.length; ++e)
                if (t[e].name == n) return t[e];
            }
            return null;
          }),
          (Dialog.$71 = function (t) {
            for (var e = Dialog._stack.slice(), n = e.length - 1; n >= 0; n--)
              ((t && !e[n].$23) || (!t && !e[n].$22)) && e[n].hide();
          }),
          (Dialog.$72 = function () {
            var e = Dialog.getCurrent();
            if (!e) return !1;
            var t = e.$44,
              n = e.$13;
            if (!n.length && !t) return !1;
            if (t && !n.length) return (e.hide(), !0);
            var r,
              o = Dialog.$58(n, "cancel");
            if (e.$14) return (e.cancel(), !0);
            if (o) r = o;
            else if (n.length === 1) r = n[0];
            else return !1;
            return (e.$61(r), !0);
          }),
          (Dialog.$73 = function () {
            var e = Dialog.getCurrent();
            if (!e || !e.$48 || document.activeElement != e.$26) return !1;
            var t = e.$13;
            return t ? (e.$61(t[0]), !0) : !1;
          }),
          (Dialog.call_or_eval = function call_or_eval(obj, func, args) {
            if (func) {
              var callArgs = args || {},
                callback = func;
              if (typeof callback == "string") {
                var params = Object.keys(callArgs).join(", ");
                (importDefault("FBLogger")("fb_desktop_web").warn(
                  "Dialog.js call_or_eval usage: " + callback,
                ),
                  (callback = eval(
                    "({f: function(" + params + ") { " + callback + "}})",
                  ).f));
              }
              return callback.apply(
                obj,
                importDefault("getObjectValues")(callArgs),
              );
            }
          }),
          Dialog
        );
      })();
    ((_Dialog.OK = { name: "ok", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.CANCEL = {
        name: "cancel",
        label: fbt._(/*BTDS*/ ""),
        className: "inputaux",
      }),
      (_Dialog.CLOSE = { name: "close", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.NEXT = { name: "next", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.SAVE = { name: "save", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.SUBMIT = { name: "submit", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.CONFIRM = { name: "confirm", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.DELETE = { name: "delete", label: fbt._(/*BTDS*/ "") }),
      (_Dialog.$1 = [0]),
      (_Dialog.max_bottom = 0),
      (_Dialog.$2 = 0),
      (_Dialog.OK_AND_CANCEL = [_Dialog.OK, _Dialog.CANCEL]),
      (_Dialog.$3 = [
        _Dialog.OK,
        _Dialog.CANCEL,
        _Dialog.CLOSE,
        _Dialog.SAVE,
        _Dialog.SUBMIT,
        _Dialog.CONFIRM,
        _Dialog.DELETE,
      ]),
      (_Dialog.SIZE = { WIDE: 555, STANDARD: 445 }),
      (_Dialog.$4 = 10),
      (_Dialog.$5 = 1),
      (_Dialog.$6 = 10),
      (_Dialog.$7 = 40),
      (_Dialog._stack = []),
      (_Dialog._init = function () {
        ((_Dialog._init = importDefault("emptyFunction")),
          importNamespace("Run").onLeave(
            importDefault("shield")(_Dialog.$71, null, !1),
          ),
          importDefault("Arbiter").subscribe(
            "page_transition",
            importDefault("shield")(_Dialog.$71, null, !0),
          ),
          importDefault("Event").listen(
            document.documentElement,
            "keydown",
            function (e) {
              importDefault("Event").getKeyCode(e) ===
                importDefault("Keys").ESC && !e.getModifiers().any
                ? _Dialog.$72() && e.kill()
                : importDefault("Event").getKeyCode(e) ===
                    importDefault("Keys").RETURN &&
                  !e.getModifiers().any &&
                  _Dialog.$73() &&
                  e.kill();
            },
          ),
          importDefault("Event").listen(window, "resize", function (e) {
            var t = _Dialog.getCurrent();
            t && t.$64();
          }));
      }),
      (global.Dialog = _Dialog),
      (exports.default = _Dialog));
  },
  226,
);

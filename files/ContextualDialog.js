__d(
  "ContextualDialog",
  [
    "csx",
    "cx",
    "invariant",
    "AccessibleLayer",
    "CSS",
    "ContextualDialogARIA",
    "ContextualDialogArrow",
    "ContextualDialogDefaultTheme",
    "ContextualDialogFitInViewport_PUSHSAFE",
    "ContextualDialogKeepInViewport",
    "ContextualLayer",
    "DOM",
    "Event",
    "JSXDOM",
    "LayerButtons",
    "LayerFormHooks",
    "LayerMouseHooks",
    "LayerRefocusOnHide",
    "Style",
    "cr:971473",
    "removeFromArray",
    "shield",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    var e = 0,
      d = 300,
      m = (function (t) {
        function a(e, n) {
          var r;
          return ((r = t.call(this, e, n) || this), (r._footer = null), r);
        }
        babelHelpers.inheritsLoose(a, t);
        var i = a.prototype;
        return (
          (i._configure = function (n, a) {
            Object.assign(
              n,
              n.theme || {
                arrowDimensions: o("ContextualDialogDefaultTheme")
                  .arrowDimensions,
                wrapperClassName: o("ContextualDialogDefaultTheme")
                  .wrapperClassName,
              },
            );
            var e = n.arrowBehavior || r("ContextualDialogArrow");
            ((n.addedBehaviors = n.addedBehaviors || []),
              n.addedBehaviors.push(e),
              t.prototype._configure.call(this, n, a),
              (this._footer = r("DOM").scry(a, "div._572u")[0]),
              this._footer &&
                (this._footer.children.length === 1 &&
                this._footer.children[0].nodeName === "DIV" &&
                this._footer.children[0].children.length === 0
                  ? this._footer.parentNode.removeChild(this._footer)
                  : o("CSS").addClass(this.getContentRoot(), "_kc")),
              n.hoverContext &&
                this._registerHoverHandlers(
                  n.hoverContext,
                  n.hoverShowDelay,
                  n.hoverHideDelay,
                ));
          }),
          (i._registerHoverHandlers = function (n, o, a) {
            var t = this,
              i = o,
              l = a;
            (i == null && (i = e), l == null && (l = d));
            var s,
              u,
              c = function () {
                (window.clearTimeout(u),
                  (s = window.setTimeout(r("shield")(t.show, t), i)));
              },
              m = function () {
                t._isHoverLocked() ||
                  (window.clearTimeout(s),
                  (u = window.setTimeout(t.hide.bind(t), l)));
              },
              p = r("Event").listen(n, "mouseenter", c),
              _ = r("Event").listen(n, "mouseleave", m),
              f = this.subscribe("mouseenter", c),
              g = this.subscribe("mouseleave", m);
            this.subscribe("destroy", function () {
              (window.clearTimeout(u),
                window.clearTimeout(s),
                p.remove(),
                _.remove(),
                f.unsubscribe(),
                g.unsubscribe());
            });
          }),
          (i._getDefaultBehaviors = function () {
            var e = t.prototype._getDefaultBehaviors.call(this);
            return (
              n("cr:971473") != null && r("removeFromArray")(e, n("cr:971473")),
              e.concat([
                r("AccessibleLayer"),
                r("LayerRefocusOnHide"),
                r("ContextualDialogKeepInViewport"),
                r("ContextualDialogFitInViewport_PUSHSAFE"),
                r("LayerButtons"),
                r("LayerFormHooks"),
                r("LayerMouseHooks"),
                r("ContextualDialogARIA"),
              ])
            );
          }),
          (i._buildWrapper = function (n, a) {
            this._innerWrapper = r("JSXDOM").div(null, a);
            var e = t.prototype._buildWrapper.call(this, n, this._innerWrapper);
            if (n.wrapperClassName) {
              var i = n.wrapperClassName.split(/\s+/);
              for (var l of i) o("CSS").addClass(e, l);
            }
            return (
              this.replaceEntireLayerContents(a),
              this.getContent() === a || c(0, 5783),
              this.setWidth(n.width),
              e
            );
          }),
          (i.getContentRoot = function () {
            return (this._innerWrapper || c(0, 5784), this._innerWrapper);
          }),
          (i.setContent = function (t) {
            c(0, 5785);
          }),
          (i.replaceEntireLayerContents = function (t) {
            ((this._content = null),
              r("DOM").empty(this.getContentRoot()),
              this.setInnerContent(t));
          }),
          (i.setInnerContent = function (t) {
            (o("CSS").addClass(t, "_53ij"),
              this.getContent()
                ? r("DOM").replace(this.getContent(), t)
                : r("DOM").appendContent(this.getContentRoot(), t),
              (this._content = t),
              this.isShown() && this.updatePosition());
          }),
          (i.setWidth = function (t) {
            return (
              r("Style").set(
                this.getContentRoot(),
                "width",
                t ? Math.floor(t) + "px" : "",
              ),
              this
            );
          }),
          (i.getFooter = function () {
            return this._footer;
          }),
          (i.lockHover = function () {
            return ((this._hoverLocked = !0), this);
          }),
          (i.unlockHover = function () {
            return ((this._hoverLocked = !1), this);
          }),
          (i._isHoverLocked = function () {
            return !!this._hoverLocked;
          }),
          (a.setContext = function (t, n) {
            t.setContext(n);
          }),
          a
        );
      })(r("ContextualLayer"));
    l.default = m;
  },
  98,
);

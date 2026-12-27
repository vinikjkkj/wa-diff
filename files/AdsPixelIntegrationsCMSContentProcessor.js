__d(
  "AdsPixelIntegrationsCMSContentProcessor",
  [
    "cx",
    "invariant",
    "$InternalEnum",
    "AdsPixelIntegrationPreamble.react",
    "AdsPixelIntegrationSteps.react",
    "GeoIcon.react",
    "GeoTooltip.react",
    "SignalsAccordion.react",
    "SignalsAccordionItem.react",
    "SignalsAnimatedGIF.react",
    "SignalsCMSVideo.react",
    "SignalsCodeBlock.react",
    "SignalsSimpleCodeBlock.react",
    "SignalsVariationsAdvancedMatchingToggleSelect.react",
    "SignalsVariationsContainer.react",
    "SignalsVariationsMultiPane.react",
    "SignalsVariationsMultiPaneSelect.react",
    "htmlSpecialChars",
    "joinClasses",
    "meta-brand-i-circle-filled-16",
    "react",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c = e || (e = o("react"));
    function d(e) {
      var t = e.children.findIndex(function (e) {
        return e.name === "header";
      });
      t !== -1 || u(0, 3083);
      var n = e.children[t],
        r = [].concat(e.children.slice(0, t), e.children.slice(t + 1));
      return { header: n, remainingChildren: r };
    }
    function m(e, t) {
      var n;
      if (e.content != null) return e.content;
      if (
        ((n = e.attributes.class) == null ? void 0 : n.indexOf("param-")) === 0
      ) {
        var r;
        return (r = t[e.attributes.id]) != null ? r : "";
      }
      return e.children
        .map(function (e) {
          return m(e, t);
        })
        .join("");
    }
    function p(e) {
      var t = e.tooltip;
      return c.jsx(r("GeoTooltip.react"), {
        align: "middle",
        content: t,
        position: "below",
        children: c.jsx(r("GeoIcon.react"), {
          icon: o("meta-brand-i-circle-filled-16")
            .metaBrandICircleInfoCircleFilled16,
          isDisabled: !0,
        }),
      });
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = n("$InternalEnum")({
      ANIMATED_IMAGE: "animated img",
      CMS_VIDEO: "cms-video",
      CODE: "code",
      ITEM_LIST: "item-list",
      ITEM_LIST_ITEM: "item-list-item",
      ITEM_LIST_ITEM_WITH_SEPARATOR: "item-list-item separator-top",
      SIMPLE_CODE: "simple-code",
      STEP: "step",
      STEPS: "steps",
      STEPS_SIMPLE_LIST: "steps simple-list",
      SUBSTEP: "substep",
      SUBSTEPS: "substeps",
      SUBTITLE: "subtitle",
      TOOLTIP: "tooltip",
      VARIATIONS: "variations",
      VARIATIONS_ADVANCED_TOGGLE: "variations-advanced-toggle",
      VARIATIONS_ITEM: "variations-item",
      VARIATIONS_SELECT: "variation-select",
      VARIATIONS_SHOW: "variations-show",
    });
    function f(e) {
      var t = _.cast(e.attributes.class);
      if (t == null) return null;
      switch (t) {
        case _.VARIATIONS_ADVANCED_TOGGLE:
          return {
            Element: r("SignalsVariationsAdvancedMatchingToggleSelect.react"),
            extraProps: {},
          };
        case _.VARIATIONS_SELECT:
          return {
            Element: r("SignalsVariationsMultiPaneSelect.react"),
            extraProps: { className: "_5vw1" },
          };
        case _.VARIATIONS_SHOW:
          return {
            Element: r("SignalsVariationsMultiPane.react"),
            extraProps: { transition: e.attributes["data-transition"] },
          };
        case _.VARIATIONS_ITEM:
          return {
            Element: "div",
            extraProps: { name: e.attributes["data-name"] },
          };
        case _.VARIATIONS:
          return {
            Element: r("SignalsVariationsContainer.react"),
            extraProps: { className: "_1flp", initialName: "recommended" },
          };
        default:
          return null;
      }
    }
    function g(e) {
      var t = _.cast(e.attributes.class);
      if (t == null) return null;
      switch (t) {
        case _.STEP:
          return {
            Element: r("AdsPixelIntegrationSteps.react")
              .AdsPixelIntegrationStep,
            extraProps: {},
          };
        case _.STEPS_SIMPLE_LIST:
        case _.STEPS:
          return {
            Element: r("AdsPixelIntegrationSteps.react"),
            extraProps: {
              doExpandContract:
                !e.attributes.class ||
                e.attributes.class.indexOf("simple-list") === -1,
            },
          };
        case _.SUBSTEP:
          return { Element: "step", extraProps: {} };
        case _.SUBSTEPS:
          return {
            Element: r("AdsPixelIntegrationSteps.react")
              .AdsPixelIntegrationSubSteps,
            extraProps: {},
          };
        default:
          return null;
      }
    }
    function h(e, t, n) {
      var o,
        a = { key: n },
        i = e.children;
      if (e.content != null) return e.content;
      var l = f(e),
        s = g(e);
      if (l != null) o = l.Element;
      else if (s != null)
        ((o = s.Element), (a = babelHelpers.extends({}, a, s.extraProps)));
      else {
        var y = _.cast(e.attributes.class);
        if (y == null) o = e.name || "";
        else
          switch (y) {
            case _.ANIMATED_IMAGE:
              o = r("SignalsAnimatedGIF.react");
              break;
            case _.CODE:
              ((o = r("SignalsCodeBlock.react")),
                (a.className = r("joinClasses")("_3zej", e.attributes.class)));
              break;
            case _.SIMPLE_CODE:
              ((o = r("SignalsSimpleCodeBlock.react")),
                (a.className = r("joinClasses")("_3zej", e.attributes.class)));
              break;
            case _.ITEM_LIST:
              ((o = r("SignalsAccordion.react")), (a.dark = !0));
              break;
            case _.ITEM_LIST_ITEM:
            case _.ITEM_LIST_ITEM_WITH_SEPARATOR: {
              o = r("SignalsAccordionItem.react");
              var C = d(e),
                b = C.header,
                v = C.remainingChildren,
                S = babelHelpers.extends({}, b, { name: "div" });
              ((i = v),
                (a.header = h(S, t, 0)),
                (a.separatorTop =
                  e.attributes.class.indexOf("separator-top") !== -1));
              break;
            }
            case _.SUBTITLE:
              o = "header";
              break;
            case _.TOOLTIP:
              ((o = p),
                (a.tooltip = i
                  .map(function (e) {
                    return m(e, t);
                  })
                  .join("")));
              break;
            case _.CMS_VIDEO:
              ((o = r("SignalsCMSVideo.react")), (a.cmsID = e.attributes.id));
              break;
            default:
              o = e.name || "";
              break;
          }
      }
      e.attributes.class &&
        e.attributes.class.indexOf("param-") === 0 &&
        (e.attributes.id || u(0, 3084),
        t[e.attributes.id] || u(0, 3085),
        (i = [{ attributes: {}, children: [], content: t[e.attributes.id] }]));
      var R = babelHelpers.extends(
        {},
        e.attributes,
        { className: e.attributes.class },
        a,
        l == null ? {} : l.extraProps,
      );
      if ((delete R.class, delete R.key, o === "hr")) return c.jsx("hr", {}, n);
      o === "i" && delete R.style;
      var L = o;
      return c.jsx(
        L,
        babelHelpers.extends({}, R, {
          children:
            o !== "img"
              ? i.map(function (e, n) {
                  return h(e, t, n);
                })
              : void 0,
        }),
        n,
      );
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e, t) {
      var n = "PREAMBLE",
        o = [],
        a = [];
      e.children.forEach(function (e, r) {
        (n === "PREAMBLE" &&
          e.attributes.class &&
          e.attributes.class.indexOf("steps") !== -1 &&
          (n = "STEPS"),
          n === "PREAMBLE"
            ? o.push(h(e, t, r))
            : (e.attributes.class.indexOf("steps") !== -1 || u(0, 3086),
              a.push(h(e, t, r))));
      });
      var i = o.length
        ? [c.jsx(r("AdsPixelIntegrationPreamble.react"), { children: o }, "-1")]
        : [];
      return [].concat(i, a);
    }
    function C(e) {
      var t = e.children;
      return t.length > 0 && t[0].name === "header"
        ? babelHelpers.extends({}, e, { children: t.slice(1) })
        : e;
    }
    function b(e, t) {
      return c.jsx("div", { children: y(C(e), t) });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e, t) {
      var n = t ? t(e.attributes) : e.attributes;
      return Object.keys(n)
        .map(function (e) {
          return e + '="' + r("htmlSpecialChars")(n[e]) + '"';
        })
        .join(" ");
    }
    function S(e) {
      var t = e.contentNode,
        n = e.mapAttributes,
        o = e.mode,
        a = o === void 0 ? "NORMAL" : o,
        i = e.params;
      if (t.content) return r("htmlSpecialChars")(t.content);
      if (i[t.attributes.id]) return i[t.attributes.id];
      var l = t.name === "code" ? "CODE" : a,
        s = v(t, n),
        c = t.children
          .map(function (e) {
            return S({ contentNode: e, mapAttributes: n, mode: l, params: i });
          })
          .join("");
      return (
        t.name || u(0, 3087),
        "<" + t.name + " " + s + ">" + c + "</" + t.name + ">"
      );
    }
    ((l.translateNode = h), (l.processContent = b), (l.renderDirectHTML = S));
  },
  98,
);

__d(
  "GeoSpacingSelectors",
  ["GeoPrivateDefaultSpacingGeneratedStyles"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      switch (e) {
        case "page":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .containerInternalPageSpacingStyles[e];
          });
        case "component":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .containerInternalComponentSpacingStyles[e];
          });
      }
    }
    function s(e, t) {
      switch (e) {
        case "related":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .containerExternalRelatedSpacingStyles[e];
          });
        case "unrelated":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .containerExternalUnrelatedSpacingStyles[e];
          });
        case "section":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .containerExternalSectionSpacingStyles[e];
          });
      }
      return null;
    }
    function u(e, t) {
      var n = e.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentFineSpacingStyles[e];
        }),
        r = t.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentFineSpacingOffsetStyles[e];
        });
      return [].concat(n, r);
    }
    function c(e, t) {
      var n = e.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentNormalSpacingStyles[e];
        }),
        r = t.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentNormalSpacingOffsetStyles[e];
        });
      return [].concat(n, r);
    }
    function d(e, t) {
      var n = e.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentCoarseSpacingStyles[e];
        }),
        r = t.map(function (e) {
          return o("GeoPrivateDefaultSpacingGeneratedStyles")
            .componentCoarseSpacingOffsetStyles[e];
        });
      return [].concat(n, r);
    }
    function m(e, t) {
      switch (e) {
        case "related":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .componentExternalRelatedSpacingStyles[e];
          });
        case "unrelated":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .componentExternalUnrelatedSpacingStyles[e];
          });
      }
      return null;
    }
    function p(e, t) {
      switch (e) {
        case "heading":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .contentExternalHeadingSpacingStyles[e];
          });
        case "paragraph":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .contentExternalParagraphSpacingStyles[e];
          });
        case "section":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .contentExternalSectionSpacingStyles[e];
          });
      }
      return null;
    }
    function _(e) {
      return e.map(function (e) {
        return o("GeoPrivateDefaultSpacingGeneratedStyles")
          .controlNormalSpacingStyles[e];
      });
    }
    function f(e) {
      return e.map(function (e) {
        return o("GeoPrivateDefaultSpacingGeneratedStyles")
          .controlFineSpacingStyles[e];
      });
    }
    function g(e) {
      return e.map(function (e) {
        return o("GeoPrivateDefaultSpacingGeneratedStyles")
          .controlCoarseSpacingStyles[e];
      });
    }
    function h(e) {
      return e.map(function (e) {
        return o("GeoPrivateDefaultSpacingGeneratedStyles").inputSpacingStyles[
          e
        ];
      });
    }
    function y(t) {
      var n = t.bounds,
        r = t.context,
        o = t.relation,
        a = t.positions,
        i = a === void 0 ? ["vertical", "horizontal"] : a,
        l = t.offsets,
        y = l === void 0 ? [] : l,
        C = t.target;
      switch (r) {
        case "container":
          switch (n) {
            case "internal":
              if (o === "page" || o === "component") return e(o, i);
              break;
            case "external":
              if (o === "related" || o === "unrelated" || o === "section")
                return s(o, i);
              break;
          }
          break;
        case "component":
          switch (n) {
            case "internal":
              switch (C) {
                case "fine":
                  return u(i, y);
                case "coarse":
                  return d(i, y);
                default:
                  return c(i, y);
              }
            case "external":
              if (o === "related" || o === "unrelated") return m(o, i);
              break;
          }
          break;
        case "content":
          if (o === "heading" || o === "paragraph" || o === "section")
            return p(o, i);
          break;
        case "control":
          if (n === "internal")
            switch (C) {
              case "fine":
                return f(i);
              case "coarse":
                return g(i);
              default:
                return _(i);
            }
          break;
        case "input":
          if (n === "internal") return h(i);
          break;
      }
      return null;
    }
    function C(e, t) {
      switch (e) {
        case "related":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContainerExternalRelatedSpacingStyles[e];
          });
        case "unrelated":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContainerExternalUnrelatedSpacingStyles[e];
          });
        case "section":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContainerExternalSectionSpacingStyles[e];
          });
      }
      return null;
    }
    function b(e, t) {
      switch (e) {
        case "related":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutComponentExternalRelatedSpacingStyles[e];
          });
        case "unrelated":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutComponentExternalUnrelatedSpacingStyles[e];
          });
      }
      return null;
    }
    function v(e, t) {
      switch (e) {
        case "heading":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContentExternalHeadingSpacingStyles[e];
          });
        case "paragraph":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContentExternalParagraphSpacingStyles[e];
          });
        case "section":
          return t.map(function (e) {
            return o("GeoPrivateDefaultSpacingGeneratedStyles")
              .layoutContentExternalSectionSpacingStyles[e];
          });
      }
      return null;
    }
    function S(e) {
      var t = e.context,
        n = e.direction,
        r = e.relation,
        o = [];
      switch (n) {
        case "vertical-reverse":
          o.push("bottom");
          break;
        case "vertical":
          o.push("top");
          break;
        case "horizontal-reverse":
          o.push("start");
          break;
        case "horizontal":
        default:
          o.push("end");
          break;
      }
      switch (t) {
        case "container":
          if (r === "related" || r === "unrelated" || r === "section")
            return C(r, o);
          break;
        case "component":
          if (r === "related" || r === "unrelated") return b(r, o);
          break;
        case "content":
          if (r === "heading" || r === "paragraph" || r === "section")
            return v(r, o);
          break;
      }
      return null;
    }
    ((l.selectSpacing = y), (l.selectLayoutSpacing = S));
  },
  98,
);

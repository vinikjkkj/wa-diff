__d(
  "JSXDOM",
  ["FbtResultBase", "cr:6114", "flattenArray"],
  function (t, n, r, o, a, i, l) {
    var e = [
        "a",
        "blockquote",
        "br",
        "button",
        "canvas",
        "checkbox",
        "dd",
        "div",
        "dl",
        "dt",
        "em",
        "form",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "hr",
        "i",
        "iframe",
        "img",
        "input",
        "label",
        "li",
        "option",
        "p",
        "pre",
        "select",
        "span",
        "strong",
        "table",
        "tbody",
        "thead",
        "td",
        "textarea",
        "th",
        "tr",
        "ul",
        "video",
      ],
      s = {};
    e.forEach(function (e) {
      var t = function (o, a) {
        var t = a;
        return (
          arguments.length > 2 &&
            (t = Array.prototype.slice.call(arguments, 1)),
          t == null && o && ((t = o.children), delete o.children),
          t != null &&
            ((t = Array.isArray(t) ? t : [t]),
            (t = t.map(function (e) {
              return e instanceof r("FbtResultBase") ? e.flattenToArray() : e;
            })),
            (t = r("flattenArray")(t))),
          n("cr:6114").create(e, o, t)
        );
      };
      s[e] = t;
    });
    var u = s;
    l.default = u;
  },
  98,
);

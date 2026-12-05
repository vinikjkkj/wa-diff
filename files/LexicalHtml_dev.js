__d(
  "LexicalHtml.dev",
  [
    "Lexical",
    "LexicalExtensionConfig",
    "LexicalExtensionGetExtensionDependency",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalExtensionHorizontalRuleExtension",
    "LexicalSelection",
    "LexicalUtils",
  ],
  function $module_LexicalHtml_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_Lexical;

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var $inlineStylesFromStyleSheets = function $inlineStylesFromStyleSheets(
      dom,
      _ctx,
      $next,
    ) {
      $inlineStylesFromStyleSheetsDOM(dom);
      $next();
    };
    function $inlineStylesFromStyleSheetsDOM(dom) {
      if (!require("Lexical").isDOMDocumentNode(dom)) {
        return;
      }
      var doc = dom;
      if (doc.querySelector("style") === null) {
        return;
      }
      var originalInlineStyles = new Map();
      function getOriginalInlineProps(el) {
        var props = originalInlineStyles.get(el);
        if (props === undefined) {
          props = new Set();
          for (var i = 0; i < el.style.length; i++) {
            props.add(el.style[i]);
          }
          originalInlineStyles.set(el, props);
        }
        return props;
      }
      try {
        for (var sheet of Array.from(doc.styleSheets)) {
          var rules = void 0;
          try {
            rules = sheet.cssRules;
          } catch (_unused) {
            continue;
          }
          for (var rule of Array.from(rules)) {
            if (
              !require("LexicalUtils").objectKlassEquals(rule, CSSStyleRule)
            ) {
              continue;
            }
            var elements = void 0;
            try {
              elements = doc.querySelectorAll(rule.selectorText);
            } catch (_unused2) {
              continue;
            }
            for (var el of Array.from(elements)) {
              if (!require("Lexical").isHTMLElement(el)) {
                continue;
              }
              var originalProps = getOriginalInlineProps(el);
              for (var i = 0; i < rule.style.length; i++) {
                var prop = rule.style[i];
                if (!originalProps.has(prop)) {
                  el.style.setProperty(
                    prop,
                    rule.style.getPropertyValue(prop),
                    rule.style.getPropertyPriority(prop),
                  );
                }
              }
            }
          }
        }
      } catch (_unused3) {}
    }

    var activeContext;

    function getContextValue(contextRecord, cfg) {
      var key = cfg.key;
      return contextRecord && key in contextRecord
        ? contextRecord[key]
        : cfg.defaultValue;
    }
    function getEditorContext(editor) {
      return activeContext && activeContext.editor === editor
        ? activeContext
        : undefined;
    }

    function getContextRecord(sym, editor) {
      var editorContext = getEditorContext(editor);
      return editorContext && editorContext[sym];
    }
    function toPair(contextRecord, pairOrUpdater) {
      if ("cfg" in pairOrUpdater) {
        var cfg = pairOrUpdater.cfg,
          updater = pairOrUpdater.updater;
        return [cfg, updater(getContextValue(contextRecord, cfg))];
      }
      return pairOrUpdater;
    }

    function contextFromPairs(pairs, parent) {
      var rval = parent;
      for (var pairOrUpdater of pairs) {
        var _toPair = toPair(rval, pairOrUpdater),
          k = _toPair[0],
          v = _toPair[1];
        var key = k.key;
        if (rval === parent && getContextValue(rval, k) === v) {
          continue;
        }

        var ctx =
          rval === parent || rval === undefined
            ? createChildContext(parent)
            : rval;
        ctx[key] = v;
        rval = ctx;
      }
      return rval;
    }
    function createChildContext(parent) {
      return Object.create(parent || null);
    }

    function contextValue(cfg, value) {
      return [cfg, value];
    }

    function contextUpdater(cfg, updater) {
      return {
        cfg: cfg,
        updater: updater,
      };
    }

    function $withFullContext(sym, contextRecord, f, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var prevDOMContext = activeContext;
      var parentEditorContext = getEditorContext(editor);
      try {
        var _babelHelpers$extends;
        activeContext = babelHelpers["extends"](
          {},
          parentEditorContext,
          ((_babelHelpers$extends = {
            editor: editor,
          }),
          (_babelHelpers$extends[sym] = contextRecord),
          _babelHelpers$extends),
        );

        return f();
      } finally {
        activeContext = prevDOMContext;
      }
    }

    function $withContext(sym, $defaults) {
      if ($defaults === void 0) {
        $defaults = function $defaults() {
          return undefined;
        };
      }
      return function (cfg, editor) {
        if (editor === void 0) {
          editor = require("Lexical").$getEditor();
        }
        return function (f) {
          var parentEditorContext = getEditorContext(editor);
          var parentContextRecord =
            parentEditorContext && parentEditorContext[sym];
          var contextRecord = contextFromPairs(
            cfg,
            parentContextRecord || $defaults(editor),
          );
          if (!contextRecord || contextRecord === parentContextRecord) {
            return f();
          }
          return $withFullContext(sym, contextRecord, f, editor);
        };
      };
    }

    function createContextState(tag, name, getDefaultValue, isEqual) {
      var _Object$assign;
      return Object.assign(
        require("Lexical").createState(Symbol(name), {
          isEqual: isEqual,
          parse: getDefaultValue,
        }),
        ((_Object$assign = {}), (_Object$assign[tag] = true), _Object$assign),
      );
    }

    var DOMRenderExtensionName = "@lexical/html/DOM";
    var DOMRenderContextSymbol = Symbol["for"](
      "@lexical/html/DOMExportContext",
    );
    var DOMImportExtensionName = "@lexical/html/DOMImport";
    var DOMImportContextSymbol = Symbol["for"](
      "@lexical/html/DOMImportContext",
    );
    var ALWAYS_TRUE = function ALWAYS_TRUE() {
      return true;
    };

    function createRenderState(name, getDefaultValue, isEqual) {
      return createContextState(
        DOMRenderContextSymbol,
        name,
        getDefaultValue,
        isEqual,
      );
    }

    var RenderContextRoot = createRenderState("root", Boolean);

    var RenderContextExport = createRenderState("isExport", Boolean);
    function getDefaultRenderContext(editor) {
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          DOMRenderExtensionName,
        );
      return dep ? dep.output.defaults : undefined;
    }
    function getRenderContext(editor) {
      return (
        getContextRecord(DOMRenderContextSymbol, editor) ||
        getDefaultRenderContext(editor)
      );
    }

    function $getRenderContextValue(cfg, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      return getContextValue(getRenderContext(editor), cfg);
    }
    function getRuntime(editor) {
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          DOMRenderExtensionName,
        );
      return dep ? dep.output.runtime : undefined;
    }

    function $setRenderContextValue(cfg, value, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var runtime = getRuntime(editor);
      if (runtime) {
        runtime.setContextValue(cfg, value);
      }
    }

    function $updateRenderContextValue(cfg, updater, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var runtime = getRuntime(editor);
      if (runtime) {
        runtime.setContextValue(
          cfg,
          updater(getContextValue(runtime.editorContext, cfg)),
        );
      }
    }

    function $getSessionDOMRenderConfig(editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var runtime = getRuntime(editor);
      return runtime
        ? runtime.getSessionConfig()
        : require("Lexical").$getEditorDOMRenderConfig(editor);
    }

    var $withRenderContext = $withContext(
      DOMRenderContextSymbol,
      getDefaultRenderContext,
    );

    var IMPL = Symbol["for"]("@lexical/html/SelectorImpl");

    function getSelectorImpl(sel) {
      var impl = sel[IMPL];
      if (!(impl !== undefined)) {
        formatDevErrorMessage(
          "match must be a CompiledSelector produced by sel.* or sel.css(); received a raw object.",
        );
      }
      return impl;
    }
    function combinePredicates(preds) {
      if (preds.length === 0) {
        return require("Lexical").isHTMLElement;
      }
      if (preds.length === 1) {
        return preds[0];
      }
      return function (node, captures) {
        for (var p of preds) {
          if (!p(node, captures)) {
            return false;
          }
        }
        return true;
      };
    }

    function buildSelector(tags, predicates) {
      var _builder;
      var impl = {
        kind: "element",
        predicate: combinePredicates(predicates),
        tags: tags,
      };
      var refine = function refine(additional) {
        return buildSelector(
          tags,
          [].concat(Array.from(predicates), [additional]),
        );
      };
      var builder =
        ((_builder = {}),
        (_builder[IMPL] = impl),
        (_builder.attr = function attr(name, value, options) {
          return refine(buildAttrPredicate(name, value, options));
        }),
        (_builder.classAll = function classAll() {
          for (
            var _len = arguments.length, classes = new Array(_len), _key = 0;
            _key < _len;
            _key++
          ) {
            classes[_key] = arguments[_key];
          }
          return refine(buildClassAllPredicate(classes));
        }),
        (_builder.classAny = function classAny() {
          for (
            var _len2 = arguments.length, classes = new Array(_len2), _key2 = 0;
            _key2 < _len2;
            _key2++
          ) {
            classes[_key2] = arguments[_key2];
          }
          return refine(buildClassAnyPredicate(classes));
        }),
        (_builder.styleAny = function styleAny(prop, value, options) {
          return refine(buildStylePredicate(prop, value, options));
        }),
        _builder);

      return builder;
    }
    function normalizeClassList(classes) {
      var out = [];
      for (var c of classes) {
        if (c) {
          out.push(c);
        }
      }
      return out;
    }

    function buildClassAllPredicate(classes) {
      var ns = normalizeClassList(classes);
      if (ns.length === 0) {
        return function () {
          return true;
        };
      }
      return function (node) {
        if (!require("Lexical").isHTMLElement(node)) {
          return false;
        }
        var cl = node.classList;
        for (var c of ns) {
          if (!cl.contains(c)) {
            return false;
          }
        }
        return true;
      };
    }

    function buildClassAnyPredicate(classes) {
      var ns = normalizeClassList(classes);
      if (ns.length === 0) {
        return function () {
          return false;
        };
      }
      return function (node) {
        if (!require("Lexical").isHTMLElement(node)) {
          return false;
        }
        var cl = node.classList;
        for (var c of ns) {
          if (cl.contains(c)) {
            return true;
          }
        }
        return false;
      };
    }

    function buildAttrPredicate(name, value, options) {
      if (value === true) {
        return function (node) {
          return (
            require("Lexical").isHTMLElement(node) && node.hasAttribute(name)
          );
        };
      }
      if (typeof value === "string") {
        return function (node) {
          return (
            require("Lexical").isHTMLElement(node) &&
            node.getAttribute(name) === value
          );
        };
      }
      if (value instanceof RegExp) {
        var capture = options && options.capture;
        var re = value;
        return function (node, captures) {
          if (!require("Lexical").isHTMLElement(node)) {
            return false;
          }
          var v = node.getAttribute(name);
          if (v == null) {
            return false;
          }
          var m = v.match(re);
          if (m === null) {
            return false;
          }
          if (capture !== undefined) {
            captures[capture] = m;
          }
          return true;
        };
      }
      {
        formatDevErrorMessage(
          "sel.attr(" +
            JSON.stringify(name) +
            ", ...) requires true, a string, or a RegExp",
        );
      }
    }
    function buildStylePredicate(prop, value, options) {
      if (typeof value === "string") {
        return function (node) {
          return (
            require("Lexical").isHTMLElement(node) &&
            node.style.getPropertyValue(prop) === value
          );
        };
      }
      if (value instanceof RegExp) {
        var capture = options && options.capture;
        var re = value;
        return function (node, captures) {
          if (!require("Lexical").isHTMLElement(node)) {
            return false;
          }
          var v = node.style.getPropertyValue(prop);
          if (!v) {
            return false;
          }
          var m = v.match(re);
          if (m === null) {
            return false;
          }
          if (capture !== undefined) {
            captures[capture] = m;
          }
          return true;
        };
      }
      {
        formatDevErrorMessage(
          "sel.styleAny(" +
            JSON.stringify(prop) +
            ", ...) requires a string or a RegExp",
        );
      }
    }
    var TEXT_SELECTOR_IMPL = {
      kind: "text",
      predicate: (_require_Lexical = require("Lexical")).isDOMTextNode,
      tags: new Set(),
    };

    function compiledSelector(impl) {
      var _ref;
      return ((_ref = {}), (_ref[IMPL] = impl), _ref);
    }
    var TEXT_SELECTOR = compiledSelector(TEXT_SELECTOR_IMPL);
    var COMMENT_SELECTOR_IMPL = {
      kind: "comment",
      predicate: function predicate(node) {
        return node.nodeType === 8;
      },
      tags: new Set(),
    };
    var COMMENT_SELECTOR = compiledSelector(COMMENT_SELECTOR_IMPL);

    function selAny() {
      return buildSelector(new Set(), []);
    }

    function selComment() {
      return COMMENT_SELECTOR;
    }

    function selTag() {
      for (
        var _len3 = arguments.length, tags = new Array(_len3), _key3 = 0;
        _key3 < _len3;
        _key3++
      ) {
        tags[_key3] = arguments[_key3];
      }
      if (!(tags.length > 0)) {
        formatDevErrorMessage("sel.tag() requires at least one tag name");
      }
      var upper = new Set();
      for (var t of tags) {
        upper.add(t.toUpperCase());
      }

      return buildSelector(upper, []);
    }

    function selText() {
      return TEXT_SELECTOR;
    }

    var selBase = {
      any: selAny,

      comment: selComment,

      tag: selTag,

      text: selText,
    };

    function isElementOfTag(node, tag) {
      return (
        require("Lexical").isHTMLElement(node) &&
        node.nodeName === tag.toUpperCase()
      );
    }

    var IDENT_CHAR = /[A-Za-z0-9_-]/;
    var _Cursor = (function () {
      function Cursor(source, pos) {
        this.source = source;
        this.pos = pos;
      }
      var _proto = Cursor.prototype;
      _proto.peek = function peek(offset) {
        if (offset === void 0) {
          offset = 0;
        }
        return this.source[this.pos + offset] || "";
      };
      _proto.consume = function consume() {
        return this.source[this.pos++] || "";
      };
      _proto.eof = function eof() {
        return this.pos >= this.source.length;
      };
      _proto.skipWhitespace = function skipWhitespace() {
        while (!this.eof() && /\s/.test(this.peek())) {
          this.pos++;
        }
      };
      _proto.readIdent = function readIdent() {
        var start = this.pos;
        while (!this.eof() && IDENT_CHAR.test(this.peek())) {
          this.pos++;
        }
        return this.source.slice(start, this.pos);
      };
      _proto.readQuoted = function readQuoted() {
        var quote = this.consume();
        this.assert(quote === '"' || quote === "'", "expected quote");
        var start = this.pos;
        while (!this.eof() && this.peek() !== quote) {
          if (this.peek() === "\\") {
            this.pos += 2;
          } else {
            this.pos++;
          }
        }
        this.assert(!this.eof(), "unterminated string");
        var value = this.source.slice(start, this.pos);
        this.pos++;
        return value.replace(/\\(.)/g, "$1");
      };
      _proto.assert = function assert(cond, msg) {
        if (!cond) {
          formatDevErrorMessage(
            "invalid CSS selector at col " +
              String(this.pos + 1) +
              ": " +
              msg +
              " in " +
              this.source,
          );
        }
      };
      return Cursor;
    })();

    function parseSimpleSelector(c) {
      var tags = new Set();
      var predicates = [];
      var classes = [];
      var isUniversal = false;
      c.skipWhitespace();

      if (c.peek() === "*") {
        c.consume();
        isUniversal = true;
      } else if (IDENT_CHAR.test(c.peek())) {
        var tag = c.readIdent();
        if (tag) {
          tags.add(tag.toUpperCase());
        }
      }

      while (!c.eof()) {
        var ch = c.peek();
        if (ch === ".") {
          c.consume();
          var cls = c.readIdent();
          c.assert(cls !== "", 'expected class name after "."');
          classes.push(cls);
        } else if (ch === "#") {
          c.consume();
          var id = c.readIdent();
          c.assert(id !== "", 'expected id after "#"');
          predicates.push(buildAttrPredicate("id", id));
        } else if (ch === "[") {
          c.consume();
          c.skipWhitespace();
          var name = c.readIdent();
          c.assert(name !== "", 'expected attribute name after "["');
          c.skipWhitespace();
          var value = true;
          if (c.peek() === "=") {
            c.consume();
            c.skipWhitespace();
            var next = c.peek();
            if (next === '"' || next === "'") {
              value = c.readQuoted();
            } else {
              value = c.readIdent();
              c.assert(value !== "", "expected attribute value");
            }
            c.skipWhitespace();
          }
          c.assert(c.peek() === "]", 'expected "]"');
          c.consume();
          predicates.push(buildAttrPredicate(name, value));
        } else {
          break;
        }
      }
      if (classes.length > 0) {
        predicates.push(buildClassAllPredicate(classes));
      }

      c.assert(
        isUniversal || tags.size > 0 || predicates.length > 0,
        "expected a selector",
      );
      return {
        predicates: predicates,
        tags: tags,
      };
    }

    function parseSelector(source) {
      var c = new _Cursor(source, 0);
      var groups = [];
      while (true) {
        groups.push(parseSimpleSelector(c));
        c.skipWhitespace();
        if (c.eof()) {
          break;
        }
        c.assert(
          c.peek() === ",",
          'expected "," (selector lists are the only supported combinator)',
        );
        c.consume();
        c.skipWhitespace();
      }
      if (groups.length === 1) {
        return buildSelector(groups[0].tags, groups[0].predicates);
      }

      var tags = new Set();
      if (
        groups.every(function (g) {
          return g.tags.size > 0;
        })
      ) {
        for (var g of groups) {
          for (var t of g.tags) {
            tags.add(t);
          }
        }
      }
      var orPredicate = function orPredicate(node, captures) {
        for (var _g of groups) {
          var upper = node.nodeName;
          if (_g.tags.size > 0 && !_g.tags.has(upper)) {
            continue;
          }
          var ok = true;
          for (var p of _g.predicates) {
            if (!p(node, captures)) {
              ok = false;
              break;
            }
          }
          if (ok) {
            return true;
          }
        }
        return false;
      };
      return buildSelector(tags, [orPredicate]);
    }

    function createImportState(name, getDefaultValue, isEqual) {
      return createContextState(
        DOMImportContextSymbol,
        name,
        getDefaultValue,
        isEqual,
      );
    }

    var ImportSource = createImportState("importSource", function () {
      return "unknown";
    });

    var ImportSourceDataTransfer = createImportState(
      "importSourceDataTransfer",
      function () {
        return null;
      },
    );

    var ImportTextFormat = createImportState("textFormat", function () {
      return 0;
    });

    var ImportTextStyle = createImportState("textStyle", function () {
      return {};
    });

    function defaultPreservesWhitespace(node) {
      if (!require("Lexical").isHTMLElement(node)) {
        return false;
      }
      if (node.nodeName === "PRE") {
        return true;
      }
      var ws = node.style.whiteSpace;
      return typeof ws === "string" && ws.startsWith("pre");
    }

    function defaultIsInline(node) {
      if (require("Lexical").isDOMTextNode(node)) {
        return true;
      }
      if (!require("Lexical").isHTMLElement(node)) {
        return false;
      }
      var display = node.style.display;
      if (display) {
        return display.startsWith("inline");
      }
      if (require("Lexical").isBlockDomNode(node)) {
        return false;
      }
      return require("Lexical").isInlineDomNode(node);
    }

    var ImportWhitespaceConfig = createImportState(
      "whitespaceConfig",
      function () {
        return {
          isInline: defaultIsInline,
          preservesWhitespace: defaultPreservesWhitespace,
        };
      },
    );

    var ImportOverlays = createImportState("importOverlays", function () {
      return [];
    });
    var _ImportSessionImpl = (function () {
      function ImportSessionImpl(record) {
        this.record = record;
      }
      var _proto2 = ImportSessionImpl.prototype;
      _proto2.get = function get(cfg) {
        return getContextValue(this.record, cfg);
      };
      _proto2.set = function set(cfg, value) {
        this.record[cfg.key] = value;
      };
      _proto2.update = function update(cfg, updater) {
        this.record[cfg.key] = updater(getContextValue(this.record, cfg));
      };
      _proto2.has = function has(cfg) {
        return Object.prototype.hasOwnProperty.call(this.record, cfg.key);
      };
      return ImportSessionImpl;
    })();

    function getDefaultImportContext(editor) {
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          DOMImportExtensionName,
        );
      return dep ? dep.output.defaults : undefined;
    }
    function getImportContext(editor) {
      return (
        getContextRecord(DOMImportContextSymbol, editor) ||
        getDefaultImportContext(editor)
      );
    }

    function $getImportContextValue(cfg, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      return getContextValue(getImportContext(editor), cfg);
    }

    var $withImportContext = $withContext(
      DOMImportContextSymbol,
      getDefaultImportContext,
    );

    function $isBlockLevel(node) {
      return (
        require("Lexical").$isBlockElementNode(node) ||
        (require("Lexical").$isDecoratorNode(node) && !node.isInline())
      );
    }

    function $distributeInlineWrapper(children, $makeWrapper) {
      var out = [];
      var inlineRun = [];
      var flushInline = function flushInline() {
        if (inlineRun.length === 0) {
          return;
        }
        out.push($makeWrapper().splice(0, 0, inlineRun));
        inlineRun = [];
      };
      for (var child of children) {
        if ($isBlockLevel(child)) {
          flushInline();

          if (require("Lexical").$isElementNode(child)) {
            var wrapped = $distributeInlineWrapper(
              child.getChildren(),
              $makeWrapper,
            );
            child.splice(0, child.getChildrenSize(), wrapped);
          }
          out.push(child);
        } else {
          inlineRun.push(child);
        }
      }
      flushInline();
      return out;
    }

    function $applySchema(schema, children, parent, domParent) {
      var out = [];
      var run = null;
      var flushRun = function flushRun() {
        if (run === null) {
          return;
        }
        var rejected = run;
        run = null;
        if (schema.$packageRun) {
          var packaged = schema.$packageRun(rejected, parent, domParent);
          if (packaged.length > 0) {
            for (var n of packaged) {
              out.push(n);
            }
            return;
          }
        }

        if (schema.onReject === "hoist") {
          for (var _n of rejected) {
            out.push(_n);
          }
        }
      };
      for (var child of children) {
        if (schema.$accepts(child, parent)) {
          flushRun();
          out.push(child);
        } else {
          if (run === null) {
            run = [];
          }
          run.push(child);
        }
      }
      flushRun();
      return schema.$finalize ? schema.$finalize(out, parent) : out;
    }

    function $propagateTextAlignToBlockChildren(children, domParent) {
      if (!require("Lexical").isHTMLElement(domParent)) {
        return children;
      }
      var textAlign = domParent.style.textAlign;
      if (!isAlignmentValue(textAlign)) {
        return children;
      }
      for (var child of children) {
        if (
          require("Lexical").$isBlockElementNode(child) &&
          child.getFormatType() === ""
        ) {
          child.setFormat(textAlign);
        }
      }
      return children;
    }

    function $paragraphPackageRun(run, _parent, domParent) {
      if (run.length === 1 && require("Lexical").$isLineBreakNode(run[0])) {
        run = [];
      }
      var paragraph = require("Lexical").$createParagraphNode();
      if (require("Lexical").isHTMLElement(domParent)) {
        var textAlign = domParent.style.textAlign;
        if (isAlignmentValue(textAlign)) {
          paragraph.setFormat(textAlign);
        }
      }
      return [paragraph.splice(0, 0, run)];
    }

    var BlockSchema = {
      $accepts: $isBlockLevel,
      $packageRun: $paragraphPackageRun,
      name: "BlockSchema",
    };

    var InlineSchema = {
      $accepts: function $accepts(child) {
        return !$isBlockLevel(child);
      },
      name: "InlineSchema",
    };

    var NestedBlockSchema = {
      $accepts: $isBlockLevel,

      $packageRun: function $packageRun(run) {
        return run;
      },
      name: "NestedBlockSchema",
    };

    var RootSchema = {
      $accepts: $isBlockLevel,
      $packageRun: $paragraphPackageRun,
      name: "RootSchema",
    };

    var sel$1 = selBase;
    var ALIGNMENT_VALUES = new Set([
      "center",
      "end",
      "justify",
      "left",
      "right",
      "start",
    ]);

    function isAlignmentValue(value) {
      return ALIGNMENT_VALUES.has(value);
    }

    var TAG_DEFAULT_STYLE = {
      B: {
        fontWeight: "bold",
      },
      EM: {
        fontStyle: "italic",
      },
      I: {
        fontStyle: "italic",
      },
      S: {
        textDecoration: "line-through",
      },
      STRONG: {
        fontWeight: "bold",
      },
      SUB: {
        verticalAlign: "sub",
      },
      SUP: {
        verticalAlign: "super",
      },
      U: {
        textDecoration: "underline",
      },
    };

    var TAG_ONLY_SET = {
      CODE: _require_Lexical.IS_CODE,
      MARK: _require_Lexical.IS_HIGHLIGHT,
    };
    function readElementFormatStyle(el) {
      return {
        fontStyle: el.style.fontStyle,
        fontWeight: el.style.fontWeight,
        textDecoration: el.style.textDecoration,
        textTransform: el.style.textTransform,
        verticalAlign: el.style.verticalAlign,
      };
    }
    function mergeStyles(defaults, override) {
      return {
        fontStyle: override.fontStyle || defaults.fontStyle,
        fontWeight: override.fontWeight || defaults.fontWeight,
        textDecoration: override.textDecoration || defaults.textDecoration,
        textTransform: override.textTransform || defaults.textTransform,
        verticalAlign: override.verticalAlign || defaults.verticalAlign,
      };
    }

    var FORMAT_BIT_STYLE_PROPS = new Set([
      "font-weight",
      "font-style",
      "text-decoration",
      "text-transform",
      "vertical-align",
    ]);

    function styleFormatOverride(style) {
      var set = 0;
      var clear = 0;
      var fontWeight = style.fontWeight,
        fontStyle = style.fontStyle,
        textDecoration = style.textDecoration,
        textTransform = style.textTransform,
        verticalAlign = style.verticalAlign;
      if (fontWeight === "700" || fontWeight === "bold") {
        set |= require("Lexical").IS_BOLD;
      } else if (fontWeight === "normal" || fontWeight === "400") {
        clear |= require("Lexical").IS_BOLD;
      }
      if (fontStyle === "italic") {
        set |= require("Lexical").IS_ITALIC;
      } else if (fontStyle === "normal") {
        clear |= require("Lexical").IS_ITALIC;
      }
      if (textDecoration) {
        var parts = textDecoration.split(" ");
        if (parts.includes("underline")) {
          set |= require("Lexical").IS_UNDERLINE;
        }
        if (parts.includes("line-through")) {
          set |= require("Lexical").IS_STRIKETHROUGH;
        }
        if (parts.includes("none")) {
          clear |=
            require("Lexical").IS_UNDERLINE |
            require("Lexical").IS_STRIKETHROUGH;
        }
      }

      if (textTransform === "lowercase") {
        set |= require("Lexical").TEXT_TYPE_TO_FORMAT.lowercase;
        clear |=
          require("Lexical").TEXT_TYPE_TO_FORMAT.uppercase |
          require("Lexical").TEXT_TYPE_TO_FORMAT.capitalize;
      } else if (textTransform === "uppercase") {
        set |= require("Lexical").TEXT_TYPE_TO_FORMAT.uppercase;
        clear |=
          require("Lexical").TEXT_TYPE_TO_FORMAT.lowercase |
          require("Lexical").TEXT_TYPE_TO_FORMAT.capitalize;
      } else if (textTransform === "capitalize") {
        set |= require("Lexical").TEXT_TYPE_TO_FORMAT.capitalize;
        clear |=
          require("Lexical").TEXT_TYPE_TO_FORMAT.lowercase |
          require("Lexical").TEXT_TYPE_TO_FORMAT.uppercase;
      } else if (textTransform === "none") {
        clear |=
          require("Lexical").TEXT_TYPE_TO_FORMAT.lowercase |
          require("Lexical").TEXT_TYPE_TO_FORMAT.uppercase |
          require("Lexical").TEXT_TYPE_TO_FORMAT.capitalize;
      }
      if (verticalAlign === "sub") {
        set |= require("Lexical").IS_SUBSCRIPT;
        clear |= require("Lexical").IS_SUPERSCRIPT;
      } else if (verticalAlign === "super") {
        set |= require("Lexical").IS_SUPERSCRIPT;
        clear |= require("Lexical").IS_SUBSCRIPT;
      } else if (verticalAlign === "baseline") {
        clear |=
          require("Lexical").IS_SUBSCRIPT | require("Lexical").IS_SUPERSCRIPT;
      }
      return {
        clear: clear,
        set: set,
      };
    }
    function applyFormatOverride(format, ov) {
      return (format & ~ov.clear) | ov.set;
    }

    var InlineFormatRule = {
      $import: function $import(ctx, el) {
        var inherited = ctx.get(ImportTextFormat);
        var tagDefault = TAG_DEFAULT_STYLE[el.nodeName];
        var elStyle = readElementFormatStyle(el);
        var effective = tagDefault ? mergeStyles(tagDefault, elStyle) : elStyle;
        var merged = applyFormatOverride(
          inherited,
          styleFormatOverride(effective),
        );
        var tagOnly = TAG_ONLY_SET[el.nodeName];
        if (tagOnly) {
          merged |= tagOnly;
        }
        if (merged === inherited) {
          return ctx.$importChildren(el);
        }
        return ctx.$importChildren(el, {
          context: [contextValue(ImportTextFormat, merged)],
        });
      },
      match: sel$1.tag(
        "b",
        "strong",
        "em",
        "i",
        "code",
        "mark",
        "s",
        "sub",
        "sup",
        "u",
        "span",
      ),
      name: "@lexical/html/inline-format",
    };

    function isInsidePreserveWhitespace(node, wsConfig) {
      var current = node.parentNode;
      while (current !== null) {
        if (wsConfig.preservesWhitespace(current)) {
          return true;
        }
        current = current.parentNode;
      }
      return false;
    }
    function findAdjacentTextOnLine(text, forward, wsConfig) {
      var node = text;
      while (true) {
        var sibling = null;
        while (
          (sibling = forward ? node.nextSibling : node.previousSibling) === null
        ) {
          var parent = node.parentNode;
          if (parent === null) {
            return null;
          }
          node = parent;
        }
        node = sibling;
        if (!wsConfig.isInline(node)) {
          return null;
        }
        var descendant = node;
        while (
          (descendant = forward ? node.firstChild : node.lastChild) !== null
        ) {
          node = descendant;
        }
        if (require("Lexical").isDOMTextNode(node)) {
          return node;
        }
        if (node.nodeName === "BR") {
          return null;
        }
      }
    }
    function collapseWhitespace(textNode, wsConfig) {
      var textContent = (textNode.textContent || "")
        .replace(/\r/g, "")
        .replace(/[ \t\n]+/g, " ");
      if (textContent.length === 0) {
        return "";
      }
      if (textContent[0] === " ") {
        var neighbor = textNode;
        var isStartOfLine = true;
        while (
          neighbor !== null &&
          (neighbor = findAdjacentTextOnLine(neighbor, false, wsConfig)) !==
            null
        ) {
          var neighborContent = neighbor.textContent || "";
          if (neighborContent.length > 0) {
            if (/[ \t\n]$/.test(neighborContent)) {
              textContent = textContent.slice(1);
            }
            isStartOfLine = false;
            break;
          }
        }
        if (isStartOfLine) {
          textContent = textContent.slice(1);
        }
      }
      if (
        textContent.length > 0 &&
        textContent[textContent.length - 1] === " "
      ) {
        var _neighbor = textNode;
        var isEndOfLine = true;
        while (
          _neighbor !== null &&
          (_neighbor = findAdjacentTextOnLine(_neighbor, true, wsConfig)) !==
            null
        ) {
          var _neighborContent = (_neighbor.textContent || "").replace(
            /^( |\t|\r?\n)+/,
            "",
          );
          if (_neighborContent.length > 0) {
            isEndOfLine = false;
            break;
          }
        }
        if (isEndOfLine) {
          textContent = textContent.slice(0, -1);
        }
      }
      return textContent;
    }
    function $applyFormat(node, format) {
      return format !== 0 && require("Lexical").$isTextNode(node)
        ? node.setFormat(format)
        : node;
    }

    function styleObjectToCSS(style) {
      var css = "";
      for (var prop in style) {
        if (FORMAT_BIT_STYLE_PROPS.has(prop)) {
          continue;
        }
        css += prop + ": " + style[prop] + "; ";
      }
      return css.trimEnd();
    }
    function $applyTextStyle(node, style) {
      if (require("Lexical").$isTextNode(node)) {
        var css = styleObjectToCSS(style);
        if (css !== "") {
          node.setStyle(css);
        }
      }
      return node;
    }

    var TextRule = {
      $import: function $import(ctx, el) {
        var format = ctx.get(ImportTextFormat);
        var style = ctx.get(ImportTextStyle);
        var wsConfig = ctx.get(ImportWhitespaceConfig);
        if (isInsidePreserveWhitespace(el, wsConfig)) {
          var out = require("Lexical").$generateNodesFromRawText(
            el.textContent || "",
          );
          for (var node of out) {
            $applyFormat(node, format);
            $applyTextStyle(node, style);
          }
          return out;
        }
        var collapsed = collapseWhitespace(el, wsConfig);
        if (collapsed === "") {
          return [];
        }
        var text = require("Lexical").$createTextNode(collapsed);
        $applyFormat(text, format);
        $applyTextStyle(text, style);
        return [text];
      },
      match: sel$1.text(),
      name: "@lexical/html/#text",
    };

    var IgnoreScriptStyleRule = {
      $import: function $import() {
        return [];
      },
      match: sel$1.tag("script", "style"),
      name: "@lexical/html/script-style-ignore",
    };
    var LineBreakRule = {
      $import: function $import(_ctx, el) {
        return require("Lexical").isOnlyChildInBlockNode(el) ||
          require("Lexical").isLastChildInBlockNode(el)
          ? []
          : [require("Lexical").$createLineBreakNode()];
      },
      match: sel$1.tag("br"),
      name: "@lexical/html/br",
    };

    var ParagraphRule = {
      $import: function $import(ctx, el) {
        var p = require("Lexical").$createParagraphNode();
        require("Lexical").$setFormatFromDOM(p, el);
        require("Lexical").setNodeIndentFromDOM(el, p);
        if (p.getFormatType() === "") {
          var align = el.getAttribute("align");
          if (align && isAlignmentValue(align)) {
            p.setFormat(align);
          }
        }
        require("Lexical").$setDirectionFromDOM(p, el);

        return [p.splice(0, 0, ctx.$importChildren(el))];
      },
      match: sel$1.tag("p"),
      name: "@lexical/html/p",
    };

    var HorizontalRuleRule = {
      $import: function $import(_ctx, _el, $next) {
        return require("Lexical")
          .$getEditor()
          .hasNode(
            require("LexicalExtensionHorizontalRuleExtension")
              .HorizontalRuleNode,
          )
          ? [
              require("LexicalExtensionHorizontalRuleExtension").$createHorizontalRuleNode(),
            ]
          : $next();
      },
      match: sel$1.tag("hr"),
      name: "@lexical/html/hr",
    };

    var TransparentBlockRule = {
      $import: function $import(ctx, el, $next) {
        if (!require("Lexical").isBlockDomNode(el)) {
          return $next();
        }
        return $propagateTextAlignToBlockChildren(
          ctx.$importChildren(el, {
            schema: BlockSchema,
          }),
          el,
        );
      },
      match: sel$1.any(),
      name: "@lexical/html/transparent-block",
    };

    var CoreImportRules = [
      IgnoreScriptStyleRule,
      ParagraphRule,
      HorizontalRuleRule,
      TransparentBlockRule,
      TextRule,
      LineBreakRule,
      InlineFormatRule,
    ];

    function mergeSortedAsc(a, b) {
      var out = [];
      var i = 0;
      var j = 0;
      while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
          out.push(a[i++]);
        } else {
          out.push(b[j++]);
        }
      }
      while (i < a.length) {
        out.push(a[i++]);
      }
      while (j < b.length) {
        out.push(b[j++]);
      }
      return out;
    }

    function compileImportRules(rules) {
      var compiled = [];
      var byTag = new Map();
      var wildcardIndices = [];
      var textIndices = [];
      var commentIndices = [];
      var seenNames = new Set();
      rules.forEach(function (rule, i) {
        var sel = getSelectorImpl(rule.match);
        var name = rule.name || defaultRuleName(sel, i);
        if (typeof rule.name === "string" && seenNames.has(rule.name)) {
          console.warn(
            '[lexical] duplicate DOMImportRule name "' +
              rule.name +
              '" \u2014 keep names unique to aid debugging.',
          );
        }
        if (rule.name) {
          seenNames.add(rule.name);
        }
        compiled.push({
          $import: rule.$import,
          name: name,
          predicate: sel.predicate,
        });
        if (sel.kind === "text") {
          textIndices.push(i);
        } else if (sel.kind === "comment") {
          commentIndices.push(i);
        } else if (sel.tags.size === 0) {
          wildcardIndices.push(i);
        } else {
          for (var tag of sel.tags) {
            var list = byTag.get(tag);
            if (!list) {
              list = [];
              byTag.set(tag, list);
            }
            list.push(i);
          }
        }
      });

      var finalByTag = new Map();
      if (wildcardIndices.length === 0) {
        for (var _ref3 of byTag) {
          var tag = _ref3[0];
          var list = _ref3[1];
          finalByTag.set(tag, list);
        }
      } else {
        for (var _ref5 of byTag) {
          var _tag = _ref5[0];
          var _list = _ref5[1];
          finalByTag.set(_tag, mergeSortedAsc(_list, wildcardIndices));
        }
      }
      return {
        byTag: finalByTag,
        commentIndices: commentIndices,
        rules: compiled,
        textIndices: textIndices,
        wildcardIndices: wildcardIndices,
      };
    }
    function defaultRuleName(sel, index) {
      if (sel.kind === "text") {
        return "#text@" + index;
      }
      if (sel.kind === "comment") {
        return "#comment@" + index;
      }
      if (sel.tags.size === 0) {
        return "*@" + index;
      }
      var tagList = Array.from(sel.tags).join(",").toLowerCase();
      return tagList + "@" + index;
    }

    function getDispatchIndices(dispatch, node) {
      if (require("Lexical").isDOMTextNode(node)) {
        return dispatch.textIndices;
      }
      if (node.nodeType === 8) {
        return dispatch.commentIndices;
      }
      if (require("Lexical").isHTMLElement(node)) {
        return dispatch.byTag.get(node.nodeName) || dispatch.wildcardIndices;
      }
      return EMPTY_INDICES;
    }

    var EMPTY_INDICES = Object.freeze([]);

    function flattenRuleEntries(entries) {
      var out = [];
      for (var entry of entries) {
        if (isCompiledOverlayRules(entry)) {
          for (var r of entry.rules) {
            out.push(r);
          }
        } else {
          out.push(entry);
        }
      }
      return out;
    }
    function isCompiledOverlayRules(entry) {
      return (
        typeof entry === "object" &&
        entry !== null &&
        "__type" in entry &&
        entry.__type === "CompiledOverlayRules"
      );
    }

    function defineOverlayRules(entries) {
      var rules = flattenRuleEntries(entries);
      return {
        __type: "CompiledOverlayRules",
        dispatch: compileImportRules(rules),
        rules: rules,
      };
    }

    var NO_CAPTURES = Object.freeze({});
    function makeContext(runtime, captures) {
      var ctx = {
        $importChildren: function $importChildren(parent, opts) {
          return $importChildrenInternal(runtime, parent, opts);
        },
        $importOne: function $importOne(node, opts) {
          return $importOneInternal(runtime, node, opts);
        },
        captures: captures,
        get: function get(cfg) {
          return $getImportContextValue(cfg, runtime.editor);
        },
        session: runtime.session,
      };
      return ctx;
    }
    function $importChildrenInternal(runtime, parent, opts) {
      var overlay = opts && opts.rules ? opts.rules.dispatch : undefined;
      if (overlay) {
        runtime.overlays.push(overlay);
      }
      try {
        var run = function run() {
          return $importChildrenRun(runtime, parent, opts);
        };
        return opts && opts.context
          ? $withImportContext(opts.context, runtime.editor)(run)
          : run();
      } finally {
        if (overlay) {
          runtime.overlays.pop();
        }
      }
    }
    function $importChildrenRun(runtime, parent, opts) {
      var onChild = opts && opts.$onChild;
      var collected = [];
      for (var child of Array.from(parent.childNodes)) {
        var produced = $importOneInternal(runtime, child, undefined);
        for (var lex of produced) {
          var result = onChild ? onChild(lex) : lex;
          if (result != null) {
            collected.push(result);
          }
        }
      }
      var afterApplied =
        opts && opts.$after ? opts.$after(collected) : collected;
      var schema = opts && opts.schema;
      if (!schema) {
        return afterApplied;
      }
      return $applySchema(schema, afterApplied, null, parent);
    }
    function $importOneInternal(runtime, node, opts) {
      var run = function run() {
        return $dispatch(runtime, node);
      };
      var out =
        opts && opts.context
          ? $withImportContext(opts.context, runtime.editor)(run)
          : run();

      return out;
    }

    function getCandidates(runtime, node) {
      var candidates = [];
      for (var i = runtime.overlays.length - 1; i >= 0; i--) {
        var d = runtime.overlays[i];
        var idx = getDispatchIndices(d, node);
        if (idx.length > 0) {
          candidates.push({
            dispatch: d,
            indices: idx,
          });
        }
      }
      var mainIdx = getDispatchIndices(runtime.dispatch, node);
      if (mainIdx.length > 0) {
        candidates.push({
          dispatch: runtime.dispatch,
          indices: mainIdx,
        });
      }
      return candidates;
    }
    function $dispatch(runtime, node) {
      var candidates = getCandidates(runtime, node);
      if (candidates.length === 0) {
        return $hoistChildrenOf(runtime, node);
      }
      var groupCursor = 0;
      var ruleCursor = 0;
      var _$next2 = function $next() {
        while (groupCursor < candidates.length) {
          var _candidates$groupCurs = candidates[groupCursor],
            dispatch = _candidates$groupCurs.dispatch,
            indices = _candidates$groupCurs.indices;
          while (ruleCursor < indices.length) {
            var idx = indices[ruleCursor++];
            var rule = dispatch.rules[idx];
            var captures = {};
            if (rule.predicate(node, captures)) {
              var ctx = makeContext(
                runtime,
                Object.keys(captures).length === 0 ? NO_CAPTURES : captures,
              );
              try {
                return rule.$import(ctx, node, _$next2);
              } catch (e) {
                {
                  console.error(
                    '[lexical] DOM import rule "' +
                      rule.name +
                      '" threw on node',
                    node,
                    e,
                  );
                }
                throw e;
              }
            }
          }
          groupCursor++;
          ruleCursor = 0;
        }
        return $hoistChildrenOf(runtime, node);
      };
      return _$next2();
    }

    function $hoistChildrenOf(runtime, node) {
      if (node.childNodes.length === 0) {
        return [];
      }
      var collected = [];
      for (var child of Array.from(node.childNodes)) {
        var produced = $importOneInternal(runtime, child, undefined);
        for (var lex of produced) {
          collected.push(lex);
        }
      }
      return collected;
    }

    function $runImport(dispatch, editor, dom, session) {
      var installed = session.get(ImportOverlays);
      var runtime = {
        dispatch: dispatch,
        editor: editor,
        overlays: installed.map(function (o) {
          return o.dispatch;
        }),
        session: session,
      };
      var rootParent = require("Lexical").isDOMDocumentNode(dom)
        ? dom.body
        : dom;
      return $importChildrenRun(runtime, rootParent, {
        schema: RootSchema,
      });
    }

    function $runPreprocessStack(stack, dom, ctx) {
      var i = stack.length - 1;
      var _$next3 = function $next() {
        while (i >= 0) {
          var cur = stack[i--];
          cur(dom, ctx, _$next3);
          return;
        }
      };
      _$next3();
    }

    var DefaultHoistRule = {
      $import: function $import(ctx, el) {
        return ctx.$importChildren(el);
      },
      match: selBase.any(),
      name: "@lexical/html/default-hoist",
    };

    var DOMImportExtension = {
      build: function build(editor, config) {
        var dispatch = compileImportRules(flattenRuleEntries(config.rules));
        var defaults = contextFromPairs(config.contextDefaults, undefined);
        var configPreprocess = config.preprocess;
        return {
          $generateNodesFromDOM: function $generateNodesFromDOM(dom, options) {
            var parentRecord =
              getContextRecord(DOMImportContextSymbol, editor) || defaults;
            var fromOpts =
              options && options.context
                ? contextFromPairs(options.context, parentRecord)
                : parentRecord;
            var sessionRecord =
              fromOpts !== undefined && fromOpts !== parentRecord
                ? fromOpts
                : Object.create(parentRecord || null);
            var session = new _ImportSessionImpl(sessionRecord);
            var preprocessCtx = {
              session: session,
            };

            var stack =
              options && options.preprocess
                ? [].concat(
                    Array.from(configPreprocess),
                    Array.from(options.preprocess),
                  )
                : configPreprocess;
            $runPreprocessStack(stack, dom, preprocessCtx);
            return $withFullContext(
              DOMImportContextSymbol,
              sessionRecord,
              function () {
                return $runImport(dispatch, editor, dom, session);
              },
              editor,
            );
          },
          defaults: defaults,
        };
      },
      config: {
        contextDefaults: [],
        preprocess: [$inlineStylesFromStyleSheets],
        rules: [DefaultHoistRule],
      },

      mergeConfig: function mergeConfig(config, partial) {
        return require("Lexical").shallowMergeConfig(
          config,
          babelHelpers["extends"](
            {},
            partial,
            partial.contextDefaults && {
              contextDefaults: [].concat(
                Array.from(config.contextDefaults),
                Array.from(partial.contextDefaults),
              ),
            },
            partial.preprocess && {
              preprocess: [].concat(
                Array.from(config.preprocess),
                Array.from(partial.preprocess),
              ),
            },
            partial.rules && {
              rules: [].concat(
                Array.from(partial.rules),
                Array.from(config.rules),
              ),
            },
          ),
        );
      },
      name: DOMImportExtensionName,
    };

    function $generateNodesFromDOMViaExtension(dom, options) {
      return require("LexicalExtensionGetExtensionDependency")
        .$getExtensionOutput(DOMImportExtension)
        .$generateNodesFromDOM(dom, options);
    }

    var CoreImportExtension = {
      dependencies: [
        [
          DOMImportExtension,
          {
            rules: CoreImportRules,
          },
        ],
      ],
      name: "@lexical/html/CoreImport",
    };

    function defineImportRule(rule) {
      return rule;
    }

    var HorizontalRuleImportRules = [HorizontalRuleRule];

    var sel = {
      any: selAny,

      comment: selComment,

      css: parseSelector,

      tag: selTag,

      text: selText,
    };

    function domOverride(nodes, config, options) {
      return babelHelpers["extends"]({}, config, options, {
        nodes: nodes,
      });
    }

    function buildNodePredicate(klass) {
      return function (node) {
        return node instanceof klass;
      };
    }
    function getPredicate(subtypeMap, _ref6) {
      var nodes = _ref6.nodes;
      if (nodes === "*") {
        return ALWAYS_TRUE;
      }
      var types = {};
      var predicates = [];
      for (var klassOrPredicate of nodes) {
        if ("getType" in klassOrPredicate) {
          var type = klassOrPredicate.getType();
          if (types) {
            var subtypes = subtypeMap.get(type);
            if (!(subtypes !== undefined)) {
              formatDevErrorMessage(
                "Node class " +
                  klassOrPredicate.name +
                  " with type " +
                  type +
                  " not registered in editor",
              );
            }
            for (var subtype of subtypes) {
              types[subtype] = true;
            }
          }
          predicates.push(buildNodePredicate(klassOrPredicate));
        } else {
          types = undefined;
          predicates.push(klassOrPredicate);
        }
      }
      if (types) {
        return types;
      } else if (predicates.length === 1) {
        return predicates[0];
      }
      return function (node) {
        for (var predicate of predicates) {
          if (predicate(node)) {
            return true;
          }
        }
        return false;
      };
    }
    function makePrerender() {
      return {
        $createDOM: [],
        $decorateDOM: [],
        $exportDOM: [],
        $extractWithChild: [],
        $getDOMSlot: [],
        $getSlotTargetElement: [],
        $shouldExclude: [],
        $shouldInclude: [],
        $updateDOM: [],
      };
    }

    function ignoreNext2(acc) {
      return function (node, _$next, editor) {
        return acc(node, editor);
      };
    }
    function ignoreNext3(acc) {
      return function (node, a, _$next, editor) {
        return acc(node, a, editor);
      };
    }
    function ignoreNext4(acc) {
      return function (node, a, b, _$next, editor) {
        return acc(node, a, b, editor);
      };
    }
    function ignoreNext5(acc) {
      return function (node, a, b, c, _$next, editor) {
        return acc(node, a, b, c, editor);
      };
    }
    function merge2($acc, $getOverride) {
      return function (node, editor) {
        var $next = function $next() {
          return $acc(node, editor);
        };
        var $override = $getOverride(node);
        return $override ? $override(node, $next, editor) : $next();
      };
    }
    function merge3(acc, $getOverride) {
      return function (node, a, editor) {
        var $next = function $next() {
          return acc(node, a, editor);
        };
        var $override = $getOverride(node);
        return $override ? $override(node, a, $next, editor) : $next();
      };
    }
    var merge3GetDOMSlot = merge3;
    var ignoreNext3GetDOMSlot = ignoreNext3;
    function merge4($acc, $getOverride) {
      return function (node, a, b, editor) {
        var $next = function $next() {
          return $acc(node, a, b, editor);
        };
        var $override = $getOverride(node);
        return $override ? $override(node, a, b, $next, editor) : $next();
      };
    }
    function merge5(acc, $getOverride) {
      return function (node, a, b, c, editor) {
        var $next = function $next() {
          return acc(node, a, b, c, editor);
        };
        var $override = $getOverride(node);
        return $override ? $override(node, a, b, c, $next, editor) : $next();
      };
    }
    function sequence4($acc, $getOverride) {
      return function (node, a, b, editor) {
        $acc(node, a, b, editor);
        var $override = $getOverride(node);
        if ($override) {
          $override(node, a, b, editor);
        }
      };
    }
    function compilePrerenderKey(
      prerender,
      k,
      defaults,
      mergeFunction,
      ignoreNextFunction,
    ) {
      var acc = defaults[k];
      var _loop = function _loop() {
        if (typeof pair[0] === "function") {
          var $predicate = pair[0],
            $override = pair[1];
          acc = mergeFunction(acc, function (node) {
            return ($predicate(node) && $override) || undefined;
          });
        } else {
          var typeOverrides = pair[1];
          var compiled = {};
          for (var type in typeOverrides) {
            var arr = typeOverrides[type];
            if (arr) {
              compiled[type] = arr.reduce(function ($acc, $override) {
                return mergeFunction($acc, function () {
                  return $override;
                });
              }, acc);
            }
          }
          acc = mergeFunction(acc, function (node) {
            var f = compiled[node.getType()];
            return f && ignoreNextFunction(f);
          });
        }
      };
      for (var pair of prerender[k]) {
        _loop();
      }
      defaults[k] = acc;
    }
    function addOverride(prerender, k, predicateOrTypes, override) {
      if (!override) {
        return;
      }
      var arr = prerender[k];
      if (typeof predicateOrTypes === "function") {
        arr.push([predicateOrTypes, override]);
      } else {
        var last = arr[arr.length - 1];
        var types;
        if (last && last[0] === "types") {
          types = last[1];
        } else {
          types = {};
          arr.push(["types", types]);
        }
        for (var type in predicateOrTypes) {
          var typeArr = types[type] || [];
          types[type] = typeArr;
          typeArr.push(override);
        }
      }
    }
    function isWildcard(override) {
      return override.nodes === "*";
    }
    function sortedOverrides(overrides) {
      var byWildcard = [];
      var byPredicate = [];
      var byNode = [];
      for (var override of overrides) {
        if (isWildcard(override)) {
          byWildcard.push(override);
        } else if (Array.isArray(override.nodes)) {
          for (var klassOrPredicate of override.nodes) {
            if (require("Lexical").$isLexicalNode(klassOrPredicate.prototype)) {
              byNode.push(
                override.nodes.length === 1
                  ? override
                  : babelHelpers["extends"]({}, override, {
                      nodes: [klassOrPredicate],
                    }),
              );
            } else {
              byPredicate.push(
                override.nodes.length === 1
                  ? override
                  : babelHelpers["extends"]({}, override, {
                      nodes: [klassOrPredicate],
                    }),
              );
            }
          }
        }
      }
      var depths = new Map();
      var depthOf = function depthOf(klass) {
        var depth = depths.get(klass);
        if (depth === undefined) {
          depth = -1;
          for (var _ of require("Lexical").iterStaticNodeConfigChain(klass)) {
            depth++;
          }
          depths.set(klass, depth);
        }
        return depth;
      };
      byNode.sort(function (a, b) {
        return depthOf(a.nodes[0]) - depthOf(b.nodes[0]);
      });
      return [].concat(
        Array.from(byNode),
        Array.from(byPredicate),
        Array.from(byWildcard),
      );
    }
    function precompileDOMRenderConfigOverrides(editorConfig, overrides) {
      var subtypeMap = require("Lexical").getRegisteredSubtypeMap(
        require("LexicalExtensionConfig").getKnownTypesAndNodes(editorConfig)
          .nodes,
      );
      var prerender = makePrerender();
      for (var override of sortedOverrides(overrides)) {
        var predicateOrTypes = getPredicate(subtypeMap, override);
        for (var k_ in prerender) {
          var k = k_;
          addOverride(prerender, k, predicateOrTypes, override[k]);
        }
      }
      return prerender;
    }
    function identity(v) {
      return v;
    }
    function compileDOMRenderConfigOverrides(editorConfig, _ref7) {
      var overrides = _ref7.overrides;
      var prerender = precompileDOMRenderConfigOverrides(
        editorConfig,
        overrides,
      );
      var dom = babelHelpers["extends"](
        {},
        require("Lexical").DEFAULT_EDITOR_DOM_CONFIG,
        editorConfig.dom,
      );

      compilePrerenderKey(prerender, "$createDOM", dom, merge2, ignoreNext2);
      compilePrerenderKey(prerender, "$exportDOM", dom, merge2, ignoreNext2);
      compilePrerenderKey(
        prerender,
        "$extractWithChild",
        dom,
        merge5,
        ignoreNext5,
      );
      compilePrerenderKey(
        prerender,
        "$getDOMSlot",
        dom,
        merge3GetDOMSlot,
        ignoreNext3GetDOMSlot,
      );
      compilePrerenderKey(
        prerender,
        "$shouldExclude",
        dom,
        merge3,
        ignoreNext3,
      );
      compilePrerenderKey(
        prerender,
        "$shouldInclude",
        dom,
        merge3,
        ignoreNext3,
      );
      compilePrerenderKey(
        prerender,
        "$getSlotTargetElement",
        dom,
        merge4,
        ignoreNext4,
      );
      compilePrerenderKey(prerender, "$updateDOM", dom, merge4, ignoreNext4);
      compilePrerenderKey(prerender, "$decorateDOM", dom, sequence4, identity);
      return dom;
    }

    function makeReader(record) {
      return {
        get: function get(cfg) {
          return getContextValue(record, cfg);
        },
      };
    }

    function createEditorContextRecord(contextDefaults) {
      var parent = Object.create(null);
      return contextFromPairs(contextDefaults, parent) || parent;
    }

    function filterEditorInstalled(overrides, record) {
      var reader = makeReader(record);
      return overrides.filter(function (o) {
        return !(o.disabledForEditor && o.disabledForEditor(reader));
      });
    }
    function sameOverrides(a, b) {
      if (a.length !== b.length) {
        return false;
      }
      for (var i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          return false;
        }
      }
      return true;
    }
    function symmetricDiff(prev, next) {
      var prevSet = new Set(prev);
      var nextSet = new Set(next);
      var changed = [];
      for (var o of prev) {
        if (!nextSet.has(o)) {
          changed.push(o);
        }
      }
      for (var _o of next) {
        if (!prevSet.has(_o)) {
          changed.push(_o);
        }
      }
      return changed;
    }

    function nodeMatcher(o) {
      if (o.nodes === "*") {
        return function () {
          return true;
        };
      }
      var matchers = o.nodes.map(function (match) {
        var klass = match;
        return require("Lexical").$isLexicalNode(klass.prototype)
          ? function (node) {
              return node instanceof klass;
            }
          : match;
      });
      return function (node) {
        return matchers.some(function (f) {
          return f(node);
        });
      };
    }

    function recreatePredicate(changed) {
      var matchers = [];
      for (var o of changed) {
        if (o.$createDOM || o.$getDOMSlot || o.$decorateDOM) {
          matchers.push(nodeMatcher(o));
        }
      }
      return matchers.length === 0
        ? null
        : function (node) {
            return matchers.some(function (f) {
              return f(node);
            });
          };
    }
    var _DOMRenderRuntimeImpl = (function () {
      function DOMRenderRuntimeImpl(
        editor,
        initialEditorConfig,
        overrides,
        editorContext,
      ) {
        this.sessionCache = (function () {
          return new Map();
        })();
        this.editor = editor;
        this.initialEditorConfig = initialEditorConfig;
        this.overrides = overrides;
        this.editorContext = editorContext;
        this.installed = filterEditorInstalled(overrides, editorContext);
        this.hasSessionGates = overrides.some(function (o) {
          return o.disabledForSession;
        });
      }
      var _proto3 = DOMRenderRuntimeImpl.prototype;
      _proto3.setContextValue = function setContextValue(cfg, value) {
        var prev = this.installed;
        this.editorContext[cfg.key] = value;
        var next = filterEditorInstalled(this.overrides, this.editorContext);
        if (sameOverrides(prev, next)) {
          return;
        }
        var changed = symmetricDiff(prev, next);
        this.installed = next;
        this.sessionCache.clear();
        var dom = compileDOMRenderConfigOverrides(this.initialEditorConfig, {
          overrides: next,
        });
        this.editor._config.dom = dom;
        var recreate = recreatePredicate(changed);
        if (!recreate) {
          return;
        }

        var base = dom.$updateDOM;
        dom.$updateDOM = function (nextNode, prevNode, el, editor) {
          return recreate(nextNode)
            ? true
            : base(nextNode, prevNode, el, editor);
        };
        this.editor.update(require("Lexical").$fullReconcile, {
          discrete: true,
        });
        dom.$updateDOM = base;
      };
      _proto3.getSessionConfig = function getSessionConfig() {
        var resident =
          this.editor._config.dom ||
          require("Lexical").DEFAULT_EDITOR_DOM_CONFIG;
        if (!this.hasSessionGates) {
          return resident;
        }
        var reader = makeReader(
          getContextRecord(DOMRenderContextSymbol, this.editor) ||
            this.editorContext,
        );
        var disabledKeys = [];
        var sessionSet = [];
        this.installed.forEach(function (o, i) {
          if (o.disabledForSession && o.disabledForSession(reader)) {
            disabledKeys.push(String(i));
          } else {
            sessionSet.push(o);
          }
        });
        if (disabledKeys.length === 0) {
          return resident;
        }
        var key = disabledKeys.join(",");
        var cfg = this.sessionCache.get(key);
        if (!cfg) {
          cfg = compileDOMRenderConfigOverrides(this.initialEditorConfig, {
            overrides: sessionSet,
          });
          this.sessionCache.set(key, cfg);
        }
        return cfg;
      };
      return DOMRenderRuntimeImpl;
    })();

    var DOMRenderExtension = {
      build: function build(editor, config, state) {
        var _state$getInitResult = state.getInitResult(),
          initialEditorConfig = _state$getInitResult.initialEditorConfig;
        var editorContext = createEditorContextRecord(config.contextDefaults);
        var runtime = new _DOMRenderRuntimeImpl(
          editor,
          initialEditorConfig,
          config.overrides,
          editorContext,
        );
        return {
          defaults: editorContext,
          runtime: runtime,
        };
      },
      config: {
        contextDefaults: [],
        overrides: [],
      },
      html: {
        export: new Map([
          [
            _require_Lexical.RootNode,
            function () {
              var element = require("Lexical")
                .$getDocument()
                .createElement("div");
              element.role = "textbox";
              return {
                element: element,
              };
            },
          ],
        ]),
      },
      init: function init(editorConfig, config) {
        var initialEditorConfig = {
          dom: editorConfig.dom,
          nodes: editorConfig.nodes,
        };
        var editorContext = createEditorContextRecord(config.contextDefaults);
        var installed = filterEditorInstalled(config.overrides, editorContext);
        editorConfig.dom = compileDOMRenderConfigOverrides(editorConfig, {
          overrides: installed,
        });
        return {
          initialEditorConfig: initialEditorConfig,
        };
      },
      mergeConfig: function mergeConfig(config, partial) {
        var merged = require("Lexical").shallowMergeConfig(config, partial);
        for (var k of ["overrides", "contextDefaults"]) {
          if (partial[k]) {
            merged[k] = [].concat(
              Array.from(config[k]),
              Array.from(partial[k]),
            );
          }
        }
        return merged;
      },
      name: DOMRenderExtensionName,
    };

    var IGNORE_TAGS = new Set(["STYLE", "SCRIPT"]);

    function $generateNodesFromDOM(editor, dom) {
      $inlineStylesFromStyleSheetsDOM(dom);
      var elements = require("Lexical").isDOMDocumentNode(dom)
        ? dom.body.childNodes
        : dom.childNodes;
      var lexicalNodes = [];
      var allArtificialNodes = [];
      for (var element of elements) {
        if (!IGNORE_TAGS.has(element.nodeName)) {
          var lexicalNode = $createNodesFromDOM(
            element,
            editor,
            allArtificialNodes,
            false,
          );
          if (lexicalNode !== null) {
            for (var node of lexicalNode) {
              lexicalNodes.push(node);
            }
          }
        }
      }
      $unwrapArtificialNodes(allArtificialNodes);
      return lexicalNodes;
    }

    function $generateDOMFromNodes(container, selection, editor) {
      if (selection === void 0) {
        selection = null;
      }
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      return $withRenderContext(
        [contextValue(RenderContextExport, true)],
        editor,
      )(function () {
        var root = require("Lexical").$getRoot();
        var domConfig = $getSessionDOMRenderConfig(editor);

        var slotFrame = require("Lexical").$getSelectionSlotFrame(selection);
        var parentElementAppend = container.append.bind(container);
        for (var topLevelNode of (require("Lexical").$isElementNode(slotFrame)
          ? slotFrame
          : root
        ).getChildren()) {
          $appendNodesToHTML(
            editor,
            topLevelNode,
            parentElementAppend,
            selection,
            domConfig,
          );
        }
        return container;
      });
    }

    function $generateDOMFromRoot(container, root) {
      if (root === void 0) {
        root = require("Lexical").$getRoot();
      }
      var editor = require("Lexical").$getEditor();
      return $withRenderContext(
        [
          contextValue(RenderContextExport, true),
          contextValue(RenderContextRoot, true),
        ],
        editor,
      )(function () {
        var selection = null;
        var domConfig = $getSessionDOMRenderConfig(editor);
        var parentElementAppend = container.append.bind(container);
        $appendNodesToHTML(
          editor,
          root,
          parentElementAppend,
          selection,
          domConfig,
        );
        return container;
      });
    }

    function $generateHtmlFromNodes(editor, selection) {
      if (selection === void 0) {
        selection = null;
      }
      if (
        typeof document === "undefined" ||
        (typeof window === "undefined" && typeof global.window === "undefined")
      ) {
        {
          formatDevErrorMessage(
            "To use $generateHtmlFromNodes in headless mode please initialize a headless browser implementation such as JSDom or use withDOM from @lexical/headless/dom before calling this function.",
          );
        }
      }

      require("Lexical").$assumeActiveEditor(editor);
      return $generateDOMFromNodes(
        require("Lexical").$getDocument().createElement("div"),
        selection,
        editor,
      ).innerHTML;
    }

    function $appendTerminatingLineBreak(element, lastIncludedChild) {
      var lastChild = element.lastChild;
      if (
        require("Lexical").$isLineBreakNode(lastIncludedChild) &&
        require("Lexical").isHTMLElement(element) &&
        require("Lexical").isBlockDomNode(element) &&
        lastChild !== null &&
        lastChild.nodeName === "BR"
      ) {
        var br = require("Lexical").$getDocument().createElement("br");

        br.setAttribute("data-lexical-managed-linebreak", "true");
        element.append(br);
      }
    }
    function $appendNodesToHTML(
      editor,
      currentNode,
      parentElementAppend,
      selection,
      domConfig,
    ) {
      if (selection === void 0) {
        selection = null;
      }
      if (domConfig === void 0) {
        domConfig = require("Lexical").$getEditorDOMRenderConfig(editor);
      }
      var shouldInclude = domConfig.$shouldInclude(
        currentNode,
        selection,
        editor,
      );
      var shouldExclude = domConfig.$shouldExclude(
        currentNode,
        selection,
        editor,
      );
      var target = currentNode;
      if (selection !== null && require("Lexical").$isTextNode(currentNode)) {
        target = require("LexicalSelection").$sliceSelectedTextNodeContent(
          selection,
          currentNode,
          "clone",
        );
      }
      var exportProps = domConfig.$exportDOM(target, editor);
      var element = exportProps.element,
        after = exportProps.after,
        append = exportProps.append,
        $getChildNodes = exportProps.$getChildNodes;
      if (!element) {
        return false;
      }
      var fragment = require("Lexical").$getDocument().createDocumentFragment();
      var children = $getChildNodes
        ? $getChildNodes()
        : require("Lexical").$isElementNode(target)
          ? target.getChildren()
          : [];

      var childSelection =
        shouldInclude &&
        require("Lexical").$isNodeSelection(selection) &&
        require("Lexical").$isElementNode(currentNode)
          ? null
          : selection;
      var fragmentAppend = fragment.append.bind(fragment);
      var lastIncludedChild = null;
      for (var childNode of children) {
        var shouldIncludeChild = $appendNodesToHTML(
          editor,
          childNode,
          fragmentAppend,
          childSelection,
          domConfig,
        );
        if (shouldIncludeChild) {
          lastIncludedChild = childNode;
        }
        if (
          !shouldInclude &&
          shouldIncludeChild &&
          domConfig.$extractWithChild(
            currentNode,
            childNode,
            selection,
            "html",
            editor,
          )
        ) {
          shouldInclude = true;
        }
      }
      if (shouldInclude && !shouldExclude) {
        if (
          require("Lexical").isHTMLElement(element) ||
          require("Lexical").isDocumentFragment(element)
        ) {
          if (append) {
            append(fragment);
          } else {
            element.append(fragment);
          }
          $appendTerminatingLineBreak(element, lastIncludedChild);
        }
        if (require("Lexical").isDocumentFragment(element)) {
          if (after) {
            var newElement = after.call(target, element);
            if (newElement) {
              element.replaceChildren(newElement);
            }
          }
          parentElementAppend(element);
        } else {
          parentElementAppend(element);
          if (after) {
            var _newElement = after.call(target, element);
            if (_newElement) {
              element.replaceWith(_newElement);
            }
          }
        }
      } else {
        parentElementAppend(fragment);
      }
      return shouldInclude;
    }

    function $appendNodeToHTML(editor, node, parentElement, selection) {
      if (selection === void 0) {
        selection = null;
      }
      return $appendNodesToHTML(
        editor,
        node,
        parentElement.append.bind(parentElement),
        selection,

        $getSessionDOMRenderConfig(editor),
      );
    }
    function getConversionFunction(domNode, editor) {
      var nodeName = domNode.nodeName;
      var cachedConversions = editor._htmlConversions.get(
        nodeName.toLowerCase(),
      );
      var currentConversion = null;
      if (cachedConversions !== undefined) {
        for (var cachedConversion of cachedConversions) {
          var domConversion = cachedConversion(domNode);
          if (
            domConversion !== null &&
            (currentConversion === null ||
              (currentConversion.priority || 0) <=
                (domConversion.priority || 0))
          ) {
            currentConversion = domConversion;
          }
        }
      }
      return currentConversion !== null ? currentConversion.conversion : null;
    }
    function $createNodesFromDOM(
      node,
      editor,
      allArtificialNodes,
      hasBlockAncestorLexicalNode,
      forChildMap,
      parentLexicalNode,
    ) {
      if (forChildMap === void 0) {
        forChildMap = new Map();
      }
      var lexicalNodes = [];
      if (IGNORE_TAGS.has(node.nodeName)) {
        return lexicalNodes;
      }
      var currentLexicalNode = null;
      var transformFunction = getConversionFunction(node, editor);
      var transformOutput = transformFunction ? transformFunction(node) : null;
      var postTransform = null;
      if (transformOutput !== null) {
        postTransform = transformOutput.after;
        var transformNodes = transformOutput.node;
        currentLexicalNode = Array.isArray(transformNodes)
          ? transformNodes[transformNodes.length - 1]
          : transformNodes;
        if (currentLexicalNode !== null) {
          for (var _ref9 of forChildMap) {
            var forChildFunction = _ref9[1];
            currentLexicalNode = forChildFunction(
              currentLexicalNode,
              parentLexicalNode,
            );
            if (!currentLexicalNode) {
              break;
            }
          }
          if (currentLexicalNode) {
            if (Array.isArray(transformNodes)) {
              for (var transformNode of transformNodes) {
                lexicalNodes.push(transformNode);
              }
            } else {
              lexicalNodes.push(currentLexicalNode);
            }
          }
        }
        if (transformOutput.forChild != null) {
          var forChild = transformOutput.forChild;
          var enclosingForChild = forChildMap.get(node.nodeName);
          forChildMap.set(
            node.nodeName,
            enclosingForChild
              ? function (lexicalNode, parentNode) {
                  var result = enclosingForChild(lexicalNode, parentNode);
                  return result ? forChild(result, parentNode) : result;
                }
              : forChild,
          );
        }
      }

      var children = node.childNodes;
      var childLexicalNodes = [];
      var hasBlockAncestorLexicalNodeForChildren =
        currentLexicalNode != null &&
        require("Lexical").$isRootOrShadowRoot(currentLexicalNode)
          ? false
          : (currentLexicalNode != null &&
              require("Lexical").$isBlockElementNode(currentLexicalNode)) ||
            hasBlockAncestorLexicalNode;
      for (var i = 0; i < children.length; i++) {
        for (var childLexicalNode of $createNodesFromDOM(
          children[i],
          editor,
          allArtificialNodes,
          hasBlockAncestorLexicalNodeForChildren,
          new Map(forChildMap),
          currentLexicalNode,
        )) {
          childLexicalNodes.push(childLexicalNode);
        }
      }
      if (postTransform != null) {
        childLexicalNodes = postTransform(childLexicalNodes);
      }
      if (require("Lexical").isBlockDomNode(node)) {
        if (!hasBlockAncestorLexicalNodeForChildren) {
          childLexicalNodes = $wrapContinuousInlines(
            node,
            childLexicalNodes,
            require("Lexical").$createParagraphNode,
          );
        } else {
          childLexicalNodes = $wrapContinuousInlines(
            node,
            childLexicalNodes,
            function () {
              var artificialNode =
                new (require("Lexical").ArtificialNode__DO_NOT_USE)();
              allArtificialNodes.push(artificialNode);
              return artificialNode;
            },
          );
        }
      }
      if (currentLexicalNode == null) {
        if (childLexicalNodes.length > 0) {
          for (var childNode of childLexicalNodes) {
            lexicalNodes.push(childNode);
          }
        } else {
          if (
            require("Lexical").isBlockDomNode(node) &&
            isDomNodeBetweenTwoInlineNodes(node)
          ) {
            lexicalNodes.push(require("Lexical").$createLineBreakNode());
          }
        }
      } else {
        if (require("Lexical").$isElementNode(currentLexicalNode)) {
          require("Lexical").$appendAll(currentLexicalNode, childLexicalNodes);
        }
      }
      return lexicalNodes;
    }
    function $wrapContinuousInlines(domNode, nodes, createWrapperFn) {
      var textAlign = domNode.style.textAlign;
      var out = [];
      var continuousInlines = [];

      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if (require("Lexical").$isBlockElementNode(node)) {
          if (textAlign && !node.getFormat()) {
            node.setFormat(textAlign);
          }
          out.push(node);
        } else {
          continuousInlines.push(node);
          if (
            i === nodes.length - 1 ||
            (i < nodes.length - 1 &&
              require("Lexical").$isBlockElementNode(nodes[i + 1]))
          ) {
            var wrapper = createWrapperFn();
            wrapper.setFormat(textAlign);
            require("Lexical").$appendAll(wrapper, continuousInlines);
            out.push(wrapper);
            continuousInlines = [];
          }
        }
      }
      return out;
    }
    function $unwrapArtificialNodes(allArtificialNodes) {
      for (var node of allArtificialNodes) {
        if (
          node.getParent() &&
          node.getNextSibling() instanceof
            require("Lexical").ArtificialNode__DO_NOT_USE
        ) {
          node.insertAfter(require("Lexical").$createLineBreakNode());
        }
      }
      for (var _node of allArtificialNodes) {
        var parent = _node.getParent();
        if (parent) {
          parent.splice(_node.getIndexWithinParent(), 1, _node.getChildren());
        }
      }
    }
    function isDomNodeBetweenTwoInlineNodes(node) {
      if (node.nextSibling == null || node.previousSibling == null) {
        return false;
      }
      return (
        require("Lexical").isInlineDomNode(node.nextSibling) &&
        require("Lexical").isInlineDomNode(node.previousSibling)
      );
    }

    exports.$appendNodeToHTML = $appendNodeToHTML;
    exports.$distributeInlineWrapper = $distributeInlineWrapper;
    exports.$generateDOMFromNodes = $generateDOMFromNodes;
    exports.$generateDOMFromRoot = $generateDOMFromRoot;
    exports.$generateHtmlFromNodes = $generateHtmlFromNodes;
    exports.$generateNodesFromDOM = $generateNodesFromDOM;
    exports.$generateNodesFromDOMViaExtension =
      $generateNodesFromDOMViaExtension;
    exports.$getImportContextValue = $getImportContextValue;
    exports.$getRenderContextValue = $getRenderContextValue;
    exports.$getSessionDOMRenderConfig = $getSessionDOMRenderConfig;
    exports.$inlineStylesFromStyleSheets = $inlineStylesFromStyleSheets;
    exports.$isBlockLevel = $isBlockLevel;
    exports.$propagateTextAlignToBlockChildren =
      $propagateTextAlignToBlockChildren;
    exports.$setRenderContextValue = $setRenderContextValue;
    exports.$updateRenderContextValue = $updateRenderContextValue;
    exports.$withImportContext = $withImportContext;
    exports.$withRenderContext = $withRenderContext;
    exports.BlockSchema = BlockSchema;
    exports.CoreImportExtension = CoreImportExtension;
    exports.CoreImportRules = CoreImportRules;
    exports.DOMImportExtension = DOMImportExtension;
    exports.DOMRenderExtension = DOMRenderExtension;
    exports.HorizontalRuleImportRules = HorizontalRuleImportRules;
    exports.ImportOverlays = ImportOverlays;
    exports.ImportSource = ImportSource;
    exports.ImportSourceDataTransfer = ImportSourceDataTransfer;
    exports.ImportTextFormat = ImportTextFormat;
    exports.ImportTextStyle = ImportTextStyle;
    exports.ImportWhitespaceConfig = ImportWhitespaceConfig;
    exports.InlineSchema = InlineSchema;
    exports.NestedBlockSchema = NestedBlockSchema;
    exports.RenderContextExport = RenderContextExport;
    exports.RenderContextRoot = RenderContextRoot;
    exports.RootSchema = RootSchema;
    exports.contextUpdater = contextUpdater;
    exports.contextValue = contextValue;
    exports.createImportState = createImportState;
    exports.createRenderState = createRenderState;
    exports.defaultIsInline = defaultIsInline;
    exports.defaultPreservesWhitespace = defaultPreservesWhitespace;
    exports.defineImportRule = defineImportRule;
    exports.defineOverlayRules = defineOverlayRules;
    exports.domOverride = domOverride;
    exports.isElementOfTag = isElementOfTag;
    exports.parseSelector = parseSelector;
    exports.sel = sel;
  },
  null,
);

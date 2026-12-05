__d(
  "LexicalCodeCore.dev",
  [
    "Lexical",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalUtils",
  ],
  function $module_LexicalCodeCore_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_Lexical;
    var _require_LexicalHtml;

    function warnOnlyOnce(message) {
      {
        var run = false;
        return function () {
          if (!run) {
            console.warn(message);
          }
          run = true;
        };
      }
    }

    var JSON_NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
    function num(v, d) {
      if (typeof v === "number") {
        return Number.isFinite(v) ? v : d;
      }
      if (typeof v !== "string" || !JSON_NUMBER.test(v)) {
        return d;
      }
      var n = Number(v);
      return Number.isFinite(n) ? n : d;
    }
    function numC(v, d, min, max, integer) {
      var n = num(v, d);
      return n >= min && n <= max && (false || Number.isInteger(n)) ? n : d;
    }

    function afterCloneCodeNode(node, prevNode) {
      node.__language = prevNode.__language;
      node.__theme = prevNode.__theme;
    }

    var GENERATED_CODE = function GENERATED_CODE(fields) {
      var CODE_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var CODE_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var CODE_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportCodeNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          language: node.__language,
          theme: node.__theme,
          direction: node.__dir,
          format: CODE_FORMAT_GETTER[node.__format],
          indent: node.__indent,
          textFormat:
            textFormat !== 0 && shouldSerializeTextStyles
              ? textFormat
              : undefined,
          textStyle:
            textStyle !== "" && shouldSerializeTextStyles
              ? textStyle
              : undefined,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactCodeNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var language = node.__language;
        if (language !== undefined) {
          json.language = language;
        }
        var theme = node.__theme;
        if (theme !== undefined) {
          json.theme = theme;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = CODE_FORMAT_GETTER[node.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
        }
        var indent = node.__indent;
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        if (
          textFormat !== undefined &&
          textFormat !== 0 &&
          shouldSerializeTextStyles
        ) {
          json.textFormat = textFormat;
        }
        if (
          textStyle !== undefined &&
          textStyle !== "" &&
          shouldSerializeTextStyles
        ) {
          json.textStyle = textStyle;
        }
        return json;
      }

      function updateCodeNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in CODE_FORMAT_SETTER
            ? CODE_FORMAT_SETTER[format]
            : CODE_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var language = json.language;
        node.setLanguage(
          language == null
            ? language
            : typeof language === "string"
              ? language
              : "",
        );
        var theme = json.theme;
        node.setTheme(
          theme === undefined
            ? undefined
            : typeof theme === "string"
              ? theme
              : "",
        );
        return node;
      }
      return {
        exportJSON: exportCodeNode,
        exportCompactJSON: exportCompactCodeNode,
        updateFromJSON: updateCodeNode,
      };
    };

    function afterCloneCodeHighlightNode(node, prevNode) {
      node.__highlightType = prevNode.__highlightType;
    }

    var GENERATED_CODEHIGHLIGHT = function GENERATED_CODEHIGHLIGHT(fields) {
      var _require_Lexical;
      var CODEHIGHLIGHT_MODE_GETTER =
        (_require_Lexical = require("Lexical")).getterTableOf(fields, "mode");
      var CODEHIGHLIGHT_DETAIL_ALIAS = _require_Lexical.aliasTableOf(
        fields,
        "detail",
        0,
      );
      var CODEHIGHLIGHT_FORMAT_ALIAS = _require_Lexical.aliasTableOf(
        fields,
        "format",
        0,
      );
      var CODEHIGHLIGHT_MODE_SETTER = _require_Lexical.setterTableOf(
        fields,
        "mode",
      );
      var CODEHIGHLIGHT_MODE_SETTER_DEFAULT = _require_Lexical.setterDefaultOf(
        fields,
        "mode",
      );

      function exportCodeHighlightNode(node) {
        return {
          highlightType: node.__highlightType,
          detail: node.__detail,
          format: node.__format,
          mode: CODEHIGHLIGHT_MODE_GETTER[node.__mode],
          style: node.__style,
          text: node.__text,
          type: node.__type,
          version: 1,
        };
      }

      function exportCompactCodeHighlightNode(node) {
        var json = {
          type: node.__type,
        };
        var highlightType = node.__highlightType;
        if (highlightType !== undefined) {
          json.highlightType = highlightType;
        }
        var detail = node.__detail;
        if (detail !== undefined && detail !== 0) {
          json.detail = detail;
        }
        var format = node.__format;
        if (format !== undefined && format !== 0) {
          json.format = format;
        }
        var mode = CODEHIGHLIGHT_MODE_GETTER[node.__mode];
        if (mode !== undefined && mode !== "normal") {
          json.mode = mode;
        }
        var style = node.__style;
        if (style !== undefined && style !== "") {
          json.style = style;
        }
        var text = node.__text;
        if (text !== undefined && text !== "") {
          json.text = text;
        }
        return json;
      }

      function updateCodeHighlightNode(node, json) {
        var detail = json.detail;
        node.__detail =
          typeof detail === "string" && detail in CODEHIGHLIGHT_DETAIL_ALIAS
            ? CODEHIGHLIGHT_DETAIL_ALIAS[detail]
            : num(detail, 0);
        var format = json.format;
        node.setFormat(
          typeof format === "string" && format in CODEHIGHLIGHT_FORMAT_ALIAS
            ? CODEHIGHLIGHT_FORMAT_ALIAS[format]
            : num(format, 0),
        );
        var mode = json.mode;
        node.__mode =
          typeof mode === "string" && mode in CODEHIGHLIGHT_MODE_SETTER
            ? CODEHIGHLIGHT_MODE_SETTER[mode]
            : CODEHIGHLIGHT_MODE_SETTER_DEFAULT;
        var style = json.style;
        node.__style = typeof style === "string" ? style : "";
        var text = json.text;
        node.__text = typeof text === "string" ? text : "";
        var highlightType = json.highlightType;
        node.setHighlightType(
          highlightType == null
            ? highlightType
            : typeof highlightType === "string"
              ? highlightType
              : "",
        );
        return node;
      }
      return {
        exportJSON: exportCodeHighlightNode,
        exportCompactJSON: exportCompactCodeHighlightNode,
        updateFromJSON: updateCodeHighlightNode,
        afterCloneFrom: afterCloneCodeHighlightNode,
      };
    };

    var codeNodeSchema = (_require_Lexical = require("Lexical")).nodeSchema()({
      language: _require_Lexical.withAccessors(
        _require_Lexical.optional(
          _require_Lexical.nullable(_require_Lexical.stringValue()),
        ),
        {
          getter: {
            field: "__language",
          },
        },
      ),
      theme: _require_Lexical.withAccessors(
        _require_Lexical.optional(_require_Lexical.stringValue()),
        {
          getter: {
            field: "__theme",
          },
        },
      ),
    });
    var DEFAULT_CODE_LANGUAGE = "javascript";

    var getDefaultCodeLanguage = function getDefaultCodeLanguage() {
      return DEFAULT_CODE_LANGUAGE;
    };
    function hasChildDOMNodeTag(node, tagName) {
      for (var child of node.childNodes) {
        if (
          require("Lexical").isHTMLElement(child) &&
          child.tagName === tagName
        ) {
          return true;
        }
        if (hasChildDOMNodeTag(child, tagName)) {
          return true;
        }
      }
      return false;
    }
    var LANGUAGE_DATA_ATTRIBUTE$1 = "data-language";
    var HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE = "data-highlight-language";
    var THEME_DATA_ATTRIBUTE$1 = "data-theme";
    var noExtensionDeprecation = warnOnlyOnce(
      "Using CodeNode without CodeExtension is deprecated",
    );
    var _CodeNode = (function (_Lexical$ElementNode) {
      function CodeNode(language, key) {
        var _this;
        if (language === void 0) {
          language = undefined;
        }
        _this = _Lexical$ElementNode.call(this, key) || this;
        _this.__language = language || undefined;
        _this.__isSyntaxHighlightSupported = false;
        _this.__theme = undefined;
        return _this;
      }
      babelHelpers.inheritsLoose(CodeNode, _Lexical$ElementNode);
      var _proto = CodeNode.prototype;
      _proto.$config = function $config() {
        return this.config("code", {
          children: "inline",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_CODE,
          importDOM: {
            code: function code(node) {
              var isMultiLine =
                node.textContent != null &&
                (/\r?\n/.test(node.textContent) ||
                  hasChildDOMNodeTag(node, "BR"));
              return isMultiLine
                ? { conversion: $convertPreElement, priority: 1 }
                : null;
            },
            div: function div() {
              return { conversion: $convertDivElement, priority: 1 };
            },
            pre: function pre() {
              return { conversion: $convertPreElement, priority: 0 };
            },
            table: function table(node) {
              var table = node;
              if (isGitHubCodeTable(table)) {
                return { conversion: $convertTableElement, priority: 3 };
              }
              return null;
            },
            td: function td(node) {
              var td = node;
              var table = td.closest("table");
              if (isGitHubCodeCell(td) || (table && isGitHubCodeTable(table))) {
                return { conversion: convertCodeNoop, priority: 3 };
              }
              return null;
            },
            tr: function tr(node) {
              var tr = node;
              var table = tr.closest("table");
              if (table && isGitHubCodeTable(table)) {
                return { conversion: convertCodeNoop, priority: 3 };
              }
              return null;
            },
          },
          json: codeNodeSchema,
        });
      };
      _proto.afterCloneFrom = function afterCloneFrom(prevNode) {
        _Lexical$ElementNode.prototype.afterCloneFrom.call(this, prevNode);
        afterCloneCodeNode(this, prevNode);
        this.__isSyntaxHighlightSupported =
          prevNode.__isSyntaxHighlightSupported;
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("code");
        require("Lexical").addClassNamesToElement(element, config.theme.code);
        element.setAttribute("spellcheck", "false");
        var language = this.getLanguage();
        if (language) {
          element.setAttribute(LANGUAGE_DATA_ATTRIBUTE$1, language);
          if (this.getIsSyntaxHighlightSupported()) {
            element.setAttribute(HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE, language);
          }
        }
        var theme = this.getTheme();
        if (theme) {
          element.setAttribute(THEME_DATA_ATTRIBUTE$1, theme);
        }
        var style = this.getStyle();
        if (style) {
          require("Lexical").setDOMStyleFromCSS(element.style, style);
        }
        return element;
      };
      _proto.updateDOM = function updateDOM(prevNode, dom, config) {
        var language = this.__language;
        var prevLanguage = prevNode.__language;
        if (language) {
          if (language !== prevLanguage) {
            dom.setAttribute(LANGUAGE_DATA_ATTRIBUTE$1, language);
          }
        } else if (prevLanguage) {
          dom.removeAttribute(LANGUAGE_DATA_ATTRIBUTE$1);
        }
        var isSyntaxHighlightSupported = this.__isSyntaxHighlightSupported;
        var prevIsSyntaxHighlightSupported =
          prevNode.__isSyntaxHighlightSupported;
        if (prevIsSyntaxHighlightSupported && prevLanguage) {
          if (isSyntaxHighlightSupported && language) {
            if (language !== prevLanguage) {
              dom.setAttribute(HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE, language);
            }
          } else {
            dom.removeAttribute(HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE);
          }
        } else if (isSyntaxHighlightSupported && language) {
          dom.setAttribute(HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE, language);
        }
        var theme = this.__theme;
        var prevTheme = prevNode.__theme;
        if (theme) {
          if (theme !== prevTheme) {
            dom.setAttribute(THEME_DATA_ATTRIBUTE$1, theme);
          }
        } else if (prevTheme) {
          dom.removeAttribute(THEME_DATA_ATTRIBUTE$1);
        }
        var style = this.__style;
        var prevStyle = prevNode.__style;
        if (style !== prevStyle) {
          require("Lexical").setDOMStyleFromCSS(dom.style, style, prevStyle);
        }
        return false;
      };
      _proto.exportDOM = function exportDOM(editor) {
        var element = require("Lexical").$getDocument().createElement("pre");
        require("Lexical").addClassNamesToElement(
          element,
          editor._config.theme.code,
        );
        element.setAttribute("spellcheck", "false");
        var language = this.getLanguage();
        if (language) {
          element.setAttribute(LANGUAGE_DATA_ATTRIBUTE$1, language);
          if (this.getIsSyntaxHighlightSupported()) {
            element.setAttribute(HIGHLIGHT_LANGUAGE_DATA_ATTRIBUTE, language);
          }
        }
        var theme = this.getTheme();
        if (theme) {
          element.setAttribute(THEME_DATA_ATTRIBUTE$1, theme);
        }
        var style = this.getStyle();
        if (style) {
          require("Lexical").setDOMStyleFromCSS(element.style, style);
        }
        return {
          element: element,
        };
      };
      _proto.insertNewAfter = function insertNewAfter(
        selection,
        restoreSelection,
      ) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        if (
          !require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
            require("Lexical").$getEditor(),
            "LexicalCode",
          )
        ) {
          noExtensionDeprecation();
          var el = $exitCodeNodeOnEnter(selection);
          if (el) {
            return el;
          }
        }

        var anchor = selection.anchor,
          focus = selection.focus;
        var firstPoint = anchor.isBefore(focus) ? anchor : focus;
        var firstSelectionNode = firstPoint.getNode();
        if (require("Lexical").$isTextNode(firstSelectionNode)) {
          var node = firstSelectionNode;
          for (
            var previous = node.getPreviousSibling();
            require("Lexical").$isTextNode(previous);
            previous = previous.getPreviousSibling()
          ) {
            node = previous;
          }
          var insertNodes = [];

          if (!require("Lexical").$hasUpdateTag(require("Lexical").PASTE_TAG)) {
            var prevEditorState = require("Lexical")
              .$getEditor()
              .getEditorState();
            while (node !== null) {
              var isCaretNode = node.is(firstSelectionNode);
              if (require("Lexical").$isTabNode(node)) {
                if (isCaretNode && firstPoint.offset === 0) {
                  break;
                }
                insertNodes.push(require("Lexical").$createTabNode());
              } else if (
                $isCodeHighlightNode(node) ||
                (require("Lexical").$isTextNode(node) &&
                  require("Lexical").$getNodeByKey(
                    node.getKey(),
                    prevEditorState,
                  ) !== null)
              ) {
                var text = node.getTextContent();
                var end = isCaretNode ? firstPoint.offset : text.length;
                var spaces = 0;
                while (spaces < end && text[spaces] === " ") {
                  spaces++;
                }
                if (spaces !== 0) {
                  var indent = " ".repeat(spaces);
                  insertNodes.push(
                    $isCodeHighlightNode(node)
                      ? $createCodeHighlightNode(indent)
                      : require("Lexical").$createTextNode(indent),
                  );
                }
                if (spaces !== text.length) {
                  break;
                }
              } else {
                break;
              }
              if (isCaretNode) {
                break;
              }
              node = node.getNextSibling();
            }
          }
          var split = firstSelectionNode.splitText(anchor.offset)[0];
          var x = anchor.offset === 0 ? 0 : 1;
          var index = split.getIndexWithinParent() + x;
          var codeNode = firstSelectionNode.getParentOrThrow();
          var nodesToInsert = [
            require("Lexical").$createLineBreakNode(),
          ].concat(Array.from(insertNodes));
          codeNode.splice(index, 0, nodesToInsert);
          var last = insertNodes[insertNodes.length - 1];
          if (last) {
            last.select();
          } else if (anchor.offset === 0) {
            split.selectPrevious();
          } else {
            split.getNextSibling().selectNext(0, 0);
          }
        }
        if ($isCodeNode(firstSelectionNode)) {
          var offset = selection.anchor.offset;
          firstSelectionNode.splice(offset, 0, [
            require("Lexical").$createLineBreakNode(),
          ]);
          firstSelectionNode.select(offset + 1, offset + 1);
        }
        return null;
      };
      _proto.canIndent = function canIndent() {
        return false;
      };
      _proto.collapseAtStart = function collapseAtStart() {
        var paragraph = require("Lexical").$createParagraphNode();
        var children = this.getChildren();
        children.forEach(function (child) {
          return paragraph.append(child);
        });
        this.replace(paragraph);
        return true;
      };
      _proto.setLanguage = function setLanguage(language) {
        var writable = this.getWritable();
        writable.__language = language || undefined;
        return writable;
      };
      _proto.getLanguage = function getLanguage() {
        return this.getLatest().__language;
      };
      _proto.setIsSyntaxHighlightSupported =
        function setIsSyntaxHighlightSupported(isSupported) {
          var writable = this.getWritable();
          writable.__isSyntaxHighlightSupported = isSupported;
          return writable;
        };
      _proto.getIsSyntaxHighlightSupported =
        function getIsSyntaxHighlightSupported() {
          return this.getLatest().__isSyntaxHighlightSupported;
        };
      _proto.setTheme = function setTheme(theme) {
        var writable = this.getWritable();
        writable.__theme = theme || undefined;
        return writable;
      };
      _proto.getTheme = function getTheme() {
        return this.getLatest().__theme;
      };
      return CodeNode;
    })(_require_Lexical.ElementNode);

    function $createCodeNode(language, theme) {
      return require("Lexical")
        .$create(_CodeNode)
        .setLanguage(language)
        .setTheme(theme);
    }
    function $isCodeNode(node) {
      return node instanceof _CodeNode;
    }
    function $convertPreElement(domNode) {
      var language = domNode.getAttribute(LANGUAGE_DATA_ATTRIBUTE$1);

      var theme = domNode.getAttribute(THEME_DATA_ATTRIBUTE$1);
      return {
        node: $createCodeNode(language, theme),
      };
    }
    function $convertDivElement(domNode) {
      var div = domNode;
      var isCode = isCodeElement(div);
      if (!isCode && !isCodeChildElement(div)) {
        return {
          node: null,
        };
      }
      return {
        node: isCode ? $createCodeNode() : null,
      };
    }
    function $convertTableElement() {
      return {
        node: $createCodeNode(),
      };
    }
    function convertCodeNoop() {
      return {
        node: null,
      };
    }
    function isCodeElement(div) {
      return div.style.fontFamily.match("monospace") !== null;
    }
    function isCodeChildElement(node) {
      var parent = node.parentElement;
      while (parent !== null) {
        if (isCodeElement(parent)) {
          return true;
        }
        parent = parent.parentElement;
      }
      return false;
    }
    function isGitHubCodeCell(cell) {
      return cell.classList.contains("js-file-line");
    }
    function isGitHubCodeTable(table) {
      return table.classList.contains("js-file-line-container");
    }
    function $exitCodeNodeOnEnter(selection) {
      var anchor = selection.anchor;
      if (selection.isCollapsed() && anchor.type === "element") {
        var codeNode = anchor.getNode();
        if ($isCodeNode(codeNode)) {
          var childrenSize = codeNode.getChildrenSize();
          if (childrenSize >= 2 && anchor.offset === childrenSize) {
            var lastChild = codeNode.getLastChild();
            if (
              require("Lexical").$isLineBreakNode(lastChild) &&
              require("Lexical").$isLineBreakNode(
                lastChild.getPreviousSibling(),
              )
            ) {
              var newElement = require("Lexical").$createParagraphNode();
              codeNode
                .splice(childrenSize - 2, 2, [])
                .insertAfter(newElement, false);
              newElement.select();
              return newElement;
            }
          }
        }
      }
      return null;
    }

    var codeHighlightNodeSchema = _require_Lexical.nodeSchema()({
      highlightType: _require_Lexical.withAccessors(
        _require_Lexical.optional(
          _require_Lexical.nullable(_require_Lexical.stringValue()),
        ),
        {
          getter: {
            field: "__highlightType",
          },
        },
      ),
    });
    var _CodeHighlightNode = (function (_Lexical$TextNode) {
      function CodeHighlightNode(text, highlightType, key) {
        var _this2;
        if (text === void 0) {
          text = "";
        }
        _this2 = _Lexical$TextNode.call(this, text, key) || this;
        _this2.__highlightType = highlightType;
        return _this2;
      }
      babelHelpers.inheritsLoose(CodeHighlightNode, _Lexical$TextNode);
      var _proto2 = CodeHighlightNode.prototype;
      _proto2.$config = function $config() {
        return this.config("code-highlight", {
          extends: require("Lexical").TextNode,
          generated: GENERATED_CODEHIGHLIGHT,
          json: codeHighlightNodeSchema,
        });
      };
      _proto2.getHighlightType = function getHighlightType() {
        var self = this.getLatest();
        return self.__highlightType;
      };
      _proto2.setHighlightType = function setHighlightType(highlightType) {
        var self = this.getWritable();
        self.__highlightType = highlightType || undefined;
        return self;
      };
      _proto2.canHaveFormat = function canHaveFormat() {
        return false;
      };
      _proto2.createDOM = function createDOM(config) {
        var element = _Lexical$TextNode.prototype.createDOM.call(this, config);
        var className = getHighlightThemeClass(
          config.theme,
          this.__highlightType,
        );
        require("Lexical").addClassNamesToElement(element, className);
        return element;
      };
      _proto2.updateDOM = function updateDOM(prevNode, dom, config) {
        var update = _Lexical$TextNode.prototype.updateDOM.call(
          this,
          prevNode,
          dom,
          config,
        );
        var prevClassName = getHighlightThemeClass(
          config.theme,
          prevNode.__highlightType,
        );
        var nextClassName = getHighlightThemeClass(
          config.theme,
          this.__highlightType,
        );
        if (prevClassName !== nextClassName) {
          if (prevClassName) {
            require("Lexical").removeClassNamesFromElement(dom, prevClassName);
          }
          if (nextClassName) {
            require("Lexical").addClassNamesToElement(dom, nextClassName);
          }
        }
        return update;
      };
      _proto2.setFormat = function setFormat(format) {
        return this;
      };
      _proto2.isParentRequired = function isParentRequired() {
        return true;
      };
      _proto2.createParentElementNode = function createParentElementNode() {
        return $createCodeNode();
      };
      return CodeHighlightNode;
    })(_require_Lexical.TextNode);

    function getHighlightThemeClass(theme, highlightType) {
      return (
        highlightType &&
        theme &&
        theme.codeHighlight &&
        theme.codeHighlight[highlightType]
      );
    }
    function $createCodeHighlightNode(text, highlightType) {
      if (text === void 0) {
        text = "";
      }
      return require("Lexical").$applyNodeReplacement(
        new _CodeHighlightNode(text, highlightType),
      );
    }
    function $isCodeHighlightNode(node) {
      return node instanceof _CodeHighlightNode;
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function $getLastMatchingCodeNode(anchor, direction) {
      var matchingNode = anchor;
      for (
        var caret = require("Lexical").$getSiblingCaret(anchor, direction);
        caret &&
        ($isCodeHighlightNode(caret.origin) ||
          require("Lexical").$isTabNode(caret.origin));
        caret = caret.getAdjacentCaret()
      ) {
        matchingNode = caret.origin;
      }
      return matchingNode;
    }
    function $getFirstCodeNodeOfLine(anchor) {
      return $getLastMatchingCodeNode(anchor, "previous");
    }
    function $getLastCodeNodeOfLine(anchor) {
      return $getLastMatchingCodeNode(anchor, "next");
    }

    function $getCodeLineDirection(anchor) {
      var start = $getFirstCodeNodeOfLine(anchor);
      var end = $getLastCodeNodeOfLine(anchor);
      var node = start;
      while (node !== null) {
        if ($isCodeHighlightNode(node)) {
          var direction = require("Lexical").getTextDirection(
            node.getTextContent(),
          );
          if (direction !== null) {
            return direction;
          }
        }
        if (node === end) {
          break;
        }
        node = node.getNextSibling();
      }
      var parent = start.getParent();
      if (require("Lexical").$isElementNode(parent)) {
        var parentDirection = parent.getDirection();
        if (parentDirection === "ltr" || parentDirection === "rtl") {
          return parentDirection;
        }
      }
      return null;
    }
    function $getStartOfCodeInLine(anchor, offset) {
      var last = null;
      var lastNonBlank = null;
      var node = anchor;
      var nodeOffset = offset;
      var nodeTextContent = anchor.getTextContent();
      while (true) {
        if (nodeOffset === 0) {
          var prevSibling = node.getPreviousSibling();
          if (prevSibling === null) {
            node = null;
            break;
          }
          if (
            !(
              $isCodeHighlightNode(prevSibling) ||
              require("Lexical").$isTabNode(prevSibling) ||
              require("Lexical").$isLineBreakNode(prevSibling)
            )
          ) {
            formatDevErrorMessage(
              "Expected a valid Code Node: CodeHighlightNode, TabNode, LineBreakNode",
            );
          }
          node = prevSibling;
          if (require("Lexical").$isLineBreakNode(node)) {
            last = {
              node: node,
              offset: 1,
            };
            break;
          }
          nodeOffset = Math.max(0, node.getTextContentSize() - 1);
          nodeTextContent = node.getTextContent();
        } else {
          nodeOffset--;
        }
        var character = nodeTextContent[nodeOffset];
        if ($isCodeHighlightNode(node) && character !== " ") {
          lastNonBlank = {
            node: node,
            offset: nodeOffset,
          };
        }
      }

      if (lastNonBlank !== null) {
        return lastNonBlank;
      }

      var codeCharacterAtAnchorOffset = null;
      if (offset < anchor.getTextContentSize()) {
        if ($isCodeHighlightNode(anchor)) {
          codeCharacterAtAnchorOffset = anchor.getTextContent()[offset];
        }
      } else {
        var nextSibling = anchor.getNextSibling();
        if ($isCodeHighlightNode(nextSibling)) {
          codeCharacterAtAnchorOffset = nextSibling.getTextContent()[0];
        }
      }
      if (
        codeCharacterAtAnchorOffset !== null &&
        codeCharacterAtAnchorOffset !== " "
      ) {
        return last;
      } else {
        var nextNonBlank = findNextNonBlankInLine(anchor, offset);
        if (nextNonBlank !== null) {
          return nextNonBlank;
        } else {
          return last;
        }
      }
    }
    function findNextNonBlankInLine(anchor, offset) {
      var node = anchor;
      var nodeOffset = offset;
      var nodeTextContent = anchor.getTextContent();
      var nodeTextContentSize = anchor.getTextContentSize();
      while (true) {
        if (!$isCodeHighlightNode(node) || nodeOffset === nodeTextContentSize) {
          node = node.getNextSibling();
          if (node === null || require("Lexical").$isLineBreakNode(node)) {
            return null;
          }
          if ($isCodeHighlightNode(node)) {
            nodeOffset = 0;
            nodeTextContent = node.getTextContent();
            nodeTextContentSize = node.getTextContentSize();
          }
        }
        if ($isCodeHighlightNode(node)) {
          if (nodeTextContent[nodeOffset] !== " ") {
            return {
              node: node,
              offset: nodeOffset,
            };
          }
          nodeOffset++;
        }
      }
    }
    function $getEndOfCodeInLine(anchor) {
      var lastNode = $getLastCodeNodeOfLine(anchor);
      if (!!require("Lexical").$isLineBreakNode(lastNode)) {
        formatDevErrorMessage("Unexpected lineBreakNode in getEndOfCodeInLine");
      }
      return lastNode;
    }

    function $plainifyCodeContent(text) {
      var out = [];
      require("Lexical").tokenizeRawText(text, {
        linebreak: function linebreak() {
          return out.push(require("Lexical").$createLineBreakNode());
        },
        tab: function tab() {
          return out.push(require("Lexical").$createTabNode());
        },
        text: function text(part) {
          return out.push($createCodeHighlightNode(part));
        },
      });
      return out;
    }

    function $copyNodeState(from, to) {
      var json = from.__state ? from.__state.toJSON() : {};

      var held = new Set();
      var own = to.getLatest().__state;
      if (own !== undefined) {
        var _own$getInternalState = own.getInternalState(),
          unknownState = _own$getInternalState[0],
          knownState = _own$getInternalState[1];
        for (var stateConfig of knownState.keys()) {
          held.add(stateConfig.key);
        }
        for (var key of Object.keys(unknownState || {})) {
          held.add(key);
        }
      }
      var state = require("Lexical").$getWritableNodeState(to);
      for (var _ref2 of Object.entries(json)) {
        var _key = _ref2[0];
        var value = _ref2[1];
        if (_key === require("Lexical").NODE_STATE_KEY) {
          for (var _ref4 of Object.entries(value)) {
            var nestedKey = _ref4[0];
            var nestedValue = _ref4[1];
            if (!held.has(nestedKey)) {
              state.updateFromUnknown(nestedKey, nestedValue);
            }
          }
        } else if (!held.has(_key)) {
          state.updateFromUnknown(_key, value);
        }
      }

      if (from.__state) {
        var sharedConfigMap = state.sharedNodeState.sharedConfigMap;
        for (var _ref6 of from.__state.getInternalState()[1]) {
          var config = _ref6[0];
          var _value = _ref6[1];
          if (
            held.has(config.key) ||
            config.isEqual(_value, config.defaultValue)
          ) {
            continue;
          }
          var registered = sharedConfigMap.get(config.key);
          if (registered === undefined || registered === config) {
            state.updateFromKnown(config, _value);
          }
        }
      }
    }

    function hasNodeState(node) {
      return (
        node.__state !== undefined &&
        Object.keys(node.__state.toJSON()).length > 0
      );
    }

    function nodeStateValues(node) {
      var json = node.__state ? node.__state.toJSON() : {};
      var flat = new Set();
      var values = new Map();
      for (var _ref8 of Object.entries(json)) {
        var key = _ref8[0];
        var value = _ref8[1];
        if (key === require("Lexical").NODE_STATE_KEY) {
          for (var _ref0 of Object.entries(value)) {
            var nestedKey = _ref0[0];
            var nestedValue = _ref0[1];
            values.set(nestedKey, JSON.stringify(nestedValue));
          }
        } else {
          flat.add(key);
          values.set(key, JSON.stringify(value));
        }
      }
      return {
        flat: flat,
        values: values,
      };
    }

    function $addsToCodeToken(prev, next) {
      var sameClass = next.constructor === prev.constructor;
      if (
        sameClass
          ? !hasNodeState(next)
          : prev.getType() !== _CodeHighlightNode.getType() ||
            !(next instanceof _CodeHighlightNode)
      ) {
        return false;
      }
      if (
        next.getFormat() !== prev.getFormat() ||
        next.getStyle() !== prev.getStyle() ||
        next.getDetail() !== prev.getDetail() ||
        next.getMode() !== prev.getMode()
      ) {
        return false;
      }
      var prevState = nodeStateValues(prev);
      var nextState = nodeStateValues(next);
      var adds = !sameClass;
      for (var key of nextState.values.keys()) {
        if (!prevState.values.has(key)) {
          adds = true;
        }
      }
      if (!adds) {
        return false;
      }
      for (var _ref10 of prevState.values) {
        var _key2 = _ref10[0];
        var value = _ref10[1];
        if (nextState.values.get(_key2) !== value) {
          return false;
        }
      }
      if (sameClass) {
        var prevJSON = prev.exportJSON();
        var nextJSON = next.exportJSON();
        for (var _key3 of new Set(
          [].concat(
            Array.from(Object.keys(prevJSON)),
            Array.from(Object.keys(nextJSON)),
          ),
        )) {
          if (
            _key3 !== "type" &&
            _key3 !== require("Lexical").NODE_STATE_KEY &&
            !prevState.flat.has(_key3) &&
            !nextState.flat.has(_key3) &&
            JSON.stringify(prevJSON[_key3]) !== JSON.stringify(nextJSON[_key3])
          ) {
            return false;
          }
        }
      }
      return true;
    }

    function $replaceCodeTokensAddedTo(prevNodes, nextNodes, from, to) {
      var replaced = false;
      var replace = function replace(prev, next) {
        if (
          $isCodeHighlightNode(prev) &&
          $isCodeHighlightNode(next) &&
          next !== prev &&
          $addsToCodeToken(prev, next)
        ) {
          prev.replace(next);
          replaced = true;
        }
      };
      for (var i = 0; i < from; i++) {
        replace(prevNodes[i], nextNodes[i]);
      }
      for (var _i = 1; _i <= prevNodes.length - to; _i++) {
        replace(
          prevNodes[prevNodes.length - _i],
          nextNodes[nextNodes.length - _i],
        );
      }
      return replaced;
    }

    function $keepCodeNodeState(prevNodes, nextNodes) {
      if (!prevNodes.some(hasNodeState)) {
        return nextNodes;
      }
      var spans = [];

      var breaks = new Map();
      var at = 0;
      for (var node of prevNodes) {
        var size = node.getTextContentSize();
        if (hasNodeState(node)) {
          if (
            require("Lexical").$isTabNode(node) ||
            require("Lexical").$isLineBreakNode(node)
          ) {
            breaks.set(at, node);
          } else if (size > 0 && require("Lexical").$isTextNode(node)) {
            spans.push({
              end: at + size,
              node: node,
              start: at,
            });
          }
        }
        at += size;
      }
      if (spans.length === 0 && breaks.size === 0) {
        return nextNodes;
      }
      var out = [];
      var next = 0;
      at = 0;
      for (var _node of nextNodes) {
        var _size = _node.getTextContentSize();
        var start = at;
        var end = at + _size;
        at = end;
        while (next < spans.length && spans[next].end <= start) {
          next++;
        }
        var prevBreak = breaks.get(start);
        if (
          prevBreak !== undefined &&
          ((require("Lexical").$isTabNode(_node) &&
            require("Lexical").$isTabNode(prevBreak)) ||
            (require("Lexical").$isLineBreakNode(_node) &&
              require("Lexical").$isLineBreakNode(prevBreak)))
        ) {
          $copyNodeState(prevBreak, _node);
          out.push(_node);
          continue;
        }
        if (
          !$isCodeHighlightNode(_node) ||
          next === spans.length ||
          spans[next].start >= end
        ) {
          out.push(_node);
          continue;
        }
        var text = _node.getTextContent();
        var pos = start;
        var k = next;
        while (pos < end) {
          var span = k < spans.length && spans[k].start < end ? spans[k] : null;
          var partEnd = end;
          var from = null;
          if (span !== null && pos < span.start) {
            partEnd = span.start;
          } else if (span !== null) {
            partEnd = Math.min(end, span.end);
            from = span.node;
          }
          var part = _node;
          if (partEnd - pos !== _size) {
            part = require("Lexical").$copyNode(_node, true);
            part.setTextContent(text.slice(pos - start, partEnd - start));
          }
          if (from !== null) {
            $copyNodeState(from, part);
            if (partEnd === span.end) {
              k++;
            }
          }
          out.push(part);
          pos = partEnd;
        }
      }
      return out;
    }

    function $outdentLeadingSpaces(node, tabSize, selection) {
      if (!Number.isInteger(tabSize) || tabSize <= 0) {
        return false;
      }
      var text = node.getTextContent();
      var leading = /^ +/.exec(text);
      if (!leading) {
        return false;
      }
      var stripCount = Math.min(tabSize, leading[0].length);
      var lineKey = node.getKey();
      var oldAnchorOffset =
        selection.anchor.key === lineKey && selection.anchor.type === "text"
          ? selection.anchor.offset
          : null;
      var oldFocusOffset =
        selection.focus.key === lineKey && selection.focus.type === "text"
          ? selection.focus.offset
          : null;
      node.spliceText(0, stripCount, "");
      if (oldAnchorOffset !== null) {
        selection.anchor.set(
          lineKey,
          Math.max(0, oldAnchorOffset - stripCount),
          "text",
        );
      }
      if (oldFocusOffset !== null) {
        selection.focus.set(
          lineKey,
          Math.max(0, oldFocusOffset - stripCount),
          "text",
        );
      }
      return true;
    }

    var LANGUAGE_DATA_ATTRIBUTE = "data-language";
    var THEME_DATA_ATTRIBUTE = "data-theme";

    function $normalizeCodeChildren(children) {
      var text = [];
      var previousWasBlock = false;
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        var isBlock = require("LexicalHtml").$isBlockLevel(child);
        if (i > 0 && (isBlock || previousWasBlock)) {
          text.push("\n");
        }
        text.push(child.getTextContent());
        previousWasBlock = isBlock;
      }
      return $plainifyCodeContent(text.join(""));
    }

    function isMonospaceElement(el) {
      return el.style.fontFamily.match("monospace") !== null;
    }
    function isMonospaceDescendant(node) {
      var parent = node.parentElement;
      while (parent !== null) {
        if (isMonospaceElement(parent)) {
          return true;
        }
        parent = parent.parentElement;
      }
      return false;
    }

    var GitHubCodeTableOverlayRules =
      (_require_LexicalHtml = require("LexicalHtml")).defineOverlayRules([
        {
          $import: function $import(ctx, el) {
            return ctx.$importChildren(el);
          },
          match: _require_LexicalHtml.sel.tag("tr", "td"),
          name: "@lexical/code/github-code-table/unwrap",
        },
      ]);
    var PreRule = {
      $import: function $import(ctx, el) {
        return [
          $createCodeNode(
            el.getAttribute(LANGUAGE_DATA_ATTRIBUTE),
            el.getAttribute(THEME_DATA_ATTRIBUTE),
          ).splice(0, 0, $normalizeCodeChildren(ctx.$importChildren(el))),
        ];
      },
      match: _require_LexicalHtml.sel.tag("pre"),
      name: "@lexical/code/pre",
    };

    var MultilineCodeRule = {
      $import: function $import(ctx, el, $next) {
        var text = el.textContent || "";
        var isMultiLine = /\r?\n/.test(text) || el.querySelector("br") !== null;
        if (!isMultiLine) {
          return $next();
        }
        return [
          $createCodeNode(
            el.getAttribute(LANGUAGE_DATA_ATTRIBUTE),
            el.getAttribute(THEME_DATA_ATTRIBUTE),
          ).splice(0, 0, $normalizeCodeChildren(ctx.$importChildren(el))),
        ];
      },
      match: _require_LexicalHtml.sel.tag("code"),
      name: "@lexical/code/code-multiline",
    };

    function isMonospacePreElement(el) {
      if (!require("Lexical").isHTMLElement(el)) {
        return false;
      }
      var ff = el.style.fontFamily;
      var ws = el.style.whiteSpace;
      return (
        typeof ff === "string" &&
        /monospace/i.test(ff) &&
        typeof ws === "string" &&
        ws.startsWith("pre")
      );
    }

    function splitMonospaceWrapperLines(el) {
      var hasBlockChild = false;
      var lines = [];
      var acc = "";
      var hasAcc = false;
      var flush = function flush() {
        if (hasAcc) {
          lines.push(acc);
          acc = "";
          hasAcc = false;
        }
      };
      for (var child of Array.from(el.childNodes)) {
        if (require("Lexical").isHTMLElement(child)) {
          if (child.tagName === "DIV") {
            flush();
            lines.push(child.textContent || "");
            hasBlockChild = true;
          } else if (child.tagName === "BR") {
            flush();
            lines.push("");
            hasBlockChild = true;
          } else {
            acc += child.textContent || "";
            hasAcc = true;
          }
        } else if (require("Lexical").isDOMTextNode(child)) {
          var t = child.textContent || "";
          if (t.length > 0) {
            acc += t;
            hasAcc = true;
          }
        }
      }
      flush();
      return hasBlockChild ? lines : null;
    }

    function looksLikeVscodePaste(root) {
      for (var child of Array.from(root.children)) {
        if (
          require("Lexical").isHTMLElement(child) &&
          isMonospacePreElement(child)
        ) {
          var lines = splitMonospaceWrapperLines(child);
          if (lines !== null) {
            return true;
          }
          var next = child.nextElementSibling;
          if (next && isMonospacePreElement(next)) {
            return true;
          }
          continue;
        }
        if (looksLikeVscodePaste(child)) {
          return true;
        }
      }
      return false;
    }

    var VscodeWrapperRule = {
      $import: function $import(_ctx, el, $next) {
        if (!isMonospacePreElement(el) || isMonospaceDescendant(el)) {
          return $next();
        }
        var lines = splitMonospaceWrapperLines(el);
        if (lines === null || lines.length === 0) {
          return $next();
        }
        return [
          $createCodeNode().splice(
            0,
            0,
            $plainifyCodeContent(lines.join("\n")),
          ),
        ];
      },
      match: _require_LexicalHtml.sel.tag("div"),
      name: "@lexical/code/vscode-wrapper",
    };

    var VscodeLineRunRule = {
      $import: function $import(_ctx, el, $next) {
        if (!isMonospacePreElement(el) || isMonospaceDescendant(el)) {
          return $next();
        }
        var prev = el.previousElementSibling;
        if (prev && isMonospacePreElement(prev)) {
          return [];
        }
        var lines = [];
        var cur = el;
        while (cur && isMonospacePreElement(cur)) {
          lines.push(cur.tagName === "BR" ? "" : cur.textContent || "");
          cur = cur.nextElementSibling;
        }
        if (lines.length < 2) {
          return $next();
        }
        return [
          $createCodeNode().splice(
            0,
            0,
            $plainifyCodeContent(lines.join("\n")),
          ),
        ];
      },
      match: _require_LexicalHtml.sel.tag("div", "br"),
      name: "@lexical/code/vscode-line-run",
    };
    var VscodeCodePasteOverlay = _require_LexicalHtml.defineOverlayRules([
      VscodeWrapperRule,
      VscodeLineRunRule,
    ]);

    var $installVscodeCodePasteOverlay =
      function $installVscodeCodePasteOverlay(dom, ctx, $next) {
        var root = require("Lexical").isDOMDocumentNode(dom) ? dom.body : dom;
        if (looksLikeVscodePaste(root)) {
          ctx.session.update(
            require("LexicalHtml").ImportOverlays,
            function (prev) {
              return [].concat(Array.from(prev), [VscodeCodePasteOverlay]);
            },
          );
        }
        $next();
      };

    var DivRule = {
      $import: function $import(ctx, el, $next) {
        if (isMonospaceElement(el)) {
          return [
            $createCodeNode().splice(
              0,
              0,
              $normalizeCodeChildren(ctx.$importChildren(el)),
            ),
          ];
        }
        return $next();
      },
      match: _require_LexicalHtml.sel.tag("div"),
      name: "@lexical/code/div",
    };

    var GitHubCodeTableRule = {
      $import: function $import(ctx, el) {
        return [
          $createCodeNode().splice(
            0,
            0,
            $normalizeCodeChildren(
              ctx.$importChildren(el, {
                rules: GitHubCodeTableOverlayRules,
              }),
            ),
          ),
        ];
      },
      match: _require_LexicalHtml.sel
        .tag("table")
        .classAll("js-file-line-container"),
      name: "@lexical/code/github-code-table",
    };

    var GitHubCodeCellByClassRule = {
      $import: function $import(ctx, el) {
        return ctx.$importChildren(el);
      },
      match: _require_LexicalHtml.sel.tag("td").classAll("js-file-line"),
      name: "@lexical/code/github-code-cell-by-class",
    };

    var CodeImportRules = [
      GitHubCodeTableRule,
      GitHubCodeCellByClassRule,
      MultilineCodeRule,
      PreRule,
      DivRule,
    ];

    var CodeExtension = {
      dependencies: [
        _require_LexicalHtml.CoreImportExtension,
        [
          _require_LexicalHtml.DOMImportExtension,
          {
            preprocess: [$installVscodeCodePasteOverlay],
            rules: CodeImportRules,
          },
        ],
      ],
      name: "LexicalCode",
      nodes: function nodes() {
        return [_CodeNode, _CodeHighlightNode];
      },
      register: function register(editor) {
        var _require_Lexical;
        return (_require_Lexical = require("Lexical")).mergeRegister(
          editor.registerCommand(
            _require_Lexical.KEY_ENTER_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                require("Lexical").$isRangeSelection(selection) &&
                $exitCodeNodeOnEnter(selection)
              ) {
                if (event !== null) {
                  event.preventDefault();
                }
                return true;
              }
              return false;
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),
          editor.registerNodeTransform(
            _require_Lexical.TabNode,
            function (node) {
              if (node.getFormat() !== 0 && $isCodeNode(node.getParent())) {
                node.setFormat(0);
              }
            },
          ),
        );
      },
    };

    function $updateCodeGutter(node) {
      var codeElement = require("Lexical")
        .$getEditor()
        .getElementByKey(node.getKey());
      if (codeElement === null) {
        return;
      }
      var children = node.getChildren();
      var childrenLength = children.length;

      if (childrenLength === codeElement.__cachedChildrenLength) {
        return;
      }

      codeElement.__cachedChildrenLength = childrenLength;
      var gutter = "1";
      var count = 1;
      for (var i = 0; i < childrenLength; i++) {
        if (require("Lexical").$isLineBreakNode(children[i])) {
          gutter += "\n" + ++count;
        }
      }
      codeElement.setAttribute("data-gutter", gutter);
    }

    function registerCodeGutter(editor) {
      if (editor._headless) {
        return function () {};
      }
      return editor.registerMutationListener(
        _CodeNode,
        function (mutations) {
          editor.read("latest", function () {
            for (var _ref12 of mutations) {
              var key = _ref12[0];
              var type = _ref12[1];
              if (type !== "destroyed") {
                var node = require("Lexical").$getNodeByKey(key);
                if (node !== null) {
                  $updateCodeGutter(node);
                }
              }
            }
          });
        },
        {
          skipInitialization: false,
        },
      );
    }

    function $isSelectionInCode(selection) {
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }
      var anchorNode = selection.anchor.getNode();
      var maybeAnchorCodeNode = $isCodeNode(anchorNode)
        ? anchorNode
        : anchorNode.getParent();
      var focusNode = selection.focus.getNode();
      var maybeFocusCodeNode = $isCodeNode(focusNode)
        ? focusNode
        : focusNode.getParent();
      return (
        $isCodeNode(maybeAnchorCodeNode) &&
        maybeAnchorCodeNode.is(maybeFocusCodeNode)
      );
    }

    function $getCodeLines(selection) {
      var nodes = selection.getNodes();
      var lines = [];
      if (nodes.length === 1 && $isCodeNode(nodes[0])) {
        return lines;
      }
      var lastLine = [];
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if (
          !(
            $isCodeHighlightNode(node) ||
            require("Lexical").$isTabNode(node) ||
            require("Lexical").$isLineBreakNode(node)
          )
        ) {
          formatDevErrorMessage(
            "Expected selection to be inside CodeBlock and consisting of CodeHighlightNode, TabNode and LineBreakNode",
          );
        }
        if (require("Lexical").$isLineBreakNode(node)) {
          if (lastLine.length > 0) {
            lines.push(lastLine);
            lastLine = [];
          }
        } else {
          lastLine.push(node);
        }
      }
      if (lastLine.length > 0) {
        var selectionEnd = selection.isBackward()
          ? selection.anchor
          : selection.focus;

        var lastPoint = require("Lexical").$createPoint(
          lastLine[0].getKey(),
          0,
          "text",
        );
        if (!selectionEnd.is(lastPoint)) {
          lines.push(lastLine);
        }
      }
      return lines;
    }
    function $handleTab(shiftKey) {
      var selection = require("Lexical").$getSelection();
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        !$isSelectionInCode(selection)
      ) {
        return null;
      }
      var indentOrOutdent = !shiftKey
        ? require("Lexical").INDENT_CONTENT_COMMAND
        : require("Lexical").OUTDENT_CONTENT_COMMAND;
      var tabOrOutdent = !shiftKey
        ? require("Lexical").INSERT_TAB_COMMAND
        : require("Lexical").OUTDENT_CONTENT_COMMAND;
      var anchor = selection.anchor;
      var focus = selection.focus;

      if (anchor.is(focus)) {
        return tabOrOutdent;
      }

      var codeLines = $getCodeLines(selection);
      if (codeLines.length !== 1) {
        return indentOrOutdent;
      }
      var codeLine = codeLines[0];
      var codeLineLength = codeLine.length;
      if (!(codeLineLength !== 0)) {
        formatDevErrorMessage("$getCodeLines only extracts non-empty lines");
      }
      var selectionFirst;
      var selectionLast;
      if (selection.isBackward()) {
        selectionFirst = focus;
        selectionLast = anchor;
      } else {
        selectionFirst = anchor;
        selectionLast = focus;
      }

      var firstOfLine = $getFirstCodeNodeOfLine(codeLine[0]);
      var lastOfLine = $getLastCodeNodeOfLine(codeLine[0]);
      var anchorOfLine = require("Lexical").$createPoint(
        firstOfLine.getKey(),
        0,
        "text",
      );
      var focusOfLine = require("Lexical").$createPoint(
        lastOfLine.getKey(),
        lastOfLine.getTextContentSize(),
        "text",
      );

      if (selectionFirst.isBefore(anchorOfLine)) {
        return indentOrOutdent;
      }

      if (focusOfLine.isBefore(selectionLast)) {
        return indentOrOutdent;
      }

      if (
        anchorOfLine.isBefore(selectionFirst) ||
        selectionLast.isBefore(focusOfLine)
      ) {
        return tabOrOutdent;
      }

      return indentOrOutdent;
    }

    function $outdentLineAtCaret(selection, tabSize) {
      var anchorNode = selection.anchor.getNode();

      if (
        !$isCodeHighlightNode(anchorNode) &&
        !require("Lexical").$isTabNode(anchorNode)
      ) {
        return;
      }
      var firstOfLine = $getFirstCodeNodeOfLine(anchorNode);
      if (require("Lexical").$isTabNode(firstOfLine)) {
        firstOfLine.remove();
      } else if (tabSize !== undefined && $isCodeHighlightNode(firstOfLine)) {
        $outdentLeadingSpaces(firstOfLine, tabSize, selection);
      }
    }
    function $handleMultilineIndent(type, tabSize) {
      var selection = require("Lexical").$getSelection();
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        !$isSelectionInCode(selection)
      ) {
        return false;
      }
      var codeLines = $getCodeLines(selection);
      var codeLinesLength = codeLines.length;

      if (codeLinesLength === 0 && selection.isCollapsed()) {
        if (type === require("Lexical").INDENT_CONTENT_COMMAND) {
          selection.insertNodes([require("Lexical").$createTabNode()]);
        } else {
          $outdentLineAtCaret(selection, tabSize);
        }
        return true;
      }

      if (
        codeLinesLength === 0 &&
        type === require("Lexical").INDENT_CONTENT_COMMAND &&
        selection.getTextContent() === "\n"
      ) {
        var tabNode = require("Lexical").$createTabNode();
        var lineBreakNode = require("Lexical").$createLineBreakNode();
        var direction = selection.isBackward() ? "previous" : "next";
        selection.insertNodes([tabNode, lineBreakNode]);
        require("Lexical").$setSelectionFromCaretRange(
          require("Lexical").$getCaretRangeInDirection(
            require("Lexical").$getCaretRange(
              require("Lexical").$getTextPointCaret(tabNode, "next", 0),
              require("Lexical").$normalizeCaret(
                require("Lexical").$getSiblingCaret(lineBreakNode, "next"),
              ),
            ),
            direction,
          ),
        );
        return true;
      }

      for (var i = 0; i < codeLinesLength; i++) {
        var line = codeLines[i];

        if (line.length > 0) {
          var firstOfLine = line[0];

          if (i === 0) {
            firstOfLine = $getFirstCodeNodeOfLine(firstOfLine);
          }
          if (type === require("Lexical").INDENT_CONTENT_COMMAND) {
            var _tabNode = require("Lexical").$createTabNode();
            firstOfLine.insertBefore(_tabNode);

            if (i === 0) {
              var anchorKey = selection.isBackward() ? "focus" : "anchor";
              var anchorLine = require("Lexical").$createPoint(
                firstOfLine.getKey(),
                0,
                "text",
              );
              if (selection[anchorKey].is(anchorLine)) {
                selection[anchorKey].set(_tabNode.getKey(), 0, "text");
              }
            }
          } else if (require("Lexical").$isTabNode(firstOfLine)) {
            firstOfLine.remove();
          } else if (
            tabSize !== undefined &&
            $isCodeHighlightNode(firstOfLine)
          ) {
            $outdentLeadingSpaces(firstOfLine, tabSize, selection);
          }
        }
      }
      return true;
    }
    function $handleShiftLines(type, event) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }

      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorOffset = anchor.offset;
      var focusOffset = focus.offset;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      var arrowIsUp = type === require("Lexical").KEY_ARROW_UP_COMMAND;

      if (
        !$isSelectionInCode(selection) ||
        !(
          $isCodeHighlightNode(anchorNode) ||
          require("Lexical").$isTabNode(anchorNode)
        ) ||
        !(
          $isCodeHighlightNode(focusNode) ||
          require("Lexical").$isTabNode(focusNode)
        )
      ) {
        return false;
      }
      if (!event.altKey) {
        if (selection.isCollapsed()) {
          var codeNode = anchorNode.getParentOrThrow();
          if (
            arrowIsUp &&
            anchorOffset === 0 &&
            anchorNode.getPreviousSibling() === null
          ) {
            var codeNodeSibling = codeNode.getPreviousSibling();
            if (codeNodeSibling === null) {
              codeNode.selectPrevious();
              event.preventDefault();
              return false;
            }
          } else if (
            !arrowIsUp &&
            anchorOffset === anchorNode.getTextContentSize() &&
            anchorNode.getNextSibling() === null
          ) {
            var _codeNodeSibling = codeNode.getNextSibling();
            if (_codeNodeSibling === null) {
              codeNode.selectNext();
              event.preventDefault();
              return false;
            }
          }
        }
        return false;
      }
      var start;
      var end;
      if (anchorNode.isBefore(focusNode)) {
        start = $getFirstCodeNodeOfLine(anchorNode);
        end = $getLastCodeNodeOfLine(focusNode);
      } else {
        start = $getFirstCodeNodeOfLine(focusNode);
        end = $getLastCodeNodeOfLine(anchorNode);
      }
      if (start == null || end == null) {
        return false;
      }
      var range = start.getNodesBetween(end);
      for (var i = 0; i < range.length; i++) {
        var node = range[i];
        if (
          !$isCodeHighlightNode(node) &&
          !require("Lexical").$isTabNode(node) &&
          !require("Lexical").$isLineBreakNode(node)
        ) {
          return false;
        }
      }

      event.preventDefault();
      event.stopPropagation();

      var linebreak = arrowIsUp
        ? start.getPreviousSibling()
        : end.getNextSibling();
      if (!require("Lexical").$isLineBreakNode(linebreak)) {
        return true;
      }
      var sibling = arrowIsUp
        ? linebreak.getPreviousSibling()
        : linebreak.getNextSibling();
      if (sibling == null) {
        return true;
      }

      var adjacentLineIsBlank = require("Lexical").$isLineBreakNode(sibling);
      var maybeInsertionPoint =
        !adjacentLineIsBlank &&
        ($isCodeHighlightNode(sibling) ||
          require("Lexical").$isTabNode(sibling))
          ? arrowIsUp
            ? $getFirstCodeNodeOfLine(sibling)
            : $getLastCodeNodeOfLine(sibling)
          : null;
      var insertionPoint =
        maybeInsertionPoint != null ? maybeInsertionPoint : sibling;
      linebreak.remove();
      range.forEach(function (node) {
        return node.remove();
      });
      if (adjacentLineIsBlank) {
        range.forEach(function (node) {
          insertionPoint.insertAfter(node);
          insertionPoint = node;
        });
        insertionPoint.insertAfter(linebreak);
      } else if (type === require("Lexical").KEY_ARROW_UP_COMMAND) {
        range.forEach(function (node) {
          return insertionPoint.insertBefore(node);
        });
        insertionPoint.insertBefore(linebreak);
      } else {
        insertionPoint.insertAfter(linebreak);
        insertionPoint = linebreak;
        range.forEach(function (node) {
          insertionPoint.insertAfter(node);
          insertionPoint = node;
        });
      }
      selection.setTextNodeRange(
        anchorNode,
        anchorOffset,
        focusNode,
        focusOffset,
      );
      return true;
    }
    function $handleMoveTo(type, event) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }
      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();
      var isMoveToStart = type === require("Lexical").MOVE_TO_START;

      if (
        !$isSelectionInCode(selection) ||
        !(
          $isCodeHighlightNode(anchorNode) ||
          require("Lexical").$isTabNode(anchorNode)
        ) ||
        !(
          $isCodeHighlightNode(focusNode) ||
          require("Lexical").$isTabNode(focusNode)
        )
      ) {
        return false;
      }
      var focusLineNode = focusNode;
      var direction = $getCodeLineDirection(focusLineNode);
      var moveToStart = direction === "rtl" ? !isMoveToStart : isMoveToStart;

      var originalAnchorKey = anchor.key;
      var originalAnchorOffset = anchor.offset;
      var originalAnchorType = anchor.type;
      if (moveToStart) {
        var start = $getStartOfCodeInLine(focusLineNode, focus.offset);
        if (start !== null) {
          var node = start.node,
            offset = start.offset;
          if (require("Lexical").$isLineBreakNode(node)) {
            node.selectNext(0, 0);
          } else {
            selection.setTextNodeRange(node, offset, node, offset);
          }
        } else {
          focusLineNode.getParentOrThrow().selectStart();
        }
      } else {
        var _node2 = $getEndOfCodeInLine(focusLineNode);
        _node2.select();
      }
      if (event.shiftKey) {
        selection.anchor.set(
          originalAnchorKey,
          originalAnchorOffset,
          originalAnchorType,
        );
      }
      event.preventDefault();
      event.stopPropagation();
      return true;
    }

    function registerCodeIndentation(editor, tabSize, escapeWithArrows) {
      return require("Lexical").mergeRegister.apply(
        require("Lexical"),

        Array.from(
          escapeWithArrows
            ? [
                editor.registerCommand(
                  require("Lexical").KEY_ARROW_DOWN_COMMAND,
                  function (event) {
                    return event.altKey
                      ? false
                      : require("LexicalUtils").$onEscapeDown(
                          $isCodeNode,
                          event,
                        );
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
                editor.registerCommand(
                  require("Lexical").KEY_ARROW_RIGHT_COMMAND,
                  function (event) {
                    return require("LexicalUtils").$onEscapeDown(
                      $isCodeNode,
                      event,
                    );
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
                editor.registerCommand(
                  require("Lexical").KEY_ARROW_UP_COMMAND,
                  function (event) {
                    return event.altKey
                      ? false
                      : require("LexicalUtils").$onEscapeUp($isCodeNode, event);
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
                editor.registerCommand(
                  require("Lexical").KEY_ARROW_LEFT_COMMAND,
                  function (event) {
                    return require("LexicalUtils").$onEscapeUp(
                      $isCodeNode,
                      event,
                    );
                  },
                  require("Lexical").COMMAND_PRIORITY_LOW,
                ),
              ]
            : [],
        ).concat([
          editor.registerCommand(
            require("Lexical").KEY_TAB_COMMAND,
            function (event) {
              var command = $handleTab(event.shiftKey);
              if (command === null) {
                return false;
              }
              event.preventDefault();
              editor.dispatchCommand(command);
              return true;
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").INSERT_TAB_COMMAND,
            function () {
              var selection = require("Lexical").$getSelection();
              if (!$isSelectionInCode(selection)) {
                return false;
              }
              require("Lexical").$insertNodes([
                require("Lexical").$createTabNode(),
              ]);
              return true;
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").INDENT_CONTENT_COMMAND,
            function () {
              return $handleMultilineIndent(
                require("Lexical").INDENT_CONTENT_COMMAND,
              );
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").OUTDENT_CONTENT_COMMAND,
            function () {
              return $handleMultilineIndent(
                require("Lexical").OUTDENT_CONTENT_COMMAND,
                tabSize,
              );
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").KEY_ARROW_UP_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var anchor = selection.anchor;
              var anchorNode = anchor.getNode();
              if (!$isSelectionInCode(selection)) {
                return false;
              }

              var parent = anchorNode.getParent();
              if (
                selection.isCollapsed() &&
                anchor.offset === 0 &&
                anchorNode.getPreviousSibling() === null &&
                $isCodeNode(parent) &&
                parent.getPreviousSibling() === null
              ) {
                event.preventDefault();
                return true;
              }
              return $handleShiftLines(
                require("Lexical").KEY_ARROW_UP_COMMAND,
                event,
              );
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").KEY_ARROW_DOWN_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var anchor = selection.anchor;
              var anchorNode = anchor.getNode();
              if (!$isSelectionInCode(selection)) {
                return false;
              }

              if (
                selection.isCollapsed() &&
                anchor.offset === anchorNode.getTextContentSize() &&
                anchorNode.getNextSibling() === null &&
                $isCodeNode(anchorNode.getParentOrThrow()) &&
                anchorNode.getParentOrThrow().getNextSibling() === null
              ) {
                event.preventDefault();
                return true;
              }
              return $handleShiftLines(
                require("Lexical").KEY_ARROW_DOWN_COMMAND,
                event,
              );
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").MOVE_TO_START,
            function (event) {
              return $handleMoveTo(require("Lexical").MOVE_TO_START, event);
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            require("Lexical").MOVE_TO_END,
            function (event) {
              return $handleMoveTo(require("Lexical").MOVE_TO_END, event);
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          ),
        ]),
      );
    }

    var CodeIndentExtension = {
      build: function build(editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: false,
        escapeWithArrows: false,
        tabSize: undefined,
      },
      dependencies: [CodeExtension],
      name: "@lexical/code-indent",
      register: function register(editor, config, state) {
        var stores = state.getOutput();
        return require("LexicalExtensionSignals").effect(function () {
          if (stores.disabled.value) {
            return;
          }
          return registerCodeIndentation(
            editor,
            stores.tabSize.value,
            stores.escapeWithArrows.value,
          );
        });
      },
    };

    exports.$createCodeHighlightNode = $createCodeHighlightNode;
    exports.$createCodeNode = $createCodeNode;
    exports.$getCodeLineDirection = $getCodeLineDirection;
    exports.$getEndOfCodeInLine = $getEndOfCodeInLine;
    exports.$getFirstCodeNodeOfLine = $getFirstCodeNodeOfLine;
    exports.$getLastCodeNodeOfLine = $getLastCodeNodeOfLine;
    exports.$getStartOfCodeInLine = $getStartOfCodeInLine;
    exports.$isCodeHighlightNode = $isCodeHighlightNode;
    exports.$isCodeNode = $isCodeNode;
    exports.$keepCodeNodeState = $keepCodeNodeState;
    exports.$outdentLeadingSpaces = $outdentLeadingSpaces;
    exports.$plainifyCodeContent = $plainifyCodeContent;
    exports.$replaceCodeTokensAddedTo = $replaceCodeTokensAddedTo;
    exports.CodeExtension = CodeExtension;
    exports.CodeHighlightNode = _CodeHighlightNode;
    exports.CodeImportRules = CodeImportRules;
    exports.CodeIndentExtension = CodeIndentExtension;
    exports.CodeNode = _CodeNode;
    exports.DEFAULT_CODE_LANGUAGE = DEFAULT_CODE_LANGUAGE;
    exports.getDefaultCodeLanguage = getDefaultCodeLanguage;
    exports.registerCodeGutter = registerCodeGutter;
    exports.registerCodeIndentation = registerCodeIndentation;
  },
  null,
);

__d(
  "LexicalRichText.dev",
  [
    "Lexical",
    "LexicalA11y",
    "LexicalClipboard",
    "LexicalDragon",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionNormalizeInlineElementsExtension",
    "LexicalExtensionNormalizeTripleClickSelectionExtension",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalSelection",
    "LexicalUtils",
  ],
  function $module_LexicalRichText_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _require_LexicalHtml;
    var _require_Lexical;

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

    function afterCloneHeadingNode(node, prevNode) {
      node.__tag = prevNode.__tag;
    }

    var GENERATED_HEADING = function GENERATED_HEADING(fields) {
      var HEADING_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var HEADING_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var HEADING_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportHeadingNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          tag: node.__tag,
          direction: node.__dir,
          format: HEADING_FORMAT_GETTER[node.__format],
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

      function exportCompactHeadingNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var tag = node.__tag;
        if (tag !== undefined && tag !== "h1") {
          json.tag = tag;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = HEADING_FORMAT_GETTER[node.__format];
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

      function updateHeadingNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in HEADING_FORMAT_SETTER
            ? HEADING_FORMAT_SETTER[format]
            : HEADING_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var tag = json.tag;
        node.__tag =
          tag === "h1" ||
          tag === "h2" ||
          tag === "h3" ||
          tag === "h4" ||
          tag === "h5" ||
          tag === "h6"
            ? tag
            : "h1";
        return node;
      }
      return {
        exportJSON: exportHeadingNode,
        exportCompactJSON: exportCompactHeadingNode,
        updateFromJSON: updateHeadingNode,
        afterCloneFrom: afterCloneHeadingNode,
      };
    };

    var GENERATED_QUOTE = function GENERATED_QUOTE(fields) {
      var QUOTE_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var QUOTE_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var QUOTE_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportQuoteNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          direction: node.__dir,
          format: QUOTE_FORMAT_GETTER[node.__format],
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

      function exportCompactQuoteNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = QUOTE_FORMAT_GETTER[node.__format];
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

      function updateQuoteNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in QUOTE_FORMAT_SETTER
            ? QUOTE_FORMAT_SETTER[format]
            : QUOTE_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        return node;
      }
      return {
        exportJSON: exportQuoteNode,
        exportCompactJSON: exportCompactQuoteNode,
        updateFromJSON: updateQuoteNode,
      };
    };

    function $readHeadingTag(key) {
      var node = require("Lexical").$getNodeByKey(key);
      return $isHeadingNode(node) ? node.getTag() : null;
    }

    var HeadingAnnounceExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        created: "Heading level %s",
        destroyed: "Heading level %s removed",
        disabled: false,
      },
      dependencies: [require("LexicalA11y").AriaLiveRegionExtension],
      name: "@lexical/rich-text/HeadingAnnounce",
      register: function register(editor, _config, state) {
        var _state$getOutput = state.getOutput(),
          created = _state$getOutput.created,
          destroyed = _state$getOutput.destroyed,
          disabled = _state$getOutput.disabled;
        var announce = state.getDependency(
          require("LexicalA11y").AriaLiveRegionExtension,
        ).output.announce;

        return require("LexicalExtensionSignals").effect(function () {
          return disabled.value
            ? undefined
            : editor.registerMutationListener(
                _HeadingNode,
                function (nodes, _ref) {
                  var prevEditorState = _ref.prevEditorState;

                  var createdTag = null;
                  var destroyedTag = null;
                  var _loop = function _loop() {
                    var key = _ref3[0];
                    var mutation = _ref3[1];
                    if (mutation === "created" && createdTag === null) {
                      createdTag = editor.read("latest", function () {
                        return $readHeadingTag(key);
                      });
                    } else if (
                      mutation === "destroyed" &&
                      destroyedTag === null
                    ) {
                      destroyedTag = editor.read(prevEditorState, function () {
                        return $readHeadingTag(key);
                      });
                    }
                  };
                  for (var _ref3 of nodes) {
                    _loop();
                  }
                  if (createdTag !== null) {
                    announce(created.peek().replace("%s", createdTag.slice(1)));
                  } else if (destroyedTag !== null) {
                    announce(
                      destroyed.peek().replace("%s", destroyedTag.slice(1)),
                    );
                  }
                },
                {
                  skipInitialization: true,
                },
              );
        });
      },
    };

    function isGoogleDocsTitleSpan(node) {
      return (
        require("Lexical").isHTMLElement(node) &&
        node.nodeName === "SPAN" &&
        node.style.fontSize === "26pt"
      );
    }
    var HeadingRule = {
      $import: function $import(ctx, el) {
        var tag = el.nodeName.toLowerCase();
        var node = $createHeadingNode(tag);
        require("Lexical").setNodeIndentFromDOM(el, node);
        require("Lexical").$setFormatFromDOM(node, el);
        require("Lexical").$setDirectionFromDOM(node, el);
        return [node.splice(0, 0, ctx.$importChildren(el))];
      },
      match: (_require_LexicalHtml = require("LexicalHtml")).sel.tag(
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
      ),
      name: "@lexical/rich-text/heading",
    };

    function $importQuote(ctx, el, node) {
      require("Lexical").$setFormatFromDOM(node, el);
      require("Lexical").setNodeIndentFromDOM(el, node);
      require("Lexical").$setDirectionFromDOM(node, el);
      return [
        node.splice(
          0,
          0,
          ctx.$importChildren(
            el,
            node.isShadowRoot()
              ? {
                  schema: require("LexicalHtml").BlockSchema,
                }
              : undefined,
          ),
        ),
      ];
    }
    var QuoteRule = {
      $import: function $import(ctx, el) {
        return $importQuote(ctx, el, $createQuoteNode());
      },
      match: _require_LexicalHtml.sel.tag("blockquote"),
      name: "@lexical/rich-text/blockquote",
    };

    var ShadowRootQuoteRule = {
      $import: function $import(ctx, el) {
        return $importQuote(
          ctx,
          el,
          $createQuoteNode({
            shadowRoot: true,
          }),
        );
      },
      match: _require_LexicalHtml.sel.tag("blockquote"),
      name: "@lexical/rich-text/blockquote-shadow-root",
    };

    var QuoteContainerRule = {
      $import: function $import(ctx, el) {
        return $importQuote(ctx, el, $createQuoteContainerNode());
      },
      match: _require_LexicalHtml.sel.tag("blockquote"),
      name: "@lexical/rich-text/blockquote-container",
    };

    var GoogleDocsTitleParagraphRule = {
      $import: function $import(ctx, el, $next) {
        var first = el.firstChild;
        if (first && isGoogleDocsTitleSpan(first)) {
          return ctx.$importChildren(el);
        }
        return $next();
      },
      match: _require_LexicalHtml.sel.tag("p"),
      name: "@lexical/rich-text/google-docs-title-p",
    };
    var GoogleDocsTitleSpanRule = {
      $import: function $import(ctx, el, $next) {
        return el.style.fontSize !== "26pt"
          ? $next()
          : [$createHeadingNode("h1").splice(0, 0, ctx.$importChildren(el))];
      },
      match: _require_LexicalHtml.sel.tag("span"),
      name: "@lexical/rich-text/google-docs-title-span",
    };

    var RichTextImportRules = [
      HeadingRule,
      QuoteRule,
      GoogleDocsTitleParagraphRule,
      GoogleDocsTitleSpanRule,
    ];

    var DEFAULT_RICH_TEXT_CONFIG = {
      escapeFormatTriggers: {
        capitalize: {
          enter: true,
          space: true,
          tab: true,
        },
        lowercase: {
          enter: true,
          space: true,
          tab: true,
        },
        uppercase: {
          enter: true,
          space: true,
          tab: true,
        },
      },
      shouldHandlePasteAsFiles: defaultShouldHandlePasteAsFiles,
    };
    function mergeTriggerConfig(config, override) {
      if (!config || override === null) {
        return override;
      }
      return require("Lexical").shallowMergeConfig(config, override);
    }
    function mergeEscapeFormatTriggers(config, overrides) {
      var merged = require("Lexical").shallowMergeConfig(config, overrides);
      for (var k of Object.keys(overrides)) {
        merged[k] = mergeTriggerConfig(config[k], overrides[k]);
      }
      return merged;
    }
    function mergeRichTextConfig(config, overrides) {
      var merged = require("Lexical").shallowMergeConfig(config, overrides);
      if (overrides.escapeFormatTriggers) {
        merged.escapeFormatTriggers = mergeEscapeFormatTriggers(
          config.escapeFormatTriggers,
          overrides.escapeFormatTriggers,
        );
      }
      return merged;
    }
    var RichTextExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: DEFAULT_RICH_TEXT_CONFIG,
      conflictsWith: ["LexicalPlainText"],
      dependencies: [
        HeadingAnnounceExtension,
        require("LexicalDragon").DragonExtension,
        require("LexicalExtensionNormalizeInlineElementsExtension")
          .NormalizeInlineElementsExtension,
        require("LexicalExtensionNormalizeTripleClickSelectionExtension")
          .NormalizeTripleClickSelectionExtension,

        _require_LexicalHtml.CoreImportExtension,
        [
          _require_LexicalHtml.DOMImportExtension,
          {
            rules: RichTextImportRules,
          },
        ],
      ],
      mergeConfig: mergeRichTextConfig,
      name: "LexicalRichText",
      nodes: function nodes() {
        return [_HeadingNode, _QuoteNode2];
      },
      register: function register(editor, _config, state) {
        return require("LexicalExtensionSignals").effect(function () {
          var _state$getOutput2 = state.getOutput(),
            escapeFormatTriggers = _state$getOutput2.escapeFormatTriggers,
            shouldHandlePasteAsFiles =
              _state$getOutput2.shouldHandlePasteAsFiles;
          return registerRichText(
            editor,
            escapeFormatTriggers,
            shouldHandlePasteAsFiles,
          );
        });
      },
    };

    var QuoteContainerExtension = {
      dependencies: [RichTextExtension],
      name: "@lexical/rich-text/QuoteContainer",
      nodes: function nodes() {
        return [_QuoteContainerNode];
      },
    };

    var QuoteContainerReplacementExtension = {
      dependencies: [QuoteContainerExtension],
      name: "@lexical/rich-text/QuoteContainerReplacement",
      nodes: function nodes() {
        return [
          {
            replace: _QuoteNode2,
            with: function _with() {
              return $createQuoteContainerNode();
            },
            withKlass: _QuoteContainerNode,
          },
        ];
      },
    };

    var DRAG_DROP_PASTE = (_require_Lexical = require("Lexical")).createCommand(
      "DRAG_DROP_PASTE_FILE",
    );

    var quoteShadowRootState = _require_Lexical.createState("shadowRoot", {
      parse: _require_Lexical.booleanValue(),
    });
    var _QuoteNode2 = (function (_Lexical$ElementNode) {
      function QuoteNode() {
        return _Lexical$ElementNode.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(QuoteNode, _Lexical$ElementNode);
      var _proto = QuoteNode.prototype;
      _proto.$config = function $config() {
        return this.config("quote", {
          children: "inline",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_QUOTE,
          importDOM: {
            blockquote: function blockquote() {
              return {
                conversion: $convertBlockquoteElement,
                priority: 0,
              };
            },
          },
          stateConfigs: [
            {
              flat: true,
              stateConfig: quoteShadowRootState,
            },
          ],
        });
      };
      _proto.isShadowRoot = function isShadowRoot() {
        return require("Lexical").$getState(this, quoteShadowRootState);
      };
      _proto.setIsShadowRoot = function setIsShadowRoot(isShadowRoot) {
        return require("Lexical").$setState(
          this,
          quoteShadowRootState,
          isShadowRoot,
        );
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical")
          .$getDocument()
          .createElement("blockquote");
        require("Lexical").addClassNamesToElement(element, config.theme.quote);
        return element;
      };
      _proto.updateDOM = function updateDOM(prevNode, dom, config) {
        return false;
      };
      _proto.exportDOM = function exportDOM(editor) {
        var _Lexical$ElementNode$ =
            _Lexical$ElementNode.prototype.exportDOM.call(this, editor),
          element = _Lexical$ElementNode$.element;
        if (require("Lexical").isHTMLElement(element)) {
          if (this.isEmpty()) {
            element.append(
              require("Lexical").$getDocument().createElement("br"),
            );
          }
          var formatType = this.getFormatType();
          if (formatType) {
            element.style.textAlign = formatType;
          }
          var direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
        }
        return {
          element: element,
        };
      };
      QuoteNode.importJSON = function importJSON(serializedNode) {
        return $createQuoteNode().updateFromJSON(serializedNode);
      };
      _proto.insertNewAfter = function insertNewAfter(
        rangeSelection,
        restoreSelection,
      ) {
        var newBlock = require("Lexical").$createParagraphNode();
        newBlock.setTextFormat(rangeSelection.format);
        newBlock.setTextStyle(rangeSelection.style);
        var direction = this.getDirection();
        newBlock.setDirection(direction);
        newBlock.setFormat(this.getFormatType());
        newBlock.setStyle(this.getStyle());
        this.insertAfter(newBlock, restoreSelection);
        return newBlock;
      };
      _proto.collapseAtStart = function collapseAtStart() {
        if (this.isShadowRoot()) {
          for (var child of this.getChildren()) {
            this.insertBefore(child);
          }
          this.remove();
          return true;
        }
        var paragraph = require("Lexical").$createParagraphNode();
        var children = this.getChildren();
        children.forEach(function (child) {
          return paragraph.append(child);
        });
        this.replace(paragraph);
        return true;
      };
      _proto.canMergeWhenEmpty = function canMergeWhenEmpty() {
        return true;
      };
      return QuoteNode;
    })(_require_Lexical.ElementNode);

    function $createQuoteNode(options) {
      var node = require("Lexical").$applyNodeReplacement(new _QuoteNode2());
      return options && options.shadowRoot ? node.setIsShadowRoot(true) : node;
    }
    function $isQuoteNode(node) {
      return node instanceof _QuoteNode2;
    }

    function $normalizeQuoteContainer(node) {
      if (require("Lexical").$getState(node, quoteShadowRootState)) {
        require("Lexical").$setState(node, quoteShadowRootState, false);
      }
      if (node.isEmpty()) {
        node.append(require("Lexical").$createParagraphNode());
      }
    }
    var _QuoteContainerNode = (function (_QuoteNode) {
      function QuoteContainerNode() {
        return _QuoteNode.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(QuoteContainerNode, _QuoteNode);
      var _proto2 = QuoteContainerNode.prototype;
      _proto2.$config = function $config() {
        return this.config("quote-container", {
          $transform: $normalizeQuoteContainer,
          children: "block",
          extends: _QuoteNode2,
        });
      };
      _proto2.isShadowRoot = function isShadowRoot() {
        return true;
      };
      _proto2.setIsShadowRoot = function setIsShadowRoot(_isShadowRoot) {
        return this;
      };
      _proto2.updateFromJSON = function updateFromJSON(serializedNode) {
        var node = _QuoteNode.prototype.updateFromJSON.call(
          this,
          serializedNode,
        );
        return require("Lexical").$getState(node, quoteShadowRootState)
          ? require("Lexical").$setState(node, quoteShadowRootState, false)
          : node;
      };
      return QuoteContainerNode;
    })(_QuoteNode2);

    function $createQuoteContainerNode() {
      return require("Lexical").$create(_QuoteContainerNode);
    }

    function $isQuoteContainerNode(node) {
      return node instanceof _QuoteContainerNode;
    }

    var headingNodeSchema = _require_Lexical.nodeSchema()({
      tag: _require_Lexical.withField(
        _require_Lexical.enumValue(["h1", "h2", "h3", "h4", "h5", "h6"]),
        {
          field: "__tag",
        },
      ),
    });
    var _HeadingNode = (function (_Lexical$ElementNode2) {
      function HeadingNode(tag, key) {
        var _this;
        if (tag === void 0) {
          tag = "h1";
        }
        _this = _Lexical$ElementNode2.call(this, key) || this;
        _this.__tag = tag;
        return _this;
      }
      babelHelpers.inheritsLoose(HeadingNode, _Lexical$ElementNode2);
      var _proto3 = HeadingNode.prototype;
      _proto3.$config = function $config() {
        return this.config("heading", {
          children: "inline",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_HEADING,
          importDOM: {
            h1: function h1() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            h2: function h2() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            h3: function h3() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            h4: function h4() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            h5: function h5() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            h6: function h6() {
              return { conversion: $convertHeadingElement, priority: 0 };
            },
            p: function p(node) {
              var paragraph = node;
              var firstChild = paragraph.firstChild;
              if (firstChild !== null && isGoogleDocsTitle(firstChild)) {
                return {
                  conversion: function conversion() {
                    return { node: null };
                  },
                  priority: 3,
                };
              }
              return null;
            },
            span: function span(node) {
              if (isGoogleDocsTitle(node)) {
                return {
                  conversion: function conversion() {
                    return { node: $createHeadingNode("h1") };
                  },
                  priority: 3,
                };
              }
              return null;
            },
          },
          json: headingNodeSchema,
        });
      };
      _proto3.getTag = function getTag() {
        return this.getLatest().__tag;
      };
      _proto3.setTag = function setTag(tag) {
        var self = this.getWritable();
        self.__tag = tag;
        return self;
      };
      _proto3.createDOM = function createDOM(config) {
        var tag = this.__tag;
        var element = require("Lexical").$getDocument().createElement(tag);
        var theme = config.theme;
        var classNames = theme.heading;
        if (classNames !== undefined) {
          var className = classNames[tag];
          require("Lexical").addClassNamesToElement(element, className);
        }
        return element;
      };
      _proto3.updateDOM = function updateDOM(prevNode, dom, config) {
        return prevNode.__tag !== this.__tag;
      };
      _proto3.exportDOM = function exportDOM(editor) {
        var _Lexical$ElementNode3 =
            _Lexical$ElementNode2.prototype.exportDOM.call(this, editor),
          element = _Lexical$ElementNode3.element;
        if (require("Lexical").isHTMLElement(element)) {
          if (this.isEmpty()) {
            element.append(
              require("Lexical").$getDocument().createElement("br"),
            );
          }
          var formatType = this.getFormatType();
          if (formatType) {
            element.style.textAlign = formatType;
          }
          var direction = this.getDirection();
          if (direction) {
            element.dir = direction;
          }
        }
        return {
          element: element,
        };
      };
      _proto3.insertNewAfter = function insertNewAfter(
        selection,
        restoreSelection,
      ) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        var lastDesc = this.getLastDescendant();
        var isAtEnd =
          !lastDesc ||
          (selection &&
            require("LexicalUtils").$isAtEndOfNode(selection.anchor, this));
        var isAtStart =
          selection &&
          require("LexicalUtils").$isAtStartOfNode(selection.anchor, this);
        var newElement =
          isAtEnd || !selection
            ? require("Lexical").$createParagraphNode()
            : $createHeadingNode(this.getTag())
                .setFormat(this.getFormatType())
                .setStyle(this.getStyle());
        var direction = this.getDirection();
        newElement.setDirection(direction);
        this.insertAfter(newElement, restoreSelection);
        if (isAtStart && !this.isEmpty()) {
          var paragraph = require("Lexical").$createParagraphNode();
          paragraph.select();
          this.replace(paragraph, true);
        }
        return newElement;
      };
      _proto3.collapseAtStart = function collapseAtStart() {
        if (this.isEmpty()) {
          var paragraph = require("Lexical").$createParagraphNode();
          var children = this.getChildren();
          children.forEach(function (child) {
            return paragraph.append(child);
          });
          this.replace(paragraph);
        }
        return true;
      };
      _proto3.extractWithChild = function extractWithChild() {
        return true;
      };
      return HeadingNode;
    })(_require_Lexical.ElementNode);

    function isGoogleDocsTitle(domNode) {
      if (domNode.nodeName.toLowerCase() === "span") {
        return domNode.style.fontSize === "26pt";
      }
      return false;
    }
    function $convertHeadingElement(element) {
      var nodeName = element.nodeName.toLowerCase();
      var node = null;
      if (
        nodeName === "h1" ||
        nodeName === "h2" ||
        nodeName === "h3" ||
        nodeName === "h4" ||
        nodeName === "h5" ||
        nodeName === "h6"
      ) {
        node = $createHeadingNode(nodeName);
        require("Lexical").setNodeIndentFromDOM(element, node);
        require("Lexical").$setFormatFromDOM(node, element);
        require("Lexical").$setDirectionFromDOM(node, element);
      }
      return {
        node: node,
      };
    }
    function $convertBlockquoteElement(element) {
      var node = $createQuoteNode();
      require("Lexical").$setFormatFromDOM(node, element);
      require("Lexical").setNodeIndentFromDOM(element, node);
      require("Lexical").$setDirectionFromDOM(node, element);
      return {
        node: node,
      };
    }
    function $createHeadingNode(headingTag) {
      if (headingTag === void 0) {
        headingTag = "h1";
      }
      return require("Lexical").$applyNodeReplacement(
        new _HeadingNode(headingTag),
      );
    }
    function $isHeadingNode(node) {
      return node instanceof _HeadingNode;
    }
    function onPasteForRichText(event, editor) {
      event.preventDefault();
      editor.update(
        function () {
          var selection = require("Lexical").$getSelection();
          var clipboardData =
            require("LexicalUtils").objectKlassEquals(event, InputEvent) ||
            require("LexicalUtils").objectKlassEquals(event, KeyboardEvent)
              ? null
              : event.clipboardData;
          if (clipboardData != null && selection !== null) {
            require("LexicalClipboard").$insertDataTransferForRichText(
              clipboardData,
              selection,
              editor,
            );
          }
        },
        {
          tag: require("Lexical").PASTE_TAG,
        },
      );
    }
    async function onCutForRichText(event, editor) {
      editor.update(
        function () {
          var selection = require("Lexical").$getSelection();
          if (
            require("Lexical").$isRangeSelection(selection) &&
            !selection.isCollapsed()
          ) {
            require("Lexical").INTERNAL_$expandSelectionToWholeDocument(
              selection,
            );
          }
        },
        {
          discrete: true,
          tag: require("Lexical").CUT_TAG,
        },
      );
      await require("LexicalClipboard").copyToClipboard(
        editor,
        require("LexicalUtils").objectKlassEquals(event, ClipboardEvent)
          ? event
          : null,
      );
      editor.update(
        function () {
          var selection = require("Lexical").$getSelection();
          if (require("Lexical").$isRangeSelection(selection)) {
            selection.removeText();
          } else if (require("Lexical").$isNodeSelection(selection)) {
            selection.getNodes().forEach(function (node) {
              return node.remove();
            });
          }
        },
        {
          tag: require("Lexical").CUT_TAG,
        },
      );
    }
    function $isTargetWithinDecorator(target) {
      return (
        require("Lexical").$isDecoratorNode(
          require("Lexical").$getNearestNodeFromDOMNode(target),
        ) &&
        !(
          require("Lexical").isHTMLElement(target) &&
          target.hasAttribute("data-lexical-slot")
        )
      );
    }

    function $selectAfterBlockDecorator(selection) {
      var nodes = selection.getNodes();
      if (
        nodes.length !== 1 ||
        !require("Lexical").$isDecoratorNode(nodes[0]) ||
        nodes[0].isInline()
      ) {
        return false;
      }
      var next = nodes[0].getNextSibling();
      if (
        require("Lexical").$isElementNode(next) &&
        !next.isInline() &&
        next.isEmpty() &&
        next.canBeEmpty()
      ) {
        next.select();
      } else {
        var paragraph = require("Lexical").$createParagraphNode();
        nodes[0].insertAfter(paragraph);
        paragraph.select();
      }
      return true;
    }
    function $isSelectionAtEndOfRoot(selection) {
      var focus = selection.focus;
      return (
        focus.key === "root" &&
        focus.offset === require("Lexical").$getRoot().getChildrenSize()
      );
    }
    function $isSelectionAtStartOfRoot(selection) {
      var focus = selection.focus;
      return focus.key === "root" && focus.offset === 0;
    }

    function $isBlockCursorAtRootEdge(selection, direction) {
      if (!selection.isCollapsed()) {
        return false;
      }
      var isNext = direction === "next";
      if (
        !(isNext
          ? $isSelectionAtEndOfRoot(selection)
          : $isSelectionAtStartOfRoot(selection))
      ) {
        return false;
      }
      var offset = selection.focus.offset;
      return require("Lexical").$needsBlockCursorBeside(
        require("Lexical")
          .$getRoot()
          .getChildAtIndex(isNext ? offset - 1 : offset),
      );
    }
    function $isSelectionCollapsedAtFrontOfIndentedBlock(selection) {
      if (!selection.isCollapsed()) {
        return false;
      }
      var anchor = selection.anchor;
      if (anchor.offset !== 0) {
        return false;
      }
      var anchorNode = anchor.getNode();
      if (require("Lexical").$isRootNode(anchorNode)) {
        return false;
      }
      var element =
        require("LexicalUtils").$getNearestBlockElementAncestorOrThrow(
          anchorNode,
        );
      return (
        element.getIndent() > 0 &&
        (element.is(anchorNode) || anchorNode.is(element.getFirstDescendant()))
      );
    }

    function $escapeFormatsForTrigger(selection, trigger, direction, config) {
      var isBoundary = false;
      var anchorNode = null;
      if (selection.isCollapsed() && selection.anchor.type === "text") {
        var node = selection.anchor.getNode();
        if (require("Lexical").$isTextNode(node)) {
          anchorNode = node;
          var offset = selection.anchor.offset;
          var atEnd =
            offset === node.getTextContentSize() &&
            node.getNextSibling() === null;
          var atStart = offset === 0 && node.getPreviousSibling() === null;
          isBoundary =
            (direction === "end" && atEnd) ||
            (direction === "start" && atStart) ||
            (direction === "both" && (atEnd || atStart));
        }
      }
      var didEscapeBoundary = false;
      for (var _ref5 of Object.entries(config)) {
        var formatKey = _ref5[0];
        var triggers = _ref5[1];
        if (triggers == null || !triggers[trigger]) {
          continue;
        }
        var format = formatKey;
        if (triggers.onlyAtBoundary) {
          if (
            !isBoundary ||
            !anchorNode ||
            !require("Lexical").$isTextNode(anchorNode) ||
            !anchorNode.hasFormat(format)
          ) {
            continue;
          }
          didEscapeBoundary = true;
        }
        if (selection.hasFormat(format)) {
          selection.toggleFormat(format);
        }
      }
      if (didEscapeBoundary) {
        selection.setStyle("");
      }
    }
    var DEFAULT_ESCAPE_FORMAT_TRIGGERS = {
      capitalize: {
        enter: true,
        space: true,
        tab: true,
      },
      lowercase: {
        enter: true,
        space: true,
        tab: true,
      },
      uppercase: {
        enter: true,
        space: true,
        tab: true,
      },
    };
    function $tryEnterFromBlockCursor(selection, direction) {
      if (!selection.isCollapsed() || selection.anchor.type !== "element") {
        return false;
      }
      var caret = require("Lexical").$caretFromPoint(
        selection.anchor,
        direction,
      );
      var child = caret.getNodeAtCaret();
      if (require("Lexical").$isShadowRootNode(child) && !child.isInline()) {
        var _require_Lexical;
        (_require_Lexical = require("Lexical")).$setSelectionFromCaretRange(
          _require_Lexical.$getCollapsedCaretRange(
            _require_Lexical.$normalizeCaret(
              _require_Lexical.$getChildCaret(child, direction),
            ),
          ),
        );
        return true;
      }
      return false;
    }
    function $tryBlockCursorShadowRootNavigation(selection, direction) {
      return (
        $tryExitShadowRootToBlockCursor(selection, direction) ||
        $tryEnterFromBlockCursor(selection, direction)
      );
    }
    function $tryExitShadowRootToBlockCursor(selection, direction) {
      if (!selection.isCollapsed()) {
        return false;
      }
      var focusCaret = require("Lexical").$caretFromPoint(
        selection.focus,
        direction,
      );

      var shadowRoot = require("Lexical").$findMatchingParent(
        focusCaret.origin,
        require("Lexical").$isShadowRootNode,
      );
      if (!shadowRoot) {
        return false;
      }

      var focusNode = selection.focus.getNode();
      if (
        !shadowRoot.is(focusNode) &&
        !require("Lexical").$hasAncestor(focusNode, shadowRoot)
      ) {
        return false;
      }

      var textRange = require("Lexical").$getCaretRange(
        focusCaret,
        require("Lexical").$getSiblingCaret(shadowRoot, direction),
      );

      if (
        textRange.getTextSlices().some(function (slice) {
          return slice && slice.getTextContentSize() > 0;
        })
      ) {
        return false;
      }

      var range = require("Lexical").$getCaretRange(
        textRange.anchor.getSiblingCaret(),
        textRange.focus,
      );

      var prevOrigin = range.anchor.origin;
      for (var caret of range) {
        if (
          !(
            require("Lexical").$isSiblingCaret(caret) &&
            caret.origin.is(prevOrigin.getParent())
          )
        ) {
          return false;
        }
        prevOrigin = caret.origin;
      }

      var prevShadow = shadowRoot;
      for (var _caret of require("Lexical").$extendCaretToRange(
        require("Lexical").$getSiblingCaret(shadowRoot, direction),
      )) {
        if (_caret.origin.is(prevShadow.getParent())) {
          if (!require("Lexical").$isShadowRootNode(_caret.origin)) {
            break;
          }
          prevShadow = _caret.origin;
          continue;
        }
        if (require("Lexical").$needsBlockCursorBeside(_caret.origin)) {
          var sr = require("Lexical").$getSiblingCaret(prevShadow, direction);
          require("Lexical").$setSelectionFromCaretRange(
            require("Lexical").$getCaretRange(sr, sr),
          );
          return true;
        }
        break;
      }
      return false;
    }
    function $isSelectableBlockDecorator(node) {
      return (
        require("Lexical").$isDecoratorNode(node) &&
        !node.isInline() &&
        !node.isIsolated() &&
        node.isKeyboardSelectable()
      );
    }
    function $selectNode(key) {
      var nodeSelection = require("Lexical").$createNodeSelection();
      nodeSelection.add(key);
      require("Lexical").$setSelection(nodeSelection);
    }
    function $tryDecoratorLineNavigation(selection, isBackward) {
      if (!selection.isCollapsed()) {
        return false;
      }
      var focus = selection.focus;
      var focusNode = focus.getNode();
      var direction = isBackward ? "previous" : "next";
      var focusCaret = require("Lexical").$caretFromPoint(focus, direction);
      if (
        focus.type === "element" &&
        require("Lexical").$isElementNode(focusNode) &&
        require("Lexical").$isRootOrShadowRoot(focusNode)
      ) {
        var adjacentChild = focusCaret.getNodeAtCaret();
        if (
          adjacentChild !== null &&
          $isSelectableBlockDecorator(adjacentChild)
        ) {
          $selectNode(adjacentChild.__key);
          return true;
        }
        return false;
      }
      var topBlock = require("Lexical").$findMatchingParent(
        require("Lexical").$isElementNode(focusNode)
          ? focusNode
          : focusNode.getParentOrThrow(),
        function (n) {
          return (
            require("Lexical").$isElementNode(n) &&
            !n.isInline() &&
            require("Lexical").$isRootOrShadowRoot(n.getParent())
          );
        },
      );
      if (topBlock === null) {
        return false;
      }
      var adjacentSibling = require("Lexical")
        .$getSiblingCaret(topBlock, direction)
        .getNodeAtCaret();
      if (
        adjacentSibling === null ||
        !$isSelectableBlockDecorator(adjacentSibling)
      ) {
        return false;
      }

      if (topBlock.getTextContentSize() === 0) {
        $selectNode(adjacentSibling.__key);
        return true;
      }
      var rootElement = require("Lexical").$getEditor().getRootElement();
      if (rootElement === null) {
        return false;
      }
      var domSelection = require("Lexical").getDOMSelection(
        rootElement.ownerDocument.defaultView,
      );
      if (domSelection === null || domSelection.rangeCount === 0) {
        return false;
      }
      var savedAnchorNode = domSelection.anchorNode;
      var savedAnchorOffset = domSelection.anchorOffset;
      var savedFocusNode = domSelection.focusNode;
      var savedFocusOffset = domSelection.focusOffset;
      domSelection.modify("move", isBackward ? "backward" : "forward", "line");
      var newAnchorNode = domSelection.anchorNode;
      var newAnchorOffset = domSelection.anchorOffset;
      if (newAnchorNode === null) {
        restoreDOMSelection(
          domSelection,
          savedAnchorNode,
          savedAnchorOffset,
          savedFocusNode,
          savedFocusOffset,
        );
        return false;
      }
      var movedNode =
        require("Lexical").$getNearestNodeFromDOMNode(newAnchorNode);
      restoreDOMSelection(
        domSelection,
        savedAnchorNode,
        savedAnchorOffset,
        savedFocusNode,
        savedFocusOffset,
      );
      if (movedNode === null) {
        return false;
      }

      var didNotMove =
        newAnchorNode === savedAnchorNode &&
        newAnchorOffset === savedAnchorOffset;
      if (didNotMove) {
        $selectNode(adjacentSibling.__key);
        return true;
      }
      var stillInSameBlock =
        movedNode.is(topBlock) ||
        require("Lexical").$hasAncestor(movedNode, topBlock);
      if (stillInSameBlock) {
        return false;
      }
      $selectNode(adjacentSibling.__key);
      return true;
    }
    function restoreDOMSelection(
      domSelection,
      anchorNode,
      anchorOffset,
      focusNode,
      focusOffset,
    ) {
      if (anchorNode !== null && focusNode !== null) {
        domSelection.setBaseAndExtent(
          anchorNode,
          anchorOffset,
          focusNode,
          focusOffset,
        );
      }
    }
    function $tryInlineGridLineNavigation(selection, isBackward) {
      if (!selection.isCollapsed()) {
        return false;
      }
      var focusNode = selection.focus.getNode();
      var parentBlock = require("Lexical").$findMatchingParent(
        require("Lexical").$isElementNode(focusNode)
          ? focusNode
          : focusNode.getParentOrThrow(),
        function (n) {
          return require("Lexical").$isElementNode(n) && !n.isInline();
        },
      );
      if (parentBlock === null) {
        return false;
      }
      var editor = require("Lexical").$getEditor();
      var rootElement = editor.getRootElement();
      if (rootElement === null) {
        return false;
      }
      var win = rootElement.ownerDocument.defaultView;
      if (win === null) {
        return false;
      }
      var hasGrid = false;
      for (var child of parentBlock.getChildren()) {
        if (require("Lexical").$isElementNode(child) && child.isInline()) {
          var dom = editor.getElementByKey(child.getKey());
          if (dom !== null) {
            var d = win.getComputedStyle(dom).display;
            if (d === "inline-grid" || d === "inline-flex") {
              hasGrid = true;
              break;
            }
          }
        }
      }
      if (!hasGrid) {
        return false;
      }
      var direction = isBackward ? "previous" : "next";
      var siblingBlock = require("Lexical")
        .$getSiblingCaret(parentBlock, direction)
        .getNodeAtCaret();
      if (
        siblingBlock === null ||
        !require("Lexical").$isElementNode(siblingBlock)
      ) {
        if (isBackward) {
          var first = parentBlock.getFirstDescendant();
          if (require("Lexical").$isTextNode(first)) {
            first.select(0, 0);
          } else {
            parentBlock.select(0, 0);
          }
        } else {
          var last = parentBlock.getLastDescendant();
          if (require("Lexical").$isTextNode(last)) {
            var len = last.getTextContentSize();
            last.select(len, len);
          } else {
            var count = parentBlock.getChildrenSize();
            parentBlock.select(count, count);
          }
        }
        return true;
      }
      var siblingDOM = editor.getElementByKey(siblingBlock.getKey());
      if (siblingDOM === null) {
        return false;
      }
      var domSelection = require("Lexical").getDOMSelection(win);
      if (domSelection === null || domSelection.rangeCount === 0) {
        return false;
      }
      var curRange = domSelection.getRangeAt(0).cloneRange();
      curRange.collapse(true);
      var curRect = curRange.getBoundingClientRect();
      var sibRect = siblingDOM.getBoundingClientRect();
      var targetY = sibRect.top + sibRect.height / 2;
      if (curRect.height > 0) {
        var hit = require("LexicalClipboard").caretFromPoint(
          curRect.left,
          targetY,
          rootElement,
        );
        if (hit !== null && siblingDOM.contains(hit.node)) {
          var hitRange = rootElement.ownerDocument.createRange();
          hitRange.setStart(hit.node, hit.offset);
          hitRange.collapse(true);
          selection.applyDOMRange(hitRange);
          selection.dirty = true;
          return true;
        }
      }
      var targetDesc = isBackward
        ? siblingBlock.getLastDescendant()
        : siblingBlock.getFirstDescendant();
      if (require("Lexical").$isTextNode(targetDesc)) {
        var offset = isBackward ? targetDesc.getTextContentSize() : 0;
        targetDesc.select(offset, offset);
      } else {
        var childCount = siblingBlock.getChildrenSize();
        siblingBlock.select(
          isBackward ? childCount : 0,
          isBackward ? childCount : 0,
        );
      }
      return true;
    }
    function $exitNodeSelectionToward(node, direction) {
      var caret = require("Lexical").$getSiblingCaret(node, direction);
      var sibling = caret.getAdjacentCaret();
      if (
        sibling !== null &&
        require("Lexical").$isElementNode(sibling.origin) &&
        !sibling.origin.isInline() &&
        sibling.origin.isShadowRoot()
      ) {
        require("Lexical").$setSelectionFromCaretRange(
          require("Lexical").$getCollapsedCaretRange(caret),
        );
      } else if (direction === "next") {
        node.selectNext(0, 0);
      } else {
        node.selectPrevious();
      }
    }

    function $convertContiguousNodeSelection(selection, direction) {
      var carets = selection
        .getNodes()
        .map(function (node) {
          return require("Lexical").$getSiblingCaret(node, "next");
        })
        .sort(require("Lexical").$comparePointCaretNext);

      var firstCaret = carets[0];
      var lastCaret = carets[carets.length - 1];
      if (!firstCaret || !lastCaret) {
        return false;
      }

      for (var i = 0; i < carets.length - 1; i++) {
        if (!carets[i + 1].origin.is(carets[i].getNodeAtCaret())) {
          return false;
        }
      }
      require("Lexical").$setSelectionFromCaretRange(
        require("Lexical").$getCaretRangeInDirection(
          require("Lexical").$getCaretRange(
            require("Lexical").$rewindSiblingCaret(firstCaret),
            lastCaret,
          ),
          direction,
        ),
      );

      require("Lexical").$flushSyncAfterUpdate();
      return true;
    }

    function $promoteNodeSelectionToBlockEdge(selection, isBackward, event) {
      var _Lexical$$findMatchin;
      event.preventDefault();
      event.stopPropagation();
      var nodes = selection.getNodes();
      if (nodes.length === 0) {
        return true;
      }
      var sorted = nodes
        .map(function (node) {
          return require("Lexical").$getSiblingCaret(node, "next");
        })
        .sort(require("Lexical").$comparePointCaretNext);
      var targetNode = (isBackward ? sorted[0] : sorted[sorted.length - 1])
        .origin;
      var block =
        (_Lexical$$findMatchin = require("Lexical").$findMatchingParent(
          targetNode,
          function (n) {
            return (
              n !== targetNode &&
              require("Lexical").$isElementNode(n) &&
              !n.isInline()
            );
          },
        )) != null
          ? _Lexical$$findMatchin
          : require("Lexical").$getRoot();
      var offset = isBackward ? 0 : block.getChildrenSize();
      block.select(offset, offset);
      return true;
    }

    function defaultShouldHandlePasteAsFiles(files, hasTextContent) {
      return files.length > 0 && !hasTextContent;
    }
    function registerRichText(
      editor,
      escapeFormatTriggers,
      shouldHandlePasteAsFiles,
    ) {
      if (escapeFormatTriggers === void 0) {
        escapeFormatTriggers = require("LexicalExtensionSignals").signal(
          DEFAULT_ESCAPE_FORMAT_TRIGGERS,
        );
      }
      if (shouldHandlePasteAsFiles === void 0) {
        shouldHandlePasteAsFiles = require("LexicalExtensionSignals").signal(
          defaultShouldHandlePasteAsFiles,
        );
      }
      var $insertTextAfterBlockDecorator =
        function $insertTextAfterBlockDecorator(event) {
          var selection = require("Lexical").$getSelection();

          if (
            require("Lexical").$isNodeSelection(selection) &&
            !event.defaultPrevented &&
            event.key.length === 1 &&
            !event.metaKey &&
            ((!event.ctrlKey &&
              (!event.altKey || require("Lexical").IS_APPLE)) ||
              event.getModifierState("AltGraph")) &&
            !require("Lexical").$isEventFromEmbeddedInput(event) &&
            !$isTargetWithinDecorator(
              require("Lexical").getComposedEventTarget(event),
            ) &&
            $selectAfterBlockDecorator(selection)
          ) {
            event.preventDefault();
            editor.dispatchCommand(
              require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
              event.key,
            );
            return true;
          }
          return false;
        };
      var removeListener = require("Lexical").mergeRegister(
        editor.registerCommand(
          require("Lexical").CLICK_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              var eventTarget = event.target;
              if (require("Lexical").isHTMLElement(eventTarget)) {
                for (var node of selection.getNodes()) {
                  var dom = editor.getElementByKey(node.getKey());
                  if (dom !== null && dom.contains(eventTarget)) {
                    return false;
                  }
                }
              }
              selection.clear();
              return true;
            }
            if (require("Lexical").$isRangeSelection(selection)) {
              $escapeFormatsForTrigger(
                selection,
                "click",
                "both",
                escapeFormatTriggers.peek(),
              );
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DELETE_CHARACTER_COMMAND,
          function (isBackward) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isRangeSelection(selection)) {
              selection.deleteCharacter(isBackward);
              return true;
            } else if (require("Lexical").$isNodeSelection(selection)) {
              selection.deleteNodes();
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DELETE_WORD_COMMAND,
          function (isBackward) {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            selection.deleteWord(isBackward);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DELETE_LINE_COMMAND,
          function (isBackward) {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            selection.deleteLine(isBackward);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
          function (eventOrText) {
            var selection = require("Lexical").$getSelection();
            if (typeof eventOrText === "string") {
              if (selection !== null) {
                selection.insertText(eventOrText);
              }
            } else {
              if (selection === null) {
                return false;
              }
              var dataTransfer = eventOrText.dataTransfer;
              if (dataTransfer != null) {
                require("LexicalClipboard").$insertDataTransferForRichText(
                  dataTransfer,
                  selection,
                  editor,
                );
              } else if (require("Lexical").$isRangeSelection(selection)) {
                var data = eventOrText.data;
                if (data) {
                  selection.insertText(data);
                }
                return true;
              }
            }
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").REMOVE_TEXT_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            selection.removeText();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").FORMAT_TEXT_COMMAND,
          function (format) {
            var selection = require("Lexical").$getSelection();
            if (
              !require("Lexical").$isRangeSelection(selection) &&
              !require("Lexical").$isNodeSelection(selection)
            ) {
              return false;
            }
            require("Lexical").$formatText(selection, format);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").SET_TEXT_FORMAT_COMMAND,
          function (formats) {
            var selection = require("Lexical").$getSelection();
            if (
              !require("Lexical").$isRangeSelection(selection) &&
              !require("Lexical").$isNodeSelection(selection)
            ) {
              return false;
            }
            require("Lexical").$setTextFormat(selection, formats);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").FORMAT_ELEMENT_COMMAND,
          function (format) {
            var selection = require("Lexical").$getSelection();
            if (
              !require("Lexical").$isRangeSelection(selection) &&
              !require("Lexical").$isNodeSelection(selection)
            ) {
              return false;
            }
            var nodes = selection.getNodes();
            for (var node of nodes) {
              var element = require("Lexical").$findMatchingParent(
                node,
                function (parentNode) {
                  return (
                    require("Lexical").$isElementNode(parentNode) &&
                    !parentNode.isInline()
                  );
                },
              );
              if (element !== null) {
                element.setFormat(format);
              }
            }
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").BEFORE_INPUT_COMMAND,
          function (event, fromEditor) {
            if (fromEditor !== editor) {
              return false;
            }
            var selection = require("Lexical").$getSelection();
            if (
              require("Lexical").$isNodeSelection(selection) &&
              event.inputType === "insertText"
            ) {
              $selectAfterBlockDecorator(selection);
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_DOWN_COMMAND,

          function (event) {
            return event.key !== " " && $insertTextAfterBlockDecorator(event);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").INSERT_LINE_BREAK_COMMAND,
          function (selectStart) {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            selection.insertLineBreak(selectStart);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").INSERT_PARAGRAPH_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            selection.insertParagraph();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").INSERT_TAB_COMMAND,
          function () {
            var tabNode = require("Lexical").$createTabNode();
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isRangeSelection(selection)) {
              tabNode.setFormat(selection.format);
              tabNode.setStyle(selection.style);
            }
            require("Lexical").$insertNodes([tabNode]);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").INDENT_CONTENT_COMMAND,
          function () {
            return require("LexicalUtils").$handleIndentAndOutdent(
              function (block) {
                var indent = block.getIndent();
                block.setIndent(indent + 1);
              },
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").OUTDENT_CONTENT_COMMAND,
          function () {
            return require("LexicalUtils").$handleIndentAndOutdent(
              function (block) {
                var indent = block.getIndent();
                if (indent > 0) {
                  block.setIndent(Math.max(0, indent - 1));
                }
              },
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_UP_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              var nodes = selection.getNodes();
              if (nodes.length > 0) {
                if (
                  event.shiftKey &&
                  $convertContiguousNodeSelection(selection, "previous")
                ) {
                  selection = require("Lexical").$getSelection();
                } else {
                  event.preventDefault();
                  $exitNodeSelectionToward(nodes[0], "previous");
                  return true;
                }
              }
            }
            if (require("Lexical").$isRangeSelection(selection)) {
              if ($isSelectionAtStartOfRoot(selection)) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryBlockCursorShadowRootNavigation(selection, "previous")
              ) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryDecoratorLineNavigation(selection, true)
              ) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryInlineGridLineNavigation(selection, true)
              ) {
                event.preventDefault();
                return true;
              }
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_DOWN_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              var nodes = selection.getNodes();
              if (nodes.length > 0) {
                if (
                  event.shiftKey &&
                  $convertContiguousNodeSelection(selection, "next")
                ) {
                  selection = require("Lexical").$getSelection();
                } else {
                  event.preventDefault();
                  $exitNodeSelectionToward(nodes[0], "next");
                  return true;
                }
              }
            }
            if (require("Lexical").$isRangeSelection(selection)) {
              if ($isSelectionAtEndOfRoot(selection)) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryBlockCursorShadowRootNavigation(selection, "next")
              ) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryDecoratorLineNavigation(selection, false)
              ) {
                event.preventDefault();
                return true;
              }
              if (
                !event.shiftKey &&
                $tryInlineGridLineNavigation(selection, false)
              ) {
                event.preventDefault();
                return true;
              }
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_LEFT_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              var nodes = selection.getNodes();
              if (nodes.length > 0) {
                var direction = require("LexicalSelection").$isParentRTL(
                  nodes[0],
                )
                  ? "next"
                  : "previous";
                if (
                  event.shiftKey &&
                  $convertContiguousNodeSelection(selection, direction)
                ) {
                  selection = require("Lexical").$getSelection();
                } else {
                  event.preventDefault();
                  $exitNodeSelectionToward(nodes[0], direction);
                  return true;
                }
              }
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            var leftDirection = require("LexicalSelection").$isParentRTL(
              selection.anchor.getNode(),
            )
              ? "next"
              : "previous";
            if ($isBlockCursorAtRootEdge(selection, leftDirection)) {
              event.preventDefault();
              return true;
            }
            if (
              !event.shiftKey &&
              $tryBlockCursorShadowRootNavigation(selection, leftDirection)
            ) {
              event.preventDefault();
              return true;
            }
            if (!event.shiftKey) {
              $escapeFormatsForTrigger(
                selection,
                "arrow",
                "start",
                escapeFormatTriggers.peek(),
              );
            }
            if (
              require("LexicalSelection").$shouldOverrideDefaultCharacterSelection(
                selection,
                true,
              )
            ) {
              var isHoldingShift = event.shiftKey;
              event.preventDefault();
              require("LexicalSelection").$moveCharacter(
                selection,
                isHoldingShift,
                true,
              );
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_RIGHT_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              var nodes = selection.getNodes();
              if (nodes.length > 0) {
                var direction = require("LexicalSelection").$isParentRTL(
                  nodes[0],
                )
                  ? "previous"
                  : "next";
                if (
                  event.shiftKey &&
                  $convertContiguousNodeSelection(selection, direction)
                ) {
                  selection = require("Lexical").$getSelection();
                } else {
                  event.preventDefault();
                  $exitNodeSelectionToward(nodes[0], direction);
                  return true;
                }
              }
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            var rightDirection = require("LexicalSelection").$isParentRTL(
              selection.anchor.getNode(),
            )
              ? "previous"
              : "next";
            if ($isBlockCursorAtRootEdge(selection, rightDirection)) {
              event.preventDefault();
              return true;
            }
            if (
              !event.shiftKey &&
              $tryBlockCursorShadowRootNavigation(selection, rightDirection)
            ) {
              event.preventDefault();
              return true;
            }
            if (!event.shiftKey) {
              $escapeFormatsForTrigger(
                selection,
                "arrow",
                "end",
                escapeFormatTriggers.peek(),
              );
            }
            if (
              require("LexicalSelection").$shouldOverrideDefaultCharacterSelection(
                selection,
                false,
              )
            ) {
              var isHoldingShift = event.shiftKey;
              event.preventDefault();
              require("LexicalSelection").$moveCharacter(
                selection,
                isHoldingShift,
                false,
              );
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_BACKSPACE_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();

            if (!require("Lexical").$isNodeSelection(selection)) {
              if ($isTargetWithinDecorator(event.target)) {
                return false;
              }
            }
            if (require("Lexical").$isRangeSelection(selection)) {
              if ($isSelectionCollapsedAtFrontOfIndentedBlock(selection)) {
                event.preventDefault();
                return editor.dispatchCommand(
                  require("Lexical").OUTDENT_CONTENT_COMMAND,
                );
              }

              if (
                require("Lexical").IS_IOS &&
                require("Lexical").CAN_USE_BEFORE_INPUT
              ) {
                return false;
              }
            } else if (!require("Lexical").$isNodeSelection(selection)) {
              return false;
            }
            event.preventDefault();
            return editor.dispatchCommand(
              require("Lexical").DELETE_CHARACTER_COMMAND,
              true,
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_DELETE_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();

            if (!require("Lexical").$isNodeSelection(selection)) {
              if ($isTargetWithinDecorator(event.target)) {
                return false;
              }
            }
            if (
              !(
                require("Lexical").$isRangeSelection(selection) ||
                require("Lexical").$isNodeSelection(selection)
              )
            ) {
              return false;
            }
            event.preventDefault();
            return editor.dispatchCommand(
              require("Lexical").DELETE_CHARACTER_COMMAND,
              false,
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ENTER_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();

            if (require("Lexical").$isNodeSelection(selection)) {
              var nodes = selection.getNodes();
              if (
                nodes.length === 1 &&
                require("Lexical").$isDecoratorNode(nodes[0]) &&
                !nodes[0].isInline()
              ) {
                selection = nodes[0].selectNext();
              }
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            $escapeFormatsForTrigger(
              selection,
              "enter",
              "both",
              escapeFormatTriggers.peek(),
            );
            if (event !== null) {
              if (
                (require("Lexical").IS_IOS ||
                  require("Lexical").IS_SAFARI ||
                  require("Lexical").IS_APPLE_WEBKIT) &&
                require("Lexical").CAN_USE_BEFORE_INPUT
              ) {
                return false;
              }
              event.preventDefault();
              if (event.shiftKey) {
                return editor.dispatchCommand(
                  require("Lexical").INSERT_LINE_BREAK_COMMAND,
                  false,
                );
              }
            }
            return editor.dispatchCommand(
              require("Lexical").INSERT_PARAGRAPH_COMMAND,
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ESCAPE_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            editor.blur();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DROP_COMMAND,
          function (event) {
            var _LexicalUtils$eventFi =
                require("LexicalUtils").eventFiles(event),
              files = _LexicalUtils$eventFi[1];
            if (files.length > 0) {
              var x = event.clientX;
              var y = event.clientY;
              var eventRange = require("LexicalClipboard").caretFromPoint(
                x,
                y,
                editor.getRootElement(),
              );
              if (eventRange !== null) {
                var domOffset = eventRange.offset,
                  domNode = eventRange.node;
                var node =
                  require("Lexical").$getNearestNodeFromDOMNode(domNode);
                if (node !== null) {
                  var selection = require("Lexical").$createRangeSelection();
                  if (require("Lexical").$isTextNode(node)) {
                    selection.anchor.set(node.getKey(), domOffset, "text");
                    selection.focus.set(node.getKey(), domOffset, "text");
                  } else {
                    var parentKey = node.getParentOrThrow().getKey();
                    var offset = node.getIndexWithinParent() + 1;
                    selection.anchor.set(parentKey, offset, "element");
                    selection.focus.set(parentKey, offset, "element");
                  }
                  var normalizedSelection =
                    require("Lexical").$normalizeSelection__EXPERIMENTAL(
                      selection,
                    );
                  require("Lexical").$setSelection(normalizedSelection);
                }
              }

              var handled = editor.dispatchCommand(DRAG_DROP_PASTE, files);

              if (
                !handled &&
                require("Lexical").IS_IOS &&
                files.every(function (file) {
                  return file.type === "text/plain";
                })
              ) {
                return false;
              }
              event.preventDefault();
              return true;
            }
            return require("LexicalClipboard").$handleRichTextDrop(
              event,
              editor,
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DRAGSTART_COMMAND,
          function (event) {
            var _LexicalUtils$eventFi2 =
                require("LexicalUtils").eventFiles(event),
              isFileTransfer = _LexicalUtils$eventFi2[0];
            var selection = require("Lexical").$getSelection();
            if (
              isFileTransfer &&
              !require("Lexical").$isRangeSelection(selection)
            ) {
              return false;
            }
            if (
              require("Lexical").$isRangeSelection(selection) &&
              !selection.isCollapsed() &&
              event.dataTransfer !== null
            ) {
              require("LexicalClipboard").setLexicalClipboardDataTransfer(
                event.dataTransfer,
                require("LexicalClipboard").$getClipboardDataFromSelection(
                  selection,
                ),
              );

              require("LexicalClipboard").$writeDragSourceToDataTransfer(
                event.dataTransfer,
                editor,
              );
            }
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").DRAGOVER_COMMAND,
          function (event) {
            var _LexicalUtils$eventFi3 =
                require("LexicalUtils").eventFiles(event),
              isFileTransfer = _LexicalUtils$eventFi3[0];
            var selection = require("Lexical").$getSelection();
            if (
              isFileTransfer &&
              !require("Lexical").$isRangeSelection(selection)
            ) {
              return false;
            }

            var x = event.clientX;
            var y = event.clientY;
            var eventRange = require("LexicalClipboard").caretFromPoint(
              x,
              y,
              editor.getRootElement(),
            );
            if (eventRange !== null) {
              var node = require("Lexical").$getNearestNodeFromDOMNode(
                eventRange.node,
              );
              if (require("Lexical").$isDecoratorNode(node)) {
                event.preventDefault();
              }
            }
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").SELECT_ALL_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            require("Lexical").$selectAll(
              require("Lexical").$isRangeSelection(selection) &&
                require("Lexical").$getSlotFrame(selection.anchor.getNode()) !==
                  null
                ? selection
                : null,
            );
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").COPY_COMMAND,
          function (event) {
            if (require("Lexical").$isEventFromEmbeddedInput(event)) {
              return false;
            }
            require("LexicalClipboard").copyToClipboard(
              editor,
              require("LexicalUtils").objectKlassEquals(event, ClipboardEvent)
                ? event
                : null,
            );
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").CUT_COMMAND,
          function (event) {
            if (require("Lexical").$isEventFromEmbeddedInput(event)) {
              return false;
            }
            onCutForRichText(event, editor);
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").PASTE_COMMAND,
          function (event) {
            var _LexicalUtils$eventFi4 =
                require("LexicalUtils").eventFiles(event),
              files = _LexicalUtils$eventFi4[1],
              hasTextContent = _LexicalUtils$eventFi4[2];
            if (
              shouldHandlePasteAsFiles.peek()(files, hasTextContent) &&
              editor.dispatchCommand(DRAG_DROP_PASTE, files)
            ) {
              return true;
            }

            if (require("Lexical").$isEventFromEmbeddedInput(event)) {
              return false;
            }
            var selection = require("Lexical").$getSelection();
            if (selection !== null) {
              onPasteForRichText(event, editor);
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_SPACE_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isRangeSelection(selection)) {
              $escapeFormatsForTrigger(
                selection,
                "space",
                "both",
                escapeFormatTriggers.peek(),
              );
            }
            return $insertTextAfterBlockDecorator(event);
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").KEY_TAB_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isRangeSelection(selection)) {
              $escapeFormatsForTrigger(
                selection,
                "tab",
                "both",
                escapeFormatTriggers.peek(),
              );
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").MOVE_TO_END,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              return $promoteNodeSelectionToBlockEdge(selection, false, event);
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            var anchor = selection.anchor;
            if (anchor.type !== "element" || anchor.offset !== 0) {
              return false;
            }
            var element = anchor.getNode();
            if (!require("Lexical").$isElementNode(element)) {
              return false;
            }
            var firstChild = element.getFirstChild();
            if (
              !require("Lexical").$isDecoratorNode(firstChild) ||
              !firstChild.isInline()
            ) {
              return false;
            }

            var elementKey = element.getKey();
            var ending = element.selectEnd();
            if (event.shiftKey) {
              ending.anchor.set(elementKey, 0, "element");
            }
            event.preventDefault();
            event.stopPropagation();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").MOVE_TO_START,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (require("Lexical").$isNodeSelection(selection)) {
              return $promoteNodeSelectionToBlockEdge(selection, true, event);
            }
            if (!require("Lexical").$isRangeSelection(selection)) {
              return false;
            }
            var anchor = selection.anchor,
              focus = selection.focus;
            var focusBlock = require("Lexical").$findMatchingParent(
              focus.getNode(),
              function (node) {
                return (
                  require("Lexical").$isElementNode(node) && !node.isInline()
                );
              },
            );
            if (focusBlock === null) {
              return false;
            }
            var firstChild = focusBlock.getFirstChild();
            if (
              !require("Lexical").$isDecoratorNode(firstChild) ||
              !firstChild.isInline()
            ) {
              return false;
            }

            var anchorBlock = require("Lexical").$findMatchingParent(
              anchor.getNode(),
              function (node) {
                return (
                  require("Lexical").$isElementNode(node) && !node.isInline()
                );
              },
            );
            if (anchorBlock !== focusBlock) {
              return false;
            }
            var blockKey = focusBlock.getKey();
            if (
              focus.type === "element" &&
              focus.key === blockKey &&
              focus.offset === 0
            ) {
              return false;
            }

            selection.focus.set(blockKey, 0, "element");
            if (!event.shiftKey) {
              selection.anchor.set(blockKey, 0, "element");
            }
            event.preventDefault();
            event.stopPropagation();
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
      );
      return removeListener;
    }

    exports.eventFiles = require("LexicalUtils").eventFiles;
    exports.$createHeadingNode = $createHeadingNode;
    exports.$createQuoteContainerNode = $createQuoteContainerNode;
    exports.$createQuoteNode = $createQuoteNode;
    exports.$isHeadingNode = $isHeadingNode;
    exports.$isQuoteContainerNode = $isQuoteContainerNode;
    exports.$isQuoteNode = $isQuoteNode;
    exports.DRAG_DROP_PASTE = DRAG_DROP_PASTE;
    exports.HeadingAnnounceExtension = HeadingAnnounceExtension;
    exports.HeadingNode = _HeadingNode;
    exports.QuoteContainerExtension = QuoteContainerExtension;
    exports.QuoteContainerNode = _QuoteContainerNode;
    exports.QuoteContainerReplacementExtension =
      QuoteContainerReplacementExtension;
    exports.QuoteContainerRule = QuoteContainerRule;
    exports.QuoteNode = _QuoteNode2;
    exports.RichTextExtension = RichTextExtension;
    exports.RichTextImportRules = RichTextImportRules;
    exports.ShadowRootQuoteRule = ShadowRootQuoteRule;
    exports.defaultShouldHandlePasteAsFiles = defaultShouldHandlePasteAsFiles;
    exports.quoteShadowRootState = quoteShadowRootState;
    exports.registerRichText = registerRichText;
  },
  null,
);

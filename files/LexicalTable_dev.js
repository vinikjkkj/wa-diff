__d(
  "LexicalTable.dev",
  [
    "Lexical",
    "LexicalClipboard",
    "LexicalExtensionGetPeerDependencyFromEditor",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalUtils",
  ],
  function $module_LexicalTable_dev(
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

    var PIXEL_VALUE_REG_EXP = /^(\d+(?:\.\d+)?)px$/;

    var COLUMN_WIDTH = 75;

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

    function afterCloneTableNode(node, prevNode) {
      node.__colWidths = prevNode.__colWidths;
      node.__frozenColumnCount = prevNode.__frozenColumnCount;
      node.__frozenRowCount = prevNode.__frozenRowCount;
      node.__rowStriping = prevNode.__rowStriping;
    }

    var GENERATED_TABLE = function GENERATED_TABLE(fields) {
      var TABLE_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var TABLE_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var TABLE_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportTableNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          colWidths: node.__colWidths,
          frozenColumnCount: node.getSerializedFrozenColumnCount(),
          frozenRowCount: node.getSerializedFrozenRowCount(),
          rowStriping: node.getSerializedRowStriping(),
          direction: node.__dir,
          format: TABLE_FORMAT_GETTER[node.__format],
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

      function exportCompactTableNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var colWidths = node.__colWidths;
        if (colWidths !== undefined) {
          json.colWidths = colWidths;
        }
        var frozenColumnCount = node.getSerializedFrozenColumnCount();
        if (frozenColumnCount !== undefined && frozenColumnCount !== 0) {
          json.frozenColumnCount = frozenColumnCount;
        }
        var frozenRowCount = node.getSerializedFrozenRowCount();
        if (frozenRowCount !== undefined && frozenRowCount !== 0) {
          json.frozenRowCount = frozenRowCount;
        }
        var rowStriping = node.getSerializedRowStriping();
        if (rowStriping !== undefined && rowStriping !== false) {
          json.rowStriping = rowStriping;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = TABLE_FORMAT_GETTER[node.__format];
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

      function updateTableNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in TABLE_FORMAT_SETTER
            ? TABLE_FORMAT_SETTER[format]
            : TABLE_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var colWidths = json.colWidths;
        node.setColWidths(
          colWidths === undefined
            ? undefined
            : Array.isArray(colWidths)
              ? Array.from(colWidths, function (e0) {
                  return num(e0, 0);
                })
              : [],
        );
        node.__frozenColumnCount = num(json.frozenColumnCount, 0);
        node.__frozenRowCount = num(json.frozenRowCount, 0);
        var rowStriping = json.rowStriping;
        node.__rowStriping =
          typeof rowStriping === "boolean" ? rowStriping : false;
        return node;
      }
      return {
        exportJSON: exportTableNode,
        exportCompactJSON: exportCompactTableNode,
        updateFromJSON: updateTableNode,
        afterCloneFrom: afterCloneTableNode,
      };
    };

    function afterCloneTableRowNode(node, prevNode) {
      node.__height = prevNode.__height;
    }

    var GENERATED_TABLEROW = function GENERATED_TABLEROW(fields) {
      var TABLEROW_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var TABLEROW_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var TABLEROW_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportTableRowNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          height: node.__height,
          direction: node.__dir,
          format: TABLEROW_FORMAT_GETTER[node.__format],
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

      function exportCompactTableRowNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var height = node.__height;
        if (height !== undefined) {
          json.height = height;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = TABLEROW_FORMAT_GETTER[node.__format];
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

      function updateTableRowNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in TABLEROW_FORMAT_SETTER
            ? TABLEROW_FORMAT_SETTER[format]
            : TABLEROW_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var height = json.height;
        node.__height = height === undefined ? undefined : num(height, 0);
        return node;
      }
      return {
        exportJSON: exportTableRowNode,
        exportCompactJSON: exportCompactTableRowNode,
        updateFromJSON: updateTableRowNode,
        afterCloneFrom: afterCloneTableRowNode,
      };
    };

    function afterCloneTableCellNode(node, prevNode) {
      node.__backgroundColor = prevNode.__backgroundColor;
      node.__colSpan = prevNode.__colSpan;
      node.__headerState = prevNode.__headerState;
      node.__rowSpan = prevNode.__rowSpan;
      node.__verticalAlign = prevNode.__verticalAlign;
      node.__width = prevNode.__width;
    }

    var GENERATED_TABLECELL = function GENERATED_TABLECELL(fields) {
      var TABLECELL_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var TABLECELL_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var TABLECELL_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportTableCellNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          backgroundColor: node.__backgroundColor,
          colSpan: node.__colSpan,
          headerState: node.__headerState,
          rowSpan: node.__rowSpan,
          verticalAlign: node.getSerializedVerticalAlign(),
          width: node.__width,
          direction: node.__dir,
          format: TABLECELL_FORMAT_GETTER[node.__format],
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

      function exportCompactTableCellNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var backgroundColor = node.__backgroundColor;
        if (backgroundColor != null) {
          json.backgroundColor = backgroundColor;
        }
        var colSpan = node.__colSpan;
        if (colSpan !== undefined && colSpan !== 1) {
          json.colSpan = colSpan;
        }
        var headerState = node.__headerState;
        if (headerState !== undefined && headerState !== 0) {
          json.headerState = headerState;
        }
        var rowSpan = node.__rowSpan;
        if (rowSpan !== undefined && rowSpan !== 1) {
          json.rowSpan = rowSpan;
        }
        var verticalAlign = node.getSerializedVerticalAlign();
        if (verticalAlign !== undefined) {
          json.verticalAlign = verticalAlign;
        }
        var width = node.__width;
        if (width !== undefined) {
          json.width = width;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = TABLECELL_FORMAT_GETTER[node.__format];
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

      function updateTableCellNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in TABLECELL_FORMAT_SETTER
            ? TABLECELL_FORMAT_SETTER[format]
            : TABLECELL_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var backgroundColor = json.backgroundColor;
        node.__backgroundColor =
          typeof backgroundColor === "string" && backgroundColor !== ""
            ? backgroundColor
            : null;
        node.__colSpan = numC(json.colSpan, 1, 1, Infinity);
        node.setHeaderStyles(num(json.headerState, 0));
        node.__rowSpan = numC(json.rowSpan, 1, 1, Infinity);
        var verticalAlign = json.verticalAlign;
        node.__verticalAlign =
          verticalAlign === "middle" || verticalAlign === "bottom"
            ? verticalAlign
            : undefined;
        var width = json.width;
        node.__width =
          width === undefined || num(width, 0) === 0
            ? undefined
            : num(width, 0);
        return node;
      }
      return {
        exportJSON: exportTableCellNode,
        exportCompactJSON: exportCompactTableCellNode,
        updateFromJSON: updateTableCellNode,
        afterCloneFrom: afterCloneTableCellNode,
      };
    };

    var NO_STATUS = 0;
    var ROW = 1;
    var COLUMN = 2;
    var BOTH = 3;
    var TableCellHeaderStates = {
      BOTH: BOTH,
      COLUMN: COLUMN,
      NO_STATUS: NO_STATUS,
      ROW: ROW,
    };
    var tableCellNodeSchema =
      (_require_Lexical = require("Lexical")).nodeSchema()({
        backgroundColor: _require_Lexical.withField(
          _require_Lexical.nullable(_require_Lexical.stringValue(), {
            defaultAsNull: true,
          }),
          {
            field: "__backgroundColor",
          },
        ),

        colSpan: _require_Lexical.withField(
          _require_Lexical.numberValue(1, {
            integer: true,
            min: 1,
          }),
          {
            field: "__colSpan",
          },
        ),

        headerState: _require_Lexical.withAccessors(
          _require_Lexical.numberValue(NO_STATUS),
          {
            getter: {
              field: "__headerState",
              method: "getHeaderStyles",
            },
            setter: "setHeaderStyles",
          },
        ),
        rowSpan: _require_Lexical.withField(
          _require_Lexical.numberValue(1, {
            integer: true,
            min: 1,
          }),
          {
            field: "__rowSpan",
          },
        ),

        verticalAlign: _require_Lexical.withAccessors(
          _require_Lexical.enumValue([undefined, "middle", "bottom"]),
          {
            getter: "getSerializedVerticalAlign",
            setter: {
              field: "__verticalAlign",
            },
          },
        ),

        width: _require_Lexical.withField(
          _require_Lexical.optional(_require_Lexical.numberValue(), {
            omitDefault: true,
          }),
          {
            field: "__width",
          },
        ),
      });
    var _TableCellNode = (function (_Lexical$ElementNode) {
      function TableCellNode(headerState, colSpan, width, key) {
        var _this;
        if (headerState === void 0) {
          headerState = TableCellHeaderStates.NO_STATUS;
        }
        if (colSpan === void 0) {
          colSpan = 1;
        }
        _this = _Lexical$ElementNode.call(this, key) || this;
        _this.__colSpan = colSpan;
        _this.__rowSpan = 1;
        _this.__headerState = headerState;
        _this.__width = width;
        _this.__backgroundColor = null;
        _this.__verticalAlign = undefined;
        return _this;
      }
      babelHelpers.inheritsLoose(TableCellNode, _Lexical$ElementNode);
      var _proto = TableCellNode.prototype;
      _proto.$config = function $config() {
        return this.config("tablecell", {
          children: "block",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_TABLECELL,
          importDOM: {
            td: function td() {
              return { conversion: $convertTableCellNodeElement, priority: 0 };
            },
            th: function th() {
              return { conversion: $convertTableCellNodeElement, priority: 0 };
            },
          },
          json: tableCellNodeSchema,
        });
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical")
          .$getDocument()
          .createElement(this.getTag());
        if (this.__width) {
          element.style.width = this.__width + "px";
        }
        if (this.__colSpan > 1) {
          element.colSpan = this.__colSpan;
        }
        if (this.__rowSpan > 1) {
          element.rowSpan = this.__rowSpan;
        }
        if (this.__backgroundColor !== null) {
          element.style.backgroundColor = this.__backgroundColor;
        }
        if (isValidVerticalAlign$1(this.__verticalAlign)) {
          element.style.verticalAlign = this.__verticalAlign;
        }
        require("Lexical").addClassNamesToElement(
          element,
          config.theme.tableCell,
          this.hasHeader() && config.theme.tableCellHeader,
        );
        return element;
      };
      _proto.exportDOM = function exportDOM(editor) {
        var output = _Lexical$ElementNode.prototype.exportDOM.call(
          this,
          editor,
        );
        if (require("Lexical").isHTMLElement(output.element)) {
          var element = output.element;
          element.setAttribute(
            "data-temporary-table-cell-lexical-key",
            this.getKey(),
          );
          element.style.border = "1px solid black";
          if (this.__colSpan > 1) {
            element.colSpan = this.__colSpan;
          }
          if (this.__rowSpan > 1) {
            element.rowSpan = this.__rowSpan;
          }
          element.style.width = (this.getWidth() || COLUMN_WIDTH) + "px";
          element.style.verticalAlign = this.getVerticalAlign() || "top";
          element.style.textAlign = "start";
          if (this.__backgroundColor === null && this.hasHeader()) {
            element.style.backgroundColor = "#f2f3f5";
          }
        }
        return output;
      };
      _proto.getColSpan = function getColSpan() {
        return this.getLatest().__colSpan;
      };
      _proto.setColSpan = function setColSpan(colSpan) {
        var self = this.getWritable();
        self.__colSpan = colSpan;
        return self;
      };
      _proto.getRowSpan = function getRowSpan() {
        return this.getLatest().__rowSpan;
      };
      _proto.setRowSpan = function setRowSpan(rowSpan) {
        var self = this.getWritable();
        self.__rowSpan = rowSpan;
        return self;
      };
      _proto.getTag = function getTag() {
        return this.hasHeader() ? "th" : "td";
      };
      _proto.setHeaderStyles = function setHeaderStyles(headerState, mask) {
        if (mask === void 0) {
          mask = TableCellHeaderStates.BOTH;
        }
        var self = this.getWritable();
        self.__headerState =
          (headerState & mask) | (self.__headerState & ~mask);
        return self;
      };
      _proto.getHeaderStyles = function getHeaderStyles() {
        return this.getLatest().__headerState;
      };
      _proto.setWidth = function setWidth(width) {
        var self = this.getWritable();
        self.__width = width;
        return self;
      };
      _proto.getWidth = function getWidth() {
        return this.getLatest().__width;
      };
      _proto.getSerializedVerticalAlign =
        function getSerializedVerticalAlign() {
          var verticalAlign = this.getLatest().__verticalAlign;
          return isValidVerticalAlign$1(verticalAlign)
            ? verticalAlign
            : undefined;
        };
      _proto.getBackgroundColor = function getBackgroundColor() {
        return this.getLatest().__backgroundColor;
      };
      _proto.setBackgroundColor = function setBackgroundColor(
        newBackgroundColor,
      ) {
        var self = this.getWritable();
        self.__backgroundColor = newBackgroundColor;
        return self;
      };
      _proto.getVerticalAlign = function getVerticalAlign() {
        return this.getLatest().__verticalAlign;
      };
      _proto.setVerticalAlign = function setVerticalAlign(newVerticalAlign) {
        var self = this.getWritable();
        self.__verticalAlign = newVerticalAlign || undefined;
        return self;
      };
      _proto.toggleHeaderStyle = function toggleHeaderStyle(
        headerStateToToggle,
      ) {
        var self = this.getWritable();

        if (
          (self.__headerState & headerStateToToggle) ===
          headerStateToToggle
        ) {
          self.__headerState &= ~headerStateToToggle;
        } else {
          self.__headerState |= headerStateToToggle;
        }
        return self;
      };
      _proto.hasHeaderState = function hasHeaderState(headerState) {
        return (this.getHeaderStyles() & headerState) === headerState;
      };
      _proto.hasHeader = function hasHeader() {
        return (
          this.getLatest().__headerState !== TableCellHeaderStates.NO_STATUS
        );
      };
      _proto.updateDOM = function updateDOM(prevNode) {
        return (
          prevNode.__headerState !== this.__headerState ||
          prevNode.__width !== this.__width ||
          prevNode.__colSpan !== this.__colSpan ||
          prevNode.__rowSpan !== this.__rowSpan ||
          prevNode.__backgroundColor !== this.__backgroundColor ||
          prevNode.__verticalAlign !== this.__verticalAlign
        );
      };
      _proto.isShadowRoot = function isShadowRoot() {
        return true;
      };
      _proto.collapseAtStart = function collapseAtStart() {
        return true;
      };
      _proto.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto.canIndent = function canIndent() {
        return false;
      };
      return TableCellNode;
    })(_require_Lexical.ElementNode);

    function isValidVerticalAlign$1(verticalAlign) {
      return verticalAlign === "middle" || verticalAlign === "bottom";
    }
    function $convertTableCellNodeElement(domNode) {
      var domNode_ = domNode;
      var nodeName = domNode.nodeName.toLowerCase();
      var width = undefined;
      if (PIXEL_VALUE_REG_EXP.test(domNode_.style.width)) {
        width = parseFloat(domNode_.style.width);
      }

      var headerState = TableCellHeaderStates.NO_STATUS;
      if (nodeName === "th") {
        var scope = domNode_.getAttribute("scope");
        if (scope === "col") {
          headerState = TableCellHeaderStates.COLUMN;
        } else if (scope === "row") {
          headerState = TableCellHeaderStates.ROW;
        } else {
          var parentRow = domNode_.parentElement;
          var isInHeaderRow =
            require("Lexical").isHTMLElement(parentRow) &&
            parentRow.nodeName.toLowerCase() === "tr" &&
            require("Lexical").isHTMLElement(parentRow.parentElement) &&
            (parentRow.parentElement.nodeName.toLowerCase() === "thead" ||
              parentRow.rowIndex === 0);
          var isFirstColumn = domNode_.cellIndex === 0;
          if (isInHeaderRow) {
            headerState |= TableCellHeaderStates.ROW;
          }
          if (isFirstColumn) {
            headerState |= TableCellHeaderStates.COLUMN;
          }
          if (headerState === TableCellHeaderStates.NO_STATUS) {
            headerState = TableCellHeaderStates.ROW;
          }
        }
      }
      var tableCellNode = $createTableCellNode(
        headerState,
        domNode_.colSpan,
        width,
      );
      tableCellNode.__rowSpan = domNode_.rowSpan;
      var backgroundColor = domNode_.style.backgroundColor;
      if (backgroundColor !== "") {
        tableCellNode.__backgroundColor = backgroundColor;
      }
      var verticalAlign = domNode_.style.verticalAlign;
      if (isValidVerticalAlign$1(verticalAlign)) {
        tableCellNode.__verticalAlign = verticalAlign;
      }
      require("Lexical").$setDirectionFromDOM(tableCellNode, domNode_);
      var style = domNode_.style;
      var textDecoration = ((style && style.textDecoration) || "").split(" ");
      var hasBoldFontWeight =
        style.fontWeight === "700" || style.fontWeight === "bold";
      var hasLinethroughTextDecoration =
        textDecoration.includes("line-through");
      var hasItalicFontStyle = style.fontStyle === "italic";
      var hasUnderlineTextDecoration = textDecoration.includes("underline");
      var color = style.color;
      return {
        after: function after(childLexicalNodes) {
          var result = [];
          var paragraphNode = null;
          var removeSingleLineBreakNode = function removeSingleLineBreakNode() {
            if (paragraphNode) {
              var firstChild = paragraphNode.getFirstChild();
              if (
                require("Lexical").$isLineBreakNode(firstChild) &&
                paragraphNode.getChildrenSize() === 1
              ) {
                firstChild.remove();
              }
            }
          };
          for (var child of childLexicalNodes) {
            if (
              require("Lexical").$isInlineElementOrDecoratorNode(child) ||
              require("Lexical").$isTextNode(child) ||
              require("Lexical").$isLineBreakNode(child)
            ) {
              if (require("Lexical").$isTextNode(child)) {
                if (hasBoldFontWeight && !child.hasFormat("bold")) {
                  child.toggleFormat("bold");
                }
                if (
                  hasLinethroughTextDecoration &&
                  !child.hasFormat("strikethrough")
                ) {
                  child.toggleFormat("strikethrough");
                }
                if (hasItalicFontStyle && !child.hasFormat("italic")) {
                  child.toggleFormat("italic");
                }
                if (
                  hasUnderlineTextDecoration &&
                  !child.hasFormat("underline")
                ) {
                  child.toggleFormat("underline");
                }
                if (color) {
                  var existingStyle = child.getStyle();
                  if (!existingStyle.includes("color:")) {
                    child.setStyle(existingStyle + ("color: " + color + ";"));
                  }
                }
              }
              if (paragraphNode) {
                paragraphNode.append(child);
              } else {
                paragraphNode = require("Lexical")
                  .$createParagraphNode()
                  .append(child);
                result.push(paragraphNode);
              }
            } else {
              result.push(child);
              removeSingleLineBreakNode();
              paragraphNode = null;
            }
          }
          removeSingleLineBreakNode();
          if (result.length === 0) {
            result.push(require("Lexical").$createParagraphNode());
          }
          return result;
        },
        node: tableCellNode,
      };
    }
    function $createTableCellNode(headerState, colSpan, width) {
      if (headerState === void 0) {
        headerState = TableCellHeaderStates.NO_STATUS;
      }
      if (colSpan === void 0) {
        colSpan = 1;
      }
      return require("Lexical").$applyNodeReplacement(
        new _TableCellNode(headerState, colSpan, width),
      );
    }
    function $isTableCellNode(node) {
      return node instanceof _TableCellNode;
    }

    var INSERT_TABLE_COMMAND = _require_Lexical.createCommand(
      "INSERT_TABLE_COMMAND",
    );

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    var tableRowNodeSchema = _require_Lexical.nodeSchema()({
      height: _require_Lexical.withField(
        _require_Lexical.optional(_require_Lexical.numberValue()),
        {
          field: "__height",
        },
      ),
    });
    var _TableRowNode = (function (_Lexical$ElementNode2) {
      function TableRowNode(height, key) {
        var _this2;
        if (height === void 0) {
          height = undefined;
        }
        _this2 = _Lexical$ElementNode2.call(this, key) || this;
        _this2.__height = height;
        return _this2;
      }
      babelHelpers.inheritsLoose(TableRowNode, _Lexical$ElementNode2);
      var _proto2 = TableRowNode.prototype;
      _proto2.$config = function $config() {
        return this.config("tablerow", {
          extends: require("Lexical").ElementNode,
          generated: GENERATED_TABLEROW,
          importDOM: {
            tr: function tr() {
              return { conversion: $convertTableRowElement, priority: 0 };
            },
          },
          json: tableRowNodeSchema,
        });
      };
      _proto2.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("tr");
        if (this.__height) {
          element.style.height = this.__height + "px";
        }
        require("Lexical").addClassNamesToElement(
          element,
          config.theme.tableRow,
        );
        return element;
      };
      _proto2.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        return destination === "html";
      };
      _proto2.isShadowRoot = function isShadowRoot() {
        return true;
      };
      _proto2.setHeight = function setHeight(height) {
        var self = this.getWritable();
        self.__height = height;
        return self;
      };
      _proto2.getHeight = function getHeight() {
        return this.getLatest().__height;
      };
      _proto2.updateDOM = function updateDOM(prevNode) {
        return prevNode.__height !== this.__height;
      };
      _proto2.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto2.canIndent = function canIndent() {
        return false;
      };
      return TableRowNode;
    })(_require_Lexical.ElementNode);

    function $convertTableRowElement(domNode) {
      var domNode_ = domNode;
      var height = undefined;
      if (PIXEL_VALUE_REG_EXP.test(domNode_.style.height)) {
        height = parseFloat(domNode_.style.height);
      }
      return {
        after: function after(children) {
          return require("LexicalUtils").$descendantsMatching(
            children,
            $isTableCellNode,
          );
        },
        node: require("Lexical").$setDirectionFromDOM(
          $createTableRowNode(height),
          domNode_,
        ),
      };
    }
    function $createTableRowNode(height) {
      return require("Lexical").$applyNodeReplacement(
        new _TableRowNode(height),
      );
    }
    function $isTableRowNode(node) {
      return node instanceof _TableRowNode;
    }

    function $createTableNodeWithDimensions(
      rowCount,
      columnCount,
      includeHeaders,
    ) {
      if (includeHeaders === void 0) {
        includeHeaders = true;
      }
      var tableNode = $createTableNode();
      for (var iRow = 0; iRow < rowCount; iRow++) {
        var tableRowNode = $createTableRowNode();
        for (var iColumn = 0; iColumn < columnCount; iColumn++) {
          var headerState = TableCellHeaderStates.NO_STATUS;
          if (typeof includeHeaders === "object") {
            if (iRow === 0 && includeHeaders.rows) {
              headerState |= TableCellHeaderStates.ROW;
            }
            if (iColumn === 0 && includeHeaders.columns) {
              headerState |= TableCellHeaderStates.COLUMN;
            }
          } else if (includeHeaders) {
            if (iRow === 0) {
              headerState |= TableCellHeaderStates.ROW;
            }
            if (iColumn === 0) {
              headerState |= TableCellHeaderStates.COLUMN;
            }
          }
          var tableCellNode = $createTableCellNode(headerState);
          var paragraphNode = require("Lexical").$createParagraphNode();
          paragraphNode.append(require("Lexical").$createTextNode());
          tableCellNode.append(paragraphNode);
          tableRowNode.append(tableCellNode);
        }
        tableNode.append(tableRowNode);
      }
      return tableNode;
    }
    function $getTableCellNodeFromLexicalNode(startingNode) {
      var node = require("Lexical").$findMatchingParent(
        startingNode,
        function (n) {
          return $isTableCellNode(n);
        },
      );
      if ($isTableCellNode(node)) {
        return node;
      }
      return null;
    }
    function $getTableRowNodeFromTableCellNodeOrThrow(startingNode) {
      var node = require("Lexical").$findMatchingParent(
        startingNode,
        function (n) {
          return $isTableRowNode(n);
        },
      );
      if ($isTableRowNode(node)) {
        return node;
      }
      throw new Error("Expected table cell to be inside of table row.");
    }
    function $getTableNodeFromLexicalNodeOrThrow(startingNode) {
      var node = require("Lexical").$findMatchingParent(
        startingNode,
        function (n) {
          return $isTableNode(n);
        },
      );
      if ($isTableNode(node)) {
        return node;
      }
      throw new Error("Expected table cell to be inside of table.");
    }
    function $getTableRowIndexFromTableCellNode(tableCellNode) {
      var tableRowNode =
        $getTableRowNodeFromTableCellNodeOrThrow(tableCellNode);
      var tableNode = $getTableNodeFromLexicalNodeOrThrow(tableRowNode);
      return tableNode.getChildren().findIndex(function (n) {
        return n.is(tableRowNode);
      });
    }
    function $getTableColumnIndexFromTableCellNode(tableCellNode) {
      var tableRowNode =
        $getTableRowNodeFromTableCellNodeOrThrow(tableCellNode);
      return tableRowNode.getChildren().findIndex(function (n) {
        return n.is(tableCellNode);
      });
    }
    function $getTableCellSiblingsFromTableCellNode(tableCellNode, table) {
      var tableNode = $getTableNodeFromLexicalNodeOrThrow(tableCellNode);
      var _tableNode$getCordsFr = tableNode.getCordsFromCellNode(
          tableCellNode,
          table,
        ),
        x = _tableNode$getCordsFr.x,
        y = _tableNode$getCordsFr.y;
      return {
        above: tableNode.getCellNodeFromCords(x, y - 1, table),
        below: tableNode.getCellNodeFromCords(x, y + 1, table),
        left: tableNode.getCellNodeFromCords(x - 1, y, table),
        right: tableNode.getCellNodeFromCords(x + 1, y, table),
      };
    }
    function $removeTableRowAtIndex(tableNode, indexToDelete) {
      var tableRows = tableNode.getChildren();
      if (indexToDelete >= tableRows.length || indexToDelete < 0) {
        throw new Error("Expected table cell to be inside of table row.");
      }
      var targetRowNode = tableRows[indexToDelete];
      targetRowNode.remove();
      return tableNode;
    }

    function $insertTableRow(
      tableNode,
      targetIndex,
      shouldInsertAfter,
      rowCount,
      table,
    ) {
      if (shouldInsertAfter === void 0) {
        shouldInsertAfter = true;
      }
      var tableRows = tableNode.getChildren();
      if (targetIndex >= tableRows.length || targetIndex < 0) {
        throw new Error("Table row target index out of range");
      }
      var targetRowNode = tableRows[targetIndex];
      if ($isTableRowNode(targetRowNode)) {
        for (var r = 0; r < rowCount; r++) {
          var tableRowCells = targetRowNode.getChildren();
          var tableColumnCount = tableRowCells.length;
          var newTableRowNode = $createTableRowNode();
          for (var c = 0; c < tableColumnCount; c++) {
            var tableCellFromTargetRow = tableRowCells[c];
            if (!$isTableCellNode(tableCellFromTargetRow)) {
              formatDevErrorMessage("Expected table cell");
            }
            var _$getTableCellSibling = $getTableCellSiblingsFromTableCellNode(
                tableCellFromTargetRow,
                table,
              ),
              above = _$getTableCellSibling.above,
              below = _$getTableCellSibling.below;
            var headerState = TableCellHeaderStates.NO_STATUS;
            var width =
              (above && above.getWidth()) ||
              (below && below.getWidth()) ||
              undefined;
            if (
              (above && above.hasHeaderState(TableCellHeaderStates.COLUMN)) ||
              (below && below.hasHeaderState(TableCellHeaderStates.COLUMN))
            ) {
              headerState |= TableCellHeaderStates.COLUMN;
            }
            var tableCellNode = $createTableCellNode(headerState, 1, width);
            tableCellNode.append(require("Lexical").$createParagraphNode());
            newTableRowNode.append(tableCellNode);
          }
          if (shouldInsertAfter) {
            targetRowNode.insertAfter(newTableRowNode);
          } else {
            targetRowNode.insertBefore(newTableRowNode);
          }
        }
      } else {
        throw new Error("Row before insertion index does not exist.");
      }
      return tableNode;
    }
    var getHeaderState = function getHeaderState(currentState, possibleState) {
      if (
        currentState === TableCellHeaderStates.BOTH ||
        currentState === possibleState
      ) {
        return possibleState;
      }
      return TableCellHeaderStates.NO_STATUS;
    };

    function $insertTableRowAtSelection(insertAfter) {
      if (insertAfter === void 0) {
        insertAfter = true;
      }
      var selection = require("Lexical").$getSelection();
      if (
        !(
          require("Lexical").$isRangeSelection(selection) ||
          $isTableSelection(selection)
        )
      ) {
        formatDevErrorMessage("Expected a RangeSelection or TableSelection");
      }
      var anchor = selection.anchor.getNode();
      var focus = selection.focus.getNode();
      var _$getNodeTriplet = $getNodeTriplet(anchor),
        anchorCell = _$getNodeTriplet[0];
      var _$getNodeTriplet2 = $getNodeTriplet(focus),
        focusCell = _$getNodeTriplet2[0],
        grid = _$getNodeTriplet2[2];
      var _$computeTableMap = $computeTableMap(grid, focusCell, anchorCell),
        focusCellMap = _$computeTableMap[1],
        anchorCellMap = _$computeTableMap[2];
      var anchorStartRow = anchorCellMap.startRow;
      var focusStartRow = focusCellMap.startRow;
      if (insertAfter) {
        return $insertTableRowAtNode(
          anchorStartRow + anchorCell.__rowSpan >
            focusStartRow + focusCell.__rowSpan
            ? anchorCell
            : focusCell,
          true,
        );
      } else {
        return $insertTableRowAtNode(
          focusStartRow < anchorStartRow ? focusCell : anchorCell,
          false,
        );
      }
    }

    var $insertTableRow__EXPERIMENTAL = $insertTableRowAtSelection;

    function $insertTableRowAtNode(cellNode, insertAfter) {
      if (insertAfter === void 0) {
        insertAfter = true;
      }
      var _$getNodeTriplet3 = $getNodeTriplet(cellNode),
        grid = _$getNodeTriplet3[2];

      $padTableRows(grid);
      var _$computeTableMap2 = $computeTableMap(grid, cellNode, cellNode),
        gridMap = _$computeTableMap2[0],
        cellMap = _$computeTableMap2[1];
      var columnCount = gridMap[0].length;
      var cellStartRow = cellMap.startRow;
      var insertedRow = null;
      if (insertAfter) {
        var insertAfterEndRow = cellStartRow + cellNode.__rowSpan - 1;
        var insertAfterEndRowMap = gridMap[insertAfterEndRow];
        var newRow = $createTableRowNode();
        for (var i = 0; i < columnCount; i++) {
          var _insertAfterEndRowMap = insertAfterEndRowMap[i],
            cell = _insertAfterEndRowMap.cell,
            startRow = _insertAfterEndRowMap.startRow;
          if (startRow + cell.__rowSpan - 1 <= insertAfterEndRow) {
            var currentCell = insertAfterEndRowMap[i].cell;
            var currentCellHeaderState = currentCell.__headerState;
            var headerState = getHeaderState(
              currentCellHeaderState,
              TableCellHeaderStates.COLUMN,
            );
            newRow.append(
              $createTableCellNode(headerState).append(
                require("Lexical").$createParagraphNode(),
              ),
            );
          } else {
            cell.setRowSpan(cell.__rowSpan + 1);
          }
        }
        var insertAfterEndRowNode = grid.getChildAtIndex(insertAfterEndRow);
        if (!$isTableRowNode(insertAfterEndRowNode)) {
          formatDevErrorMessage("insertAfterEndRow is not a TableRowNode");
        }
        insertAfterEndRowNode.insertAfter(newRow);
        insertedRow = newRow;
      } else {
        var insertBeforeStartRow = cellStartRow;
        var insertBeforeStartRowMap = gridMap[insertBeforeStartRow];
        var _newRow = $createTableRowNode();
        for (var _i = 0; _i < columnCount; _i++) {
          var _insertBeforeStartRow = insertBeforeStartRowMap[_i],
            _cell = _insertBeforeStartRow.cell,
            _startRow = _insertBeforeStartRow.startRow;
          if (_startRow === insertBeforeStartRow) {
            var _currentCell = insertBeforeStartRowMap[_i].cell;
            var _currentCellHeaderState = _currentCell.__headerState;
            var _headerState = getHeaderState(
              _currentCellHeaderState,
              TableCellHeaderStates.COLUMN,
            );
            _newRow.append(
              $createTableCellNode(_headerState).append(
                require("Lexical").$createParagraphNode(),
              ),
            );
          } else {
            _cell.setRowSpan(_cell.__rowSpan + 1);
          }
        }
        var insertBeforeStartRowNode =
          grid.getChildAtIndex(insertBeforeStartRow);
        if (!$isTableRowNode(insertBeforeStartRowNode)) {
          formatDevErrorMessage("insertBeforeStartRow is not a TableRowNode");
        }
        insertBeforeStartRowNode.insertBefore(_newRow);
        insertedRow = _newRow;
      }
      return insertedRow;
    }

    function $insertTableColumn(
      tableNode,
      targetIndex,
      shouldInsertAfter,
      columnCount,
      table,
    ) {
      if (shouldInsertAfter === void 0) {
        shouldInsertAfter = true;
      }
      var tableRows = tableNode.getChildren();
      var tableCellsToBeInserted = [];
      for (var r = 0; r < tableRows.length; r++) {
        var currentTableRowNode = tableRows[r];
        if ($isTableRowNode(currentTableRowNode)) {
          for (var c = 0; c < columnCount; c++) {
            var tableRowChildren = currentTableRowNode.getChildren();
            if (targetIndex >= tableRowChildren.length || targetIndex < 0) {
              throw new Error("Table column target index out of range");
            }
            var targetCell = tableRowChildren[targetIndex];
            if (!$isTableCellNode(targetCell)) {
              formatDevErrorMessage("Expected table cell");
            }
            var _$getTableCellSibling2 = $getTableCellSiblingsFromTableCellNode(
                targetCell,
                table,
              ),
              left = _$getTableCellSibling2.left,
              right = _$getTableCellSibling2.right;
            var headerState = TableCellHeaderStates.NO_STATUS;
            if (
              (left && left.hasHeaderState(TableCellHeaderStates.ROW)) ||
              (right && right.hasHeaderState(TableCellHeaderStates.ROW))
            ) {
              headerState |= TableCellHeaderStates.ROW;
            }
            var newTableCell = $createTableCellNode(headerState);
            newTableCell.append(require("Lexical").$createParagraphNode());
            tableCellsToBeInserted.push({
              newTableCell: newTableCell,
              targetCell: targetCell,
            });
          }
        }
      }
      tableCellsToBeInserted.forEach(function (_ref) {
        var newTableCell = _ref.newTableCell,
          targetCell = _ref.targetCell;
        if (shouldInsertAfter) {
          targetCell.insertAfter(newTableCell);
        } else {
          targetCell.insertBefore(newTableCell);
        }
      });
      return tableNode;
    }

    function $insertTableColumnAtSelection(insertAfter) {
      if (insertAfter === void 0) {
        insertAfter = true;
      }
      var selection = require("Lexical").$getSelection();
      if (
        !(
          require("Lexical").$isRangeSelection(selection) ||
          $isTableSelection(selection)
        )
      ) {
        formatDevErrorMessage("Expected a RangeSelection or TableSelection");
      }
      var anchor = selection.anchor.getNode();
      var focus = selection.focus.getNode();
      var _$getNodeTriplet4 = $getNodeTriplet(anchor),
        anchorCell = _$getNodeTriplet4[0];
      var _$getNodeTriplet5 = $getNodeTriplet(focus),
        focusCell = _$getNodeTriplet5[0],
        grid = _$getNodeTriplet5[2];
      var _$computeTableMap3 = $computeTableMap(grid, focusCell, anchorCell),
        focusCellMap = _$computeTableMap3[1],
        anchorCellMap = _$computeTableMap3[2];
      var anchorStartColumn = anchorCellMap.startColumn;
      var focusStartColumn = focusCellMap.startColumn;
      if (insertAfter) {
        return $insertTableColumnAtNode(
          anchorStartColumn + anchorCell.__colSpan >
            focusStartColumn + focusCell.__colSpan
            ? anchorCell
            : focusCell,
          true,
        );
      } else {
        return $insertTableColumnAtNode(
          focusStartColumn < anchorStartColumn ? focusCell : anchorCell,
          false,
        );
      }
    }

    var $insertTableColumn__EXPERIMENTAL = $insertTableColumnAtSelection;

    function $insertTableColumnAtNode(
      cellNode,
      insertAfter,
      shouldSetSelection,
    ) {
      if (insertAfter === void 0) {
        insertAfter = true;
      }
      if (shouldSetSelection === void 0) {
        shouldSetSelection = true;
      }
      var _$getNodeTriplet6 = $getNodeTriplet(cellNode),
        grid = _$getNodeTriplet6[2];

      $padTableRows(grid);
      var _$computeTableMap4 = $computeTableMap(grid, cellNode, cellNode),
        gridMap = _$computeTableMap4[0],
        cellMap = _$computeTableMap4[1];
      var rowCount = gridMap.length;
      var startColumn = cellMap.startColumn;
      var insertAfterColumn = insertAfter
        ? startColumn + cellNode.__colSpan - 1
        : startColumn - 1;
      var gridFirstChild = grid.getFirstChild();
      if (!$isTableRowNode(gridFirstChild)) {
        formatDevErrorMessage("Expected firstTable child to be a row");
      }
      var firstInsertedCell = null;
      function $createTableCellNodeForInsertTableColumn(headerState) {
        if (headerState === void 0) {
          headerState = TableCellHeaderStates.NO_STATUS;
        }
        var cell = $createTableCellNode(headerState).append(
          require("Lexical").$createParagraphNode(),
        );
        if (firstInsertedCell === null) {
          firstInsertedCell = cell;
        }
        return cell;
      }
      var loopRow = gridFirstChild;
      for (var i = 0; i < rowCount; i++) {
        if (i !== 0) {
          var currentRow = loopRow.getNextSibling();
          if (!$isTableRowNode(currentRow)) {
            formatDevErrorMessage("Expected row nextSibling to be a row");
          }
          loopRow = currentRow;
        }
        var rowMap = gridMap[i];
        var currentCellHeaderState =
          rowMap[insertAfterColumn < 0 ? 0 : insertAfterColumn].cell
            .__headerState;
        var headerState = getHeaderState(
          currentCellHeaderState,
          TableCellHeaderStates.ROW,
        );
        if (insertAfterColumn < 0) {
          $insertFirst(
            loopRow,
            $createTableCellNodeForInsertTableColumn(headerState),
          );
          continue;
        }
        var _rowMap$insertAfterCo = rowMap[insertAfterColumn],
          currentCell = _rowMap$insertAfterCo.cell,
          currentStartColumn = _rowMap$insertAfterCo.startColumn;
        if (
          currentStartColumn + currentCell.__colSpan - 1 <=
          insertAfterColumn
        ) {
          var insertAfterCell = null;
          for (var column = 0; column <= insertAfterColumn; column++) {
            var currentCellMap = rowMap[column];
            if (currentCellMap.startRow === i) {
              insertAfterCell = currentCellMap.cell;
            }
            if (currentCellMap.cell.__colSpan > 1) {
              column += currentCellMap.cell.__colSpan - 1;
            }
          }
          if (insertAfterCell === null) {
            $insertFirst(
              loopRow,
              $createTableCellNodeForInsertTableColumn(headerState),
            );
          } else {
            insertAfterCell.insertAfter(
              $createTableCellNodeForInsertTableColumn(headerState),
            );
          }
        } else {
          currentCell.setColSpan(currentCell.__colSpan + 1);
        }
      }
      if (firstInsertedCell !== null && shouldSetSelection) {
        $moveSelectionToCell(firstInsertedCell);
      }
      var colWidths = grid.getColWidths();
      if (colWidths) {
        var newColWidths = [].concat(Array.from(colWidths));
        var columnIndex = insertAfterColumn < 0 ? 0 : insertAfterColumn;
        var newWidth = newColWidths[columnIndex];
        newColWidths.splice(columnIndex, 0, newWidth);
        grid.setColWidths(newColWidths);
      }
      return firstInsertedCell;
    }

    function $deleteTableColumn(tableNode, targetIndex) {
      var tableRows = tableNode.getChildren();
      for (var i = 0; i < tableRows.length; i++) {
        var currentTableRowNode = tableRows[i];
        if ($isTableRowNode(currentTableRowNode)) {
          var tableRowChildren = currentTableRowNode.getChildren();
          if (targetIndex >= tableRowChildren.length || targetIndex < 0) {
            throw new Error("Table column target index out of range");
          }
          tableRowChildren[targetIndex].remove();
        }
      }
      return tableNode;
    }
    function $deleteTableRowAtSelection() {
      var selection = require("Lexical").$getSelection();
      if (
        !(
          require("Lexical").$isRangeSelection(selection) ||
          $isTableSelection(selection)
        )
      ) {
        formatDevErrorMessage("Expected a RangeSelection or TableSelection");
      }
      var _ref2 = selection.isBackward()
          ? [selection.focus.getNode(), selection.anchor.getNode()]
          : [selection.anchor.getNode(), selection.focus.getNode()],
        anchor = _ref2[0],
        focus = _ref2[1];
      var _$getNodeTriplet7 = $getNodeTriplet(anchor),
        anchorCell = _$getNodeTriplet7[0],
        grid = _$getNodeTriplet7[2];
      var _$getNodeTriplet8 = $getNodeTriplet(focus),
        focusCell = _$getNodeTriplet8[0];

      $padTableRows(grid);
      var _$computeTableMap5 = $computeTableMap(grid, anchorCell, focusCell),
        gridMap = _$computeTableMap5[0],
        anchorCellMap = _$computeTableMap5[1],
        focusCellMap = _$computeTableMap5[2];
      var anchorStartRow = anchorCellMap.startRow;
      var focusStartRow = focusCellMap.startRow;
      var focusEndRow = focusStartRow + focusCell.__rowSpan - 1;
      if (gridMap.length === focusEndRow - anchorStartRow + 1) {
        grid.selectPrevious();
        grid.remove();
        return;
      }
      var columnCount = gridMap[0].length;
      var nextRow = gridMap[focusEndRow + 1];
      var nextRowNode = grid.getChildAtIndex(focusEndRow + 1);

      var visitedCells = new Set();
      for (var row = focusEndRow; row >= anchorStartRow; row--) {
        for (var column = columnCount - 1; column >= 0; column--) {
          var _gridMap$row$column = gridMap[row][column],
            cell = _gridMap$row$column.cell,
            cellStartRow = _gridMap$row$column.startRow,
            cellStartColumn = _gridMap$row$column.startColumn;
          if (cellStartColumn !== column || visitedCells.has(cell)) {
            continue;
          }
          visitedCells.add(cell);
          var rowSpan = cell.__rowSpan;

          if (
            cellStartRow < anchorStartRow ||
            cellStartRow + rowSpan - 1 > focusEndRow
          ) {
            var intersectionStart = Math.max(cellStartRow, anchorStartRow);
            var intersectionEnd = Math.min(
              rowSpan + cellStartRow - 1,
              focusEndRow,
            );
            var overflowRowsCount =
              intersectionStart <= intersectionEnd
                ? intersectionEnd - intersectionStart + 1
                : 0;
            cell.setRowSpan(rowSpan - overflowRowsCount);
          }

          if (
            cellStartRow >= anchorStartRow &&
            cellStartRow + rowSpan - 1 > focusEndRow &&
            row === focusEndRow
          ) {
            if (!$isTableRowNode(nextRowNode)) {
              formatDevErrorMessage("Expected a TableRowNode");
            }
            var insertAfterCell = null;
            for (var columnIndex = 0; columnIndex < column; columnIndex++) {
              var currentCellMap = nextRow[columnIndex];
              var currentCell = currentCellMap.cell;

              if (currentCellMap.startRow === row + 1) {
                insertAfterCell = currentCell;
              }
              if (currentCell.__colSpan > 1) {
                columnIndex += currentCell.__colSpan - 1;
              }
            }
            if (insertAfterCell === null) {
              $insertFirst(nextRowNode, cell);
            } else {
              insertAfterCell.insertAfter(cell);
            }
          }
        }
        var rowNode = grid.getChildAtIndex(row);
        if (!$isTableRowNode(rowNode)) {
          formatDevErrorMessage(
            "Expected TableNode childAtIndex(" +
              String(row) +
              ") to be RowNode",
          );
        }
        rowNode.remove();
      }
      if (nextRow !== undefined) {
        var _cell2 = nextRow[0].cell;
        $moveSelectionToCell(_cell2);
      } else {
        var previousRow = gridMap[anchorStartRow - 1];
        var _cell3 = previousRow[0].cell;
        $moveSelectionToCell(_cell3);
      }
    }

    var $deleteTableRow__EXPERIMENTAL = $deleteTableRowAtSelection;
    function $deleteTableColumnAtSelection() {
      var selection = require("Lexical").$getSelection();
      if (
        !(
          require("Lexical").$isRangeSelection(selection) ||
          $isTableSelection(selection)
        )
      ) {
        formatDevErrorMessage("Expected a RangeSelection or TableSelection");
      }
      var anchor = selection.anchor.getNode();
      var focus = selection.focus.getNode();
      var _$getNodeTriplet9 = $getNodeTriplet(anchor),
        anchorCell = _$getNodeTriplet9[0],
        grid = _$getNodeTriplet9[2];
      var _$getNodeTriplet0 = $getNodeTriplet(focus),
        focusCell = _$getNodeTriplet0[0];

      $padTableRows(grid);
      var _$computeTableMap6 = $computeTableMap(grid, anchorCell, focusCell),
        gridMap = _$computeTableMap6[0],
        anchorCellMap = _$computeTableMap6[1],
        focusCellMap = _$computeTableMap6[2];
      var anchorStartColumn = anchorCellMap.startColumn;
      var focusStartRow = focusCellMap.startRow,
        focusStartColumn = focusCellMap.startColumn;
      var startColumn = Math.min(anchorStartColumn, focusStartColumn);
      var endColumn = Math.max(
        anchorStartColumn + anchorCell.__colSpan - 1,
        focusStartColumn + focusCell.__colSpan - 1,
      );
      var selectedColumnCount = endColumn - startColumn + 1;
      var columnCount = gridMap[0].length;
      if (columnCount === endColumn - startColumn + 1) {
        grid.selectPrevious();
        grid.remove();
        return;
      }
      var rowCount = gridMap.length;
      for (var row = 0; row < rowCount; row++) {
        for (var column = startColumn; column <= endColumn; column++) {
          var _gridMap$row$column2 = gridMap[row][column],
            cell = _gridMap$row$column2.cell,
            cellStartColumn = _gridMap$row$column2.startColumn;
          if (cellStartColumn < startColumn) {
            if (column === startColumn) {
              var overflowLeft = startColumn - cellStartColumn;

              cell.setColSpan(
                cell.__colSpan -
                  Math.min(selectedColumnCount, cell.__colSpan - overflowLeft),
              );
            }
          } else if (cellStartColumn + cell.__colSpan - 1 > endColumn) {
            if (column === endColumn) {
              var inSelectedArea = endColumn - cellStartColumn + 1;
              cell.setColSpan(cell.__colSpan - inSelectedArea);
            }
          } else {
            cell.remove();
          }
        }
      }
      var focusRowMap = gridMap[focusStartRow];
      var nextColumn =
        anchorStartColumn > focusStartColumn
          ? focusRowMap[anchorStartColumn + anchorCell.__colSpan]
          : focusRowMap[focusStartColumn + focusCell.__colSpan];
      if (nextColumn !== undefined) {
        var _cell4 = nextColumn.cell;
        $moveSelectionToCell(_cell4);
      } else {
        var previousRow =
          focusStartColumn < anchorStartColumn
            ? focusRowMap[focusStartColumn - 1]
            : focusRowMap[anchorStartColumn - 1];
        var _cell5 = previousRow.cell;
        $moveSelectionToCell(_cell5);
      }
      var colWidths = grid.getColWidths();
      if (colWidths) {
        var newColWidths = [].concat(Array.from(colWidths));
        newColWidths.splice(startColumn, selectedColumnCount);
        grid.setColWidths(newColWidths);
      }
    }

    var $deleteTableColumn__EXPERIMENTAL = $deleteTableColumnAtSelection;
    function $moveSelectionToCell(cell) {
      var firstDescendant = cell.getFirstDescendant();
      if (firstDescendant == null) {
        cell.selectStart();
      } else {
        firstDescendant.getParentOrThrow().selectStart();
      }
    }
    function $insertFirst(parent, node) {
      var firstChild = parent.getFirstChild();
      if (firstChild !== null) {
        firstChild.insertBefore(node);
      } else {
        parent.append(node);
      }
    }
    function $mergeCells(cellNodes) {
      if (cellNodes.length === 0) {
        return null;
      }

      var tableNode = $getTableNodeFromLexicalNodeOrThrow(cellNodes[0]);

      $padTableRows(tableNode);
      var _$computeTableMapSkip = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        gridMap = _$computeTableMapSkip[0];

      var minRow = Infinity;
      var maxRow = -Infinity;
      var minCol = Infinity;
      var maxCol = -Infinity;

      var processedCells = new Set();
      for (var row of gridMap) {
        var _loop = function _loop(mapCell) {
            if (!mapCell || !mapCell.cell) {
              return 0;
            }
            var cellKey = mapCell.cell.getKey();
            if (processedCells.has(cellKey)) {
              return 0;
            }
            if (
              cellNodes.some(function (cell) {
                return cell.is(mapCell.cell);
              })
            ) {
              processedCells.add(cellKey);

              var cellStartRow = mapCell.startRow;
              var cellStartCol = mapCell.startColumn;
              var cellRowSpan = mapCell.cell.__rowSpan || 1;
              var cellColSpan = mapCell.cell.__colSpan || 1;

              minRow = Math.min(minRow, cellStartRow);
              maxRow = Math.max(maxRow, cellStartRow + cellRowSpan - 1);
              minCol = Math.min(minCol, cellStartCol);
              maxCol = Math.max(maxCol, cellStartCol + cellColSpan - 1);
            }
          },
          _ret;
        for (var mapCell of row) {
          _ret = _loop(mapCell);
          if (_ret === 0) continue;
        }
      }

      if (minRow === Infinity || minCol === Infinity) {
        return null;
      }

      var totalRowSpan = maxRow - minRow + 1;
      var totalColSpan = maxCol - minCol + 1;

      var targetCellMap = gridMap[minRow][minCol];
      if (!targetCellMap.cell) {
        return null;
      }
      var targetCell = targetCellMap.cell;

      targetCell.setColSpan(totalColSpan);
      targetCell.setRowSpan(totalRowSpan);

      var seenCells = new Set([targetCell.getKey()]);

      for (var _row = minRow; _row <= maxRow; _row++) {
        for (var col = minCol; col <= maxCol; col++) {
          var _mapCell = gridMap[_row][col];
          if (!_mapCell.cell) {
            continue;
          }
          var currentCell = _mapCell.cell;
          var key = currentCell.getKey();
          if (!seenCells.has(key)) {
            seenCells.add(key);
            var isEmpty = $cellContainsEmptyParagraph(currentCell);
            if (!isEmpty) {
              if ($cellContainsEmptyParagraph(targetCell)) {
                targetCell.clear();
              }
              targetCell.append.apply(
                targetCell,
                Array.from(currentCell.getChildren()),
              );
            }
            currentCell.remove();
          }
        }
      }

      if (targetCell.getChildrenSize() === 0) {
        targetCell.append(require("Lexical").$createParagraphNode());
      }
      return targetCell;
    }
    function $cellContainsEmptyParagraph(cell) {
      if (cell.getChildrenSize() !== 1) {
        return false;
      }
      var firstChild = cell.getFirstChildOrThrow();
      if (
        !require("Lexical").$isParagraphNode(firstChild) ||
        !firstChild.isEmpty()
      ) {
        return false;
      }
      return true;
    }
    function $unmergeCell() {
      var selection = require("Lexical").$getSelection();
      if (
        !(
          require("Lexical").$isRangeSelection(selection) ||
          $isTableSelection(selection)
        )
      ) {
        formatDevErrorMessage("Expected a RangeSelection or TableSelection");
      }
      var anchor = selection.anchor.getNode();
      var cellNode = require("Lexical").$findMatchingParent(
        anchor,
        $isTableCellNode,
      );
      if (!$isTableCellNode(cellNode)) {
        formatDevErrorMessage("Expected to find a parent TableCellNode");
      }
      return $unmergeCellNode(cellNode);
    }

    function $unmergeCellNode(cellNode) {
      var _$getNodeTriplet1 = $getNodeTriplet(cellNode),
        cell = _$getNodeTriplet1[0],
        row = _$getNodeTriplet1[1],
        grid = _$getNodeTriplet1[2];
      var colSpan = cell.__colSpan;
      var rowSpan = cell.__rowSpan;
      if (colSpan === 1 && rowSpan === 1) {
        return;
      }

      $padTableRows(grid);
      var _$computeTableMap7 = $computeTableMap(grid, cell, cell),
        map = _$computeTableMap7[0],
        cellMap = _$computeTableMap7[1];
      var startColumn = cellMap.startColumn,
        startRow = cellMap.startRow;

      var baseColStyle = cell.__headerState & TableCellHeaderStates.COLUMN;
      var colStyles = Array.from(
        {
          length: colSpan,
        },
        function (_v, i) {
          var colStyle = baseColStyle;
          for (
            var rowIdx = 0;
            colStyle !== 0 && rowIdx < map.length;
            rowIdx++
          ) {
            colStyle &= map[rowIdx][i + startColumn].cell.__headerState;
          }
          return colStyle;
        },
      );
      var baseRowStyle = cell.__headerState & TableCellHeaderStates.ROW;
      var rowStyles = Array.from(
        {
          length: rowSpan,
        },
        function (_v, i) {
          var rowStyle = baseRowStyle;
          for (
            var colIdx = 0;
            rowStyle !== 0 && colIdx < map[0].length;
            colIdx++
          ) {
            rowStyle &= map[i + startRow][colIdx].cell.__headerState;
          }
          return rowStyle;
        },
      );

      var $createSplitCell = function $createSplitCell(headerState) {
        return require("Lexical")
          .$copyNode(cell)
          .setColSpan(1)
          .setRowSpan(1)
          .setHeaderStyles(headerState)
          .setWidth(undefined)
          .append(require("Lexical").$createParagraphNode());
      };
      if (colSpan > 1) {
        for (var i = 1; i < colSpan; i++) {
          cell.insertAfter($createSplitCell(colStyles[i] | rowStyles[0]));
        }
        cell.setColSpan(1);
      }
      if (rowSpan > 1) {
        var currentRowNode;
        for (var _i2 = 1; _i2 < rowSpan; _i2++) {
          var currentRow = startRow + _i2;
          var currentRowMap = map[currentRow];
          currentRowNode = (currentRowNode || row).getNextSibling();
          if (!$isTableRowNode(currentRowNode)) {
            formatDevErrorMessage("Expected row next sibling to be a row");
          }
          var insertAfterCell = null;
          for (var column = 0; column < startColumn; column++) {
            var currentCellMap = currentRowMap[column];
            var currentCell = currentCellMap.cell;
            if (currentCellMap.startRow === currentRow) {
              insertAfterCell = currentCell;
            }
            if (currentCell.__colSpan > 1) {
              column += currentCell.__colSpan - 1;
            }
          }
          if (insertAfterCell === null) {
            for (var j = colSpan - 1; j >= 0; j--) {
              $insertFirst(
                currentRowNode,
                $createSplitCell(colStyles[j] | rowStyles[_i2]),
              );
            }
          } else {
            for (var _j = colSpan - 1; _j >= 0; _j--) {
              insertAfterCell.insertAfter(
                $createSplitCell(colStyles[_j] | rowStyles[_i2]),
              );
            }
          }
        }
        cell.setRowSpan(1);
      }
    }
    function $computeTableMap(tableNode, cellA, cellB) {
      var _$computeTableMapSkip2 = $computeTableMapSkipCellCheck(
          tableNode,
          cellA,
          cellB,
        ),
        tableMap = _$computeTableMapSkip2[0],
        cellAValue = _$computeTableMapSkip2[1],
        cellBValue = _$computeTableMapSkip2[2];
      if (!(cellAValue !== null)) {
        formatDevErrorMessage("Anchor not found in Table");
      }
      if (!(cellBValue !== null)) {
        formatDevErrorMessage("Focus not found in Table");
      }
      return [tableMap, cellAValue, cellBValue];
    }
    function $computeTableMapSkipCellCheck(tableNode, cellA, cellB) {
      var tableMap = [];
      var cellAValue = null;
      var cellBValue = null;
      function getMapRow(i) {
        var row = tableMap[i];
        if (row === undefined) {
          tableMap[i] = row = [];
        }
        return row;
      }
      var gridChildren = tableNode.getChildren();
      for (var rowIdx = 0; rowIdx < gridChildren.length; rowIdx++) {
        var row = gridChildren[rowIdx];
        if (!$isTableRowNode(row)) {
          formatDevErrorMessage(
            "Expected TableNode children to be TableRowNode",
          );
        }
        var startMapRow = getMapRow(rowIdx);
        for (
          var cell = row.getFirstChild(), colIdx = 0;
          cell != null;
          cell = cell.getNextSibling()
        ) {
          if (!$isTableCellNode(cell)) {
            formatDevErrorMessage(
              "Expected TableRowNode children to be TableCellNode",
            );
          }
          while (startMapRow[colIdx] !== undefined) {
            colIdx++;
          }
          var value = {
            cell: cell,
            startColumn: colIdx,
            startRow: rowIdx,
          };
          var _cell6 = cell,
            rowSpan = _cell6.__rowSpan,
            colSpan = _cell6.__colSpan;
          for (var j = 0; j < rowSpan; j++) {
            if (rowIdx + j >= gridChildren.length) {
              break;
            }
            var mapRow = getMapRow(rowIdx + j);
            for (var i = 0; i < colSpan; i++) {
              mapRow[colIdx + i] = value;
            }
          }
          if (cellA !== null && cellAValue === null && cellA.is(cell)) {
            cellAValue = value;
          }
          if (cellB !== null && cellBValue === null && cellB.is(cell)) {
            cellBValue = value;
          }
        }
      }
      return [tableMap, cellAValue, cellBValue];
    }

    function $padTableRows(tableNode, $shouldPad) {
      if ($shouldPad === void 0) {
        $shouldPad = function $shouldPad() {
          return true;
        };
      }
      var _$computeTableMapSkip3 = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        gridMap = _$computeTableMapSkip3[0];
      var maxRowLength = gridMap.reduce(function (curLength, row) {
        return Math.max(curLength, row.length);
      }, 0);
      var rowNodes = tableNode.getChildren();
      var changed = false;
      for (var i = 0; i < gridMap.length; ++i) {
        var rowNode = rowNodes[i];
        if (!$isTableRowNode(rowNode) || !$shouldPad(rowNode)) {
          continue;
        }

        var rowLength = gridMap[i].reduce(function (acc, cell) {
          return cell ? 1 + acc : acc;
        }, 0);
        if (rowLength >= maxRowLength) {
          continue;
        }

        var lastCell = rowNode.getLastChild();
        var headerState = $isTableCellNode(lastCell)
          ? lastCell.getHeaderStyles() & TableCellHeaderStates.ROW
          : TableCellHeaderStates.NO_STATUS;
        for (var j = rowLength; j < maxRowLength; ++j) {
          rowNode.append(
            $createTableCellNode(headerState).append(
              require("Lexical").$createParagraphNode(),
            ),
          );
        }
        changed = true;
      }
      return changed;
    }
    function $getNodeTriplet(source) {
      var cell;
      if (source instanceof _TableCellNode) {
        cell = source;
      } else if ("__type" in source) {
        var cell_ = require("Lexical").$findMatchingParent(
          source,
          $isTableCellNode,
        );
        if (!$isTableCellNode(cell_)) {
          formatDevErrorMessage("Expected to find a parent TableCellNode");
        }
        cell = cell_;
      } else {
        var _cell_ = require("Lexical").$findMatchingParent(
          source.getNode(),
          $isTableCellNode,
        );
        if (!$isTableCellNode(_cell_)) {
          formatDevErrorMessage("Expected to find a parent TableCellNode");
        }
        cell = _cell_;
      }
      var row = cell.getParent();
      if (!$isTableRowNode(row)) {
        formatDevErrorMessage(
          "Expected TableCellNode to have a parent TableRowNode",
        );
      }
      var grid = row.getParent();
      if (!$isTableNode(grid)) {
        formatDevErrorMessage(
          "Expected TableRowNode to have a parent TableNode",
        );
      }
      return [cell, row, grid];
    }
    function $computeTableCellRectSpans(map, boundary) {
      var minColumn = boundary.minColumn,
        maxColumn = boundary.maxColumn,
        minRow = boundary.minRow,
        maxRow = boundary.maxRow;
      var topSpan = 1;
      var leftSpan = 1;
      var rightSpan = 1;
      var bottomSpan = 1;
      var topRow = map[minRow];
      var bottomRow = map[maxRow];

      var rowsCovered = function rowsCovered(value) {
        return Math.min(value.cell.__rowSpan, map.length - value.startRow);
      };
      for (var col = minColumn; col <= maxColumn; col++) {
        topSpan = Math.max(topSpan, rowsCovered(topRow[col]));
        bottomSpan = Math.max(bottomSpan, rowsCovered(bottomRow[col]));
      }
      for (var row = minRow; row <= maxRow; row++) {
        leftSpan = Math.max(leftSpan, map[row][minColumn].cell.__colSpan);
        rightSpan = Math.max(rightSpan, map[row][maxColumn].cell.__colSpan);
      }
      return {
        bottomSpan: bottomSpan,
        leftSpan: leftSpan,
        rightSpan: rightSpan,
        topSpan: topSpan,
      };
    }

    function $computeTableCellRectBoundary(map, cellAMap, cellBMap) {
      var minColumn = Math.min(cellAMap.startColumn, cellBMap.startColumn);
      var minRow = Math.min(cellAMap.startRow, cellBMap.startRow);
      var maxColumn = Math.max(
        cellAMap.startColumn + cellAMap.cell.__colSpan - 1,
        cellBMap.startColumn + cellBMap.cell.__colSpan - 1,
      );

      var lastRow = map.length - 1;
      var maxRow = Math.min(
        lastRow,
        Math.max(
          cellAMap.startRow + cellAMap.cell.__rowSpan - 1,
          cellBMap.startRow + cellBMap.cell.__rowSpan - 1,
        ),
      );

      var hasChanges;
      do {
        hasChanges = false;

        for (var row = 0; row < map.length; row++) {
          for (var col = 0; col < map[row].length; col++) {
            var cell = map[row][col];
            if (!cell) {
              continue;
            }
            var cellEndCol = cell.startColumn + cell.cell.__colSpan - 1;
            var cellEndRow = cell.startRow + cell.cell.__rowSpan - 1;

            var intersectsHorizontally =
              cell.startColumn <= maxColumn && cellEndCol >= minColumn;
            var intersectsVertically =
              cell.startRow <= maxRow && cellEndRow >= minRow;

            if (intersectsHorizontally && intersectsVertically) {
              var newMinColumn = Math.min(minColumn, cell.startColumn);
              var newMaxColumn = Math.max(maxColumn, cellEndCol);
              var newMinRow = Math.min(minRow, cell.startRow);
              var newMaxRow = Math.min(lastRow, Math.max(maxRow, cellEndRow));

              if (
                newMinColumn !== minColumn ||
                newMaxColumn !== maxColumn ||
                newMinRow !== minRow ||
                newMaxRow !== maxRow
              ) {
                minColumn = newMinColumn;
                maxColumn = newMaxColumn;
                minRow = newMinRow;
                maxRow = newMaxRow;
                hasChanges = true;
              }
            }
          }
        }
      } while (hasChanges);
      return {
        maxColumn: maxColumn,
        maxRow: maxRow,
        minColumn: minColumn,
        minRow: minRow,
      };
    }

    function $isSimpleTable(table) {
      var rows = table.getChildren();
      var columns = null;
      for (var row of rows) {
        if (!$isTableRowNode(row)) {
          return false;
        }
        if (columns === null) {
          columns = row.getChildrenSize();
        }
        if (row.getChildrenSize() !== columns) {
          return false;
        }
        var cells = row.getChildren();
        for (var cell of cells) {
          if (
            !$isTableCellNode(cell) ||
            cell.getRowSpan() !== 1 ||
            cell.getColSpan() !== 1
          ) {
            return false;
          }
        }
      }
      return (columns || 0) > 0;
    }

    function $moveTableColumn(tableNode, originColumn, targetColumn) {
      if (originColumn === targetColumn) {
        return;
      }
      var columnCount = tableNode.getColumnCount();
      if (
        originColumn < 0 ||
        originColumn >= columnCount ||
        targetColumn < 0 ||
        targetColumn >= columnCount
      ) {
        return;
      }
      if (!$isSimpleTable(tableNode)) {
        return;
      }
      var rows = tableNode.getChildren().filter($isTableRowNode);
      rows.forEach(function (row) {
        var cells = row.getChildren();
        var _cells$splice = cells.splice(originColumn, 1),
          moved = _cells$splice[0];
        cells.splice(targetColumn, 0, moved);
        row.splice(0, cells.length, cells);
      });
      var colWidths = tableNode.getColWidths();
      if (colWidths && colWidths.length === columnCount) {
        var newWidths = [].concat(Array.from(colWidths));
        var _newWidths$splice = newWidths.splice(originColumn, 1),
          movedWidth = _newWidths$splice[0];
        newWidths.splice(targetColumn, 0, movedWidth);
        tableNode.setColWidths(newWidths);
      }
    }

    function $moveTableRow(tableNode, originRow, targetRow) {
      if (originRow === targetRow) {
        return;
      }
      var rows = tableNode.getChildren().filter($isTableRowNode);
      var rowCount = rows.length;
      if (
        originRow < 0 ||
        originRow >= rowCount ||
        targetRow < 0 ||
        targetRow >= rowCount
      ) {
        return;
      }
      if (!$isSimpleTable(tableNode)) {
        return;
      }
      var originRowNode = rows[originRow];
      var targetRowNode = rows[targetRow];
      if (targetRow > originRow) {
        targetRowNode.insertAfter(originRowNode);
      } else {
        targetRowNode.insertBefore(originRowNode);
      }
    }
    function $getTableCellNodeRect(tableCellNode) {
      var _$getNodeTriplet10 = $getNodeTriplet(tableCellNode),
        cellNode = _$getNodeTriplet10[0],
        gridNode = _$getNodeTriplet10[2];
      var rows = gridNode.getChildren().filter($isTableRowNode);
      var rowCount = rows.length;
      var columnCount = rows[0].getChildren().length;

      var cellMatrix = new Array(rowCount);
      for (var i = 0; i < rowCount; i++) {
        cellMatrix[i] = new Array(columnCount);
      }
      for (var rowIndex = 0; rowIndex < rowCount; rowIndex++) {
        var row = rows[rowIndex];
        var cells = row.getChildren().filter($isTableCellNode);
        var columnIndex = 0;
        for (var cellIndex = 0; cellIndex < cells.length; cellIndex++) {
          while (cellMatrix[rowIndex][columnIndex]) {
            columnIndex++;
          }
          var cell = cells[cellIndex];
          var rowSpan = cell.__rowSpan || 1;
          var colSpan = cell.__colSpan || 1;

          for (var _i3 = 0; _i3 < rowSpan; _i3++) {
            for (var j = 0; j < colSpan; j++) {
              cellMatrix[rowIndex + _i3][columnIndex + j] = cell;
            }
          }

          if (cellNode === cell) {
            return {
              colSpan: colSpan,
              columnIndex: columnIndex,
              rowIndex: rowIndex,
              rowSpan: rowSpan,
            };
          }
          columnIndex += colSpan;
        }
      }
      return null;
    }
    function $insertTableIntoGrid(tableNode, selection) {
      var anchorAndFocus = selection.getStartEndPoints();
      var isTableSel = $isTableSelection(selection);
      if (anchorAndFocus === null) {
        return false;
      }
      var anchor = anchorAndFocus[0],
        focus = anchorAndFocus[1];
      var _$getNodeTriplet11 = $getNodeTriplet(anchor),
        anchorCellNode = _$getNodeTriplet11[0],
        anchorRowNode = _$getNodeTriplet11[1],
        gridNode = _$getNodeTriplet11[2];
      var focusCellNode = require("Lexical").$findMatchingParent(
        focus.getNode(),
        function (n) {
          return $isTableCellNode(n);
        },
      );
      if (
        !$isTableCellNode(anchorCellNode) ||
        !$isTableCellNode(focusCellNode) ||
        !$isTableRowNode(anchorRowNode) ||
        !$isTableNode(gridNode)
      ) {
        return false;
      }

      $padTableRows(gridNode);
      var _$computeTableMap8 = $computeTableMap(
          gridNode,
          anchorCellNode,
          focusCellNode,
        ),
        initialGridMap = _$computeTableMap8[0],
        anchorCellMap = _$computeTableMap8[1],
        focusCellMap = _$computeTableMap8[2];
      var _$computeTableMapSkip4 = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        templateGridMap = _$computeTableMapSkip4[0];
      var initialRowCount = initialGridMap.length;
      var initialColCount = initialRowCount > 0 ? initialGridMap[0].length : 0;

      var startRow = anchorCellMap.startRow;
      var startCol = anchorCellMap.startColumn;
      var affectedRowCount = templateGridMap.length;

      var affectedColCount = templateGridMap.reduce(function (width, row) {
        return Math.max(width, row.length);
      }, 0);
      if (isTableSel) {
        var selectionBoundary = $computeTableCellRectBoundary(
          initialGridMap,
          anchorCellMap,
          focusCellMap,
        );
        var selectionRowCount =
          selectionBoundary.maxRow - selectionBoundary.minRow + 1;
        var selectionColCount =
          selectionBoundary.maxColumn - selectionBoundary.minColumn + 1;
        startRow = selectionBoundary.minRow;
        startCol = selectionBoundary.minColumn;
        affectedRowCount = Math.min(affectedRowCount, selectionRowCount);
        affectedColCount = Math.min(affectedColCount, selectionColCount);
      }

      var didPerformMergeOperations = false;
      var lastRowForUnmerge =
        Math.min(initialRowCount, startRow + affectedRowCount) - 1;
      var lastColForUnmerge =
        Math.min(initialColCount, startCol + affectedColCount) - 1;
      var unmergedKeys = new Set();
      for (var row = startRow; row <= lastRowForUnmerge; row++) {
        for (var col = startCol; col <= lastColForUnmerge; col++) {
          var templateRowMap = templateGridMap[row - startRow];
          if (
            templateRowMap === undefined ||
            templateRowMap[col - startCol] === undefined
          ) {
            continue;
          }
          var cellMap = initialGridMap[row][col];
          if (unmergedKeys.has(cellMap.cell.getKey())) {
            continue;
          }
          if (cellMap.cell.__rowSpan === 1 && cellMap.cell.__colSpan === 1) {
            continue;
          }
          $unmergeCellNode(cellMap.cell);
          unmergedKeys.add(cellMap.cell.getKey());
          didPerformMergeOperations = true;
        }
      }
      var _$computeTableMapSkip5 = $computeTableMapSkipCellCheck(
          gridNode.getWritable(),
          null,
          null,
        ),
        interimGridMap = _$computeTableMapSkip5[0];

      var rowsToInsert = affectedRowCount - initialRowCount + startRow;
      for (var i = 0; i < rowsToInsert; i++) {
        var _cellMap = interimGridMap[initialRowCount - 1][0];
        $insertTableRowAtNode(_cellMap.cell);
      }
      var colsToInsert = affectedColCount - initialColCount + startCol;
      for (var _i4 = 0; _i4 < colsToInsert; _i4++) {
        var _cellMap2 = interimGridMap[0][initialColCount - 1];
        $insertTableColumnAtNode(_cellMap2.cell, true, false);
      }
      var _$computeTableMapSkip6 = $computeTableMapSkipCellCheck(
        gridNode.getWritable(),
        null,
        null,
      );
      interimGridMap = _$computeTableMapSkip6[0];

      for (var _row2 = startRow; _row2 < startRow + affectedRowCount; _row2++) {
        var _loop2 = function _loop2() {
            var templateRow = _row2 - startRow;
            var templateCol = _col - startCol;
            var templateCellMap = templateGridMap[templateRow][templateCol];
            if (templateCellMap === undefined) {
              return 0;
            }
            if (
              templateCellMap.startRow !== templateRow ||
              templateCellMap.startColumn !== templateCol
            ) {
              return 0;
            }
            var templateCell = templateCellMap.cell;
            if (templateCell.__rowSpan !== 1 || templateCell.__colSpan !== 1) {
              var cellsToMerge = [];
              var lastRowForMerge =
                Math.min(
                  _row2 + templateCell.__rowSpan,
                  startRow + affectedRowCount,
                ) - 1;
              var lastColForMerge =
                Math.min(
                  _col + templateCell.__colSpan,
                  startCol + affectedColCount,
                ) - 1;
              for (var r = _row2; r <= lastRowForMerge; r++) {
                for (var c = _col; c <= lastColForMerge; c++) {
                  var _cellMap3 = interimGridMap[r][c];
                  cellsToMerge.push(_cellMap3.cell);
                }
              }
              $mergeCells(cellsToMerge);
              didPerformMergeOperations = true;
            }
            var cell = interimGridMap[_row2][_col].cell;
            var backgroundColor = templateCell.getBackgroundColor();
            if (backgroundColor !== null && backgroundColor !== undefined) {
              cell.setBackgroundColor(backgroundColor);
            }
            var verticalAlign = templateCell.getVerticalAlign();
            if (verticalAlign !== undefined) {
              cell.setVerticalAlign(verticalAlign);
            }
            var originalChildren = cell.getChildren();
            templateCell.getChildren().forEach(function (child) {
              if (require("Lexical").$isTextNode(child)) {
                var paragraphNode = require("Lexical").$createParagraphNode();
                paragraphNode.append(child);
                cell.append(child);
              } else {
                cell.append(child);
              }
            });
            originalChildren.forEach(function (n) {
              return n.remove();
            });
          },
          _ret2;
        for (var _col = startCol; _col < startCol + affectedColCount; _col++) {
          _ret2 = _loop2();
          if (_ret2 === 0) continue;
        }
      }
      if (isTableSel && didPerformMergeOperations) {
        var _$computeTableMapSkip7 = $computeTableMapSkipCellCheck(
            gridNode.getWritable(),
            null,
            null,
          ),
          finalGridMap = _$computeTableMapSkip7[0];
        var newAnchorCellMap =
          finalGridMap[anchorCellMap.startRow][anchorCellMap.startColumn];
        newAnchorCellMap.cell.selectEnd();
      }
      return true;
    }
    function $setTableRowIsHeader(tableNode, rowIndex, isHeader) {
      var _$computeTableMapSkip8 = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        gridMap = _$computeTableMapSkip8[0];
      if (!(rowIndex >= 0 && rowIndex < gridMap.length)) {
        formatDevErrorMessage(
          "Table row index " + String(rowIndex) + " out of range",
        );
      }
      var rowMap = gridMap[rowIndex];
      var headerState = isHeader
        ? TableCellHeaderStates.ROW
        : TableCellHeaderStates.NO_STATUS;
      var visited = new Set();
      for (var col = 0; col < rowMap.length; col++) {
        var mapCell = rowMap[col];
        if (mapCell == null) {
          continue;
        }
        if (!visited.has(mapCell.cell)) {
          visited.add(mapCell.cell);
          mapCell.cell.setHeaderStyles(headerState, TableCellHeaderStates.ROW);
        }
      }
    }
    function $setTableColumnIsHeader(tableNode, columnIndex, isHeader) {
      var _$computeTableMapSkip9 = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        gridMap = _$computeTableMapSkip9[0];
      if (
        !(
          gridMap.length > 0 &&
          columnIndex >= 0 &&
          columnIndex < gridMap[0].length
        )
      ) {
        formatDevErrorMessage(
          "Table column index " + String(columnIndex) + " out of range",
        );
      }
      var headerState = isHeader
        ? TableCellHeaderStates.COLUMN
        : TableCellHeaderStates.NO_STATUS;
      var visited = new Set();
      for (var row = 0; row < gridMap.length; row++) {
        var mapCell = gridMap[row][columnIndex];
        if (mapCell == null) {
          continue;
        }
        if (!visited.has(mapCell.cell)) {
          visited.add(mapCell.cell);
          mapCell.cell.setHeaderStyles(
            headerState,
            TableCellHeaderStates.COLUMN,
          );
        }
      }
    }

    function $getCellNodes(tableSelection) {
      var _map = ["anchor", "focus"].map(function (k) {
          var node = tableSelection[k].getNode();
          var cellNode = require("Lexical").$findMatchingParent(
            node,
            $isTableCellNode,
          );
          if (!$isTableCellNode(cellNode)) {
            formatDevErrorMessage(
              "Expected TableSelection " +
                k +
                " to be (or a child of) TableCellNode, got key " +
                node.getKey() +
                " of type " +
                node.getType(),
            );
          }
          var rowNode = cellNode.getParent();
          if (!$isTableRowNode(rowNode)) {
            formatDevErrorMessage(
              "Expected TableSelection " +
                k +
                " cell parent to be a TableRowNode",
            );
          }
          var tableNode = rowNode.getParent();
          if (!$isTableNode(tableNode)) {
            formatDevErrorMessage(
              "Expected TableSelection " + k + " row parent to be a TableNode",
            );
          }
          return [node, cellNode, rowNode, tableNode];
        }),
        _map$ = _map[0],
        anchorNode = _map$[0],
        anchorCell = _map$[1],
        anchorRow = _map$[2],
        anchorTable = _map$[3],
        _map$2 = _map[1],
        focusNode = _map$2[0],
        focusCell = _map$2[1],
        focusRow = _map$2[2],
        focusTable = _map$2[3];

      if (!anchorTable.is(focusTable)) {
        formatDevErrorMessage(
          "Expected TableSelection anchor and focus to be in the same table",
        );
      }
      return {
        anchorCell: anchorCell,
        anchorNode: anchorNode,
        anchorRow: anchorRow,
        anchorTable: anchorTable,
        focusCell: focusCell,
        focusNode: focusNode,
        focusRow: focusRow,
        focusTable: focusTable,
      };
    }
    var _TableSelection = (function () {
      function TableSelection(tableKey, anchor, focus) {
        this.anchor = anchor;
        this.focus = focus;
        anchor._selection = this;
        focus._selection = this;
        this._cachedNodes = null;
        this.dirty = false;
        this.tableKey = tableKey;
      }
      var _proto3 = TableSelection.prototype;
      _proto3.getStartEndPoints = function getStartEndPoints() {
        return [this.anchor, this.focus];
      };
      _proto3.isValid = function isValid() {
        if (
          this.tableKey === "root" ||
          this.anchor.key === "root" ||
          this.anchor.type !== "element" ||
          this.focus.key === "root" ||
          this.focus.type !== "element"
        ) {
          return false;
        }

        var tableNode = require("Lexical").$getNodeByKey(this.tableKey);
        var anchorNode = require("Lexical").$getNodeByKey(this.anchor.key);
        var focusNode = require("Lexical").$getNodeByKey(this.focus.key);
        return tableNode !== null && anchorNode !== null && focusNode !== null;
      };
      _proto3.isBackward = function isBackward() {
        return this.focus.isBefore(this.anchor);
      };
      _proto3.getCachedNodes = function getCachedNodes() {
        return this._cachedNodes;
      };
      _proto3.setCachedNodes = function setCachedNodes(nodes) {
        this._cachedNodes = nodes;
      };
      _proto3.is = function is(selection) {
        return (
          $isTableSelection(selection) &&
          this.tableKey === selection.tableKey &&
          this.anchor.is(selection.anchor) &&
          this.focus.is(selection.focus)
        );
      };
      _proto3.set = function set(tableKey, anchorCellKey, focusCellKey) {
        this.dirty =
          this.dirty ||
          tableKey !== this.tableKey ||
          anchorCellKey !== this.anchor.key ||
          focusCellKey !== this.focus.key;
        this.tableKey = tableKey;
        this.anchor.key = anchorCellKey;
        this.focus.key = focusCellKey;
        this._cachedNodes = null;
      };
      _proto3.clone = function clone() {
        return new TableSelection(
          this.tableKey,
          require("Lexical").$createPoint(
            this.anchor.key,
            this.anchor.offset,
            this.anchor.type,
          ),
          require("Lexical").$createPoint(
            this.focus.key,
            this.focus.offset,
            this.focus.type,
          ),
        );
      };
      _proto3.isCollapsed = function isCollapsed() {
        return false;
      };
      _proto3.extract = function extract() {
        return this.getNodes();
      };
      _proto3.insertRawText = function insertRawText(text) {
        if (text === "") {
          return;
        }
        var trimmed = text.endsWith("\n") ? text.slice(0, -1) : text;
        var tsvGrid = trimmed.split("\n").map(function (line) {
          return line.split("\t");
        });
        var tableNode = $createTableNode();
        for (var row of tsvGrid) {
          var rowNode = $createTableRowNode();
          for (var cellText of row) {
            var cellNode = $createTableCellNode(
              TableCellHeaderStates.NO_STATUS,
            );
            var paragraph = require("Lexical").$createParagraphNode();
            if (cellText) {
              paragraph.append(require("Lexical").$createTextNode(cellText));
            }
            cellNode.append(paragraph);
            rowNode.append(cellNode);
          }
          tableNode.append(rowNode);
        }
        var _$getCellNodes = $getCellNodes(this),
          anchorCell = _$getCellNodes.anchorCell,
          anchorTable = _$getCellNodes.anchorTable,
          focusCell = _$getCellNodes.focusCell;

        var startCell = anchorCell;
        var isSingleValue = tsvGrid.length === 1 && tsvGrid[0].length === 1;
        if (!anchorCell.is(focusCell) && !isSingleValue) {
          $padTableRows(anchorTable);
          var _$computeTableMap9 = $computeTableMap(
              anchorTable,
              anchorCell,
              focusCell,
            ),
            map = _$computeTableMap9[0],
            anchorMap = _$computeTableMap9[1],
            focusMap = _$computeTableMap9[2];
          var _$computeTableCellRec = $computeTableCellRectBoundary(
              map,
              anchorMap,
              focusMap,
            ),
            minRow = _$computeTableCellRec.minRow,
            minColumn = _$computeTableCellRec.minColumn;
          startCell = map[minRow][minColumn].cell;
        }
        var rangeSelection = startCell.select(0, startCell.getChildrenSize());
        $insertTableIntoGrid(tableNode, rangeSelection);
      };
      _proto3.insertText = function insertText() {};
      _proto3.hasFormat = function hasFormat(type) {
        var format = 0;
        var cellNodes = this.getNodes().filter($isTableCellNode);
        cellNodes.forEach(function (cellNode) {
          var paragraph = cellNode.getFirstChild();
          if (require("Lexical").$isParagraphNode(paragraph)) {
            format |= paragraph.getTextFormat();
          }
        });
        var formatFlag = require("Lexical").TEXT_TYPE_TO_FORMAT[type];
        return (format & formatFlag) !== 0;
      };
      _proto3.insertNodes = function insertNodes(nodes) {
        var focusNode = this.focus.getNode();
        if (!require("Lexical").$isElementNode(focusNode)) {
          formatDevErrorMessage(
            "Expected TableSelection focus to be an ElementNode",
          );
        }
        var selection = require("Lexical").$normalizeSelection__EXPERIMENTAL(
          focusNode.select(0, focusNode.getChildrenSize()),
        );
        selection.insertNodes(nodes);
      };
      _proto3.getShape = function getShape() {
        var _$getCellNodes2 = $getCellNodes(this),
          anchorCell = _$getCellNodes2.anchorCell,
          focusCell = _$getCellNodes2.focusCell;
        var anchorCellNodeRect = $getTableCellNodeRect(anchorCell);
        if (!(anchorCellNodeRect !== null)) {
          formatDevErrorMessage("getCellRect: expected to find AnchorNode");
        }
        var focusCellNodeRect = $getTableCellNodeRect(focusCell);
        if (!(focusCellNodeRect !== null)) {
          formatDevErrorMessage("getCellRect: expected to find focusCellNode");
        }
        var startX = Math.min(
          anchorCellNodeRect.columnIndex,
          focusCellNodeRect.columnIndex,
        );
        var stopX = Math.max(
          anchorCellNodeRect.columnIndex + anchorCellNodeRect.colSpan - 1,
          focusCellNodeRect.columnIndex + focusCellNodeRect.colSpan - 1,
        );
        var startY = Math.min(
          anchorCellNodeRect.rowIndex,
          focusCellNodeRect.rowIndex,
        );
        var stopY = Math.max(
          anchorCellNodeRect.rowIndex + anchorCellNodeRect.rowSpan - 1,
          focusCellNodeRect.rowIndex + focusCellNodeRect.rowSpan - 1,
        );
        return {
          fromX: Math.min(startX, stopX),
          fromY: Math.min(startY, stopY),
          toX: Math.max(startX, stopX),
          toY: Math.max(startY, stopY),
        };
      };
      _proto3.getNodes = function getNodes() {
        if (!this.isValid()) {
          return [];
        }
        var cachedNodes = this._cachedNodes;
        if (cachedNodes !== null) {
          return cachedNodes;
        }
        var _$getCellNodes3 = $getCellNodes(this),
          tableNode = _$getCellNodes3.anchorTable,
          anchorCell = _$getCellNodes3.anchorCell,
          focusCell = _$getCellNodes3.focusCell;
        var focusCellGrid = focusCell.getParents()[1];
        if (focusCellGrid !== tableNode) {
          if (!tableNode.isParentOf(focusCell)) {
            var gridParent = tableNode.getParent();
            if (!(gridParent != null)) {
              formatDevErrorMessage("Expected gridParent to have a parent");
            }
            this.set(this.tableKey, gridParent.getKey(), focusCell.getKey());
          } else {
            var focusCellParent = focusCellGrid.getParent();
            if (!(focusCellParent != null)) {
              formatDevErrorMessage(
                "Expected focusCellParent to have a parent",
              );
            }
            this.set(
              this.tableKey,
              focusCell.getKey(),
              focusCellParent.getKey(),
            );
          }
          return this.getNodes();
        }

        var _$computeTableMap0 = $computeTableMap(
            tableNode,
            anchorCell,
            focusCell,
          ),
          map = _$computeTableMap0[0],
          cellAMap = _$computeTableMap0[1],
          cellBMap = _$computeTableMap0[2];
        var _$computeTableCellRec2 = $computeTableCellRectBoundary(
            map,
            cellAMap,
            cellBMap,
          ),
          minColumn = _$computeTableCellRec2.minColumn,
          maxColumn = _$computeTableCellRec2.maxColumn,
          minRow = _$computeTableCellRec2.minRow,
          maxRow = _$computeTableCellRec2.maxRow;

        var nodeMap = new Map([[tableNode.getKey(), tableNode]]);
        var lastRow = null;

        var lastRowNeeded = minRow - 1;
        for (var i = minRow; i <= maxRow; i++) {
          for (var j = minColumn; j <= maxColumn; j++) {
            var value = map[i][j];
            if (value === undefined || value.startRow === i) {
              lastRowNeeded = i;
              break;
            }
          }
        }
        var rowNodes = tableNode.getChildren();
        for (var _i5 = minRow; _i5 <= maxRow; _i5++) {
          var rowNode = rowNodes[_i5];
          if (_i5 <= lastRowNeeded && $isTableRowNode(rowNode)) {
            nodeMap.set(rowNode.getKey(), rowNode);
            lastRow = rowNode;
          }
          for (var _j2 = minColumn; _j2 <= maxColumn; _j2++) {
            var _value = map[_i5][_j2];
            if (_value === undefined) {
              continue;
            }
            var cell = _value.cell;
            var currentRow = cell.getParent();
            if (!$isTableRowNode(currentRow)) {
              formatDevErrorMessage(
                "Expected TableCellNode parent to be a TableRowNode",
              );
            }
            if (currentRow !== lastRow) {
              nodeMap.set(currentRow.getKey(), currentRow);
              lastRow = currentRow;
            }
            if (!nodeMap.has(cell.getKey())) {
              $visitRecursively(cell, function (childNode) {
                nodeMap.set(childNode.getKey(), childNode);
              });
            }
          }
        }
        var nodes = Array.from(nodeMap.values());
        if (!require("Lexical").isCurrentlyReadOnlyMode()) {
          this._cachedNodes = nodes;
        }
        return nodes;
      };
      _proto3.getTextContent = function getTextContent() {
        var _this4 = this;
        var allNodes = this.getNodes();
        var isCellOfTable = function isCellOfTable(node) {
          if (!$isTableCellNode(node)) {
            return false;
          }
          var row = node.getParent();
          return $isTableRowNode(row) && row.__parent === _this4.tableKey;
        };
        var nodes = allNodes.filter(isCellOfTable);

        var rowsWithCells = new Set(
          nodes.map(function (node) {
            return node.__parent;
          }),
        );
        var textContent = "";
        var cellIndex = 0;
        for (var node of allNodes) {
          if (isCellOfTable(node)) {
            var row = node.__parent;
            var nextRow = (nodes[cellIndex + 1] || {}).__parent;
            textContent +=
              node.getTextContent() + (nextRow !== row ? "\n" : "\t");
            cellIndex++;
          } else if (
            $isTableRowNode(node) &&
            node.__parent === this.tableKey &&
            !rowsWithCells.has(node.__key)
          ) {
            textContent += "\n";
          }
        }
        return textContent;
      };
      return TableSelection;
    })();

    function $isTableSelection(x) {
      return x instanceof _TableSelection;
    }

    function $createTableSelection() {
      var anchor = require("Lexical").$createPoint("root", 0, "element");
      var focus = require("Lexical").$createPoint("root", 0, "element");
      return new _TableSelection("root", anchor, focus);
    }

    function $createTableSelectionFrom(tableNode, anchorCell, focusCell) {
      var tableNodeKey = tableNode.getKey();
      var anchorCellKey = anchorCell.getKey();
      var focusCellKey = focusCell.getKey();
      {
        if (!tableNode.isAttached()) {
          formatDevErrorMessage(
            "$createTableSelectionFrom: tableNode " +
              tableNodeKey +
              " is not attached",
          );
        }
        if (!tableNode.is($findTableNode(anchorCell))) {
          formatDevErrorMessage(
            "$createTableSelectionFrom: anchorCell " +
              anchorCellKey +
              " is not in table " +
              tableNodeKey,
          );
        }
        if (!tableNode.is($findTableNode(focusCell))) {
          formatDevErrorMessage(
            "$createTableSelectionFrom: focusCell " +
              focusCellKey +
              " is not in table " +
              tableNodeKey,
          );
        }
      }
      var prevSelection = require("Lexical").$getSelection();
      var nextSelection = $isTableSelection(prevSelection)
        ? prevSelection.clone()
        : new _TableSelection(
            "root",
            require("Lexical").$createPoint("root", 0, "element"),
            require("Lexical").$createPoint("root", 0, "element"),
          );
      nextSelection.set(
        tableNode.getKey(),
        anchorCell.getKey(),
        focusCell.getKey(),
      );
      return nextSelection;
    }

    function $visitRecursively(node, $visit) {
      var stack = [[node]];
      for (
        var currentArray = stack.at(-1);
        currentArray !== undefined && stack.length > 0;
        currentArray = stack.at(-1)
      ) {
        var currentNode = currentArray.pop();
        if (currentNode === undefined) {
          stack.pop();
        } else if (
          $visit(currentNode) !== false &&
          require("Lexical").$isElementNode(currentNode)
        ) {
          stack.push(currentNode.getChildren());
        }
      }
    }

    function $getTableAndElementByKey(tableNodeKey, editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var tableNode = require("Lexical").$getNodeByKey(tableNodeKey);
      if (!$isTableNode(tableNode)) {
        formatDevErrorMessage(
          "TableObserver: Expected tableNodeKey " +
            tableNodeKey +
            " to be a TableNode",
        );
      }
      var tableElement = getTableElement(
        tableNode,
        editor.getElementByKey(tableNodeKey),
      );
      if (!(tableElement !== null)) {
        formatDevErrorMessage(
          "TableObserver: Expected to find TableElement in DOM for key " +
            tableNodeKey,
        );
      }
      return {
        tableElement: tableElement,
        tableNode: tableNode,
      };
    }
    var _TableObservers = (function () {
      function TableObservers() {
        this.observers = new Map();
        this.nextFocus = null;
        this.shouldCheckSelectionForTable = null;
        this.touchTapCellKey = null;
      }
      var _proto4 = TableObservers.prototype;
      _proto4.setNextFocus = function setNextFocus(nextFocus) {
        this.nextFocus = nextFocus;
      };
      _proto4.getAndClearNextFocus = function getAndClearNextFocus() {
        var nextFocus = this.nextFocus;
        if (nextFocus !== null) {
          this.nextFocus = null;
        }
        return nextFocus;
      };
      _proto4.setShouldCheckSelectionForTable =
        function setShouldCheckSelectionForTable(tableKey) {
          this.shouldCheckSelectionForTable = tableKey;
        };
      _proto4.getAndClearShouldCheckSelectionForTable =
        function getAndClearShouldCheckSelectionForTable() {
          var shouldCheckSelectionForTable = this.shouldCheckSelectionForTable;
          if (shouldCheckSelectionForTable) {
            this.shouldCheckSelectionForTable = null;
            return shouldCheckSelectionForTable;
          }
          return null;
        };
      _proto4.removeObserver = function removeObserver(tableKey) {
        var observerAndElement = this.observers.get(tableKey);
        if (observerAndElement === undefined) {
          return false;
        }
        observerAndElement[0].removeListeners();
        this.observers["delete"](tableKey);
        return true;
      };
      _proto4.removeAllObservers = function removeAllObservers() {
        for (var tableKey of Array.from(this.observers.keys())) {
          this.removeObserver(tableKey);
        }
      };
      _proto4.$getTableNodesAndObservers =
        function $getTableNodesAndObservers() {
          var tableNodesAndObservers = [];
          for (var _ref4 of Array.from(this.observers.entries())) {
            var tableKey = _ref4[0];
            var _ref3$ = _ref4[1];
            var tableObserver = _ref3$[0];
            var tableNode = require("Lexical").$getNodeByKey(tableKey);
            if ($isTableNode(tableNode)) {
              tableNodesAndObservers.push([tableNode, tableObserver]);
            } else {
              this.removeObserver(tableKey);
            }
          }
          return tableNodesAndObservers;
        };
      return TableObservers;
    })();
    var _TableObserver = (function () {
      function TableObserver(editor, tableNodeKey) {
        this.isHighlightingCells = false;
        this.anchorX = -1;
        this.anchorY = -1;
        this.focusX = -1;
        this.focusY = -1;
        this.listenersToRemove = new Set();
        this.tableNodeKey = tableNodeKey;
        this.editor = editor;
        this.table = {
          columns: 0,
          domRows: [],
          rows: 0,
        };
        this.tableSelection = null;
        this.anchorCellNodeKey = null;
        this.focusCellNodeKey = null;
        this.anchorCell = null;
        this.focusCell = null;
        this.hasHijackedSelectionStyles = false;
        this.isSelecting = false;
        this.isPointerDrag = false;
        this.pointerStartCell = null;
        this.pointerType = null;
        this.abortController = new AbortController();
        this.listenerOptions = {
          signal: this.abortController.signal,
        };
        this.trackTable();
      }
      var _proto5 = TableObserver.prototype;
      _proto5.getTable = function getTable() {
        return this.table;
      };
      _proto5.removeListeners = function removeListeners() {
        this.abortController.abort("removeListeners");
        Array.from(this.listenersToRemove).forEach(function (removeListener) {
          return removeListener();
        });
        this.listenersToRemove.clear();
      };
      _proto5.$lookup = function $lookup() {
        return $getTableAndElementByKey(this.tableNodeKey, this.editor);
      };
      _proto5.trackTable = function trackTable() {
        var _this5 = this;
        var observer = new MutationObserver(function (records) {
          _this5.editor.read("latest", function () {
            var gridNeedsRedraw = false;
            for (var i = 0; i < records.length; i++) {
              var record = records[i];
              var target = record.target;
              var nodeName = target.nodeName;
              if (
                nodeName === "TABLE" ||
                nodeName === "TBODY" ||
                nodeName === "THEAD" ||
                nodeName === "TR"
              ) {
                gridNeedsRedraw = true;
                break;
              }
            }
            if (!gridNeedsRedraw) {
              return;
            }
            var _this5$$lookup = _this5.$lookup(),
              tableNode = _this5$$lookup.tableNode,
              tableElement = _this5$$lookup.tableElement;
            _this5.table = getTable(tableNode, tableElement);
          });
        });
        this.listenersToRemove.add(function () {
          return observer.disconnect();
        });
        this.editor.read("latest", function () {
          var _this5$$lookup2 = _this5.$lookup(),
            tableNode = _this5$$lookup2.tableNode,
            tableElement = _this5$$lookup2.tableElement;
          _this5.table = getTable(tableNode, tableElement);
          observer.observe(tableElement, {
            attributes: true,
            childList: true,
            subtree: true,
          });
        });
      };
      _proto5.$clearHighlight = function $clearHighlight(setEmptySelection) {
        if (setEmptySelection === void 0) {
          setEmptySelection = true;
        }
        var editor = this.editor;
        this.isHighlightingCells = false;
        this.anchorX = -1;
        this.anchorY = -1;
        this.focusX = -1;
        this.focusY = -1;
        this.tableSelection = null;
        this.anchorCellNodeKey = null;
        this.focusCellNodeKey = null;
        this.anchorCell = null;
        this.focusCell = null;
        this.hasHijackedSelectionStyles = false;
        this.$enableHighlightStyle();
        var _this$$lookup = this.$lookup(),
          tableNode = _this$$lookup.tableNode,
          tableElement = _this$$lookup.tableElement;
        var grid = getTable(tableNode, tableElement);
        $updateDOMForSelection(editor, grid, null);
        if (setEmptySelection && require("Lexical").$getSelection() !== null) {
          require("Lexical").$setSelection(null);
          editor.dispatchCommand(require("Lexical").SELECTION_CHANGE_COMMAND);
        }
      };
      _proto5.$enableHighlightStyle = function $enableHighlightStyle() {
        var editor = this.editor;
        var _this$$lookup2 = this.$lookup(),
          tableElement = _this$$lookup2.tableElement;
        require("Lexical").removeClassNamesFromElement(
          tableElement,
          editor._config.theme.tableSelection,
        );
        tableElement.classList.remove("disable-selection");
        this.hasHijackedSelectionStyles = false;
      };
      _proto5.$disableHighlightStyle = function $disableHighlightStyle() {
        var _this$$lookup3 = this.$lookup(),
          tableElement = _this$$lookup3.tableElement;
        require("Lexical").addClassNamesToElement(
          tableElement,
          this.editor._config.theme.tableSelection,
        );
        this.hasHijackedSelectionStyles = true;
      };
      _proto5.$updateTableTableSelection = function $updateTableTableSelection(
        selection,
      ) {
        if (selection !== null) {
          if (!(selection.tableKey === this.tableNodeKey)) {
            formatDevErrorMessage(
              "TableObserver.$updateTableTableSelection: selection.tableKey !== this.tableNodeKey ('" +
                selection.tableKey +
                "' !== '" +
                this.tableNodeKey +
                "')",
            );
          }
          var editor = this.editor;
          this.tableSelection = selection;
          this.isHighlightingCells = true;
          this.$disableHighlightStyle();
          this.updateDOMSelection();
          $updateDOMForSelection(editor, this.table, this.tableSelection);
        } else {
          this.$clearHighlight();
        }
      };
      _proto5.updateDOMSelection = function updateDOMSelection() {
        if (this.anchorCell !== null && this.focusCell !== null) {
          var domSelection = require("Lexical").getDOMSelection(
            this.editor._window,
          );

          if (domSelection && domSelection.rangeCount > 0) {
            domSelection.removeAllRanges();
          }
        }
      };
      _proto5.$setFocusCellForSelection = function $setFocusCellForSelection(
        cell,
        ignoreStart,
      ) {
        if (ignoreStart === void 0) {
          ignoreStart = false;
        }
        var editor = this.editor;
        var _this$$lookup4 = this.$lookup(),
          tableNode = _this$$lookup4.tableNode;
        var cellX = cell.x;
        var cellY = cell.y;
        this.focusCell = cell;

        if (!this.isHighlightingCells) {
          var shouldEnable =
            ignoreStart ||
            this.anchorX !== cellX ||
            this.anchorY !== cellY ||
            (this.tableSelection != null && this.anchorCellNodeKey != null);
          if (shouldEnable) {
            this.isHighlightingCells = true;
            this.$disableHighlightStyle();
          }
        }

        if (
          this.focusX !== -1 &&
          this.focusY !== -1 &&
          cellX === this.focusX &&
          cellY === this.focusY
        ) {
          return false;
        }
        this.focusX = cellX;
        this.focusY = cellY;
        if (this.isHighlightingCells) {
          var focusTableCellNode = $getNearestTableCellInTableFromDOMNode(
            tableNode,
            cell.elem,
          );
          if (this.tableSelection != null && this.anchorCellNodeKey != null) {
            var targetCellNode = focusTableCellNode;

            if (targetCellNode === null && ignoreStart) {
              targetCellNode = tableNode.getCellNodeFromCords(
                cellX,
                cellY,
                this.table,
              );
            }
            if (targetCellNode !== null) {
              var anchorTableCell = this.$getAnchorTableCellOrThrow();
              this.focusCellNodeKey = targetCellNode.getKey();
              this.tableSelection = $createTableSelectionFrom(
                tableNode,
                anchorTableCell,
                targetCellNode,
              );
              require("Lexical").$setSelection(this.tableSelection);
              editor.dispatchCommand(
                require("Lexical").SELECTION_CHANGE_COMMAND,
              );
              $updateDOMForSelection(editor, this.table, this.tableSelection);
              return true;
            }
          }
        }
        return false;
      };
      _proto5.$getAnchorTableCell = function $getAnchorTableCell() {
        var node = this.anchorCellNodeKey
          ? require("Lexical").$getNodeByKey(this.anchorCellNodeKey)
          : null;
        return $isTableCellNode(node) ? node : null;
      };
      _proto5.$getAnchorTableCellOrThrow =
        function $getAnchorTableCellOrThrow() {
          var anchorTableCell = this.$getAnchorTableCell();
          if (!(anchorTableCell !== null)) {
            formatDevErrorMessage("TableObserver anchorTableCell is null");
          }
          return anchorTableCell;
        };
      _proto5.$getFocusTableCell = function $getFocusTableCell() {
        var node = this.focusCellNodeKey
          ? require("Lexical").$getNodeByKey(this.focusCellNodeKey)
          : null;
        return $isTableCellNode(node) ? node : null;
      };
      _proto5.$getFocusTableCellOrThrow = function $getFocusTableCellOrThrow() {
        var focusTableCell = this.$getFocusTableCell();
        if (!(focusTableCell !== null)) {
          formatDevErrorMessage("TableObserver focusTableCell is null");
        }
        return focusTableCell;
      };
      _proto5.$setAnchorCellForSelection = function $setAnchorCellForSelection(
        cell,
      ) {
        this.isHighlightingCells = false;
        this.anchorCell = cell;
        this.anchorX = cell.x;
        this.anchorY = cell.y;

        this.focusX = -1;
        this.focusY = -1;
        this.focusCell = null;
        this.focusCellNodeKey = null;
        var _this$$lookup5 = this.$lookup(),
          tableNode = _this$$lookup5.tableNode;
        var anchorTableCellNode = $getNearestTableCellInTableFromDOMNode(
          tableNode,
          cell.elem,
        );
        if (anchorTableCellNode !== null) {
          var anchorNodeKey = anchorTableCellNode.getKey();
          if (this.tableSelection != null) {
            this.tableSelection = this.tableSelection.clone();
            this.tableSelection.set(
              tableNode.getKey(),
              anchorNodeKey,
              anchorNodeKey,
            );
          } else {
            this.tableSelection = $createTableSelectionFrom(
              tableNode,
              anchorTableCellNode,
              anchorTableCellNode,
            );
          }
          this.anchorCellNodeKey = anchorNodeKey;
        }
      };
      _proto5.$formatCells = function $formatCells(type) {
        var selection = require("Lexical").$getSelection();
        if (!$isTableSelection(selection)) {
          formatDevErrorMessage("Expected Table selection");
        }
        var formatSelection = require("Lexical").$createRangeSelection();
        var anchor = formatSelection.anchor;
        var focus = formatSelection.focus;
        var cellNodes = selection.getNodes().filter($isTableCellNode);
        if (!(cellNodes.length > 0)) {
          formatDevErrorMessage("No table cells present");
        }
        var paragraph = cellNodes[0].getFirstChild();
        var alignFormatWith = require("Lexical").$isParagraphNode(paragraph)
          ? paragraph.getFormatFlags(type, null)
          : null;
        cellNodes.forEach(function (cellNode) {
          anchor.set(cellNode.getKey(), 0, "element");
          focus.set(cellNode.getKey(), cellNode.getChildrenSize(), "element");
          formatSelection.formatText(type, alignFormatWith);
        });
        require("Lexical").$setSelection(selection);
        this.editor.dispatchCommand(
          require("Lexical").SELECTION_CHANGE_COMMAND,
        );
      };
      _proto5.$clearText = function $clearText() {
        var editor = this.editor;
        var tableNode = require("Lexical").$getNodeByKey(this.tableNodeKey);
        if (!$isTableNode(tableNode)) {
          throw new Error("Expected TableNode.");
        }
        var selection = require("Lexical").$getSelection();
        if (!$isTableSelection(selection)) {
          formatDevErrorMessage("Expected TableSelection");
        }
        var selectedNodes = selection.getNodes().filter($isTableCellNode);

        var cellCount = 0;
        for (var row of tableNode.getChildren()) {
          if ($isTableRowNode(row)) {
            cellCount += row.getChildrenSize();
          }
        }
        var isEntireTableSelected =
          cellCount > 0 &&
          selectedNodes.filter(function (cell) {
            var row = cell.getParent();
            return row !== null && row.getParent() === tableNode;
          }).length === cellCount;
        if (isEntireTableSelected) {
          tableNode.selectPrevious();
          var parent = tableNode.getParent();

          tableNode.remove();

          if (require("Lexical").$isRootNode(parent) && parent.isEmpty()) {
            editor.dispatchCommand(require("Lexical").INSERT_PARAGRAPH_COMMAND);
          }
          return;
        }
        selectedNodes.forEach(function (cellNode) {
          if (require("Lexical").$isElementNode(cellNode)) {
            var firstChild = cellNode.getFirstChild();
            var paragraphNode = require("Lexical").$isParagraphNode(firstChild)
              ? require("Lexical").$copyNode(firstChild)
              : require("Lexical").$createParagraphNode();
            var textNode = require("Lexical").$createTextNode();
            paragraphNode.append(textNode);
            cellNode.append(paragraphNode);
            cellNode.getChildren().forEach(function (child) {
              if (child !== paragraphNode) {
                child.remove();
              }
            });
          }
        });
        $updateDOMForSelection(editor, this.table, null);
        require("Lexical").$setSelection(null);
        editor.dispatchCommand(require("Lexical").SELECTION_CHANGE_COMMAND);
      };
      return TableObserver;
    })();

    var LEXICAL_ELEMENT_KEY = "__lexicalTableSelection";
    function $getTableNodeByKeyOrThrow(key) {
      var tableNode = require("Lexical").$getNodeByKeyOrThrow(key);
      if (!$isTableNode(tableNode)) {
        formatDevErrorMessage("Expected TableNode for key " + key);
      }
      return tableNode;
    }
    var isPointerDownOnEvent = function isPointerDownOnEvent(event) {
      return (event.buttons & 1) === 1;
    };

    var TAP_SLOP = 10;

    var AUTO_SCROLL_EDGE_ZONE = 40;
    var AUTO_SCROLL_MAX_STEP = 18;

    var AUTO_SCROLL_FPS = 60;
    var AUTO_SCROLL_MAX_ELAPSED_MS = 100;

    function autoScrollStep(pos, start, end, elapsed) {
      if (elapsed === void 0) {
        elapsed = 1000 / AUTO_SCROLL_FPS;
      }
      var speed = function speed(depth) {
        return Math.max(
          1,
          Math.round(
            (Math.max(
              1,
              Math.ceil(
                (Math.min(AUTO_SCROLL_EDGE_ZONE, depth) /
                  AUTO_SCROLL_EDGE_ZONE) *
                  AUTO_SCROLL_MAX_STEP,
              ),
            ) *
              elapsed *
              AUTO_SCROLL_FPS) /
              1000,
          ),
        );
      };
      if (pos <= start + AUTO_SCROLL_EDGE_ZONE) {
        return -speed(start + AUTO_SCROLL_EDGE_ZONE - pos);
      }
      if (pos >= end - AUTO_SCROLL_EDGE_ZONE) {
        return speed(pos - (end - AUTO_SCROLL_EDGE_ZONE));
      }
      return 0;
    }
    function isHTMLTableElement(el) {
      return require("Lexical").isHTMLElement(el) && el.nodeName === "TABLE";
    }
    function getTableElement(tableNode, dom) {
      if (!dom) {
        return dom;
      }
      var element = isHTMLTableElement(dom) ? dom : dom.querySelector("table");
      if (!isHTMLTableElement(element)) {
        formatDevErrorMessage(
          "getTableElement: Expecting table in DOM node for " +
            tableNode.constructor.name +
            " of type " +
            tableNode.getType() +
            " with key " +
            tableNode.getKey() +
            ", not " +
            dom.nodeName,
        );
      }
      return element;
    }
    function getEditorWindow(editor) {
      return editor._window;
    }
    function $findParentTableCellNodeInTable(tableNode, node) {
      for (
        var currentNode = node, lastTableCellNode = null;
        currentNode !== null;
        currentNode = currentNode.getParent()
      ) {
        if (tableNode.is(currentNode)) {
          return lastTableCellNode;
        } else if ($isTableCellNode(currentNode)) {
          lastTableCellNode = currentNode;
        }
      }
      return null;
    }
    var ARROW_KEY_COMMANDS_WITH_DIRECTION = [
      [_require_Lexical.KEY_ARROW_DOWN_COMMAND, "down"],
      [_require_Lexical.KEY_ARROW_UP_COMMAND, "up"],
      [_require_Lexical.KEY_ARROW_LEFT_COMMAND, "backward"],
      [_require_Lexical.KEY_ARROW_RIGHT_COMMAND, "forward"],
    ];
    var DELETE_TEXT_COMMANDS = [
      _require_Lexical.DELETE_WORD_COMMAND,
      _require_Lexical.DELETE_CHARACTER_COMMAND,
    ];
    var DELETE_KEY_COMMANDS = [
      _require_Lexical.KEY_BACKSPACE_COMMAND,
      _require_Lexical.KEY_DELETE_COMMAND,
    ];
    function registerTableWindowHandlers(editor, tableObservers) {
      return editor.registerRootListener(function (rootElement) {
        if (rootElement === null) {
          return;
        }
        var editorWindow = editor._window;
        if (editorWindow === null) {
          return;
        }
        var pointerDownCallback = function pointerDownCallback(event) {
          tableObservers.touchTapCellKey = null;

          var target = require("Lexical").getComposedEventTarget(event);
          if (
            event.button !== 0 ||
            !require("Lexical").isDOMNode(target) ||
            !rootElement.contains(target)
          ) {
            return;
          }

          var cellInfo = getTableObserverFromCellNode(target);
          var selectionInfo =
            cellInfo !== null && cellInfo.tableObserver.editor === editor
              ? cellInfo
              : null;
          editor.update(function () {
            var selection = require("Lexical").$getSelection();
            if ($isTableSelection(selection)) {
              for (var _ref6 of tableObservers.observers.values()) {
                var observer = _ref6[0];
                observer.$clearHighlight(false);
              }
              require("Lexical").$setSelection(null);
              editor.dispatchCommand(
                require("Lexical").SELECTION_CHANGE_COMMAND,
              );
            }
            if (!selectionInfo) {
              return;
            }
            var tableObserver = selectionInfo.tableObserver,
              tableElement = selectionInfo.tableElement,
              cellElement = selectionInfo.cellElement;
            $handleTableClick(
              editor,
              event,
              cellElement,
              tableElement,
              tableObserver,
              tableObservers,
            );
          });
        };
        var clearTouchTap = function clearTouchTap() {
          tableObservers.touchTapCellKey = null;
        };
        return require("Lexical").mergeRegister(
          require("Lexical").registerEventListener(
            editorWindow,
            "pointerdown",
            pointerDownCallback,
          ),

          require("Lexical").registerEventListeners(
            editorWindow,
            {
              blur: clearTouchTap,
              keydown: clearTouchTap,
            },
            {
              capture: true,
            },
          ),
          clearTouchTap,
        );
      });
    }
    function $handleTableClick(
      editor,
      event,
      selectedDOMCell,
      tableElement,
      tableObserver,
      tableObservers,
    ) {
      var editorWindow = editor._window;
      if (!editorWindow) {
        return;
      }
      var createPointerHandlers = function createPointerHandlers(startingCell) {
        if (tableObserver.isSelecting) {
          return;
        }
        tableObserver.isSelecting = true;
        tableObserver.isPointerDrag = false;
        tableObserver.pointerStartCell = startingCell;
        var isTouch = event.pointerType === "touch";

        var gesturePointerId = event.pointerId;
        var startClientX = event.clientX;
        var startClientY = event.clientY;

        var hasAnchorForGesture = !isTouch;

        if (!isTouch && tableObserver.anchorCell === null) {
          editor.update(function () {
            tableObserver.$setAnchorCellForSelection(startingCell);
          });
        }
        var lastClientX = event.clientX;
        var lastClientY = event.clientY;
        var autoScrollRafId = null;

        var lastAutoScrollTime;

        var removeGestureListeners = null;

        var isGesturePointer = function isGesturePointer(pointerEvent) {
          return pointerEvent.pointerId === gesturePointerId;
        };

        var isBeyondTapSlop = function isBeyondTapSlop(clientX, clientY) {
          return !(
            Math.abs(clientX - startClientX) <= TAP_SLOP &&
            Math.abs(clientY - startClientY) <= TAP_SLOP
          );
        };
        var stopSelecting = function stopSelecting() {
          tableObserver.isSelecting = false;
          tableObserver.isPointerDrag = false;
          tableObserver.pointerStartCell = null;
          if (autoScrollRafId !== null) {
            editorWindow.cancelAnimationFrame(autoScrollRafId);
            autoScrollRafId = null;
          }
          if (removeGestureListeners !== null) {
            removeGestureListeners();
            removeGestureListeners = null;
          }
        };

        var resolveFocusCellFromPoint = function resolveFocusCellFromPoint(
          clientX,
          clientY,
        ) {
          var tableRoot = tableElement.getRootNode();
          if (
            !require("Lexical").isDOMDocumentNode(tableRoot) &&
            !require("Lexical").isDOMShadowRoot(tableRoot)
          ) {
            return null;
          }
          for (var el of tableRoot.elementsFromPoint(clientX, clientY)) {
            var cell = getDOMCellInTableFromTarget(tableElement, el);
            if (cell) {
              return cell;
            }
          }
          return null;
        };
        var applyFocusCell = function applyFocusCell(focusCell, override) {
          if (
            !hasAnchorForGesture &&
            (!tableObserver.isPointerDrag ||
              focusCell.elem === startingCell.elem)
          ) {
            return;
          }

          if (tableObserver.anchorCell === null || !hasAnchorForGesture) {
            var anchorCell = hasAnchorForGesture ? focusCell : startingCell;
            editor.update(function () {
              tableObserver.$setAnchorCellForSelection(anchorCell);
            });
          }
          hasAnchorForGesture = true;
          if (
            tableObserver.focusCell === null ||
            focusCell.elem !== tableObserver.focusCell.elem
          ) {
            tableObservers.setNextFocus({
              focusCell: focusCell,
              override: override,
              tableKey: tableObserver.tableNodeKey,
            });
            editor.dispatchCommand(require("Lexical").SELECTION_CHANGE_COMMAND);
          }
        };

        var findScrollContainer = function findScrollContainer(axis) {
          for (var el = tableElement.parentElement; el; el = el.parentElement) {
            var canScroll =
              axis === "x"
                ? el.scrollWidth > el.clientWidth
                : el.scrollHeight > el.clientHeight;
            if (canScroll) {
              var style = editorWindow.getComputedStyle(el);
              var overflow = axis === "x" ? style.overflowX : style.overflowY;
              if (overflow === "auto" || overflow === "scroll") {
                return el;
              }
            }
          }
          return null;
        };

        var scrollAxis = function scrollAxis(container, pos, axis, elapsed) {
          var start;
          var end;
          if (container === null) {
            start = 0;
            end =
              axis === "x" ? editorWindow.innerWidth : editorWindow.innerHeight;
          } else {
            var rect = container.getBoundingClientRect();
            start = axis === "x" ? rect.left : rect.top;
            end = axis === "x" ? rect.right : rect.bottom;
          }
          var step = autoScrollStep(pos, start, end, elapsed);
          if (step === 0) {
            return false;
          }
          if (container === null) {
            var _before =
              axis === "x" ? editorWindow.scrollX : editorWindow.scrollY;
            editorWindow.scrollBy(
              axis === "x" ? step : 0,
              axis === "x" ? 0 : step,
            );
            return (
              (axis === "x" ? editorWindow.scrollX : editorWindow.scrollY) !==
              _before
            );
          }
          if (axis === "x") {
            var _before2 = container.scrollLeft;
            container.scrollLeft += step;
            return container.scrollLeft !== _before2;
          }
          var before = container.scrollTop;
          container.scrollTop += step;
          return container.scrollTop !== before;
        };

        var clampHitPoint = function clampHitPoint(hContainer, vContainer) {
          var x = lastClientX;
          var y = lastClientY;
          if (hContainer === null) {
            x = Math.min(Math.max(x, 1), editorWindow.innerWidth - 1);
          } else {
            var rect = hContainer.getBoundingClientRect();
            x = Math.min(Math.max(x, rect.left + 1), rect.right - 1);
          }
          if (vContainer === null) {
            y = Math.min(Math.max(y, 1), editorWindow.innerHeight - 1);
          } else {
            var _rect = vContainer.getBoundingClientRect();
            y = Math.min(Math.max(y, _rect.top + 1), _rect.bottom - 1);
          }
          return [x, y];
        };
        var isNearScrollEdge = function isNearScrollEdge() {
          var hContainer = findScrollContainer("x");
          if (hContainer !== null) {
            var rect = hContainer.getBoundingClientRect();
            if (autoScrollStep(lastClientX, rect.left, rect.right) !== 0) {
              return true;
            }
          }
          var vContainer = findScrollContainer("y");
          var vStart =
            vContainer === null ? 0 : vContainer.getBoundingClientRect().top;
          var vEnd =
            vContainer === null
              ? editorWindow.innerHeight
              : vContainer.getBoundingClientRect().bottom;
          return autoScrollStep(lastClientY, vStart, vEnd) !== 0;
        };
        var _tickAutoScroll = function tickAutoScroll(time) {
          autoScrollRafId = null;
          if (!tableObserver.isSelecting) {
            return;
          }

          var elapsed =
            time > lastAutoScrollTime
              ? Math.min(time - lastAutoScrollTime, AUTO_SCROLL_MAX_ELAPSED_MS)
              : 1000 / AUTO_SCROLL_FPS;
          lastAutoScrollTime = time;
          var hContainer = findScrollContainer("x");
          var vContainer = findScrollContainer("y");

          var scrolledX =
            hContainer !== null &&
            scrollAxis(hContainer, lastClientX, "x", elapsed);
          var scrolledY = scrollAxis(vContainer, lastClientY, "y", elapsed);
          if (scrolledX || scrolledY) {
            var _clampHitPoint = clampHitPoint(hContainer, vContainer),
              hitX = _clampHitPoint[0],
              hitY = _clampHitPoint[1];
            var focusCell = resolveFocusCellFromPoint(hitX, hitY);
            if (focusCell) {
              applyFocusCell(focusCell, false);
            }
            autoScrollRafId =
              editorWindow.requestAnimationFrame(_tickAutoScroll);
          }
        };
        var maybeStartAutoScroll = function maybeStartAutoScroll() {
          if (
            autoScrollRafId !== null ||
            (isTouch && !tableObserver.isPointerDrag) ||
            !isNearScrollEdge()
          ) {
            return;
          }
          lastAutoScrollTime = Infinity;
          autoScrollRafId = editorWindow.requestAnimationFrame(_tickAutoScroll);
        };
        var onPointerUp = function onPointerUp(upEvent) {
          if (isGesturePointer(upEvent)) {
            if (isBeyondTapSlop(upEvent.clientX, upEvent.clientY)) {
              tableObservers.touchTapCellKey = null;
            }
            stopSelecting();
          }
        };

        var onPointerGestureEnd = function onPointerGestureEnd(endEvent) {
          if (isGesturePointer(endEvent)) {
            tableObservers.touchTapCellKey = null;
            stopSelecting();
          }
        };
        var onPointerMove = function onPointerMove(moveEvent) {
          if (!isGesturePointer(moveEvent)) {
            return;
          }
          if (!isPointerDownOnEvent(moveEvent) && tableObserver.isSelecting) {
            tableObservers.touchTapCellKey = null;
            stopSelecting();
            return;
          }
          var moveTarget = require("Lexical").getComposedEventTarget(moveEvent);
          if (!require("Lexical").isDOMNode(moveTarget)) {
            return;
          }
          lastClientX = moveEvent.clientX;
          lastClientY = moveEvent.clientY;
          if (
            !tableObserver.isPointerDrag &&
            isBeyondTapSlop(lastClientX, lastClientY)
          ) {
            tableObserver.isPointerDrag = true;
            tableObservers.touchTapCellKey = null;
          }
          var focusCell = null;

          var override = !(
            require("Lexical").IS_FIREFOX || tableElement.contains(moveTarget)
          );
          if (override) {
            focusCell = getDOMCellInTableFromTarget(tableElement, moveTarget);
          } else {
            focusCell = resolveFocusCellFromPoint(
              moveEvent.clientX,
              moveEvent.clientY,
            );
          }
          if (focusCell) {
            applyFocusCell(focusCell, override);
          }

          maybeStartAutoScroll();
        };
        removeGestureListeners = require("Lexical").registerEventListeners(
          editorWindow,
          {
            lostpointercapture: onPointerGestureEnd,
            pointercancel: onPointerGestureEnd,
            pointermove: onPointerMove,
            pointerup: onPointerUp,
          },
          tableObserver.listenerOptions,
        );
      };
      tableObserver.pointerType = event.pointerType;
      if (
        event.pointerType === "touch" &&
        !event.shiftKey &&
        !tableObserver.isSelecting
      ) {
        var cellNode = require("Lexical").$getNearestNodeFromDOMNode(
          selectedDOMCell.elem,
        );
        tableObservers.touchTapCellKey = cellNode ? cellNode.getKey() : null;
      }
      var tableNode = $getTableNodeByKeyOrThrow(tableObserver.tableNodeKey);
      var prevSelection = require("Lexical").$getPreviousSelection();

      var prevAnchorNestedCell =
        require("Lexical").$isRangeSelection(prevSelection) ||
        $isTableSelection(prevSelection)
          ? $findCellNode(prevSelection.anchor.getNode())
          : null;
      var isShiftClickIntoNestedTable =
        prevAnchorNestedCell !== null &&
        prevAnchorNestedCell.isParentOf(tableNode);
      if (
        require("Lexical").IS_FIREFOX &&
        event.shiftKey &&
        (require("Lexical").$isRangeSelection(prevSelection) ||
          $isTableSelection(prevSelection)) &&
        ($isSelectionInTable(prevSelection, tableNode) ||
          isShiftClickIntoNestedTable)
      ) {
        var prevAnchorNode = prevSelection.anchor.getNode();
        var prevAnchorCell = $findParentTableCellNodeInTable(
          tableNode,
          prevSelection.anchor.getNode(),
        );
        if (prevAnchorCell) {
          var prevAnchorDOMCell = $getObserverCellFromCellNodeOrThrow(
            tableObserver,
            prevAnchorCell,
          );

          if (prevAnchorDOMCell.elem !== selectedDOMCell.elem) {
            tableObserver.$setAnchorCellForSelection(prevAnchorDOMCell);
            tableObserver.$setFocusCellForSelection(selectedDOMCell);
            stopEvent(event);
          } else if (event.pointerType !== "touch") {
            tableObserver.$setAnchorCellForSelection(selectedDOMCell);
          }
        } else {
          var newSelection = tableNode.isBefore(prevAnchorNode)
            ? tableNode.selectStart()
            : tableNode.selectEnd();
          newSelection.anchor.set(
            prevSelection.anchor.key,
            prevSelection.anchor.offset,
            prevSelection.anchor.type,
          );

          stopEvent(event);
        }
      } else {
        if (event.pointerType !== "touch") {
          tableObserver.$setAnchorCellForSelection(selectedDOMCell);
        }
      }

      createPointerHandlers(selectedDOMCell);
    }
    function applyTableHandlers(
      tableNode,
      element,
      editor,
      hasTabHandler,
      tableObservers,
    ) {
      var rootElement = editor.getRootElement();
      var editorWindow = getEditorWindow(editor);
      if (!(rootElement !== null && editorWindow !== null)) {
        formatDevErrorMessage(
          "applyTableHandlers: editor has no root element set",
        );
      }
      var tableObserver = new _TableObserver(editor, tableNode.getKey());
      var tableElement = getTableElement(tableNode, element);
      attachTableObserverToTableElement(tableElement, tableObserver);
      tableObserver.listenersToRemove.add(function () {
        return detachTableObserverFromTableElement(tableElement, tableObserver);
      });
      var onTripleClick = function onTripleClick(event) {
        var target = require("Lexical").getComposedEventTarget(event);
        if (event.detail >= 3 && require("Lexical").isDOMNode(target)) {
          var targetCell = getDOMCellFromTarget(target);
          if (targetCell !== null) {
            event.preventDefault();
          }
        }
      };
      tableObserver.listenersToRemove.add(
        require("Lexical").registerEventListener(
          tableElement,
          "mousedown",
          onTripleClick,
          tableObserver.listenerOptions,
        ),
      );
      var _loop3 = function _loop3() {
        var command = _ref8[0];
        var direction = _ref8[1];
        tableObserver.listenersToRemove.add(
          editor.registerCommand(
            command,
            function (event) {
              return $handleArrowKey(
                editor,
                event,
                direction,
                tableNode,
                tableObserver,
                tableObservers,
              );
            },
            require("Lexical").COMMAND_PRIORITY_HIGH,
          ),
        );
      };
      for (var _ref8 of ARROW_KEY_COMMANDS_WITH_DIRECTION) {
        _loop3();
      }
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").KEY_ESCAPE_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if ($isTableSelection(selection)) {
              var focusCellNode = $findParentTableCellNodeInTable(
                tableNode,
                selection.focus.getNode(),
              );
              if (focusCellNode !== null) {
                stopEvent(event);
                focusCellNode.selectEnd();
                return true;
              }
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      var $deleteLineHandler = function $deleteLineHandler() {
        var selection = require("Lexical").$getSelection();
        if (!$isSelectionInTable(selection, tableNode)) {
          return false;
        }
        if ($isTableSelection(selection)) {
          tableObserver.$clearText();
          return true;
        }
        return false;
      };

      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").DELETE_LINE_COMMAND,
          $deleteLineHandler,
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      var $deleteCellHandler = function $deleteCellHandler(event) {
        var selection = require("Lexical").$getSelection();
        if (
          !(
            $isTableSelection(selection) ||
            require("Lexical").$isRangeSelection(selection)
          )
        ) {
          return false;
        }

        var isAnchorInside = tableNode.isParentOf(selection.anchor.getNode());
        var isFocusInside = tableNode.isParentOf(selection.focus.getNode());
        if (isAnchorInside !== isFocusInside) {
          var tablePoint = isAnchorInside ? "anchor" : "focus";
          var outerPoint = isAnchorInside ? "focus" : "anchor";
          var isBefore = selection[tablePoint].isBefore(selection[outerPoint]);

          var _selection$outerPoint = selection[outerPoint],
            key = _selection$outerPoint.key,
            offset = _selection$outerPoint.offset,
            type = _selection$outerPoint.type;

          var newSelection =
            tableNode[isBefore ? "selectPrevious" : "selectNext"]();

          var landedIn = $findTableNode(newSelection[tablePoint].getNode());
          if (landedIn !== null && !landedIn.isParentOf(tableNode)) {
            var outerNode = require("Lexical").$getNodeByKeyOrThrow(key);
            var edge = tableNode;
            for (
              var parent = edge.getParent();
              parent !== null &&
              parent.getParent() !== null &&
              !$isTableCellNode(parent) &&
              !parent.is(outerNode) &&
              !parent.isParentOf(outerNode) &&
              (isBefore ? edge.getPreviousSibling() : edge.getNextSibling()) ===
                null;
              parent = edge.getParent()
            ) {
              edge = parent;
            }

            var cell = edge.getParent();
            var cellTable = $isTableCellNode(cell)
              ? $findTableNode(cell)
              : null;
            if (cellTable === null || cellTable.isParentOf(outerNode)) {
              require("Lexical").$setPointFromCaret(
                newSelection[tablePoint],
                require("Lexical").$getSiblingCaret(
                  edge,
                  isBefore ? "previous" : "next",
                ),
              );
            }
          }

          newSelection[outerPoint].set(key, offset, type);

          return false;
        }
        if (!$isSelectionInTable(selection, tableNode)) {
          return false;
        }
        if ($isTableSelection(selection)) {
          if (event) {
            event.preventDefault();
            event.stopPropagation();
          }
          tableObserver.$clearText();
          return true;
        }
        return false;
      };
      for (var command of DELETE_KEY_COMMANDS) {
        tableObserver.listenersToRemove.add(
          editor.registerCommand(
            command,
            $deleteCellHandler,
            require("Lexical").COMMAND_PRIORITY_HIGH,
          ),
        );
      }
      for (var _command of DELETE_TEXT_COMMANDS) {
        tableObserver.listenersToRemove.add(
          editor.registerCommand(
            _command,
            function () {
              return $deleteCellHandler(null);
            },
            require("Lexical").COMMAND_PRIORITY_HIGH,
          ),
        );
      }
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").CUT_COMMAND,
          function (event) {
            var selection = require("Lexical").$getSelection();
            if (selection) {
              if (
                !(
                  $isTableSelection(selection) ||
                  require("Lexical").$isRangeSelection(selection)
                )
              ) {
                return false;
              }

              void require("LexicalClipboard").copyToClipboard(
                editor,
                require("LexicalUtils").objectKlassEquals(event, ClipboardEvent)
                  ? event
                  : null,
                require("LexicalClipboard").$getClipboardDataFromSelection(
                  selection,
                ),
              );
              var intercepted = $deleteCellHandler(event);
              if (require("Lexical").$isRangeSelection(selection)) {
                selection.removeText();
                return true;
              }
              return intercepted;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );

      var doc = rootElement.ownerDocument;
      tableObserver.listenersToRemove.add(
        require("Lexical").registerEventListener(
          doc,
          "paste",
          function (event) {
            if (event.defaultPrevented) {
              return;
            }
            var shouldIntercept = editor.read("latest", function () {
              var selection = require("Lexical").$getSelection();
              return (
                rootElement.contains(doc.activeElement) &&
                $isTableSelection(selection) &&
                $isSelectionInTable(selection, tableNode)
              );
            });
            if (shouldIntercept) {
              event.preventDefault();
              editor.dispatchCommand(require("Lexical").PASTE_COMMAND, event);
            }
          },
        ),
      );

      tableObserver.listenersToRemove.add(
        require("Lexical").registerEventListener(doc, "copy", function (event) {
          if (event.defaultPrevented) {
            return;
          }
          var target = require("Lexical").getComposedEventTarget(event);
          if (
            target === rootElement ||
            (require("Lexical").isDOMNode(target) &&
              rootElement.contains(target))
          ) {
            return;
          }
          var shouldIntercept = editor.read("latest", function () {
            var selection = require("Lexical").$getSelection();
            return (
              rootElement.contains(
                require("Lexical").getActiveElement(rootElement),
              ) &&
              $isTableSelection(selection) &&
              $isSelectionInTable(selection, tableNode)
            );
          });
          if (shouldIntercept) {
            event.preventDefault();
            editor.dispatchCommand(require("Lexical").COPY_COMMAND, event);
          }
        }),
      );
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").FORMAT_TEXT_COMMAND,
          function (payload) {
            var selection = require("Lexical").$getSelection();
            if (!$isSelectionInTable(selection, tableNode)) {
              return false;
            }
            if ($isTableSelection(selection)) {
              tableObserver.$formatCells(payload);
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").FORMAT_ELEMENT_COMMAND,
          function (formatType) {
            var selection = require("Lexical").$getSelection();
            if (
              !$isTableSelection(selection) ||
              !$isSelectionInTable(selection, tableNode)
            ) {
              return false;
            }
            var anchorNode = selection.anchor.getNode();
            var focusNode = selection.focus.getNode();
            if (!$isTableCellNode(anchorNode) || !$isTableCellNode(focusNode)) {
              return false;
            }
            var _$computeTableMap1 = $computeTableMap(
                tableNode,
                anchorNode,
                focusNode,
              ),
              tableMap = _$computeTableMap1[0],
              anchorCell = _$computeTableMap1[1],
              focusCell = _$computeTableMap1[2];

            var _$computeTableCellRec3 = $computeTableCellRectBoundary(
                tableMap,
                anchorCell,
                focusCell,
              ),
              minColumn = _$computeTableCellRec3.minColumn,
              maxColumn = _$computeTableCellRec3.maxColumn,
              minRow = _$computeTableCellRec3.minRow,
              maxRow = _$computeTableCellRec3.maxRow;
            if (
              minRow === 0 &&
              minColumn === 0 &&
              maxRow === tableMap.length - 1 &&
              maxColumn === tableMap[0].length - 1
            ) {
              tableNode.setFormat(formatType);
              return true;
            }
            var visited = new Set();
            for (var i = minRow; i <= maxRow; i++) {
              for (var j = minColumn; j <= maxColumn; j++) {
                var value = tableMap[i][j];
                if (value === undefined) {
                  continue;
                }
                var cell = value.cell;
                if (visited.has(cell)) {
                  continue;
                }
                visited.add(cell);
                cell.setFormat(formatType);
                var cellChildren = cell.getChildren();
                for (var k = 0; k < cellChildren.length; k++) {
                  var child = cellChildren[k];
                  if (
                    require("Lexical").$isElementNode(child) &&
                    !child.isInline()
                  ) {
                    child.setFormat(formatType);
                  }
                }
              }
            }
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").CONTROLLED_TEXT_INSERTION_COMMAND,
          function (payload) {
            var selection = require("Lexical").$getSelection();
            if (!$isSelectionInTable(selection, tableNode)) {
              return false;
            }
            if ($isTableSelection(selection)) {
              tableObserver.$clearHighlight();
              return false;
            } else if (require("Lexical").$isRangeSelection(selection)) {
              var tableCellNode = require("Lexical").$findMatchingParent(
                selection.anchor.getNode(),
                function (n) {
                  return $isTableCellNode(n);
                },
              );
              if (!$isTableCellNode(tableCellNode)) {
                return false;
              }
              if (typeof payload === "string") {
                var edgePosition = $getTableEdgeCursorPosition(
                  editor,
                  selection,
                  tableNode,
                );
                if (edgePosition) {
                  $insertParagraphAtTableEdge(edgePosition, tableNode, [
                    require("Lexical").$createTextNode(payload),
                  ]);
                  return true;
                }
              }
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      if (hasTabHandler) {
        tableObserver.listenersToRemove.add(
          editor.registerCommand(
            require("Lexical").KEY_TAB_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                !require("Lexical").$isRangeSelection(selection) ||
                !selection.isCollapsed() ||
                !$isSelectionInTable(selection, tableNode)
              ) {
                return false;
              }
              var tableCellNode = $findCellNode(selection.anchor.getNode());
              if (
                tableCellNode === null ||
                !tableNode.is($findTableNode(tableCellNode))
              ) {
                return false;
              }
              stopEvent(event);
              $selectAdjacentCell(
                tableCellNode,
                event.shiftKey ? "previous" : "next",
              );
              return true;
            },
            require("Lexical").COMMAND_PRIORITY_HIGH,
          ),
        );
      }
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").FOCUS_COMMAND,
          function (payload) {
            return tableNode.isSelected();
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      tableObserver.listenersToRemove.add(
        editor.registerCommand(
          require("Lexical").INSERT_PARAGRAPH_COMMAND,
          function () {
            var selection = require("Lexical").$getSelection();
            if (
              !require("Lexical").$isRangeSelection(selection) ||
              !selection.isCollapsed() ||
              !$isSelectionInTable(selection, tableNode)
            ) {
              return false;
            }
            var edgePosition = $getTableEdgeCursorPosition(
              editor,
              selection,
              tableNode,
            );
            if (edgePosition) {
              $insertParagraphAtTableEdge(edgePosition, tableNode);
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
      );
      return tableObserver;
    }

    function $handleTableSelectionChangeCommand(tableObservers, editor) {
      var selection = require("Lexical").$getSelection();
      var prevSelection = require("Lexical").$getPreviousSelection();
      var nextFocus = tableObservers.getAndClearNextFocus();
      if (
        nextFocus !== null &&
        $isTableNode(require("Lexical").$getNodeByKey(nextFocus.tableKey))
      ) {
        var tableKey = nextFocus.tableKey,
          focusCell = nextFocus.focusCell;
        var observerAndTable = tableObservers.observers.get(tableKey);
        if (!!!observerAndTable) {
          formatDevErrorMessage(
            "tableObserver not found for tableKey: " + tableKey,
          );
        }
        var tableObserver = observerAndTable[0];
        if (
          $isTableSelection(selection) &&
          selection.tableKey === tableObserver.tableNodeKey
        ) {
          if (
            focusCell.x === tableObserver.focusX &&
            focusCell.y === tableObserver.focusY
          ) {
            return false;
          } else {
            tableObserver.$setFocusCellForSelection(focusCell);
            return true;
          }
        } else if (
          tableObserver.anchorCell !== null &&
          tableObserver.anchorCellNodeKey !== null &&
          focusCell.elem !== tableObserver.anchorCell.elem &&
          tableObserver.tableSelection !== null
        ) {
          tableObserver.$setFocusCellForSelection(focusCell, true);
          return true;
        }
      }
      var shouldCheckSelectionForTable =
        tableObservers.getAndClearShouldCheckSelectionForTable();

      if (
        !!shouldCheckSelectionForTable &&
        require("Lexical").$isRangeSelection(prevSelection) &&
        require("Lexical").$isRangeSelection(selection) &&
        selection.isCollapsed()
      ) {
        var tableNode = require("Lexical").$getNodeByKey(
          shouldCheckSelectionForTable,
        );
        if ($isTableNode(tableNode)) {
          var anchor = selection.anchor.getNode();
          var firstRow = tableNode.getFirstChild();
          var anchorCell = $findCellNode(anchor);
          if (anchorCell !== null && $isTableRowNode(firstRow)) {
            var firstCell = firstRow.getFirstChild();
            if (
              $isTableCellNode(firstCell) &&
              tableNode.is(
                require("Lexical").$findMatchingParent(
                  anchorCell,
                  function (node) {
                    return node.is(tableNode) || node.is(firstCell);
                  },
                ),
              )
            ) {
              firstCell.selectStart();
              return true;
            }
          }
        }
      }
      if ($isTableSelection(selection)) {
        $fixTableSelectionForSelectedTable(editor, selection);
      }
      if (require("Lexical").$isRangeSelection(selection)) {
        $fixRangeSelectionForSelectedTable(selection, tableObservers);
      }
      return false;
    }

    function $syncTableSelectionObservers(tableObservers, editor) {
      for (var _ref0 of tableObservers.$getTableNodesAndObservers()) {
        var tableNode = _ref0[0];
        var tableObserver = _ref0[1];
        $syncTableSelectionState(editor, tableNode, tableObserver);
      }
    }

    function $fixRangeSelectionForSelectedTable(selection, tableObservers) {
      var prevSelection = require("Lexical").$getPreviousSelection();
      var anchor = selection.anchor,
        focus = selection.focus;
      var anchorNode = anchor.getNode();
      var focusNode = focus.getNode();

      var anchorCellNode = $findCellNode(anchorNode);
      var focusCellNode = $findCellNode(focusNode);
      var anchorCellTable = anchorCellNode
        ? $findTableNode(anchorCellNode)
        : null;
      var focusCellTable = focusCellNode ? $findTableNode(focusCellNode) : null;

      if (
        tableObservers.touchTapCellKey !== null &&
        !selection.dirty &&
        !selection.isCollapsed() &&
        require("Lexical").$isRangeSelection(prevSelection) &&
        prevSelection.isCollapsed() &&
        !(anchorCellNode && anchorCellNode.is(focusCellNode))
      ) {
        var paragraph = require("Lexical").$getNodeByKey(
          prevSelection.anchor.key,
        );
        var cell = paragraph && paragraph.getParent();
        if (
          require("Lexical").$isElementNode(paragraph) &&
          paragraph.isEmpty() &&
          $isTableCellNode(cell) &&
          cell.getKey() === tableObservers.touchTapCellKey &&
          cell.getChildren().every(function (child) {
            return require("Lexical").$isElementNode(child) && child.isEmpty();
          }) &&
          (anchor.is(prevSelection.anchor) || focus.is(prevSelection.anchor))
        ) {
          require("Lexical").$setSelection(prevSelection.clone());
          return;
        }
      }
      var isBackward = selection.isBackward();
      var isSameTable =
        anchorCellNode &&
        focusCellNode &&
        anchorCellTable &&
        focusCellTable &&
        anchorCellTable.is(focusCellTable);

      var shouldMoveFocus =
        focusCellTable &&
        (!anchorCellTable || anchorCellTable.isParentOf(focusCellTable));

      var shouldMoveAnchor =
        anchorCellTable &&
        (!focusCellTable || focusCellTable.isParentOf(anchorCellTable));
      if (shouldMoveFocus) {
        var newSelection = selection.clone();
        var _$computeTableMap10 = $computeTableMap(
            focusCellTable,
            focusCellNode,
            focusCellNode,
          ),
          tableMap = _$computeTableMap10[0];
        var firstCell = tableMap[0][0].cell;
        var lastCell = tableMap[tableMap.length - 1].at(-1).cell;
        newSelection.focus.set(
          isBackward ? firstCell.getKey() : lastCell.getKey(),
          isBackward ? 0 : lastCell.getChildrenSize(),
          "element",
        );
        require("Lexical").$setSelection(newSelection);
      } else if (shouldMoveAnchor) {
        var _newSelection = selection.clone();
        var _$computeTableMap11 = $computeTableMap(
            anchorCellTable,
            anchorCellNode,
            anchorCellNode,
          ),
          _tableMap = _$computeTableMap11[0];
        var _firstCell = _tableMap[0][0].cell;
        var _lastCell = _tableMap[_tableMap.length - 1].at(-1).cell;
        _newSelection.anchor.set(
          isBackward ? _lastCell.getKey() : _firstCell.getKey(),
          isBackward ? _lastCell.getChildrenSize() : 0,
          "element",
        );
        require("Lexical").$setSelection(_newSelection);
      } else if (isSameTable) {
        if (!anchorCellNode.is(focusCellNode)) {
          require("Lexical").$setSelection(
            $createTableSelectionFrom(
              anchorCellTable,
              anchorCellNode,
              focusCellNode,
            ),
          );
          return;
        }
        var observerInfo = tableObservers.observers.get(
          anchorCellTable.getKey(),
        );
        if (observerInfo === undefined) {
          return;
        }
        var tableObserver = observerInfo[0];

        if (
          tableObserver.pointerType === "touch" &&
          tableObserver.isSelecting &&
          tableObserver.isPointerDrag &&
          selection.isCollapsed() &&
          require("Lexical").$isRangeSelection(prevSelection) &&
          prevSelection.isCollapsed()
        ) {
          var prevAnchorNode = require("Lexical").$getNodeByKey(
            prevSelection.anchor.key,
          );
          var prevAnchorCellNode =
            prevAnchorNode && $findCellNode(prevAnchorNode);

          var pointerStartCell = tableObserver.pointerStartCell;
          var pointerStartNode =
            pointerStartCell &&
            require("Lexical").$getNearestNodeFromDOMNode(
              pointerStartCell.elem,
            );
          var hasLeftStartCell =
            pointerStartNode !== null && !pointerStartNode.is(focusCellNode);
          if (
            hasLeftStartCell &&
            prevAnchorCellNode &&
            anchorCellTable.is($findTableNode(prevAnchorCellNode)) &&
            !prevAnchorCellNode.is(focusCellNode)
          ) {
            require("Lexical").$setSelection(
              $createTableSelectionFrom(
                anchorCellTable,
                prevAnchorCellNode,
                focusCellNode,
              ),
            );
            tableObserver.pointerType = null;
          }
        }
      }
    }

    function $fixTableSelectionForSelectedTable(editor, selection) {
      var editorWindow = getEditorWindow(editor);
      var prevSelection = require("Lexical").$getPreviousSelection();

      if (!selection.is(prevSelection)) {
        return;
      }
      var tableNode = $getTableNodeByKeyOrThrow(selection.tableKey);

      var domSelection = require("Lexical").getDOMSelection(editorWindow);
      var points =
        domSelection &&
        require("Lexical").getDOMSelectionPoints(
          domSelection,
          editor.getRootElement(),
        );
      if (domSelection && points && points.anchorNode && points.focusNode) {
        var focusNode = require("Lexical").$getNearestNodeFromDOMNode(
          points.focusNode,
        );
        var isFocusOutside = focusNode && !tableNode.isParentOf(focusNode);
        var anchorNode = require("Lexical").$getNearestNodeFromDOMNode(
          points.anchorNode,
        );
        var isAnchorInside = anchorNode && tableNode.isParentOf(anchorNode);
        if (isFocusOutside && isAnchorInside && domSelection.rangeCount > 0) {
          var newSelection = require("Lexical").$createRangeSelectionFromDom(
            domSelection,
            editor,
          );
          if (newSelection) {
            newSelection.anchor.set(
              tableNode.getKey(),
              selection.isBackward() ? tableNode.getChildrenSize() : 0,
              "element",
            );
            domSelection.removeAllRanges();
            require("Lexical").$setSelection(newSelection);
          }
        }
      }
    }

    function $syncTableSelectionState(editor, tableNode, tableObserver) {
      var selection = require("Lexical").$getSelection();
      var isSelected = tableNode.isSelected();
      if (
        !(
          $isTableSelection(selection) &&
          selection.tableKey === tableNode.getKey()
        ) &&
        !tableObserver.isHighlightingCells &&
        !tableObserver.hasHijackedSelectionStyles &&
        !isSelected
      ) {
        return;
      }

      var _tableObserver$$looku = tableObserver.$lookup(),
        tableElement = _tableObserver$$looku.tableElement;
      tableObserver.table = getTable(tableNode, tableElement);
      if (
        $isTableSelection(selection) &&
        selection.tableKey === tableNode.getKey()
      ) {
        var anchor = require("Lexical").$getNodeByKey(selection.anchor.key);
        var focus = require("Lexical").$getNodeByKey(selection.focus.key);
        if ($isTableCellNode(anchor) && $isTableCellNode(focus)) {
          var anchorCell = $getObserverCellFromCellNodeOrThrow(
            tableObserver,
            anchor,
          );
          var focusCell = $getObserverCellFromCellNodeOrThrow(
            tableObserver,
            focus,
          );
          tableObserver.anchorCell = anchorCell;
          tableObserver.anchorCellNodeKey = anchor.getKey();
          tableObserver.anchorX = anchorCell.x;
          tableObserver.anchorY = anchorCell.y;
          tableObserver.focusCell = focusCell;
          tableObserver.focusCellNodeKey = focus.getKey();
          tableObserver.focusX = focusCell.x;
          tableObserver.focusY = focusCell.y;
        }
        tableObserver.$updateTableTableSelection(selection);
      } else if (tableObserver.isHighlightingCells) {
        tableObserver.$clearHighlight(false);
      }
      if (tableObserver.hasHijackedSelectionStyles && !isSelected) {
        $removeHighlightStyleToTable(editor, tableObserver);
      } else if (!tableObserver.hasHijackedSelectionStyles && isSelected) {
        $addHighlightStyleToTable(editor, tableObserver);
      }
    }
    function detachTableObserverFromTableElement(tableElement, tableObserver) {
      if (getTableObserverFromTableElement(tableElement) === tableObserver) {
        delete tableElement[LEXICAL_ELEMENT_KEY];
      }
    }
    function attachTableObserverToTableElement(tableElement, tableObserver) {
      if (!(getTableObserverFromTableElement(tableElement) === null)) {
        formatDevErrorMessage(
          "tableElement already has an attached TableObserver",
        );
      }
      tableElement[LEXICAL_ELEMENT_KEY] = tableObserver;
    }
    function getTableObserverFromTableElement(tableElement) {
      return tableElement[LEXICAL_ELEMENT_KEY] || null;
    }
    function getTableObserverFromCellNode(node) {
      var cellNode = getDOMCellFromTarget(node);
      if (cellNode === null) {
        return null;
      }
      var currentNode = cellNode.elem;
      while (currentNode != null) {
        var nodeName = currentNode.nodeName;
        if (
          nodeName === "TABLE" &&
          LEXICAL_ELEMENT_KEY in currentNode &&
          !!currentNode[LEXICAL_ELEMENT_KEY]
        ) {
          return {
            cellElement: cellNode,
            tableElement: currentNode,
            tableObserver: currentNode[LEXICAL_ELEMENT_KEY],
          };
        }
        currentNode = currentNode.parentNode;
      }
      return null;
    }
    function getDOMCellFromTarget(node) {
      var currentNode = node;
      while (currentNode != null) {
        var nodeName = currentNode.nodeName;
        if (nodeName === "TD" || nodeName === "TH") {
          var cell = currentNode._cell;
          if (cell === undefined) {
            return null;
          }
          return cell;
        }
        currentNode = currentNode.parentNode;
      }
      return null;
    }
    function getDOMCellInTableFromTarget(table, node) {
      if (!table.contains(node)) {
        return null;
      }
      var cell = null;
      for (
        var currentNode = node;
        currentNode != null;
        currentNode = currentNode.parentNode
      ) {
        if (currentNode === table) {
          return cell;
        }
        var nodeName = currentNode.nodeName;
        if (nodeName === "TD" || nodeName === "TH") {
          cell = currentNode._cell || null;
        }
      }
      return null;
    }
    function getTable(tableNode, dom) {
      var tableElement = getTableElement(tableNode, dom);
      var domRows = [];
      var grid = {
        columns: 0,
        domRows: domRows,
        rows: 0,
      };
      var currentNode = tableElement.querySelector("tr");
      var x = 0;
      var y = 0;
      domRows.length = 0;
      while (currentNode != null) {
        var nodeMame = currentNode.nodeName;
        if (nodeMame === "TD" || nodeMame === "TH") {
          var elem = currentNode;
          var cell = {
            elem: elem,
            hasBackgroundColor: elem.style.backgroundColor !== "",
            highlighted: false,
            x: x,
            y: y,
          };

          currentNode._cell = cell;
          var row = domRows[y];
          if (row === undefined) {
            row = domRows[y] = [];
          }
          row[x] = cell;
        } else {
          var child = currentNode.firstChild;
          if (child != null) {
            currentNode = child;
            continue;
          }
        }
        var sibling = currentNode.nextSibling;
        if (sibling != null) {
          x++;
          currentNode = sibling;
          continue;
        }
        var parent = currentNode.parentNode;
        if (parent != null) {
          var parentSibling = parent.nextSibling;
          if (parentSibling == null) {
            break;
          }
          y++;
          x = 0;
          currentNode = parentSibling;
        }
      }
      grid.columns = x + 1;
      grid.rows = y + 1;
      return grid;
    }
    function $updateDOMForSelection(editor, table, selection) {
      var selectedCellNodes = new Set(selection ? selection.getNodes() : []);
      $forEachTableCell(table, function (cell, lexicalNode) {
        var elem = cell.elem;
        if (selectedCellNodes.has(lexicalNode)) {
          cell.highlighted = true;
          $addHighlightToDOM(editor, cell);
        } else {
          cell.highlighted = false;
          $removeHighlightFromDOM(editor, cell);
          if (!elem.getAttribute("style")) {
            elem.removeAttribute("style");
          }
        }
      });
    }
    function $forEachTableCell(grid, cb) {
      var domRows = grid.domRows;
      for (var y = 0; y < domRows.length; y++) {
        var row = domRows[y];
        if (!row) {
          continue;
        }
        for (var x = 0; x < row.length; x++) {
          var cell = row[x];
          if (!cell) {
            continue;
          }
          var lexicalNode = require("Lexical").$getNearestNodeFromDOMNode(
            cell.elem,
          );
          if (lexicalNode !== null) {
            cb(cell, lexicalNode, {
              x: x,
              y: y,
            });
          }
        }
      }
    }
    function $addHighlightStyleToTable(editor, tableSelection) {
      tableSelection.$disableHighlightStyle();
      $forEachTableCell(tableSelection.table, function (cell) {
        cell.highlighted = true;
        $addHighlightToDOM(editor, cell);
      });
    }
    function $removeHighlightStyleToTable(editor, tableObserver) {
      tableObserver.$enableHighlightStyle();
      $forEachTableCell(tableObserver.table, function (cell) {
        var elem = cell.elem;
        cell.highlighted = false;
        $removeHighlightFromDOM(editor, cell);
        if (!elem.getAttribute("style")) {
          elem.removeAttribute("style");
        }
      });
    }
    function $selectAdjacentCell(tableCellNode, direction) {
      var siblingMethod =
        direction === "next" ? "getNextSibling" : "getPreviousSibling";
      var childMethod = direction === "next" ? "getFirstChild" : "getLastChild";
      var sibling = tableCellNode[siblingMethod]();
      if (require("Lexical").$isElementNode(sibling)) {
        return sibling.selectEnd();
      }
      var parentRow = require("Lexical").$findMatchingParent(
        tableCellNode,
        $isTableRowNode,
      );
      if (!(parentRow !== null)) {
        formatDevErrorMessage("selectAdjacentCell: Cell not in table row");
      }
      for (
        var nextRow = parentRow[siblingMethod]();
        $isTableRowNode(nextRow);
        nextRow = nextRow[siblingMethod]()
      ) {
        var child = nextRow[childMethod]();
        if (require("Lexical").$isElementNode(child)) {
          return child.selectEnd();
        }
      }
      var parentTable = require("Lexical").$findMatchingParent(
        parentRow,
        $isTableNode,
      );
      if (!(parentTable !== null)) {
        formatDevErrorMessage("selectAdjacentCell: Row not in table");
      }
      return direction === "next"
        ? parentTable.selectNext()
        : parentTable.selectPrevious();
    }
    var selectTableNodeInDirection = function selectTableNodeInDirection(
      tableObserver,
      tableNode,
      x,
      y,
      direction,
    ) {
      var isForward = direction === "forward";
      switch (direction) {
        case "backward":
        case "forward":
          if (x !== (isForward ? tableObserver.table.columns - 1 : 0)) {
            selectTableCellNode(
              tableNode.getCellNodeFromCordsOrThrow(
                x + (isForward ? 1 : -1),
                y,
                tableObserver.table,
              ),
              isForward,
            );
          } else {
            if (y !== (isForward ? tableObserver.table.rows - 1 : 0)) {
              selectTableCellNode(
                tableNode.getCellNodeFromCordsOrThrow(
                  isForward ? 0 : tableObserver.table.columns - 1,
                  y + (isForward ? 1 : -1),
                  tableObserver.table,
                ),
                isForward,
              );
            } else if (!isForward) {
              tableNode.selectPrevious();
            } else {
              tableNode.selectNext();
            }
          }
          return true;
        case "up":
          if (y !== 0) {
            selectTableCellNode(
              tableNode.getCellNodeFromCordsOrThrow(
                x,
                y - 1,
                tableObserver.table,
              ),
              false,
            );
          } else {
            tableNode.selectPrevious();
          }
          return true;
        case "down":
          if (y !== tableObserver.table.rows - 1) {
            selectTableCellNode(
              tableNode.getCellNodeFromCordsOrThrow(
                x,
                y + 1,
                tableObserver.table,
              ),
              true,
            );
          } else {
            tableNode.selectNext();
          }
          return true;
        default:
          return false;
      }
    };
    function getCorner(rect, cellValue) {
      var colName;
      var rowName;
      if (cellValue.startColumn === rect.minColumn) {
        colName = "minColumn";
      } else if (
        cellValue.startColumn + cellValue.cell.__colSpan - 1 ===
        rect.maxColumn
      ) {
        colName = "maxColumn";
      } else {
        return null;
      }
      if (cellValue.startRow === rect.minRow) {
        rowName = "minRow";
      } else if (
        cellValue.startRow + cellValue.cell.__rowSpan - 1 >=
        rect.maxRow
      ) {
        rowName = "maxRow";
      } else {
        return null;
      }
      return [colName, rowName];
    }

    function getAnchorCorner(rect, anchorCellValue, focusCellValue) {
      var anchorCorner = getCorner(rect, anchorCellValue);
      if (anchorCorner) {
        return anchorCorner;
      }
      var focusCorner = getCorner(rect, focusCellValue);
      if (focusCorner) {
        return oppositeCorner(focusCorner);
      }
      return ["minColumn", "minRow"];
    }
    function oppositeCorner(_ref1) {
      var colName = _ref1[0],
        rowName = _ref1[1];
      return [
        colName === "minColumn" ? "maxColumn" : "minColumn",
        rowName === "minRow" ? "maxRow" : "minRow",
      ];
    }
    function cellAtCornerOrThrow(tableMap, rect, _ref10) {
      var colName = _ref10[0],
        rowName = _ref10[1];
      var rowNum = rect[rowName];
      var rowMap = tableMap[rowNum];
      if (!(rowMap !== undefined)) {
        formatDevErrorMessage(
          "cellAtCornerOrThrow: " +
            rowName +
            " = " +
            String(rowNum) +
            " missing in tableMap",
        );
      }
      var colNum = rect[colName];
      var cell = rowMap[colNum];
      if (!(cell !== undefined)) {
        formatDevErrorMessage(
          "cellAtCornerOrThrow: " +
            colName +
            " = " +
            String(colNum) +
            " missing in tableMap",
        );
      }
      return cell;
    }
    function $extractRectCorners(tableMap, anchorCellValue, newFocusCellValue) {
      var rect = $computeTableCellRectBoundary(
        tableMap,
        anchorCellValue,
        newFocusCellValue,
      );
      var anchorCorner = getAnchorCorner(
        rect,
        anchorCellValue,
        newFocusCellValue,
      );
      return [
        cellAtCornerOrThrow(tableMap, rect, anchorCorner),
        cellAtCornerOrThrow(tableMap, rect, oppositeCorner(anchorCorner)),
      ];
    }
    function $adjustFocusInDirection(
      tableObserver,
      tableMap,
      anchorCellValue,
      focusCellValue,
      direction,
    ) {
      var rect = $computeTableCellRectBoundary(
        tableMap,
        anchorCellValue,
        focusCellValue,
      );
      var spans = $computeTableCellRectSpans(tableMap, rect);
      var topSpan = spans.topSpan,
        leftSpan = spans.leftSpan,
        bottomSpan = spans.bottomSpan,
        rightSpan = spans.rightSpan;
      var anchorCorner = getAnchorCorner(rect, anchorCellValue, focusCellValue);
      var _oppositeCorner = oppositeCorner(anchorCorner),
        focusColumn = _oppositeCorner[0],
        focusRow = _oppositeCorner[1];
      var fCol = rect[focusColumn];
      var fRow = rect[focusRow];
      if (direction === "forward") {
        fCol += focusColumn === "maxColumn" ? 1 : leftSpan;
      } else if (direction === "backward") {
        fCol -= focusColumn === "minColumn" ? 1 : rightSpan;
      } else if (direction === "down") {
        fRow += focusRow === "maxRow" ? 1 : topSpan;
      } else if (direction === "up") {
        fRow -= focusRow === "minRow" ? 1 : bottomSpan;
      }
      var targetRowMap = tableMap[fRow];
      if (targetRowMap === undefined) {
        return false;
      }
      var newFocusCellValue = targetRowMap[fCol];
      if (newFocusCellValue === undefined) {
        return false;
      }

      var _$extractRectCorners = $extractRectCorners(
          tableMap,
          anchorCellValue,
          newFocusCellValue,
        ),
        finalAnchorCell = _$extractRectCorners[0],
        finalFocusCell = _$extractRectCorners[1];
      var anchorDOM = $getObserverCellFromCellNodeOrThrow(
        tableObserver,
        finalAnchorCell.cell,
      );
      var focusDOM = $getObserverCellFromCellNodeOrThrow(
        tableObserver,
        finalFocusCell.cell,
      );
      tableObserver.$setAnchorCellForSelection(anchorDOM);
      tableObserver.$setFocusCellForSelection(focusDOM, true);
      return true;
    }
    function $isSelectionInTable(selection, tableNode) {
      if (
        require("Lexical").$isRangeSelection(selection) ||
        $isTableSelection(selection)
      ) {
        var isAnchorInside = tableNode.isParentOf(selection.anchor.getNode());
        var isFocusInside = tableNode.isParentOf(selection.focus.getNode());
        return isAnchorInside && isFocusInside;
      }
      return false;
    }
    function selectTableCellNode(tableCell, fromStart) {
      if (fromStart) {
        tableCell.selectStart();
      } else {
        tableCell.selectEnd();
      }
    }
    function $addHighlightToDOM(editor, cell) {
      var element = cell.elem;
      var editorThemeClasses = editor._config.theme;
      var node = require("Lexical").$getNearestNodeFromDOMNode(element);
      if (!$isTableCellNode(node)) {
        formatDevErrorMessage(
          "Expected to find LexicalNode from Table Cell DOMNode",
        );
      }
      require("Lexical").addClassNamesToElement(
        element,
        editorThemeClasses.tableCellSelected,
      );
    }
    function $removeHighlightFromDOM(editor, cell) {
      var element = cell.elem;
      var node = require("Lexical").$getNearestNodeFromDOMNode(element);
      if (!$isTableCellNode(node)) {
        formatDevErrorMessage(
          "Expected to find LexicalNode from Table Cell DOMNode",
        );
      }
      var editorThemeClasses = editor._config.theme;
      require("Lexical").removeClassNamesFromElement(
        element,
        editorThemeClasses.tableCellSelected,
      );
    }
    function $findCellNode(node) {
      var cellNode = require("Lexical").$findMatchingParent(
        node,
        $isTableCellNode,
      );
      return $isTableCellNode(cellNode) ? cellNode : null;
    }
    function $findTableNode(node) {
      var tableNode = require("Lexical").$findMatchingParent(
        node,
        $isTableNode,
      );
      return $isTableNode(tableNode) ? tableNode : null;
    }
    function $getBlockParentIfFirstNode(node) {
      for (
        var prevNode = node, currentNode = node;
        currentNode !== null;
        prevNode = currentNode, currentNode = currentNode.getParent()
      ) {
        if (require("Lexical").$isElementNode(currentNode)) {
          if (
            currentNode !== prevNode &&
            currentNode.getFirstChild() !== prevNode
          ) {
            return null;
          } else if (!currentNode.isInline()) {
            return currentNode;
          }
        }
      }
      return null;
    }
    function $handleHorizontalArrowKeyRangeSelection(
      editor,
      event,
      selection,
      alter,
      isBackward,
      tableNode,
      tableObserver,
    ) {
      var initialFocus = require("Lexical").$caretFromPoint(
        selection.focus,
        isBackward ? "previous" : "next",
      );
      if (require("Lexical").$isExtendableTextPointCaret(initialFocus)) {
        return false;
      }
      var lastCaret = initialFocus;

      for (var nextCaret of require("Lexical")
        .$extendCaretToRange(initialFocus)
        .iterNodeCarets("shadowRoot")) {
        if (
          !(
            require("Lexical").$isSiblingCaret(nextCaret) &&
            require("Lexical").$isElementNode(nextCaret.origin)
          )
        ) {
          return false;
        }
        lastCaret = nextCaret;
      }
      var lastCaretParent = lastCaret.getParentAtCaret();
      if (!$isTableCellNode(lastCaretParent)) {
        return false;
      }
      var anchorCell = lastCaretParent;
      var focusCaret = $findNextTableCell(
        require("Lexical").$getSiblingCaret(anchorCell, lastCaret.direction),
      );
      var anchorCellTable = require("Lexical").$findMatchingParent(
        anchorCell,
        $isTableNode,
      );
      if (!(anchorCellTable && anchorCellTable.is(tableNode))) {
        return false;
      }
      var anchorCellDOM = editor.getElementByKey(anchorCell.getKey());
      var anchorDOMCell = getDOMCellFromTarget(anchorCellDOM);
      if (!anchorCellDOM || !anchorDOMCell) {
        return false;
      }
      var anchorCellTableElement = $getElementForTableNode(
        editor,
        anchorCellTable,
      );
      tableObserver.table = anchorCellTableElement;
      if (!focusCaret) {
        if (alter === "extend") {
          tableObserver.$setAnchorCellForSelection(anchorDOMCell);
          tableObserver.$setFocusCellForSelection(anchorDOMCell, true);
        } else {
          var outerFocusCaret = $getTableExitCaret(
            require("Lexical").$getSiblingCaret(
              anchorCellTable,
              initialFocus.direction,
            ),
          );
          require("Lexical").$setPointFromCaret(
            selection.anchor,
            outerFocusCaret,
          );
          require("Lexical").$setPointFromCaret(
            selection.focus,
            outerFocusCaret,
          );
        }
      } else if (alter === "extend") {
        var focusDOMCell = getDOMCellFromTarget(
          editor.getElementByKey(focusCaret.origin.getKey()),
        );
        if (!focusDOMCell) {
          return false;
        }
        tableObserver.$setAnchorCellForSelection(anchorDOMCell);
        tableObserver.$setFocusCellForSelection(focusDOMCell, true);
      } else {
        var innerFocusCaret = require("Lexical").$normalizeCaret(focusCaret);
        require("Lexical").$setPointFromCaret(
          selection.anchor,
          innerFocusCaret,
        );
        require("Lexical").$setPointFromCaret(selection.focus, innerFocusCaret);
      }
      stopEvent(event);
      return true;
    }
    function $getTableExitCaret(initialCaret) {
      var adjacent = require("Lexical").$getAdjacentChildCaret(initialCaret);
      return require("Lexical").$isChildCaret(adjacent)
        ? require("Lexical").$normalizeCaret(adjacent)
        : initialCaret;
    }
    function $findNextTableCell(initialCaret) {
      for (var nextCaret of require("Lexical")
        .$extendCaretToRange(initialCaret)
        .iterNodeCarets("root")) {
        var origin = nextCaret.origin;
        if ($isTableCellNode(origin)) {
          if (require("Lexical").$isChildCaret(nextCaret)) {
            return require("Lexical").$getChildCaret(
              origin,
              initialCaret.direction,
            );
          }
        } else if (!$isTableRowNode(origin)) {
          break;
        }
      }
      return null;
    }

    function $isSelectionBeforeTable(selection, tableNode) {
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }
      var focusCaret = require("Lexical").$caretFromPoint(
        selection.focus,
        "next",
      );

      var tableCaret = require("Lexical").$getChildCaret(tableNode, "next");
      return (
        require("Lexical").$getCommonAncestor(
          focusCaret.origin,
          tableCaret.origin,
        ) !== null &&
        require("Lexical").$comparePointCaretNext(focusCaret, tableCaret) < 0
      );
    }
    function $handleArrowKey(
      editor,
      event,
      direction,
      tableNode,
      tableObserver,
      tableObservers,
    ) {
      if (
        (direction === "up" || direction === "down") &&
        isTypeaheadMenuInView(editor)
      ) {
        return false;
      }
      var selection = require("Lexical").$getSelection();

      if (!$isSelectionInTable(selection, tableNode)) {
        if (require("Lexical").$isRangeSelection(selection)) {
          if (direction === "backward") {
            if (selection.focus.offset > 0) {
              return false;
            }
            var parentNode = $getBlockParentIfFirstNode(
              selection.focus.getNode(),
            );
            if (!parentNode) {
              return false;
            }
            var siblingNode = parentNode.getPreviousSibling();
            if (!$isTableNode(siblingNode)) {
              return false;
            }
            stopEvent(event);
            if (event.shiftKey) {
              selection.focus.set(
                siblingNode.getParentOrThrow().getKey(),
                siblingNode.getIndexWithinParent(),
                "element",
              );
            } else {
              siblingNode.selectEnd();
            }
            return true;
          } else if (
            event.shiftKey &&
            (direction === "up" || direction === "down")
          ) {
            var focusNode = selection.focus.getNode();
            var isTableUnselect =
              !selection.isCollapsed() &&
              ((direction === "up" && !selection.isBackward()) ||
                (direction === "down" && selection.isBackward()));
            if (isTableUnselect) {
              var focusParentNode = require("Lexical").$findMatchingParent(
                focusNode,
                function (n) {
                  return $isTableNode(n);
                },
              );
              if ($isTableCellNode(focusParentNode)) {
                focusParentNode = require("Lexical").$findMatchingParent(
                  focusParentNode,
                  $isTableNode,
                );
              }
              if (focusParentNode !== tableNode) {
                return false;
              }
              if (!focusParentNode) {
                return false;
              }
              var sibling =
                direction === "down"
                  ? focusParentNode.getNextSibling()
                  : focusParentNode.getPreviousSibling();
              if (!sibling) {
                return false;
              }
              var newOffset = 0;
              if (direction === "up") {
                if (require("Lexical").$isElementNode(sibling)) {
                  newOffset = sibling.getChildrenSize();
                }
              }
              var newFocusNode = sibling;
              if (direction === "up") {
                if (require("Lexical").$isElementNode(sibling)) {
                  var lastCell = sibling.getLastChild();
                  newFocusNode = lastCell ? lastCell : sibling;
                  newOffset = require("Lexical").$isTextNode(newFocusNode)
                    ? newFocusNode.getTextContentSize()
                    : 0;
                }
              }
              var newSelection = selection.clone();
              newSelection.focus.set(
                newFocusNode.getKey(),
                newOffset,
                require("Lexical").$isTextNode(newFocusNode)
                  ? "text"
                  : "element",
              );
              require("Lexical").$setSelection(newSelection);
              stopEvent(event);
              return true;
            } else if (require("Lexical").$isRootOrShadowRoot(focusNode)) {
              var selectedNode =
                direction === "up"
                  ? selection.getNodes()[selection.getNodes().length - 1]
                  : selection.getNodes()[0];
              if (selectedNode) {
                var tableCellNode = $findParentTableCellNodeInTable(
                  tableNode,
                  selectedNode,
                );
                if (tableCellNode !== null) {
                  var firstDescendant = tableNode.getFirstDescendant();
                  var lastDescendant = tableNode.getLastDescendant();
                  if (!firstDescendant || !lastDescendant) {
                    return false;
                  }
                  var _$getNodeTriplet12 = $getNodeTriplet(firstDescendant),
                    firstCellNode = _$getNodeTriplet12[0];
                  var _$getNodeTriplet13 = $getNodeTriplet(lastDescendant),
                    lastCellNode = _$getNodeTriplet13[0];
                  var firstCellCoords = tableNode.getCordsFromCellNode(
                    firstCellNode,
                    tableObserver.table,
                  );
                  var lastCellCoords = tableNode.getCordsFromCellNode(
                    lastCellNode,
                    tableObserver.table,
                  );
                  var firstCellDOM = tableNode.getDOMCellFromCordsOrThrow(
                    firstCellCoords.x,
                    firstCellCoords.y,
                    tableObserver.table,
                  );
                  var lastCellDOM = tableNode.getDOMCellFromCordsOrThrow(
                    lastCellCoords.x,
                    lastCellCoords.y,
                    tableObserver.table,
                  );
                  tableObserver.$setAnchorCellForSelection(firstCellDOM);
                  tableObserver.$setFocusCellForSelection(lastCellDOM, true);
                  return true;
                }
              }
              return false;
            } else {
              var _focusParentNode = require("Lexical").$findMatchingParent(
                focusNode,
                function (n) {
                  return require("Lexical").$isElementNode(n) && !n.isInline();
                },
              );
              if ($isTableCellNode(_focusParentNode)) {
                _focusParentNode = require("Lexical").$findMatchingParent(
                  _focusParentNode,
                  $isTableNode,
                );
              }
              if (!_focusParentNode) {
                return false;
              }
              var _sibling =
                direction === "down"
                  ? _focusParentNode.getNextSibling()
                  : _focusParentNode.getPreviousSibling();
              if (
                $isTableNode(_sibling) &&
                tableObserver.tableNodeKey === _sibling.getKey()
              ) {
                var _firstDescendant = _sibling.getFirstDescendant();
                var _lastDescendant = _sibling.getLastDescendant();
                if (!_firstDescendant || !_lastDescendant) {
                  return false;
                }
                var _$getNodeTriplet14 = $getNodeTriplet(_firstDescendant),
                  _firstCellNode = _$getNodeTriplet14[0];
                var _$getNodeTriplet15 = $getNodeTriplet(_lastDescendant),
                  _lastCellNode = _$getNodeTriplet15[0];
                var _newSelection2 = selection.clone();
                _newSelection2.focus.set(
                  (direction === "up"
                    ? _firstCellNode
                    : _lastCellNode
                  ).getKey(),
                  direction === "up" ? 0 : _lastCellNode.getChildrenSize(),
                  "element",
                );
                stopEvent(event);
                require("Lexical").$setSelection(_newSelection2);
                return true;
              }
            }
          }
        }
        if (
          direction === "down" &&
          $isScrollableTablesActive(editor) &&
          $isSelectionBeforeTable(selection, tableNode)
        ) {
          tableObservers.setShouldCheckSelectionForTable(tableNode.getKey());
        }
        return false;
      }
      if (require("Lexical").$isRangeSelection(selection)) {
        if (direction === "backward" || direction === "forward") {
          var alter = event.shiftKey ? "extend" : "move";
          return $handleHorizontalArrowKeyRangeSelection(
            editor,
            event,
            selection,
            alter,
            direction === "backward",
            tableNode,
            tableObserver,
          );
        }
        if (selection.isCollapsed()) {
          var anchor = selection.anchor,
            focus = selection.focus;
          var anchorCellNode = require("Lexical").$findMatchingParent(
            anchor.getNode(),
            $isTableCellNode,
          );
          var focusCellNode = require("Lexical").$findMatchingParent(
            focus.getNode(),
            $isTableCellNode,
          );
          if (
            !$isTableCellNode(anchorCellNode) ||
            !anchorCellNode.is(focusCellNode)
          ) {
            return false;
          }
          var anchorCellTable = $findTableNode(anchorCellNode);
          if (anchorCellTable !== tableNode && anchorCellTable != null) {
            var anchorCellTableElement = getTableElement(
              anchorCellTable,
              editor.getElementByKey(anchorCellTable.getKey()),
            );
            if (anchorCellTableElement != null) {
              tableObserver.table = getTable(
                anchorCellTable,
                anchorCellTableElement,
              );
              return $handleArrowKey(
                editor,
                event,
                direction,
                anchorCellTable,
                tableObserver,
                tableObservers,
              );
            }
          }
          var anchorCellDom = editor.getElementByKey(anchorCellNode.__key);
          var anchorDOM = editor.getElementByKey(anchor.key);
          if (anchorDOM == null || anchorCellDom == null) {
            return false;
          }
          var edgeSelectionRect;
          if (anchor.type === "element") {
            edgeSelectionRect = anchorDOM.getBoundingClientRect();
          } else {
            var domSelection = require("Lexical").getDOMSelection(
              getEditorWindow(editor),
            );
            if (domSelection === null || domSelection.rangeCount === 0) {
              return false;
            }

            var range = require("Lexical").getDOMSelectionRange(
              domSelection,
              editor.getRootElement(),
            );
            if (range === null) {
              return false;
            }
            edgeSelectionRect = range.getBoundingClientRect();
          }
          var edgeChild =
            direction === "up"
              ? anchorCellNode.getFirstChild()
              : anchorCellNode.getLastChild();
          if (edgeChild == null) {
            return false;
          }
          var edgeChildDOM = editor.getElementByKey(edgeChild.__key);
          if (edgeChildDOM == null) {
            return false;
          }
          var edgeRect = edgeChildDOM.getBoundingClientRect();
          var isExiting =
            direction === "up"
              ? edgeRect.top > edgeSelectionRect.top - edgeSelectionRect.height
              : edgeSelectionRect.bottom + edgeSelectionRect.height >
                edgeRect.bottom;
          if (isExiting) {
            stopEvent(event);
            var cords = tableNode.getCordsFromCellNode(
              anchorCellNode,
              tableObserver.table,
            );
            if (event.shiftKey) {
              var cell = tableNode.getDOMCellFromCordsOrThrow(
                cords.x,
                cords.y,
                tableObserver.table,
              );
              tableObserver.$setAnchorCellForSelection(cell);
              tableObserver.$setFocusCellForSelection(cell, true);
            } else {
              return selectTableNodeInDirection(
                tableObserver,
                tableNode,
                cords.x,
                cords.y,
                direction,
              );
            }
            return true;
          }
        }
      } else if ($isTableSelection(selection)) {
        var _anchor = selection.anchor,
          _focus = selection.focus,
          tableKey = selection.tableKey;
        if (tableKey !== tableNode.getKey()) {
          return false;
        }
        var _anchorCellNode = require("Lexical").$findMatchingParent(
          _anchor.getNode(),
          $isTableCellNode,
        );
        var _focusCellNode = require("Lexical").$findMatchingParent(
          _focus.getNode(),
          $isTableCellNode,
        );
        var _selection$getNodes = selection.getNodes(),
          tableNodeFromSelection = _selection$getNodes[0];
        if (!$isTableNode(tableNodeFromSelection)) {
          formatDevErrorMessage(
            "$handleArrowKey: TableSelection.getNodes()[0] expected to be TableNode",
          );
        }
        var tableElement = getTableElement(
          tableNodeFromSelection,
          editor.getElementByKey(tableNodeFromSelection.getKey()),
        );
        if (
          !$isTableCellNode(_anchorCellNode) ||
          !$isTableCellNode(_focusCellNode) ||
          !$isTableNode(tableNodeFromSelection) ||
          tableElement == null
        ) {
          return false;
        }
        tableObserver.$updateTableTableSelection(selection);
        var grid = getTable(tableNodeFromSelection, tableElement);
        var cordsAnchor = tableNode.getCordsFromCellNode(_anchorCellNode, grid);
        var anchorCell = tableNode.getDOMCellFromCordsOrThrow(
          cordsAnchor.x,
          cordsAnchor.y,
          grid,
        );
        tableObserver.$setAnchorCellForSelection(anchorCell);
        stopEvent(event);
        if (event.shiftKey) {
          var _$computeTableMap12 = $computeTableMap(
              tableNode,
              _anchorCellNode,
              _focusCellNode,
            ),
            tableMap = _$computeTableMap12[0],
            anchorValue = _$computeTableMap12[1],
            focusValue = _$computeTableMap12[2];
          return $adjustFocusInDirection(
            tableObserver,
            tableMap,
            anchorValue,
            focusValue,
            direction,
          );
        } else {
          _focusCellNode.selectEnd();
        }
        return true;
      }
      return false;
    }
    function stopEvent(event) {
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
    }
    function isTypeaheadMenuInView(editor) {
      var root = editor.getRootElement();
      if (!root) {
        return false;
      }
      return (
        root.hasAttribute("aria-controls") &&
        root.getAttribute("aria-controls") === "typeahead-menu"
      );
    }
    function $insertParagraphAtTableEdge(edgePosition, tableNode, children) {
      var paragraphNode = require("Lexical").$createParagraphNode();
      if (edgePosition === "first") {
        tableNode.insertBefore(paragraphNode);
      } else {
        tableNode.insertAfter(paragraphNode);
      }
      paragraphNode.append.apply(paragraphNode, Array.from(children || []));
      paragraphNode.selectEnd();
    }
    function $getTableEdgeCursorPosition(editor, selection, tableNode) {
      var tableNodeParent = tableNode.getParent();
      if (!tableNodeParent) {
        return undefined;
      }

      var domSelection = require("Lexical").getDOMSelection(
        getEditorWindow(editor),
      );
      if (!domSelection) {
        return undefined;
      }
      var domAnchorNode = require("Lexical").getDOMSelectionPoints(
        domSelection,
        editor.getRootElement(),
      ).anchorNode;
      var tableNodeParentDOM = editor.getElementByKey(tableNodeParent.getKey());
      var tableElement = getTableElement(
        tableNode,
        editor.getElementByKey(tableNode.getKey()),
      );

      if (
        !domAnchorNode ||
        !tableNodeParentDOM ||
        !tableElement ||
        !tableNodeParentDOM.contains(domAnchorNode) ||
        tableElement.contains(domAnchorNode)
      ) {
        return undefined;
      }
      var anchorCellNode = require("Lexical").$findMatchingParent(
        selection.anchor.getNode(),
        function (n) {
          return $isTableCellNode(n);
        },
      );
      if (!anchorCellNode) {
        return undefined;
      }
      var parentTable = require("Lexical").$findMatchingParent(
        anchorCellNode,
        function (n) {
          return $isTableNode(n);
        },
      );
      if (!$isTableNode(parentTable) || !parentTable.is(tableNode)) {
        return undefined;
      }
      var _$computeTableMap13 = $computeTableMap(
          tableNode,
          anchorCellNode,
          anchorCellNode,
        ),
        tableMap = _$computeTableMap13[0],
        cellValue = _$computeTableMap13[1];
      var firstCell = tableMap[0][0];
      var lastCell = tableMap[tableMap.length - 1][tableMap[0].length - 1];
      var startRow = cellValue.startRow,
        startColumn = cellValue.startColumn;
      var isAtFirstCell =
        startRow === firstCell.startRow &&
        startColumn === firstCell.startColumn;
      var isAtLastCell =
        startRow === lastCell.startRow && startColumn === lastCell.startColumn;
      if (isAtFirstCell) {
        return "first";
      } else if (isAtLastCell) {
        return "last";
      } else {
        return undefined;
      }
    }
    function $getObserverCellFromCellNodeOrThrow(tableObserver, tableCellNode) {
      var _tableObserver$$looku2 = tableObserver.$lookup(),
        tableNode = _tableObserver$$looku2.tableNode;
      var currentCords = tableNode.getCordsFromCellNode(
        tableCellNode,
        tableObserver.table,
      );
      return tableNode.getDOMCellFromCordsOrThrow(
        currentCords.x,
        currentCords.y,
        tableObserver.table,
      );
    }
    function $getNearestTableCellInTableFromDOMNode(
      tableNode,
      startingDOM,
      editorState,
    ) {
      return $findParentTableCellNodeInTable(
        tableNode,
        require("Lexical").$getNearestNodeFromDOMNode(startingDOM, editorState),
      );
    }

    var __DEV__ = "development" !== "production";
    function isHTMLDivElement(element) {
      return (
        require("Lexical").isHTMLElement(element) && element.nodeName === "DIV"
      );
    }
    var tableNodeSchema = _require_Lexical.nodeSchema()({
      colWidths: _require_Lexical.withAccessors(
        _require_Lexical.optional(
          _require_Lexical.arrayValue(_require_Lexical.numberValue()),
        ),
        {
          getter: {
            field: "__colWidths",
          },
        },
      ),

      frozenColumnCount: _require_Lexical.withAccessors(
        _require_Lexical.numberValue(),
        {
          getter: "getSerializedFrozenColumnCount",
          setter: {
            field: "__frozenColumnCount",
            method: "setFrozenColumns",
          },
        },
      ),
      frozenRowCount: _require_Lexical.withAccessors(
        _require_Lexical.numberValue(),
        {
          getter: "getSerializedFrozenRowCount",
          setter: {
            field: "__frozenRowCount",
            method: "setFrozenRows",
          },
        },
      ),
      rowStriping: _require_Lexical.withAccessors(
        _require_Lexical.booleanValue(),
        {
          getter: "getSerializedRowStriping",
          setter: {
            field: "__rowStriping",
          },
        },
      ),
    });
    function $updateColgroup(dom, colCount, colWidths) {
      var _colGroup;
      var colGroup = dom.querySelector(":scope > colgroup");
      if (!colWidths) {
        if (colGroup) colGroup.remove();
        return;
      }
      if (!colGroup) {
        colGroup = require("Lexical").$getDocument().createElement("colgroup");
        require("Lexical").setDOMUnmanaged(colGroup);
        dom.insertBefore(colGroup, dom.firstChild);
      }
      var cols = [];
      for (var i = 0; i < colCount; i++) {
        var col = require("Lexical").$getDocument().createElement("col");
        var width = colWidths[i];
        if (width) {
          col.style.width = width + "px";
        }
        cols.push(col);
      }
      (_colGroup = colGroup).replaceChildren.apply(_colGroup, Array.from(cols));
    }
    function setRowStriping(dom, config, rowStriping) {
      if (rowStriping) {
        require("Lexical").addClassNamesToElement(
          dom,
          config.theme.tableRowStriping,
        );
        dom.setAttribute("data-lexical-row-striping", "true");
      } else {
        require("Lexical").removeClassNamesFromElement(
          dom,
          config.theme.tableRowStriping,
        );
        dom.removeAttribute("data-lexical-row-striping");
      }
    }
    function setFrozenColumns(dom, tableElement, config, frozenColumnCount) {
      if (frozenColumnCount > 0) {
        require("Lexical").addClassNamesToElement(
          dom,
          config.theme.tableFrozenColumn,
        );
        tableElement.setAttribute("data-lexical-frozen-column", "true");
      } else {
        require("Lexical").removeClassNamesFromElement(
          dom,
          config.theme.tableFrozenColumn,
        );
        tableElement.removeAttribute("data-lexical-frozen-column");
      }
    }
    function setFrozenRows(dom, tableElement, config, frozenRowCount) {
      if (frozenRowCount > 0) {
        require("Lexical").addClassNamesToElement(
          dom,
          config.theme.tableFrozenRow,
        );
        tableElement.setAttribute("data-lexical-frozen-row", "true");
      } else {
        require("Lexical").removeClassNamesFromElement(
          dom,
          config.theme.tableFrozenRow,
        );
        tableElement.removeAttribute("data-lexical-frozen-row");
      }
    }
    function alignTableElement(dom, config, formatType) {
      if (!config.theme.tableAlignment) {
        return;
      }
      var removeClasses = [];
      var addClasses = [];
      for (var format of ["center", "right"]) {
        var classes = config.theme.tableAlignment[format];
        if (!classes) {
          continue;
        }
        (format === formatType ? addClasses : removeClasses).push(classes);
      }
      require("Lexical").removeClassNamesFromElement.apply(
        require("Lexical"),
        [dom].concat(Array.from(removeClasses)),
      );
      require("Lexical").addClassNamesToElement.apply(
        require("Lexical"),
        [dom].concat(Array.from(addClasses)),
      );
    }
    function $createScrollableWrapper(
      tableElement,
      config,
      hideNativeScrollbar,
    ) {
      var wrapper = require("Lexical").$getDocument().createElement("div");
      var classes = config.theme.tableScrollableWrapper;
      if (classes) {
        require("Lexical").addClassNamesToElement(wrapper, classes);
      } else {
        wrapper.style.overflowX = "auto";
      }
      if (hideNativeScrollbar) {
        wrapper.style.scrollbarWidth = "none";
      }
      wrapper.appendChild(tableElement);
      return wrapper;
    }
    function $createStickyScrollbar(config) {
      var doc = require("Lexical").$getDocument();
      var scrollbar = doc.createElement("div");
      var classes = config.theme.tableStickyScrollbar;
      if (classes) {
        require("Lexical").addClassNamesToElement(scrollbar, classes);
      } else {
        scrollbar.style.position = "sticky";
        scrollbar.style.bottom = "0";
        scrollbar.style.overflowX = "scroll";
        scrollbar.style.overflowY = "hidden";
      }
      scrollbar.style.display = "none";
      scrollbar.setAttribute("aria-hidden", "true");
      scrollbar.tabIndex = -1;
      var spacer = doc.createElement("div");
      spacer.style.height = "1px";
      spacer.style.width = "0px";
      scrollbar.appendChild(spacer);
      return scrollbar;
    }

    var overlayStickyScrollbars = new WeakSet();
    function measureScrollbarThickness(scrollbar) {
      var prevDisplay = scrollbar.style.display;
      scrollbar.style.display = "";
      var thickness = scrollbar.offsetHeight - scrollbar.clientHeight;
      scrollbar.style.display = prevDisplay;
      return thickness;
    }
    function attachStickyScrollbarListeners(elements) {
      var scrollable = elements.scrollable,
        scrollbar = elements.scrollbar,
        tableElement = elements.tableElement;

      if (
        scrollbar.classList.length === 0 &&
        measureScrollbarThickness(scrollbar) === 0
      ) {
        overlayStickyScrollbars.add(scrollbar);
        scrollbar.style.display = "none";
        scrollable.style.scrollbarWidth = "auto";
        return function () {};
      }

      var wrapperLeft = scrollable.scrollLeft;
      var scrollbarLeft = scrollbar.scrollLeft;
      var onWrapperScroll = function onWrapperScroll() {
        if (scrollable.scrollLeft !== wrapperLeft) {
          scrollbar.scrollLeft = wrapperLeft = scrollable.scrollLeft;
          scrollbarLeft = scrollbar.scrollLeft;
        }
      };
      var onScrollbarScroll = function onScrollbarScroll() {
        if (scrollbar.scrollLeft !== scrollbarLeft) {
          scrollable.scrollLeft = scrollbarLeft = scrollbar.scrollLeft;
          wrapperLeft = scrollable.scrollLeft;
        }
      };
      scrollable.addEventListener("scroll", onWrapperScroll, {
        passive: true,
      });
      scrollbar.addEventListener("scroll", onScrollbarScroll, {
        passive: true,
      });
      var resizeObserver = null;
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(function () {
          syncStickyScrollbar(scrollable, scrollbar);
        });
        resizeObserver.observe(scrollable);
        resizeObserver.observe(tableElement);
      }
      var cleanup = function cleanup() {
        scrollable.removeEventListener("scroll", onWrapperScroll);
        scrollbar.removeEventListener("scroll", onScrollbarScroll);
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
      };
      syncStickyScrollbar(scrollable, scrollbar);
      return cleanup;
    }
    function syncStickyScrollbar(scrollable, scrollbar) {
      if (overlayStickyScrollbars.has(scrollbar)) {
        return;
      }
      var spacer = scrollbar.firstElementChild;
      if (
        !spacer ||
        !require("Lexical").isHTMLElement(spacer) ||
        !scrollable.isConnected
      ) {
        return;
      }
      var view = scrollable.ownerDocument.defaultView;
      if (!view) {
        scrollbar.style.display = "none";
        return;
      }

      var overflowX = view.getComputedStyle(scrollable).overflowX;
      var isScrollable = overflowX === "auto" || overflowX === "scroll";
      var scrollWidth = scrollable.scrollWidth;
      var clientWidth = scrollable.clientWidth;
      var spacerWidth = scrollWidth + "px";
      if (spacer.style.width !== spacerWidth) {
        spacer.style.width = spacerWidth;
      }
      var hasOverflow = isScrollable && scrollWidth > clientWidth;
      scrollbar.style.display = hasOverflow ? "" : "none";
    }
    function findStickyScrollbarElements(dom) {
      if (!dom.hasAttribute("data-lexical-sticky-scrollbar")) {
        return null;
      }
      var firstChild = dom.firstElementChild;
      if (!isHTMLDivElement(firstChild)) {
        return null;
      }
      var tableElement = firstChild.querySelector(":scope > table");
      if (!isHTMLTableElement(tableElement)) {
        return null;
      }
      var scrollbar = firstChild.nextElementSibling;
      if (!isHTMLDivElement(scrollbar)) {
        return null;
      }
      return {
        scrollable: firstChild,
        scrollbar: scrollbar,
        tableElement: tableElement,
      };
    }
    var scrollableEditors = new WeakSet();
    function $isScrollableTablesActive(editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      return scrollableEditors.has(editor);
    }
    function $isStickyScrollbarActive(editor) {
      if (editor === void 0) {
        editor = require("Lexical").$getEditor();
      }
      var dep =
        require("LexicalExtensionGetPeerDependencyFromEditor").getPeerDependencyFromEditor(
          editor,
          "@lexical/table/Table",
        );

      return dep
        ? dep.output.hasStickyScrollbar.peek() &&
            dep.output.hasHorizontalScroll.peek()
        : false;
    }
    function setScrollableTablesActive(editor, active) {
      if (active) {
        if (editor._config.theme.tableScrollableWrapper === undefined) {
          console.warn(
            "TableNode: hasHorizontalScroll is active but theme.tableScrollableWrapper is not defined.",
          );
        }
        scrollableEditors.add(editor);
      } else {
        scrollableEditors["delete"](editor);
      }
    }
    var _TableNode = (function (_Lexical$ElementNode3) {
      function TableNode() {
        var _this3;
        for (
          var _len = arguments.length, args = new Array(_len), _key = 0;
          _key < _len;
          _key++
        ) {
          args[_key] = arguments[_key];
        }
        return (
          ((_this3 =
            _Lexical$ElementNode3.call.apply(
              _Lexical$ElementNode3,
              [this].concat(args),
            ) || this),
          (_this3.__rowStriping = false),
          (_this3.__frozenColumnCount = 0),
          (_this3.__frozenRowCount = 0),
          (_this3.__colWidths = (function () {
            return undefined;
          })()),
          babelHelpers.assertThisInitialized(_this3)) ||
          babelHelpers.assertThisInitialized(_this3)
        );
      }
      babelHelpers.inheritsLoose(TableNode, _Lexical$ElementNode3);
      var _proto6 = TableNode.prototype;
      _proto6.$config = function $config() {
        return this.config("table", {
          extends: require("Lexical").ElementNode,
          generated: GENERATED_TABLE,
          importDOM: {
            table: function table() {
              return {
                conversion: $convertTableElement,
                priority: 1,
              };
            },
          },
          json: tableNodeSchema,
        });
      };
      _proto6.getSerializedFrozenColumnCount =
        function getSerializedFrozenColumnCount() {
          return this.getLatest().__frozenColumnCount || undefined;
        };
      _proto6.getSerializedFrozenRowCount =
        function getSerializedFrozenRowCount() {
          return this.getLatest().__frozenRowCount || undefined;
        };
      _proto6.getSerializedRowStriping = function getSerializedRowStriping() {
        return this.getLatest().__rowStriping || undefined;
      };
      _proto6.getColWidths = function getColWidths() {
        var self = this.getLatest();
        return self.__colWidths;
      };
      _proto6.setColWidths = function setColWidths(colWidths) {
        var self = this.getWritable();

        self.__colWidths =
          colWidths !== undefined && __DEV__
            ? Object.freeze(colWidths)
            : colWidths;
        return self;
      };
      _proto6.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        return destination === "html";
      };
      _proto6.getDOMSlot = function getDOMSlot(element) {
        var tableElement = !isHTMLTableElement(element)
          ? element.querySelector("table")
          : element;
        if (!isHTMLTableElement(tableElement)) {
          formatDevErrorMessage(
            "TableNode.getDOMSlot: createDOM() did not return a table",
          );
        }
        return _Lexical$ElementNode3.prototype.getDOMSlot
          .call(this, element)
          .withElement(tableElement)
          .withAfter(tableElement.querySelector(":scope > colgroup"));
      };
      _proto6.createDOM = function createDOM(config, editor) {
        var tableElement = require("Lexical")
          .$getDocument()
          .createElement("table");
        if (this.__style) {
          require("Lexical").setDOMStyleFromCSS(
            tableElement.style,
            this.__style,
          );
        }
        var colWidths = this.getColWidths();
        if (colWidths) {
          var colGroup = require("Lexical")
            .$getDocument()
            .createElement("colgroup");
          tableElement.appendChild(colGroup);
          require("Lexical").setDOMUnmanaged(colGroup);
        }
        require("Lexical").addClassNamesToElement(
          tableElement,
          config.theme.table,
        );
        this.updateTableElement(null, tableElement, config);
        if ($isScrollableTablesActive(editor)) {
          var hasStickyScrollbar = $isStickyScrollbarActive(editor);
          var scrollableWrapper = $createScrollableWrapper(
            tableElement,
            config,
            hasStickyScrollbar,
          );
          this.updateTableWrapper(
            null,
            scrollableWrapper,
            tableElement,
            config,
          );
          if (hasStickyScrollbar) {
            var stickyScrollbar = $createStickyScrollbar(config);
            var outerWrapper = require("Lexical")
              .$getDocument()
              .createElement("div");
            outerWrapper.setAttribute("data-lexical-sticky-scrollbar", "true");
            outerWrapper.appendChild(scrollableWrapper);
            outerWrapper.appendChild(stickyScrollbar);
            require("Lexical").setDOMUnmanaged(stickyScrollbar);
            return outerWrapper;
          }
          return scrollableWrapper;
        }
        return tableElement;
      };
      _proto6.updateTableWrapper = function updateTableWrapper(
        prevNode,
        tableWrapper,
        tableElement,
        config,
      ) {
        if (
          this.__frozenColumnCount !==
          (prevNode ? prevNode.__frozenColumnCount : 0)
        ) {
          setFrozenColumns(
            tableWrapper,
            tableElement,
            config,
            this.__frozenColumnCount,
          );
        }
        if (
          this.__frozenRowCount !== (prevNode ? prevNode.__frozenRowCount : 0)
        ) {
          setFrozenRows(
            tableWrapper,
            tableElement,
            config,
            this.__frozenRowCount,
          );
        }
      };
      _proto6.updateTableElement = function updateTableElement(
        prevNode,
        tableElement,
        config,
      ) {
        if (this.__style !== (prevNode ? prevNode.__style : "")) {
          require("Lexical").setDOMStyleFromCSS(
            tableElement.style,
            this.__style,
            prevNode ? prevNode.__style : "",
          );
        }
        if (
          this.__rowStriping !== (prevNode ? prevNode.__rowStriping : false)
        ) {
          setRowStriping(tableElement, config, this.__rowStriping);
        }
        var prevColCount = prevNode ? prevNode.getColumnCount() : 0;
        var prevColWidths = prevNode ? prevNode.__colWidths : undefined;
        if (
          this.getColumnCount() !== prevColCount ||
          this.getColWidths() !== prevColWidths
        ) {
          $updateColgroup(
            tableElement,
            this.getColumnCount(),
            this.getColWidths(),
          );
        }
        alignTableElement(tableElement, config, this.getFormatType());
      };
      _proto6.updateDOM = function updateDOM(prevNode, dom, config) {
        var tableElement = getTableElement(this, dom);
        if ((dom === tableElement) === $isScrollableTablesActive()) {
          return true;
        }
        if (isHTMLDivElement(dom)) {
          var hasStickyDom = dom.hasAttribute("data-lexical-sticky-scrollbar");
          if (hasStickyDom !== $isStickyScrollbarActive()) {
            return true;
          }

          var scrollable = tableElement.parentElement;
          if (isHTMLDivElement(scrollable)) {
            this.updateTableWrapper(prevNode, scrollable, tableElement, config);
          }
        }
        this.updateTableElement(prevNode, tableElement, config);
        return false;
      };
      _proto6.scaleDOMColWidths = function scaleDOMColWidths(dom, scale) {
        var colWidths = this.getColWidths();
        if (!colWidths) {
          return;
        }
        var tableElement = getTableElement(this, dom);
        $updateColgroup(
          tableElement,
          this.getColumnCount(),
          colWidths.map(function (width) {
            return width * scale;
          }),
        );
      };
      _proto6.exportDOM = function exportDOM(editor) {
        var _this6 = this;
        var superExport = _Lexical$ElementNode3.prototype.exportDOM.call(
          this,
          editor,
        );
        var element = superExport.element;
        var exportedElement =
          !isHTMLTableElement(element) &&
          require("Lexical").isHTMLElement(element)
            ? element.querySelector("table")
            : element;

        if (
          require("Lexical").isHTMLElement(element) &&
          isHTMLTableElement(exportedElement) &&
          exportedElement !== element
        ) {
          if (element.dir) {
            exportedElement.dir = element.dir;
          }
          var paddingInlineStart = element.style.paddingInlineStart;
          if (paddingInlineStart) {
            exportedElement.style.paddingInlineStart = paddingInlineStart;
          }
          var indent = element.getAttribute("data-lexical-indent");
          if (indent !== null) {
            exportedElement.setAttribute("data-lexical-indent", indent);
          }
        }
        return {
          after: function after(tableElement) {
            if (superExport.after) {
              tableElement = superExport.after(tableElement);
            }
            if (
              !isHTMLTableElement(tableElement) &&
              require("Lexical").isHTMLElement(tableElement)
            ) {
              tableElement = tableElement.querySelector("table");
            }
            if (!isHTMLTableElement(tableElement)) {
              return null;
            }
            alignTableElement(
              tableElement,
              editor._config,
              _this6.getFormatType(),
            );

            var _$computeTableMapSkip0 = $computeTableMapSkipCellCheck(
                _this6,
                null,
                null,
              ),
              tableMap = _$computeTableMapSkip0[0];
            var cellValues = new Map();
            for (var mapRow of tableMap) {
              for (var mapValue of mapRow) {
                if (mapValue === undefined) {
                  continue;
                }
                var key = mapValue.cell.getKey();
                if (!cellValues.has(key)) {
                  cellValues.set(key, {
                    colSpan: mapValue.cell.getColSpan(),
                    startColumn: mapValue.startColumn,
                  });
                }
              }
            }

            var knownColumns = new Set();
            for (var cellDOM of tableElement.querySelectorAll(
              ":scope > tr > [data-temporary-table-cell-lexical-key]",
            )) {
              var _key2 = cellDOM.getAttribute(
                "data-temporary-table-cell-lexical-key",
              );
              if (_key2) {
                var cellSpan = cellValues.get(_key2);
                cellDOM.removeAttribute(
                  "data-temporary-table-cell-lexical-key",
                );
                if (cellSpan) {
                  cellValues["delete"](_key2);
                  for (var i = 0; i < cellSpan.colSpan; i++) {
                    knownColumns.add(i + cellSpan.startColumn);
                  }
                }
              }
            }

            var colGroup = tableElement.querySelector(":scope > colgroup");
            if (colGroup) {
              var cols = Array.from(
                tableElement.querySelectorAll(":scope > colgroup > col"),
              ).filter(function (dom, i) {
                return knownColumns.has(i);
              });
              colGroup.replaceChildren.apply(colGroup, Array.from(cols));
            }

            var rows = tableElement.querySelectorAll(":scope > tr");
            if (rows.length > 0) {
              var tBody = require("Lexical")
                .$getDocument()
                .createElement("tbody");
              for (var row of rows) {
                tBody.appendChild(row);
              }
              tableElement.append(tBody);
            }
            return tableElement;
          },
          element: exportedElement,
        };
      };
      _proto6.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto6.isShadowRoot = function isShadowRoot() {
        return true;
      };
      _proto6.getCordsFromCellNode = function getCordsFromCellNode(
        tableCellNode,
        table,
      ) {
        var rows = table.rows,
          domRows = table.domRows;
        for (var y = 0; y < rows; y++) {
          var row = domRows[y];
          if (row == null) {
            continue;
          }
          for (var x = 0; x < row.length; x++) {
            var cell = row[x];
            if (cell == null) {
              continue;
            }
            var elem = cell.elem;
            var cellNode = $getNearestTableCellInTableFromDOMNode(this, elem);
            if (cellNode !== null && tableCellNode.is(cellNode)) {
              return {
                x: x,
                y: y,
              };
            }
          }
        }
        throw new Error("Cell not found in table.");
      };
      _proto6.getDOMCellFromCords = function getDOMCellFromCords(x, y, table) {
        var domRows = table.domRows;
        var row = domRows[y];
        if (row == null) {
          return null;
        }
        var index = x < row.length ? x : row.length - 1;
        var cell = row[index];
        if (cell == null) {
          return null;
        }
        return cell;
      };
      _proto6.getDOMCellFromCordsOrThrow = function getDOMCellFromCordsOrThrow(
        x,
        y,
        table,
      ) {
        var cell = this.getDOMCellFromCords(x, y, table);
        if (!cell) {
          throw new Error("Cell not found at cords.");
        }
        return cell;
      };
      _proto6.getCellNodeFromCords = function getCellNodeFromCords(
        x,
        y,
        table,
      ) {
        var cell = this.getDOMCellFromCords(x, y, table);
        if (cell == null) {
          return null;
        }
        var node = require("Lexical").$getNearestNodeFromDOMNode(cell.elem);
        if ($isTableCellNode(node)) {
          return node;
        }
        return null;
      };
      _proto6.getCellNodeFromCordsOrThrow =
        function getCellNodeFromCordsOrThrow(x, y, table) {
          var node = this.getCellNodeFromCords(x, y, table);
          if (!node) {
            throw new Error("Node at cords not TableCellNode.");
          }
          return node;
        };
      _proto6.getRowStriping = function getRowStriping() {
        return Boolean(this.getLatest().__rowStriping);
      };
      _proto6.setRowStriping = function setRowStriping(newRowStriping) {
        var self = this.getWritable();
        self.__rowStriping = newRowStriping;
        return self;
      };
      _proto6.setFrozenColumns = function setFrozenColumns(columnCount) {
        var self = this.getWritable();
        self.__frozenColumnCount = columnCount;
        return self;
      };
      _proto6.getFrozenColumns = function getFrozenColumns() {
        return this.getLatest().__frozenColumnCount;
      };
      _proto6.setFrozenRows = function setFrozenRows(rowCount) {
        var self = this.getWritable();
        self.__frozenRowCount = rowCount;
        return self;
      };
      _proto6.getFrozenRows = function getFrozenRows() {
        return this.getLatest().__frozenRowCount;
      };
      _proto6.canSelectBefore = function canSelectBefore() {
        return true;
      };
      _proto6.canIndent = function canIndent() {
        return false;
      };
      _proto6.getColumnCount = function getColumnCount() {
        var firstRow = this.getFirstChild();
        if (!$isTableRowNode(firstRow)) {
          return 0;
        }
        var columnCount = 0;
        firstRow.getChildren().forEach(function (cell) {
          if ($isTableCellNode(cell)) {
            columnCount += cell.getColSpan();
          }
        });
        return columnCount;
      };
      return TableNode;
    })(_require_Lexical.ElementNode);

    function $getElementForTableNode(editor, tableNode) {
      var tableElement = editor.getElementByKey(tableNode.getKey());
      if (!(tableElement !== null)) {
        formatDevErrorMessage(
          "$getElementForTableNode: Table Element Not Found",
        );
      }
      return getTable(tableNode, tableElement);
    }
    function $convertTableElement(domNode) {
      var tableNode = $createTableNode();
      if (domNode.hasAttribute("data-lexical-row-striping")) {
        tableNode.setRowStriping(true);
      }
      if (domNode.hasAttribute("data-lexical-frozen-column")) {
        tableNode.setFrozenColumns(1);
      }
      if (domNode.hasAttribute("data-lexical-frozen-row")) {
        tableNode.setFrozenRows(1);
      }
      var colGroup = domNode.querySelector(":scope > colgroup");
      if (colGroup) {
        var columns = [];
        for (var col of colGroup.querySelectorAll(":scope > col")) {
          var width = col.style.width || "";
          if (!PIXEL_VALUE_REG_EXP.test(width)) {
            width = col.getAttribute("width") || "";
            if (!/^\d+$/.test(width)) {
              columns = undefined;
              break;
            }
          }
          columns.push(parseFloat(width));
        }
        if (columns) {
          tableNode.setColWidths(columns);
        }
      }
      require("Lexical").$setDirectionFromDOM(tableNode, domNode);
      return {
        after: function after(children) {
          return require("LexicalUtils").$descendantsMatching(
            children,
            $isTableRowNode,
          );
        },
        node: tableNode,
      };
    }
    function $createTableNode() {
      return require("Lexical").$applyNodeReplacement(new _TableNode());
    }
    function $isTableNode(node) {
      return node instanceof _TableNode;
    }

    function $insertTable(
      _ref11,

      hasNestedTables,
    ) {
      var rows = _ref11.rows,
        columns = _ref11.columns,
        includeHeaders = _ref11.includeHeaders;
      var selection =
        require("Lexical").$getSelection() ||
        require("Lexical").$getPreviousSelection();
      if (!selection || !require("Lexical").$isRangeSelection(selection)) {
        return false;
      }

      if (!hasNestedTables && $findTableNode(selection.anchor.getNode())) {
        return false;
      }
      var tableNode = $createTableNodeWithDimensions(
        Number(rows),
        Number(columns),
        includeHeaders,
      );
      require("LexicalUtils").$insertNodeToNearestRoot(tableNode);
      var firstDescendant = tableNode.getFirstDescendant();
      if (require("Lexical").$isTextNode(firstDescendant)) {
        firstDescendant.select();
      }
      return true;
    }

    var rowsLost = new WeakMap();

    function $rowsLost(table) {
      var pending = require("Lexical").$getEditor()._pendingEditorState;
      var tables = pending === null ? undefined : rowsLost.get(pending);
      return tables === undefined ? undefined : tables.get(table.getKey());
    }
    function $tableCellTransform(node) {
      var row = node.getParent();
      if (!$isTableRowNode(row)) {
        node.remove();
        return;
      }
      if (node.isEmpty()) {
        node.append(require("Lexical").$createParagraphNode());
      }

      var table = row.getParent();
      if ($isTableNode(table) && $rowsLost(table) !== undefined) {
        table.markDirty();
      }
    }
    function $tableRowTransform(node) {
      var table = node.getParent();
      if (!$isTableNode(table)) {
        node.remove();
      } else {
        require("LexicalUtils").$unwrapAndFilterDescendants(
          node,
          $isTableCellNode,
        );

        var editor = require("Lexical").$getEditor();
        var pending = editor._pendingEditorState;
        var previous = editor._editorState._nodeMap.get(node.getKey());
        if (
          pending !== null &&
          $isTableRowNode(previous) &&
          node.getChildrenSize() < previous.__size
        ) {
          var tables = rowsLost.get(pending);
          if (tables === undefined) {
            tables = new Map();
            rowsLost.set(pending, tables);
          }
          var rows = tables.get(table.getKey());
          if (rows === undefined) {
            rows = new Set();
            tables.set(table.getKey(), rows);
          }
          rows.add(node.getKey());
          table.markDirty();
        } else if ($rowsLost(table) !== undefined) {
          table.markDirty();
        }
      }
    }

    function $sameRows(table) {
      var before = require("Lexical").$getEditor()._editorState._nodeMap;
      var previous = before.get(table.getKey());
      if (!$isTableNode(previous)) {
        return false;
      }
      var keys = table.getChildrenKeys();
      var key = previous.__first;
      for (var current of keys) {
        if (key !== current) {
          return false;
        }
        var row = before.get(key);
        key = row === undefined ? null : row.__next;
      }
      return key === null;
    }
    function $tableTransform(node) {
      require("LexicalUtils").$unwrapAndFilterDescendants(
        node,
        $isTableRowNode,
      );

      var rows = $rowsLost(node);
      if (!$sameRows(node)) {
        $padTableRows(node);
      } else if (rows !== undefined) {
        $padTableRows(node, function (row) {
          return rows.has(row.getKey());
        });
      }
      var colWidths = node.getColWidths();
      var columnCount = node.getColumnCount();
      if (colWidths && colWidths.length !== columnCount) {
        var newColWidths = undefined;
        if (columnCount < colWidths.length) {
          newColWidths = colWidths.slice(0, columnCount);
        } else if (colWidths.length > 0) {
          var fillWidth = colWidths[colWidths.length - 1];
          newColWidths = [].concat(
            Array.from(colWidths),
            Array.from(Array(columnCount - colWidths.length).fill(fillWidth)),
          );
        }
        node.setColWidths(newColWidths);
      }
    }
    function $tableClickCommand(event) {
      if (event.detail < 3 || !require("Lexical").isDOMNode(event.target)) {
        return false;
      }
      var startNode = require("Lexical").$getNearestNodeFromDOMNode(
        event.target,
      );
      if (startNode === null) {
        return false;
      }
      var blockNode = require("Lexical").$findMatchingParent(
        startNode,
        function (node) {
          return require("Lexical").$isElementNode(node) && !node.isInline();
        },
      );
      if (blockNode === null) {
        return false;
      }
      var rootNode = blockNode.getParent();
      if (!$isTableCellNode(rootNode)) {
        return false;
      }

      require("Lexical").$normalizeSelection__EXPERIMENTAL(blockNode.select(0));
      return true;
    }
    function $tableSelectAllCommand() {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return false;
      }

      var anchorNode = selection.anchor.getNode();
      var tableNode = $findTableNode(anchorNode);
      if (tableNode === null) {
        return false;
      }

      var root = require("Lexical").$getRoot();
      if (!root.is(tableNode.getParent()) || root.getChildrenSize() !== 1) {
        return false;
      }

      var _$computeTableMapSkip1 = $computeTableMapSkipCellCheck(
          tableNode,
          null,
          null,
        ),
        tableMap = _$computeTableMapSkip1[0];
      if (tableMap.length === 0 || tableMap[0].length === 0) {
        return false;
      }

      var firstCellMap = tableMap[0][0];
      if (!firstCellMap || !firstCellMap.cell) {
        return false;
      }

      var lastRow = tableMap[tableMap.length - 1];
      var lastCellMap = lastRow[lastRow.length - 1];
      if (!lastCellMap || !lastCellMap.cell) {
        return false;
      }

      var tableSelection = $createTableSelectionFrom(
        tableNode,
        firstCellMap.cell,
        lastCellMap.cell,
      );
      require("Lexical").$setSelection(tableSelection);
      return true;
    }

    function registerTableCellUnmergeTransform(editor) {
      return editor.registerNodeTransform(_TableCellNode, function (node) {
        if (node.getColSpan() > 1 || node.getRowSpan() > 1) {
          var _$getNodeTriplet16 = $getNodeTriplet(node),
            gridNode = _$getNodeTriplet16[2];
          var _$computeTableMap14 = $computeTableMap(gridNode, node, node),
            gridMap = _$computeTableMap14[0];

          var rowsCount = gridMap.length;
          var columnsCount = gridMap[0].length;
          var row = gridNode.getFirstChild();
          if (!$isTableRowNode(row)) {
            formatDevErrorMessage(
              "Expected TableNode first child to be a RowNode",
            );
          }
          var unmerged = [];
          for (var i = 0; i < rowsCount; i++) {
            if (i !== 0) {
              row = row.getNextSibling();
              if (!$isTableRowNode(row)) {
                formatDevErrorMessage(
                  "Expected TableNode first child to be a RowNode",
                );
              }
            }
            var lastRowCell = null;
            for (var j = 0; j < columnsCount; j++) {
              var cellMap = gridMap[i][j];
              var cell = cellMap.cell;
              if (cellMap.startRow === i && cellMap.startColumn === j) {
                lastRowCell = cell;
                unmerged.push(cell);
              } else if (cell.getColSpan() > 1 || cell.getRowSpan() > 1) {
                if (!$isTableCellNode(cell)) {
                  formatDevErrorMessage(
                    "Expected TableNode cell to be a TableCellNode",
                  );
                }
                var newCell = $createTableCellNode(cell.__headerState);
                if (lastRowCell !== null) {
                  lastRowCell.insertAfter(newCell);
                } else {
                  require("LexicalUtils").$insertFirst(row, newCell);
                }
              }
            }
          }
          for (var _cell7 of unmerged) {
            _cell7.setColSpan(1);
            _cell7.setRowSpan(1);
          }
        }
      });
    }
    function registerTableSelectionObserver(editor, hasTabHandler) {
      if (hasTabHandler === void 0) {
        hasTabHandler = true;
      }
      var tableObservers = new _TableObservers();
      var selectionNeedsSync = false;
      var initializeTableNode = function initializeTableNode(
        tableNode,
        nodeKey,
        dom,
      ) {
        var tableElement = getTableElement(tableNode, dom);
        var tableSelection = applyTableHandlers(
          tableNode,
          tableElement,
          editor,
          hasTabHandler,
          tableObservers,
        );
        tableObservers.observers.set(nodeKey, [tableSelection, tableElement]);
      };
      return require("Lexical").mergeRegister(
        registerTableWindowHandlers(editor, tableObservers),

        editor.registerCommand(
          require("Lexical").SELECTION_CHANGE_COMMAND,
          function () {
            if (editor.getRootElement() === null) {
              return false;
            }
            selectionNeedsSync = true;
            return $handleTableSelectionChangeCommand(tableObservers, editor);
          },
          require("Lexical").COMMAND_PRIORITY_HIGH,
        ),
        editor.registerUpdateListener(function (_ref12) {
          var dirtyElements = _ref12.dirtyElements;
          if (!selectionNeedsSync) {
            for (var key of dirtyElements.keys()) {
              if (tableObservers.observers.has(key)) {
                selectionNeedsSync = true;
                break;
              }
            }
          }
          if (selectionNeedsSync) {
            selectionNeedsSync = false;
            if (editor.getRootElement() !== null) {
              editor.read("latest", function () {
                $syncTableSelectionObservers(tableObservers, editor);
              });
            }
          }
        }),
        editor.registerMutationListener(
          _TableNode,
          function (nodeMutations) {
            selectionNeedsSync = true;
            editor.read("latest", function () {
              for (var _ref14 of nodeMutations) {
                var nodeKey = _ref14[0];
                var mutation = _ref14[1];
                var tableSelection = tableObservers.observers.get(nodeKey);
                if (mutation === "created" || mutation === "updated") {
                  if (editor.getElementByKey(nodeKey) === null) {
                    tableObservers.removeObserver(nodeKey);
                    continue;
                  }
                  var _$getTableAndElementB = $getTableAndElementByKey(nodeKey),
                    tableNode = _$getTableAndElementB.tableNode,
                    tableElement = _$getTableAndElementB.tableElement;
                  if (tableSelection === undefined) {
                    initializeTableNode(tableNode, nodeKey, tableElement);
                  } else if (tableElement !== tableSelection[1]) {
                    tableObservers.removeObserver(nodeKey);
                    initializeTableNode(tableNode, nodeKey, tableElement);
                  }
                } else if (mutation === "destroyed") {
                  tableObservers.removeObserver(nodeKey);
                }
              }
            });
          },
          {
            skipInitialization: false,
          },
        ),
        function () {
          tableObservers.removeAllObservers();
        },
      );
    }

    function registerTablePlugin(editor, options) {
      if (!editor.hasNodes([_TableNode])) {
        {
          formatDevErrorMessage(
            "TablePlugin: TableNode is not registered on editor",
          );
        }
      }
      var _ref15 = options != null ? options : {},
        _ref15$hasNestedTable = _ref15.hasNestedTables,
        hasNestedTables =
          _ref15$hasNestedTable === void 0
            ? require("LexicalExtensionSignals").signal(false)
            : _ref15$hasNestedTable;
      return require("Lexical").mergeRegister(
        editor.registerCommand(
          INSERT_TABLE_COMMAND,
          function (payload) {
            return $insertTable(payload, hasNestedTables.peek());
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").SELECTION_INSERT_CLIPBOARD_NODES_COMMAND,
          function (payload, dispatchEditor) {
            if (editor !== dispatchEditor) {
              return false;
            }
            return $tableSelectionInsertClipboardNodesCommand(
              payload,
              hasNestedTables,
            );
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerCommand(
          require("Lexical").SELECT_ALL_COMMAND,
          $tableSelectAllCommand,
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").CLICK_COMMAND,
          $tableClickCommand,
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        editor.registerNodeTransform(_TableNode, $tableTransform),
        editor.registerNodeTransform(_TableRowNode, $tableRowTransform),
        editor.registerNodeTransform(_TableCellNode, $tableCellTransform),
      );
    }
    function $tableSelectionInsertClipboardNodesCommand(
      selectionPayload,
      hasNestedTables,
    ) {
      var nodes = selectionPayload.nodes,
        selection = selectionPayload.selection;
      var hasTables = nodes.some(function (n) {
        return (
          $isTableNode(n) ||
          require("LexicalUtils")
            .$dfs(n)
            .some(function (d) {
              return $isTableNode(d.node);
            })
        );
      });
      if (!hasTables) {
        if ($isTableSelection(selection)) {
          var text = "";
          var lastWasBlock = false;
          for (var node of nodes) {
            var isBlock =
              require("Lexical").$isElementNode(node) && !node.isInline();
            if (text.length > 0 && (isBlock || lastWasBlock)) {
              text += "\n";
            }
            text += node.getTextContent();
            lastWasBlock = isBlock;
          }
          selection.insertRawText(text);
          return true;
        }
        return false;
      }
      var isTableSelection = $isTableSelection(selection);
      var isRangeSelection = require("Lexical").$isRangeSelection(selection);
      var isSelectionInsideOfGrid =
        (isRangeSelection &&
          require("Lexical").$findMatchingParent(
            selection.anchor.getNode(),
            function (n) {
              return $isTableCellNode(n);
            },
          ) !== null &&
          require("Lexical").$findMatchingParent(
            selection.focus.getNode(),
            function (n) {
              return $isTableCellNode(n);
            },
          ) !== null) ||
        isTableSelection;
      if (!isSelectionInsideOfGrid) {
        return false;
      }

      if (nodes.length === 1 && $isTableNode(nodes[0])) {
        return $insertTableIntoGrid(nodes[0], selection);
      }

      if (
        isRangeSelection &&
        hasNestedTables.peek() &&
        !$isMultiCellTableSelection(selection)
      ) {
        return false;
      }

      return true;
    }
    function $isMultiCellTableSelection(selection) {
      if (
        $isTableSelection(selection) &&
        !selection.focus.getNode().is(selection.anchor.getNode())
      ) {
        return true;
      }
      if (
        require("Lexical").$isRangeSelection(selection) &&
        $isTableCellNode(selection.anchor.getNode()) &&
        !selection.anchor.getNode().is(selection.focus.getNode())
      ) {
        return true;
      }
      return false;
    }

    function isValidVerticalAlign(verticalAlign) {
      return verticalAlign === "middle" || verticalAlign === "bottom";
    }

    function cellTextFormatMask(style) {
      var mask = 0;
      var fontWeight = style.fontWeight;
      if (fontWeight === "700" || fontWeight === "bold") {
        mask |= require("Lexical").IS_BOLD;
      }
      if (style.fontStyle === "italic") {
        mask |= require("Lexical").IS_ITALIC;
      }
      var decoration = (style.textDecoration || "").split(" ");
      if (decoration.includes("underline")) {
        mask |= require("Lexical").IS_UNDERLINE;
      }
      if (decoration.includes("line-through")) {
        mask |= require("Lexical").IS_STRIKETHROUGH;
      }
      return mask;
    }

    function $packageCellChildren(children) {
      var result = [];
      var paragraph = null;
      var flushSingleLineBreak = function flushSingleLineBreak() {
        if (paragraph !== null) {
          var first = paragraph.getFirstChild();
          if (
            require("Lexical").$isLineBreakNode(first) &&
            paragraph.getChildrenSize() === 1
          ) {
            first.remove();
          }
        }
      };
      for (var child of children) {
        if (
          require("Lexical").$isInlineElementOrDecoratorNode(child) ||
          require("Lexical").$isTextNode(child) ||
          require("Lexical").$isLineBreakNode(child)
        ) {
          if (paragraph !== null) {
            paragraph.append(child);
          } else {
            paragraph = require("Lexical").$createParagraphNode().append(child);
            result.push(paragraph);
          }
        } else {
          flushSingleLineBreak();
          paragraph = null;
          result.push(child);
        }
      }
      flushSingleLineBreak();
      if (result.length === 0) {
        result.push(require("Lexical").$createParagraphNode());
      }
      return result;
    }
    var TableRule = {
      $import: function $import(ctx, el) {
        var node = $createTableNode();
        if (el.hasAttribute("data-lexical-row-striping")) {
          node.setRowStriping(true);
        }
        if (el.hasAttribute("data-lexical-frozen-column")) {
          node.setFrozenColumns(1);
        }
        if (el.hasAttribute("data-lexical-frozen-row")) {
          node.setFrozenRows(1);
        }
        var colGroup = el.querySelector(":scope > colgroup");
        if (colGroup) {
          var columns = [];
          for (var col of colGroup.querySelectorAll(":scope > col")) {
            var width = col.style.width || "";
            if (!PIXEL_VALUE_REG_EXP.test(width)) {
              width = col.getAttribute("width") || "";
              if (!/^\d+$/.test(width)) {
                columns = undefined;
                break;
              }
            }
            columns.push(parseFloat(width));
          }
          if (columns) {
            node.setColWidths(columns);
          }
        }
        return [
          node.splice(
            0,
            0,
            require("LexicalUtils").$descendantsMatching(
              ctx.$importChildren(el),
              $isTableRowNode,
            ),
          ),
        ];
      },
      match: (_require_LexicalHtml = require("LexicalHtml")).sel.tag("table"),
      name: "@lexical/table/table",
    };
    var TableRowRule = {
      $import: function $import(ctx, el) {
        var height = PIXEL_VALUE_REG_EXP.test(el.style.height)
          ? parseFloat(el.style.height)
          : undefined;
        return [
          $createTableRowNode(height).splice(
            0,
            0,
            require("LexicalUtils").$descendantsMatching(
              ctx.$importChildren(el),
              $isTableCellNode,
            ),
          ),
        ];
      },
      match: _require_LexicalHtml.sel.tag("tr"),
      name: "@lexical/table/tr",
    };
    var TableCellRule = {
      $import: function $import(ctx, el) {
        var isHeader = el.nodeName === "TH";
        var width = PIXEL_VALUE_REG_EXP.test(el.style.width)
          ? parseFloat(el.style.width)
          : undefined;
        var headerState = TableCellHeaderStates.NO_STATUS;
        if (isHeader) {
          var scope = el.getAttribute("scope");
          if (scope === "col") {
            headerState = TableCellHeaderStates.COLUMN;
          } else if (scope === "row") {
            headerState = TableCellHeaderStates.ROW;
          } else {
            var parentRow = el.parentElement;
            var isInHeaderRow =
              require("Lexical").isHTMLTableRowElement(parentRow) &&
              ((parentRow.parentElement &&
                parentRow.parentElement.nodeName === "THEAD") ||
                parentRow.rowIndex === 0);
            var isFirstColumn = el.cellIndex === 0;
            if (isInHeaderRow) {
              headerState |= TableCellHeaderStates.ROW;
            }
            if (isFirstColumn) {
              headerState |= TableCellHeaderStates.COLUMN;
            }
            if (headerState === TableCellHeaderStates.NO_STATUS) {
              headerState = TableCellHeaderStates.ROW;
            }
          }
        }
        var cell = $createTableCellNode(headerState, el.colSpan, width);
        cell.__rowSpan = el.rowSpan;
        var backgroundColor = el.style.backgroundColor;
        if (backgroundColor !== "") {
          cell.__backgroundColor = backgroundColor;
        }
        var verticalAlign = el.style.verticalAlign;
        if (isValidVerticalAlign(verticalAlign)) {
          cell.__verticalAlign = verticalAlign;
        }

        var inheritedFormat = ctx.get(require("LexicalHtml").ImportTextFormat);
        var cellFormat = inheritedFormat | cellTextFormatMask(el.style);
        var inheritedStyle = ctx.get(require("LexicalHtml").ImportTextStyle);
        var color = el.style.color;
        var cellStyle = color
          ? babelHelpers["extends"]({}, inheritedStyle, {
              color: color,
            })
          : inheritedStyle;
        var branchContext = [];
        if (cellFormat !== inheritedFormat) {
          branchContext.push(
            require("LexicalHtml").contextValue(
              require("LexicalHtml").ImportTextFormat,
              cellFormat,
            ),
          );
        }
        if (cellStyle !== inheritedStyle) {
          branchContext.push(
            require("LexicalHtml").contextValue(
              require("LexicalHtml").ImportTextStyle,
              cellStyle,
            ),
          );
        }

        var packaged = $packageCellChildren(
          ctx.$importChildren(el, {
            context: branchContext,
          }),
        );

        var children = isHeader
          ? packaged
          : require("LexicalHtml").$propagateTextAlignToBlockChildren(
              packaged,
              el,
            );
        return [cell.splice(0, 0, children)];
      },
      match: _require_LexicalHtml.sel.tag("td", "th"),
      name: "@lexical/table/cell",
    };

    var TableSchema = {
      $accepts: $isTableRowNode,
      $packageRun: function $packageRun(run) {
        return run.every($isTableCellNode)
          ? [$createTableRowNode().splice(0, 0, run)]
          : [];
      },
      name: "TableSchema",
    };

    var TableRowSchema = {
      $accepts: $isTableCellNode,
      name: "TableRowSchema",
    };

    var TableImportRules = [TableRule, TableRowRule, TableCellRule];

    function registerStickyScrollbar(editor) {
      var attached = new Map();
      var detachAll = function detachAll() {
        for (var _ref17 of attached.values()) {
          var cleanup = _ref17.cleanup;
          cleanup();
        }
        attached.clear();
      };
      return require("Lexical").mergeRegister(
        detachAll,
        editor.registerMutationListener(
          _TableNode,
          function (nodeMutations) {
            for (var _ref19 of nodeMutations) {
              var nodeKey = _ref19[0];
              var mutation = _ref19[1];
              var prev = attached.get(nodeKey);
              if (mutation === "destroyed") {
                if (prev) {
                  prev.cleanup();
                  attached["delete"](nodeKey);
                }
                continue;
              }
              var dom = editor.getElementByKey(nodeKey);
              var parts =
                dom && require("Lexical").isHTMLElement(dom)
                  ? findStickyScrollbarElements(dom)
                  : null;
              if (
                prev &&
                parts &&
                prev.parts.scrollable === parts.scrollable &&
                prev.parts.scrollbar === parts.scrollbar &&
                prev.parts.tableElement === parts.tableElement
              ) {
                syncStickyScrollbar(parts.scrollable, parts.scrollbar);
                continue;
              }
              if (prev) {
                prev.cleanup();
                attached["delete"](nodeKey);
              }
              if (parts) {
                attached.set(nodeKey, {
                  cleanup: attachStickyScrollbarListeners(parts),
                  parts: parts,
                });
              }
            }
          },
          {
            skipInitialization: false,
          },
        ),
      );
    }

    var TableExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        hasCellBackgroundColor: true,
        hasCellMerge: true,
        hasHorizontalScroll: true,
        hasNestedTables: false,
        hasStickyScrollbar: false,
        hasTabHandler: true,
      },
      dependencies: [
        _require_LexicalHtml.CoreImportExtension,
        [
          _require_LexicalHtml.DOMImportExtension,
          {
            rules: TableImportRules,
          },
        ],
      ],
      name: "@lexical/table/Table",
      nodes: function nodes() {
        return [_TableNode, _TableRowNode, _TableCellNode];
      },
      register: function register(editor, config, state) {
        var _require_LexicalExtensionSignals;
        var stores = state.getOutput();
        var prevStickyScrollbar = false;
        return require("Lexical").mergeRegister(
          (_require_LexicalExtensionSignals = require("LexicalExtensionSignals")).effect(
            function () {
              var hasHorizontalScroll = stores.hasHorizontalScroll.value;
              var hasStickyScrollbar =
                stores.hasStickyScrollbar.value && hasHorizontalScroll;
              var hadHorizontalScroll = $isScrollableTablesActive(editor);
              if (hadHorizontalScroll !== hasHorizontalScroll) {
                setScrollableTablesActive(editor, hasHorizontalScroll);
              }
              if (
                hadHorizontalScroll !== hasHorizontalScroll ||
                prevStickyScrollbar !== hasStickyScrollbar
              ) {
                editor.update(require("Lexical").$fullReconcile);
              }
              prevStickyScrollbar = hasStickyScrollbar;
            },
          ),
          registerTablePlugin(editor, stores),
          _require_LexicalExtensionSignals.effect(function () {
            return registerTableSelectionObserver(
              editor,
              stores.hasTabHandler.value,
            );
          }),
          _require_LexicalExtensionSignals.effect(function () {
            if (
              stores.hasStickyScrollbar.value &&
              stores.hasHorizontalScroll.value
            ) {
              return editor.registerRootListener(function (rootElement) {
                if (rootElement) {
                  return registerStickyScrollbar(editor);
                }
              });
            }
          }),
          _require_LexicalExtensionSignals.effect(function () {
            return stores.hasCellMerge.value
              ? undefined
              : registerTableCellUnmergeTransform(editor);
          }),
          _require_LexicalExtensionSignals.effect(function () {
            return stores.hasCellBackgroundColor.value
              ? undefined
              : editor.registerNodeTransform(_TableCellNode, function (node) {
                  if (node.getBackgroundColor() !== null) {
                    node.setBackgroundColor(null);
                  }
                });
          }),
        );
      },
    };

    exports.$computeTableCellRectBoundary = $computeTableCellRectBoundary;
    exports.$computeTableMap = $computeTableMap;
    exports.$computeTableMapSkipCellCheck = $computeTableMapSkipCellCheck;
    exports.$createTableCellNode = $createTableCellNode;
    exports.$createTableNode = $createTableNode;
    exports.$createTableNodeWithDimensions = $createTableNodeWithDimensions;
    exports.$createTableRowNode = $createTableRowNode;
    exports.$createTableSelection = $createTableSelection;
    exports.$createTableSelectionFrom = $createTableSelectionFrom;
    exports.$deleteTableColumn = $deleteTableColumn;
    exports.$deleteTableColumnAtSelection = $deleteTableColumnAtSelection;
    exports.$deleteTableColumn__EXPERIMENTAL = $deleteTableColumn__EXPERIMENTAL;
    exports.$deleteTableRowAtSelection = $deleteTableRowAtSelection;
    exports.$deleteTableRow__EXPERIMENTAL = $deleteTableRow__EXPERIMENTAL;
    exports.$findCellNode = $findCellNode;
    exports.$findTableNode = $findTableNode;
    exports.$getElementForTableNode = $getElementForTableNode;
    exports.$getNodeTriplet = $getNodeTriplet;
    exports.$getTableAndElementByKey = $getTableAndElementByKey;
    exports.$getTableCellNodeFromLexicalNode = $getTableCellNodeFromLexicalNode;
    exports.$getTableCellNodeRect = $getTableCellNodeRect;
    exports.$getTableColumnIndexFromTableCellNode =
      $getTableColumnIndexFromTableCellNode;
    exports.$getTableNodeFromLexicalNodeOrThrow =
      $getTableNodeFromLexicalNodeOrThrow;
    exports.$getTableRowIndexFromTableCellNode =
      $getTableRowIndexFromTableCellNode;
    exports.$getTableRowNodeFromTableCellNodeOrThrow =
      $getTableRowNodeFromTableCellNodeOrThrow;
    exports.$insertTableColumn = $insertTableColumn;
    exports.$insertTableColumnAtNode = $insertTableColumnAtNode;
    exports.$insertTableColumnAtSelection = $insertTableColumnAtSelection;
    exports.$insertTableColumn__EXPERIMENTAL = $insertTableColumn__EXPERIMENTAL;
    exports.$insertTableRow = $insertTableRow;
    exports.$insertTableRowAtNode = $insertTableRowAtNode;
    exports.$insertTableRowAtSelection = $insertTableRowAtSelection;
    exports.$insertTableRow__EXPERIMENTAL = $insertTableRow__EXPERIMENTAL;
    exports.$isScrollableTablesActive = $isScrollableTablesActive;
    exports.$isSimpleTable = $isSimpleTable;
    exports.$isStickyScrollbarActive = $isStickyScrollbarActive;
    exports.$isTableCellNode = $isTableCellNode;
    exports.$isTableNode = $isTableNode;
    exports.$isTableRowNode = $isTableRowNode;
    exports.$isTableSelection = $isTableSelection;
    exports.$mergeCells = $mergeCells;
    exports.$moveTableColumn = $moveTableColumn;
    exports.$moveTableRow = $moveTableRow;
    exports.$padTableRows = $padTableRows;
    exports.$removeTableRowAtIndex = $removeTableRowAtIndex;
    exports.$setTableColumnIsHeader = $setTableColumnIsHeader;
    exports.$setTableRowIsHeader = $setTableRowIsHeader;
    exports.$unmergeCell = $unmergeCell;
    exports.$unmergeCellNode = $unmergeCellNode;
    exports.INSERT_TABLE_COMMAND = INSERT_TABLE_COMMAND;
    exports.TableCellHeaderStates = TableCellHeaderStates;
    exports.TableCellNode = _TableCellNode;
    exports.TableExtension = TableExtension;
    exports.TableImportRules = TableImportRules;
    exports.TableNode = _TableNode;
    exports.TableObserver = _TableObserver;
    exports.TableRowNode = _TableRowNode;
    exports.TableRowSchema = TableRowSchema;
    exports.TableSchema = TableSchema;
    exports.applyTableHandlers = applyTableHandlers;
    exports.getDOMCellFromTarget = getDOMCellFromTarget;
    exports.getTableElement = getTableElement;
    exports.getTableObserverFromTableElement = getTableObserverFromTableElement;
    exports.registerTableCellUnmergeTransform =
      registerTableCellUnmergeTransform;
    exports.registerTablePlugin = registerTablePlugin;
    exports.registerTableSelectionObserver = registerTableSelectionObserver;
    exports.setScrollableTablesActive = setScrollableTablesActive;
  },
  null,
);

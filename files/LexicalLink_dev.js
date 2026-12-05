__d(
  "LexicalLink.dev",
  [
    "Lexical",
    "LexicalA11y",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalUtils",
  ],
  function $module_LexicalLink_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _excluded = ["url"],
      _excluded2 = ["url"];
    var _require_Lexical;

    function formatDevErrorMessage(message) {
      throw new Error(message);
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

    function afterCloneLinkNode(node, prevNode) {
      node.__rel = prevNode.__rel;
      node.__target = prevNode.__target;
      node.__title = prevNode.__title;
      node.__url = prevNode.__url;
    }

    var GENERATED_LINK = function GENERATED_LINK(fields) {
      var LINK_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var LINK_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var LINK_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportLinkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          rel: node.__rel,
          target: node.__target,
          title: node.__title,
          url: node.__url,
          direction: node.__dir,
          format: LINK_FORMAT_GETTER[node.__format],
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

      function exportCompactLinkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var rel = node.__rel;
        if (rel != null) {
          json.rel = rel;
        }
        var target = node.__target;
        if (target != null) {
          json.target = target;
        }
        var title = node.__title;
        if (title != null) {
          json.title = title;
        }
        var url = node.__url;
        if (url !== undefined && url !== "") {
          json.url = url;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = LINK_FORMAT_GETTER[node.__format];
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

      function updateLinkNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in LINK_FORMAT_SETTER
            ? LINK_FORMAT_SETTER[format]
            : LINK_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var rel = json.rel;
        node.__rel = typeof rel === "string" && rel !== "" ? rel : null;
        var target = json.target;
        node.__target =
          typeof target === "string" && target !== "" ? target : null;
        var title = json.title;
        node.__title = typeof title === "string" && title !== "" ? title : null;
        var url = json.url;
        node.__url = typeof url === "string" ? url : "";
        return node;
      }
      return {
        exportJSON: exportLinkNode,
        exportCompactJSON: exportCompactLinkNode,
        updateFromJSON: updateLinkNode,
        afterCloneFrom: afterCloneLinkNode,
      };
    };

    function afterCloneAutoLinkNode(node, prevNode) {
      node.__isUnlinked = prevNode.__isUnlinked;
    }

    var GENERATED_AUTOLINK = function GENERATED_AUTOLINK(fields) {
      var AUTOLINK_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var AUTOLINK_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var AUTOLINK_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportAutoLinkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          isUnlinked: node.__isUnlinked,
          rel: node.__rel,
          target: node.__target,
          title: node.__title,
          url: node.__url,
          direction: node.__dir,
          format: AUTOLINK_FORMAT_GETTER[node.__format],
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

      function exportCompactAutoLinkNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var isUnlinked = node.__isUnlinked;
        if (isUnlinked !== undefined && isUnlinked !== false) {
          json.isUnlinked = isUnlinked;
        }
        var rel = node.__rel;
        if (rel != null) {
          json.rel = rel;
        }
        var target = node.__target;
        if (target != null) {
          json.target = target;
        }
        var title = node.__title;
        if (title != null) {
          json.title = title;
        }
        var url = node.__url;
        if (url !== undefined && url !== "") {
          json.url = url;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = AUTOLINK_FORMAT_GETTER[node.__format];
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

      function updateAutoLinkNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in AUTOLINK_FORMAT_SETTER
            ? AUTOLINK_FORMAT_SETTER[format]
            : AUTOLINK_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var rel = json.rel;
        node.__rel = typeof rel === "string" && rel !== "" ? rel : null;
        var target = json.target;
        node.__target =
          typeof target === "string" && target !== "" ? target : null;
        var title = json.title;
        node.__title = typeof title === "string" && title !== "" ? title : null;
        var url = json.url;
        node.__url = typeof url === "string" ? url : "";
        var isUnlinked = json.isUnlinked;
        node.__isUnlinked =
          typeof isUnlinked === "boolean" ? isUnlinked : false;
        return node;
      }
      return {
        exportJSON: exportAutoLinkNode,
        exportCompactJSON: exportCompactAutoLinkNode,
        updateFromJSON: updateAutoLinkNode,
        afterCloneFrom: afterCloneAutoLinkNode,
      };
    };

    var SUPPORTED_URL_PROTOCOLS = new Set([
      "http:",
      "https:",
      "mailto:",
      "sms:",
      "tel:",
    ]);
    var linkNodeSchema = (_require_Lexical = require("Lexical")).nodeSchema()({
      rel: _require_Lexical.withField(
        _require_Lexical.nullable(_require_Lexical.stringValue(), {
          defaultAsNull: true,
        }),
        {
          field: "__rel",
        },
      ),
      target: _require_Lexical.withField(
        _require_Lexical.nullable(_require_Lexical.stringValue(), {
          defaultAsNull: true,
        }),
        {
          field: "__target",
        },
      ),
      title: _require_Lexical.withField(
        _require_Lexical.nullable(_require_Lexical.stringValue(), {
          defaultAsNull: true,
        }),
        {
          field: "__title",
        },
      ),
      url: _require_Lexical.withField(_require_Lexical.stringValue(), {
        field: "__url",
        getter: "getURL",
        setter: "setURL",
      }),
    });
    var _LinkNode2 = (function (_Lexical$ElementNode) {
      function LinkNode(url, attributes, key) {
        var _this;
        if (url === void 0) {
          url = "";
        }
        if (attributes === void 0) {
          attributes = {};
        }
        _this = _Lexical$ElementNode.call(this, key) || this;
        var _attributes = attributes,
          _attributes$target = _attributes.target,
          target = _attributes$target === void 0 ? null : _attributes$target,
          _attributes$rel = _attributes.rel,
          rel = _attributes$rel === void 0 ? null : _attributes$rel,
          _attributes$title = _attributes.title,
          title = _attributes$title === void 0 ? null : _attributes$title;
        _this.__url = url;
        _this.__target = target;
        _this.__rel = rel;
        _this.__title = title;
        return _this;
      }
      babelHelpers.inheritsLoose(LinkNode, _Lexical$ElementNode);
      var _proto = LinkNode.prototype;
      _proto.$config = function $config() {
        return this.config("link", {
          children: "inline",
          extends: require("Lexical").ElementNode,
          generated: GENERATED_LINK,
          importDOM: {
            a: function a() {
              return { conversion: $convertAnchorElement, priority: 1 };
            },
          },
          inline: true,
          json: linkNodeSchema,
          mergeAdjacent: { by: ["url", "target", "rel", "title"] },
        });
      };
      _proto.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("a");
        this.updateLinkDOM(null, element, config);
        require("Lexical").addClassNamesToElement(element, config.theme.link);
        return element;
      };
      _proto.updateLinkDOM = function updateLinkDOM(prevNode, anchor, config) {
        if (require("Lexical").isHTMLAnchorElement(anchor)) {
          if (!prevNode || prevNode.__url !== this.__url) {
            anchor.href = this.sanitizeUrl(this.__url);
          }
          for (var attr of ["target", "rel", "title"]) {
            var key = "__" + attr;
            var value = this[key];
            if (!prevNode || prevNode[key] !== value) {
              if (value) {
                anchor[attr] = value;
              } else {
                anchor.removeAttribute(attr);
              }
            }
          }
        }
      };
      _proto.updateDOM = function updateDOM(prevNode, anchor, config) {
        this.updateLinkDOM(prevNode, anchor, config);
        return false;
      };
      _proto.sanitizeUrl = function sanitizeUrl(url) {
        var rawUrl = url;
        url = formatUrl(url);
        try {
          var parsedUrl = new URL(formatUrl(url));
          if (!SUPPORTED_URL_PROTOCOLS.has(parsedUrl.protocol)) {
            return "about:blank";
          }
        } catch (_unused) {
          var normalizedUrl = rawUrl.replace(/[\u0000-\u001F\u007F\s]/g, "");
          var schemeMatch = normalizedUrl.match(/^([a-z][a-z0-9+.-]*):/i);
          if (
            schemeMatch != null &&
            !SUPPORTED_URL_PROTOCOLS.has(schemeMatch[1].toLowerCase() + ":")
          ) {
            return "about:blank";
          }
        }
        return url;
      };
      _proto.getURL = function getURL() {
        return this.getLatest().__url;
      };
      _proto.setURL = function setURL(url) {
        var writable = this.getWritable();
        writable.__url = url;
        return writable;
      };
      _proto.getTarget = function getTarget() {
        return this.getLatest().__target;
      };
      _proto.setTarget = function setTarget(target) {
        var writable = this.getWritable();
        writable.__target = target;
        return writable;
      };
      _proto.getRel = function getRel() {
        return this.getLatest().__rel;
      };
      _proto.setRel = function setRel(rel) {
        var writable = this.getWritable();
        writable.__rel = rel;
        return writable;
      };
      _proto.getTitle = function getTitle() {
        return this.getLatest().__title;
      };
      _proto.setTitle = function setTitle(title) {
        var writable = this.getWritable();
        writable.__title = title;
        return writable;
      };
      _proto.insertNewAfter = function insertNewAfter(_, restoreSelection) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        var linkNode = require("Lexical").$copyNode(this);
        this.insertAfter(linkNode, restoreSelection);
        return linkNode;
      };
      _proto.canInsertTextBefore = function canInsertTextBefore() {
        return false;
      };
      _proto.canInsertTextAfter = function canInsertTextAfter() {
        return false;
      };
      _proto.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto.isInline = function isInline() {
        return true;
      };
      _proto.extractWithChild = function extractWithChild(
        child,
        selection,
        destination,
      ) {
        if (!require("Lexical").$isRangeSelection(selection)) {
          return false;
        }
        var anchorNode = selection.anchor.getNode();
        var focusNode = selection.focus.getNode();
        return (
          (this.is(anchorNode) || this.isParentOf(anchorNode)) &&
          (this.is(focusNode) || this.isParentOf(focusNode)) &&
          selection.getTextContent().length > 0
        );
      };
      _proto.isEmailURI = function isEmailURI() {
        return this.getURL().startsWith("mailto:");
      };
      _proto.isWebSiteURI = function isWebSiteURI() {
        var url = this.getURL();
        return url.startsWith("https://") || url.startsWith("http://");
      };
      _proto.shouldMergeAdjacentLink = function shouldMergeAdjacentLink(
        otherLink,
      ) {
        return (
          this.getType() === otherLink.getType() &&
          this.getURL() === otherLink.getURL() &&
          this.getTarget() === otherLink.getTarget() &&
          this.getRel() === otherLink.getRel() &&
          this.getTitle() === otherLink.getTitle()
        );
      };
      return LinkNode;
    })(_require_Lexical.ElementNode);

    function $saveCaretPair(point) {
      var next = require("Lexical").$caretFromPoint(point, "next");
      return [next, next.getFlipped()];
    }
    function $restoreCaretPair(point, pair) {
      for (var caret of pair) {
        if (caret.origin.isAttached()) {
          var normalized = require("Lexical").$normalizeCaret(caret);
          require("Lexical").$setPointFromCaret(point, normalized);
          return;
        }
      }
    }

    function $structureMerges(link, next) {
      var klass = link.constructor;
      return (
        next.constructor === klass &&
        require("Lexical").INTERNAL_isNodeStructureEnforced(
          require("Lexical").$getEditor(),
        ) &&
        require("Lexical").getDeclaredNodeStructure(klass).declaredBy
          .mergeAdjacent === klass
      );
    }

    function $linkNodeTransform(link) {
      var selection = require("Lexical").$getSelection();
      var anchorPair = null;
      var focusPair = null;
      if (require("Lexical").$isRangeSelection(selection)) {
        anchorPair = $saveCaretPair(selection.anchor);
        focusPair = $saveCaretPair(selection.focus);
      }
      function $restoreSelection() {
        if (require("Lexical").$isRangeSelection(selection)) {
          $restoreCaretPair(selection.anchor, anchorPair);
          $restoreCaretPair(selection.focus, focusPair);
          require("Lexical").$normalizeSelection__EXPERIMENTAL(selection);
        }
      }
      var transformed = false;

      var liftsBlocks = !require("Lexical").INTERNAL_isNodeStructureEnforced(
        require("Lexical").$getEditor(),
      );
      for (var caret of liftsBlocks
        ? require("Lexical").$getChildCaret(link, "next")
        : []) {
        var node = caret.origin;
        if (require("Lexical").$isElementNode(node) && !node.isInline()) {
          var blockChildren = node.getChildren();
          if (blockChildren.length > 0) {
            var innerLink = require("Lexical").$copyNode(link);
            innerLink.append.apply(innerLink, Array.from(blockChildren));
            node.append(innerLink);
            transformed = true;
          }
          require("Lexical").$insertNodeToNearestRootAtCaret(
            node,
            require("Lexical").$rewindSiblingCaret(caret),
            {
              $shouldSplit: function $shouldSplit() {
                return false;
              },
            },
          );
        }
      }

      function $fixMergeBoundaryCaret(pair, absorbingLink, mergingLink) {
        var next = pair[0],
          prev = pair[1];
        var $isAffected = function $isAffected(caret) {
          return (
            require("Lexical").$isSiblingCaret(caret) &&
            caret.origin.is(absorbingLink)
          );
        };
        if (!$isAffected(next) && !$isAffected(prev)) {
          return pair;
        }

        var fixed = require("Lexical").$normalizeCaret(
          require("Lexical").$getChildCaret(mergingLink, "next"),
        );
        return [fixed, fixed.getFlipped()];
      }
      if (link.isAttached()) {
        var prevSibling = link.getPreviousSibling();
        if (
          $isLinkNode(prevSibling) &&
          !$structureMerges(prevSibling, link) &&
          prevSibling.shouldMergeAdjacentLink(link)
        ) {
          if (anchorPair) {
            anchorPair = $fixMergeBoundaryCaret(anchorPair, prevSibling, link);
          }
          if (focusPair) {
            focusPair = $fixMergeBoundaryCaret(focusPair, prevSibling, link);
          }
          prevSibling.append.apply(prevSibling, Array.from(link.getChildren()));
          link.remove();
          $restoreSelection();
          return;
        }
        var nextSibling = link.getNextSibling();
        if (
          $isLinkNode(nextSibling) &&
          !$structureMerges(link, nextSibling) &&
          link.shouldMergeAdjacentLink(nextSibling)
        ) {
          if (anchorPair) {
            anchorPair = $fixMergeBoundaryCaret(anchorPair, link, nextSibling);
          }
          if (focusPair) {
            focusPair = $fixMergeBoundaryCaret(focusPair, link, nextSibling);
          }
          link.append.apply(link, Array.from(nextSibling.getChildren()));
          nextSibling.remove();
          transformed = true;
        }
      }
      if (!transformed) {
        return;
      }
      if (!link.canBeEmpty() && link.isEmpty()) {
        var parent = link.getParent();
        link.remove();
        if (parent && parent.isEmpty()) {
          parent.remove();
        }
      }
      $restoreSelection();
    }
    function $convertAnchorElement(domNode) {
      var node = null;
      if (require("Lexical").isHTMLAnchorElement(domNode)) {
        var content = domNode.textContent;
        if (
          (content !== null && content !== "") ||
          domNode.children.length > 0
        ) {
          node = $createLinkNode(domNode.getAttribute("href") || "", {
            rel: domNode.getAttribute("rel"),
            target: domNode.getAttribute("target"),
            title: domNode.getAttribute("title"),
          });
        }
      }
      return {
        node: node,
      };
    }

    function $createLinkNode(url, attributes) {
      if (url === void 0) {
        url = "";
      }
      return require("Lexical").$applyNodeReplacement(
        new _LinkNode2(url, attributes),
      );
    }

    function $isLinkNode(node) {
      return node instanceof _LinkNode2;
    }
    var autoLinkNodeSchema = _require_Lexical.nodeSchema()({
      isUnlinked: _require_Lexical.withField(_require_Lexical.booleanValue(), {
        field: "__isUnlinked",
      }),
    });
    var _AutoLinkNode = (function (_LinkNode) {
      function AutoLinkNode(url, attributes, key) {
        var _this2;
        if (url === void 0) {
          url = "";
        }
        if (attributes === void 0) {
          attributes = {};
        }
        _this2 = _LinkNode.call(this, url, attributes, key) || this;
        _this2.__isUnlinked =
          attributes.isUnlinked !== undefined && attributes.isUnlinked !== null
            ? attributes.isUnlinked
            : false;
        return _this2;
      }
      babelHelpers.inheritsLoose(AutoLinkNode, _LinkNode);
      var _proto2 = AutoLinkNode.prototype;
      _proto2.$config = function $config() {
        return this.config("autolink", {
          extends: _LinkNode2,
          generated: GENERATED_AUTOLINK,
          json: autoLinkNodeSchema,

          mergeAdjacent: false,
        });
      };
      _proto2.shouldMergeAdjacentLink = function shouldMergeAdjacentLink(
        _otherLink,
      ) {
        return false;
      };
      _proto2.getIsUnlinked = function getIsUnlinked() {
        return this.getLatest().__isUnlinked;
      };
      _proto2.setIsUnlinked = function setIsUnlinked(value) {
        var self = this.getWritable();
        self.__isUnlinked = value;
        return self;
      };
      _proto2.createDOM = function createDOM(config) {
        if (this.__isUnlinked) {
          return require("Lexical").$getDocument().createElement("span");
        } else {
          return _LinkNode.prototype.createDOM.call(this, config);
        }
      };
      _proto2.updateDOM = function updateDOM(prevNode, anchor, config) {
        return (
          _LinkNode.prototype.updateDOM.call(this, prevNode, anchor, config) ||
          prevNode.__isUnlinked !== this.__isUnlinked
        );
      };
      return AutoLinkNode;
    })(_LinkNode2);

    function $createAutoLinkNode(url, attributes) {
      if (url === void 0) {
        url = "";
      }
      return require("Lexical").$applyNodeReplacement(
        new _AutoLinkNode(url, attributes),
      );
    }

    function $isAutoLinkNode(node) {
      return node instanceof _AutoLinkNode;
    }
    var TOGGLE_LINK_COMMAND = _require_Lexical.createCommand(
      "TOGGLE_LINK_COMMAND",
    );
    function $getPointNode(point, offset) {
      if (point.type === "element") {
        var node = point.getNode();
        if (!require("Lexical").$isElementNode(node)) {
          formatDevErrorMessage(
            "$getPointNode: element point is not an ElementNode",
          );
        }
        var childNode = node.getChildren()[point.offset + offset];
        return childNode || null;
      }
      return null;
    }

    function $withSelectedNodes($fn) {
      var initialSelection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(initialSelection)) {
        return $fn();
      }
      var normalized =
        require("Lexical").$normalizeSelection__EXPERIMENTAL(initialSelection);
      var isBackwards = normalized.isBackward();
      var anchorNode = $getPointNode(normalized.anchor, isBackwards ? -1 : 0);
      var focusNode = $getPointNode(normalized.focus, isBackwards ? 0 : -1);
      var rval = $fn();
      if (anchorNode || focusNode) {
        var updatedSelection = require("Lexical").$getSelection();
        if (require("Lexical").$isRangeSelection(updatedSelection)) {
          var finalSelection = updatedSelection.clone();
          if (anchorNode) {
            var anchorParent = anchorNode.getParent();
            if (anchorParent) {
              finalSelection.anchor.set(
                anchorParent.getKey(),
                anchorNode.getIndexWithinParent() + (isBackwards ? 1 : 0),
                "element",
              );
            }
          }
          if (focusNode) {
            var focusParent = focusNode.getParent();
            if (focusParent) {
              finalSelection.focus.set(
                focusParent.getKey(),
                focusNode.getIndexWithinParent() + (isBackwards ? 0 : 1),
                "element",
              );
            }
          }
          require("Lexical").$setSelection(
            require("Lexical").$normalizeSelection__EXPERIMENTAL(
              finalSelection,
            ),
          );
        }
      }
      return rval;
    }

    function $splitLinkAtSelection(parentLink, extractedNodes) {
      var extractedKeys = new Set(
        extractedNodes
          .filter(function (n) {
            return parentLink.isParentOf(n);
          })
          .map(function (n) {
            return n.getKey();
          }),
      );
      var allChildren = parentLink.getChildren();

      var isExtractedChild = function isExtractedChild(child) {
        return (
          extractedKeys.has(child.getKey()) ||
          (require("Lexical").$isElementNode(child) &&
            extractedNodes.some(function (n) {
              return parentLink.isParentOf(n) && child.isParentOf(n);
            }))
        );
      };
      var extractedChildren = allChildren.filter(isExtractedChild);
      if (extractedChildren.length === 0 && allChildren.length > 0) {
        return;
      }
      if (extractedChildren.length === allChildren.length) {
        allChildren.forEach(function (child) {
          return parentLink.insertBefore(child);
        });
        parentLink.remove();
        return;
      }
      var firstExtractedIndex = allChildren.findIndex(isExtractedChild);
      var lastExtractedIndex = allChildren.findLastIndex(isExtractedChild);
      var isAtStart = firstExtractedIndex === 0;
      var isAtEnd = lastExtractedIndex === allChildren.length - 1;
      if (isAtStart) {
        extractedChildren.forEach(function (child) {
          return parentLink.insertBefore(child);
        });
      } else if (isAtEnd) {
        for (var i = extractedChildren.length - 1; i >= 0; i--) {
          parentLink.insertAfter(extractedChildren[i]);
        }
      } else {
        for (var _i = extractedChildren.length - 1; _i >= 0; _i--) {
          parentLink.insertAfter(extractedChildren[_i]);
        }
        var trailingChildren = allChildren.slice(lastExtractedIndex + 1);
        if (trailingChildren.length > 0) {
          var newLink = require("Lexical").$copyNode(parentLink);
          extractedChildren[extractedChildren.length - 1].insertAfter(newLink);
          trailingChildren.forEach(function (child) {
            return newLink.append(child);
          });
        }
      }
    }

    var madeLinks = new WeakMap();

    function takeMadeLink(editor, key) {
      var keys = madeLinks.get(editor.getEditorState());
      return keys !== undefined && keys.has(key);
    }

    function $replaceAutoLink(autoLink, url, rel, target, title) {
      var replacement = $createLinkNode(url, {
        rel: rel !== undefined ? rel : autoLink.getRel(),
        target: target !== undefined ? target : autoLink.getTarget(),
        title: title !== undefined ? title : autoLink.getTitle(),
      });
      var selection = require("Lexical").$getSelection();
      var selected =
        require("Lexical").$isNodeSelection(selection) &&
        selection.has(autoLink.getKey());
      var pending = require("Lexical").$getEditor()._pendingEditorState;
      if (pending !== null) {
        var made = madeLinks.get(pending);
        if (made === undefined) {
          made = new Set();
          madeLinks.set(pending, made);
        }
        made.add(autoLink.getKey());
      }
      autoLink.replace(replacement, true);
      if (selected) {
        selection["delete"](autoLink.getKey());
        var first = replacement.getFirstDescendant();
        var last = replacement.getLastDescendant();
        if (
          require("Lexical").$isTextNode(first) &&
          require("Lexical").$isTextNode(last) &&
          selection.getNodes().length === 0
        ) {
          var range = require("Lexical").$createRangeSelection();
          range.anchor.set(first.getKey(), 0, "text");
          range.focus.set(last.getKey(), last.getTextContentSize(), "text");
          require("Lexical").$setSelection(range);
        } else {
          selection.add(replacement.getKey());
        }
      }
      return replacement.getKey();
    }

    function $toggleLink(urlOrAttributes, attributes) {
      if (attributes === void 0) {
        attributes = {};
      }
      var url;
      if (urlOrAttributes && typeof urlOrAttributes === "object") {
        var urlProp = urlOrAttributes.url,
          rest = babelHelpers.objectWithoutPropertiesLoose(
            urlOrAttributes,
            _excluded,
          );
        url = urlProp;
        attributes = babelHelpers["extends"]({}, rest, attributes);
      } else {
        url = urlOrAttributes;
      }
      var _attributes2 = attributes,
        target = _attributes2.target,
        title = _attributes2.title;
      var rel = attributes.rel === undefined ? "noreferrer" : attributes.rel;
      var selection = require("Lexical").$getSelection();
      if (
        selection === null ||
        (!require("Lexical").$isRangeSelection(selection) &&
          !require("Lexical").$isNodeSelection(selection))
      ) {
        return;
      }
      if (require("Lexical").$isNodeSelection(selection)) {
        var _nodes = selection.getNodes();
        if (_nodes.length === 0) {
          return;
        }

        _nodes.forEach(function (node) {
          if (url === null) {
            var linkParent = require("Lexical").$findMatchingParent(
              node,
              function (parent) {
                return !$isAutoLinkNode(parent) && $isLinkNode(parent);
              },
            );
            if (linkParent) {
              linkParent.insertBefore(node);
              if (linkParent.getChildren().length === 0) {
                linkParent.remove();
              }
            }
          } else {
            var existingLink = require("Lexical").$findMatchingParent(
              node,
              function (parent) {
                return !$isAutoLinkNode(parent) && $isLinkNode(parent);
              },
            );
            var autoLink = existingLink
              ? null
              : require("Lexical").$findMatchingParent(node, $isAutoLinkNode);
            if (autoLink) {
              $replaceAutoLink(autoLink, url, rel, target, title);
            } else if (existingLink) {
              existingLink.setURL(url);
              if (target !== undefined) {
                existingLink.setTarget(target);
              }
              if (rel !== undefined) {
                existingLink.setRel(rel);
              }
              if (title !== undefined) {
                existingLink.setTitle(title);
              }
            } else {
              var linkNode = $createLinkNode(url, {
                rel: rel,
                target: target,
                title: title,
              });
              node.insertBefore(linkNode);
              linkNode.append(node);
            }
          }
        });
        return;
      }
      if (selection.isCollapsed() && url === null) {
        for (var node of selection.getNodes()) {
          var parentLink = require("Lexical").$findMatchingParent(
            node,
            function (parent) {
              return !$isAutoLinkNode(parent) && $isLinkNode(parent);
            },
          );
          if (parentLink !== null) {
            parentLink
              .getParentOrThrow()
              .splice(
                parentLink.getIndexWithinParent(),
                0,
                parentLink.getChildren(),
              );
            parentLink.remove();
          }
          return;
        }
      }

      var nodes = selection.extract();
      if (url === null) {
        var processedLinks = new Set();
        nodes.forEach(function (node) {
          var parentLink = require("Lexical").$findMatchingParent(
            node,
            function (parent) {
              return !$isAutoLinkNode(parent) && $isLinkNode(parent);
            },
          );
          if (parentLink !== null) {
            var linkKey = parentLink.getKey();
            if (processedLinks.has(linkKey)) {
              return;
            }
            $splitLinkAtSelection(parentLink, nodes);
            processedLinks.add(linkKey);
          }
        });
        return;
      }
      var updatedNodes = new Set();
      var updateLinkNode = function updateLinkNode(linkNode) {
        if (updatedNodes.has(linkNode.getKey())) {
          return;
        }
        if ($isAutoLinkNode(linkNode)) {
          updatedNodes.add($replaceAutoLink(linkNode, url, rel, target, title));
          return;
        }
        updatedNodes.add(linkNode.getKey());
        linkNode.setURL(url);
        if (target !== undefined) {
          linkNode.setTarget(target);
        }
        if (rel !== undefined) {
          linkNode.setRel(rel);
        }
        if (title !== undefined) {
          linkNode.setTitle(title);
        }
      };

      if (nodes.length === 1) {
        var firstNode = nodes[0];

        var linkNode = require("Lexical").$findMatchingParent(
          firstNode,
          $isLinkNode,
        );
        if (linkNode !== null) {
          return updateLinkNode(linkNode);
        }
      }
      $withSelectedNodes(function () {
        var linkNode = null;
        for (var _node of nodes) {
          if (!_node.isAttached()) {
            continue;
          }
          var parentLinkNode = require("Lexical").$findMatchingParent(
            _node,
            $isLinkNode,
          );
          if (parentLinkNode) {
            updateLinkNode(parentLinkNode);
            continue;
          }
          if (require("Lexical").$isElementNode(_node)) {
            if (!_node.isInline()) {
              continue;
            }
            if ($isLinkNode(_node)) {
              if (
                !$isAutoLinkNode(_node) &&
                (linkNode === null ||
                  !linkNode.getParentOrThrow().isParentOf(_node))
              ) {
                updateLinkNode(_node);
                linkNode = _node;
                continue;
              }

              for (var child of _node.getChildren()) {
                _node.insertBefore(child);
              }
              _node.remove();
              continue;
            }
          }
          var prevLinkNode = _node.getPreviousSibling();
          if ($isLinkNode(prevLinkNode) && prevLinkNode.is(linkNode)) {
            prevLinkNode.append(_node);
            continue;
          }
          linkNode = $createLinkNode(url, {
            rel: rel,
            target: target,
            title: title,
          });
          _node.insertAfter(linkNode);
          linkNode.append(_node);
        }
      });
    }
    var PHONE_NUMBER_REGEX = /^\+?[0-9\s()-]{5,}$/;

    function formatUrl(url) {
      if (url.match(/^[a-z][a-z0-9+.-]*:/i)) {
        return url;
      } else if (url.match(/^[/#.]/)) {
        return url;
      } else if (url.includes("@")) {
        return "mailto:" + url;
      } else if (PHONE_NUMBER_REGEX.test(url)) {
        return "tel:" + url;
      }

      return "https://" + url;
    }

    var AutoLinkAnnounceExtension = {
      build: function build(_editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        created: "Link",
        createdMany: "%s links",
        destroyed: "Link removed",
        destroyedMany: "%s links removed",
        disabled: false,
      },
      dependencies: [require("LexicalA11y").AriaLiveRegionExtension],
      name: "@lexical/link/AutoLinkAnnounce",
      register: function register(editor, _config, state) {
        var _state$getOutput = state.getOutput(),
          created = _state$getOutput.created,
          createdMany = _state$getOutput.createdMany,
          destroyed = _state$getOutput.destroyed,
          destroyedMany = _state$getOutput.destroyedMany,
          disabled = _state$getOutput.disabled;
        var announce = state.getDependency(
          require("LexicalA11y").AriaLiveRegionExtension,
        ).output.announce;

        return require("LexicalExtensionSignals").effect(function () {
          return disabled.value
            ? undefined
            : editor.registerMutationListener(
                _AutoLinkNode,
                function (nodes) {
                  var createdCount = 0;
                  var destroyedCount = 0;
                  for (var _ref2 of nodes) {
                    var key = _ref2[0];
                    var mutation = _ref2[1];
                    if (mutation === "created") {
                      createdCount++;
                    } else if (
                      mutation === "destroyed" &&
                      !takeMadeLink(editor, key)
                    ) {
                      destroyedCount++;
                    }
                  }

                  if (createdCount > 0 && destroyedCount === 0) {
                    announce(
                      createdCount === 1
                        ? created.peek()
                        : createdMany
                            .peek()
                            .replace("%s", String(createdCount)),
                    );
                  } else if (destroyedCount > 0 && createdCount === 0) {
                    announce(
                      destroyedCount === 1
                        ? destroyed.peek()
                        : destroyedMany
                            .peek()
                            .replace("%s", String(destroyedCount)),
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

    var AnchorRule = {
      $import: function $import(ctx, el) {
        if (!el.textContent && el.children.length === 0) {
          return [];
        }

        var href = el.getAttribute("href") || "";
        var attrs = {
          rel: el.getAttribute("rel"),
          target: el.getAttribute("target"),
          title: el.getAttribute("title"),
        };
        return require("LexicalHtml").$distributeInlineWrapper(
          ctx.$importChildren(el),
          function () {
            return $createLinkNode(href, attrs);
          },
        );
      },
      match: require("LexicalHtml").sel.tag("a"),
      name: "@lexical/link/a",
    };

    var LinkImportRules = [AnchorRule];

    var defaultProps = {
      attributes: undefined,
      validateUrl: undefined,
    };

    function registerLink(editor, stores) {
      return require("Lexical").mergeRegister(
        editor.registerNodeTransform(_LinkNode2, $linkNodeTransform),
        editor.registerCommand(
          TOGGLE_LINK_COMMAND,
          function (payload) {
            var validateUrl = stores.validateUrl.peek();
            var attributes = stores.attributes.peek();
            if (payload === null) {
              $toggleLink(null);
              return true;
            } else if (typeof payload === "string") {
              if (validateUrl === undefined || validateUrl(payload)) {
                $toggleLink(payload, attributes);
                return true;
              }
              return false;
            } else {
              var url = payload.url,
                payloadAttributes = babelHelpers.objectWithoutPropertiesLoose(
                  payload,
                  _excluded2,
                );

              if (validateUrl !== undefined && !validateUrl(url)) {
                return false;
              }
              $toggleLink(
                url,
                babelHelpers["extends"]({}, attributes, payloadAttributes),
              );
              return true;
            }
          },
          require("Lexical").COMMAND_PRIORITY_EDITOR,
        ),
        require("LexicalExtensionSignals").effect(function () {
          var validateUrl = stores.validateUrl.value;
          if (!validateUrl) {
            return;
          }
          var attributes = stores.attributes.value;
          return editor.registerCommand(
            require("Lexical").PASTE_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (
                !require("Lexical").$isRangeSelection(selection) ||
                selection.isCollapsed() ||
                !require("LexicalUtils").objectKlassEquals(
                  event,
                  ClipboardEvent,
                )
              ) {
                return false;
              }
              if (event.clipboardData === null) {
                return false;
              }
              var clipboardText = event.clipboardData.getData("text");
              if (!validateUrl(clipboardText)) {
                return false;
              }

              var nodes = selection.getNodes();
              if (
                !nodes.some(function (node) {
                  return (
                    require("Lexical").$isElementNode(node) ||
                    (require("Lexical").$isTextNode(node) &&
                      !node.isSimpleText())
                  );
                })
              ) {
                editor.dispatchCommand(
                  TOGGLE_LINK_COMMAND,
                  babelHelpers["extends"]({}, attributes, {
                    url: clipboardText,
                  }),
                );
                event.preventDefault();
                return true;
              }
              return false;
            },
            require("Lexical").COMMAND_PRIORITY_LOW,
          );
        }),
      );
    }

    var LinkExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: defaultProps,
      dependencies: [
        require("LexicalHtml").CoreImportExtension,
        [
          require("LexicalHtml").DOMImportExtension,
          {
            rules: LinkImportRules,
          },
        ],
      ],
      mergeConfig: function mergeConfig(config, overrides) {
        var merged = require("Lexical").shallowMergeConfig(config, overrides);
        if (config.attributes) {
          merged.attributes = require("Lexical").shallowMergeConfig(
            config.attributes,
            merged.attributes,
          );
        }
        return merged;
      },
      name: "@lexical/link/Link",
      nodes: function nodes() {
        return [_LinkNode2];
      },
      register: function register(editor, config, state) {
        return registerLink(editor, state.getOutput());
      },
    };

    function findMatchingDOM(startNode, predicate) {
      var node = startNode;
      while (node != null) {
        if (predicate(node)) {
          return node;
        }
        node = node.parentNode;
      }
      return null;
    }
    function defaultGetWindow() {
      return window;
    }
    function registerClickableLink(
      editor,

      stores,
      eventOptions,
    ) {
      var _stores$getWindow;
      if (eventOptions === void 0) {
        eventOptions = {};
      }
      var getWindow =
        (_stores$getWindow = stores.getWindow) != null
          ? _stores$getWindow
          : require("LexicalExtensionSignals").signal(defaultGetWindow);
      var onClick = function onClick(event) {
        var isMiddle = event.button === 1;
        if (event.type === "auxclick" && !isMiddle) {
          return;
        }
        var target = event.target;
        if (!require("Lexical").isDOMNode(target)) {
          return;
        }
        var nearestEditor =
          require("Lexical").getNearestEditorFromDOMNode(target);
        if (nearestEditor !== editor) {
          return;
        }
        var url = null;
        var urlTarget = null;
        var isUnlinkedAutolink = false;
        nearestEditor.update(function () {
          var clickedNode =
            require("Lexical").$getNearestNodeFromDOMNode(target);
          if (clickedNode !== null) {
            var maybeLinkNode = require("Lexical").$findMatchingParent(
              clickedNode,
              require("Lexical").$isElementNode,
            );
            if (!stores.disabled.peek()) {
              if ($isLinkNode(maybeLinkNode)) {
                isUnlinkedAutolink =
                  $isAutoLinkNode(maybeLinkNode) &&
                  maybeLinkNode.getIsUnlinked();
                url = maybeLinkNode.sanitizeUrl(maybeLinkNode.getURL());
                urlTarget = maybeLinkNode.getTarget();
              } else {
                var a = findMatchingDOM(
                  target,
                  require("Lexical").isHTMLAnchorElement,
                );
                if (a !== null) {
                  url = a.href;
                  urlTarget = a.target;
                }
              }
            }
          }
        });
        if (url === null || url === "" || isUnlinkedAutolink) {
          return;
        }

        var selection = editor.read("latest", require("Lexical").$getSelection);
        if (
          require("Lexical").$isRangeSelection(selection) &&
          !selection.isCollapsed()
        ) {
          event.preventDefault();
          return;
        }
        var newTab =
          stores.newTab.peek() ||
          isMiddle ||
          event.metaKey ||
          event.ctrlKey ||
          urlTarget === "_blank";
        var targetWindow = getWindow.peek()(editor);
        if (targetWindow === null) {
          return;
        }

        targetWindow.open.apply(
          targetWindow,
          [url].concat(Array.from(newTab ? ["_blank", "noopener"] : ["_self"])),
        );
        event.preventDefault();
      };
      return editor.registerRootListener(function (rootElement) {
        if (rootElement) {
          return require("Lexical").registerEventListeners(
            rootElement,
            {
              auxclick: onClick,
              click: onClick,
            },
            eventOptions,
          );
        }
      });
    }

    var ClickableLinkExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disabled: false,
        getWindow: defaultGetWindow,
        newTab: false,
      },
      dependencies: [LinkExtension],
      name: "@lexical/link/ClickableLink",
      register: function register(editor, config, state) {
        return registerClickableLink(editor, state.getOutput());
      },
    };

    function createLinkMatcherWithRegExp(regExp, urlTransformer) {
      if (urlTransformer === void 0) {
        urlTransformer = function urlTransformer(text) {
          return text;
        };
      }
      return function (text) {
        var match = regExp.exec(text);
        if (match === null) {
          return null;
        }
        return {
          index: match.index,
          length: match[0].length,
          text: match[0],
          url: urlTransformer(match[0]),
        };
      };
    }
    var URL_REGEX =
      /((https?:\/\/(www\.)?)|(www\.))(?:[#%\+\x2D\.0-:=@-Z_a-z~\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]){1,256}\.(?:[0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]){1,6}(?:(?:[#%&\(\)\+\x2D-:=\?-Z_a-z~\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])*(?:[#&\(\)\/-9=\?-Z_a-z~\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDE80-\uDE9C\uDEA0-\uDED0\uDEE1-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE40-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE4\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD23\uDD30-\uDD39\uDD40-\uDD65\uDD6F-\uDD85\uDE60-\uDE7E\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF27\uDF30-\uDF45\uDF51-\uDF54\uDF70-\uDF81\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC52-\uDC6F\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD03-\uDD26\uDD36-\uDD3F\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDD0-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDEF0-\uDEF9\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC50-\uDC59\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE50-\uDE59\uDE80-\uDEAA\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D\uDD30-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE96\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD833[\uDCF0-\uDCF9]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB\uDEF0-\uDEF9]|\uD839[\uDCD0-\uDCEB\uDCF0-\uDCF9\uDDD0-\uDDED\uDDF0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCCF\uDD00-\uDD43\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]))?/;
    var EMAIL_REGEX =
      /(([^<>()[\]\\.,;:\s@\"]{1,64}(\.[^<>()[\]\\.,;:\s@\"]{1,64}){0,63})|(\".{1,255}\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]{1,63}\.){1,127}[a-zA-Z]{2,63}))/;

    var autoLinkUrlMatcher = function autoLinkUrlMatcher(text) {
      var match = URL_REGEX.exec(text);
      if (match === null) {
        return null;
      }
      var matched = match[0];
      var depth = 0;
      for (var ch of matched) {
        if (ch === "(") {
          depth++;
        } else if (ch === ")") {
          depth--;
        }
      }
      while (depth < 0 && matched.endsWith(")")) {
        matched = matched.slice(0, -1);
        depth++;
      }
      return {
        index: match.index,
        length: matched.length,
        text: matched,
        url: matched.startsWith("http") ? matched : "https://" + matched,
      };
    };

    var autoLinkEmailMatcher = createLinkMatcherWithRegExp(
      EMAIL_REGEX,
      function (text) {
        return "mailto:" + text;
      },
    );
    function findFirstMatch(text, matchers) {
      for (var i = 0; i < matchers.length; i++) {
        var match = matchers[i](text);
        if (match) {
          return match;
        }
      }
      return null;
    }
    var PUNCTUATION_OR_SPACE = /[.,;\s]/;
    function isSeparator(char, separatorRegex) {
      return separatorRegex.test(char);
    }
    function endsWithSeparator(textContent, separatorRegex) {
      return isSeparator(textContent[textContent.length - 1], separatorRegex);
    }
    function startsWithSeparator(textContent, separatorRegex) {
      return isSeparator(textContent[0], separatorRegex);
    }

    function startsWithTLD(textContent, isEmail) {
      if (isEmail) {
        return /^\.[a-zA-Z]{2,}/.test(textContent);
      } else {
        return /^\.[a-zA-Z0-9]{1,}/.test(textContent);
      }
    }
    function isPreviousNodeValid(node, separatorRegex) {
      var previousNode = node.getPreviousSibling();
      if (require("Lexical").$isElementNode(previousNode)) {
        previousNode = previousNode.getLastDescendant();
      }
      return (
        previousNode === null ||
        require("Lexical").$isLineBreakNode(previousNode) ||
        (require("Lexical").$isTextNode(previousNode) &&
          endsWithSeparator(previousNode.getTextContent(), separatorRegex))
      );
    }
    function isNextNodeValid(node, separatorRegex) {
      var nextNode = node.getNextSibling();
      if (require("Lexical").$isElementNode(nextNode)) {
        nextNode = nextNode.getFirstDescendant();
      }
      return (
        nextNode === null ||
        require("Lexical").$isLineBreakNode(nextNode) ||
        (require("Lexical").$isTextNode(nextNode) &&
          startsWithSeparator(nextNode.getTextContent(), separatorRegex))
      );
    }
    function isContentAroundIsValid(
      matchStart,
      matchEnd,
      separatorRegex,
      text,
      nodes,
    ) {
      var contentBeforeIsValid =
        matchStart > 0
          ? isSeparator(text[matchStart - 1], separatorRegex)
          : isPreviousNodeValid(nodes[0], separatorRegex);
      if (!contentBeforeIsValid) {
        return false;
      }
      var contentAfterIsValid =
        matchEnd < text.length
          ? isSeparator(text[matchEnd], separatorRegex)
          : isNextNodeValid(nodes[nodes.length - 1], separatorRegex);
      return contentAfterIsValid;
    }
    function extractMatchingNodes(nodes, startIndex, endIndex) {
      var unmodifiedBeforeNodes = [];
      var matchingNodes = [];
      var unmodifiedAfterNodes = [];
      var matchingOffset = 0;
      var currentOffset = 0;
      var currentNodes = [].concat(Array.from(nodes));
      while (currentNodes.length > 0) {
        var currentNode = currentNodes[0];
        var currentNodeText = currentNode.getTextContent();
        var currentNodeLength = currentNodeText.length;
        var currentNodeStart = currentOffset;
        var currentNodeEnd = currentOffset + currentNodeLength;
        if (currentNodeEnd <= startIndex) {
          unmodifiedBeforeNodes.push(currentNode);
          matchingOffset += currentNodeLength;
        } else if (currentNodeStart >= endIndex) {
          unmodifiedAfterNodes.push(currentNode);
        } else {
          matchingNodes.push(currentNode);
        }
        currentOffset += currentNodeLength;
        currentNodes.shift();
      }
      return [
        matchingOffset,
        unmodifiedBeforeNodes,
        matchingNodes,
        unmodifiedAfterNodes,
      ];
    }
    function $createAutoLinkNode_(nodes, startIndex, endIndex, match) {
      var linkNode = $createAutoLinkNode(match.url, match.attributes);
      if (nodes.length === 1) {
        var remainingTextNode = nodes[0];
        var linkTextNode;
        if (startIndex === 0) {
          var _remainingTextNode$sp = remainingTextNode.splitText(endIndex);
          linkTextNode = _remainingTextNode$sp[0];
          remainingTextNode = _remainingTextNode$sp[1];
        } else {
          var _remainingTextNode$sp2 = remainingTextNode.splitText(
            startIndex,
            endIndex,
          );
          linkTextNode = _remainingTextNode$sp2[1];
          remainingTextNode = _remainingTextNode$sp2[2];
        }
        var textNode = require("Lexical").$createTextNode(match.text);
        textNode.setFormat(linkTextNode.getFormat());
        textNode.setDetail(linkTextNode.getDetail());
        textNode.setStyle(linkTextNode.getStyle());
        linkNode.append(textNode);
        linkTextNode.replace(linkNode);
        return remainingTextNode;
      } else if (nodes.length > 1) {
        var firstTextNode = nodes[0];
        var offset = firstTextNode.getTextContent().length;
        var firstLinkTextNode;
        if (startIndex === 0) {
          firstLinkTextNode = firstTextNode;
        } else {
          var _firstTextNode$splitT = firstTextNode.splitText(startIndex);
          firstLinkTextNode = _firstTextNode$splitT[1];
        }
        var linkNodes = [];
        var _remainingTextNode;
        for (var i = 1; i < nodes.length; i++) {
          var currentNode = nodes[i];
          var currentNodeText = currentNode.getTextContent();
          var currentNodeLength = currentNodeText.length;
          var currentNodeStart = offset;
          var currentNodeEnd = offset + currentNodeLength;
          if (currentNodeStart < endIndex) {
            if (currentNodeEnd <= endIndex) {
              linkNodes.push(currentNode);
            } else {
              var _currentNode$splitTex = currentNode.splitText(
                  endIndex - currentNodeStart,
                ),
                _linkTextNode = _currentNode$splitTex[0],
                endNode = _currentNode$splitTex[1];
              linkNodes.push(_linkTextNode);
              _remainingTextNode = endNode;
            }
          }
          offset += currentNodeLength;
        }
        var selection = require("Lexical").$getSelection();
        var selectedTextNode = selection
          ? selection.getNodes().find(require("Lexical").$isTextNode)
          : undefined;
        var _textNode = require("Lexical").$createTextNode(
          firstLinkTextNode.getTextContent(),
        );
        _textNode.setFormat(firstLinkTextNode.getFormat());
        _textNode.setDetail(firstLinkTextNode.getDetail());
        _textNode.setStyle(firstLinkTextNode.getStyle());
        linkNode.append.apply(
          linkNode,
          [_textNode].concat(Array.from(linkNodes)),
        );

        if (selectedTextNode && selectedTextNode === firstLinkTextNode) {
          if (require("Lexical").$isRangeSelection(selection)) {
            _textNode.select(selection.anchor.offset, selection.focus.offset);
          } else if (require("Lexical").$isNodeSelection(selection)) {
            _textNode.select(0, _textNode.getTextContent().length);
          }
        }
        firstLinkTextNode.replace(linkNode);
        return _remainingTextNode;
      }
      return undefined;
    }
    function $handleLinkCreation(nodes, matchers, onChange, separatorRegex) {
      for (var node of nodes) {
        var parent = node.getParent();
        if ($isAutoLinkNode(parent) && !parent.getIsUnlinked()) {
          return;
        }
      }
      var currentNodes = [].concat(Array.from(nodes));
      var initialText = currentNodes
        .map(function (node) {
          return node.getTextContent();
        })
        .join("");
      var text = initialText;
      var match;
      var invalidMatchEnd = 0;
      while ((match = findFirstMatch(text, matchers)) && match !== null) {
        var matchStart = match.index;
        var matchLength = match.length;
        var matchEnd = matchStart + matchLength;
        var isValid = isContentAroundIsValid(
          invalidMatchEnd + matchStart,
          invalidMatchEnd + matchEnd,
          separatorRegex,
          initialText,
          currentNodes,
        );
        if (isValid) {
          var _extractMatchingNodes = extractMatchingNodes(
              currentNodes,
              invalidMatchEnd + matchStart,
              invalidMatchEnd + matchEnd,
            ),
            matchingOffset = _extractMatchingNodes[0],
            matchingNodes = _extractMatchingNodes[2],
            unmodifiedAfterNodes = _extractMatchingNodes[3];

          var alreadyLinked = false;
          for (var _node2 of matchingNodes) {
            var _parent = _node2.getParent();
            if ($isAutoLinkNode(_parent) && !_parent.getIsUnlinked()) {
              alreadyLinked = true;
              break;
            }
          }
          if (alreadyLinked) {
            invalidMatchEnd += matchEnd;
            text = text.substring(matchEnd);
            continue;
          }
          var actualMatchStart = invalidMatchEnd + matchStart - matchingOffset;
          var actualMatchEnd = invalidMatchEnd + matchEnd - matchingOffset;
          var remainingTextNode = $createAutoLinkNode_(
            matchingNodes,
            actualMatchStart,
            actualMatchEnd,
            match,
          );
          currentNodes = remainingTextNode
            ? [remainingTextNode].concat(Array.from(unmodifiedAfterNodes))
            : unmodifiedAfterNodes;
          onChange(match.url, null);
          invalidMatchEnd = 0;
        } else {
          invalidMatchEnd += matchEnd;
        }
        text = text.substring(matchEnd);
      }
    }
    function handleLinkEdit(linkNode, matchers, onChange, separatorRegex) {
      var children = linkNode.getChildren();
      var childrenLength = children.length;
      for (var i = 0; i < childrenLength; i++) {
        var child = children[i];
        if (!require("Lexical").$isTextNode(child) || !child.isSimpleText()) {
          replaceWithChildren(linkNode);
          onChange(null, linkNode.getURL());
          return;
        }
      }

      var text = linkNode.getTextContent();
      var match = findFirstMatch(text, matchers);
      if (match === null || match.text !== text) {
        replaceWithChildren(linkNode);
        onChange(null, linkNode.getURL());
        return;
      }

      if (
        !isPreviousNodeValid(linkNode, separatorRegex) ||
        !isNextNodeValid(linkNode, separatorRegex)
      ) {
        replaceWithChildren(linkNode);
        onChange(null, linkNode.getURL());
        return;
      }
      var url = linkNode.getURL();
      if (url !== match.url) {
        linkNode.setURL(match.url);
        onChange(match.url, url);
      }
      if (match.attributes) {
        if (linkNode.getRel() !== match.attributes.rel) {
          linkNode.setRel(match.attributes.rel || null);
        }
        if (linkNode.getTarget() !== match.attributes.target) {
          linkNode.setTarget(match.attributes.target || null);
        }

        if (linkNode.getTitle() !== match.attributes.title) {
          linkNode.setTitle(match.attributes.title || null);
        }
      }
    }

    function handleBadNeighbors(textNode, matchers, onChange, separatorRegex) {
      var parent = textNode.getParent();
      var previousSibling = textNode.getPreviousSibling();
      var nextSibling = textNode.getNextSibling();
      var text = textNode.getTextContent();

      if ($isAutoLinkNode(parent) && !parent.getIsUnlinked()) {
        return;
      }

      if (
        $isAutoLinkNode(previousSibling) &&
        !previousSibling.getIsUnlinked()
      ) {
        if (
          previousSibling.is(textNode.getPreviousSibling()) &&
          textNode.getParent() === previousSibling.getParent()
        ) {
          if (!startsWithSeparator(text, separatorRegex)) {
            replaceWithChildren(previousSibling);
            onChange(null, previousSibling.getURL());
            return;
          }

          if (startsWithTLD(text, previousSibling.isEmailURI())) {
            var combinedText = previousSibling.getTextContent() + text;
            var match = findFirstMatch(combinedText, matchers);
            if (match !== null && match.text === combinedText) {
              previousSibling.append(textNode);
              handleLinkEdit(
                previousSibling,
                matchers,
                onChange,
                separatorRegex,
              );
              onChange(null, previousSibling.getURL());
            }
          }
        }
      }

      if (
        $isAutoLinkNode(nextSibling) &&
        !nextSibling.getIsUnlinked() &&
        !endsWithSeparator(text, separatorRegex)
      ) {
        if (
          nextSibling.is(textNode.getNextSibling()) &&
          textNode.getParent() === nextSibling.getParent()
        ) {
          replaceWithChildren(nextSibling);
          onChange(null, nextSibling.getURL());
        }
      }
    }
    function replaceWithChildren(node) {
      var children = node.getChildren();
      var childrenLength = children.length;
      for (var j = childrenLength - 1; j >= 0; j--) {
        node.insertAfter(children[j]);
      }
      node.remove();
      return children.map(function (child) {
        return child.getLatest();
      });
    }
    function getTextNodesToMatch(textNode) {
      var textNodesToMatch = [textNode];
      var nextSibling = textNode.getNextSibling();
      while (
        nextSibling !== null &&
        require("Lexical").$isTextNode(nextSibling) &&
        nextSibling.isSimpleText()
      ) {
        textNodesToMatch.push(nextSibling);
        if (/[\s]/.test(nextSibling.getTextContent())) {
          break;
        }
        nextSibling = nextSibling.getNextSibling();
      }
      return textNodesToMatch;
    }
    var defaultConfig = {
      changeHandlers: [],
      excludeParents: [],
      matchers: [],
      separatorRegex: PUNCTUATION_OR_SPACE,
    };
    function registerAutoLink(editor, config) {
      if (config === void 0) {
        config = defaultConfig;
      }
      var _config2 = config,
        matchers = _config2.matchers,
        changeHandlers = _config2.changeHandlers,
        excludeParents = _config2.excludeParents,
        _config2$separatorReg = _config2.separatorRegex,
        separatorRegex =
          _config2$separatorReg === void 0
            ? PUNCTUATION_OR_SPACE
            : _config2$separatorReg;
      var onChange = function onChange(url, prevUrl) {
        for (var handler of changeHandlers) {
          handler(url, prevUrl);
        }
      };
      return require("Lexical").mergeRegister(
        editor.registerNodeTransform(
          require("Lexical").TextNode,
          function (textNode) {
            var parent = textNode.getParentOrThrow();
            var previous = textNode.getPreviousSibling();
            if ($isAutoLinkNode(parent)) {
              handleLinkEdit(parent, matchers, onChange, separatorRegex);
            } else if (
              !$isLinkNode(parent) &&
              !excludeParents.some(function (pred) {
                return pred(parent);
              })
            ) {
              if (
                textNode.isSimpleText() &&
                (startsWithSeparator(
                  textNode.getTextContent(),
                  separatorRegex,
                ) ||
                  !$isAutoLinkNode(previous))
              ) {
                var textNodesToMatch = getTextNodesToMatch(textNode);
                $handleLinkCreation(
                  textNodesToMatch,
                  matchers,
                  onChange,
                  separatorRegex,
                );
              }
              handleBadNeighbors(textNode, matchers, onChange, separatorRegex);
            }
          },
        ),
        editor.registerCommand(
          TOGGLE_LINK_COMMAND,
          function (payload) {
            var selection = require("Lexical").$getSelection();
            if (
              payload !== null ||
              !require("Lexical").$isRangeSelection(selection)
            ) {
              return false;
            }
            var nodes = selection.extract();
            nodes.forEach(function (node) {
              var parent = node.getParent();
              if ($isAutoLinkNode(parent)) {
                parent.setIsUnlinked(!parent.getIsUnlinked());
                parent.markDirty();
              }
            });
            return false;
          },

          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
      );
    }

    var AutoLinkExtension = {
      config: defaultConfig,
      dependencies: [AutoLinkAnnounceExtension, LinkExtension],
      mergeConfig: function mergeConfig(config, overrides) {
        var merged = require("Lexical").shallowMergeConfig(config, overrides);
        for (var k of ["matchers", "changeHandlers", "excludeParents"]) {
          var v = overrides[k];
          if (Array.isArray(v)) {
            merged[k] = [].concat(Array.from(config[k]), Array.from(v));
          }
        }
        return merged;
      },
      name: "@lexical/link/AutoLink",
      nodes: [_AutoLinkNode],
      register: registerAutoLink,
    };

    exports.$createAutoLinkNode = $createAutoLinkNode;
    exports.$createLinkNode = $createLinkNode;
    exports.$isAutoLinkNode = $isAutoLinkNode;
    exports.$isLinkNode = $isLinkNode;
    exports.$toggleLink = $toggleLink;
    exports.AutoLinkAnnounceExtension = AutoLinkAnnounceExtension;
    exports.AutoLinkExtension = AutoLinkExtension;
    exports.AutoLinkNode = _AutoLinkNode;
    exports.ClickableLinkExtension = ClickableLinkExtension;
    exports.LinkExtension = LinkExtension;
    exports.LinkImportRules = LinkImportRules;
    exports.LinkNode = _LinkNode2;
    exports.TOGGLE_LINK_COMMAND = TOGGLE_LINK_COMMAND;
    exports.autoLinkEmailMatcher = autoLinkEmailMatcher;
    exports.autoLinkUrlMatcher = autoLinkUrlMatcher;
    exports.createLinkMatcherWithRegExp = createLinkMatcherWithRegExp;
    exports.formatUrl = formatUrl;
    exports.registerAutoLink = registerAutoLink;
    exports.registerClickableLink = registerClickableLink;
    exports.registerLink = registerLink;
  },
  null,
);

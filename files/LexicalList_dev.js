__d(
  "LexicalList.dev",
  [
    "Lexical",
    "LexicalExtensionNamedSignals",
    "LexicalExtensionSignals",
    "LexicalHtml",
    "LexicalUtils",
  ],
  function $module_LexicalList_dev(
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

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function $getListDepth(listNode) {
      var depth = 1;
      var parent = listNode.getParent();
      while (parent != null) {
        if ($isListItemNode(parent)) {
          var parentList = parent.getParent();
          if ($isListNode(parentList)) {
            depth++;
            parent = parentList.getParent();
            continue;
          }
          {
            formatDevErrorMessage(
              "A ListItemNode must have a ListNode for a parent.",
            );
          }
        }
        return depth;
      }
      return depth;
    }

    function $getTopListNode(listItem) {
      var parentList = listItem.getParent();
      if (!$isListNode(parentList)) {
        {
          formatDevErrorMessage(
            "A ListItemNode must have a ListNode for a parent.",
          );
        }
      }
      var list = parentList;
      var parent = parentList;
      while (parent !== null) {
        parent = parent.getParent();
        if ($isListNode(parent)) {
          list = parent;
        }
      }
      return list;
    }

    function $getAllListItems(node) {
      var listItemNodes = [];
      var listChildren = node.getChildren().filter($isListItemNode);
      for (var i = 0; i < listChildren.length; i++) {
        var listItemNode = listChildren[i];
        var firstChild = listItemNode.getFirstChild();
        if ($isListNode(firstChild)) {
          listItemNodes = listItemNodes.concat($getAllListItems(firstChild));
        } else {
          listItemNodes.push(listItemNode);
        }
      }
      return listItemNodes;
    }

    function $isNestedListNode(node) {
      return $isListItemNode(node) && $isListNode(node.getFirstChild());
    }

    function $removeHighestEmptyListParent(sublist) {
      var emptyListPtr = sublist;
      while (
        emptyListPtr.getNextSibling() == null &&
        emptyListPtr.getPreviousSibling() == null
      ) {
        var parent = emptyListPtr.getParent();
        if (
          parent == null ||
          !($isListItemNode(parent) || $isListNode(parent))
        ) {
          break;
        }
        emptyListPtr = parent;
      }
      emptyListPtr.remove();
    }

    function $getNewListStart(list, listItem) {
      return listItem.getValue();
    }

    function $isSelectingEmptyListItem(anchorNode, nodes) {
      return (
        $isListItemNode(anchorNode) &&
        (nodes.length === 0 ||
          (nodes.length === 1 &&
            anchorNode.is(nodes[0]) &&
            anchorNode.getChildrenSize() === 0))
      );
    }

    function $newListFrom(list, listType) {
      return $isListNode(list)
        ? require("Lexical").$copyNode(list).setListType(listType)
        : $createListNode(listType);
    }

    function $resetTaskItems(list) {
      if (list.getListType() === "check") {
        return;
      }
      for (var child of list.getChildren()) {
        if (
          $isListItemNode(child) &&
          $getTaskListItemChecked(child) !== undefined
        ) {
          $setTaskListItemChecked(child, undefined);
        }
      }
    }

    function $insertList(listType) {
      var selection = require("Lexical").$getSelection();
      if (selection !== null) {
        var nodes = selection.getNodes();
        if (require("Lexical").$isRangeSelection(selection)) {
          var _selection$getStartEn = selection.getStartEndPoints(),
            anchor = _selection$getStartEn[0];
          var anchorNode = anchor.getNode();
          var anchorNodeParent = anchorNode.getParent();
          if (require("Lexical").$isBlockContainer(anchorNode)) {
            var firstChild = anchorNode.getFirstChild();
            if (firstChild) {
              nodes = firstChild.selectStart().getNodes();
            } else {
              var paragraph = require("Lexical").$createParagraphNode();
              anchorNode.append(paragraph);
              nodes = paragraph.select().getNodes();
            }
          } else if ($isSelectingEmptyListItem(anchorNode, nodes)) {
            if (require("Lexical").$isBlockContainer(anchorNodeParent)) {
              var list = $createListNode(listType);
              anchorNode.replace(list);
              var listItem = $createListItemNode();
              if (require("Lexical").$isElementNode(anchorNode)) {
                listItem.setFormat(anchorNode.getFormatType());
                listItem.setIndent(anchorNode.getIndent());
              }
              list.append(listItem);
            } else if ($isListItemNode(anchorNode)) {
              var parent = anchorNode.getParentOrThrow();

              if (require("Lexical").$getSlotHost(parent) === null) {
                var _list = $newListFrom(parent, listType);
                append(_list, parent.getChildren());
                $resetTaskItems(_list);
                parent.replace(_list);
              }
            }
            return;
          }
        }
        var handled = new Set();
        var kept = $keptTops(nodes);
        for (var i = 0; i < nodes.length; i++) {
          var node = nodes[i];
          if (
            require("Lexical").$isElementNode(node) &&
            node.isEmpty() &&
            !$isListItemNode(node) &&
            !require("Lexical").$isBlockContainer(node) &&
            require("Lexical").$getSlotHost(node) === null &&
            !handled.has(node.getKey())
          ) {
            $createListOrMerge(node, listType);
            continue;
          }
          var _parent = require("Lexical").$isLeafNode(node)
            ? node.getParent()
            : $isListItemNode(node) && node.isEmpty()
              ? node
              : null;
          while (_parent != null) {
            if (require("Lexical").$isBlockContainer(_parent)) {
              break;
            }
            var parentKey = _parent.getKey();
            if ($isListNode(_parent)) {
              if (
                !handled.has(parentKey) &&
                require("Lexical").$getSlotHost(_parent) === null
              ) {
                var newListNode = $newListFrom(_parent, listType);
                append(newListNode, _parent.getChildren());
                $resetTaskItems(newListNode);
                _parent.replace(newListNode);
                handled.add(parentKey);
              }
              break;
            } else {
              var nextParent = _parent.getParent();
              if (require("Lexical").$isBlockContainer(nextParent)) {
                var target = $listTarget(_parent, node, kept);
                if (target !== null && !handled.has(target.getKey())) {
                  handled.add(target.getKey());
                  $createListOrMerge(target, listType);
                }
                break;
              }
              _parent = nextParent;
            }
          }
        }
      }
    }

    function $isListItemContent(node) {
      return (
        require("Lexical").INTERNAL_isInlineContent(node) ||
        $isListNode(node) ||
        (require("Lexical").$isParagraphNode(node) && !node.isShadowRoot())
      );
    }

    function $keptTops(nodes) {
      var kept = new Map();
      if (
        !require("Lexical").INTERNAL_isNodeStructureEnforced(
          require("Lexical").$getEditor(),
        )
      ) {
        return kept;
      }
      for (var node of nodes) {
        var top = node;
        while (
          top !== null &&
          !require("Lexical").$isBlockContainer(top.getParent())
        ) {
          top = top.getParent();
        }
        if (
          require("Lexical").$isElementNode(top) &&
          !require("Lexical").$isBlockContainer(top) &&
          !kept.has(top.getKey())
        ) {
          kept.set(top.getKey(), !top.getChildren().every($isListItemContent));
        }
      }
      return kept;
    }

    function $listTarget(top, leaf, kept) {
      if (
        !require("Lexical").INTERNAL_isNodeStructureEnforced(
          require("Lexical").$getEditor(),
        )
      ) {
        return top;
      }
      var keep = kept.get(top.getKey());
      if (keep === undefined) {
        keep = !top.getChildren().every($isListItemContent);
        kept.set(top.getKey(), keep);
      }
      if (!keep) {
        return top;
      }

      var block = require("Lexical").$findMatchingParent(leaf, function (n) {
        return (
          require("Lexical").INTERNAL_$isBlock(n) &&
          !require("Lexical").INTERNAL_isInlineContent(n)
        );
      });
      return require("Lexical").$isElementNode(block) ? block : null;
    }
    function append(node, nodesToAppend) {
      node.splice(node.getChildrenSize(), 0, nodesToAppend);
    }
    function $createListOrMerge(node, listType) {
      if ($isListNode(node)) {
        return node;
      }
      var previousSibling = node.getPreviousSibling();
      var nextSibling = node.getNextSibling();
      var listItem = $createListItemNode();
      append(listItem, node.getChildren());
      var targetList;
      if (
        $isListNode(previousSibling) &&
        listType === previousSibling.getListType()
      ) {
        previousSibling.append(listItem);

        if (
          $isListNode(nextSibling) &&
          listType === nextSibling.getListType()
        ) {
          append(previousSibling, nextSibling.getChildren());
          nextSibling.remove();
        }
        targetList = previousSibling;
      } else if (
        $isListNode(nextSibling) &&
        listType === nextSibling.getListType()
      ) {
        nextSibling.getFirstChildOrThrow().insertBefore(listItem);
        targetList = nextSibling;
      } else {
        var list = $createListNode(listType);
        list.append(listItem);
        node.replace(list);
        targetList = list;
      }

      listItem.setFormat(node.getFormatType());
      listItem.setIndent(node.getIndent());

      var selection = require("Lexical").$getSelection();
      if (require("Lexical").$isRangeSelection(selection)) {
        if (targetList.getKey() === selection.anchor.key) {
          selection.anchor.set(
            listItem.getKey(),
            selection.anchor.offset,
            "element",
          );
        }
        if (targetList.getKey() === selection.focus.key) {
          selection.focus.set(
            listItem.getKey(),
            selection.focus.offset,
            "element",
          );
        }
      }
      node.remove();
      return targetList;
    }

    function mergeLists(list1, list2) {
      joinLists(list1, list2, false);
    }
    function joinLists(list1, list2, onlyChild) {
      mergeNestedListsAtSeam(
        list1.getLastChild(),
        list2.getFirstChild(),
        onlyChild,
      );
      var toMerge = list2.getChildren();
      if (toMerge.length > 0) {
        list1.append.apply(list1, Array.from(toMerge));
      }
      list2.remove();
    }

    function mergeNestedListsAtSeam(listItem1, listItem2, onlyChild) {
      if (onlyChild === void 0) {
        onlyChild = false;
      }
      if (
        listItem1 &&
        listItem2 &&
        $isNestedListNode(listItem1) &&
        $isNestedListNode(listItem2) &&
        (!onlyChild ||
          (listItem1.getChildrenSize() === 1 &&
            listItem2.getChildrenSize() === 1)) &&
        listItem1.getFirstChild().getListType() ===
          listItem2.getFirstChild().getListType()
      ) {
        joinLists(
          listItem1.getFirstChild(),
          listItem2.getFirstChild(),
          onlyChild,
        );
        if (!onlyChild) {
          listItem2.remove();
          return;
        }

        require("Lexical").ElementNode.prototype.remove.call(listItem2);
      }
    }

    function $removeList() {
      var selection = require("Lexical").$getSelection();
      if (require("Lexical").$isRangeSelection(selection)) {
        var listNodes = new Set();
        var nodes = selection.getNodes();
        var anchorNode = selection.anchor.getNode();
        if ($isSelectingEmptyListItem(anchorNode, nodes)) {
          listNodes.add($getTopListNode(anchorNode));
        } else {
          for (var i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            if (require("Lexical").$isLeafNode(node)) {
              var listItemNode = require("LexicalUtils").$getNearestNodeOfType(
                node,
                _ListItemNode,
              );
              if (listItemNode != null) {
                listNodes.add($getTopListNode(listItemNode));
              }
            }
          }
        }
        for (var listNode of listNodes) {
          if (require("Lexical").$getSlotHost(listNode) !== null) {
            continue;
          }
          var insertionPoint = listNode;
          var listItems = $getAllListItems(listNode);
          for (var _listItemNode of listItems) {
            var paragraph = require("Lexical")
              .$createParagraphNode()
              .setTextStyle(selection.style)
              .setTextFormat(selection.format);

            paragraph
              .setFormat(_listItemNode.getFormatType())
              .setIndent(_listItemNode.getIndent())
              .setDirection(_listItemNode.getDirection())
              .setStyle(_listItemNode.getStyle());
            append(paragraph, _listItemNode.getChildren());
            insertionPoint.insertAfter(paragraph);
            insertionPoint = paragraph;

            if (_listItemNode.__key === selection.anchor.key) {
              require("Lexical").$setPointFromCaret(
                selection.anchor,
                require("Lexical").$normalizeCaret(
                  require("Lexical").$getChildCaretAtIndex(
                    paragraph,
                    selection.anchor.offset,
                    "next",
                  ),
                ),
              );
            }
            if (_listItemNode.__key === selection.focus.key) {
              require("Lexical").$setPointFromCaret(
                selection.focus,
                require("Lexical").$normalizeCaret(
                  require("Lexical").$getChildCaretAtIndex(
                    paragraph,
                    selection.focus.offset,
                    "next",
                  ),
                ),
              );
            }
            _listItemNode.remove();
          }
          listNode.remove();
        }
      }
    }

    function updateChildrenListItemValue(list) {
      var isNotChecklist = list.getListType() !== "check";
      var value = list.getStart();
      for (var child of list.getChildren()) {
        if ($isListItemNode(child)) {
          if (child.getValue() !== value) {
            child.setValue(value);
          }
          if (isNotChecklist && child.getLatest().__checked != null) {
            child.setChecked(undefined);
          }
          if (!$isListNode(child.getFirstChild())) {
            value++;
          }
        }
      }
    }

    function mergeNextSiblingListIfSameType(list) {
      var nextSibling = list.getNextSibling();
      if (
        $isListNode(nextSibling) &&
        list.getListType() === nextSibling.getListType()
      ) {
        mergeLists(list, nextSibling);
      }
    }

    function $handleIndent(listItemNode) {
      var removed = new Set();
      if (
        $isNestedListNode(listItemNode) ||
        removed.has(listItemNode.getKey())
      ) {
        return;
      }
      var parent = listItemNode.getParent();
      var nextSibling = listItemNode.getNextSibling();
      var previousSibling = listItemNode.getPreviousSibling();

      if (
        $isNestedListNode(nextSibling) &&
        $isNestedListNode(previousSibling)
      ) {
        var innerList = previousSibling.getFirstChild();
        if ($isListNode(innerList)) {
          innerList.append(listItemNode);
          var nextInnerList = nextSibling.getFirstChild();
          if (
            $isListNode(nextInnerList) &&
            innerList.getListType() === nextInnerList.getListType()
          ) {
            var children = nextInnerList.getChildren();
            append(innerList, children);
            nextSibling.remove();
            removed.add(nextSibling.getKey());
          }
        }
      } else if ($isNestedListNode(nextSibling)) {
        var _innerList = nextSibling.getFirstChild();
        if ($isListNode(_innerList)) {
          var firstChild = _innerList.getFirstChild();
          if (firstChild !== null) {
            firstChild.insertBefore(listItemNode);
          }
        }
      } else if ($isNestedListNode(previousSibling)) {
        var _innerList2 = previousSibling.getFirstChild();
        if ($isListNode(_innerList2)) {
          _innerList2.append(listItemNode);
        }
      } else {
        if ($isListNode(parent)) {
          var newListItem = require("Lexical").$copyNode(listItemNode);
          var newList = require("Lexical").$copyNode(parent);
          newListItem.append(newList);
          newList.append(listItemNode);
          if (previousSibling) {
            previousSibling.insertAfter(newListItem);
          } else if (nextSibling) {
            nextSibling.insertBefore(newListItem);
          } else {
            parent.append(newListItem);
          }
        }
      }
    }

    function $handleOutdent(listItemNode) {
      if ($isNestedListNode(listItemNode)) {
        return;
      }
      var parentList = listItemNode.getParent();
      var grandparentListItem = parentList ? parentList.getParent() : undefined;
      var greatGrandparentList = grandparentListItem
        ? grandparentListItem.getParent()
        : undefined;

      if (
        $isListNode(greatGrandparentList) &&
        $isListItemNode(grandparentListItem) &&
        $isListNode(parentList)
      ) {
        if (
          grandparentListItem.getChildrenSize() > 1 &&
          (parentList.getChildrenSize() === 1 ||
            (!listItemNode.is(parentList.getFirstChild()) &&
              !listItemNode.is(parentList.getLastChild())))
        ) {
          $outdentFromItemWithContent(
            listItemNode,
            parentList,
            grandparentListItem,
          );
          return;
        }

        var firstChild = parentList ? parentList.getFirstChild() : undefined;
        var lastChild = parentList ? parentList.getLastChild() : undefined;
        if (listItemNode.is(firstChild)) {
          grandparentListItem.insertBefore(listItemNode);
          if (parentList.isEmpty()) {
            grandparentListItem.remove();
          }
        } else if (listItemNode.is(lastChild)) {
          grandparentListItem.insertAfter(listItemNode);
          if (parentList.isEmpty()) {
            grandparentListItem.remove();
          }
        } else {
          var _require_Lexical;

          var previousSiblingsListItem =
            (_require_Lexical = require("Lexical")).$copyNode(listItemNode);
          var previousSiblingsList = _require_Lexical.$copyNode(parentList);
          previousSiblingsListItem.append(previousSiblingsList);
          listItemNode.getPreviousSiblings().forEach(function (sibling) {
            return previousSiblingsList.append(sibling);
          });
          var nextSiblingsListItem = _require_Lexical.$copyNode(listItemNode);
          var nextSiblingsList = _require_Lexical.$copyNode(parentList);
          nextSiblingsListItem.append(nextSiblingsList);
          append(nextSiblingsList, listItemNode.getNextSiblings());

          grandparentListItem.insertBefore(previousSiblingsListItem);
          grandparentListItem.insertAfter(nextSiblingsListItem);

          grandparentListItem.replace(listItemNode);
        }
      }
    }

    function $outdentFromItemWithContent(listItemNode, parentList, wrapper) {
      var nextSiblings = listItemNode.getNextSiblings();
      var after = parentList.getNextSiblings();
      wrapper.insertAfter(listItemNode);
      var last = listItemNode;
      if (nextSiblings.length > 0) {
        var nextSiblingsListItem = require("Lexical").$copyNode(listItemNode);
        var nextSiblingsList = require("Lexical").$copyNode(parentList);
        nextSiblingsListItem.append(nextSiblingsList);
        append(nextSiblingsList, nextSiblings);
        last.insertAfter(nextSiblingsListItem);
        last = nextSiblingsListItem;
      }
      if (after.length > 0) {
        var afterListItem = require("Lexical").$copyNode(wrapper);
        last.insertAfter(afterListItem);
        append(afterListItem, after);
      }
      if (parentList.isEmpty()) {
        parentList.remove();
      }
      if (wrapper.isEmpty()) {
        wrapper.remove();
      }
    }

    function $handleListInsertParagraph(restoreNumbering) {
      if (restoreNumbering === void 0) {
        restoreNumbering = false;
      }
      var selection = require("Lexical").$getSelection();
      if (
        !require("Lexical").$isRangeSelection(selection) ||
        !selection.isCollapsed()
      ) {
        return false;
      }

      var anchor = selection.anchor.getNode();
      var listItem = null;
      if ($isListItemNode(anchor) && anchor.getChildrenSize() === 0) {
        listItem = anchor;
      } else if (require("Lexical").$isTextNode(anchor)) {
        var parentListItem = anchor.getParent();
        if (
          $isListItemNode(parentListItem) &&
          parentListItem.getChildren().every(function (node) {
            return (
              require("Lexical").$isTextNode(node) &&
              node.getTextContent().trim() === ""
            );
          })
        ) {
          listItem = parentListItem;
        }
      }
      if (listItem === null) {
        return false;
      }
      var topListNode = $getTopListNode(listItem);
      var parent = listItem.getParent();
      if (!$isListNode(parent)) {
        formatDevErrorMessage(
          "A ListItemNode must have a ListNode for a parent.",
        );
      }
      var grandparent = parent.getParent();
      var replacementNode;
      if (require("Lexical").$isBlockContainer(grandparent)) {
        replacementNode = require("Lexical").$createParagraphNode();
        topListNode.insertAfter(replacementNode);
      } else if ($isListItemNode(grandparent)) {
        replacementNode = require("Lexical").$copyNode(grandparent);
        grandparent.insertAfter(replacementNode);
      } else {
        return false;
      }
      replacementNode
        .setTextStyle(selection.style)
        .setTextFormat(selection.format)
        .select();
      var nextSiblings = listItem.getNextSiblings();
      if (nextSiblings.length > 0) {
        var newStart = restoreNumbering
          ? $getNewListStart(parent, listItem)
          : 1;
        var newList = require("Lexical").$copyNode(parent).setStart(newStart);
        if ($isListItemNode(replacementNode)) {
          var newListItem = require("Lexical").$copyNode(replacementNode);
          newListItem.append(newList);
          replacementNode.insertAfter(newListItem);
        } else {
          replacementNode.insertAfter(newList);
        }
        newList.append.apply(newList, Array.from(nextSiblings));
      }

      $removeHighestEmptyListParent(listItem);
      return true;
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
    function numK(v, d, min, max, integer) {
      var n = num(v, NaN);
      if (!Number.isFinite(n) || !Number.isInteger(n)) {
        return d;
      }
      return n < min ? min : n > max ? max : n;
    }

    function afterCloneListNode(node, prevNode) {
      node.__listType = prevNode.__listType;
      node.__start = prevNode.__start;
      node.__tag = prevNode.__tag;
    }

    var GENERATED_LIST = function GENERATED_LIST(fields) {
      var _require_Lexical;
      var LIST_FORMAT_GETTER =
        (_require_Lexical = require("Lexical")).getterTableOf(fields, "format");
      var LIST_FORMAT_SETTER = _require_Lexical.setterTableOf(fields, "format");
      var LIST_FORMAT_SETTER_DEFAULT = _require_Lexical.setterDefaultOf(
        fields,
        "format",
      );
      var LIST_LISTTYPE_ALIAS = _require_Lexical.aliasTableOf(
        fields,
        "listType",
        0,
      );

      function exportListNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          listType: node.__listType,
          start: node.__start,
          tag: node.__tag,
          direction: node.__dir,
          format: LIST_FORMAT_GETTER[node.__format],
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

      function exportCompactListNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var listType = node.__listType;
        if (listType !== undefined && listType !== "number") {
          json.listType = listType;
        }
        var start = node.__start;
        if (start !== undefined && start !== 1) {
          json.start = start;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = LIST_FORMAT_GETTER[node.__format];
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

      function updateListNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in LIST_FORMAT_SETTER
            ? LIST_FORMAT_SETTER[format]
            : LIST_FORMAT_SETTER_DEFAULT;
        node.__indent = numC(json.indent, 0, 0, Infinity);
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var listType = json.listType;
        node.setListType(
          typeof listType === "string" && listType in LIST_LISTTYPE_ALIAS
            ? LIST_LISTTYPE_ALIAS[listType]
            : listType === "number" ||
                listType === "bullet" ||
                listType === "check"
              ? listType
              : "number",
        );
        node.__start = num(json.start, 1);
        return node;
      }
      return {
        exportJSON: exportListNode,
        exportCompactJSON: exportCompactListNode,
        updateFromJSON: updateListNode,
        afterCloneFrom: afterCloneListNode,
      };
    };

    function afterCloneListItemNode(node, prevNode) {
      node.__checked = prevNode.__checked;
      node.__value = prevNode.__value;
    }

    var GENERATED_LISTITEM = function GENERATED_LISTITEM(fields) {
      var LISTITEM_FORMAT_GETTER = require("Lexical").getterTableOf(
        fields,
        "format",
      );
      var LISTITEM_FORMAT_SETTER = require("Lexical").setterTableOf(
        fields,
        "format",
      );
      var LISTITEM_FORMAT_SETTER_DEFAULT = require("Lexical").setterDefaultOf(
        fields,
        "format",
      );

      function exportListItemNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        return {
          children: [],
          checked: node.getChecked(),
          indent: node.getIndent(),
          value: node.__value,
          direction: node.__dir,
          format: LISTITEM_FORMAT_GETTER[node.__format],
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

      function exportCompactListItemNode(node) {
        var textFormat = node.__textFormat;
        var textStyle = node.__textStyle;
        var shouldSerializeTextStyles =
          (textFormat !== 0 || textStyle !== "") &&
          node.shouldSerializeTextStyles();
        var json = {
          type: node.__type,
          children: [],
        };
        var checked = node.getChecked();
        if (checked !== undefined) {
          json.checked = checked;
        }
        var indent = node.getIndent();
        if (indent !== undefined && indent !== 0) {
          json.indent = indent;
        }
        var value = node.__value;
        if (value !== undefined && value !== 1) {
          json.value = value;
        }
        var direction = node.__dir;
        if (direction != null) {
          json.direction = direction;
        }
        var format = LISTITEM_FORMAT_GETTER[node.__format];
        if (format !== undefined && format !== "") {
          json.format = format;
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

      function updateListItemNode(node, json) {
        var direction = json.direction;
        node.__dir =
          direction === null || direction === "ltr" || direction === "rtl"
            ? direction
            : null;
        var format = json.format;
        node.__format =
          typeof format === "string" && format in LISTITEM_FORMAT_SETTER
            ? LISTITEM_FORMAT_SETTER[format]
            : LISTITEM_FORMAT_SETTER_DEFAULT;
        node.setIndent(numK(json.indent, 0, 0, 128));
        node.__textFormat = num(json.textFormat, 0);
        var textStyle = json.textStyle;
        node.__textStyle = typeof textStyle === "string" ? textStyle : "";
        var checked = json.checked;
        node.__checked =
          checked === undefined
            ? undefined
            : typeof checked === "boolean"
              ? checked
              : false;
        node.__value = num(json.value, 1);
        return node;
      }
      return {
        exportJSON: exportListItemNode,
        exportCompactJSON: exportCompactListItemNode,
        updateFromJSON: updateListItemNode,
        afterCloneFrom: afterCloneListItemNode,
      };
    };

    function $structureMerges(list) {
      var klass = list.constructor;
      var next = list.getNextSibling();
      return (
        next !== null &&
        next.constructor === klass &&
        require("Lexical").INTERNAL_isNodeStructureEnforced(
          require("Lexical").$getEditor(),
        ) &&
        require("Lexical").getDeclaredNodeStructure(klass).declaredBy
          .mergeAdjacent === klass
      );
    }

    var TAG_TO_LIST_TYPE = {
      ol: "number",
      ul: "bullet",
    };
    var listNodeSchema = (_require_Lexical = require("Lexical")).nodeSchema()({
      listType: _require_Lexical.withAccessors(
        _require_Lexical.aliasedValue(
          _require_Lexical.enumValue(["number", "bullet", "check"]),
          TAG_TO_LIST_TYPE,
        ),
        {
          getter: {
            field: "__listType",
          },
        },
      ),
      start: _require_Lexical.withField(_require_Lexical.numberValue(1), {
        field: "__start",
      }),

      tag: _require_Lexical.withAccessors(
        _require_Lexical.enumValue(["ul", "ol"]),
        {
          getter: {
            field: "__tag",
          },
          setter: null,
        },
      ),
    });
    var _ListNode = (function (_Lexical$ElementNode) {
      function ListNode(listType, start, key) {
        var _this;
        if (listType === void 0) {
          listType = "number";
        }
        if (start === void 0) {
          start = 1;
        }
        _this = _Lexical$ElementNode.call(this, key) || this;

        var _listType = TAG_TO_LIST_TYPE[listType] || listType;
        _this.__listType = _listType;
        _this.__tag = _listType === "number" ? "ol" : "ul";
        _this.__start = start;
        return _this;
      }
      babelHelpers.inheritsLoose(ListNode, _Lexical$ElementNode);
      var _proto = ListNode.prototype;
      _proto.$config = function $config() {
        return this.config("list", {
          $transform: function $transform(node) {
            if (!$structureMerges(node)) {
              mergeNextSiblingListIfSameType(node);
            }
            updateChildrenListItemValue(node);
            if (node.getListType() === "check") {
              for (var child of node.getChildren()) {
                if ($isListItemNode(child)) {
                  $adoptTaskListItem(child);
                }
              }
            }
          },
          children: [_ListItemNode],
          extends: require("Lexical").ElementNode,
          generated: GENERATED_LIST,
          importDOM: require("Lexical").buildImportMap({
            ol: function ol() {
              return { conversion: $convertListNode, priority: 0 };
            },
            ul: function ul() {
              return { conversion: $convertListNode, priority: 0 };
            },
          }),
          json: listNodeSchema,
          mergeAdjacent: { by: ["listType"] },
        });
      };
      _proto.getTag = function getTag() {
        return this.getLatest().__tag;
      };
      _proto.setListType = function setListType(type) {
        var writable = this.getWritable();
        writable.__listType = type;
        writable.__tag = type === "number" ? "ol" : "ul";
        return writable;
      };
      _proto.getListType = function getListType() {
        return this.getLatest().__listType;
      };
      _proto.getStart = function getStart() {
        return this.getLatest().__start;
      };
      _proto.setStart = function setStart(start) {
        var self = this.getWritable();
        self.__start = start;
        return self;
      };
      _proto.createDOM = function createDOM(config, _editor) {
        var tag = this.__tag;
        var dom = require("Lexical").$getDocument().createElement(tag);
        if (this.__start !== 1) {
          dom.setAttribute("start", String(this.__start));
        }

        dom.__lexicalListType = this.__listType;
        $setListThemeClassNames(dom, config.theme, this);
        return dom;
      };
      _proto.updateDOM = function updateDOM(prevNode, dom, config) {
        if (
          prevNode.__tag !== this.__tag ||
          prevNode.__listType !== this.__listType
        ) {
          return true;
        }
        $setListThemeClassNames(dom, config.theme, this);
        if (prevNode.__start !== this.__start) {
          dom.setAttribute("start", String(this.__start));
        }
        return false;
      };
      _proto.exportDOM = function exportDOM(editor) {
        var element = this.createDOM(editor._config, editor);
        if (require("Lexical").isHTMLElement(element)) {
          if (this.__start !== 1) {
            element.setAttribute("start", String(this.__start));
          }
          if (this.__listType === "check") {
            element.setAttribute("__lexicalListType", "check");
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
      _proto.canBeEmpty = function canBeEmpty() {
        return false;
      };
      _proto.INTERNAL_$afterStructureMerge =
        function INTERNAL_$afterStructureMerge(last, first) {
          mergeNestedListsAtSeam(last, first, true);
        };
      _proto.INTERNAL_$afterStructureSplit =
        function INTERNAL_$afterStructureSplit(original, preceding) {
          if (this.getListType() === "number") {
            var start = original.getStart();
            for (var node of preceding) {
              if ($isListItemNode(node) && !$isListNode(node.getFirstChild())) {
                start++;
              }
            }
            this.setStart(start);
          }
        };
      _proto.canIndent = function canIndent() {
        return false;
      };
      _proto.splice = function splice(start, deleteCount, nodesToInsert) {
        var listItemNodesToInsert = nodesToInsert;
        for (var i = 0; i < nodesToInsert.length; i++) {
          var node = nodesToInsert[i];
          if (!$isListItemNode(node)) {
            if (listItemNodesToInsert === nodesToInsert) {
              listItemNodesToInsert = [].concat(Array.from(nodesToInsert));
            }
            var listItem = this.createListItemNode();
            if (
              require("Lexical").$isElementNode(node) &&
              !($isListNode(node) || node.isInline())
            ) {
              listItem.append.apply(listItem, Array.from(node.getChildren()));
            } else {
              listItem.append(node);
            }
            listItemNodesToInsert[i] = listItem;
          }
        }
        return _Lexical$ElementNode.prototype.splice.call(
          this,
          start,
          deleteCount,
          listItemNodesToInsert,
        );
      };
      _proto.extractWithChild = function extractWithChild(child) {
        return $isListItemNode(child);
      };
      _proto.createListItemNode = function createListItemNode() {
        return $createListItemNode();
      };
      return ListNode;
    })(_require_Lexical.ElementNode);

    function $setListThemeClassNames(dom, editorThemeClasses, node) {
      var classesToAdd = [];
      var classesToRemove = [];
      var listTheme = editorThemeClasses.list;
      if (listTheme !== undefined) {
        var listLevelsClassNames = listTheme[node.__tag + "Depth"] || [];
        var listDepth = $getListDepth(node) - 1;
        var normalizedListDepth = listDepth % listLevelsClassNames.length;
        var listLevelClassName = listLevelsClassNames[normalizedListDepth];
        var listClassName = listTheme[node.__tag];
        var nestedListClassName;
        var nestedListTheme = listTheme.nested;
        var checklistClassName = listTheme.checklist;
        if (nestedListTheme !== undefined && nestedListTheme.list) {
          nestedListClassName = nestedListTheme.list;
        }
        if (listClassName !== undefined) {
          classesToAdd.push(listClassName);
        }
        if (checklistClassName !== undefined && node.__listType === "check") {
          classesToAdd.push(checklistClassName);
        }
        if (listLevelClassName !== undefined) {
          classesToAdd.push.apply(
            classesToAdd,
            Array.from(
              require("Lexical").normalizeClassNames(listLevelClassName),
            ),
          );
          for (var i = 0; i < listLevelsClassNames.length; i++) {
            if (i !== normalizedListDepth) {
              classesToRemove.push.apply(
                classesToRemove,
                Array.from(
                  require("Lexical").normalizeClassNames(
                    listLevelsClassNames[i],
                  ),
                ),
              );
            }
          }
        }
        if (nestedListClassName !== undefined) {
          var nestedListItemClasses =
            require("Lexical").normalizeClassNames(nestedListClassName);
          if (listDepth > 1) {
            classesToAdd.push.apply(
              classesToAdd,
              Array.from(nestedListItemClasses),
            );
          } else {
            classesToRemove.push.apply(
              classesToRemove,
              Array.from(nestedListItemClasses),
            );
          }
        }
      }
      if (classesToRemove.length > 0) {
        require("Lexical").removeClassNamesFromElement.apply(
          require("Lexical"),
          [dom].concat(Array.from(classesToRemove)),
        );
      }
      if (classesToAdd.length > 0) {
        require("Lexical").addClassNamesToElement.apply(
          require("Lexical"),
          [dom].concat(Array.from(classesToAdd)),
        );
      }
    }

    function $normalizeChildren(nodes, listNode) {
      var $createWrapperItem = listNode.createListItemNode.bind(listNode);
      var normalizedListItems = [];
      for (var i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if ($isListItemNode(node)) {
          normalizedListItems.push(node);
          var children = node.getChildren();
          if (children.length > 1) {
            children.forEach(function (child) {
              if ($isListNode(child)) {
                normalizedListItems.push($createWrapperItem().append(child));
              }
            });
          }
        } else {
          normalizedListItems.push($createWrapperItem().append(node));
        }
      }
      return normalizedListItems;
    }
    function isDomChecklist$1(domNode) {
      if (
        domNode.getAttribute("__lexicallisttype") === "check" ||
        domNode.classList.contains("contains-task-list") ||
        domNode.getAttribute("data-is-checklist") === "1"
      ) {
        return true;
      }

      for (var child of domNode.childNodes) {
        if (
          require("Lexical").isHTMLElement(child) &&
          child.hasAttribute("aria-checked")
        ) {
          return true;
        }
      }
      return false;
    }
    function isHTMLOListElement(node) {
      return (
        require("Lexical").isHTMLElement(node) &&
        node.nodeName.toLowerCase() === "ol"
      );
    }
    function $convertListNode(domNode) {
      var node;
      if (isHTMLOListElement(domNode)) {
        var start = domNode.start;
        node = $createListNode("number", start);
      } else if (isDomChecklist$1(domNode)) {
        node = $createListNode("check");
      } else {
        node = $createListNode("bullet");
      }
      require("Lexical").$setDirectionFromDOM(node, domNode);
      return {
        after: function after(children) {
          return $normalizeChildren(children, node);
        },
        node: node,
      };
    }

    function $createListNode(listType, start) {
      if (listType === void 0) {
        listType = "number";
      }
      if (start === void 0) {
        start = 1;
      }
      return require("Lexical").$applyNodeReplacement(
        new _ListNode(listType, start),
      );
    }

    function $isListNode(node) {
      return node instanceof _ListNode;
    }

    var taskListItemState = _require_Lexical.createState("listTaskItem", {
      parse: function parse(v) {
        return v === "checked" || v === "unchecked" ? v : "";
      },
    });

    function $pointsAround(parent, items) {
      var selection = require("Lexical").$getSelection();
      if (!require("Lexical").$isRangeSelection(selection)) {
        return null;
      }
      var parentKey = parent.getKey();
      var first = items[0].getIndexWithinParent();
      var saved = [selection.anchor, selection.focus]
        .filter(function (point) {
          return point.type === "element" && point.key === parentKey;
        })
        .map(function (point) {
          return {
            offset: point.offset,
            point: point,
          };
        });
      if (saved.length === 0) {
        return null;
      }
      return function (list) {
        for (var _ref2 of saved) {
          var point = _ref2.point;
          var offset = _ref2.offset;
          if (offset <= first) {
            point.set(parentKey, offset, "element");
          } else if (offset < first + items.length) {
            var item = items[offset - first - 1];
            point.set(item.getKey(), item.getChildrenSize(), "element");
          } else {
            point.set(parentKey, offset - items.length + 1, "element");
          }
        }
      };
    }

    var MAX_LIST_ITEM_INDENT = 128;
    var listItemNodeSchema = _require_Lexical.nodeSchema()({
      checked: _require_Lexical.withAccessors(
        _require_Lexical.optional(_require_Lexical.booleanValue()),
        {
          setter: {
            field: "__checked",
          },
        },
      ),

      indent: _require_Lexical.withAccessors(
        _require_Lexical.numberValue(0, {
          clamp: true,
          integer: true,
          max: MAX_LIST_ITEM_INDENT,
          min: 0,
        }),
        {
          derived: true,
        },
      ),

      value: _require_Lexical.withField(_require_Lexical.numberValue(1), {
        derived: true,
        field: "__value",
      }),
    });
    function applyMarkerStyles(dom, node, prevNode) {
      var nextTextStyle = node.__textStyle;
      var prevTextStyle = prevNode ? prevNode.__textStyle : "";
      if (prevNode !== null && prevTextStyle === nextTextStyle) {
        return;
      }
      var styles = require("Lexical").getStyleObjectFromCSS(nextTextStyle);
      for (var k in styles) {
        dom.style.setProperty("--listitem-marker-" + k, styles[k]);
      }
      if (prevTextStyle !== "") {
        for (var _k in require("Lexical").getStyleObjectFromCSS(
          prevTextStyle,
        )) {
          if (!(_k in styles)) {
            dom.style.removeProperty("--listitem-marker-" + _k);
          }
        }
      }
    }
    var _ListItemNode = (function (_Lexical$ElementNode2) {
      function ListItemNode(value, checked, key) {
        var _this2;
        if (value === void 0) {
          value = 1;
        }
        if (checked === void 0) {
          checked = undefined;
        }
        _this2 = _Lexical$ElementNode2.call(this, key) || this;
        _this2.__value = value === undefined ? 1 : value;
        _this2.__checked = checked;
        return _this2;
      }
      babelHelpers.inheritsLoose(ListItemNode, _Lexical$ElementNode2);
      var _proto2 = ListItemNode.prototype;
      _proto2.$config = function $config() {
        return this.config("listitem", {
          $transform: function $transform(node) {
            var parent = node.getParent();
            if ($isListNode(parent)) {
              if (
                parent.getListType() !== "check" &&
                node.getLatest().__checked != null
              ) {
                node.setChecked(undefined);
              }
              if (parent.getListType() === "check") {
                $adoptTaskListItem(node);
              }
            } else if (parent) {
              var newParent = node.createParentElementNode();
              if (!$isListNode(newParent)) {
                formatDevErrorMessage(
                  "ListItemNode.createParentElementNode() must return a ListNode",
                );
              }
              var children = [node];
              for (var dir of ["previous", "next"]) {
                children.reverse();
                for (var _ref4 of require("Lexical").$getSiblingCaret(
                  node,
                  dir,
                )) {
                  var origin = _ref4.origin;
                  if (!$isListItemNode(origin)) {
                    break;
                  }
                  children.push(origin);
                }
              }
              var enforced =
                require("Lexical").INTERNAL_isNodeStructureEnforced(
                  require("Lexical").$getEditor(),
                );
              var points = enforced ? $pointsAround(parent, children) : null;
              node.insertBefore(newParent);
              newParent.splice(0, 0, children);
              if (points !== null) {
                points(newParent);
              }
              if (enforced) {
                for (
                  var n = parent;
                  n !== null && !require("Lexical").$isRootOrShadowRoot(n);
                  n = n.getParent()
                ) {
                  n.markDirty();
                }
              }
              if (
                !require("Lexical").$isRootOrShadowRoot(parent) &&
                !enforced
              ) {
                require("Lexical").$insertNodeToNearestRootAtCaret(
                  newParent,
                  require("Lexical").$rewindSiblingCaret(
                    require("Lexical").$getSiblingCaret(newParent, "next"),
                  ),
                  {
                    $shouldSplit: function $shouldSplit() {
                      return false;
                    },
                    removeEmptyDestination: true,
                  },
                );
                if (parent.isEmpty() && parent.isAttached()) {
                  parent.remove();
                }
              }
            }
          },
          children: ["inline", _ListNode],
          extends: require("Lexical").ElementNode,
          generated: GENERATED_LISTITEM,
          importDOM: require("Lexical").buildImportMap({
            li: function li() {
              return { conversion: $convertListItemElement, priority: 0 };
            },
          }),
          json: listItemNodeSchema,
        });
      };
      _proto2.createDOM = function createDOM(config) {
        var element = require("Lexical").$getDocument().createElement("li");
        this.updateListItemDOM(null, element, config);
        return element;
      };
      _proto2.updateListItemDOM = function updateListItemDOM(
        prevNode,
        dom,
        config,
      ) {
        $updateListItemChecked(dom, this);
        $updateListItemValueDOM(dom, this);
        $setListItemThemeClassNames(dom, config.theme, this);
        var prevStyle = prevNode ? prevNode.__style : "";
        var nextStyle = this.__style;
        if (prevStyle !== nextStyle) {
          require("Lexical").setDOMStyleFromCSS(
            dom.style,
            nextStyle,
            prevStyle,
          );
        }
        applyMarkerStyles(dom, this, prevNode);
      };
      _proto2.updateDOM = function updateDOM(prevNode, dom, config) {
        var element = dom;
        this.updateListItemDOM(prevNode, element, config);
        if (prevNode.__value !== this.__value) {
          $updateNextListItemValueDOM(this);
        }
        return false;
      };
      _proto2.exportDOM = function exportDOM(editor) {
        var wasExporting = exportingListItemValues;
        exportingListItemValues = true;
        var element;
        try {
          element = this.createDOM(editor._config);
        } finally {
          exportingListItemValues = wasExporting;
        }
        var formatType = this.getFormatType();
        if (formatType) {
          element.style.textAlign = formatType;
        }
        var direction = this.getDirection();
        if (direction) {
          element.dir = direction;
        }
        if ($isNestedListNode(this)) {
          return {
            after: function after(containerElement) {
              if (require("Lexical").isHTMLElement(containerElement)) {
                var prevSibling = containerElement.previousElementSibling;
                if (
                  require("Lexical").isHTMLElement(prevSibling) &&
                  prevSibling.nodeName === "LI"
                ) {
                  while (containerElement.firstChild) {
                    prevSibling.append(containerElement.firstChild);
                  }
                  containerElement.remove();
                }
              }
              return containerElement;
            },
            element: element,
          };
        }
        return {
          element: element,
        };
      };
      _proto2.append = function append() {
        for (var i = 0; i < arguments.length; i++) {
          var node = i < 0 || arguments.length <= i ? undefined : arguments[i];
          if (
            require("Lexical").$isElementNode(node) &&
            this.canMergeWith(node)
          ) {
            var children = node.getChildren();
            this.append.apply(this, Array.from(children));
            node.remove();
          } else {
            _Lexical$ElementNode2.prototype.append.call(this, node);
          }
        }
        return this;
      };
      _proto2.replace = function replace(replaceWithNode, includeChildren) {
        if ($isListItemNode(replaceWithNode)) {
          return _Lexical$ElementNode2.prototype.replace.call(
            this,
            replaceWithNode,
          );
        }
        this.setIndent(0);
        var list = this.getParentOrThrow();
        if (!$isListNode(list)) {
          return replaceWithNode;
        }
        if (list.__first === this.getKey()) {
          list.insertBefore(replaceWithNode);
        } else if (list.__last === this.getKey()) {
          list.insertAfter(replaceWithNode);
        } else {
          var newList = require("Lexical").$copyNode(list);
          var nextSibling = this.getNextSibling();
          while (nextSibling) {
            var nodeToAppend = nextSibling;
            nextSibling = nextSibling.getNextSibling();
            newList.append(nodeToAppend);
          }
          list.insertAfter(replaceWithNode);
          replaceWithNode.insertAfter(newList);
        }
        var toReplaceKey = this.__key;
        var prevSizeBeforeChildrenTransfer = 0;
        if (includeChildren) {
          if (!require("Lexical").$isElementNode(replaceWithNode)) {
            formatDevErrorMessage(
              "includeChildren should only be true for ElementNodes",
            );
          }
          prevSizeBeforeChildrenTransfer = replaceWithNode.getChildrenSize();
          replaceWithNode.splice(
            prevSizeBeforeChildrenTransfer,
            0,
            this.getChildren(),
          );
        }

        if (
          includeChildren &&
          require("Lexical").$isElementNode(replaceWithNode)
        ) {
          var selection = require("Lexical").$getSelection();
          if (require("Lexical").$isRangeSelection(selection)) {
            for (var point of selection.getStartEndPoints()) {
              if (point.key === toReplaceKey && point.type === "element") {
                point.set(
                  replaceWithNode.getKey(),
                  prevSizeBeforeChildrenTransfer + point.offset,
                  "element",
                );
              }
            }
          }
        }
        this.remove();
        if (list.getChildrenSize() === 0) {
          list.remove();
        }
        return replaceWithNode;
      };
      _proto2.insertAfter = function insertAfter(node, restoreSelection) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        var listNode = this.getParentOrThrow();
        if (!$isListNode(listNode)) {
          {
            formatDevErrorMessage(
              "insertAfter: list node is not parent of list item node",
            );
          }
        }
        if ($isListItemNode(node)) {
          return _Lexical$ElementNode2.prototype.insertAfter.call(
            this,
            node,
            restoreSelection,
          );
        }
        var siblings = this.getNextSiblings();

        listNode.insertAfter(node, restoreSelection);
        if (siblings.length !== 0) {
          var newListNode = require("Lexical").$copyNode(listNode);

          var firstSibling = siblings[0];
          if (
            newListNode.getListType() === "number" &&
            $isListItemNode(firstSibling)
          ) {
            newListNode.setStart($getNewListStart(listNode, firstSibling));
          }
          siblings.forEach(function (sibling) {
            return newListNode.append(sibling);
          });
          node.insertAfter(newListNode, restoreSelection);
        }
        return node;
      };
      _proto2.remove = function remove(preserveEmptyParent) {
        var prevSibling = this.getPreviousSibling();
        var nextSibling = this.getNextSibling();
        _Lexical$ElementNode2.prototype.remove.call(this, preserveEmptyParent);
        if (
          prevSibling &&
          nextSibling &&
          $isNestedListNode(prevSibling) &&
          $isNestedListNode(nextSibling) &&
          prevSibling.getFirstChild().getListType() ===
            nextSibling.getFirstChild().getListType()
        ) {
          mergeLists(prevSibling.getFirstChild(), nextSibling.getFirstChild());
          nextSibling.remove();
        }
      };
      _proto2.resetOnCopyNodeFrom = function resetOnCopyNodeFrom(original) {
        _Lexical$ElementNode2.prototype.resetOnCopyNodeFrom.call(
          this,
          original,
        );
        if (original.getChecked()) {
          this.setChecked(false);
        }

        if (
          require("Lexical").$getState(original, taskListItemState) ===
          "checked"
        ) {
          require("Lexical").$setState(this, taskListItemState, "unchecked");
        }
      };
      _proto2.insertNewAfter = function insertNewAfter(_, restoreSelection) {
        if (restoreSelection === void 0) {
          restoreSelection = true;
        }
        var newElement = require("Lexical").$copyNode(this);
        this.insertAfter(newElement, restoreSelection);
        return newElement;
      };
      _proto2.collapseAtStart = function collapseAtStart(selection) {
        var _Lexical$$createParag;
        if ($isNestedListNode(this)) {
          return false;
        }
        var listNode = this.getParentOrThrow();
        var listNodeParent = listNode.getParentOrThrow();
        if ($isListItemNode(listNodeParent)) {
          $handleOutdent(this);
          return true;
        }
        var paragraph = (_Lexical$$createParag =
          require("Lexical").$createParagraphNode()).append.apply(
          _Lexical$$createParag,
          Array.from(this.getChildren()),
        );
        var nextSiblings = this.getNextSiblings();
        if (nextSiblings.length > 0) {
          var newList = require("Lexical").$copyNode(listNode);
          newList.append.apply(newList, Array.from(nextSiblings));
          listNode.insertAfter(newList);
        }
        listNode.insertAfter(paragraph);
        this.remove();
        if (listNode.getChildrenSize() === 0) {
          listNode.remove();
        }
        paragraph.selectStart();
        return true;
      };
      _proto2.getValue = function getValue() {
        var self = this.getLatest();
        return self.__value;
      };
      _proto2.setValue = function setValue(value) {
        var self = this.getWritable();
        self.__value = value;
        return self;
      };
      _proto2.getChecked = function getChecked() {
        var self = this.getLatest();
        var listType;
        var parent = this.getParent();
        if ($isListNode(parent)) {
          listType = parent.getListType();
        }
        return listType === "check" ? Boolean(self.__checked) : undefined;
      };
      _proto2.setChecked = function setChecked(checked) {
        var self = this.getWritable();
        self.__checked = checked;
        return self;
      };
      _proto2.toggleChecked = function toggleChecked() {
        var self = this.getWritable();
        return self.setChecked(!self.__checked);
      };
      _proto2.getIndent = function getIndent() {
        var parent = this.getParent();
        if (parent === null || !this.isAttached()) {
          return this.getLatest().__indent;
        }

        var listNodeParent = parent.getParentOrThrow();
        var indentLevel = 0;
        while ($isListItemNode(listNodeParent)) {
          listNodeParent = listNodeParent.getParentOrThrow().getParentOrThrow();
          indentLevel++;
        }
        return indentLevel;
      };
      _proto2.setIndent = function setIndent(indent) {
        if (!(typeof indent === "number")) {
          formatDevErrorMessage("Invalid indent value.");
        }
        indent = Math.floor(indent);
        if (!(indent >= 0)) {
          formatDevErrorMessage("Indent value must be non-negative.");
        }

        var target = indent;
        var currentIndent = this.getIndent();
        while (currentIndent !== target) {
          if (currentIndent < target) {
            $handleIndent(this);
            currentIndent++;
          } else {
            $handleOutdent(this);
            currentIndent--;
          }
        }
        return this;
      };
      _proto2.canInsertAfter = function canInsertAfter(node) {
        return $isListItemNode(node);
      };
      _proto2.canReplaceWith = function canReplaceWith(replacement) {
        return $isListItemNode(replacement);
      };
      _proto2.canMergeWith = function canMergeWith(node) {
        return (
          $isListItemNode(node) || require("Lexical").$isParagraphNode(node)
        );
      };
      _proto2.INTERNAL_$liftsFromStructure =
        function INTERNAL_$liftsFromStructure(child, explicit) {
          if (explicit === void 0) {
            explicit = false;
          }
          if (!$isListNode(child) || this.getChildrenSize() <= 1) {
            return false;
          }
          if (explicit) {
            return true;
          }
          var editor = require("Lexical").$getEditor();
          var key = this.getKey();
          return (
            !editor.getEditorState()._nodeMap.has(key) ||
            editor._cloneNotNeeded.has(key)
          );
        };
      _proto2.extractWithChild = function extractWithChild(child, selection) {
        if (!require("Lexical").$isRangeSelection(selection)) {
          return false;
        }
        var anchorNode = selection.anchor.getNode();
        var focusNode = selection.focus.getNode();
        return (
          this.isParentOf(anchorNode) &&
          this.isParentOf(focusNode) &&
          this.getTextContent().length === selection.getTextContent().length
        );
      };
      _proto2.isParentRequired = function isParentRequired() {
        return true;
      };
      _proto2.createParentElementNode = function createParentElementNode() {
        return $createListNode("bullet");
      };
      _proto2.canMergeWhenEmpty = function canMergeWhenEmpty() {
        return true;
      };
      return ListItemNode;
    })(_require_Lexical.ElementNode);

    function $setListItemThemeClassNames(dom, editorThemeClasses, node) {
      var listTheme = editorThemeClasses.list;
      if (!listTheme) {
        return;
      }
      var listItemClassName = listTheme.listitem;
      var nestedListItemClassName =
        listTheme.nested && listTheme.nested.listitem;

      var checked = $getTaskListItemChecked(node);
      var isNested = node.getChildren().some(function (child) {
        return $isListNode(child);
      });

      var classesToRemove = [];
      if (listTheme.listitemChecked !== undefined) {
        classesToRemove.push(listTheme.listitemChecked);
      }
      if (listTheme.listitemUnchecked !== undefined) {
        classesToRemove.push(listTheme.listitemUnchecked);
      }
      if (nestedListItemClassName !== undefined) {
        classesToRemove.push.apply(
          classesToRemove,
          Array.from(
            require("Lexical").normalizeClassNames(nestedListItemClassName),
          ),
        );
      }
      if (classesToRemove.length > 0) {
        require("Lexical").removeClassNamesFromElement.apply(
          require("Lexical"),
          [dom].concat(Array.from(classesToRemove)),
        );
      }
      var classesToAdd = [];
      if (listItemClassName !== undefined) {
        classesToAdd.push.apply(
          classesToAdd,
          Array.from(require("Lexical").normalizeClassNames(listItemClassName)),
        );
      }
      if (checked !== undefined) {
        var checkClassName = checked
          ? listTheme.listitemChecked
          : listTheme.listitemUnchecked;
        if (checkClassName !== undefined) {
          classesToAdd.push(checkClassName);
        }
      }
      if (nestedListItemClassName !== undefined && isNested) {
        classesToAdd.push.apply(
          classesToAdd,
          Array.from(
            require("Lexical").normalizeClassNames(nestedListItemClassName),
          ),
        );
      }
      if (classesToAdd.length > 0) {
        require("Lexical").addClassNamesToElement.apply(
          require("Lexical"),
          [dom].concat(Array.from(classesToAdd)),
        );
      }
    }
    function $updateListItemChecked(dom, listItemNode, prevListItemNode) {
      var checked = $getTaskListItemChecked(listItemNode);
      var isCheckbox =
        checked !== undefined && !$isListNode(listItemNode.getFirstChild());
      if (!isCheckbox) {
        dom.removeAttribute("role");
        dom.removeAttribute("tabIndex");
        dom.removeAttribute("aria-checked");
      } else {
        dom.setAttribute("role", "checkbox");
        dom.setAttribute("tabIndex", "-1");
        dom.setAttribute("aria-checked", checked ? "true" : "false");
      }
    }
    function $convertListItemElement(domNode) {
      var isGitHubCheckList = domNode.classList.contains("task-list-item");
      if (isGitHubCheckList) {
        for (var child of domNode.children) {
          if (child.tagName === "INPUT") {
            return $convertCheckboxInput(child);
          }
        }
      }
      var isJoplinCheckList = domNode.classList.contains("joplin-checkbox");
      if (isJoplinCheckList) {
        for (var _child of domNode.children) {
          if (
            _child.classList.contains("checkbox-wrapper") &&
            _child.children.length > 0 &&
            _child.children[0].tagName === "INPUT"
          ) {
            return $convertCheckboxInput(_child.children[0]);
          }
        }
      }
      var ariaCheckedAttr = domNode.getAttribute("aria-checked");
      var checked =
        ariaCheckedAttr === "true"
          ? true
          : ariaCheckedAttr === "false"
            ? false
            : undefined;
      var node = $createListItemNode(checked);
      require("Lexical").$setFormatFromDOM(node, domNode);
      return {
        after: setFormatFromChildren.bind(null, node),
        node: require("Lexical").$setDirectionFromDOM(node, domNode),
      };
    }
    function $convertCheckboxInput(domNode) {
      var isCheckboxInput = domNode.getAttribute("type") === "checkbox";
      if (!isCheckboxInput) {
        return {
          node: null,
        };
      }
      var checked = domNode.hasAttribute("checked");
      var node = $createListItemNode(checked);
      return {
        after: setFormatFromChildren.bind(null, node),
        node: node,
      };
    }
    function setFormatFromChildren(listItemNode, children) {
      var firstChild = children[0];

      if (
        children.length === 1 &&
        require("Lexical").$isParagraphNode(firstChild) &&
        !listItemNode.getFormatType() &&
        firstChild.getFormatType()
      ) {
        listItemNode.setFormat(firstChild.getFormatType());
        return firstChild.getChildren();
      }
      return children;
    }

    function $createListItemNode(checked) {
      return require("Lexical").$applyNodeReplacement(
        new _ListItemNode(undefined, checked),
      );
    }

    function $getTaskListItemChecked(listItem) {
      var checked = listItem.getChecked();
      if (checked !== undefined || !$isListNode(listItem.getParent())) {
        return checked;
      }
      var task = require("Lexical").$getState(listItem, taskListItemState);
      return task === "" ? undefined : task === "checked";
    }

    function $adoptTaskListItem(listItem) {
      var task = require("Lexical").$getState(listItem, taskListItemState);
      if (task !== "") {
        if (listItem.getLatest().__checked == null) {
          listItem.setChecked(task === "checked");
        }
        require("Lexical").$setState(listItem, taskListItemState, "");
      }
    }

    function $setTaskListItemChecked(listItem, checked) {
      var parent = listItem.getParent();
      if ($isListNode(parent) && parent.getListType() === "check") {
        return listItem.setChecked(checked);
      }

      if (listItem.getLatest().__checked != null) {
        listItem.setChecked(undefined);
      }
      return require("Lexical").$setState(
        listItem,
        taskListItemState,
        checked === undefined ? "" : checked ? "checked" : "unchecked",
      );
    }

    function $isListItemNode(node) {
      return node instanceof _ListItemNode;
    }

    function $updateListItemValueDOM(dom, node) {
      if (exportingListItemValues) {
        dom.value = node.__value;
        return;
      }
      var parent = node.getParent();
      if ($isListNode(parent) && parent.getListType() === "number") {
        var prev = node.getPreviousSibling();
        var shown = $isListItemNode(prev)
          ? prev.getValue() + 1
          : parent.getStart();
        if (node.__value !== shown) {
          dom.value = node.__value;
          return;
        }
      }
      if (dom.hasAttribute("value")) {
        dom.removeAttribute("value");
      }
    }

    var exportingListItemValues = false;

    function $updateNextListItemValueDOM(node) {
      var next = node.getNextSibling();
      if ($isListItemNode(next)) {
        var dom = require("Lexical")
          .$getEditor()
          .getElementByKey(next.getKey());
        if (dom !== null) {
          $updateListItemValueDOM(dom, next);
        }
      }
    }

    var CHECKBOX_KEYS = new Set([
      " ",
      "Alt",
      "ArrowDown",
      "ArrowLeft",
      "ArrowUp",
      "CapsLock",
      "Control",
      "Escape",
      "Meta",
      "Shift",
    ]);
    var INSERT_CHECK_LIST_COMMAND = _require_Lexical.createCommand(
      "INSERT_CHECK_LIST_COMMAND",
    );

    function registerCheckList(editor, options) {
      var disableTakeFocusOnClick =
        (options && options.disableTakeFocusOnClick) || false;
      var peekDisableTakeFocusOnClick =
        typeof disableTakeFocusOnClick === "boolean"
          ? function () {
              return disableTakeFocusOnClick;
            }
          : disableTakeFocusOnClick.peek.bind(disableTakeFocusOnClick);

      var DEDUP_WINDOW_MS = 500;
      var isWithinDedupWindow = function isWithinDedupWindow(event) {
        var target = event.target;
        if (!require("Lexical").isHTMLElement(target)) {
          return false;
        }

        var last = target.__lexicalCheckListLastHandled;
        return last !== undefined && event.timeStamp - last < DEDUP_WINDOW_MS;
      };
      var recordHandled = function recordHandled(event) {
        var target = event.target;
        if (require("Lexical").isHTMLElement(target)) {
          target.__lexicalCheckListLastHandled = event.timeStamp;
        }
      };
      var configHandleClick = function configHandleClick(event) {
        if (isWithinDedupWindow(event)) {
          return;
        }
        handleClick(event, peekDisableTakeFocusOnClick());
      };

      var TAP_SLOP_PX = 10;
      var touchStarts = new Map();
      var recordTouchStart = function recordTouchStart(event) {
        if (event.pointerType === "touch") {
          touchStarts.set(event.pointerId, {
            x: event.clientX,
            y: event.clientY,
          });
        }
      };
      var configHandlePointerUp = function configHandlePointerUp(event) {
        if (event.pointerType !== "touch") {
          return;
        }
        var start = touchStarts.get(event.pointerId);
        touchStarts["delete"](event.pointerId);
        if (
          start !== undefined &&
          (Math.abs(event.clientX - start.x) > TAP_SLOP_PX ||
            Math.abs(event.clientY - start.y) > TAP_SLOP_PX)
        ) {
          return;
        }
        if (isWithinDedupWindow(event)) {
          return;
        }
        recordHandled(event);
        handleClick(event, peekDisableTakeFocusOnClick());
      };

      var lastPress = "none";
      var configHandleSelectDefaults = function configHandleSelectDefaults(
        event,
      ) {
        lastPress = handleSelectDefaults(event, peekDisableTakeFocusOnClick())
          ? "checkMark"
          : "content";
      };
      var returnFocusAfterPress = function returnFocusAfterPress() {
        if (lastPress === "content") {
          returnFocusToRoot(editor);
        }
        lastPress = "none";
      };
      return require("Lexical").mergeRegister(
        editor.registerCommand(
          INSERT_CHECK_LIST_COMMAND,
          function () {
            $insertList("check");
            return true;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_DOWN_COMMAND,
          function (event) {
            return handleArrowUpOrDown(event, editor, false);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_UP_COMMAND,
          function (event) {
            return handleArrowUpOrDown(event, editor, true);
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ESCAPE_COMMAND,
          function () {
            var activeItem = getActiveCheckListItem(editor);
            if (activeItem != null) {
              var rootElement = editor.getRootElement();
              if (rootElement != null) {
                rootElement.focus();
              }
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_SPACE_COMMAND,
          function (event) {
            var activeItem = getActiveCheckListItem(editor);
            if (activeItem != null && editor.isEditable()) {
              editor.update(function () {
                var listItemNode =
                  require("Lexical").$getNearestNodeFromDOMNode(activeItem);
                if ($isListItemNode(listItemNode)) {
                  event.preventDefault();
                  $toggleTaskListItem(listItemNode);
                }
              });
              return true;
            }
            return false;
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          require("Lexical").KEY_ARROW_LEFT_COMMAND,
          function (event) {
            if (getActiveCheckListItem(editor) !== null) {
              returnFocusToRoot(editor);
              return false;
            }
            return editor.read("latest", function () {
              var selection = require("Lexical").$getSelection();
              if (
                require("Lexical").$isRangeSelection(selection) &&
                selection.isCollapsed()
              ) {
                var anchor = selection.anchor;
                var isElement = anchor.type === "element";
                if (isElement || anchor.offset === 0) {
                  var anchorNode = anchor.getNode();
                  var elementNode = require("Lexical").$findMatchingParent(
                    anchorNode,
                    function (node) {
                      return (
                        require("Lexical").$isElementNode(node) &&
                        !node.isInline()
                      );
                    },
                  );
                  if ($isListItemNode(elementNode)) {
                    var parent = elementNode.getParent();
                    if (
                      $isListNode(parent) &&
                      $getTaskListItemChecked(elementNode) !== undefined &&
                      (isElement ||
                        elementNode.getFirstDescendant() === anchorNode)
                    ) {
                      var domNode = editor.getElementByKey(elementNode.__key);

                      if (
                        domNode != null &&
                        require("Lexical").getActiveElement(domNode) !== domNode
                      ) {
                        domNode.focus();
                        event.preventDefault();
                        return true;
                      }
                    }
                  }
                }
              }
              return false;
            });
          },
          require("Lexical").COMMAND_PRIORITY_LOW,
        ),
        editor.registerRootListener(function (rootElement) {
          if (rootElement !== null) {
            var _require_Lexical;
            return (_require_Lexical = require("Lexical")).mergeRegister(
              _require_Lexical.registerEventListeners(rootElement, {
                click: function click(event) {
                  returnFocusAfterPress();
                  configHandleClick(event);
                },
                pointerup: function pointerup(event) {
                  returnFocusAfterPress();
                  configHandlePointerUp(event);
                },
              }),

              _require_Lexical.registerEventListeners(
                rootElement,
                {
                  beforeinput: function beforeinput() {
                    return returnFocusToRoot(editor);
                  },

                  focusin: function focusin() {
                    if (
                      require("Lexical").IS_FIREFOX &&
                      lastPress === "content"
                    ) {
                      returnFocusToRoot(editor);
                    }
                  },

                  keydown: function keydown(event) {
                    if (
                      !CHECKBOX_KEYS.has(event.key) ||
                      (event.key === " " &&
                        isSelectionOutsideActiveItem(editor))
                    ) {
                      returnFocusToRoot(editor);
                    }
                  },
                  mousedown: configHandleSelectDefaults,
                  pointercancel: function pointercancel(event) {
                    touchStarts["delete"](event.pointerId);
                  },
                  pointerdown: function pointerdown(event) {
                    recordTouchStart(event);
                    configHandleSelectDefaults(event);
                  },
                },
                {
                  capture: true,
                },
              ),

              _require_Lexical.registerEventListener(
                rootElement,
                "touchstart",
                configHandleSelectDefaults,
                {
                  capture: true,
                  passive: false,
                },
              ),
            );
          }
        }),
      );
    }
    function handleCheckItemEvent(event, callback) {
      var target = event.target;
      if (!require("Lexical").isHTMLElement(target)) {
        return;
      }

      var firstChild = target.firstChild;
      if (
        require("Lexical").isHTMLElement(firstChild) &&
        (firstChild.tagName === "UL" || firstChild.tagName === "OL")
      ) {
        return;
      }
      if (!isCheckListItem(target)) {
        return;
      }
      var clientX = null;
      var pointerType = null;
      if ("clientX" in event) {
        clientX = event.clientX;
      } else if ("touches" in event) {
        var touches = event.touches;
        if (touches.length > 0) {
          clientX = touches[0].clientX;
          pointerType = "touch";
        }
      }

      if (clientX == null) {
        return;
      }
      var rect = target.getBoundingClientRect();
      var zoom = require("LexicalUtils").calculateZoomLevel(target);
      var clientXInPixels = clientX / zoom;

      var targetView = target.ownerDocument.defaultView;
      var beforeStyles = targetView
        ? targetView.getComputedStyle(target, "::before")
        : {
            width: "0px",
          };
      var beforeWidthInPixels = parseFloat(beforeStyles.width);

      var isTouchEvent =
        pointerType === "touch" ||
        ("pointerType" in event && event.pointerType === "touch");
      var clickAreaPadding = isTouchEvent ? 32 : 0;

      if (
        target.dir === "rtl"
          ? clientXInPixels < rect.right + clickAreaPadding &&
            clientXInPixels >
              rect.right - beforeWidthInPixels - clickAreaPadding
          : clientXInPixels > rect.left - clickAreaPadding &&
            clientXInPixels < rect.left + beforeWidthInPixels + clickAreaPadding
      ) {
        callback();
      }
    }
    function handleClick(event, disableFocusOnClick) {
      handleCheckItemEvent(event, function () {
        if (require("Lexical").isHTMLElement(event.target)) {
          var domNode = event.target;
          var editor = require("Lexical").getNearestEditorFromDOMNode(domNode);
          if (editor != null && editor.isEditable()) {
            editor.update(function () {
              var node = require("Lexical").$getNearestNodeFromDOMNode(domNode);
              if ($isListItemNode(node)) {
                if (disableFocusOnClick) {
                  var _require_Lexical;
                  (_require_Lexical = require("Lexical")).$addUpdateTag(
                    _require_Lexical.SKIP_SELECTION_FOCUS_TAG,
                  );
                  _require_Lexical.$addUpdateTag(
                    _require_Lexical.SKIP_DOM_SELECTION_TAG,
                  );
                } else {
                  domNode.focus();
                }
                $toggleTaskListItem(node);
              }
            });
          }
        }
      });
    }

    function handleSelectDefaults(event, disableTakeFocusOnClick) {
      var isCheckMarkPress = false;
      handleCheckItemEvent(event, function () {
        isCheckMarkPress = true;

        event.preventDefault();
        if (disableTakeFocusOnClick) {
          event.stopPropagation();
        }
      });
      return isCheckMarkPress;
    }

    function returnFocusToRoot(editor) {
      var rootElement = editor.getRootElement();
      var activeElement = rootElement
        ? require("Lexical").getActiveElement(rootElement)
        : null;
      if (
        rootElement !== null &&
        require("Lexical").isHTMLElement(activeElement) &&
        isCheckListItem(activeElement)
      ) {
        rootElement.focus({
          preventScroll: true,
        });
      }
    }

    function $toggleTaskListItem(listItem) {
      var parent = listItem.getParent();
      if ($isListNode(parent) && parent.getListType() === "check") {
        listItem.toggleChecked();
      } else {
        $setTaskListItemChecked(listItem, !$getTaskListItemChecked(listItem));
      }
    }

    function isCheckListItem(dom) {
      var parentNode = dom.parentNode;
      return (
        dom.tagName === "LI" &&
        parentNode != null &&
        (parentNode.__lexicalListType === "check" ||
          dom.hasAttribute("aria-checked"))
      );
    }

    function isSelectionOutsideActiveItem(editor) {
      var activeItem = getActiveCheckListItem(editor);
      if (activeItem === null) {
        return false;
      }
      return editor.read("latest", function () {
        var item = require("Lexical").$getNearestNodeFromDOMNode(activeItem);
        var selection = require("Lexical").$getSelection();
        if (
          !$isListItemNode(item) ||
          !require("Lexical").$isRangeSelection(selection)
        ) {
          return false;
        }
        return [selection.anchor, selection.focus].some(function (point) {
          var node = point.getNode();
          return !node.is(item) && !item.isParentOf(node);
        });
      });
    }
    function getActiveCheckListItem(editor) {
      var rootElement = editor.getRootElement();
      var activeElement = rootElement
        ? require("Lexical").getActiveElement(rootElement)
        : null;
      return require("Lexical").isHTMLElement(activeElement) &&
        isCheckListItem(activeElement)
        ? activeElement
        : null;
    }
    function findCheckListItemSibling(node, backward) {
      var sibling = backward
        ? node.getPreviousSibling()
        : node.getNextSibling();
      var parent = node;

      while (sibling == null && $isListItemNode(parent)) {
        parent = parent.getParentOrThrow().getParent();
        if (parent != null) {
          sibling = backward
            ? parent.getPreviousSibling()
            : parent.getNextSibling();
        }
      }

      while ($isListItemNode(sibling)) {
        var firstChild = backward
          ? sibling.getLastChild()
          : sibling.getFirstChild();
        if (!$isListNode(firstChild)) {
          return sibling;
        }
        sibling = backward
          ? firstChild.getLastChild()
          : firstChild.getFirstChild();
      }
      return null;
    }
    function handleArrowUpOrDown(event, editor, backward) {
      var activeItem = getActiveCheckListItem(editor);
      if (activeItem != null) {
        var nextItemKey = null;
        editor.update(
          function () {
            var listItem =
              require("Lexical").$getNearestNodeFromDOMNode(activeItem);
            if (!$isListItemNode(listItem)) {
              return;
            }
            var nextListItem = findCheckListItemSibling(listItem, backward);
            if (nextListItem != null) {
              nextListItem.selectStart();
              if (editor.getElementByKey(nextListItem.__key) != null) {
                event.preventDefault();
                nextItemKey = nextListItem.__key;
              }
            }
          },
          {
            onUpdate: function onUpdate() {
              var dom =
                nextItemKey === null
                  ? null
                  : editor.getElementByKey(nextItemKey);
              if (dom != null) {
                dom.focus();
              }
            },
          },
        );
      }
      return false;
    }

    function isDomChecklist(domNode) {
      return (
        domNode.matches(
          '[__lexicallisttype="check"], .contains-task-list, [data-is-checklist="1"]',
        ) || domNode.querySelector(":scope > [aria-checked]") !== null
      );
    }

    function $normalizeListChildren(children, listNode) {
      var out = [];
      for (var child of children) {
        if ($isListItemNode(child)) {
          out.push(child);
          var innerChildren = child.getChildren();
          if (innerChildren.length > 1) {
            for (var inner of innerChildren) {
              if ($isListNode(inner)) {
                out.push(listNode.createListItemNode().append(inner));
              }
            }
          }
        } else {
          out.push(listNode.createListItemNode().append(child));
        }
      }
      return out;
    }
    var ListRule = {
      $import: function $import(ctx, el) {
        var node;
        if (require("LexicalHtml").isElementOfTag(el, "ol")) {
          node = $createListNode("number", el.start);
        } else if (isDomChecklist(el)) {
          node = $createListNode("check");
        } else {
          node = $createListNode("bullet");
        }
        require("Lexical").$setDirectionFromDOM(node, el);

        return [
          node.splice(
            0,
            0,
            require("LexicalHtml").$propagateTextAlignToBlockChildren(
              $normalizeListChildren(ctx.$importChildren(el), node),
              el,
            ),
          ),
        ];
      },
      match: (_require_LexicalHtml = require("LexicalHtml")).sel.tag(
        "ol",
        "ul",
      ),
      name: "@lexical/list/list",
    };

    function $liftFormatFromSingleParagraph(listItemNode, children) {
      if (children.length !== 1) {
        return children;
      }
      var firstChild = children[0];
      if (
        require("Lexical").$isParagraphNode(firstChild) &&
        !listItemNode.getFormatType() &&
        firstChild.getFormatType()
      ) {
        listItemNode.setFormat(firstChild.getFormatType());
        return firstChild.getChildren();
      }
      return children;
    }

    function $flattenListItemBlocks(children) {
      var $isBoundary = function $isBoundary(node) {
        return require("LexicalHtml").$isBlockLevel(node) && !$isListNode(node);
      };
      if (!children.some($isBoundary)) {
        return children;
      }

      var segments = [];
      var inlineRun = [];
      var flushInlineRun = function flushInlineRun() {
        if (inlineRun.length > 0) {
          segments.push({
            lifted: false,
            nodes: inlineRun,
          });
          inlineRun = [];
        }
      };
      var lifts = require("Lexical").INTERNAL_isNodeStructureEnforced(
        require("Lexical").$getEditor(),
      );
      for (var child of children) {
        if ($isBoundary(child)) {
          flushInlineRun();

          segments.push(
            require("Lexical").$isElementNode(child)
              ? {
                  lifted: false,
                  nodes: child.getChildren(),
                }
              : {
                  lifted: lifts,
                  nodes: [child],
                },
          );
        } else {
          inlineRun.push(child);
        }
      }
      flushInlineRun();
      var out = [];
      for (var i = 0; i < segments.length; i++) {
        if (out.length > 0 && !segments[i - 1].lifted && !segments[i].lifted) {
          out.push(require("Lexical").$createLineBreakNode());
        }
        out.push.apply(out, Array.from(segments[i].nodes));
      }
      return out;
    }
    var ListItemRule = {
      $import: function $import(ctx, el) {
        var ariaChecked = el.getAttribute("aria-checked");
        var checked =
          ariaChecked === "true"
            ? true
            : ariaChecked === "false"
              ? false
              : undefined;
        var node = $createListItemNode(checked);
        require("Lexical").$setFormatFromDOM(node, el);
        require("Lexical").$setDirectionFromDOM(node, el);
        return [
          node.splice(
            0,
            0,

            $flattenListItemBlocks(
              $liftFormatFromSingleParagraph(node, ctx.$importChildren(el)),
            ),
          ),
        ];
      },
      match: _require_LexicalHtml.sel.tag("li"),
      name: "@lexical/list/li",
    };
    function $buildChecklistItem(ctx, el, checkboxOwner) {
      var checkboxInput = require("LexicalHtml").isElementOfTag(
        checkboxOwner,
        "input",
      )
        ? checkboxOwner
        : checkboxOwner.querySelector('input[type="checkbox"]');
      if (!checkboxInput || checkboxInput.getAttribute("type") !== "checkbox") {
        return [];
      }
      var checked = checkboxInput.hasAttribute("checked");
      var node = $createListItemNode(checked);
      require("Lexical").$setFormatFromDOM(node, el);
      require("Lexical").$setDirectionFromDOM(node, el);
      return [
        node.splice(
          0,
          0,
          $flattenListItemBlocks(
            $liftFormatFromSingleParagraph(node, ctx.$importChildren(el)),
          ),
        ),
      ];
    }
    var TaskListItemRule = {
      $import: function $import(ctx, el, $next) {
        var input = el.querySelector(':scope > input[type="checkbox"]');
        if (!input) {
          return $next();
        }
        return $buildChecklistItem(ctx, el, input);
      },
      match: _require_LexicalHtml.sel.tag("li").classAll("task-list-item"),
      name: "@lexical/list/li-task-list-item",
    };
    var JoplinChecklistItemRule = {
      $import: function $import(ctx, el, $next) {
        var wrapper = el.querySelector(":scope > .checkbox-wrapper");
        if (!wrapper) {
          return $next();
        }
        var input = wrapper.querySelector(':scope > input[type="checkbox"]');
        if (!input) {
          return $next();
        }
        return $buildChecklistItem(ctx, el, input);
      },
      match: _require_LexicalHtml.sel.tag("li").classAll("joplin-checkbox"),
      name: "@lexical/list/li-joplin-checkbox",
    };

    var ListSchema = {
      $accepts: function $accepts(child) {
        return $isListItemNode(child) || $isListNode(child);
      },

      $packageRun: function $packageRun(run) {
        return [$createListItemNode().splice(0, 0, run)];
      },
      name: "ListSchema",
    };

    var ListImportRules = [
      TaskListItemRule,
      JoplinChecklistItemRule,
      ListRule,
      ListItemRule,
    ];

    var UPDATE_LIST_START_COMMAND = _require_Lexical.createCommand(
      "UPDATE_LIST_START_COMMAND",
    );
    var INSERT_UNORDERED_LIST_COMMAND = _require_Lexical.createCommand(
      "INSERT_UNORDERED_LIST_COMMAND",
    );
    var INSERT_ORDERED_LIST_COMMAND = _require_Lexical.createCommand(
      "INSERT_ORDERED_LIST_COMMAND",
    );
    var REMOVE_LIST_COMMAND = _require_Lexical.createCommand(
      "REMOVE_LIST_COMMAND",
    );

    function $getListItemAtCollapsedStart(selection) {
      if (!selection.isCollapsed()) {
        return null;
      }
      var anchor = selection.anchor;
      if (anchor.offset !== 0) {
        return null;
      }
      var current = anchor.getNode();
      while (!$isListItemNode(current)) {
        if (current.getPreviousSibling() !== null) {
          return null;
        }
        var parent = current.getParent();
        if (parent === null) {
          return null;
        }
        current = parent;
      }
      return current;
    }
    function registerList(editor, options) {
      var _require_Lexical;
      var removeListener =
        (_require_Lexical = require("Lexical")).mergeRegister(
          editor.registerCommand(
            INSERT_ORDERED_LIST_COMMAND,
            function () {
              $insertList("number");
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            UPDATE_LIST_START_COMMAND,
            function (payload) {
              var listNodeKey = payload.listNodeKey,
                newStart = payload.newStart;
              var listNode = require("Lexical").$getNodeByKey(listNodeKey);
              if (!$isListNode(listNode)) {
                return false;
              }
              if (listNode.getListType() === "number") {
                listNode.setStart(newStart);
                updateChildrenListItemValue(listNode);
              }
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            INSERT_UNORDERED_LIST_COMMAND,
            function () {
              $insertList("bullet");
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            REMOVE_LIST_COMMAND,
            function () {
              $removeList();
              return true;
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),
          editor.registerCommand(
            _require_Lexical.INSERT_PARAGRAPH_COMMAND,
            function () {
              var shouldRestore = options && options.restoreNumbering;
              return $handleListInsertParagraph(!!shouldRestore);
            },
            _require_Lexical.COMMAND_PRIORITY_LOW,
          ),

          editor.registerCommand(
            _require_Lexical.KEY_BACKSPACE_COMMAND,
            function (event) {
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var listItem = $getListItemAtCollapsedStart(selection);
              if (listItem !== null && listItem.collapseAtStart(selection)) {
                event.preventDefault();
                return true;
              }
              return false;
            },
            _require_Lexical.COMMAND_PRIORITY_BEFORE_EDITOR,
          ),

          editor.registerCommand(
            _require_Lexical.DELETE_CHARACTER_COMMAND,
            function (isBackward, fromEditor) {
              if (!isBackward || fromEditor !== editor) {
                return false;
              }
              var selection = require("Lexical").$getSelection();
              if (!require("Lexical").$isRangeSelection(selection)) {
                return false;
              }
              var listItem = $getListItemAtCollapsedStart(selection);
              return listItem !== null && listItem.collapseAtStart(selection);
            },
            _require_Lexical.COMMAND_PRIORITY_BEFORE_LOW,
          ),
          editor.registerNodeTransform(_ListItemNode, function (node) {
            var firstChild = node.getFirstChild();
            if (firstChild) {
              if (require("Lexical").$isTextNode(firstChild)) {
                var style = firstChild.getStyle();
                var format = firstChild.getFormat();
                if (node.getTextStyle() !== style) {
                  node.setTextStyle(style);
                }
                if (node.getTextFormat() !== format) {
                  node.setTextFormat(format);
                }
              }
            } else {
              var selection = require("Lexical").$getSelection();
              if (
                require("Lexical").$isRangeSelection(selection) &&
                (selection.style !== node.getTextStyle() ||
                  selection.format !== node.getTextFormat()) &&
                selection.isCollapsed() &&
                node.is(selection.anchor.getNode())
              ) {
                node
                  .setTextStyle(selection.style)
                  .setTextFormat(selection.format);
              }
            }
          }),
          editor.registerNodeTransform(
            _require_Lexical.TextNode,
            function (node) {
              var listItemParentNode = node.getParent();
              if (
                $isListItemNode(listItemParentNode) &&
                node.is(listItemParentNode.getFirstChild())
              ) {
                var style = node.getStyle();
                var format = node.getFormat();
                if (
                  style !== listItemParentNode.getTextStyle() ||
                  format !== listItemParentNode.getTextFormat()
                ) {
                  listItemParentNode.setTextStyle(style).setTextFormat(format);
                }
              }
            },
          ),
        );
      return removeListener;
    }
    function registerListStrictIndentTransform(editor) {
      var $formatListIndentStrict = function $formatListIndentStrict(
        listItemNode,
      ) {
        var listNode = listItemNode.getParent();
        if (
          $isListNode(listItemNode.getFirstChild()) ||
          !$isListNode(listNode)
        ) {
          return;
        }
        var startingListItemNode = require("Lexical").$findMatchingParent(
          listItemNode,
          function (node) {
            return (
              $isListItemNode(node) &&
              $isListNode(node.getParent()) &&
              $isListItemNode(node.getPreviousSibling())
            );
          },
        );
        if (startingListItemNode === null && listItemNode.getIndent() > 0) {
          listItemNode.setIndent(0);
        } else if ($isListItemNode(startingListItemNode)) {
          var prevListItemNode = startingListItemNode.getPreviousSibling();
          if ($isListItemNode(prevListItemNode)) {
            var endListItemNode =
              $findChildrenEndListItemNode(prevListItemNode);
            var endListNode = endListItemNode.getParent();
            if ($isListNode(endListNode)) {
              var prevDepth = $getListDepth(endListNode);
              var depth = $getListDepth(listNode);
              if (prevDepth + 1 < depth) {
                listItemNode.setIndent(prevDepth);
              }
            }
          }
        }
      };
      var $processListWithStrictIndent = function $processListWithStrictIndent(
        listNode,
      ) {
        var queue = [listNode];
        while (queue.length > 0) {
          var node = queue.shift();
          if (!$isListNode(node)) {
            continue;
          }
          for (var child of node.getChildren()) {
            if ($isListItemNode(child)) {
              $formatListIndentStrict(child);
              var firstChild = child.getFirstChild();
              if ($isListNode(firstChild)) {
                queue.push(firstChild);
              }
            }
          }
        }
      };
      return editor.registerNodeTransform(
        _ListNode,
        $processListWithStrictIndent,
      );
    }
    function $findChildrenEndListItemNode(listItemNode) {
      var current = listItemNode;
      var firstChild = current.getFirstChild();
      while ($isListNode(firstChild)) {
        var lastChild = firstChild.getLastChild();
        if ($isListItemNode(lastChild)) {
          current = lastChild;
          firstChild = current.getFirstChild();
        } else {
          break;
        }
      }
      return current;
    }

    var ListExtension = {
      build: function build(editor, config, state) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        hasStrictIndent: false,
        shouldPreserveNumbering: false,
      },
      dependencies: [
        _require_LexicalHtml.CoreImportExtension,
        [
          _require_LexicalHtml.DOMImportExtension,
          {
            rules: ListImportRules,
          },
        ],
      ],
      name: "@lexical/list/List",
      nodes: function nodes() {
        return [_ListNode, _ListItemNode];
      },
      register: function register(editor, config, state) {
        var stores = state.getOutput();
        return require("Lexical").mergeRegister(
          require("LexicalExtensionSignals").effect(function () {
            return registerList(editor, {
              restoreNumbering: stores.shouldPreserveNumbering.value,
            });
          }),
          require("LexicalExtensionSignals").effect(function () {
            return stores.hasStrictIndent.value
              ? registerListStrictIndentTransform(editor)
              : undefined;
          }),
        );
      },
    };

    var CheckListExtension = {
      build: function build(editor, config) {
        return require("LexicalExtensionNamedSignals").namedSignals(config);
      },
      config: {
        disableTakeFocusOnClick: false,
      },
      dependencies: [ListExtension],
      name: "@lexical/list/CheckList",
      register: function register(editor, config, state) {
        return registerCheckList(editor, state.getOutput());
      },
    };

    var WORD_LIST_CLASS_RE = /^MsoListParagraph(CxSp(First|Middle|Last))?$/;
    var WORD_NUMBERED_RE = /^[A-Za-z0-9]+[.)]/;
    var WORD_GENERATOR_RE = /Microsoft Word/i;

    var MSO_LIST_DATA_ATTR = "data-mso-list";
    function readWordListLevel(el) {
      var m = (el.getAttribute(MSO_LIST_DATA_ATTR) || "").match(/level(\d+)/);
      return m ? parseInt(m[1], 10) : 1;
    }
    function findMarkerSpan(el) {
      return el.querySelector("span[" + MSO_LIST_DATA_ATTR + '="Ignore"]');
    }
    function readWordMarker(el) {
      var span = findMarkerSpan(el);
      return span ? (span.textContent || "").trim() : "";
    }
    function classifyWordListType(marker) {
      return WORD_NUMBERED_RE.test(marker) ? "number" : "bullet";
    }
    function stripWordMarker(el) {
      var inner = findMarkerSpan(el);
      if (!inner) {
        return;
      }
      var outer = inner;
      while (
        outer.parentElement &&
        outer.parentElement !== el &&
        outer.parentElement.nodeName === "SPAN"
      ) {
        outer = outer.parentElement;
      }
      outer.remove();
    }
    function isWordListParagraph(node) {
      return (
        require("Lexical").isHTMLElement(node) &&
        WORD_LIST_CLASS_RE.test(node.className)
      );
    }
    function $buildWordListTree(ctx, items) {
      var root = $createListNode(classifyWordListType(items[0].marker));
      var stack = [
        {
          level: items[0].level,
          list: root,
        },
      ];
      for (var item of items) {
        while (stack.length > 1 && stack[stack.length - 1].level > item.level) {
          stack.pop();
        }
        if (item.level > stack[stack.length - 1].level) {
          var sub = $createListNode(classifyWordListType(item.marker));
          stack[stack.length - 1].list.append(
            $createListItemNode().append(sub),
          );
          stack.push({
            level: item.level,
            list: sub,
          });
        }
        stripWordMarker(item.el);
        stack[stack.length - 1].list.append(
          $createListItemNode().splice(
            0,
            0,
            ctx.$importChildren(item.el, {
              schema: require("LexicalHtml").InlineSchema,
            }),
          ),
        );
      }
      return root;
    }

    var WordListConsumed = _require_LexicalHtml.createImportState(
      "@lexical/list/word-consumed-list-items",
      function () {
        return null;
      },
    );
    var WordListParagraphRule = {
      $import: function $import(ctx, el) {
        var consumed = ctx.session.get(WordListConsumed);
        if (consumed === null) {
          consumed = new WeakSet();
          ctx.session.set(WordListConsumed, consumed);
        }
        if (consumed.has(el)) {
          return [];
        }
        var items = [];
        var cur = el;
        while (cur && isWordListParagraph(cur)) {
          consumed.add(cur);
          items.push({
            el: cur,
            level: readWordListLevel(cur),
            marker: readWordMarker(cur),
          });

          if (
            cur.classList.contains("MsoListParagraphCxSpLast") ||
            cur.className === "MsoListParagraph"
          ) {
            break;
          }
          cur = cur.nextElementSibling;
        }
        return [$buildWordListTree(ctx, items)];
      },
      match: _require_LexicalHtml.sel
        .tag("p")
        .classAny(
          "MsoListParagraph",
          "MsoListParagraphCxSpFirst",
          "MsoListParagraphCxSpMiddle",
          "MsoListParagraphCxSpLast",
        ),
      name: "@lexical/list/word-list-paragraph",
    };

    var WordOfficeParagraphRule = {
      $import: function $import() {
        return [];
      },
      match: _require_LexicalHtml.sel.tag("o:p"),
      name: "@lexical/list/word-o-p",
    };
    var WordListPasteOverlay = _require_LexicalHtml.defineOverlayRules([
      WordOfficeParagraphRule,
      WordListParagraphRule,
    ]);

    var $installWordListPasteOverlay = function $installWordListPasteOverlay(
      dom,
      ctx,
      $next,
    ) {
      var meta = dom.querySelector('meta[name="Generator"]');
      if (meta && WORD_GENERATOR_RE.test(meta.getAttribute("content") || "")) {
        for (var el of Array.from(
          dom.querySelectorAll('[style*="mso-list"]'),
        )) {
          var msoList = require("Lexical").getStyleObjectFromCSS(
            el.getAttribute("style") || "",
          )["mso-list"];
          if (msoList) {
            el.setAttribute(MSO_LIST_DATA_ATTR, msoList);
          }
        }
        ctx.session.update(
          require("LexicalHtml").ImportOverlays,
          function (prev) {
            return [].concat(Array.from(prev), [WordListPasteOverlay]);
          },
        );
      }
      $next();
    };

    var WordListImportExtension = {
      dependencies: [
        ListExtension,
        [
          _require_LexicalHtml.DOMImportExtension,
          {
            preprocess: [$installWordListPasteOverlay],
          },
        ],
      ],
      name: "@lexical/list/WordListImport",
    };

    exports.$createListItemNode = $createListItemNode;
    exports.$createListNode = $createListNode;
    exports.$getListDepth = $getListDepth;
    exports.$getTaskListItemChecked = $getTaskListItemChecked;
    exports.$handleListInsertParagraph = $handleListInsertParagraph;
    exports.$insertList = $insertList;
    exports.$isListItemNode = $isListItemNode;
    exports.$isListNode = $isListNode;
    exports.$removeList = $removeList;
    exports.$setTaskListItemChecked = $setTaskListItemChecked;
    exports.CheckListExtension = CheckListExtension;
    exports.INSERT_CHECK_LIST_COMMAND = INSERT_CHECK_LIST_COMMAND;
    exports.INSERT_ORDERED_LIST_COMMAND = INSERT_ORDERED_LIST_COMMAND;
    exports.INSERT_UNORDERED_LIST_COMMAND = INSERT_UNORDERED_LIST_COMMAND;
    exports.ListExtension = ListExtension;
    exports.ListImportRules = ListImportRules;
    exports.ListItemNode = _ListItemNode;
    exports.ListNode = _ListNode;
    exports.ListSchema = ListSchema;
    exports.REMOVE_LIST_COMMAND = REMOVE_LIST_COMMAND;
    exports.UPDATE_LIST_START_COMMAND = UPDATE_LIST_START_COMMAND;
    exports.WordListImportExtension = WordListImportExtension;
    exports.registerCheckList = registerCheckList;
    exports.registerList = registerList;
    exports.registerListStrictIndentTransform =
      registerListStrictIndentTransform;
  },
  null,
);

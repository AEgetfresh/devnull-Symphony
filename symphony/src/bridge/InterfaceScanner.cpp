#include "bridge/InterfaceScanner.h"

#include <QHash>
#include <QJsonArray>
#include <QRegularExpression>

namespace symphony {
namespace {

struct PageNode {
  QString tag;
  QString id;
  QHash<QString, QString> attr;
  QString text;
};

QString decodeEntities(QString text) {
  text.replace(QStringLiteral("<"), QStringLiteral("<"));
  text.replace(QStringLiteral(">"), QStringLiteral(">"));
  text.replace(QStringLiteral("""), QStringLiteral("\""));
  text.replace(QStringLiteral("&#39;"), QStringLiteral("'"));
  text.replace(QStringLiteral("&"), QStringLiteral("&"));
  return text;
}

bool asciiName(const QString& value) {
  static const QRegularExpression pattern(QStringLiteral("^[A-Za-z][A-Za-z0-9_:-]*$"));
  return pattern.match(value).hasMatch();
}

bool classToken(const QString& value) {
  static const QRegularExpression pattern(QStringLiteral("^[A-Za-z][A-Za-z0-9_-]*$"));
  return pattern.match(value).hasMatch();
}

QString escapeAttr(QString value) {
  value.replace(QStringLiteral("\\"), QStringLiteral("\\\\"));
  value.replace(QStringLiteral("'"), QStringLiteral("\\'"));
  return value;
}

QVector<PageNode> parsePage(const QString& html) {
  QVector<PageNode> nodes;
  QVector<int> stack;
  const int size = html.size();
  int index = 0;
  auto appendText = [&](const QString& raw) {
    if (raw.isEmpty() || stack.isEmpty()) {
      return;
    }
    const QString text = decodeEntities(raw);
    for (int at : stack) {
      nodes[at].text += text;
    }
  };
  while (index < size) {
    if (html.at(index) != QLatin1Char('<')) {
      const int start = index;
      while (index < size && html.at(index) != QLatin1Char('<')) {
        ++index;
      }
      appendText(html.mid(start, index - start));
      continue;
    }
    if (html.mid(index, 4) == QStringLiteral("<!--")) {
      const int end = html.indexOf(QStringLiteral("-->"), index + 4);
      index = end < 0 ? size : end + 3;
      continue;
    }
    if (html.mid(index, 2) == QStringLiteral("<!")) {
      const int end = html.indexOf(QLatin1Char('>'), index + 2);
      index = end < 0 ? size : end + 1;
      continue;
    }
    if (index + 1 < size && html.at(index + 1) == QLatin1Char('/')) {
      const int end = html.indexOf(QLatin1Char('>'), index + 2);
      QString name = html.mid(index + 2, (end < 0 ? size : end) - (index + 2)).trimmed().toLower();
      const int space = name.indexOf(QRegularExpression(QStringLiteral("\\s")));
      if (space >= 0) {
        name = name.left(space);
      }
      for (int depth = stack.size() - 1; depth >= 0; --depth) {
        if (nodes.at(stack.at(depth)).tag == name) {
          stack.resize(depth);
          break;
        }
      }
      index = end < 0 ? size : end + 1;
      continue;
    }
    int cursor = index + 1;
    while (cursor < size && (html.at(cursor).isLetterOrNumber() || html.at(cursor) == QLatin1Char('-') || html.at(cursor) == QLatin1Char(':'))) {
      ++cursor;
    }
    if (cursor == index + 1) {
      ++index;
      continue;
    }
    PageNode node;
    node.tag = html.mid(index + 1, cursor - index - 1).toLower();
    while (cursor < size) {
      const QChar mark = html.at(cursor);
      if (mark == QLatin1Char('>') || mark == QLatin1Char('/')) {
        break;
      }
      if (mark.isSpace()) {
        ++cursor;
        continue;
      }
      const int nameStart = cursor;
      while (cursor < size && (html.at(cursor).isLetterOrNumber() || html.at(cursor) == QLatin1Char('-') || html.at(cursor) == QLatin1Char(':'))) {
        ++cursor;
      }
      const QString attrName = html.mid(nameStart, cursor - nameStart).toLower();
      if (attrName.isEmpty()) {
        ++cursor;
        continue;
      }
      while (cursor < size && html.at(cursor).isSpace()) {
        ++cursor;
      }
      QString attrValue;
      if (cursor < size && html.at(cursor) == QLatin1Char('=')) {
        ++cursor;
        while (cursor < size && html.at(cursor).isSpace()) {
          ++cursor;
        }
        if (cursor < size && (html.at(cursor) == QLatin1Char('"') || html.at(cursor) == QLatin1Char('\''))) {
          const QChar quote = html.at(cursor);
          ++cursor;
          const int valueStart = cursor;
          while (cursor < size && html.at(cursor) != quote) {
            ++cursor;
          }
          attrValue = decodeEntities(html.mid(valueStart, cursor - valueStart));
          if (cursor < size) {
            ++cursor;
          }
        } else {
          const int valueStart = cursor;
          while (cursor < size && !html.at(cursor).isSpace() && html.at(cursor) != QLatin1Char('>') && html.at(cursor) != QLatin1Char('/')) {
            ++cursor;
          }
          attrValue = decodeEntities(html.mid(valueStart, cursor - valueStart));
        }
      }
      if (!attrName.isEmpty()) {
        node.attr.insert(attrName, attrValue);
      }
    }
    bool selfClose = false;
    if (cursor < size && html.at(cursor) == QLatin1Char('/')) {
      selfClose = true;
      ++cursor;
    }
    if (cursor < size && html.at(cursor) == QLatin1Char('>')) {
      ++cursor;
    }
    node.id = node.attr.value(QStringLiteral("id"));
    const bool voidTag = selfClose || node.tag == QStringLiteral("area") || node.tag == QStringLiteral("base") ||
                         node.tag == QStringLiteral("br") || node.tag == QStringLiteral("col") || node.tag == QStringLiteral("embed") ||
                         node.tag == QStringLiteral("hr") || node.tag == QStringLiteral("img") || node.tag == QStringLiteral("input") ||
                         node.tag == QStringLiteral("link") || node.tag == QStringLiteral("meta") || node.tag == QStringLiteral("source") ||
                         node.tag == QStringLiteral("track") || node.tag == QStringLiteral("wbr");
    nodes.push_back(node);
    const int mine = nodes.size() - 1;
    if (!voidTag) {
      stack.push_back(mine);
    }
    if (node.tag == QStringLiteral("script") || node.tag == QStringLiteral("style")) {
      const QString closer = QStringLiteral("</") + node.tag;
      const int end = html.indexOf(closer, cursor, Qt::CaseInsensitive);
      index = end < 0 ? size : html.indexOf(QLatin1Char('>'), end);
      if (index < 0) {
        index = size;
      } else {
        ++index;
      }
      if (!stack.isEmpty() && stack.last() == mine) {
        stack.removeLast();
      }
      continue;
    }
    index = cursor;
  }
  return nodes;
}

QString hintText(const PageNode& node) {
  return (node.id + QLatin1Char(' ') + node.attr.value(QStringLiteral("name")) + QLatin1Char(' ') +
          node.attr.value(QStringLiteral("placeholder")) + QLatin1Char(' ') + node.attr.value(QStringLiteral("aria-label")) +
          QLatin1Char(' ') + node.attr.value(QStringLiteral("class")) + QLatin1Char(' ') + node.text)
      .toLower();
}

QString buttonText(const PageNode& node) {
  return (node.attr.value(QStringLiteral("aria-label")) + QLatin1Char(' ') + node.attr.value(QStringLiteral("title")) + QLatin1Char(' ') +
          node.attr.value(QStringLiteral("data-testid")) + QLatin1Char(' ') + node.attr.value(QStringLiteral("data-action")) +
          QLatin1Char(' ') + node.text)
      .toLower();
}

bool isButton(const PageNode& node) {
  return node.tag == QStringLiteral("button") || node.attr.value(QStringLiteral("role")) == QStringLiteral("button");
}

int inputScore(const PageNode& node) {
  int score = 0;
  if (node.tag == QStringLiteral("textarea")) {
    score = 80;
  } else if (node.attr.value(QStringLiteral("contenteditable")) == QStringLiteral("true") ||
             (node.attr.contains(QStringLiteral("contenteditable")) && node.attr.value(QStringLiteral("contenteditable")).isEmpty())) {
    score = 70;
  } else if (node.tag == QStringLiteral("input")) {
    const QString type = node.attr.contains(QStringLiteral("type")) ? node.attr.value(QStringLiteral("type")).toLower()
                                                                    : QStringLiteral("text");
    if (type == QStringLiteral("text") || type == QStringLiteral("search")) {
      score = 40;
    }
  }
  if (score == 0) {
    return 0;
  }
  static const QRegularExpression hint(QStringLiteral("prompt|message|composer|ask|chat"));
  if (hint.match(hintText(node)).hasMatch()) {
    score += 25;
  }
  if (node.attr.value(QStringLiteral("role")) == QStringLiteral("textbox")) {
    score += 15;
  }
  return score;
}

int submitScore(const PageNode& node) {
  if (!isButton(node)) {
    return 0;
  }
  const QString text = buttonText(node);
  if (text.contains(QStringLiteral("stop"))) {
    return 0;
  }
  static const QRegularExpression send(QStringLiteral("send|submit"));
  if (send.match(text).hasMatch()) {
    return 70;
  }
  if (node.attr.value(QStringLiteral("type")).toLower() == QStringLiteral("submit")) {
    return 35;
  }
  return 0;
}

int stopScore(const PageNode& node) {
  if (!isButton(node)) {
    return 0;
  }
  return buttonText(node).contains(QStringLiteral("stop")) ? 70 : 0;
}

int assistantScore(const PageNode& node) {
  if (node.attr.value(QStringLiteral("data-message-author-role")).toLower() == QStringLiteral("assistant")) {
    return 90;
  }
  QString speaker = node.attr.value(QStringLiteral("data-speaker"));
  if (speaker.isEmpty()) {
    speaker = node.attr.value(QStringLiteral("data-role"));
  }
  if (speaker.toLower() == QStringLiteral("assistant")) {
    return 85;
  }
  const QString blob = (node.attr.value(QStringLiteral("class")) + QLatin1Char(' ') + node.attr.value(QStringLiteral("data-testid"))).toLower();
  if (blob.contains(QStringLiteral("assistant")) || blob.contains(QStringLiteral("model-response")) ||
      blob.contains(QStringLiteral("agent-turn"))) {
    return 60;
  }
  return 0;
}

bool selectorMatches(const PageNode& node, const QString& selector) {
  const int hash = selector.indexOf(QLatin1Char('#'));
  const int bracket = selector.indexOf(QLatin1Char('['));
  const int dot = selector.indexOf(QLatin1Char('.'));
  if (hash > 0 && bracket < 0) {
    return node.tag == selector.left(hash) && node.id == selector.mid(hash + 1);
  }
  if (bracket > 0 && selector.endsWith(QStringLiteral("]"))) {
    const QString tag = selector.left(bracket);
    const QString body = selector.mid(bracket + 1, selector.size() - bracket - 2);
    const int eq = body.indexOf(QStringLiteral("='"));
    if (eq < 0 || !body.endsWith(QLatin1Char('\''))) {
      return false;
    }
    const QString name = body.left(eq);
    QString value = body.mid(eq + 2, body.size() - (eq + 2) - 1);
    value.replace(QStringLiteral("\\'"), QStringLiteral("'"));
    value.replace(QStringLiteral("\\\\"), QStringLiteral("\\"));
    return node.tag == tag && node.attr.value(name) == value;
  }
  if (dot > 0) {
    if (node.tag != selector.left(dot)) {
      return false;
    }
    const QString wanted = selector.mid(dot + 1);
    const QStringList classes = node.attr.value(QStringLiteral("class")).split(QRegularExpression(QStringLiteral("\\s+")), Qt::SkipEmptyParts);
    return classes.contains(wanted);
  }
  return node.tag == selector;
}

int matchCount(const QVector<PageNode>& nodes, const QString& selector) {
  int count = 0;
  for (const PageNode& node : nodes) {
    if (selectorMatches(node, selector)) {
      ++count;
    }
  }
  return count;
}

QString selectorFor(const PageNode& node, const QVector<PageNode>& nodes, bool allowShared) {
  if (asciiName(node.id) && matchCount(nodes, node.tag + QLatin1Char('#') + node.id) == 1) {
    return node.tag + QLatin1Char('#') + node.id;
  }
  const QStringList names{QStringLiteral("data-testid"), QStringLiteral("data-action"), QStringLiteral("data-speaker"),
                          QStringLiteral("data-role"),   QStringLiteral("data-message-author-role"),
                          QStringLiteral("aria-label"),  QStringLiteral("name"),
                          QStringLiteral("placeholder")};
  for (const QString& name : names) {
    const QString value = node.attr.value(name);
    if (value.isEmpty() || value.size() > 80) {
      continue;
    }
    const QString selector = node.tag + QStringLiteral("[") + name + QStringLiteral("='") + escapeAttr(value) + QStringLiteral("']");
    if (allowShared || matchCount(nodes, selector) == 1) {
      return selector;
    }
  }
  const QStringList classes = node.attr.value(QStringLiteral("class")).split(QRegularExpression(QStringLiteral("\\s+")), Qt::SkipEmptyParts);
  for (const QString& name : classes) {
    if (!classToken(name)) {
      continue;
    }
    const QString selector = node.tag + QLatin1Char('.') + name;
    if (allowShared || matchCount(nodes, selector) == 1) {
      return selector;
    }
  }
  if (node.attr.contains(QStringLiteral("contenteditable"))) {
    return node.tag + QStringLiteral("[contenteditable='true']");
  }
  return node.tag;
}

int bestIndex(const QVector<PageNode>& nodes, int (*score)(const PageNode&)) {
  int winner = -1;
  int best = 0;
  for (int i = 0; i < nodes.size(); ++i) {
    const int value = score(nodes.at(i));
    if (value <= 0) {
      continue;
    }
    if (winner < 0 || value >= best) {
      winner = i;
      best = value;
    }
  }
  return winner;
}

QString labelOf(const PageNode& node) {
  QString text = node.attr.value(QStringLiteral("aria-label")).trimmed();
  if (text.isEmpty()) {
    text = node.attr.value(QStringLiteral("placeholder")).trimmed();
  }
  if (text.isEmpty()) {
    text = node.text.trimmed();
  }
  if (text.isEmpty()) {
    text = node.tag;
  }
  return text.simplified().left(48);
}

QJsonObject group(const QStringList& selectors, const QString& kind = QString()) {
  QJsonObject object;
  if (!kind.isEmpty()) {
    object.insert(QStringLiteral("kind"), kind);
  }
  QJsonArray list;
  for (const QString& selector : selectors) {
    list.append(selector);
  }
  object.insert(QStringLiteral("selectors"), list);
  return object;
}

}  // namespace

QString InterfaceScanner::slugId(const QString& name) {
  QString slug;
  bool dash = false;
  const QString lower = name.trimmed().toLower();
  for (const QChar mark : lower) {
    const ushort code = mark.unicode();
    const bool keep = (code >= 'a' && code <= 'z') || (code >= '0' && code <= '9');
    if (keep) {
      slug.append(mark);
      dash = false;
    } else if (!slug.isEmpty() && !dash) {
      slug.append(QLatin1Char('-'));
      dash = true;
    }
  }
  while (slug.endsWith(QLatin1Char('-'))) {
    slug.chop(1);
  }
  return slug.isEmpty() ? QStringLiteral("custom-ai") : slug;
}

QString InterfaceScanner::matchConfidence(const QString& selector, int score) {
  if (selector.trimmed().isEmpty() || score <= 0) {
    return QStringLiteral("MISSING");
  }
  if (selector.contains(QLatin1Char('#'))) {
    return QStringLiteral("EXACT");
  }
  return QStringLiteral("HEURISTIC");
}

ScanReport InterfaceScanner::scanHtml(const QString& html, const QString& displayName) {
  ScanReport report;
  const QString name = displayName.trimmed();
  if (name.isEmpty()) {
    report.error = QStringLiteral("Name the AI first.");
    return report;
  }
  const QString trimmed = html.trimmed();
  if (trimmed.isEmpty()) {
    report.error = QStringLiteral("Paste the page or pick a capture.");
    return report;
  }
  const QVector<PageNode> nodes = parsePage(trimmed);
  if (nodes.isEmpty()) {
    report.error = QStringLiteral("That page has no body.");
    return report;
  }
  const int input = bestIndex(nodes, inputScore);
  const int submit = bestIndex(nodes, submitScore);
  const int stop = bestIndex(nodes, stopScore);
  const int assistant = bestIndex(nodes, assistantScore);
  if (input < 0) {
    report.error = QStringLiteral("No composer on this page.");
    return report;
  }
  if (submit < 0) {
    report.error = QStringLiteral("No send control on this page.");
    return report;
  }
  if (assistant < 0) {
    report.error = QStringLiteral("No assistant transcript on this page.");
    return report;
  }
  const QString inputSelector = selectorFor(nodes.at(input), nodes, false);
  const QString submitSelector = selectorFor(nodes.at(submit), nodes, false);
  const QString stopSelector = stop >= 0 ? selectorFor(nodes.at(stop), nodes, false) : QString();
  const QString assistantSelector = selectorFor(nodes.at(assistant), nodes, true);
  const QString codeSelector = assistantSelector + QStringLiteral(" pre code");
  const bool editable = nodes.at(input).attr.contains(QStringLiteral("contenteditable"));
  const QString kind = nodes.at(input).tag == QStringLiteral("textarea") ? QStringLiteral("textarea")
                        : editable                                      ? QStringLiteral("contenteditable")
                                                                        : QStringLiteral("auto");
  report.id = slugId(name);
  auto push = [&](const QString& role, const QString& selector, int score, const QString& label) {
    ScanHit hit;
    hit.role = role;
    hit.selector = selector;
    hit.score = score;
    hit.label = label;
    hit.confidence = InterfaceScanner::matchConfidence(selector, score);
    report.hits.push_back(hit);
  };
  push(QStringLiteral("input"), inputSelector, inputScore(nodes.at(input)), labelOf(nodes.at(input)));
  push(QStringLiteral("submit"), submitSelector, submitScore(nodes.at(submit)), labelOf(nodes.at(submit)));
  if (stop >= 0 && !stopSelector.isEmpty()) {
    push(QStringLiteral("stop"), stopSelector, stopScore(nodes.at(stop)), labelOf(nodes.at(stop)));
  } else {
    push(QStringLiteral("stop"), QString(), 0, QStringLiteral("stop"));
  }
  push(QStringLiteral("assistant"), assistantSelector, assistantScore(nodes.at(assistant)), labelOf(nodes.at(assistant)));
  push(QStringLiteral("code"), codeSelector, assistantScore(nodes.at(assistant)), QStringLiteral("pre code"));

  QJsonObject provider;
  provider.insert(QStringLiteral("id"), report.id);
  provider.insert(QStringLiteral("displayName"), name);
  provider.insert(QStringLiteral("vendor"), QStringLiteral("Scanned"));
  provider.insert(QStringLiteral("startUrl"), QStringLiteral("symphony://scanned/") + report.id);
  provider.insert(QStringLiteral("profileName"), QStringLiteral("symphony-") + report.id);
  provider.insert(QStringLiteral("hibernateWhenHidden"), true);
  provider.insert(QStringLiteral("input"), group({inputSelector}, kind));
  QJsonObject submitGroup = group({submitSelector});
  submitGroup.insert(QStringLiteral("fallback"), QStringLiteral("enter"));
  submitGroup.insert(QStringLiteral("modifier"), QStringLiteral("none"));
  provider.insert(QStringLiteral("submit"), submitGroup);
  provider.insert(QStringLiteral("stop"), group(stopSelector.isEmpty() ? QStringList() : QStringList{stopSelector}));
  provider.insert(QStringLiteral("assistantMessages"), group({assistantSelector}));
  provider.insert(QStringLiteral("codeBlocks"), group({codeSelector, QStringLiteral("pre code")}));
  provider.insert(QStringLiteral("ready"), group({inputSelector}));
  QJsonObject streaming = group(stopSelector.isEmpty() ? QStringList() : QStringList{stopSelector});
  streaming.insert(QStringLiteral("stableMs"), 200);
  provider.insert(QStringLiteral("streaming"), streaming);
  report.provider = provider;
  report.ok = true;
  return report;
}

QString InterfaceScanner::northwindHtml() {
  return QString::fromUtf8(R"HTML(<!DOCTYPE html>
<html>
<body>
<main id="northwind-chat">
  <ol id="northwind-log">
    <li data-speaker="assistant"><div class="nw-answer"><pre><code class="language-cpp">int ready(){return 1;}</code></pre></div></li>
  </ol>
  <form id="northwind-composer">
    <textarea id="nw-box" placeholder="Ask Northwind"></textarea>
    <button type="submit" data-action="nw-send" aria-label="Send to Northwind">Send</button>
    <button type="button" data-action="nw-stop" aria-label="Stop Northwind" hidden>Stop</button>
  </form>
</main>
</body>
</html>)HTML");
}

QString InterfaceScanner::ledgerHtml() {
  return QString::fromUtf8(R"HTML(<!DOCTYPE html>
<html>
<body>
<section class="ledger-app">
  <div class="ledger-thread">
    <article data-role="assistant" class="ledger-turn"><div class="ledger-body"><pre><code class="language-cpp">int ledger(){return 0;}</code></pre></div></article>
  </div>
  <div class="ledger-compose">
    <div class="ledger-input" contenteditable="true" role="textbox" aria-label="Message Ledger"></div>
    <button type="button" aria-label="Send message">Send</button>
    <button type="button" aria-label="Stop response" hidden>Stop</button>
  </div>
</section>
</body>
</html>)HTML");
}

}  // namespace symphony

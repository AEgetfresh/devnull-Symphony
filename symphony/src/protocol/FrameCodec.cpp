#include "protocol/FrameCodec.h"

namespace symphony {

QByteArray FrameCodec::encode(const QByteArray& payload) {
  const QByteArray header = QByteArrayLiteral("Content-Length: ") + QByteArray::number(payload.size()) +
                            QByteArrayLiteral("\r\n\r\n");
  return header + payload;
}

FrameStatus FrameCodec::takeFrame(QByteArray* buffer, QByteArray* payload, QString* error) {
  if (buffer == nullptr || payload == nullptr) {
    if (error != nullptr) {
      *error = QStringLiteral("frame buffer is null");
    }
    return FrameStatus::Corrupt;
  }
  const int headerEnd = buffer->indexOf("\r\n\r\n");
  if (headerEnd < 0) {
    if (buffer->size() > 64 * 1024) {
      buffer->clear();
      if (error != nullptr) {
        *error = QStringLiteral("frame header exceeded 64KiB");
      }
      return FrameStatus::Corrupt;
    }
    return FrameStatus::NeedMore;
  }
  const QByteArray header = buffer->left(headerEnd);
  int length = -1;
  const QList<QByteArray> lines = header.split('\n');
  for (QByteArray line : lines) {
    if (line.endsWith('\r')) {
      line.chop(1);
    }
    const int colon = line.indexOf(':');
    if (colon <= 0) {
      continue;
    }
    const QByteArray name = line.left(colon).trimmed().toLower();
    if (name == "content-length") {
      bool ok = false;
      length = line.mid(colon + 1).trimmed().toInt(&ok);
      if (!ok) {
        length = -1;
      }
    }
  }
  if (length < 0 || length > 32 * 1024 * 1024) {
    buffer->remove(0, headerEnd + 4);
    if (error != nullptr) {
      *error = QStringLiteral("frame is missing a valid Content-Length");
    }
    return FrameStatus::Corrupt;
  }
  const int total = headerEnd + 4 + length;
  if (buffer->size() < total) {
    return FrameStatus::NeedMore;
  }
  *payload = buffer->mid(headerEnd + 4, length);
  buffer->remove(0, total);
  return FrameStatus::Ok;
}

}  // namespace symphony

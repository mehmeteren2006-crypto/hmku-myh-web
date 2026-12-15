/**
 * HMKÜ MYH Kurumsal Dijital Etkinlik Giriş Kartı & Başvuru Belgesi Üretici (HTML5 Canvas -> PNG)
 * Ziyaretçi başvuru yaptığında ismine ve referans koduna özel resmi yaka/giriş kartını PNG olarak indirebilir.
 */

function hashCode(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 2) {
  const words = String(text || '').split(' ');
  let line = '';
  let linesDrawn = 0;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, y + linesDrawn * lineHeight);
      line = words[n] + ' ';
      linesDrawn++;
      if (linesDrawn >= maxLines - 1) {
        // Son satır
      }
    } else {
      line = testLine;
    }
  }
  if (linesDrawn < maxLines) {
    ctx.fillText(line.trim(), x, y + linesDrawn * lineHeight);
  }
}

export function downloadDigitalPassPng(record) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');

  // 1. Zemin: Kurumsal Bordo (#9d3731) + Teknik Izgara
  ctx.fillStyle = '#8f2f2a';
  ctx.fillRect(0, 0, 1080, 560);

  ctx.strokeStyle = 'rgba(251, 239, 221, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 1080; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 560);
    ctx.stroke();
  }
  for (let y = 0; y < 560; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1080, y);
    ctx.stroke();
  }

  // 2. İç Krem Kart (#fbefdd)
  ctx.fillStyle = '#fbefdd';
  ctx.fillRect(36, 36, 1008, 488);

  // Sol Bordo Şerit
  ctx.fillStyle = '#9d3731';
  ctx.fillRect(36, 36, 86, 488);

  // Sol Şeritte Dikey MYH İmzası
  ctx.save();
  ctx.translate(92, 490);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#fbefdd';
  ctx.font = '700 22px "Chakra Petch", sans-serif';
  ctx.fillText('MİLLİ YETKİNLİK HAMLESİ  ·  HMKÜ @MKUMYH', 0, 0);
  ctx.restore();

  // Üst Altın Çizgi ve Belge Başlığı
  ctx.fillStyle = '#9d3731';
  ctx.font = '700 15px "Chakra Petch", sans-serif';
  const typeLabel =
    record.category === 'etkinlik'
      ? 'ETKİNLİK KATILIMCI KAYIT VE GİRİŞ BELGESİ'
      : record.category === 'yonetim'
      ? 'YÖNETİM & KOORDİNATÖRLÜK ADAY BAŞVURU BELGESİ'
      : 'TOPLULUK ÜYELİK VE PROJE KAYIT BELGESİ';
  ctx.fillText(`HATAY MUSTAFA KEMAL ÜNİVERSİTESİ  //  ${typeLabel}`, 154, 84);

  ctx.strokeStyle = '#c5a16b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(154, 100);
  ctx.lineTo(740, 100);
  ctx.stroke();

  // Etkinlik / Dönem Başlığı
  ctx.fillStyle = '#141414';
  ctx.font = '700 28px "Chakra Petch", sans-serif';
  wrapText(ctx, record.targetTitle || 'HMKÜ Milli Yetkinlik Hamlesi', 154, 142, 575, 34, 2);

  // Katılımcı Bilgileri
  const fields = [
    ['AD SOYAD', record.name || '-'],
    ['ÖĞRENCİ NO / KURUM', record.studentNo || '-'],
    ['FAKÜLTE / BÖLÜM', record.department || '-'],
    ['TERCİH / GÖREV', record.role1 || '-'],
    ['KAYIT DURUMU', record.status || 'Onaylandı']
  ];

  let fy = 236;
  fields.forEach(([lbl, val]) => {
    ctx.fillStyle = '#9d3731';
    ctx.font = '700 12px "Chakra Petch", sans-serif';
    ctx.fillText(lbl, 154, fy);

    ctx.fillStyle = '#1b1b1b';
    ctx.font = '600 18px "Chakra Petch", sans-serif';
    ctx.fillText(String(val).slice(0, 48), 320, fy);

    ctx.strokeStyle = 'rgba(197, 161, 107, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(154, fy + 12);
    ctx.lineTo(740, fy + 12);
    ctx.stroke();

    fy += 46;
  });

  // Alt Tarih Notu
  ctx.fillStyle = '#575756';
  ctx.font = '600 13px "Chakra Petch", sans-serif';
  ctx.fillText(`OLUŞTURULMA: ${record.createdAt || ''}  ·  RESMİ KAYIT SİSTEMİ (@mkumyh)`, 154, 494);

  // Sağ Bilet Koçanı (Kesikli Ayırıcı + Geometrik Doğrulama Matrisi)
  ctx.strokeStyle = '#9d3731';
  ctx.setLineDash([8, 6]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(775, 56);
  ctx.lineTo(775, 504);
  ctx.stroke();
  ctx.setLineDash([]);

  // Sağ Koçan İçeriği
  ctx.fillStyle = '#161414';
  ctx.fillRect(805, 76, 208, 208);

  // Deterministik Doğrulama Matrisi (QR Stili Teknik Kod)
  const seed = hashCode(`${record.id}-${record.name}-${record.createdAt}`);
  const cells = 11;
  const cellSize = 15;
  const offset = 21;
  ctx.fillStyle = '#fbefdd';
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
      const bit = ((seed >> ((r * cells + c) % 28)) ^ (r * 7 + c * 13)) & 1;
      if (isCorner || bit === 1) {
        ctx.fillRect(805 + offset + c * cellSize, 76 + offset + r * cellSize, cellSize - 2, cellSize - 2);
      }
    }
  }

  // Referans Kodu Kutusu
  ctx.fillStyle = '#9d3731';
  ctx.fillRect(805, 304, 208, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 16px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(record.id || 'MYH-KAYIT', 909, 331);

  ctx.fillStyle = '#141414';
  ctx.font = '700 14px "Chakra Petch", sans-serif';
  ctx.fillText('REFERANS KODU', 909, 376);

  ctx.fillStyle = '#555555';
  ctx.font = '500 12px "Chakra Petch", sans-serif';
  ctx.fillText('Etkinlik girişinde veya', 909, 402);
  ctx.fillText('sorgulama ekranında', 909, 420);
  ctx.fillText('bu kodu kullanınız.', 909, 438);

  ctx.fillStyle = '#9d3731';
  ctx.font = '700 18px "Chakra Petch", sans-serif';
  ctx.fillText('HMKÜ MYH ★', 909, 486);
  ctx.textAlign = 'left';

  // PNG İndir
  const link = document.createElement('a');
  link.download = `${(record.id || 'hmku-myh-belge').toLowerCase()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

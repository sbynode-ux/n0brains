/* Turkish — /proof page. Keys are the English source string. Numbers, %, dates,
   grades, tickers, endpoints and signal_type tokens stay literal. Win-rate /
   "proven" / methodology / calibration-withheld / disclaimer lines are
   translated literally at exact claim strength — flagged for human review. */
export const tr: Record<string, string> = {
  // ── head ──
  "proof": "kanıt",
  "n0brains live forward-return proof — every signal type measured against real post-signal price action, with win rate, excess vs BTC, and confidence intervals. The exact gate we use to flag signals. Not advice.":
    "n0brains canlı ileri getiri kanıtı — her sinyal türü, sinyal sonrası gerçek fiyat hareketine karşı ölçülür; isabet oranı, BTC'ye kıyasla fazla getiri ve güven aralıklarıyla. Sinyalleri işaretlemek için kullandığımız tam geçit. Tavsiye değildir.",

  // ── hero ──
  "live audit · refreshed every 60s": "canlı denetim · her 60s'de yenilenir",
  "EVERY CALL.": "HER TAHMİN.",
  "ON THE RECORD.": "KAYITTA.",
  "No curated backtests. No survivor bias. Every directional signal is measured against real post-signal prices and posted here live — wins, losses, and the types we demote. This page renders the":
    "Seçilmiş backtest yok. Hayatta kalma yanlılığı yok. Her yönlü sinyal, sinyal sonrası gerçek fiyatlara karşı ölçülür ve burada canlı olarak yayınlanır — kazançlar, kayıplar ve düşürdüğümüz türler. Bu sayfa, hattın şu değeri işaretlemek için kullandığı",
  "exact": "tam",
  "gate the pipeline uses to flag": "geçidi gösterir:",
  ", so it can never claim edge the product doesn't actually act on.":
    ", böylece üründe gerçekte işleme dönüşmeyen bir üstünlüğü asla iddia edemez.",
  "passes the 30-day test · live": "30 günlük testi geçiyor · canlı",
  "measuring…": "ölçülüyor…",
  "win rate · 24h forward return": "isabet oranı · 24h ileri getiri",

  // ── stat band ──
  "signal types pass our test": "sinyal türü testimizi geçiyor",
  "signals measured · 30d": "ölçülen sinyaller · 30d",
  "best win rate among passing types": "geçen türler içinde en iyi isabet oranı",
  "horizon each type is tested at · real HL prices": "her türün test edildiği ufuk · gerçek HL fiyatları",
  "loading results…": "sonuçlar yükleniyor…",

  // ── the gate ──
  "The gate": "Geçit",
  "Every signal type is forced through the same three checks, per direction, regime-aware. Pass all three → the API flags it. Fail any → it stays published here as":
    "Her sinyal türü, yön bazında ve rejime duyarlı olarak aynı üç kontrolden geçmeye zorlanır. Üçünü de geçerse → API onu işaretler. Herhangi birinde başarısız olursa → burada şu etiketle yayında kalır:",
  "intel only": "yalnızca bilgi",
  ". No type is grandfathered in.": ". Hiçbir tür geçmişe dönük olarak muaf tutulmaz.",
  "candidates": "adaylar",
  "loading…": "yükleniyor…",
  "forward-return gate": "ileri getiri geçidi",
  "n ≥ 30 measured signals": "n ≥ 30 ölçülmüş sinyal",
  "beats BTC + profitable, per (type, direction)": "BTC'yi geçer + kârlı, (tür, yön) bazında",
  "regime-aware — gated on the regime that holds": "rejime duyarlı — geçerli rejime göre filtrelenir",
  "expected move > round-trip cost": "beklenen hareket > gidiş-dönüş maliyeti",
  "pass at 7–30d": "7–30g ufkunda geçiyor",
  "passes 7–30d": "7–30g geçiyor",
  "passes at 7–30 days · live": "7–30 günde geçiyor · canlı",
  "passes at swing horizons (7–30d) — feeds the labeled swing outlook, never the intraday trade gate": "swing ufuklarında (7–30g) geçiyor — etiketli swing görünümünü besler, gün içi işlem kapısını asla",
  "passes": "geçiyor",
  "intel only — stays public": "yalnızca bilgi — herkese açık kalır",

  // ── full audit ──
  "The full audit — failures included": "Tam denetim — başarısızlıklar dâhil",
  "Types that don't clear the bar stay on the board as": "Çıtayı geçemeyen türler panoda şu etiketle kalır:",
  ". Public demotion is the feature: when edge decays, this board says so before our marketing does.":
    ". Herkese açık düşürme, özelliğin ta kendisidir: üstünlük aşındığında, bu pano bunu pazarlamamızdan önce söyler.",

  // ── methodology ──
  "methodology": "metodoloji",
  "Every directional signal is measured against real post-signal price action — Hyperliquid 1-hour candles — at the horizon each type is tested at (1h, 4h or 24h) over a rolling 30-day window. For each signal type we publish the win rate, the mean return of the trade itself, the mean":
    "Her yönlü sinyal, sinyal sonrası gerçek fiyat hareketine karşı ölçülür — Hyperliquid 1 saatlik mumlar — her türün test edildiği ufukta (1h, 4h veya 24h) 30 günlük kayan bir pencere boyunca. Her sinyal türü için şunları yayımlıyoruz: isabet oranı, işlemin kendi ortalama getirisi ve",
  "excess vs BTC over the same window": "aynı penceredeki BTC'ye kıyasla ortalama fazla getiri",
  ", and 95% confidence intervals. A type is marked": ", ve %95 güven aralıkları. Bir tür yalnızca şu koşulları sağladığında",
  "only when it clears 30+ measured signals AND both beats BTC AND is profitable on its own — judged":
    "sayılır: 30+ ölçülmüş sinyali geçtiğinde VE hem BTC'yi geçip HEM de kendi başına kârlı olduğunda — değerlendirme",
  "per (type, direction) and regime": "(tür, yön) ve rejim bazında",
  ", not on the pooled blend. (So a type can pass here while its":
    " yapılır, havuzlanmış karışım üzerinden değil. (Yani bir tür burada geçerken, onun",
  "pooled": "havuzlanmış",
  "excess-return CI, shown in the table, still dips below zero — the pool mixes a winning direction with a losing one; the gate scores them separately.) Beating BTC alone isn't enough — a type that only looks good by being short in a downtrend, while still losing money, does not qualify. The live":
    "fazla getiri güven aralığı (tabloda gösterilir) hâlâ sıfırın altına iner — havuz, kazanan bir yönü kaybeden biriyle karıştırır; geçit onları ayrı ayrı puanlar.) Tek başına BTC'yi geçmek yeterli değildir — yalnızca düşüş trendinde short olduğu için iyi görünen, ama hâlâ para kaybeden bir tür geçerli sayılmaz. Canlı",
  "gate applies this same per-(type, direction), regime-aware test, and additionally downgrades any call whose expected move is too small to clear round-trip trading cost (fees + slippage) — a move you can't profit from after costs isn't a trade.":
    "geçidi, aynı (tür, yön) bazında, rejime duyarlı testi uygular ve ayrıca beklenen hareketi gidiş-dönüş işlem maliyetini (komisyonlar + slippage) karşılayamayacak kadar küçük olan her tahmini düşürür — maliyetlerden sonra kâr edemeyeceğin bir hareket, işlem değildir.",

  // ── edge accumulation ──
  "Edge accumulation": "Üstünlük birikimi",
  "Does the per-signal edge above actually compound, or is it a few lucky outliers? Below is an illustrative account starting at index 100 that takes":
    "Yukarıdaki sinyal başına üstünlük gerçekten birikiyor mu, yoksa birkaç şanslı aykırı değer mi? Aşağıda, 100 endeksinden başlayan ve şunu alan örnek bir hesap var:",
  "every signal of a passing type": "testi geçen türdeki her sinyal",
  ", one at a time, risking": ", teker teker, işlem başına özkaynağın",
  "of equity per signal and compounding the realized 24h return — in fire-time order. Fixed fractional size, no leverage, no stacking.":
    "kadarını riske atarak ve gerçekleşen 24h getiriyi bileşikleştirerek — tetiklenme sırasına göre. Sabit oransal boyut, kaldıraç yok, üst üste biriktirme yok.",
  "Illustrative of edge accumulation on measured returns, not a live-traded or guaranteed account.":
    "Ölçülmüş getiriler üzerinde üstünlük birikiminin bir örneğidir, canlı işlem gören veya garantili bir hesap değildir.",

  // ── grade performance: published only once proven (calibration withheld) ──
  "Every check is logged before the outcome": "Her kontrol, sonucu belli olmadan kaydedilir",
  "Every": "Her",
  "pre-trade check": "işlem öncesi kontrol",
  "is logged the moment it is made and compared with real prices at the end of its horizon. A check lists the conditions for and against a trade; it gives no letter and no verdict. How checks turned out will be published here only after that measure clears our weekly verification on consecutive weeks.":
    "yapıldığı anda kaydedilir ve ufkunun sonunda gerçek fiyatlarla karşılaştırılır. Kontrol, işlemin lehindeki ve aleyhindeki koşulları listeler; harf notu ya da karar vermez. Kontrollerin nasıl sonuçlandığı, bu ölçüm haftalık doğrulamamızı art arda haftalarda geçtikten sonra burada yayımlanır.",
  "Until then we make no claim about how checks perform.":
    "O zamana kadar kontrollerin başarısı hakkında hiçbir iddiada bulunmuyoruz.",

  // ── legal ──
  "A type is shown as": "Bir tür şu şekilde gösterilir:",
  "passing the 30-day test": "30 günlük testi geçiyor",
  "only when its live post-signal price record clears 30+ measured signals AND both beats BTC and is profitable on its own — evaluated per (type, direction) and regime, at a 95% confidence interval above zero. These are the types we flag":
    "yalnızca, sinyal sonrası canlı fiyat kaydı 30+ ölçülmüş sinyali geçtiğinde VE hem BTC'yi geçip hem de kendi başına kârlı olduğunda — (tür, yön) ve rejim bazında, sıfırın üzerinde %95 güven aralığıyla değerlendirilir. API'de şu türleri işaretleriz —",
  "in the API. Measured on real prices for informational purposes only — not financial advice, and past performance does not guarantee future results. See":
    "— gerçek fiyatlar üzerinde yalnızca bilgilendirme amacıyla ölçülür — finansal tavsiye değildir ve geçmiş performans gelecekteki sonuçları garanti etmez. Bkz.",

  // ── cta ──
  "These numbers update whether they flatter us or not.": "Bu sayılar bizi övse de övmese de güncellenir.",
  "Send the measured signals straight to your agent — REST, WebSocket, Webhook, MCP, or x402.":
    "Ölçülen sinyalleri doğrudan ajanınıza aktarın — REST, WebSocket, Webhook, MCP veya x402.",
  "Start Free →": "Ücretsiz başla →",
  "API Docs ↗": "API Dokümanları ↗",

  // ── client-JS strings ──
  "0 types currently clear the bar. The gate is real — when edge decays, this page says so first.":
    "Şu anda 0 tür çıtayı geçiyor. Geçit gerçek — üstünlük aşındığında, bunu ilk bu sayfa söyler.",
  "win rate · n=": "isabet oranı · n=",
  "avg return": "ort. getiri",
  "excess vs BTC": "BTC'ye kıyasla fazla",
  "95% CI low": "%95 GA alt",
  "no type currently clears the gate": "şu anda hiçbir tür geçidi geçmiyor",
  "none right now": "şu anda yok",
  "coin-flip line": "yazı-tura çizgisi",
  "proof unavailable": "kanıt kullanılamıyor",
  "fetch failed": "getirme başarısız",
  "signal type passes our test": "sinyal türü testimizi geçiyor",
  "signal types pass our test": "sinyal türü testimizi geçiyor",
  "type": "tür",
  "signals": "sinyaller",
  "win rate": "isabet oranı",
  "excess CI low": "fazla GA alt",
  "mean return of the trade itself": "işlemin kendi ortalama getirisi",
  "mean return minus BTC over the same window": "aynı pencerede BTC düşülmüş ortalama getiri",
  "95% confidence lower bound on excess return — the conservative edge":
    "fazla getiri üzerinde %95 güven alt sınırı — muhafazakâr üstünlük",
  "Last updated": "Son güncelleme",
  "equity curve unavailable": "özkaynak eğrisi kullanılamıyor",
  "All passing types (combined)": "Geçen tüm türler (birleşik)",
  "Lines": "Çizgiler",
  "signals of passing types over": "testi geçen türlerden sinyal,",
  "days": "gün boyunca",
  "index": "endeks",
  "per signal": "sinyal başına",
  "illustrative, not a live account": "örnek amaçlı, canlı bir hesap değil",
};

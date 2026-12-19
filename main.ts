// Worst advice one-liner — rebuild mayor run241.
// Hipotesis: entry lama ronde1 rank 429/3858 (11,1%) sudah di jalur benar
// tapi belum cukup tajam. Rebuild ini memilih varian paling spesifik dan
// memorable: nasihat klise yang dikenali semua orang, konsekuensi konkret
// yang absurd dan bisa dibayangkan, suara orang pertama, punchline di akhir.
//
// 10 varian internal + penilaian rubrik (spesifik / konsekuensi /
// orang-pertama / punchline-akhir / anti-generik), skor total /25:
//  1. "'Don't sweat the small stuff,' Dad said, so I ignored the tiny
//      ceiling drip until it baptized my whole dinner party during the toast."
//      5/5/5/5/5 = 25 — klise universal, gambar visual kuat, kata
//      "baptized" jadi punchline yang tidak terduga tapi masuk akal.
//  2. "'Fake it till you make it,' so I nodded like a plumber, turned the
//      wrong valve, and gave my kitchen an indoor waterfall feature."
//      5/5/5/4/5 = 24 — sangat dekat; "waterfall feature" lucu, tapi
//      skenario pura-pura jadi tukang ledeng sedikit kurang relatable.
//  3. "'Never go to bed angry,' they said, so I stayed up arguing until
//      4 a.m. and woke up angry, exhausted, and wrong about the argument."
//      5/4/5/4/4 = 22 — relatable, tapi punchline lebih datar.
//  4. "'Just be yourself' at the interview, so I admitted I hate mornings,
//      meetings, and small talk — they praised my honesty in the rejection."
//      5/4/5/4/4 = 22 — rapi, tapi pola joke interview sudah umum.
//  5. "'Trust your gut,' they said; my gut ordered gas-station sushi and
//      by midnight I was negotiating with my bathroom floor."
//      4/5/5/4/4 = 22 — konsekuensi jelas, nasihatnya kurang ikonik.
//  6. "'Follow your heart,' so I texted my ex at 2 a.m.; my heart got
//      blocked, but my dignity was left on read first."
//      5/3/5/5/3 = 21 — punchline bagus, konsekuensi kurang konkret.
//  7. "'What doesn't kill you makes you stronger,' so I finished the
//      mystery leftovers and spent Sunday proving the first half."
//      5/4/5/3/3 = 20 — cerdas tapi butuh jeda mikir, kurang visual.
//  8. "'Just wing it,' my boss said, so my presentation had 40 slides,
//      zero rehearsal, and one graph I had to introduce to myself."
//      4/4/5/4/3 = 20 — spesifik, tapi nasihatnya bukan "terburuk".
//  9. "'Money can't buy happiness,' so I skipped the plumber and bought
//      buckets; now I own twelve buckets and a very sad ceiling."
//      5/4/5/3/3 = 20 — tumpang tindih tema bocor dengan varian 1, kalah tajam.
// 10. "'YOLO,' my cousin yelled, so now I have a tattoo of a burrito
//      wearing sunglasses and a lifetime of explaining it at weddings."
//      4/4/5/3/2 = 18 — YOLO terasa generik dan agak basi.
//
// Terpilih: varian 1. Satu baris, nasihat spesifik yang dikenali,
// konsekuensi absurd yang konkret, dan punchline "baptized ... during
// the toast" mendarat tepat di akhir.

const line =
  "'Don't sweat the small stuff,' Dad said, so I ignored the tiny ceiling drip until it baptized my whole dinner party during the toast.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", "utf8");
chmodSync(outputPath, 0o644);

console.log(line);
console.log(`Wrote ${line.length} characters to ${outputPath}`);

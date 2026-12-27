# 同梱ライブラリのライセンス

YOS Tools に同梱している第三者ライブラリの一覧。各ライブラリの権利は、それぞれの権利者に帰属する。
ライブラリを追加・更新したら、この表も更新する。

| ライブラリ | 版 | ライセンス | 著作権表示 | 使用しているツール |
|---|---|---|---|---|
| [PDF.js](https://github.com/mozilla/pdf.js) | 3.11.174 | Apache-2.0 | Copyright 2023 Mozilla Foundation | PDF_Craft、ImageConverter |
| [pdf-lib](https://github.com/Hopding/pdf-lib) | 1.17.1 | MIT | Copyright (c) 2019 Andrew Dillon | PDF_Craft、ImageConverter |
| [JSZip](https://github.com/Stuk/jszip) | 3.10.1 | MIT（GPL-3.0 との選択制） | Copyright (c) 2009-2016 Stuart Knightley, David Duponchel, Franz Buchinger, António Afonso | PDF_Craft、ImageConverter |
| [heic2any](https://github.com/alexcorvi/heic2any) | 0.0.4 | MIT（※1） | Copyright (c) 2020 Alex Corvi | ImageConverter |
| [piexifjs](https://github.com/hMatoba/piexifjs) | 1.0.6 | MIT | Copyright (c) 2014, 2015 hMatoba | ImageConverter |
| [JsBarcode](https://github.com/lindell/JsBarcode) | 3.11.6 | MIT | Copyright (c) 2016 Johan Lindell | Barcode_Generator |
| [ZXing for JS](https://github.com/zxing-js/library) | 0.21.3 | Apache-2.0（※2） | ZXing authors / zxing-js contributors | Barcode_Scan |
| [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) | 不明（※3） | MIT | Copyright (c) 2009 Kazuhiko Arase | QR_Generator |
| [jsQR](https://github.com/cozmo/jsQR) | 1.4.0 | Apache-2.0 | jsQR の権利者 | QR_Scan |

- ※1 HEIC の読み取りに [libheif](https://github.com/strukturag/libheif)（LGPL-3.0）を内蔵している。
- ※2 配布パッケージの LICENSE は Apache-2.0、`package.json` の表記は MIT。
- ※3 圧縮版に版の表記がなく、公式配布物との照合でも特定できなかった。

開発時だけ使う Prettier（MIT）は、公開するツールには含まれない。

## MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Apache License 2.0

全文: <https://www.apache.org/licenses/LICENSE-2.0>

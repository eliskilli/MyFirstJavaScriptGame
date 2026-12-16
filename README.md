# MyFirstJavaScriptGame

## Unit-Tests

Mit Node.js 24 oder neuer im Projektordner ausführen:

```sh
npm ci
npm run build
npm test
```

Weitere Tests gehören in Dateien mit der Endung `.test.ts` unter `tests/`.
Die Bewegung und das Abprallen am Spielfeldrand lassen sich ohne Browser testen.

GitHub Actions führt den Check **Game unit tests** für Pull Requests nach
`main` und nach jedem Push auf `main` aus. Vor dem Merge müssen der
TypeScript-Build und alle Tests erfolgreich sein.

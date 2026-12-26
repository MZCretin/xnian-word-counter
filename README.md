# Word Counter

Count words, characters with and without spaces, paragraphs and estimated reading time. Your text stays in your browser.

**[Try the live online demo](https://xnian.app/text/word-counter/?utm_source=github&utm_medium=referral&utm_campaign=word_counter)**

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:4321/. Use `npm run build` to generate a static site in `dist/`.

## How to use the Word Counter

1. **Try it.** Paste or type text to update the counts. Each nonempty line counts as a paragraph.

## Frequently asked questions

### How are words and minutes estimated?

The browser segments words for the page language. Reading time assumes 200 words a minute and rounds up.

## License

[MIT](LICENSE). Third-party npm packages retain their own licenses.

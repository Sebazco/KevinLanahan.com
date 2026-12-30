# Kevin Lanahan

The website of author Kevin Lanahan: finished works, a running blog and a little about me.

It is a plain website with no build step. Open `index.html` in a browser to see it.

- `index.html`: the page, its styles and its drawings
- `content.js`: the words on the site (name, bio, books and blog posts)

## Adding to the site

Edit `content.js`. Put each new entry between the square brackets, with a comma after it.

A book, inside `books: [ ]`:

```js
{
  title: "Book title",
  status: "finished",        // or "writing"
  year: "2024",
  blurb: "A short description.",
  link: "https://example.com/book",   // optional
  cloth: "moss",             // moss, cedar, bark, lake, berry or ochre
  pic: "pines"               // fern, pines, moon, mushroom, river or bird (a feather)
},
```

A blog post, inside `posts: [ ]`:

```js
{
  id: "first-post",          // letters, numbers and hyphens, different for every post
  title: "Post title",
  published: "2026-12-30",
  tags: ["nature"],
  body: `The first paragraph.

The second, with *italics*, **bold** and a [link](https://example.com).`
},
```

The introduction goes between the backticks after `bio:`. Posts and the introduction
also accept `## Heading`, `> quote` and `- list item` lines. A backtick inside the text
needs a backslash before it.

## Putting it online with GitHub Pages

In the repository, open Settings, then Pages. Under "Build and deployment", choose
"Deploy from a branch", pick `main` and `/ (root)`, and save.

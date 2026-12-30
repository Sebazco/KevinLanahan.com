# Kevin Lanahan

The website of author Kevin Lanahan: finished works, a running blog and a little about me.

GitHub Pages builds the site from the files here. Books, posts and the introduction are
written in [Pages CMS](https://app.pagescms.org), a separate writing screen that saves to
this repository.

## One-time setup (repository owner)

1. **Turn on the website.** In this repository, open Settings, then Pages. Under "Build and
   deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
2. **Connect the editor.** Sign in at https://app.pagescms.org with GitHub, install its GitHub
   App for this repository only, then open SiteMake.
3. **Invite Kevin.** In Pages CMS, open Collaborators, choose "Invite collaborator" and enter
   his email address. He does not need a GitHub account.

## Writing (Kevin)

Open the link in the invitation email and sign in with the same email address.

- **Blog posts:** add an entry, fill in the title and date, write the post and save.
  Turn off "Show on the site" to keep a post out of the blog for now.
- **Books:** add an entry for each book and choose a cover colour and picture.
- **About me and tagline:** the introduction and the line under the name.

Changes appear on the site a few minutes after saving.

Until you save, a draft stays only in the browser you are writing in.

This repository is public, so everything saved is public too, including posts that are not
shown on the site.

## What is where

- `index.html`: the page, its styles and its drawings
- `_posts/`, `_books/`, `_data/site.yml`: the words on the site
- `assets/uploads/`: pictures added to posts
- `content.js`: gathers the words for the page when the site is built; nothing to edit
- `.pages.yml`: the forms shown in Pages CMS

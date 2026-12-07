# Ian Lee's homepage

A one-page site: Projects, Recognition, About, My interests (posts) and Focus (a public record of my study sessions). It is a plain page with no framework. Vercel publishes it every time something in this repository changes.

## What is in here

| File or folder | What it is |
| --- | --- |
| `index.html` | The whole site: text, styles and script. |
| `posts/` | One file per post. Photos go in `posts/img/`. |
| `posts/_template.md` | A post to copy from. Files that start with `_` never appear on the site. |
| `focus/record.json` | The study record. My study timer writes it. Do not edit it by hand. |
| `focus/clips/` | Time-lapse clips, one per study session. The timer uploads them and the record points to them. |
| `build.mjs` | Puts the finished site together in a `public` folder and makes the list of posts. Vercel runs it by itself. |
| `vercel.json` | Tells Vercel this is a plain page, to run `build.mjs`, and to publish the `public` folder. |

## How to add a post

1. Copy `posts/_template.md`, write your post in it, and name the file with the date first, for example `2026-12-07-why-i-like-circuits.md`. Use only English letters, numbers and hyphens in the file name. The title inside the file can be anything.
2. On this repository's page on github.com, open the `posts` folder, choose **Add file**, then **Upload files**, and drop the file in. Photos go into `posts/img` the same way.
3. Press **Commit changes**. The post is on the site about a minute later.

A post can hold text, photos, LaTeX (between `$` signs) and code (between lines of three backticks).

## The old site

The earlier Next.js version of this site is still in this repository's history, under the tag `old-next-site`.
